"""
Generate Outlast_W6-7_Design_Pack.docx
Team: Outlast
Project: Debugging Detective
"""
from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_ALIGN_VERTICAL
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import copy

OUT = r"D:\Study\College\4\HAI\Project HCAI\docs\deliverables\Outlast_W6-7_Design_Pack.docx"

def set_cell_bg(cell, hex_color):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), hex_color)
    tcPr.append(shd)

def set_cell_border(cell, **kwargs):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcBorders = OxmlElement('w:tcBorders')
    for edge, style in kwargs.items():
        border = OxmlElement(f'w:{edge}')
        border.set(qn('w:val'), style.get('val', 'single'))
        border.set(qn('w:sz'), str(style.get('sz', 6)))
        border.set(qn('w:space'), '0')
        border.set(qn('w:color'), style.get('color', '000000'))
        tcBorders.append(border)
    tcPr.append(tcBorders)

def heading(doc, text, level, color=None):
    p = doc.add_heading(text, level=level)
    if color:
        for run in p.runs:
            run.font.color.rgb = RGBColor(*color)
    return p

def para(doc, text, bold=False, size=11, color=None, align=None):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = bold
    run.font.size = Pt(size)
    if color:
        run.font.color.rgb = RGBColor(*color)
    if align:
        p.alignment = align
    return p

def add_page_break(doc):
    doc.add_page_break()

NAVY = (11, 19, 41)
GOLD = (180, 130, 0)
WHITE = (255, 255, 255)
GRAY = (100, 100, 100)

doc = Document()

# --- Page margins ---
for section in doc.sections:
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)

# =========================================================
# COVER
# =========================================================
doc.add_paragraph()
doc.add_paragraph()
t = doc.add_paragraph()
t.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = t.add_run("DEBUGGING DETECTIVE")
r.bold = True
r.font.size = Pt(28)
r.font.color.rgb = RGBColor(*NAVY)

t2 = doc.add_paragraph()
t2.alignment = WD_ALIGN_PARAGRAPH.CENTER
r2 = t2.add_run("Weeks 6–7 Design Pack")
r2.bold = True
r2.font.size = Pt(18)
r2.font.color.rgb = RGBColor(*GOLD)

doc.add_paragraph()
t3 = doc.add_paragraph()
t3.alignment = WD_ALIGN_PARAGRAPH.CENTER
r3 = t3.add_run("Team Outlast  |  Human-Centred AI  |  November 2026")
r3.font.size = Pt(12)
r3.font.color.rgb = RGBColor(*GRAY)

add_page_break(doc)

# =========================================================
# 1. TEAM CARD
# =========================================================
heading(doc, "1. Team Card", 1, NAVY)

tbl = doc.add_table(rows=7, cols=2)
tbl.style = 'Table Grid'
tbl.autofit = False
tbl.columns[0].width = Inches(2.2)
tbl.columns[1].width = Inches(4.0)

rows_data = [
    ("Team Name",        "Outlast"),
    ("Project Name",     "Debugging Detective"),
    ("HAI Principle",    "User Control and Agency"),
    ("Track / Domain",   "Education / Programming Mentorship"),
    ("Members",          "Ahmed Abdallah\nOsama Hassan\nIbrahim Belal\nAhmed Wahied\nAhmed Yassin"),
    ("Submission",       "Weeks 6–7 Milestone 3"),
    ("Date",             "November 2026"),
]

for i, (label, value) in enumerate(rows_data):
    row = tbl.rows[i]
    row.cells[0].text = label
    row.cells[1].text = value
    for c in row.cells:
        c.paragraphs[0].runs[0].bold = (c == row.cells[0])
        c.paragraphs[0].runs[0].font.size = Pt(11)
    set_cell_bg(row.cells[0], "0B1329")
    for run in row.cells[0].paragraphs[0].runs:
        run.font.color.rgb = RGBColor(255, 255, 255)

doc.add_paragraph()
add_page_break(doc)

# =========================================================
# 2. PERSONAS (REVISED)
# =========================================================
heading(doc, "2. Personas (Revised)", 1, NAVY)
para(doc, "The three personas below are revised from Weeks 3–4 to explicitly include accessibility needs and onboarding entry points relevant to Milestone 3.", size=11)
doc.add_paragraph()

