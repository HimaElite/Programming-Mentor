# Debugging Detective 🕵️‍♂️
### An AI-Powered Python Programming Mentor

**Debugging Detective** is a human-centered AI (HCAI) project that helps students **understand and debug their Python code**, rather than simply receiving a corrected solution. Students submit a code snippet and an error or observed problem, choose how much help they want, and work through the issue with an AI mentor.

The project's central Human–AI Interaction (HAI) principle is **User Control and Agency**: the learner—not the assistant—decides how much guidance to receive and when to request a complete solution.

> **Project status:** This repository contains the working **Python AI integration and FastAPI backend**. The Base44 interface and additional learning flows are described in the project design materials, but their frontend implementation is **not included in this repository**. Features labeled *planned* below should not be mistaken for available API functionality.

## ✨ Features

### Implemented in this repository

- **AI-assisted Python debugging:** Analyze user-submitted code alongside an error message or traceback.
- **Four assistance levels:** Progress from diagnostic questions to an explicitly requested solution.
- **Follow-up conversation:** Include previous user/assistant messages and a new question to continue an investigation.
- **Two model providers:** Try **Groq** first, then fall back to **Google Gemini** if the primary request fails.
- **REST API:** A FastAPI service with request validation and interactive API documentation.
- **Basic API protection:** A shared `x-api-key` header for the debugging endpoint, plus optional CORS origin configuration.
- **No automatic code execution:** The backend sends code as text for analysis; it does not execute submitted Python snippets.

### Assistance levels

| Level | Name | What the student receives |
| :---: | --- | --- |
| **1** | Diagnostic Probes | Focused questions and checks to help identify the cause. |
| **2** | Conceptual Hint | An explanation of relevant concepts without directly fixing the code. |
| **3** | Pseudocode | A suggested approach or pseudocode to guide the repair. |
| **4** | Reveal Solution | A complete solution may be provided when explicitly selected. |

These levels are supplied to the language model through the system prompt. **They guide model behavior but are not independently enforced by a separate response validator**, so model outputs still require review.

## 🧠 Human–AI Interaction Approach

Debugging Detective is designed around **learning through investigation**. Instead of immediately replacing buggy code, the system encourages students to inspect evidence, test hypotheses, and understand *why* a program fails.

The broader project design describes two complementary interaction paths:

1. **Conversational Diagnosis:** The student and mentor investigate the issue through focused questions and progressive hints.
2. **Hypothesis Board:** The student explores possible causes, selects hypotheses, and verifies them using diagnostic tests.

**Implementation note:** These two paths are part of the **interface/design specification**. The current `/debug` API accepts an assistance `level` and conversation `history`, but it does **not** yet expose a path/mode selector, hypothesis management, or investigation persistence.

## 🛠️ Tech Stack

| Technology | Role |
| --- | --- |
| **Python** | Core application logic |
| **FastAPI** | REST API and input validation |
| **Pydantic** | Request models and field constraints |
| **Groq API** | Primary LLM provider |
| **Google Gen AI SDK (Gemini)** | Fallback LLM provider |
| **Uvicorn** | ASGI server |
| **python-dotenv** | Local environment variable loading |
| **Base44** | Separate interface prototype (not included in this repository) |

## 🏗️ Architecture

```mermaid
flowchart TD
    A[Student / Client] -->|Code, error, level, optional history| B[FastAPI Backend]
    B --> C{Validate request and API key}
    C -->|Valid| D[Prompt and conversation builder]
    C -->|Invalid| E[HTTP error response]
    D --> F[Groq - Primary]
    F -->|Success| H[AI guidance + provider]
    F -->|Failure| G[Google Gemini - Fallback]
    G -->|Success| H
    G -->|Failure| I[Service unavailable - HTTP 502]
    H --> A
```

The application **does not run students' code**. Diagnosis is generated from the text supplied to the model, and proposed fixes should be tested by the student.

## 📁 Repository Structure

```text
Programming-Mentor/
├── api.py              # FastAPI app: /health and /debug
├── mainp.py            # Prompts, conversation context, Groq/Gemini calls
├── requirements.txt    # Python dependencies
└── README.md           # Project documentation
```

## 🚀 Getting Started

### 1. Prerequisites

- Python **3.10+** (recommended for the current project)
- An API key for **Groq** and/or **Google Gemini** (configure both for fallback support)
- Git

### 2. Clone the repository

```bash
git clone https://github.com/HimaElite/Programming-Mentor.git
cd Programming-Mentor
```

### 3. Create a virtual environment

**Windows (PowerShell):**

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 4. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 5. Configure environment variables

Create a `.env` file in the project root:

