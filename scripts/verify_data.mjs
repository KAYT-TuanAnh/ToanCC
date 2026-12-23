/**
 * Automated data QA audit for the Toán cao cấp static self-study site (Node.js runtime).
 * Mirrors scripts/verify_data.py (Spec 07).
 *
 * Usage:
 *   node scripts/verify_data.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");

const EXPECTED_LESSONS = {
  1: ["1.1", "1.2", "1.3", "1.4"],
  2: ["2.1", "2.2", "2.3", "2.4"],
  3: ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7"],
  4: ["4.1", "4.2", "4.3", "4.4", "4.5"],
  5: ["5.1", "5.2", "5.3", "5.4"],
};
const EXPECTED_GT_COUNTS = { 1: 16, 2: 10, 3: 70, 4: 46, 5: 31 };
const EXPECTED_SUPP_LESSONS = ["4.5", "5.2", "5.3"];
const FORBIDDEN_WORDS = ["tương tự", "dễ thấy", "đơn giản", "...", "làm tiếp"];

function checkLatexBalance(text, location, errors) {
  if (typeof text !== "string") return;
  const cleaned = text.replace(/\\\$/g, "");
  const displayParts = cleaned.split("$$");
  if (displayParts.length % 2 === 0) {
    errors.push(`[LATEX] Unbalanced $$ in ${location}`);
    return;
  }
  for (let idx = 0; idx < displayParts.length; idx += 2) {
    const seg = displayParts[idx];
    const singleCount = (seg.match(/\$/g) || []).length;
    if (singleCount % 2 !== 0) {
      errors.push(`[LATEX] Unbalanced $ in ${location}`);
    }
  }
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "\\" && i + 1 < text.length) {
      i += 1;
      continue;
    }
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth < 0) {
        errors.push(`[LATEX] Extra '}' in ${location}`);
        return;
      }
    }
  }
  if (depth !== 0) {
    errors.push(`[LATEX] Unbalanced '{}' (depth=${depth}) in ${location}`);
  }
}

function checkForbidden(text, location, errors) {
  if (typeof text !== "string") return;
  const lower = text.toLowerCase();
  for (const word of FORBIDDEN_WORDS) {
    if (lower.includes(word)) {
      errors.push(`[FORBIDDEN] '${word}' found in ${location}`);
    }
  }
}

function checkNonEmptySteps(steps, ownerId, validRefs, errors) {
  if (!Array.isArray(steps) || steps.length === 0) {
    errors.push(`[EMPTY] ${ownerId}.loiGiai is empty`);
    return;
  }
  steps.forEach((st, si) => {
    const buoc = st?.buoc ?? "";
    const lyDo = st?.lyDo ?? "";
    const dung = st?.dung ?? [];
    if (!String(buoc).trim()) errors.push(`[EMPTY] ${ownerId}.loiGiai[${si}].buoc`);
    if (!String(lyDo).trim()) errors.push(`[EMPTY] ${ownerId}.loiGiai[${si}].lyDo`);
    if (!Array.isArray(dung) || dung.length === 0) {
      errors.push(`[EMPTY] ${ownerId}.loiGiai[${si}].dung`);
    } else {
      for (const ref of dung) {
        if (!validRefs.has(ref)) {
          errors.push(`[REF] ${ownerId}.loiGiai[${si}].dung invalid '${ref}'`);
        }
      }
    }
    checkForbidden(buoc, `${ownerId}.loiGiai[${si}].buoc`, errors);
    checkForbidden(lyDo, `${ownerId}.loiGiai[${si}].lyDo`, errors);
    checkLatexBalance(buoc, `${ownerId}.loiGiai[${si}].buoc`, errors);
    checkLatexBalance(lyDo, `${ownerId}.loiGiai[${si}].lyDo`, errors);
  });
}

function main() {
  const errors = [];
  const catalogPath = path.join(DATA_DIR, "cong-thuc.json");
  if (!fs.existsSync(catalogPath)) {
    console.error(`ERROR: Missing ${catalogPath}`);
    process.exit(1);
  }
  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  const groups = catalog.nhom || [];
  const formulas = catalog.congThuc || [];
  const validGroups = new Set(groups.map((g) => g.ma));
  const validFormulas = new Set();

  if (groups.length !== 12) {
    errors.push(`[CATALOG] Expected 12 groups, got ${groups.length}`);
  }
  if (formulas.length !== 76) {
    errors.push(`[CATALOG] Expected 76 formulas, got ${formulas.length}`);
  }
  for (const f of formulas) {
    if (validFormulas.has(f.ma)) {
      errors.push(`[CATALOG] Duplicate formula code: ${f.ma}`);
    }
    validFormulas.add(f.ma);
    if (!validGroups.has(f.nhom)) {
      errors.push(`[CATALOG] Formula ${f.ma} references unknown group '${f.nhom}'`);
    }
    checkLatexBalance(f.bieuThuc || "", `cong-thuc:${f.ma}.bieuThuc`, errors);
    checkLatexBalance(f.ghiChu || "", `cong-thuc:${f.ma}.ghiChu`, errors);
  }
  const validRefs = new Set([...validGroups, ...validFormulas]);

  let totalLessons = 0;
  let totalGt = 0;
  let totalSupp = 0;
  const seenExCodes = new Set();
  const suppByLesson = {};

  for (let ch = 1; ch <= 5; ch++) {
    const chPath = path.join(DATA_DIR, `chuong-${ch}.json`);
    if (!fs.existsSync(chPath)) {
      errors.push(`[MISSING] chuong-${ch}.json`);
      continue;
    }
    let data;
    try {
      data = JSON.parse(fs.readFileSync(chPath, "utf8"));
    } catch (err) {
      errors.push(`[JSON] chuong-${ch}.json parse failed: ${err.message}`);
      continue;
    }
    const lessons = data.baiHoc || [];
    const exercises = data.baiTap || [];
    const lessonCodes = lessons.map((b) => b.ma);
    if (JSON.stringify(lessonCodes) !== JSON.stringify(EXPECTED_LESSONS[ch])) {
      errors.push(
        `[LESSONS] C${ch}: expected ${JSON.stringify(EXPECTED_LESSONS[ch])}, got ${JSON.stringify(lessonCodes)}`
      );
    }
    totalLessons += lessons.length;

    for (const ref of data.nen || []) {
      if (!validRefs.has(ref)) errors.push(`[REF] C${ch}.nen invalid code '${ref}'`);
    }
    (data.tongKet || []).forEach((line, idx) =>
      checkLatexBalance(line, `C${ch}.tongKet[${idx}]`, errors)
    );

    const lessonMap = new Map();
    const exByLesson = new Map();
    for (const b of lessons) {
      lessonMap.set(b.ma, b);
      exByLesson.set(b.ma, []);
      for (const ref of b.nen || []) {
        if (!validRefs.has(ref)) errors.push(`[REF] ${b.ma}.nen invalid code '${ref}'`);
      }
      for (const ref of b.congThuc || []) {
        if (!validRefs.has(ref)) errors.push(`[REF] ${b.ma}.congThuc invalid code '${ref}'`);
      }
      (b.lyThuyet || []).forEach((lt, i) => {
        checkLatexBalance(lt.noiDung || "", `${b.ma}.lyThuyet[${i}]`, errors);
      });
      (b.viDu || []).forEach((vd, i) => {
        const vdId = vd.soHieu || `vd-${i}`;
        checkLatexBalance(vd.de || "", `${b.ma}.${vdId}.de`, errors);
        checkNonEmptySteps(vd.loiGiai, `${b.ma}.${vdId}`, validRefs, errors);
      });
    }

    let gtCount = 0;
    for (const ex of exercises) {
      const ema = ex.ma || "";
      if (seenExCodes.has(ema)) errors.push(`[DUP] Duplicate exercise code: ${ema}`);
      seenExCodes.add(ema);

      const bma = ex.baiHoc || "";
      if (!lessonMap.has(bma)) {
        errors.push(`[REF] Exercise ${ema} references unknown baiHoc '${bma}'`);
      } else {
        exByLesson.get(bma).push(ema);
      }

      if (ex.nguon === "giáo trình") {
        gtCount += 1;
      } else if (ex.nguon === "bổ sung") {
        totalSupp += 1;
        suppByLesson[bma] = (suppByLesson[bma] || 0) + 1;
      } else {
        errors.push(`[NGUON] Exercise ${ema} has invalid nguon '${ex.nguon}'`);
      }

      for (const field of ["de", "goiY", "dapSo"]) {
        const val = ex[field] ?? "";
        if (!String(val).trim()) errors.push(`[EMPTY] ${ema}.${field} is empty`);
        checkLatexBalance(val, `${ema}.${field}`, errors);
      }
      for (const ref of ex.nen || []) {
        if (!validRefs.has(ref)) errors.push(`[REF] ${ema}.nen invalid code '${ref}'`);
      }
      for (const ref of ex.congThuc || []) {
        if (!validRefs.has(ref)) errors.push(`[REF] ${ema}.congThuc invalid code '${ref}'`);
      }
      checkNonEmptySteps(ex.loiGiai, ema, validRefs, errors);
    }

    if (gtCount !== EXPECTED_GT_COUNTS[ch]) {
      errors.push(`[COUNT] C${ch} GT exercises: expected ${EXPECTED_GT_COUNTS[ch]}, got ${gtCount}`);
    }
    totalGt += gtCount;

    for (const [bma, b] of lessonMap.entries()) {
      const listed = b.baiTap || [];
      const actual = exByLesson.get(bma) || [];
      if (JSON.stringify(listed) !== JSON.stringify(actual)) {
        errors.push(
          `[SYNC] ${bma}.baiTap != baiTap[].ma list (listed=${listed.length}, actual=${actual.length})`
        );
      }
    }
  }

  if (totalLessons !== 24) {
    errors.push(`[COUNT] Total lessons: expected 24, got ${totalLessons}`);
  }
  if (totalGt !== 173) {
    errors.push(`[COUNT] Total GT exercises: expected 173, got ${totalGt}`);
  }
  for (const reqLesson of EXPECTED_SUPP_LESSONS) {
    if (!suppByLesson[reqLesson]) {
      errors.push(`[SUPP] Missing 'bổ sung' exercises for lesson ${reqLesson}`);
    }
  }

  console.log(`Groups: ${groups.length} | Formulas: ${formulas.length}`);
  console.log(
    `Lessons: ${totalLessons}/24 | GT exercises: ${totalGt}/173 | Supplementary: ${totalSupp} ${JSON.stringify(suppByLesson)}`
  );
  if (errors.length > 0) {
    console.error(`FAIL: ${errors.length} error(s) found:`);
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }
  console.log("PASS: 0 errors.");
}

main();