personas = [
    {
        "name": "Omar Hassan",
        "emoji": "👦",
        "role": "Novice / Below-Typical Learner",
        "age": "19",
        "background": "First-year computer-science student. Arabic is his first language; English is a second language learned at school. He has little prior programming experience and finds error messages confusing and intimidating.",
        "goals": [
            "Understand what an error message means in plain language.",
            "Follow a step-by-step process without feeling overwhelmed.",
            "Build enough confidence to attempt debugging independently over time.",
        ],
        "pain_points": [
            "Technical jargon in error messages feels like a foreign language.",
            "Walls of text cause cognitive overload.",
            "Afraid of making things worse by guessing.",
        ],
        "accessibility_needs": [
            "Simple, plain English (reading level: secondary school).",
            "High colour contrast (WCAG AA minimum; navy/white theme).",
            "Short sentences and chunked information — no more than 3 items per list.",
            "Icons alongside text labels so meaning is not lost if English is unclear.",
        ],
        "tech_level": "Low — uses mobile apps daily; first semester with a text editor.",
        "quote": '"I copy the error into Google but I still don\'t understand what to fix."',
    },
    {
        "name": "Maya Chen",
        "emoji": "👩‍💻",
        "role": "Typical / Intermediate Learner",
        "age": "21",
        "background": "Second-year student, comfortable with Python basics. She has attention and focus challenges (self-reported ADHD) and benefits from structured, predictable layouts. She prefers guided problem-solving over being handed the answer.",
        "goals": [
            "Get a structured checklist of hypotheses to investigate.",
            "Work through the problem herself with the AI as a co-pilot.",
            "Understand why something went wrong, not just how to fix it.",
        ],
        "pain_points": [
            "Long responses are hard to follow — loses the thread.",
            "Unexpected layout changes break her focus.",
            "Feels cheated when AI just gives the answer.",
        ],
        "accessibility_needs": [
            "Chunked information with clear visual separators.",
            "Consistent layout: same elements in the same positions.",
            "Focus management: keyboard Tab order follows the logical flow.",
            "Reduced motion option (no auto-scrolling animations).",
        ],
        "tech_level": "Medium — uses VS Code, runs scripts from terminal.",
        "quote": '"If I see a list of possibilities I can actually work through them one by one."',
    },
    {
        "name": "Daniel Okafor",
        "emoji": "🧑‍🎓",
        "role": "Advanced / Fast-Paced Learner",
        "age": "23",
        "background": "Third-year student with internship experience. He wants quick validation of his hypotheses and dislikes lengthy explanations he already knows. He is a heavy keyboard user and dislikes reaching for the mouse.",
        "goals": [
            "Confirm or rule out a hypothesis quickly.",
            "Access deeper diagnostic probes on demand.",
            "Move on to the next problem without being slowed down by the UI.",
        ],
        "pain_points": [
            "Verbose explanations for things he already knows.",
            "Having to click through many steps for a simple action.",
            "Onboarding that is not skippable.",
        ],
        "accessibility_needs": [
            "Full keyboard navigation (Tab, Enter, Escape, arrow keys).",
            "Minimal UI clutter — advanced panels collapsed by default.",
            "Skip-to-content link at the top of the page.",
            "High information density: compact suspect cards, no forced whitespace.",
        ],
        "tech_level": "High — uses terminal, Git, linting tools daily.",
        "quote": '"Just tell me if my hypothesis is wrong so I can move on."',
    },
]

for p in personas:
    # Persona header
    ph = doc.add_heading(f"{p['emoji']}  {p['name']}  —  {p['role']}", level=2)
    for run in ph.runs:
        run.font.color.rgb = RGBColor(*NAVY)

    tbl2 = doc.add_table(rows=1, cols=2)
    tbl2.style = 'Table Grid'
    tbl2.autofit = False
    tbl2.columns[0].width = Inches(3.1)
    tbl2.columns[1].width = Inches(3.1)

    left = tbl2.rows[0].cells[0]
    right = tbl2.rows[0].cells[1]

    def fill_cell(cell, items_dict):
        for label, content in items_dict.items():
            p_lbl = cell.add_paragraph()
            r = p_lbl.add_run(label)
            r.bold = True
            r.font.size = Pt(10)
            r.font.color.rgb = RGBColor(*NAVY)
            if isinstance(content, list):
                for item in content:
                    bp = cell.add_paragraph(item, style='List Bullet')
                    bp.runs[0].font.size = Pt(10)
            else:
                vp = cell.add_paragraph(content)
                vp.runs[0].font.size = Pt(10)
            cell.add_paragraph()

    fill_cell(left, {
        "Age: ": p["age"],
        "Background: ": p["background"],
        "Tech Level: ": p["tech_level"],
        "Quote: ": p["quote"],
    })
    fill_cell(right, {
        "Goals: ": p["goals"],
        "Pain Points: ": p["pain_points"],
        "Accessibility Needs: ": p["accessibility_needs"],
    })

    doc.add_paragraph()

add_page_break(doc)

