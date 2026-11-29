# Debugging Detective: Comprehensive Project Overview & Technical Guide

> **Human-AI Interaction (HCAI) Term Project**  
> **Track:** Programming Mentor | **Domain:** Python Education | **Core Principle:** User Control and Agency  
> **Master Documentation File:** [`docs/master/Debugging_Detective_Master_Report_Weeks_1-5.docx`](file:///D:/Study/College/4/HAI/Project%20HCAI/docs/master/Debugging_Detective_Master_Report_Weeks_1-5.docx)  
> **Status:** Weeks 1–5 Consolidated, Objective-Based Architecture Implemented, `.venv` Provisioned, Dual Backend Live.

---

## 1. Executive Summary & Purpose

**Debugging Detective** is an interactive AI programming mentor designed for university students learning Python. Most commercial AI programming assistants (e.g., ChatGPT, Copilot) immediately generate full corrected code snippets upon seeing an error traceback. In an educational setting, this creates cognitive dependency—students copy-paste answers without understanding the root cause or building mental debugging models.

Debugging Detective strictly operationalizes the **Human-AI Interaction (HAI) principle of User Control and Agency**:
- The AI **never** provides unprompted corrected code.
- Mentoring is structured as a **Hypothesis Board / Detective Case File**: students investigate plausible root causes ("suspects"), run targeted diagnostic probes (e.g., `print(type(...))`, assertion checks), evaluate evidence, and formulate solutions.
- Students actively select their desired **Assistance Level (1 to 4)** at every step:
  - **Level 1 (Diagnostic Probes):** Guiding questions and small targeted experiments.
  - **Level 2 (Conceptual Hint):** Explains relevant language mechanics without revealing fixes.
  - **Level 3 (Pseudocode / Skeleton):** Illustrates structural solution patterns.
  - **Level 4 (Reveal Solution):** Shows corrected code only upon explicit student demand, paired with reflective explanation questions.

---

## 2. Objective-Based Project Reorganization

Previously, project assets were fragmented across separate temporary directories (`Week 1&2/`, `Week 3&4/`, `Week 5/`, `Project HCAI V2/Project/`). To prepare the codebase for continuing software development, frontend integration, empirical evaluation, and testing, the entire repository has been consolidated into an **objective-based, production-ready structure**:

```
Project HCAI/
│
├── backend/                          # Backend API & LLM Orchestration
│   ├── api.py                        # FastAPI application endpoints (/health, /debug)
│   ├── mainp.py                      # Dual-engine LLM service (Groq + Gemini with fallback)
│   ├── requirements.txt              # Backend-specific package requirements
│   ├── .env                          # Local environment variables & API keys
│   └── .env.example                  # Environment configuration template
│
├── dataset/                          # Benchmark Dataset & Automated Validation
│   ├── debugging_dataset.json        # 40 synthetic benchmark cases (syntax, runtime, logic, context)
│   ├── validate_dataset.py           # Automated JSON schema and execution validation suite
│   ├── validation_summary.json       # Structured validation output and test metrics
│   └── README.md                     # Dataset documentation and test instructions
│
├── docs/                             # Documentation, Media, Diagrams & Archives
│   ├── master/                       # Unified Master Milestone Reports
│   │   ├── Debugging_Detective_Master_Report_Weeks_1-5.docx # Master Word Document (All Weeks Combined)
│   │   └── Debugging_Detective_Master_Report.md             # Master Markdown Document
│   ├── diagrams/                     # System Diagrams
│   │   ├── Debugging_Detective_Architecture_Diagram.png     # Full-Stack Architecture Diagram
│   │   └── Debugging_Detective_Flow_Diagram.png             # Conversation State Machine Diagram
│   ├── prompts/                      # Staged Prompt Engineering Guides
│   │   └── AI_Studio_Prompts.md      # Google AI Studio Stages 0–6 frontend build prompts
│   ├── media/                        # Demo Recordings & Media
│   │   ├── 1.mp4                     # Demonstration video 1
│   │   └── 2.mp4                     # Demonstration video 2
│   └── archive_weeks/                # Preserved original milestone submissions
│       ├── Week_1_and_2/             # Milestone 1 original report (PDF)
│       ├── Week_3_and_4/             # Week 3 & Week 4 original reports (.docx)
│       └── Week_5/                   # Week 5 original design documents (.docx)
│
├── requirements.txt                  # Consolidated master requirements for entire project
├── .gitignore                        # Git ignore file (.venv, __pycache__, .env, etc.)
├── .venv/                            # Dedicated Python 3.12 virtual environment
├── PROJECT_OVERVIEW.md               # Complete architecture, history & developer guide (This file)
└── README.md                         # Quick-start orientation guide
```

---

## 3. Summary of Completed Weeks (1 through 5)

### Weeks 1 & 2: Milestone 1 — Concept Exploration & Scoping
- **Comparative Prototyping:** Explored two AI design concepts:
  - *Concept A (Guided Diagnosis / ChatGPT):* Conversational question-first mentoring.
  - *Concept B (The Detective's Case File / Gemini):* Hypothesis-board paradigm presenting plausible causes as selectable "suspects" with targeted diagnostic experiments.
- **Decision:** Selected Concept B for superior learner agency, structured cognitive load, and explicit user choice.
- **Ethical & Safety Scope:** Python-only focus, strict guardrails against unprompted code output, transparent handling of missing code context.

### Week 3: Milestone 2 (Part A) — Personas, Bias Audit & Dataset
- **Empirical Personas:** Built 3 grounded student archetypes:
  - *Omar Hassan (Novice / Below-Typical):* Struggles with syntax and tracebacks; needs high scaffolding and reassurance.
  - *Maya Chen (Intermediate / Typical):* Understands syntax but gets tripped up by runtime exceptions and mutability.
  - *Daniel Okafor (Advanced / Fast-Paced):* Proficient with syntax/runtime; wants quick hypothesis validation for subtle logical bugs.
- **Bias & Inclusion Audit:** Checked 6 dimensions (cultural naming, language accessibility, neurodiversity, assistive tech, AI experience disparity).
- **Synthetic Dataset:** Created `debugging_dataset.json` containing exactly 40 balanced test cases:
  - 10 Syntax errors (`SyntaxError`, unmatched brackets, quote mismatch).
  - 12 Runtime errors (`IndexError`, `KeyError`, `ZeroDivisionError`, `TypeError`, `AttributeError`, `FileNotFoundError`).
  - 12 Logical errors (Off-by-one loops, accumulator bugs, mutable defaults, condition errors).
  - 6 Insufficient context scenarios (truncated tracebacks, missing imports/data).

### Week 4: Milestone 2 (Part B) — Journey Maps, Objectives & HAI Ladder
- **User Journey Maps:** Mapped 4 interaction phases (Error Encounter → Diagnostic Investigation → Evidence Evaluation → Fix & Reflection) across all 3 personas.
- **Measurable Objectives:**
  - **O1 (Assistance Progression):** Progression through levels 1–3 without jumping straight to Level 4.
  - **O2 (Independent Completion):** $\ge 70\%$ of debugging sessions resolved at Levels 1–3.
  - **O3 (Perceived Agency & Confidence):** Post-task student survey score $\ge 4.0 / 5.0$.
  - **O4 (System Latency):** Median API turnaround time $\le 3.5\text{s}$.
- **HAI Principle Ladder for User Control & Agency:**
  - *Level 1 (Inform):* System transparency, cost/token awareness, available actions.
  - *Level 2 (Explain / Support):* Socratic diagnostic probes, explain root causes without code.
  - *Level 3 (Allow Control):* User chooses assistance level (1–4), selects suspect hypothesis, resets session.
  - *Level 4 (Feedback & Handover):* Teacher escalation, reporting misleading hints, overriding AI deductions.

### Week 5: Milestone 3 — Architecture, Flow & Live Backend
- **State Machine Flow:** Formalized 4-stage conversation logic (Intake → Hypothesis Generation → Guided Investigation → Resolution & Reflection) with explicit error recovery and instructor handover.
- **System Architecture:** Clean separation of concerns between:
  - *Presentation Layer:* React + TypeScript SPA (Google AI Studio prototype).
  - *API Proxy Layer:* FastAPI service enforcing API key authentication (`APP_API_KEY`), CORS, request validation, and turn history formatting.
  - *Model Engine Layer:* Dual-provider fallback:
    - Primary: **Groq** (`openai/gpt-oss-120b`, ultra-low latency, temperature 0.3).
    - Fallback: **Google Gemini** (`gemini-3.8-flash`, robust multi-modal/large context backup).
- **Shneiderman's 8 Golden Rules:** Full compliance audit documented across all 8 interface design principles.
- **Staged AI Studio Prompts:** Modular 7-stage build prompts (Stages 0 to 6) in `docs/prompts/AI_Studio_Prompts.md` for rapid UI generation.

---

## 4. Master Word Document (`Debugging_Detective_Master_Report_Weeks_1-5.docx`)

The comprehensive Word report brings together every milestone into a single, beautifully structured academic document:
- **Location:** [`docs/master/Debugging_Detective_Master_Report_Weeks_1-5.docx`](file:///D:/Study/College/4/HAI/Project%20HCAI/docs/master/Debugging_Detective_Master_Report_Weeks_1-5.docx)
- **Size:** 526 paragraphs, 32 custom-styled tables, 2 embedded high-resolution diagrams.
- **Design & Layout Enhancements:**
  - Standardized 1-inch margins, running headers, and footers with project metadata and page numbering.
  - Deep Navy (`#1B365D`) and Slate Teal (`#2E6B8E`) academic theme.
  - Custom table styling: dark navy header rows with white text, alternating zebra stripes (`#F6F8FA`), thin borders, and automatic row pagination protection (`cantSplit`, `tblHeader`).
  - Highlighting Callout Boxes for key pedagogical takeaways and HAI design principles.
  - Figure 1: Embedded Conversation Flow Diagram.
  - Figure 2: Embedded Full-Stack System Architecture Diagram.
  - Consolidated Appendices: Complete prompt logs across all weeks (Weeks 1 to 5), dataset test catalog, and Phase 1 completion checklist.

---

## 5. Virtual Environment & Dependencies

A dedicated virtual environment (`.venv`) is provisioned in the project root with all required dependencies:

### Core Installed Packages
| Category | Libraries Installed | Purpose |
| :--- | :--- | :--- |
| **Backend & Web API** | `fastapi`, `uvicorn[standard]`, `pydantic`, `python-dotenv` | REST API, async server, request validation, config |
| **AI & LLMs** | `groq`, `google-genai` | Dual-provider model inference with fallback |
| **Testing & HTTP** | `httpx`, `requests`, `pytest` | API integration tests, HTTP client testing |
| **Documentation & Data** | `python-docx`, `pypdf`, `matplotlib` | Report generation, PDF processing, metrics charting |

### Activating the Virtual Environment
- **Windows PowerShell:**
  ```powershell
  .\.venv\Scripts\Activate.ps1
  ```
- **Windows Command Prompt (cmd):**
  ```cmd
  .\.venv\Scripts\activate.bat
  ```

---

## 6. How to Run & Test the Project

### 1. Validate the Benchmark Dataset
Run the automated validation script to verify schema integrity, distribution, and code syntax:
```powershell
python dataset/validate_dataset.py
```
*Expected Result:* 40/40 benchmark tests pass (10 syntax, 12 runtime, 12 logic, 6 insufficient context).

### 2. Configure Environment Variables
Copy `.env.example` to `backend/.env` (or project root `.env`) and provide your API keys:
```ini
GROQ_API_KEY=gsk_your_groq_api_key_here
GEMINI_API_KEY=AIzaSy_your_gemini_api_key_here
APP_API_KEY=your_secure_shared_secret_here
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### 3. Launch the Backend API
Start the FastAPI server from the project root using Uvicorn:
```powershell
uvicorn backend.api:app --reload --port 8000
```
- Interactive Swagger API Documentation: `http://localhost:8000/docs`
- Health check endpoint: `GET http://localhost:8000/health`
- Debugging endpoint: `POST http://localhost:8000/debug` (Header: `x-api-key: your_key`)

---

## 7. Roadmap & Next Steps for Continuing Work

1. **Frontend Prototype Connection:**
   - Connect the React + TypeScript frontend generated via Google AI Studio (`docs/prompts/AI_Studio_Prompts.md`) to the FastAPI backend proxy `/debug`.
2. **Empirical Evaluation Trials:**
   - Conduct structured testing with students across all 3 personas using the 40-case benchmark dataset.
3. **Automated Telemetry & Metrics Logging:**
   - Log assistance level transitions, session duration, and completion rates to compute O1, O2, and O4 metrics automatically.
4. **Final Presentation & Academic Defense:**
   - Prepare presentation slides based on the Master Report and demo recordings (`docs/media/`).
