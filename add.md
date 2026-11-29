# Debugging Detective — Architecture & Extension Guide (`add.md`)

Welcome to the **Debugging Detective** technical extension guide! This document is designed for students, educators, and developers who want a clear, beginner-friendly understanding of how the application is built, how the frontend and backend communicate, how Groq is integrated, and how to extend the project with new features.

---

## 1. What is Debugging Detective?

**Debugging Detective** is an educational AI programming mentor for Python students. 

### The Core Pedagogical Problem
Traditional AI chatbots (like ChatGPT or Copilot) act as "code-generation crutches." When a student pastes an error, the AI writes the corrected function immediately. While fast, the student learns very little, leading to cognitive dependency.

### The Detective Paradigm
Debugging Detective models debugging as a **detective murder mystery**:
- The error traceback is the **"crime scene"**.
- Potential root causes are presented as **"Suspect Cards"** (Hypotheses) with likelihood ratings.
- The AI suggests **"Diagnostic Probes"** (small print statements or assertion checks) that the student runs in their own terminal to gather evidence.
- The student controls the **Assistance Level (1 to 4)**, deciding how much help they receive at any moment.

---

## 2. High-Level System Architecture

The application is structured into two clean, decoupled layers:

```
┌────────────────────────────────────────────────────────┐
│            Frontend (Browser Client)                   │
│  HTML5 + Modern CSS + Vanilla JavaScript (app.js)      │
│  • Assistance Level Controls (L1 - L4)                 │
│  • Code & Error Intake Form                            │
│  • Hypothesis Suspect Board & Diagnostic Probes        │
│  • Conversational Mentoring Chat Dialogue              │
│  • Three-Stage Onboarding Modal (System/Co-pilot/User) │
└──────────────────────────┬─────────────────────────────┘
                           │ HTTP / JSON
                           ▼
┌────────────────────────────────────────────────────────┐
│            Backend (FastAPI Proxy Server)              │
│  • main.py: FastAPI setup, CORS, static file hosting   │
│  • routes/debug_routes.py: /debug, /chat, /health      │
│  • services/groq_service.py: Prompt builder & parser   │
│  • schemas.py: Pydantic request/response validation    │
│  • config.py: Safe environment variable management    │
└──────────────────────────┬─────────────────────────────┘
                           │ HTTPS / Groq SDK
                           ▼
┌────────────────────────────────────────────────────────┐
│              Groq Cloud LLM Engine                     │
│  Model: openai/gpt-oss-120b (Reasoning)                │
│  • Temperature: 0.3 (deterministic, pedagogical)       │
│  • Reasoning Effort: Low                               │
│  • Fallback: qwen/qwen3.8-27b                          │
└────────────────────────────────────────────────────────┘
```

---

## 3. How Frontend and Backend Communicate

Communication happens via standard asynchronous `fetch()` HTTP requests exchanging JSON payloads:

### Flow 1: Submitting Code for Investigation (`POST /debug`)
1. The student pastes Python code and an error message, then clicks **"Investigate Error"**.
2. `app.js` bundles the code, error, current assistance level (`1`–`4`), and past conversation turns into a JSON object:
   ```json
   {
     "code": "def func(): return items[10]",
     "error": "IndexError: list index out of range",
     "level": 1,
     "history": []
   }
   ```
3. FastAPI receives the request, validates it against `DebugRequest` schema, and passes it to `analyze_debug_case()` in `groq_service.py`.
4. Groq generates an error explanation, isolated suspect hypotheses, and a diagnostic probe.
5. FastAPI returns a structured `DebugResponse`:
   ```json
   {
     "reply": "IndexError occurs when accessing a nonexistent index...",
     "hypotheses": [
       {"id": "suspect_1", "title": "Loop bounds off-by-one", "likelihood": "High", "explanation": "..."}
     ],
     "probe": {
       "description": "Inspect length before loop",
       "code_to_run": "print(len(items))",
       "what_to_look_for": "Compare length to loop range"
     },
     "level": 1,
     "status": "success"
   }
   ```