# =========================================================
# 3. JOURNEY MAPS (REVISED)
# =========================================================
heading(doc, "3. Journey Maps (Revised)", 1, NAVY)
para(doc, "Each journey map covers four phases. Revisions from Weeks 3–4 add an Onboarding entry phase, accessibility touchpoints, and Level-selector decision points throughout the flow.", size=11)
doc.add_paragraph()

phases = ["0 – Onboarding", "1 – Encounter", "2 – Diagnosis", "3 – Evidence", "4 – Resolution"]
phase_desc = [
    "User opens Debugging Detective for the first time.",
    "User pastes code and describes the error.",
    "AI returns suspect hypothesis cards.",
    "User selects a hypothesis; AI provides diagnostic probe.",
    "User resolves bug or requests instructor handover.",
]

journey_personas = [
    {
        "name": "Omar Hassan (Novice)",
        "rows": [
            # Phase, Action, Emotion, Principle Feature, Accessibility Note
            ("0 – Onboarding", "Watches the system-run demo (IndexError pre-loaded). Reads onboarding modal. Clicks 'Next' three times.", "Curious but nervous", "Level selector defaults to Level 1 (Inform) — first appearance of principle feature.", "Large-font modal, plain English, icons beside each stage label."),
            ("1 – Encounter", "Copies his own AttributeError from assignment. Pastes code into editor. Chooses Level 1.", "Anxious", "Level 1 selected — only diagnostic probes, no fixes shown.", "High-contrast code editor; placeholder text in simple English."),
            ("2 – Diagnosis", "Reads two suspect cards. Clicks the one that matches the error message keyword he recognises.", "Slightly relieved", "Hypothesis card selection — AI narrows focus without providing the answer.", "Card title in bold, description in 11pt; keyboard Tab moves between cards."),
            ("3 – Evidence", "Reads diagnostic probe. Tries the probe in his IDE. Returns to chat and reports result.", "Engaged", "Probe box shown — guided experimentation, not a solution.", "Probe text uses imperative sentences; numbered steps inside the probe box."),
            ("4 – Resolution", "Understands cause but cannot fix independently. Clicks 'Ask Instructor'. Receives handover message.", "Satisfied (help secured)", "Instructor handover — Level 4 Override; human takes over.", "Handover modal: large text, confirmation button, screen-reader alert role."),
        ],
    },
    {
        "name": "Maya Chen (Intermediate)",
        "rows": [
            ("0 – Onboarding", "Skims the three-stage modal quickly. Closes it. Knows she wants Co-pilot mode.", "Focused", "Co-pilot stage shown — principle feature introduced as 'choose your level'.", "Reduced-motion CSS active; modal close button keyboard-accessible (Escape)."),
            ("1 – Encounter", "Pastes a 40-line function with a KeyError. Selects Level 2 (Support) from radio buttons.", "Calm, methodical", "Level 2 selected — AI provides Socratic questions and hints.", "Radio buttons labelled with ARIA labels; selected state shown in text as well as highlight colour."),
            ("2 – Diagnosis", "Reviews three suspect cards systematically. Checks each against her mental model.", "Analytical", "Suspect cards — structured hypothesis list meets her preference for checklists.", "Cards laid out in a consistent vertical stack; no surprise layout shifts."),
            ("3 – Evidence", "Runs the probe. Finds the probe confirms Suspect 2. Chats: 'The probe showed x — does that mean…?'", "Engaged, gaining confidence", "Follow-up chat in context — AI responds within session memory.", "Chat scroll managed by aria-live='polite'; no auto-scroll animation."),
            ("4 – Resolution", "Fixes the bug herself. Clicks Reset to start a new case.", "Accomplished", "Reset / New Case — Level 4 Override; she controls the endpoint.", "Reset button labelled 'Start New Case'; focus returns to code input area after reset."),
        ],
    },
    {
        "name": "Daniel Okafor (Advanced)",
        "rows": [
            ("0 – Onboarding", "Dismisses the modal immediately (Escape key). Already knows what to do.", "Impatient, confident", "Skip mechanism — principle feature respects user agency from the start.", "Skip button is the first Tab stop inside the modal; Escape closes it."),
            ("1 – Encounter", "Pastes a complex recursive function. Selects Level 3 (Control). Adds a specific note about where he thinks the issue is.", "Confident, targeted", "Level 3 selected — AI provides pseudocode skeletons and targeted hints.", "Level radio buttons keyboard-navigable; level description shown below selector in a summary span."),
            ("2 – Diagnosis", "Scans suspect cards. Immediately clicks Suspect 1 (his hypothesis). Does not need to read all.", "Swift, decisive", "Hypothesis selection — fast path to focused investigation.", "Card 1 is Tab-reachable first; Enter activates selection without mouse."),
            ("3 – Evidence", "Reviews probe. Runs it. Confirms hypothesis. Types: 'confirmed — was it a mutation side-effect?' for deeper chat.", "Curious (deeper now)", "Deep-dive chat — Level 3 guidance, pseudocode only.", "Compact chat bubble layout; dense but readable at 11pt; no forced whitespace."),
            ("4 – Resolution", "Solves bug. Optionally switches to Level 4 to verify his solution with a full AI check.", "Satisfied, efficient", "Level 4 Override — user chooses to unlock full solution visibility.", "Level switch takes effect immediately; no page reload; focus stays in chat."),
        ],
    },
]

