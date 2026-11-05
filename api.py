import hmac
import os
from typing import List, Literal, Optional

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from mainp import call_debugging_detective_ai  # بيحمّل .env تلقائياً

app = FastAPI(title="Debugging Detective API")

# CORS مطلوب فقط لو المتصفح بيكلم الـ API مباشرة. لو Base44 backend function هي اللي بتكلمه
# (server-to-server) مش محتاجه. حدد النطاقات بالفاصلة: ALLOWED_ORIGINS=https://yourapp.base44.app
origins = [o.strip() for o in os.environ.get("ALLOWED_ORIGINS", "").split(",") if o.strip()]
if origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_methods=["POST", "GET"],
        allow_headers=["*"],
    )


class Turn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(max_length=8000)


class DebugRequest(BaseModel):
    code: str = Field(max_length=20000)
    error: str = Field(default="", max_length=8000)
    level: int = Field(ge=1, le=4)
    history: List[Turn] = Field(default_factory=list, max_length=40)
    message: Optional[str] = Field(default=None, max_length=4000)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/debug")
def debug(req: DebugRequest, x_api_key: Optional[str] = Header(default=None)):
    # الـ endpoint هيبقى public على الإنترنت، فبنحميه بمفتاح مشترك عشان محدش يستهلك حصتك
    expected = os.environ.get("APP_API_KEY", "").strip()
    if not expected:
        raise HTTPException(status_code=500, detail="APP_API_KEY is not configured on the server")
    if not x_api_key or not hmac.compare_digest(x_api_key, expected):
        raise HTTPException(status_code=401, detail="Invalid API key")

    try:
        return call_debugging_detective_ai(
            req.code,
            req.error,
            req.level,
            history=[t.model_dump() for t in req.history],
            message=req.message,
        )
    except RuntimeError:
        # تفاصيل الأخطاء بتتطبع في لوج السيرفر؛ مش بنرجعها للعميل
        raise HTTPException(status_code=502, detail="AI providers are unavailable")
