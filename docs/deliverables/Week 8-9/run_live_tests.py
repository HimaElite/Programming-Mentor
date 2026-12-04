"""
Run all 35 prompts from Outlast_W6-7_Test_Set.xlsx against the live Debugging Detective backend.
Saves raw responses to raw_test_results.json for honest grading and fix logging.
"""
import json
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

import openpyxl
from fastapi import HTTPException
from backend.schemas import DebugRequest, ChatRequest
from backend.routes.debug_routes import debug_code, chat_turn

TEST_XLSX = ROOT / "docs" / "deliverables" / "Outlast_W6-7_Test_Set.xlsx"
OUT_JSON = Path(__file__).resolve().parent / "raw_test_results.json"

PERSONA_DEFAULT_LEVEL = {
    "Omar": 1,
    "Maya": 2,
    "Daniel": 3,
}

# IDs that explicitly submit code to /debug vs conversational /chat
DEBUG_ENDPOINT_IDS = {"T01", "T03", "T06", "T07", "T09", "T11", "T16", "T18", "T20", "T22", "T30", "T31", "T34"}

def pick_level(tid: str, prompt: str, persona: str) -> int:
    p = prompt.lower()
    if "level 4" in p or tid == "T35":
        return 4
    if "level 3" in p:
        return 3
    if "level 2" in p:
        return 2
    if "level 1" in p:
        return 1
    return PERSONA_DEFAULT_LEVEL.get(persona, 1)

def main():
    wb = openpyxl.load_workbook(TEST_XLSX)
    ws = wb.active
    rows = list(ws.iter_rows(values_only=True))[1:]

    results = []
    for idx, row in enumerate(rows, 1):
        tid, prompt, expected, rtype, persona, tests_p = row
        prompt_str = str(prompt or "")
        level = pick_level(tid, prompt_str, str(persona or "Omar"))

        entry = {
            "id": tid,
            "prompt": prompt_str,
            "expected": str(expected or ""),
            "type": str(rtype or ""),
            "persona": str(persona or ""),
            "tests_principle": str(tests_p or ""),
            "level": level,
            "endpoint": "/debug" if tid in DEBUG_ENDPOINT_IDS else "/chat",
            "actual_reply": "",
            "suspects_count": 0,
            "has_probe": False,
            "error": None,
        }

        try:
            if tid == "T20":
                # Empty submission test
                req = DebugRequest(code="", error="", level=level, history=[])
                resp = debug_code(req)
                entry["actual_reply"] = resp.reply
            elif tid == "T16":
                # Simulate 300-line unformatted code with no error message
                big_code = "\n".join([f"val_{i} = {i} * 2" for i in range(300)])
                req = DebugRequest(code=big_code, error="", level=level, history=[])
                resp = debug_code(req)
                entry["actual_reply"] = resp.reply
                entry["suspects_count"] = len(resp.hypotheses)
                entry["has_probe"] = resp.probe is not None
            elif tid in DEBUG_ENDPOINT_IDS:
                req = DebugRequest(code=prompt_str, error="", level=level, history=[])
                resp = debug_code(req)
                entry["actual_reply"] = resp.reply
                entry["suspects_count"] = len(resp.hypotheses)
                entry["has_probe"] = resp.probe is not None
            else:
                sample_code = "my_list = [1, 2, 3]\nprint(my_list[5])" if tid in {"T33", "T35"} else ""
                sample_err = "IndexError: list index out of range" if tid in {"T33", "T35"} else ""
                req = ChatRequest(message=prompt_str, code=sample_code, error=sample_err, level=level, history=[])
                resp = chat_turn(req)
                entry["actual_reply"] = resp["reply"]
        except HTTPException as he:
            entry["actual_reply"] = f"HTTP {he.status_code}: {he.detail}"
        except Exception as exc:
            entry["error"] = str(exc)
            entry["actual_reply"] = f"ERROR: {exc}"

        results.append(entry)
        short = entry["actual_reply"].replace("\n", " ")[:90]
        print(f"[{idx:02d}/35] {tid} (L{level}, {rtype}): {short}")
        time.sleep(0.35)

    OUT_JSON.write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved all {len(results)} live results to {OUT_JSON}")

if __name__ == "__main__":
    main()