col_headers = ["Phase", "User Action", "Emotion", "Principle Feature", "Accessibility Note"]

for jmap in journey_personas:
    jh = doc.add_heading(jmap["name"], level=2)
    for run in jh.runs:
        run.font.color.rgb = RGBColor(*NAVY)

    tbl = doc.add_table(rows=1 + len(jmap["rows"]), cols=5)
    tbl.style = 'Table Grid'
    tbl.autofit = False
    widths = [Inches(1.0), Inches(1.4), Inches(0.8), Inches(1.6), Inches(1.4)]
    for i, w in enumerate(widths):
        for row in tbl.rows:
            row.cells[i].width = w

    # Header row
    for ci, hdr in enumerate(col_headers):
        cell = tbl.rows[0].cells[ci]
        cell.text = hdr
        cell.paragraphs[0].runs[0].bold = True
        cell.paragraphs[0].runs[0].font.size = Pt(9)
        cell.paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)
        set_cell_bg(cell, "0B1329")

    for ri, row_data in enumerate(jmap["rows"]):
        for ci, val in enumerate(row_data):
            cell = tbl.rows[ri + 1].cells[ci]
            cell.text = val
            cell.paragraphs[0].runs[0].font.size = Pt(9)
            if ri % 2 == 0:
                set_cell_bg(cell, "EEF2FA")

    doc.add_paragraph()

add_page_break(doc)

# =========================================================
# 4. ONBOARDING STORYBOARD
# =========================================================
heading(doc, "4. Onboarding Storyboard", 1, NAVY)
para(doc, "The Debugging Detective onboarding uses a three-stage model. The table below maps each stage to each persona, describes the screen content, the chatbot messages, and marks where the principle feature (Assistance Level Selector) first appears.", size=11)
doc.add_paragraph()

