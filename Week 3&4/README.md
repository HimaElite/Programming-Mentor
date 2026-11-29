# Debugging Detective Dataset & Validation Suite

This repository contains the synthetic debugging dataset and automated validation tools for **Debugging Detective**, an interactive AI programming mentor focused on university-level Python education.

## Project Files
- `debugging_dataset.json`: Full synthetic dataset containing exactly 40 Python debugging cases across 4 categories (`syntax`, `runtime`, `logic`, `insufficient_context`).
- `validate_dataset.py`: Python validation script that checks JSON structure, schema completeness, category distribution, and executes technical verification tests.
- `dataset_validation_report.md`: Comprehensive validation report detailing schema structure, test execution metrics, and limitations.

## Requirements
- Python 3.8+ (Standard Library only; no external package installation required).

## Instructions to Run Validation Script

1. Open your terminal or command prompt in the project root directory.
2. Execute the validation script:
   ```bash
   python validate_dataset.py
   ```
3. The script will output:
   - Structural and schema validation metrics.
   - Category distribution counts.
   - Per-case execution status (`PASS`, `FAIL`, `METADATA VERIFIED`).
   - Final breakdown of automated passes vs. required manual pedagogical reviews.
