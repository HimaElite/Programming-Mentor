"""
Combine all Week 6-7 deliverables into one master document.
Order:
  1. Cover page
  2. Table of Contents
  3. Design Pack (all 6 sections)
  4. Test Set (as a formatted table)
  5. Demo Script
  6. Prompt Log (Appendix A)
"""
from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.opc.constants import RELATIONSHIP_TYPE as RT
import copy, re

DELIVERABLES = r"D:\Study\College\4\HAI\Project HCAI\docs\deliverables"
OUT = rf"{DELIVERABLES}\Outlast_W6-7_All_Deliverables.docx"

DESIGN_PACK  = rf"{DELIVERABLES}\Outlast_W6-7_Design_Pack.docx"
TEST_SET_XL  = rf"{DELIVERABLES}\Outlast_W6-7_Test_Set.xlsx"
DEMO_SCRIPT  = rf"{DELIVERABLES}\Outlast_W6-7_Demo_Script.docx"
PROMPT_LOG   = rf"{DELIVERABLES}\Outlast_W6-7_Prompt_Log.docx"

NAVY = (11, 19, 41)
GOLD = (180, 130, 0)
GRAY = (100, 100, 100)
WHITE = (255, 255, 255)

# ── helpers ────────────────────────────────────────────────────────────────

def set_cell_bg(cell, hex_color):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), hex_color)
    tcPr.append(shd)

def add_page_break(doc):
    doc.add_page_break()

def section_divider(doc, label, number):
    """Full-width dark navy section separator with number + label."""
    doc.add_paragraph()
    tbl = doc.add_table(rows=1, cols=1)
    tbl.style = 'Table Grid'
    tbl.autofit = False
    tbl.columns[0].width = Inches(6.3)
    cell = tbl.rows[0].cells[0]
    set_cell_bg(cell, "0B1329")
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(f"{'━' * 10}  {number}  {label}  {'━' * 10}")
    r.bold = True
    r.font.size = Pt(14)
    r.font.color.rgb = RGBColor(255, 215, 0)
    doc.add_paragraph()

def copy_body_from(source_doc, dest_doc, skip_first_n_paras=0):
    """Copy body elements (paragraphs + tables) from source into dest."""
    from docx.oxml import OxmlElement
    skipped = 0
    for elem in source_doc.element.body:
        tag = elem.tag.split('}')[-1] if '}' in elem.tag else elem.tag
        if tag == 'sectPr':
            continue  # skip section properties
        if tag == 'p' and skipped < skip_first_n_paras:
            # check if it's truly a content para (not empty)
            text = ''.join(r.text for r in elem.iter() if r.tag.endswith('}t'))
            if text.strip():
                skipped += 1
                continue
        new_elem = copy.deepcopy(elem)
        dest_doc.element.body.append(new_elem)

# ── build master document ──────────────────────────────────────────────────

doc = Document()

# page margins
for section in doc.sections:
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)

# ══════════════════════════════════════════════════════════════════
# COVER PAGE
# ══════════════════════════════════════════════════════════════════
doc.add_paragraph()
doc.add_paragraph()

for line, size, bold, color in [
    ("DEBUGGING DETECTIVE", 32, True,  NAVY),
    ("Weeks 6–7 — Complete Submission Package", 18, True,  GOLD),
    ("", 11, False, GRAY),
    ("Team Outlast", 14, True,  NAVY),
    ("Ahmed Abdallah  ·  Osama Hassan  ·  Ibrahim Belal", 11, False, GRAY),
    ("Ahmed Wahied  ·  Ahmed Yassin", 11, False, GRAY),
    ("", 11, False, GRAY),
    ("Human-Centred AI  |  November 2026", 11, False, GRAY),
    ("HAI Principle: User Control and Agency", 12, True,  NAVY),
]:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if line:
        r = p.add_run(line)
        r.bold = bold
        r.font.size = Pt(size)
        r.font.color.rgb = RGBColor(*color)

doc.add_paragraph()
doc.add_paragraph()

# Contents overview table
tbl_cov = doc.add_table(rows=5, cols=2)
tbl_cov.style = 'Table Grid'
tbl_cov.autofit = False
tbl_cov.columns[0].width = Inches(0.6)
tbl_cov.columns[1].width = Inches(5.7)

contents = [
    ("1", "Design Pack  —  Team Card · Personas · Journey Maps · Onboarding Storyboard · Feature Choice Board · Accessibility Plan"),
    ("2", "Test Set  —  35 labeled prompts (normal / edge case / out of scope / unsafe)"),
    ("3", "Demo Script  —  7-segment timestamped recording guide (3–5 min video)"),
    ("4", "Prompt Log  —  Appendix A: 12 entries across Weeks 6 & 7"),
]
for ri, (num, text) in enumerate(contents):
    c0 = tbl_cov.rows[ri].cells[0]
    c1 = tbl_cov.rows[ri].cells[ri].cells[1] if False else tbl_cov.rows[ri].cells[1]
    c0.text = num
    c1.text = text
    c0.paragraphs[0].runs[0].bold = True
    c0.paragraphs[0].runs[0].font.size = Pt(11)
    c0.paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)
    c1.paragraphs[0].runs[0].font.size = Pt(11)
    set_cell_bg(c0, "0B1329")
    if ri % 2 == 0:
        set_cell_bg(c1, "EEF2FA")