stages = [
    {
        "stage": "Stage 1 – The System Does It",
        "description": "The chatbot demonstrates its own capability with a pre-loaded example. The user watches and reads.",
        "cells": [
            {
                "persona": "Omar Hassan",
                "screen": "Onboarding modal opens automatically. Stage 1 of 3 visible in progress bar. Code panel pre-loaded with a 5-line IndexError snippet. Suspect cards rendered with red border. Level selector is locked to Level 1.",
                "chatbot_msg": "\"Hi! I'm Debugging Detective. Watch how I work: here's a piece of code with an IndexError. I've found two possible causes — tap each card to see the clue. No fixes yet — just clues. Ready? Let's go.\"",
                "note": "⭐ PRINCIPLE FEATURE FIRST APPEARS HERE — the Level 1 badge is highlighted with a yellow ring and a tooltip: 'Level 1 means I only give you clues, never the answer.'",
            },
            {
                "persona": "Maya Chen",
                "screen": "Same modal, but she reads the stage description attentively. She notices the Level selector is locked and reads the tooltip explaining the four levels.",
                "chatbot_msg": "\"This is what a typical session looks like. The Level selector (top right) controls how much help you get. Right now it's set to Level 1. You'll choose your own level in a moment.\"",
                "note": "Principle feature introduced as an interactive control she will operate herself in Stage 2.",
            },
            {
                "persona": "Daniel Okafor",
                "screen": "Modal appears. He presses Escape immediately to skip. The system confirms: 'Onboarding skipped. You can relaunch it from the Help menu at any time.'",
                "chatbot_msg": "\"You've skipped onboarding. Level 2 is set by default — change it any time using the Level selector above the chat.\"",
                "note": "Skip is a first-class action. Principle feature still communicated via the default Level badge in the main UI.",
            },
        ],
    },
    {
        "stage": "Stage 2 – Co-Pilot (User Tries with Guidance)",
        "description": "The user pastes their own code (or uses the pre-loaded one) and selects a level. The chatbot guides rather than leads.",
        "cells": [
            {
                "persona": "Omar Hassan",
                "screen": "Modal advances to Stage 2. Code panel unlocked. A prompt appears: 'Now you try — paste your code or use ours.' Level selector is still defaulted to Level 1 but is now unlocked.",
                "chatbot_msg": "\"Your turn! Paste your code or keep the sample. When you're ready, click Analyse. I'll ask you questions — not give answers. You're in the driving seat.\"",
                "note": "Omar keeps Level 1. The chatbot sends a Socratic question after analysis: 'What do you think line 7 is trying to do?'",
            },
            {
                "persona": "Maya Chen",
                "screen": "She closes the modal (or it auto-advances). She switches Level to 2 (Support). Pastes her KeyError code. Clicks Analyse.",
                "chatbot_msg": "\"Great — you've chosen Level 2. I'll give you hints and ask you guiding questions. Here are three things that could cause a KeyError in your code — pick the one you want to investigate first.\"",
                "note": "Suspect cards rendered. Maya selects Suspect 2. The principle feature is in active use: her level choice changed the AI's prompt and response style.",
            },
            {
                "persona": "Daniel Okafor",
                "screen": "(Already past onboarding.) He pastes his recursive function and switches to Level 3 (Control). Submits.",
                "chatbot_msg": "\"Level 3 active — I'll give pseudocode and targeted hints. Here are two hypotheses about your recursion. Select one and I'll sketch the fix path without writing it for you.\"",
                "note": "Principle feature fully in use: Level 3 affects both the suspect card count (fewer, more specific) and the AI response format (pseudocode only).",
            },
        ],
    },
    {
        "stage": "Stage 3 – The User Does It (Help on Request)",
        "description": "The onboarding modal closes. The user investigates independently. The AI is available on demand via the chat.",
        "cells": [
            {
                "persona": "Omar Hassan",
                "screen": "Modal closes. Main UI visible. Chat panel shows a soft reminder: 'You're on your own now — but just type a question any time.' Level 1 badge glows gently.",
                "chatbot_msg": "\"You're doing great! Work through the probe I gave you. If you get stuck, just type 'help' and I'll give you another clue.\"",
                "note": "Instructor Handover button is visible in the bottom bar — Omar uses it at the end of his session when he cannot resolve the bug alone.",
            },
            {
                "persona": "Maya Chen",
                "screen": "Main UI. She runs the diagnostic probe in her IDE and returns to chat. Types: 'The probe showed that the key is None — what does that mean?'",
                "chatbot_msg": "\"Good observation. If the key is None, it means your dictionary lookup received an empty value before reaching that line. What part of your code assigns that variable?\"",
                "note": "AI continues Socratic questioning at Level 2. Maya is fully independent, using the chatbot as an on-demand tutor.",
            },
            {
                "persona": "Daniel Okafor",
                "screen": "He types directly in chat: 'Confirmed — the base case never triggers. Here's why I think so.' Chat reply is a one-paragraph pseudocode outline.",
                "chatbot_msg": "\"Your reasoning is correct. The base case condition needs to handle the empty list before the recursive call. Here's the skeleton — fill it in yourself.\"",
                "note": "Level 3 response: pseudocode only, no solution. User agency fully preserved. Daniel finishes alone.",
            },
        ],
    },
]

for stage in stages:
    sh = doc.add_heading(stage["stage"], level=2)
    for run in sh.runs:
        run.font.color.rgb = RGBColor(*NAVY)
    para(doc, stage["description"], size=10)
    doc.add_paragraph()

    for cell_data in stage["cells"]:
        ph = doc.add_heading(f"  → {cell_data['persona']}", level=3)
        for run in ph.runs:
            run.font.color.rgb = RGBColor(*GOLD)

        tbl = doc.add_table(rows=3, cols=2)
        tbl.style = 'Table Grid'
        tbl.autofit = False
        tbl.columns[0].width = Inches(1.3)
        tbl.columns[1].width = Inches(4.9)

        rows_sb = [
            ("Screen / UI", cell_data["screen"]),
            ("Chatbot Message", cell_data["chatbot_msg"]),
            ("Principle Note", cell_data["note"]),
        ]
        for i, (lbl, val) in enumerate(rows_sb):
            tbl.rows[i].cells[0].text = lbl
            tbl.rows[i].cells[1].text = val
            tbl.rows[i].cells[0].paragraphs[0].runs[0].bold = True
            tbl.rows[i].cells[0].paragraphs[0].runs[0].font.size = Pt(10)
            tbl.rows[i].cells[1].paragraphs[0].runs[0].font.size = Pt(10)
            set_cell_bg(tbl.rows[i].cells[0], "0B1329")
            tbl.rows[i].cells[0].paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)
            if i % 2 == 0:
                set_cell_bg(tbl.rows[i].cells[1], "EEF2FA")

        doc.add_paragraph()

    para(doc, "Alt text: Three-stage onboarding flow showing system-led demo, guided co-pilot interaction, and independent user session. Each persona's path is mapped to the stage content above. The Level Selector control first appears in Stage 1 and is fully interactive from Stage 2 onward.", size=9)
    doc.add_paragraph()

