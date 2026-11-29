import hmac
import json
from pathlib import Path
from typing import Optional
from fastapi import APIRouter, HTTPException, Header, Depends
from backend import config
from backend.schemas import (
    DebugRequest,
    DebugResponse,
    ChatRequest,
    HealthResponse,
    HypothesisItem,
    DiagnosticProbe
)
from backend.services.groq_service import (
    analyze_debug_case,
    continue_chat_conversation,
    get_groq_client
)

router = APIRouter(tags=["Debugging Detective"])


def require_api_key(x_api_key: Optional[str] = Header(default=None)):
    """
    Optional shared-secret guard for direct API consumers.

    Disabled by default so the bundled same-origin browser UI works without
    shipping a secret to the client. Set REQUIRE_API_KEY=1 (and APP_API_KEY)
    only when every request arrives through a trusted proxy that injects the
    header.
    """
    if not config.REQUIRE_API_KEY:
        return

    expected = config.APP_API_KEY
    if not expected:
        raise HTTPException(
            status_code=500,
            detail="REQUIRE_API_KEY is enabled but APP_API_KEY is not configured",
        )
    if not x_api_key or not hmac.compare_digest(x_api_key, expected):
        raise HTTPException(status_code=401, detail="Invalid API key")


protected = [Depends(require_api_key)]


@router.get("/health", response_model=HealthResponse)
def health_check():
    """Returns backend status and configured AI provider information."""
    has_key = bool(config.GROQ_API_KEY)
    status_str = "healthy" if has_key else "missing_groq_key"
    return HealthResponse(
        status=status_str,
        model=config.GROQ_MODEL,
        provider="Groq Cloud"
    )


@router.post("/debug", response_model=DebugResponse, dependencies=protected)
def debug_code(req: DebugRequest):
    """
    Analyzes submitted Python code and traceback,
    enforcing User Control and Agency based on assistance level (1 to 4).
    """
    if not req.code.strip():
        raise HTTPException(status_code=400, detail="Code snippet cannot be empty.")

    try:
        reply, suspects, probe = analyze_debug_case(
            code=req.code,
            error=req.error or "",
            level=req.level,
            history=req.history,
            message=req.message,
            selected_hypothesis=req.selected_hypothesis,
            language=req.language or "en"
        )
        return DebugResponse(
            reply=reply,
            hypotheses=suspects,
            probe=probe,
            level=req.level,
            status="success"
        )
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"AI Service Error: {str(e)}")


@router.post("/chat", dependencies=protected)
def chat_turn(req: ChatRequest):
    """
    Handles follow-up conversational questions while preserving
    context, code references, and the selected assistance level.
    """
    if not req.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    try:
        reply = continue_chat_conversation(
            message=req.message,
            code=req.code,
            error=req.error,
            level=req.level,
            history=req.history,
            language=req.language or "en"
        )
        return {
            "reply": reply,
            "level": req.level,
            "status": "success"
        }
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"AI Service Error: {str(e)}")


@router.get("/examples", dependencies=protected)
def get_sample_cases():
    """
    Loads curated benchmark cases from dataset/debugging_dataset.json
    for rapid 1-click testing and demonstration.
    """
    ds_path = Path(__file__).resolve().parent.parent.parent / "dataset" / "debugging_dataset.json"
    if not ds_path.exists():
        return {"cases": []}

    try:
        with open(ds_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        
        # Pick 4 representative cases
        sample_ids = ["DD001", "DD011", "DD023", "DD035"]
        samples = [item for item in data if item.get("case_id") in sample_ids]
        if not samples:
            samples = data[:4]

        return {
            "cases": [
                {
                    "case_id": s.get("case_id"),
                    "category": s.get("problem_type"),
                    "difficulty": s.get("difficulty"),
                    "title": s.get("title") or s.get("root_cause"),
                    "code": s.get("student_code"),
                    "error": s.get("observed_result"),
                    "expected": s.get("expected_behavior"),
                    "root_cause": s.get("root_cause")
                }
                for s in samples
            ]
        }
    except Exception as e:
        return {"cases": [], "error": str(e)}
