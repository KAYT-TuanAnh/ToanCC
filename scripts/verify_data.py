"""Automated data QA audit for the Toán cao cấp static self-study site (Spec 07).

Usage:
    python scripts/verify_data.py
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"

EXPECTED_LESSONS = {
    1: ["1.1", "1.2", "1.3", "1.4"],
    2: ["2.1", "2.2", "2.3", "2.4"],
    3: ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7"],
    4: ["4.1", "4.2", "4.3", "4.4", "4.5"],
    5: ["5.1", "5.2", "5.3", "5.4"],
}
EXPECTED_GT_COUNTS = {1: 16, 2: 10, 3: 70, 4: 46, 5: 31}
EXPECTED_SUPP_LESSONS = {"4.5", "5.2", "5.3"}
FORBIDDEN_WORDS = ["tương tự", "dễ thấy", "đơn giản", "...", "làm tiếp"]


def check_latex_balance(text: str, location: str, errors: list[str]) -> None:
    if not isinstance(text, str):
        return
    # Remove escaped dollar signs before checking $ parity
    cleaned = text.replace(r"\$", "")
    display_parts = cleaned.split("$$")
    if len(display_parts) % 2 == 0:
        errors.append(f"[LATEX] Unbalanced $$ in {location}")
        return
    # Inside even-indexed segments (outside $$...$$), check single $
    for idx, seg in enumerate(display_parts):
        if idx % 2 == 0:
            single_count = seg.count("$")
            if single_count % 2 != 0:
                errors.append(f"[LATEX] Unbalanced $ in {location}")
    # Check brace balance on non-escaped braces
    depth = 0
    i = 0
    while i < len(text):
        ch = text[i]
        if ch == "\\" and i + 1 < len(text):
            i += 2
            continue
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth < 0:
                errors.append(f"[LATEX] Extra '}}' in {location}")
                return
        i += 1
    if depth != 0:
        errors.append(f"[LATEX] Unbalanced '{{}}' (depth={depth}) in {location}")


def check_forbidden(text: str, location: str, errors: list[str]) -> None:
    if not isinstance(text, str):
        return
    lower = text.lower()
    for word in FORBIDDEN_WORDS:
        if word in lower:
            errors.append(f"[FORBIDDEN] '{word}' found in {location}")


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    catalog_path = DATA_DIR / "cong-thuc.json"
    if not catalog_path.exists():
        print(f"ERROR: Missing {catalog_path}")
        return 1

    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    groups = catalog.get("nhom", [])
    formulas = catalog.get("congThuc", [])
    valid_groups = {g["ma"] for g in groups}
    valid_formulas: set[str] = set()
    for f in formulas:
        code = f.get("ma", "")
        if code in valid_formulas:
            errors.append(f"[CATALOG] Duplicate formula code: {code}")
        valid_formulas.add(code)
        if f.get("nhom") not in valid_groups:
            errors.append(f"[CATALOG] Formula {code} references unknown group '{f.get('nhom')}'")
        check_latex_balance(f.get("bieuThuc", ""), f"cong-thuc:{code}.bieuThuc", errors)
        check_latex_balance(f.get("ghiChu", ""), f"cong-thuc:{code}.ghiChu", errors)
    valid_refs = valid_groups | valid_formulas

    total_lessons = 0
    total_gt = 0
    total_supp = 0
    seen_ex_codes: set[str] = set()
    supp_by_lesson: dict[str, int] = {}

    for ch in range(1, 6):
        path = DATA_DIR / f"chuong-{ch}.json"
        if not path.exists():
            errors.append(f"[MISSING] {path.name}")
            continue
        data = json.loads(path.read_text(encoding="utf-8"))
        lessons = data.get("baiHoc", [])
        exercises = data.get("baiTap", [])
        lesson_codes = [b.get("ma") for b in lessons]
        if lesson_codes != EXPECTED_LESSONS[ch]:
            errors.append(f"[LESSONS] C{ch}: expected {EXPECTED_LESSONS[ch]}, got {lesson_codes}")
        total_lessons += len(lessons)

        for ref in data.get("nen", []):
            if ref not in valid_refs:
                errors.append(f"[REF] C{ch}.nen invalid code '{ref}'")
        for idx, line in enumerate(data.get("tongKet", [])):
            check_latex_balance(line, f"C{ch}.tongKet[{idx}]", errors)

        lesson_map = {b["ma"]: b for b in lessons}
        ex_by_lesson: dict[str, list[str]] = {code: [] for code in lesson_map}

        for b in lessons:
            bma = b["ma"]
            for ref in b.get("nen", []):
                if ref not in valid_refs:
                    errors.append(f"[REF] {bma}.nen invalid code '{ref}'")
            for ref in b.get("congThuc", []):
                if ref not in valid_refs:
                    errors.append(f"[REF] {bma}.congThuc invalid code '{ref}'")
            for i, lt in enumerate(b.get("lyThuyet", [])):
                check_latex_balance(lt.get("noiDung", ""), f"{bma}.lyThuyet[{i}]", errors)
            for i, vd in enumerate(b.get("viDu", [])):
                vd_id = vd.get("soHieu", f"vd-{i}")
                check_latex_balance(vd.get("de", ""), f"{bma}.{vd_id}.de", errors)
                steps = vd.get("loiGiai", [])
                if not steps:
                    errors.append(f"[EMPTY] {bma}.{vd_id}.loiGiai is empty")
                for si, st in enumerate(steps):
                    buoc = st.get("buoc", "")
                    ly_do = st.get("lyDo", "")
                    dung = st.get("dung", [])
                    if not str(buoc).strip():
                        errors.append(f"[EMPTY] {bma}.{vd_id}.loiGiai[{si}].buoc")
                    if not str(ly_do).strip():
                        errors.append(f"[EMPTY] {bma}.{vd_id}.loiGiai[{si}].lyDo")
                    if not dung:
                        errors.append(f"[EMPTY] {bma}.{vd_id}.loiGiai[{si}].dung")
                    for ref in dung:
                        if ref not in valid_refs:
                            errors.append(f"[REF] {bma}.{vd_id}.loiGiai[{si}].dung invalid '{ref}'")
                    check_forbidden(buoc, f"{bma}.{vd_id}.loiGiai[{si}].buoc", errors)
                    check_forbidden(ly_do, f"{bma}.{vd_id}.loiGiai[{si}].lyDo", errors)
                    check_latex_balance(buoc, f"{bma}.{vd_id}.loiGiai[{si}].buoc", errors)
                    check_latex_balance(ly_do, f"{bma}.{vd_id}.loiGiai[{si}].lyDo", errors)

        gt_count = 0
        for ex in exercises:
            ema = ex.get("ma", "")
            if ema in seen_ex_codes:
                errors.append(f"[DUP] Duplicate exercise code: {ema}")
            seen_ex_codes.add(ema)
            bma = ex.get("baiHoc", "")
            if bma not in lesson_map:
                errors.append(f"[REF] Exercise {ema} references unknown baiHoc '{bma}'")
            else:
                ex_by_lesson[bma].append(ema)

            nguon = ex.get("nguon", "")
            if nguon == "giáo trình":
                gt_count += 1
            elif nguon == "bổ sung":
                total_supp += 1
                supp_by_lesson[bma] = supp_by_lesson.get(bma, 0) + 1
            else:
                errors.append(f"[NGUON] Exercise {ema} has invalid nguon '{nguon}'")

            for field in ("de", "goiY", "dapSo"):
                val = ex.get(field, "")
                if not str(val).strip():
                    errors.append(f"[EMPTY] {ema}.{field} is empty")
                check_latex_balance(val, f"{ema}.{field}", errors)

            for ref in ex.get("nen", []):
                if ref not in valid_refs:
                    errors.append(f"[REF] {ema}.nen invalid code '{ref}'")
            for ref in ex.get("congThuc", []):
                if ref not in valid_refs:
                    errors.append(f"[REF] {ema}.congThuc invalid code '{ref}'")

            steps = ex.get("loiGiai", [])
            if not steps:
                errors.append(f"[EMPTY] {ema}.loiGiai is empty")
            for si, st in enumerate(steps):
                buoc = st.get("buoc", "")
                ly_do = st.get("lyDo", "")
                dung = st.get("dung", [])
                if not str(buoc).strip():
                    errors.append(f"[EMPTY] {ema}.loiGiai[{si}].buoc")
                if not str(ly_do).strip():
                    errors.append(f"[EMPTY] {ema}.loiGiai[{si}].lyDo")
                if not dung:
                    errors.append(f"[EMPTY] {ema}.loiGiai[{si}].dung")
                for ref in dung:
                    if ref not in valid_refs:
                        errors.append(f"[REF] {ema}.loiGiai[{si}].dung invalid '{ref}'")
                check_forbidden(buoc, f"{ema}.loiGiai[{si}].buoc", errors)
                check_forbidden(ly_do, f"{ema}.loiGiai[{si}].lyDo", errors)
                check_latex_balance(buoc, f"{ema}.loiGiai[{si}].buoc", errors)
                check_latex_balance(ly_do, f"{ema}.loiGiai[{si}].lyDo", errors)

        if gt_count != EXPECTED_GT_COUNTS[ch]:
            errors.append(f"[COUNT] C{ch} GT exercises: expected {EXPECTED_GT_COUNTS[ch]}, got {gt_count}")
        total_gt += gt_count

        for bma, b in lesson_map.items():
            listed = b.get("baiTap", [])
            actual = ex_by_lesson[bma]
            if listed != actual:
                errors.append(f"[SYNC] {bma}.baiTap != baiTap[].ma list (listed={len(listed)}, actual={len(actual)})")

    if total_lessons != 24:
        errors.append(f"[COUNT] Total lessons: expected 24, got {total_lessons}")
    if total_gt != 173:
        errors.append(f"[COUNT] Total GT exercises: expected 173, got {total_gt}")
    for req_lesson in sorted(EXPECTED_SUPP_LESSONS):
        if supp_by_lesson.get(req_lesson, 0) == 0:
            errors.append(f"[SUPP] Missing 'bổ sung' exercises for lesson {req_lesson}")

    print(f"Groups: {len(groups)} | Formulas: {len(formulas)}")
    print(f"Lessons: {total_lessons}/24 | GT exercises: {total_gt}/173 | Supplementary: {total_supp} {supp_by_lesson}")
    for w in warnings:
        print("WARN:", w)
    if errors:
        print(f"FAIL: {len(errors)} error(s) found:")
        for e in errors:
            print("  -", e)
        return 1
    print("PASS: 0 errors.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