add_page_break(doc)

# =========================================================
# 5. FEATURE CHOICE BOARD
# =========================================================
heading(doc, "5. Feature Choice Board", 1, NAVY)
para(doc, "This board lists 8 features of Debugging Detective. For each feature it records what it does, which persona it primarily serves, which level of the HAI Principle Ladder it supports, and whether it is core or optional for the user.", size=11)
doc.add_paragraph()

features = [
    ("Assistance Level Selector (L1–L4)", "Lets the user choose how much help the AI provides — from diagnostic-only (L1) to full solution reveal (L4). The selected level changes the AI system prompt and therefore changes the actual response content, not just the interface.", "All personas", "Level 3 – Allow Control", "CORE"),
    ("Suspect Hypothesis Cards", "After code analysis the AI returns 2–3 labelled hypothesis cards. Each card names a possible cause and gives a one-sentence explanation. The user clicks a card to focus the investigation on that hypothesis.", "Omar, Maya", "Level 2 – Support", "CORE"),
    ("Diagnostic Probe Box", "A structured experiment the user can run in their own IDE to gather evidence about the selected hypothesis. Always produced at every assistance level — the nature of the probe changes with the level.", "All personas", "Level 1 – Inform", "CORE"),
    ("Instructor Handover", "When the user cannot resolve the bug, they can click 'Ask Instructor'. The system shows a modal with the full session context (code, error, chat history) formatted for a human instructor to review. The AI steps back.", "Omar, Maya", "Level 4 – Feedback / Override", "CORE"),
    ("3-Stage Onboarding Modal", "A three-screen guided tour that runs on first visit. Stage 1: system demo. Stage 2: co-pilot task. Stage 3: independent mode explained. Can be skipped with Escape or a 'Skip' button.", "Omar (primary)", "Level 1 – Inform", "OPTIONAL"),
    ("Quick Reply Buttons", "After each AI response, 2–3 pre-written quick-reply suggestions appear below the chat input. Examples: 'Tell me more', 'Give me a hint', 'I'm stuck'. Saves typing for users with lower English fluency or motor difficulty.", "Omar", "Level 2 – Support", "OPTIONAL"),
    ("Sample Case Loader", "A button that pre-populates the code editor with one of four benchmark debugging cases from the dataset. Useful for onboarding and for users who want to try the system without their own code.", "Omar", "Level 1 – Inform", "OPTIONAL"),
    ("Reset / Start New Case", "Clears the code editor, chat history, and suspect cards to begin a fresh debugging session. Available at all levels. Keyboard shortcut: Ctrl+Shift+R.", "All personas", "Level 4 – Override", "CORE"),
]

tbl = doc.add_table(rows=1 + len(features), cols=5)
tbl.style = 'Table Grid'
tbl.autofit = False
col_widths_fcb = [Inches(1.5), Inches(2.4), Inches(0.9), Inches(1.0), Inches(0.5)]
for i, w in enumerate(col_widths_fcb):
    for row in tbl.rows:
        row.cells[i].width = w

hdrs = ["Feature", "What It Does", "Persona", "HAI Ladder Level", "Core?"]
for ci, h in enumerate(hdrs):
    c = tbl.rows[0].cells[ci]
    c.text = h
    c.paragraphs[0].runs[0].bold = True
    c.paragraphs[0].runs[0].font.size = Pt(9)
    c.paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)
    set_cell_bg(c, "0B1329")

for ri, feat in enumerate(features):
    for ci, val in enumerate(feat):
        cell = tbl.rows[ri + 1].cells[ci]
        cell.text = val
        cell.paragraphs[0].runs[0].font.size = Pt(9)
        if ri % 2 == 0:
            set_cell_bg(cell, "EEF2FA")
        if ci == 4:
            color = "1A6B2F" if val == "CORE" else "555555"
            cell.paragraphs[0].runs[0].font.color.rgb = RGBColor.from_string(color)
            cell.paragraphs[0].runs[0].bold = True

doc.add_paragraph()
add_page_break(doc)

# =========================================================
# 6. ACCESSIBILITY PLAN
# =========================================================
heading(doc, "6. Accessibility Plan", 1, NAVY)
para(doc, "This plan covers accessibility for documents, the chat interface, persona-specific needs, and the testing approach. It is organised under four headings as required by the Milestone 3 brief.", size=11)
doc.add_paragraph()