# fix extra row
if len(tbl_cov.rows) > 4:
    extra = tbl_cov.rows[4]._tr
    extra.getparent().remove(extra)

add_page_break(doc)

# ══════════════════════════════════════════════════════════════════
# SECTION 1 — DESIGN PACK
# ══════════════════════════════════════════════════════════════════
section_divider(doc, "DESIGN PACK", "SECTION 1")

src = Document(DESIGN_PACK)
copy_body_from(src, doc, skip_first_n_paras=4)   # skip cover title/subtitle paras

add_page_break(doc)

# ══════════════════════════════════════════════════════════════════
# SECTION 2 — TEST SET  (render from xlsx directly)
# ══════════════════════════════════════════════════════════════════
section_divider(doc, "TEST SET  (35 Prompts)", "SECTION 2")

import openpyxl
wb = openpyxl.load_workbook(TEST_SET_XL)
ws = wb.active

rows_data = list(ws.iter_rows(values_only=True))
header_row = rows_data[0]
data_rows  = rows_data[1:]

# intro
p_ts = doc.add_paragraph()
r_ts = p_ts.add_run(
    f"This test set contains {len(data_rows)} labeled prompts covering all four type categories "
    "(normal, edge case, out of scope, unsafe) and all three personas (Omar, Maya, Daniel). "
    "Prompts marked 'Yes' in the last column directly test the User Control and Agency principle."
)
r_ts.font.size = Pt(10)
doc.add_paragraph()

col_widths_ts = [Inches(0.45), Inches(2.0), Inches(2.0), Inches(0.75), Inches(0.75), Inches(0.75)]

tbl_ts = doc.add_table(rows=1 + len(data_rows), cols=6)
tbl_ts.style = 'Table Grid'
tbl_ts.autofit = False
for ci, w in enumerate(col_widths_ts):
    for row in tbl_ts.rows:
        row.cells[ci].width = w

# header
for ci, h in enumerate(header_row):
    cell = tbl_ts.rows[0].cells[ci]
    cell.text = str(h) if h else ""
    cell.paragraphs[0].runs[0].bold = True
    cell.paragraphs[0].runs[0].font.size = Pt(8)
    cell.paragraphs[0].runs[0].font.color.rgb = RGBColor(255, 255, 255)
    set_cell_bg(cell, "0B1329")
    cell.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER

# type → bg color
type_bg = {
    "normal":       "D6E8D6",
    "edge case":    "FFF3CD",
    "out of scope": "FFE0CC",
    "unsafe":       "FFD6D6",
}

for ri, row_vals in enumerate(data_rows):
    row_type = str(row_vals[3]).lower() if row_vals[3] else ""
    bg = type_bg.get(row_type, "FFFFFF")
    for ci, val in enumerate(row_vals):
        cell = tbl_ts.rows[ri + 1].cells[ci]
        cell.text = str(val) if val is not None else ""
        cell.paragraphs[0].runs[0].font.size = Pt(8)
        set_cell_bg(cell, bg)
        cell.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.LEFT
        # bold principle col
        if ci == 5:
            cell.paragraphs[0].runs[0].bold = (str(val) == "Yes")
            if str(val) == "Yes":
                cell.paragraphs[0].runs[0].font.color.rgb = RGBColor(26, 107, 47)

# legend
doc.add_paragraph()
p_leg = doc.add_paragraph()
r_leg = p_leg.add_run("Colour legend: ")
r_leg.bold = True; r_leg.font.size = Pt(9)
r_leg2 = p_leg.add_run(
    "Green = normal  |  Yellow = edge case  |  Orange = out of scope  |  Red = unsafe"
)
r_leg2.font.size = Pt(9)

add_page_break(doc)

# ══════════════════════════════════════════════════════════════════
# SECTION 3 — DEMO SCRIPT
# ══════════════════════════════════════════════════════════════════
section_divider(doc, "DEMO SCRIPT", "SECTION 3")

src2 = Document(DEMO_SCRIPT)
copy_body_from(src2, doc, skip_first_n_paras=3)

add_page_break(doc)

# ══════════════════════════════════════════════════════════════════
# SECTION 4 — PROMPT LOG  (Appendix A)
# ══════════════════════════════════════════════════════════════════
section_divider(doc, "PROMPT LOG  —  Appendix A", "SECTION 4")

src3 = Document(PROMPT_LOG)
copy_body_from(src3, doc, skip_first_n_paras=3)

# ── final save ─────────────────────────────────────────────────────────────
# Remove trailing empty section property if any
body = doc.element.body
last = body[-1]
if last.tag.endswith('}sectPr'):
    pass  # keep the final sectPr

doc.save(OUT)
print(f"Saved: {OUT}")
print(f"Sections: Cover + Design Pack + Test Set ({len(data_rows)} rows) + Demo Script + Prompt Log")