6. `app.js` updates the UI:
   - Renders interactive **Suspect Cards**.
   - Shows the **Diagnostic Probe Box** with a one-click copy button.
   - Appends the mentor's guidance to the **Chat Dialogue**.

### Flow 2: Asking Follow-Up Questions (`POST /chat`)
- The student can type questions like *"Why does len() return 4 if the last index is 3?"* or click quick-reply buttons.
- `app.js` calls `POST /chat` with the question, code reference, and turn history.
- The AI answers while respecting the active **Assistance Level** (e.g., explaining zero-based indexing conceptually without rewriting the code).

---

## 4. The 4 Assistance Levels in Code

The **User Control and Agency** principle is implemented directly inside `build_system_prompt(assistance_level)` in `backend/services/groq_service.py`:

```python
level_guidelines = {
    1: "LEVEL 1 (INFORM): Explain error & suggest diagnostic probes. NEVER provide code fixes.",
    2: "LEVEL 2 (SUPPORT): Explain underlying concepts and ask Socratic questions.",
    3: "LEVEL 3 (CONTROL): Provide structural pseudocode or logic skeletons.",
    4: "LEVEL 4 (OVERRIDE): Reveal corrected Python code and explain why the fix works."
}
```

The selected level actively alters the LLM's system instructions, ensuring that clicking **Level 1** enforces strict non-disclosure of solutions, while **Level 4** gives the student the sovereign right to inspect the fix.

---

## 5. Groq Cloud Integration Details

### Why Groq?
Groq uses custom **LPUs (Language Processing Units)** that provide inference speeds up to 10x faster than traditional cloud GPUs. This ultra-low latency ($\approx 1.2$ seconds for a 500-token completion) is essential for educational software so students never feel delayed while actively coding.

### Model Selection: `openai/gpt-oss-120b`
- **Architecture:** Open-weights high-parameter reasoning model hosted on Groq Cloud.
- **Parameters:**
  - `temperature=0.3`: Low randomness ensures rigorous pedagogical correctness.
  - `reasoning_effort="low"`: Allows the model to reason about code syntax and logical state before emitting tokens.
  - `max_completion_tokens=1500`: Provides room for reasoning tokens and multi-step explanations.

---

## 6. How to Run the Application Locally

### Step 1: Activate the Virtual Environment
```powershell
.\.venv\Scripts\Activate.ps1
```

### Step 2: Ensure Environment Keys are Set
Check `backend/.env`:
```ini
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-120b
PORT=8000
```

### Step 3: Start the Server
```powershell
python backend/main.py
```
Or with Uvicorn:
```powershell
uvicorn backend.main:app --reload --port 8000
```

### Step 4: Open in Your Browser
Open: **[http://localhost:8000](http://localhost:8000)**

---

## 7. How to Extend or Modify the Project

### Adding a New Pre-Loaded Benchmark Case
Add a new JSON object into `dataset/debugging_dataset.json` following the schema:
```json
{
  "case_id": "DD041",
  "category": "runtime",
  "code": "data = {}\nprint(data['missing'])",
  "observed_error": "KeyError: 'missing'",
  "expected_behavior": "Access dictionary key safely",
  "root_cause": "Key does not exist in dictionary"
}
```
The `/examples` endpoint will automatically pick it up and present it in the sample selector dropdown.

### Adding a New Assistance Level
1. In `backend/schemas.py`, change `Field(ge=1, le=4)` to allow your new level.
2. In `backend/services/groq_service.py`, add instructions for the new level in `build_system_prompt()`.
3. In `frontend/index.html` and `frontend/app.js`, add a button to the `LEVEL_CONFIG` object.

### Customizing the Theme or Typography
All visual tokens are defined as CSS variables at the top of `frontend/style.css`:
- `--bg-primary`: Change background darkness.
- `--primary`: Change button and brand color.
- `--border-focus`: Accessible focus ring color.
- `--font-mono`: Code font family.