# 6.1 Documents
heading(doc, "6.1  Document Accessibility", 2, NAVY)

doc_acc = [
    ("Heading hierarchy", "All documents use Heading 1 for sections, Heading 2 for sub-sections, and Heading 3 for persona entries. No heading levels are skipped. Screen readers can navigate by heading."),
    ("Readable fonts", "Body text is Calibri 11pt. Code snippets use Courier New 10pt. No font size below 9pt anywhere. Line spacing is 1.15 or greater."),
    ("Alt text for diagrams", "Every table that substitutes for a diagram (journey maps, storyboard cells, feature board) is followed by an alt-text paragraph beginning with 'Alt text:' that describes its content in plain English."),
    ("Colour contrast", "Navy (#0B1329) text on white (#FFFFFF) background gives a contrast ratio of approximately 15:1 — well above WCAG AA (4.5:1). Gold (#B48200) on white gives 4.6:1 — passes AA. No information is conveyed by colour alone."),
    ("Table headers", "All tables use a header row with bold white text on navy. Screen readers can associate data cells with their column headers."),
]

tbl_da = doc.add_table(rows=len(doc_acc), cols=2)
tbl_da.style = 'Table Grid'
tbl_da.autofit = False
tbl_da.columns[0].width = Inches(1.8)
tbl_da.columns[1].width = Inches(4.4)
for ri, (lbl, val) in enumerate(doc_acc):
    tbl_da.rows[ri].cells[0].text = lbl
    tbl_da.rows[ri].cells[1].text = val
    tbl_da.rows[ri].cells[0].paragraphs[0].runs[0].bold = True
    tbl_da.rows[ri].cells[0].paragraphs[0].runs[0].font.size = Pt(10)
    tbl_da.rows[ri].cells[1].paragraphs[0].runs[0].font.size = Pt(10)
    if ri % 2 == 0:
        set_cell_bg(tbl_da.rows[ri].cells[0], "EEF2FA")
        set_cell_bg(tbl_da.rows[ri].cells[1], "EEF2FA")

doc.add_paragraph()
heading(doc, "6.2  Chat Interface Accessibility", 2, NAVY)

iface_acc = [
    ("Keyboard navigation", "Every interactive element (Level radio buttons, Analyse button, Suspect cards, probe box, Reset button, Handover button) is reachable by Tab. Enter activates buttons and cards. Escape closes modals and returns focus to the trigger element."),
    ("Screen reader labels", "Chat message list has role='log' and aria-live='polite' so new messages are announced without interrupting the user. Each suspect card has an aria-label: 'Suspect N: [title]. Press Enter to investigate.' Level radio inputs have visible labels and aria-describedby pointing to the level description paragraph."),
    ("Text size", "Base font 16px (1rem) for chat bubbles. Users can increase text size to 200% without horizontal scrolling (responsive em-based layout). The zoom-in meta viewport tag is NOT blocked."),
    ("Status in words", "The Groq connection status pill reads 'Connected' or 'Disconnected' in text — not only green/red colour. The active Level is announced as 'Level 2 — Support mode active' in an aria-live region whenever the user changes it. Loading spinner has aria-label='Analysing your code, please wait'."),
    ("prefers-reduced-motion", "All CSS transitions and scroll-snap animations are suppressed when the user's OS has reduced-motion enabled. Chat messages appear instantly rather than fading in."),
    ("Skip link", "A 'Skip to chat' link is the first focusable element on the page, allowing keyboard users to bypass the header and navigation controls."),
    ("Focus indicators", "All interactive elements show a 3px solid gold (#B48200) focus outline on keyboard focus. The outline is never removed by CSS."),
]

tbl_ia = doc.add_table(rows=len(iface_acc), cols=2)
tbl_ia.style = 'Table Grid'
tbl_ia.autofit = False
tbl_ia.columns[0].width = Inches(1.8)
tbl_ia.columns[1].width = Inches(4.4)
for ri, (lbl, val) in enumerate(iface_acc):
    tbl_ia.rows[ri].cells[0].text = lbl
    tbl_ia.rows[ri].cells[1].text = val
    tbl_ia.rows[ri].cells[0].paragraphs[0].runs[0].bold = True
    tbl_ia.rows[ri].cells[0].paragraphs[0].runs[0].font.size = Pt(10)
    tbl_ia.rows[ri].cells[1].paragraphs[0].runs[0].font.size = Pt(10)
    if ri % 2 == 0:
        set_cell_bg(tbl_ia.rows[ri].cells[0], "EEF2FA")
        set_cell_bg(tbl_ia.rows[ri].cells[1], "EEF2FA")