```dotenv
# Secrets: replace these placeholders with your own values
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_gemini_api_key
APP_API_KEY=your_private_shared_api_key

# Optional: override the model IDs with models available in your accounts
GROQ_MODEL=openai/gpt-oss-120b
GEMINI_MODEL=your_supported_gemini_model

# Optional: only needed for direct browser-to-API requests
# ALLOWED_ORIGINS=https://your-frontend.example
```

**Important:** `APP_API_KEY` is required by the `/debug` endpoint. A working Groq or Gemini key is needed to generate guidance; configure both if you want fallback support. Check that the selected model IDs are currently available from your providers. The fallback Gemini model ID defined by default in `mainp.py` may need to be overridden.

> 🔐 **Security:** Never commit `.env`, API keys, or private student code. If you deploy a public frontend, keep `APP_API_KEY` on a trusted server—**not** in browser-side JavaScript. The shared API key offers basic access protection, not a complete authentication/rate-limiting solution.

### 6. Start the API

```bash
uvicorn api:app --host 127.0.0.1 --port 8000 --reload
```

- Health check: `http://127.0.0.1:8000/health`
- Interactive API docs: `http://127.0.0.1:8000/docs`

The `--reload` flag is intended for local development.

## 💻 API Usage

### `GET /health`

Checks that the API server is responding; it **does not verify** that either AI provider is available.

```json
{
  "status": "ok"
}
```

### `POST /debug`

Accepts a Python debugging case and returns AI-generated guidance.

**Required header:** `x-api-key: <APP_API_KEY>`

**Request body:**

| Field | Type | Required | Description |
| --- | --- | :---: | --- |
| `code` | string | Yes | Python snippet (up to 20,000 characters) |
| `error` | string | No | Error/traceback or observed issue (up to 8,000 characters) |
| `level` | integer | Yes | Assistance level from `1` through `4` |
| `history` | array | No | Up to 40 prior `{ "role", "content" }` conversation turns |
| `message` | string | No | Additional student question (up to 4,000 characters) |

**Example request:**

```bash
curl -X POST "http://127.0.0.1:8000/debug" \
  -H "Content-Type: application/json" \
  -H "x-api-key: YOUR_APP_API_KEY" \
  -d '{
    "code": "numbers = [1, 2, 3]\nprint(numbers[3])",
    "error": "IndexError: list index out of range",
    "level": 1,
    "history": [],
    "message": "Can you help me find the issue without showing the solution?"
  }'
```

**Response format** (illustrative; actual generated text varies):

```json
{
  "provider": "Groq API (Primary)",
  "response": "What are the valid index positions for a list with three items?"
}
```

If Groq fails, the server attempts Gemini and may return `"provider": "Google Gemini API (Fallback)"` instead.

**Common errors:**

| Status | Meaning |
| :---: | --- |
| `401` | Missing or incorrect `x-api-key` |
| `422` | Invalid request (e.g., assistance level outside 1–4) |
| `500` | Server's `APP_API_KEY` is not configured |
| `502` | Both AI provider attempts failed |

You can also test the AI integration directly with `python mainp.py`, which runs a sample debugging case and requires working provider credentials.

## 🗺️ Roadmap

The design materials propose the following future improvements. **They are not implemented in the repository's current backend:**

- [ ] Integrate the Base44 student interface with the `/debug` API.
- [ ] Support switching between **Conversational Diagnosis** and **Hypothesis Board** while preserving case context.
- [ ] Add hypothesis selection, rejection, testing, and progress tracking.
- [ ] Integrate the synthetic Python debugging dataset as an optional reference/benchmark source.
- [ ] Add stronger validation of model responses, uncertainty handling, and assistance-level compliance.
- [ ] Introduce saved investigations, failure recovery, and user-controlled case summaries.
- [ ] Provide clear referrals to instructors, teaching assistants, or official documentation for unresolved cases.
- [ ] Add automated tests, rate limits, and stronger deployment safeguards.

## ⚠️ Current Limitations

- LLM suggestions may be incorrect. Students should verify proposed explanations and fixes themselves.
- Assistance levels are prompt-based; the API does not programmatically block a model from revealing more than requested.
- The API does not store investigation history between calls; clients must resend relevant prior turns.
- The repository does not include the Base44 frontend, hypothesis-board implementation, or dataset retrieval pipeline.
- No automated student-code sandbox or human-contact integration is provided.

## 📚 Project Resources

- **Source code:** [GitHub – Programming-Mentor](https://github.com/HimaElite/Programming-Mentor)
- **Project materials:** [Google Drive – HCAI Project](https://drive.google.com/drive/folders/16Duu59XNWZvkGx1p2oJXGAuZfXMEdxqU?usp=drive_link)
- **Python documentation:** [docs.python.org](https://docs.python.org/3/)

## 📄 License

No license file is currently included in this repository. Add a license if you intend to define terms for reuse and contributions.

---

*Debugging Detective — Learn to debug, not just to copy a fix.*
