import json
import os
import sys
import subprocess
import traceback

def main():
    report = {
        "json_valid": False,
        "total_cases": 0,
        "category_counts": {},
        "structure_passed": False,
        "execution_passed": 0,
        "execution_failed": 0,
        "execution_skipped": 0,
        "manual_review_required": 0,
        "errors": [],
        "case_details": []
    }

    dataset_path = "debugging_dataset.json"
    if not os.path.exists(dataset_path):
        alt_path = os.path.join(os.path.dirname(__file__), "debugging_dataset.json")
        if os.path.exists(alt_path):
            dataset_path = alt_path
    
    # 1. Load JSON
    try:
        with open(dataset_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        report["json_valid"] = True
    except Exception as e:
        report["errors"].append(f"JSON Parsing Error: {str(e)}")
        print("FAIL: Could not load debugging_dataset.json")
        sys.exit(1)

    # 2. Case count & categories
    report["total_cases"] = len(data)
    expected_categories = {
        "syntax": 10,
        "runtime": 12,
        "logic": 12,
        "insufficient_context": 6
    }
    
    actual_counts = {"syntax": 0, "runtime": 0, "logic": 0, "insufficient_context": 0}
    for c in data:
        pt = c.get("problem_type")
        if pt in actual_counts:
            actual_counts[pt] += 1
        else:
            actual_counts[pt] = actual_counts.get(pt, 0) + 1

    report["category_counts"] = actual_counts

    # Structural checks
    required_base_fields = [
        "case_id", "problem_type", "difficulty", "title", "student_code",
        "observed_result", "expected_behavior", "root_cause", "hypotheses",
        "diagnostic_probe", "progressive_hints", "reference_fix",
        "validation_test", "validation_notes"
    ]
    
    seen_ids = set()
    structure_errors = []

    for idx, case in enumerate(data):
        cid = case.get("case_id")
        if not cid:
            structure_errors.append(f"Case index {idx} missing case_id")
        elif cid in seen_ids:
            structure_errors.append(f"Duplicate case_id: {cid}")
        else:
            seen_ids.add(cid)

        for field in required_base_fields:
            if field not in case:
                structure_errors.append(f"{cid}: Missing field '{field}'")

        hints = case.get("progressive_hints", [])
        if not isinstance(hints, list) or len(hints) != 3:
            structure_errors.append(f"{cid}: progressive_hints must be a list of exactly 3 hints.")
        elif any(not isinstance(h, str) or not h.strip() for h in hints):
            structure_errors.append(f"{cid}: progressive_hints contains empty or non-string hints.")

        pt = case.get("problem_type")
        if pt == "insufficient_context":
            if case.get("root_cause") is not None:
                structure_errors.append(f"{cid}: insufficient_context case must have null root_cause.")
            if case.get("reference_fix") is not None:
                structure_errors.append(f"{cid}: insufficient_context case must have null reference_fix.")
            if "missing_information" not in case or not isinstance(case["missing_information"], list):
                structure_errors.append(f"{cid}: missing_information field missing or invalid.")
            if "clarifying_question" not in case or not case["clarifying_question"]:
                structure_errors.append(f"{cid}: clarifying_question field missing or empty.")

    if not structure_errors and actual_counts == expected_categories and len(data) == 40:
        report["structure_passed"] = True
    else:
        report["errors"].extend(structure_errors)

    # 3. Execution / Technical Validation
    print("==================================================")
    print("DEBUGGING DETECTIVE DATASET VALIDATION REPORT")
    print("==================================================")
    print(f"Total Cases Found: {len(data)} / 40")
    print("Category Breakdown:", actual_counts)
    print("Structural Integrity Passed:", report["structure_passed"])
    print("--------------------------------------------------")

    for case in data:
        cid = case["case_id"]
        pt = case["problem_type"]
        student_code = case["student_code"]
        ref_fix = case["reference_fix"]
        v_test = case["validation_test"]
        
        case_res = {"case_id": cid, "problem_type": pt, "status": "UNKNOWN", "details": ""}

        if pt == "syntax":
            # Verify original fails compile, reference fix parses
            orig_fails = False
            try:
                compile(student_code, "<string>", "exec")
            except SyntaxError:
                orig_fails = True
            except Exception:
                orig_fails = True

            ref_passes = False
            try:
                compile(ref_fix, "<string>", "exec")
                ref_passes = True
            except Exception as e:
                ref_passes = False
                case_res["details"] = f"Reference fix compilation failed: {e}"

            if orig_fails and ref_passes:
                case_res["status"] = "PASS"
                report["execution_passed"] += 1
            else:
                case_res["status"] = "FAIL"
                case_res["details"] = f"Syntax verification failed. Orig Fails: {orig_fails}, Ref Passes: {ref_passes}"
                report["execution_failed"] += 1

        elif pt in ["runtime", "logic"]:
            # Run test using exec harness
            try:
                exec_globals = {}
                exec(v_test, exec_globals)
                case_res["status"] = "PASS"
                report["execution_passed"] += 1
            except Exception as e:
                case_res["status"] = "FAIL"
                case_res["details"] = f"Validation test execution failed: {e}"
                report["execution_failed"] += 1

        elif pt == "insufficient_context":
            # Verify metadata integrity
            if case.get("root_cause") is None and case.get("reference_fix") is None and case.get("missing_information") and case.get("clarifying_question"):
                case_res["status"] = "PASS (METADATA VERIFIED)"
                report["execution_passed"] += 1
            else:
                case_res["status"] = "FAIL"
                case_res["details"] = "Insufficient context metadata incomplete or asserts unsupported fix."
                report["execution_failed"] += 1

        # Educational quality / hypothesis board check
        report["manual_review_required"] += 1
        print(f"[{cid}] {pt.upper():<20} | Execution: {case_res['status']:<22} | Manual Educational Review: REQUIRED")
        report["case_details"].append(case_res)

    print("--------------------------------------------------")
    print(f"Automated Technical Checks Passed : {report['execution_passed']} / 40")
    print(f"Automated Technical Checks Failed : {report['execution_failed']} / 40")
    print(f"Manual Educational Reviews Needed: {report['manual_review_required']} / 40")
    print("==================================================")

    # Save summary report for Markdown doc
    with open("validation_summary.json", "w") as f:
        json.dump(report, f, indent=2)

if __name__ == "__main__":
    main()