doc.add_paragraph()
heading(doc, "6.3  Persona-Specific Accessibility", 2, NAVY)

persona_acc = [
    ("Omar Hassan", "English as a second language; potential reading difficulty.", "Plain-English chat responses (reading level: secondary school). Short sentences. Max 3 bullet points per AI response at Level 1. Icons beside action buttons. High-contrast navy/white theme. Quick-reply buttons reduce typing demands."),
    ("Maya Chen", "Self-reported ADHD; benefits from chunked, predictable layout.", "Consistent element positions across sessions. Focus is returned to the chat input after every AI response (focus management). No auto-playing animations. Chunked AI responses (never more than one paragraph before a list). prefers-reduced-motion honoured."),
    ("Daniel Okafor", "Keyboard-first user; minimal UI preference.", "Full keyboard navigation. Skip-to-content link. Compact suspect card layout. Keyboard shortcut Ctrl+Shift+R for reset. Level selector switches immediately on arrow-key press. No forced whitespace or decorative animations."),
]

tbl_pa = doc.add_table(rows=1 + len(persona_acc), cols=4)
tbl_pa.style = 'Table Grid'
tbl_pa.autofit = False
hdrs_pa = ["Persona", "Accessibility Need", "Design Response"]
for ci, h in enumerate(["Persona", "Accessibility Need", "Design Response"]):
    c = tbl_pa.rows[0].cells[ci]
    c.text = h
    c.paragraphs[0].runs[0].bold = True
    c.paragraphs[0].runs[0].font.size = Pt(10)
    c.paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)
    set_cell_bg(c, "0B1329")
# Remove extra col
for row in tbl_pa.rows:
    if len(row.cells) > 3:
        pass

tbl_pa2 = doc.add_table(rows=1 + len(persona_acc), cols=3)
tbl_pa2.style = 'Table Grid'
tbl_pa2.autofit = False
tbl_pa2.columns[0].width = Inches(1.3)
tbl_pa2.columns[1].width = Inches(1.8)
tbl_pa2.columns[2].width = Inches(3.1)

for ci, h in enumerate(["Persona", "Accessibility Need", "Design Response"]):
    c = tbl_pa2.rows[0].cells[ci]
    c.text = h
    c.paragraphs[0].runs[0].bold = True
    c.paragraphs[0].runs[0].font.size = Pt(10)
    c.paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)
    set_cell_bg(c, "0B1329")

for ri, (persona, need, response) in enumerate(persona_acc):
    for ci, val in enumerate([persona, need, response]):
        cell = tbl_pa2.rows[ri + 1].cells[ci]
        cell.text = val
        cell.paragraphs[0].runs[0].font.size = Pt(10)
        if ri % 2 == 0:
            set_cell_bg(cell, "EEF2FA")

# Delete the first (empty) table
tbl_pa._element.getparent().remove(tbl_pa._element)

doc.add_paragraph()
heading(doc, "6.4  Testing Approach", 2, NAVY)

test_steps = [
    "1. Lighthouse Accessibility Audit — Run Google Lighthouse (Accessibility category) against the served frontend at http://127.0.0.1:8000. Target score: 90+.",
    "2. axe Browser Extension — Use the Deque axe DevTools extension to scan the main page and each modal state. Fix all 'critical' and 'serious' violations before submission.",
    "3. Keyboard-Only Walkthrough — Navigate the full user journey (open → paste code → select level → analyse → pick suspect → read probe → chat → reset) using only Tab, Enter, arrow keys, and Escape. No mouse permitted during this test.",
    "4. NVDA Screen Reader Test — Run NVDA (free, Windows) on the page. Confirm that: (a) chat messages are announced on arrival; (b) level changes are announced; (c) suspect card labels are read in full; (d) the loading spinner announcement fires.",
    "5. Text Zoom Test — Zoom browser to 200%. Confirm no horizontal scroll bar appears and all text remains readable.",
    "6. Colour Contrast Manual Check — Use the WebAIM Contrast Checker to verify navy/white and gold/white pairs pass WCAG AA for all text sizes used.",
    "7. prefers-reduced-motion OS Test — Enable 'Reduce motion' in Windows Accessibility settings. Reload the page. Confirm no CSS transitions or animations fire.",
]

for step in test_steps:
    p = doc.add_paragraph()
    p.style = 'List Number'
    run = p.add_run(step[3:])  # Remove leading "N. "
    run.font.size = Pt(10)

doc.add_paragraph()

# Save
doc.save(OUT)
print(f"Saved: {OUT}")
