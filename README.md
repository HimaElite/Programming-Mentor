# Debugging Detective — AI Programming Mentor MVP

> **Human-AI Interaction (HCAI) Term Project**  
> **Team:** Outlast | **Track:** Programming Mentor | **Core HAI Principle:** User Control and Agency  
> **Master Report (Weeks 1–5):** [docs/master/Debugging_Detective_Master_Report_Weeks_1-5.docx](docs/master/Debugging_Detective_Master_Report_Weeks_1-5.docx)  
> **Architecture & Extension Guide:** [add.md](add.md)  
> **Project Overview:** [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)

---

## 📍 Checkpoint (Sunday 29 November)

1. **Runs end-to-end:** Clone the repo, run `pip install -r requirements.txt`, copy `backend/.env.example` to `backend/.env` and add `GROQ_API_KEY=<your_key>` (free from [console.groq.com](https://console.groq.com)), then run `python backend/main.py` and open `http://localhost:8000`.
2. **Principle feature live:** **User Control and Agency** is live via the 4-level Assistance Selector (`L1 Inform`, `L2 Support`, `L3 Control`, `L4 Override`), which changes the AI mentor's behavior in real time.

![Debugging Detective — Live Principle Feature](docs/media/checkpoint_principle_feature.png)

---

## 🔍 Overview

**Debugging Detective** is a functional full-stack AI-powered programming mentor designed for Python students. Unlike standard chatbots that give away the solution, Debugging Detective scaffolds learning by treating bugs as **detective cases**:
- **Suspect Hypotheses:** Generates multiple plausible causes with likelihood ratings.
- **Diagnostic Probes:** Suggests targeted local print statements and experiments for students to run.
- **Four Assistance Levels (User Control & Agency):**
  - **Level 1 (Inform):** Diagnostic probes & questions only. No solutions.
  - **Level 2 (Support):** Conceptual hints & Socratic guiding questions.
  - **Level 3 (Control):** Structural pseudocode & pattern skeletons.
  - **Level 4 (Override):** Solution code revealed upon explicit demand with explanation checks.
- **Three-Stage Onboarding:** (1) System Does It, (2) Co-Pilot, (3) User Does It.
- **Instructor Handover:** One-click export of session context and student notes for teacher escalation.
- **Bilingual & Accessible UI:** 3-step focused workflow, Light/Dark mode, English & Arabic (`RTL`), and collapsible panel minimize bars.

### 🚫 What This System Does NOT Do
- **Does not execute student code on the server:** All diagnostic probes are safe `print()` snippets meant to be run locally by the student.
- **Does not write homework or full assignments from scratch:** At Levels 1–3, it refuses direct solution requests and guides via hypotheses and Socratic questions instead.
- **Does not support non-Python languages or persistent user accounts:** It specializes in Python debugging within the active browser session and stores no server-side student database.

---

## 🛠️ Technology Stack

- **Backend:** Python 3.12, FastAPI, Uvicorn, Pydantic.
- **Frontend:** Semantic HTML5, Modern Accessible CSS, Vanilla JavaScript (zero npm build step).
- **AI Engine:** Groq Cloud SDK (`openai/gpt-oss-120b` reasoning model with low temperature).
- **Dataset:** 40-case synthetic Python debugging benchmark (`dataset/debugging_dataset.json`).

---

## 📁 Project Directory Structure

```
Project HCAI/
├── backend/
│   ├── config.py                 # Environment variables and model configuration
│   ├── schemas.py                # Pydantic validation schemas (DebugRequest, Turn, etc.)
│   ├── main.py                   # FastAPI server setup, CORS, static hosting
│   ├── routes/
│   │   └── debug_routes.py       # API endpoints (/debug, /chat, /health, /examples)
│   ├── services/
│   │   └── groq_service.py       # Groq client, prompt engineering, suspect extraction
│   └── .env                      # Local API keys (GROQ_API_KEY)
│
├── frontend/
│   ├── index.html                # Semantic UI layout (Intake, Suspects, Probe, Chat)
│   ├── style.css                 # Dark navy accessible styling with CSS variables
│   └── app.js                    # Dynamic client state, API calls, level handling
│
├── dataset/
│   ├── debugging_dataset.json    # 40 synthetic benchmark cases (Syntax, Runtime, Logic, Context)
│   └── validate_dataset.py       # Automated test suite (100% pass)
│
├── docs/
│   ├── master/                   # Combined Weeks 1-5 reports (Word & Markdown)
│   ├── diagrams/                 # Flow and Architecture diagram images
│   ├── prompts/                  # Staged build prompt logs
│   └── media/                    # Screen recording demo videos
│
├── .venv/                        # Pre-configured Python virtual environment
├── requirements.txt              # Project dependencies
├── .gitignore                    # Excludes .venv, __pycache__, .env
├── add.md                        # Beginner-friendly architecture & extension manual
├── PROJECT_OVERVIEW.md           # Comprehensive project history and design guide
└── README.md                     # This file
```

---

## 🚀 Quick Start Guide

### 1. Activate the Virtual Environment
```powershell
.\.venv\Scripts\Activate.ps1
```

### 2. Configure Environment Variables
Ensure `backend/.env` contains your Groq API key:
```ini
GROQ_API_KEY=gsk_your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-120b
PORT=8000
```

### 3. Run the Application
Launch the server from the project root:
```powershell
python backend/main.py
```
Or with Uvicorn:
```powershell
uvicorn backend.main:app --reload --port 8000
```

### 4. Open in Your Browser
Visit: **[http://localhost:8000](http://localhost:8000)**

---

## 🧪 Testing the Application

### 1. Test Dataset Integrity
```powershell
python dataset/validate_dataset.py
```
*Result: 40/40 benchmark tests pass across Syntax, Runtime, Logic, and Insufficient Context.*

---

## 📖 Key Documentation Links

- **[add.md](add.md)**: Deep dive into the system architecture, how the frontend and backend communicate, Groq LPU integration, and how to add new features.
- **[PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)**: Full milestone progression (Weeks 1 to 5), persona journey maps, and measurable evaluation objectives.
- **[Debugging_Detective_Master_Report_Weeks_1-5.docx](docs/master/Debugging_Detective_Master_Report_Weeks_1-5.docx)**: Official formatted report for the entire project.
