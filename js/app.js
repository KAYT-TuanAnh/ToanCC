(function () {
  "use strict";

  const CHAPTER_META = [
    {
      so: 1,
      ma: "C1",
      ten: "Chương I. Ma trận – Định thức",
      moTaNen: "Số học với số âm và phân số, hằng đẳng thức, phân tích nhân tử, hệ thức lượng giác cơ bản.",
      nen: ["N-DS", "N-LG"],
      baiHoc: [
        { ma: "1.1", ten: "Ma trận" },
        { ma: "1.2", ten: "Định thức" },
        { ma: "1.3", ten: "Ma trận nghịch đảo" },
        { ma: "1.4", ten: "Hạng của ma trận" }
      ]
    },
    {
      so: 2,
      ma: "C2",
      ten: "Chương II. Hệ phương trình tuyến tính",
      moTaNen: "Phương pháp thế và cộng đại số, giải phương trình chứa tham số. Nên học Chương I trước.",
      nen: ["N-DS", "C1"],
      baiHoc: [
        { ma: "2.1", ten: "Khái niệm, hệ thuần nhất, hệ Cramer" },
        { ma: "2.2", ten: "Định lý Kronecker – Capelli" },
        { ma: "2.3", ten: "Giải bằng Cramer, ma trận nghịch đảo, Gauss" },
        { ma: "2.4", ten: "Giải và biện luận" }
      ]
    },
    {
      so: 3,
      ma: "C3",
      ten: "Chương III. Hàm số và phép tính vi phân",
      moTaNen: "Tập xác định, mũ – logarit, lượng giác, giới hạn, đạo hàm cấp 3, xét dấu, đường tròn và parabol.",
      nen: ["N-DS", "N-ML", "N-LG", "N-GH", "N-DH", "N-HH"],
      baiHoc: [
        { ma: "3.1", ten: "Hàm số một biến số" },
        { ma: "3.2", ten: "Hàm số hai biến số" },
        { ma: "3.3", ten: "Giới hạn và sự liên tục của hàm hai biến" },
        { ma: "3.4", ten: "Đạo hàm và vi phân hàm một biến, cấp cao" },
        { ma: "3.5", ten: "Đạo hàm và vi phân hàm hai biến" },
        { ma: "3.6", ten: "Tính gần đúng, công thức Taylor" },
        { ma: "3.7", ten: "Cực trị, cực trị có điều kiện, GTLN và GTNN" }
      ]
    },
    {
      so: 4,
      ma: "C4",
      ten: "Chương IV. Phép tính tích phân",
      moTaNen: "Đạo hàm, bảng nguyên hàm cấp 3, lượng giác, phân tích phân thức và giới hạn.",
      nen: ["N-DS", "N-LG", "N-GH", "N-DH", "N-NH"],
      baiHoc: [
        { ma: "4.1", ten: "Nguyên hàm và tích phân bất định" },
        { ma: "4.2", ten: "Đổi biến số và tích phân từng phần" },
        { ma: "4.3", ten: "Tích phân hàm hữu tỉ, vô tỉ, lượng giác" },
        { ma: "4.4", ten: "Tích phân xác định và Newton – Leibniz" },
        { ma: "4.5", ten: "Tích phân suy rộng" }
      ]
    },
    {
      so: 5,
      ma: "C5",
      ten: "Chương V. Phương trình vi phân",
      moTaNen: "Đại số (phương trình bậc hai, số phức cơ bản), mũ – logarit, lượng giác, đạo hàm và nguyên hàm.",
      nen: ["N-DS", "N-ML", "N-LG", "N-DH", "N-NH"],
      baiHoc: [
        { ma: "5.1", ten: "Khái niệm chung & Điều kiện tồn tại nghiệm" },
        { ma: "5.2", ten: "Phương trình vi phân cấp 1" },
        { ma: "5.3", ten: "Phương trình vi phân cấp 2 — Khái niệm & Phương trình khuyết" },
        { ma: "5.4", ten: "Phương trình vi phân tuyến tính cấp 2 hệ số hằng" }
      ]
    }
  ];

  const ROMAN_TO_CHAPTER = {
    I: 1,
    II: 2,
    III: 3,
    IV: 4,
    V: 5
  };

  const THEORY_TYPE_LABEL = {
    dinhNghia: "Định nghĩa",
    dinhLy: "Định lý",
    menhDe: "Mệnh đề",
    heQua: "Hệ quả",
    chuY: "Chú ý",
    vanBan: ""
  };

  const ALLOWED_HTML_TAGS = new Set([
    "p", "br", "b", "strong", "i", "em", "u", "sub", "sup", "code",
    "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td",
    "div", "span"
  ]);

  const state = {
    catalog: null,
    groupsByCode: new Map(),
    formulasByCode: new Map(),
    formulasByGroup: new Map(),
    chapters: new Map(), // so -> chapter object | null
    chapterPromises: new Map(),
    drawerContext: {
      title: "Công thức",
      congThuc: [],
      nen: [],
      extraCodes: []
    },
    drawerOpen: false,
    handbook: {
      q: "",
      nhom: "all"
    },
    activeRouteKey: ""
  };

  // DOM references
  const appEl = document.getElementById("app");
  const drawerEl = document.getElementById("formula-drawer");
  const drawerBodyEl = document.getElementById("drawer-body");
  const drawerSubtitleEl = document.getElementById("drawer-subtitle");
  const drawerBackdropEl = document.getElementById("drawer-backdrop");
  const drawerTabEl = document.getElementById("drawer-tab");
  const drawerCloseEl = document.getElementById("drawer-close");
  const drawerEdgeEl = document.getElementById("drawer-edge-zone");

  // ================= Utility Functions =================

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeMathContent(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderSafeText(str) {
    if (str == null) return "";
    return escapeMathContent(str).replace(/\n/g, "<br>");
  }

  function sanitizeOuterHtml(html) {
    return html.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g, function (match, tagName, attrs) {
      const tag = tagName.toLowerCase();
      if (!ALLOWED_HTML_TAGS.has(tag)) {
        return escapeMathContent(match);
      }
      if (match.startsWith("</")) {
        return `</${tag}>`;
      }
      const safeAttrs = [];
      if (tag === "td" || tag === "th") {
        const colMatch = attrs.match(/\bcolspan\s*=\s*["']?(\d+)["']?/i);
        const rowMatch = attrs.match(/\browspan\s*=\s*["']?(\d+)["']?/i);
        if (colMatch) safeAttrs.push(`colspan="${colMatch[1]}"`);
        if (rowMatch) safeAttrs.push(`rowspan="${rowMatch[1]}"`);
      }
      if (tag === "ol") {
        const startMatch = attrs.match(/\bstart\s*=\s*["']?(\d+)["']?/i);
        if (startMatch) safeAttrs.push(`start="${startMatch[1]}"`);
      }
      const selfClosing = tag === "br" ? " /" : "";
      const attrStr = safeAttrs.length ? " " + safeAttrs.join(" ") : "";
      return `<${tag}${attrStr}${selfClosing}>`;
    });
  }

  /**
   * Tách và bảo vệ các biểu thức toán học $$...$$ và $...$ trước khi xử lý HTML.
   * Escape &, <, > bên trong delimiter toán học để KaTeX nhận nguyên vẹn bất đẳng thức.
   */
  function renderTheoryHtml(input) {
    if (input == null) return "";
    const text = String(input);
    const out = [];
    let i = 0;
    const len = text.length;

    while (i < len) {
      const ch = text[i];

      if (ch === "\\" && i + 1 < len && text[i + 1] === "$") {
        out.push("\\$");
        i += 2;
        continue;
      }

      if (ch === "$") {
        const isDisplay = i + 1 < len && text[i + 1] === "$";
        const delim = isDisplay ? "$$" : "$";
        let j = i + delim.length;
        let found = -1;

        while (j < len) {
          if (text[j] === "\\" && j + 1 < len && text[j + 1] === "$") {
            j += 2;
            continue;
          }
          if (isDisplay) {
            if (text[j] === "$" && j + 1 < len && text[j + 1] === "$") {
              found = j;
              break;
            }
          } else {
            if (text[j] === "$") {
              found = j;
              break;
            }
          }
          j += 1;
        }

        if (found !== -1) {
          const mathInner = text.slice(i + delim.length, found);
          out.push(delim + escapeMathContent(mathInner) + delim);
          i = found + delim.length;
          continue;
        }
      }

      // gom đoạn văn bản/HTML ngoài toán học
      let nextDollar = text.indexOf("$", i);
      if (nextDollar === -1) nextDollar = len;
      if (nextDollar === i) {
        out.push("$");
        i += 1;
      } else {
        let chunk = text.slice(i, nextDollar);
        // Nếu có HTML tag thì sanitize giữ thẻ hợp lệ, ngược lại giữ \n -> <br>
        if (/<\/?[a-zA-Z]/.test(chunk)) {
          chunk = sanitizeOuterHtml(chunk);
          if (!/<\/?(p|ul|ol|li|table|thead|tbody|tr|th|td|div)\b/i.test(chunk)) {
            chunk = chunk.replace(/\n/g, "<br>");
          }
        } else {
          chunk = escapeMathContent(chunk).replace(/\n/g, "<br>");
        }
        out.push(chunk);
        i = nextDollar;
      }
    }

    return out.join("");
  }

  function normalizeVN(str) {
    return String(str ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9\s\-+^*/().=_]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderMath(container) {
    if (!container) return;

    // Render các công thức bieuThuc bằng katex.render trực tiếp (an toàn tuyệt đối với &, <, >)
    if (window.katex && typeof window.katex.render === "function") {
      const exprNodes = container.querySelectorAll("[data-katex-expr]");
      exprNodes.forEach((node) => {
        if (node.dataset.katexDone === "1") return;
        const expr = node.getAttribute("data-katex-expr") || "";
        try {
          window.katex.render(expr, node, {
            displayMode: true,
            throwOnError: false,
            strict: false
          });
          node.dataset.katexDone = "1";
        } catch (_err) {
          node.textContent = expr;
        }
      });
    }

    // Render các biểu thức inline/display trong văn bản bằng auto-render
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
    }
  }

  function scheduleMathRender(container) {
    if (window.katex && typeof window.renderMathInElement === "function") {
      renderMath(container);
      return;
    }
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (window.katex && typeof window.renderMathInElement === "function") {
        window.clearInterval(timer);
        renderMath(container);
      } else if (tries >= 50) {
        window.clearInterval(timer);
      }
    }, 100);
  }

  // ================= Data Loading =================

  async function loadCatalog() {
    if (state.catalog) return state.catalog;
    const res = await fetch("./data/cong-thuc.json", { cache: "no-cache" });
    if (!res.ok) {
      throw new Error(`Không thể tải data/cong-thuc.json (HTTP ${res.status})`);
    }
    const data = await res.json();
    state.catalog = data;
    state.groupsByCode.clear();
    state.formulasByCode.clear();
    state.formulasByGroup.clear();

    for (const g of data.nhom || []) {
      state.groupsByCode.set(g.ma, g);
      state.formulasByGroup.set(g.ma, []);
    }
    for (const f of data.congThuc || []) {
      state.formulasByCode.set(f.ma, f);
      if (!state.formulasByGroup.has(f.nhom)) {
        state.formulasByGroup.set(f.nhom, []);
      }
      state.formulasByGroup.get(f.nhom).push(f);
    }
    return data;
  }

  async function loadChapter(so) {
    const num = Number(so);
    if (!Number.isInteger(num) || num < 1 || num > 5) return null;
    if (state.chapters.has(num)) return state.chapters.get(num);
    if (state.chapterPromises.has(num)) return state.chapterPromises.get(num);

    const promise = (async () => {
      try {
        const res = await fetch(`./data/chuong-${num}.json`, { cache: "no-cache" });
        if (!res.ok) {
          state.chapters.set(num, null);
          return null;
        }
        const data = await res.json();
        state.chapters.set(num, data);
        return data;
      } catch (_err) {
        state.chapters.set(num, null);
        return null;
      } finally {
        state.chapterPromises.delete(num);
      }
    })();

    state.chapterPromises.set(num, promise);
    return promise;
  }

  function chapterNumberFromLessonCode(ma) {
    const m = String(ma || "").match(/^([1-5])\./);
    return m ? Number(m[1]) : null;
  }

  function chapterNumberFromExerciseCode(ma) {
    const m = String(ma || "").match(/^(III|IV|II|I|V)-/);
    return m ? ROMAN_TO_CHAPTER[m[1]] : null;
  }

  function getGroupName(ma) {
    const g = state.groupsByCode.get(ma);
    return g ? g.ten : ma;
  }

  function isGroupCode(code) {
    return state.groupsByCode.has(code);
  }

  // ================= Formula Card Rendering =================

  function buildFormulaCardHtml(formula, options = {}) {
    const inDrawer = Boolean(options.inDrawer);
    const dataAttrs = [
      `data-formula-code="${escapeHtml(formula.ma)}"`,
      `data-formula-group="${escapeHtml(formula.nhom)}"`
    ];
    if (inDrawer) dataAttrs.push('data-drawer-card="1"');

    const exprHtml = window.katex
      ? `<div class="formula-expr" data-katex-expr="${escapeHtml(formula.bieuThuc)}"></div>`
      : `<div class="formula-expr" data-katex-expr="${escapeHtml(formula.bieuThuc)}">$$${escapeMathContent(formula.bieuThuc)}$$</div>`;

    const noteHtml = formula.ghiChu
      ? `<div class="formula-note">${renderSafeText(formula.ghiChu)}</div>`
      : "";

    return `
      <article class="formula-card" ${dataAttrs.join(" ")}>
        <div class="formula-card-top">
          <span class="formula-code">${escapeHtml(formula.ma)}</span>
          <span class="formula-name">${renderSafeText(formula.ten)}</span>
        </div>
        ${exprHtml}
        ${noteHtml}
      </article>
    `;
  }

  function buildSupplementBadge(nguon) {
    if (nguon === "bổ sung") {
      return '<span class="badge-supplement">Bổ sung</span>';
    }
    return "";
  }

  function buildPrereqChipsHtml(codes, mode = "drawer") {
    if (!Array.isArray(codes) || codes.length === 0) return "";
    return codes
      .map((code) => {
        const g = state.groupsByCode.get(code);
        const f = state.formulasByCode.get(code);
        const label = g ? g.ten : f ? f.ten : code;
        const isChapter = g ? g.loai === "chuong" : /^C[1-5]/.test(code);
        const cls = isChapter ? "chip chip-chapter" : "chip";
        if (mode === "link") {
          return `<a class="${cls}" href="#/so-tay?nhom=${encodeURIComponent(code)}"><span class="chip-code">${escapeHtml(code)}</span><span>${escapeHtml(label)}</span></a>`;
        }
        return `<button type="button" class="${cls}" data-open-code="${escapeHtml(code)}" title="Xem công thức ${escapeHtml(code)}"><span class="chip-code">${escapeHtml(code)}</span><span>${escapeHtml(label)}</span></button>`;
      })
      .join("");
  }

  function buildStepsHtml(steps, scopePrefix) {
    if (!Array.isArray(steps) || steps.length === 0) {
      return '<p class="drawer-empty">Chưa có các bước lời giải.</p>';
    }
    return `
      <div class="steps-list">
        ${steps
          .map((step, idx) => {
            const codes = Array.isArray(step.dung) ? step.dung : [];
            const codesAttr = escapeHtml(JSON.stringify(codes));
            const tagsHtml = codes
              .map((c) => `<span class="formula-tag">${escapeHtml(c)}</span>`)
              .join("");
            const reasonHtml = step.lyDo
              ? `<div class="step-reason"><strong>Lý do:</strong> ${renderTheoryHtml(step.lyDo)}</div>`
              : "";
            return `
              <div class="step-card" role="button" tabindex="0" data-step-id="${escapeHtml(scopePrefix + "-" + idx)}" data-step-codes="${codesAttr}">
                <div class="step-head">
                  <span class="step-num">Bước ${idx + 1}</span>
                  ${codes.length ? '<span class="step-hint">Bấm để tô sáng công thức</span>' : ""}
                </div>
                <div class="step-calc">${renderTheoryHtml(step.buoc || "")}</div>
                ${reasonHtml}
                ${tagsHtml ? `<div class="step-tags">${tagsHtml}</div>` : ""}
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  // ================= Formula Drawer (Y9, D2, D3) =================

  function setDrawerContext(ctx) {
    state.drawerContext = {
      title: ctx.title || "Công thức",
      congThuc: Array.isArray(ctx.congThuc) ? [...new Set(ctx.congThuc)] : [],
      nen: Array.isArray(ctx.nen) ? [...new Set(ctx.nen)] : [],
      extraCodes: []
    };
    renderDrawerContent();
  }

  function ensureCodesInDrawer(codes) {
    if (!Array.isArray(codes) || codes.length === 0) return;
    const existingFormulaCodes = new Set();
    const existingGroups = new Set();

    for (const c of state.drawerContext.congThuc) {
      if (isGroupCode(c)) existingGroups.add(c);
      else existingFormulaCodes.add(c);
    }
    for (const c of state.drawerContext.nen) {
      if (isGroupCode(c)) existingGroups.add(c);
      else existingFormulaCodes.add(c);
    }
    for (const c of state.drawerContext.extraCodes) {
      if (isGroupCode(c)) existingGroups.add(c);
      else existingFormulaCodes.add(c);
    }

    let changed = false;
    for (const raw of codes) {
      const code = String(raw || "").trim();
      if (!code) continue;
      if (isGroupCode(code)) {
        if (!existingGroups.has(code)) {
          state.drawerContext.extraCodes.push(code);
          existingGroups.add(code);
          changed = true;
        }
      } else if (state.formulasByCode.has(code)) {
        const f = state.formulasByCode.get(code);
        if (!existingFormulaCodes.has(code) && !existingGroups.has(f.nhom)) {
          state.drawerContext.extraCodes.push(code);
          existingFormulaCodes.add(code);
          changed = true;
        }
      }
    }

    if (changed) {
      renderDrawerContent();
    }
  }

  function renderDrawerContent() {
    const ctx = state.drawerContext;
    if (drawerSubtitleEl) {
      drawerSubtitleEl.textContent = ctx.title || "Kéo sang phải hoặc bấm × để đóng";
    }

    const parts = [];

    // 1. Nhóm "Công thức của bài"
    const lessonFormulas = [];
    for (const code of ctx.congThuc) {
      if (isGroupCode(code)) {
        for (const f of state.formulasByGroup.get(code) || []) {
          lessonFormulas.push(f);
        }
      } else if (state.formulasByCode.has(code)) {
        lessonFormulas.push(state.formulasByCode.get(code));
      }
    }

    const uniqueLessonFormulas = [];
    const seenLesson = new Set();
    for (const f of lessonFormulas) {
      if (!seenLesson.has(f.ma)) {
        seenLesson.add(f.ma);
        uniqueLessonFormulas.push(f);
      }
    }

    if (uniqueLessonFormulas.length > 0) {
      parts.push(`
        <section class="drawer-section" data-drawer-section="lesson">
          <h3 class="drawer-section-title">
            <span>Công thức của bài</span>
            <span>${uniqueLessonFormulas.length}</span>
          </h3>
          <div class="formula-grid">
            ${uniqueLessonFormulas.map((f) => buildFormulaCardHtml(f, { inDrawer: true })).join("")}
          </div>
        </section>
      `);
    }

    // 2. Nhóm "Kiến thức nền"
    const nenGroups = [];
    const nenSingleFormulas = [];
    const seenGroup = new Set();
    for (const code of ctx.nen) {
      if (isGroupCode(code) && !seenGroup.has(code)) {
        seenGroup.add(code);
        nenGroups.push(code);
      } else if (state.formulasByCode.has(code) && !seenLesson.has(code)) {
        nenSingleFormulas.push(state.formulasByCode.get(code));
      }
    }

    if (nenGroups.length > 0 || nenSingleFormulas.length > 0) {
      const inner = [];
      for (const f of nenSingleFormulas) {
        inner.push(buildFormulaCardHtml(f, { inDrawer: true }));
      }
      for (const gCode of nenGroups) {
        const g = state.groupsByCode.get(gCode);
        const list = state.formulasByGroup.get(gCode) || [];
        inner.push(`
          <div class="drawer-group-block" data-drawer-group="${escapeHtml(gCode)}">
            <div class="drawer-group-label">${escapeHtml(gCode)} — ${escapeHtml(g ? g.ten : gCode)}</div>
            <div class="formula-grid">
              ${list.map((f) => buildFormulaCardHtml(f, { inDrawer: true })).join("")}
            </div>
          </div>
        `);
      }
      parts.push(`
        <section class="drawer-section" data-drawer-section="foundation">
          <h3 class="drawer-section-title">
            <span>Kiến thức nền</span>
            <span>${nenGroups.length ? nenGroups.length + " nhóm" : nenSingleFormulas.length}</span>
          </h3>
          ${inner.join("")}
        </section>
      `);
    }

    // 3. Nhóm bổ sung động (khi bước giải/chip tham chiếu mã chưa có sẵn trong bài)
    if (ctx.extraCodes.length > 0) {
      const extraHtml = [];
      for (const code of ctx.extraCodes) {
        if (isGroupCode(code)) {
          const g = state.groupsByCode.get(code);
          const list = state.formulasByGroup.get(code) || [];
          extraHtml.push(`
            <div class="drawer-group-block" data-drawer-group="${escapeHtml(code)}">
              <div class="drawer-group-label">${escapeHtml(code)} — ${escapeHtml(g ? g.ten : code)}</div>
              <div class="formula-grid">
                ${list.map((f) => buildFormulaCardHtml(f, { inDrawer: true })).join("")}
              </div>
            </div>
          `);
        } else if (state.formulasByCode.has(code)) {
          extraHtml.push(buildFormulaCardHtml(state.formulasByCode.get(code), { inDrawer: true }));
        }
      }
      if (extraHtml.length > 0) {
        parts.push(`
          <section class="drawer-section" data-drawer-section="extra">
            <h3 class="drawer-section-title">
              <span>Công thức tham chiếu</span>
            </h3>
            <div class="formula-grid">${extraHtml.join("")}</div>
          </section>
        `);
      }
    }

    if (parts.length === 0) {
      parts.push('<p class="drawer-empty">Bấm vào một nhãn kiến thức nền hoặc bước giải để xem công thức tương ứng.</p>');
    }

    parts.push('<a href="#/so-tay" class="drawer-footer-link" id="drawer-handbook-link">Mở Sổ tay công thức đầy đủ</a>');

    drawerBodyEl.innerHTML = parts.join("");
    scheduleMathRender(drawerBodyEl);

    const handbookLink = drawerBodyEl.querySelector("#drawer-handbook-link");
    if (handbookLink) {
      handbookLink.addEventListener("click", () => closeDrawer());
    }
  }

  function openDrawer() {
    state.drawerOpen = true;
    drawerEl.classList.add("is-open");
    drawerBackdropEl.classList.add("is-open");
    document.body.classList.add("drawer-open");
    drawerEl.setAttribute("aria-hidden", "false");
    drawerBackdropEl.setAttribute("aria-hidden", "false");
    drawerTabEl.setAttribute("aria-expanded", "true");
    drawerEl.style.transform = "";
  }

  function closeDrawer() {
    state.drawerOpen = false;
    drawerEl.classList.remove("is-open");
    drawerBackdropEl.classList.remove("is-open");
    document.body.classList.remove("drawer-open");
    drawerEl.setAttribute("aria-hidden", "true");
    drawerBackdropEl.setAttribute("aria-hidden", "true");
    drawerTabEl.setAttribute("aria-expanded", "false");
    drawerEl.style.transform = "";
  }

  function toggleDrawer() {
    if (state.drawerOpen) closeDrawer();
    else openDrawer();
  }

  function clearDrawerHighlights() {
    drawerBodyEl.querySelectorAll(".is-highlighted").forEach((el) => {
      el.classList.remove("is-highlighted");
    });
  }

  function highlightInDrawer(codes) {
    const list = Array.isArray(codes) ? codes.filter(Boolean) : [codes].filter(Boolean);
    if (list.length === 0) {
      openDrawer();
      return;
    }

    ensureCodesInDrawer(list);
    openDrawer();
    clearDrawerHighlights();

    let firstTarget = null;
    for (const code of list) {
      if (isGroupCode(code)) {
        const groupBlock = drawerBodyEl.querySelector(`[data-drawer-group="${CSS.escape(code)}"]`);
        if (groupBlock) {
          groupBlock.classList.add("is-highlighted");
          groupBlock.querySelectorAll(".formula-card").forEach((card) => {
            card.classList.add("is-highlighted");
          });
          if (!firstTarget) firstTarget = groupBlock;
        } else {
          // Trường hợp công thức thuộc nhóm nằm trong "Công thức của bài"
          const cards = drawerBodyEl.querySelectorAll(`[data-formula-group="${CSS.escape(code)}"]`);
          cards.forEach((card) => {
            card.classList.add("is-highlighted");
            if (!firstTarget) firstTarget = card;
          });
        }
      } else {
        const card = drawerBodyEl.querySelector(`[data-formula-code="${CSS.escape(code)}"]`);
        if (card) {
          card.classList.add("is-highlighted");
          if (!firstTarget) firstTarget = card;
        }
      }
    }

    if (firstTarget) {
      window.setTimeout(() => {
        firstTarget.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    }
  }

  // ================= Gesture Handling (Mouse + Touch) =================

  function bindDrawerGestures() {
    drawerTabEl.addEventListener("click", toggleDrawer);
    drawerCloseEl.addEventListener("click", closeDrawer);
    drawerBackdropEl.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.drawerOpen) {
        closeDrawer();
      }
    });

    // Kéo từ mép phải (20px) sang trái >= 40px để mở (hỗ trợ cả pointer và touch)
    let edgeDrag = null;

    function startEdgeDrag(clientX, clientY, source) {
      if (state.drawerOpen || edgeDrag) return;
      edgeDrag = { startX: clientX, startY: clientY, source, dx: 0 };
      drawerEl.classList.add("is-dragging");
    }

    function moveEdgeDrag(clientX, clientY, source) {
      if (!edgeDrag || edgeDrag.source !== source) return;
      const dx = clientX - edgeDrag.startX;
      const dy = Math.abs(clientY - edgeDrag.startY);
      if (dy > 60 && Math.abs(dx) < 20) {
        cancelEdgeDrag();
        return;
      }
      edgeDrag.dx = dx;
      if (dx < 0) {
        const w = drawerEl.getBoundingClientRect().width || 360;
        const offset = Math.max(0, w + dx);
        drawerEl.style.transform = `translateX(${offset}px)`;
      }
    }

    function endEdgeDrag(source) {
      if (!edgeDrag || edgeDrag.source !== source) return;
      const dx = edgeDrag.dx;
      drawerEl.classList.remove("is-dragging");
      drawerEl.style.transform = "";
      edgeDrag = null;
      if (dx <= -40) {
        openDrawer();
      }
    }

    function cancelEdgeDrag() {
      if (!edgeDrag) return;
      drawerEl.classList.remove("is-dragging");
      drawerEl.style.transform = "";
      edgeDrag = null;
    }

    if (window.PointerEvent) {
      drawerEdgeEl.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        startEdgeDrag(e.clientX, e.clientY, "pointer");
        try {
          drawerEdgeEl.setPointerCapture(e.pointerId);
        } catch (_err) {
          // ignore
        }
      });
      drawerEdgeEl.addEventListener("pointermove", (e) => {
        moveEdgeDrag(e.clientX, e.clientY, "pointer");
      });
      drawerEdgeEl.addEventListener("pointerup", () => endEdgeDrag("pointer"));
      drawerEdgeEl.addEventListener("pointercancel", cancelEdgeDrag);
    }

    drawerEdgeEl.addEventListener("touchstart", (e) => {
      if (!e.touches || !e.touches.length) return;
      startEdgeDrag(e.touches[0].clientX, e.touches[0].clientY, "touch");
    }, { passive: true });
    drawerEdgeEl.addEventListener("touchmove", (e) => {
      if (!e.touches || !e.touches.length) return;
      moveEdgeDrag(e.touches[0].clientX, e.touches[0].clientY, "touch");
    }, { passive: true });
    drawerEdgeEl.addEventListener("touchend", () => endEdgeDrag("touch"));
    drawerEdgeEl.addEventListener("touchcancel", cancelEdgeDrag);

    // Cho phép kéo sang trái trực tiếp trên nút tai nắm "Công thức"
    let tabDragStartX = null;
    drawerTabEl.addEventListener("touchstart", (e) => {
      if (e.touches && e.touches.length) tabDragStartX = e.touches[0].clientX;
    }, { passive: true });
    drawerTabEl.addEventListener("touchend", (e) => {
      if (tabDragStartX === null) return;
      const endX = (e.changedTouches && e.changedTouches.length) ? e.changedTouches[0].clientX : tabDragStartX;
      if (endX - tabDragStartX <= -30) {
        openDrawer();
      }
      tabDragStartX = null;
    });

    // Kéo ngăn kéo đang mở sang phải >= 50px để đóng
    let drawerDrag = null;

    function isHorizontallyScrollableTarget(target) {
      if (!target || !target.closest) return false;
      const scrollEl = target.closest(".katex-display, .formula-expr");
      return Boolean(scrollEl && scrollEl.scrollWidth > scrollEl.clientWidth + 4);
    }

    function startDrawerDrag(clientX, clientY, target, source) {
      if (!state.drawerOpen || drawerDrag) return;
      if (target && target.closest("button, a, input")) return;
      if (isHorizontallyScrollableTarget(target)) return;
      drawerDrag = { startX: clientX, startY: clientY, source, dx: 0, locked: false };
    }

    function moveDrawerDrag(clientX, clientY, source) {
      if (!drawerDrag || drawerDrag.source !== source) return;
      const dx = clientX - drawerDrag.startX;
      const dy = Math.abs(clientY - drawerDrag.startY);
      if (!drawerDrag.locked) {
        if (dy > 14 && dy > Math.abs(dx)) {
          drawerDrag = null;
          return;
        }
        if (dx > 12) {
          drawerDrag.locked = true;
          drawerEl.classList.add("is-dragging");
        }
      }
      if (drawerDrag && drawerDrag.locked) {
        drawerDrag.dx = Math.max(0, dx);
        drawerEl.style.transform = `translateX(${drawerDrag.dx}px)`;
      }
    }

    function endDrawerDrag(source) {
      if (!drawerDrag || drawerDrag.source !== source) return;
      const dx = drawerDrag.dx;
      const wasLocked = drawerDrag.locked;
      drawerEl.classList.remove("is-dragging");
      drawerEl.style.transform = "";
      drawerDrag = null;
      if (wasLocked && dx >= 50) {
        closeDrawer();
      }
    }

    function cancelDrawerDrag() {
      if (!drawerDrag) return;
      drawerEl.classList.remove("is-dragging");
      drawerEl.style.transform = "";
      drawerDrag = null;
    }

    if (window.PointerEvent) {
      drawerEl.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        startDrawerDrag(e.clientX, e.clientY, e.target, "pointer");
      });
      drawerEl.addEventListener("pointermove", (e) => {
        moveDrawerDrag(e.clientX, e.clientY, "pointer");
      });
      drawerEl.addEventListener("pointerup", () => endDrawerDrag("pointer"));
      drawerEl.addEventListener("pointercancel", cancelDrawerDrag);
    }

    drawerEl.addEventListener("touchstart", (e) => {
      if (!e.touches || !e.touches.length) return;
      startDrawerDrag(e.touches[0].clientX, e.touches[0].clientY, e.target, "touch");
    }, { passive: true });
    drawerEl.addEventListener("touchmove", (e) => {
      if (!e.touches || !e.touches.length) return;
      moveDrawerDrag(e.touches[0].clientX, e.touches[0].clientY, "touch");
    }, { passive: true });
    drawerEl.addEventListener("touchend", () => endDrawerDrag("touch"));
    drawerEl.addEventListener("touchcancel", cancelDrawerDrag);
  }

  // Event delegation for prereq chips (D3) and step cards (D2)
  function bindContentInteractions() {
    appEl.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-open-code]");
      if (chip) {
        const code = chip.getAttribute("data-open-code");
        highlightInDrawer([code]);
        return;
      }

      const stepCard = e.target.closest("[data-step-codes]");
      if (stepCard) {
        activateStepCard(stepCard);
        return;
      }
    });

    appEl.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const stepCard = e.target.closest("[data-step-codes]");
      if (stepCard) {
        e.preventDefault();
        activateStepCard(stepCard);
      }
    });
  }

  function activateStepCard(stepCard) {
    appEl.querySelectorAll(".step-card.is-active").forEach((el) => el.classList.remove("is-active"));
    stepCard.classList.add("is-active");
    let codes = [];
    try {
      codes = JSON.parse(stepCard.getAttribute("data-step-codes") || "[]");
    } catch (_err) {
      codes = [];
    }
    highlightInDrawer(codes);
  }

  // ================= Navigation & Router =================

  function setActiveNav(navKey) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === navKey);
    });
  }

  function parseHash() {
    const raw = window.location.hash || "#/";
    const stripped = raw.startsWith("#") ? raw.slice(1) : raw;
    const [pathPart, queryPart = ""] = stripped.split("?");
    const cleanPath = pathPart || "/";
    const params = new URLSearchParams(queryPart);
    return { path: cleanPath, params };
  }

  async function handleRoute() {
    const { path, params } = parseHash();
    const routeKey = path;
    const changedRoute = routeKey !== state.activeRouteKey;
    state.activeRouteKey = routeKey;

    if (changedRoute) {
      closeDrawer();
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    try {
      await loadCatalog();
    } catch (err) {
      appEl.innerHTML = `<div class="notice-card"><h2>Lỗi tải dữ liệu</h2><p>${escapeHtml(err.message)}</p></div>`;
      return;
    }

    if (path === "/" || path === "") {
      setActiveNav("home");
      renderHome();
      return;
    }

    if (path === "/so-tay") {
      setActiveNav("handbook");
      const q = params.get("q") || "";
      const nhom = params.get("nhom") || "all";
      state.handbook.q = q;
      state.handbook.nhom = nhom;
      renderHandbook();
      return;
    }

    const lessonMatch = path.match(/^\/bai-hoc\/(.+)$/);
    if (lessonMatch) {
      setActiveNav("");
      const ma = decodeURIComponent(lessonMatch[1]);
      await renderLesson(ma);
      return;
    }

    const exMatch = path.match(/^\/bai-tap\/(.+)$/);
    if (exMatch) {
      setActiveNav("");
      const ma = decodeURIComponent(exMatch[1]);
      await renderExercise(ma);
      return;
    }

    setActiveNav("home");
    appEl.innerHTML = `
      <div class="notice-card">
        <h2>Không tìm thấy trang</h2>
        <p>Đường dẫn <code>${escapeHtml(path)}</code> không tồn tại.</p>
        <a href="#/" class="btn btn-primary">Quay về Trang chủ</a>
      </div>
    `;
  }

  // ================= Screen 1: Trang chủ =================

  function buildChapterCardHtml(meta, loadedData) {
    const nenList = (loadedData && Array.isArray(loadedData.nen) && loadedData.nen.length)
      ? loadedData.nen
      : meta.nen;
    const moTaNen = (loadedData && loadedData.moTaNen) ? loadedData.moTaNen : meta.moTaNen;
    const ten = (loadedData && loadedData.ten) ? loadedData.ten : meta.ten;

    const exerciseCounts = new Map();
    let totalEx = 0;
    let totalSupp = 0;
    if (loadedData && Array.isArray(loadedData.baiTap)) {
      for (const bt of loadedData.baiTap) {
        totalEx += 1;
        if (bt.nguon === "bổ sung") totalSupp += 1;
        exerciseCounts.set(bt.baiHoc, (exerciseCounts.get(bt.baiHoc) || 0) + 1);
      }
    }

    const lessons = (loadedData && Array.isArray(loadedData.baiHoc) && loadedData.baiHoc.length)
      ? loadedData.baiHoc
      : meta.baiHoc;

    const badgeHtml = loadedData
      ? `<span class="chapter-meta-badge is-ready">${totalEx} câu luyện${totalSupp ? ` (${totalSupp} bổ sung)` : ""}</span>`
      : '<span class="chapter-meta-badge">Đang cập nhật</span>';

    const lessonItemsHtml = lessons
      .map((bh) => {
        const count = exerciseCounts.get(bh.ma);
        const countLabel = loadedData && count !== undefined ? `${count} bài` : "";
        return `
          <li>
            <a class="lesson-link" href="#/bai-hoc/${encodeURIComponent(bh.ma)}">
              <span><span class="lesson-code">${escapeHtml(bh.ma)}</span> ${escapeHtml(bh.ten)}</span>
              ${countLabel ? `<span class="lesson-count">${escapeHtml(countLabel)}</span>` : ""}
            </a>
          </li>
        `;
      })
      .join("");

    let summaryHtml = "";
    if (loadedData && Array.isArray(loadedData.tongKet) && loadedData.tongKet.length) {
      summaryHtml = `
        <details class="chapter-summary">
          <summary>Tóm tắt trọng tâm chương</summary>
          <ul>
            ${loadedData.tongKet.map((item) => `<li>${renderTheoryHtml(item)}</li>`).join("")}
          </ul>
        </details>
      `;
    }

    return `
      <article class="chapter-card" data-chapter-card="${meta.so}">
        <div class="chapter-card-header">
          <h2 class="chapter-title">${escapeHtml(ten)}</h2>
          ${badgeHtml}
        </div>
        <div class="chapter-prereq">
          <strong>Kiến thức nền:</strong>
          ${buildPrereqChipsHtml(nenList, "link")}
        </div>
        <p class="chapter-prereq-note">${escapeHtml(moTaNen)}</p>
        <ul class="lesson-list">
          ${lessonItemsHtml}
        </ul>
        ${summaryHtml}
      </article>
    `;
  }

  function renderHome() {
    const nenGroups = (state.catalog.nhom || []).filter((g) => g.loai === "nen");

    setDrawerContext({
      title: "Kiến thức nền cấp 3",
      congThuc: [],
      nen: nenGroups.map((g) => g.ma)
    });

    const quickChipsHtml = nenGroups
      .map((g) => {
        const count = (state.formulasByGroup.get(g.ma) || []).length;
        return `
          <a class="chip" href="#/so-tay?nhom=${encodeURIComponent(g.ma)}">
            <span class="chip-code">${escapeHtml(g.ma)}</span>
            <span>${escapeHtml(g.ten)} (${count})</span>
          </a>
        `;
      })
      .join("");

    const chaptersHtml = CHAPTER_META.map((meta) => {
      const loaded = state.chapters.has(meta.so) ? state.chapters.get(meta.so) : null;
      return buildChapterCardHtml(meta, loaded);
    }).join("");

    appEl.innerHTML = `
      <section class="hero-card">
        <h1 class="hero-title">Tự học Toán Cao Cấp</h1>
        <p class="hero-desc">
          Hệ thống lý thuyết, ví dụ minh họa, bài tập có lời giải từng bước kèm liên kết công thức và sổ tay tra cứu đầy đủ kiến thức nền cấp 3.
        </p>
        <div class="hero-actions">
          <a href="#/so-tay" class="btn btn-primary">Mở Sổ tay công thức (${state.catalog.congThuc.length})</a>
          <button type="button" class="btn" id="home-open-drawer">Xem nhanh kiến thức nền</button>
        </div>
      </section>

      <section class="quick-bar" aria-label="Lối vào nhanh kiến thức nền">
        <div class="quick-bar-top">
          <span class="quick-bar-label">Lối vào nhanh — 7 nhóm kiến thức nền cấp 3</span>
          <a href="#/so-tay?nhom=nen" class="btn btn-sm">Xem tất cả</a>
        </div>
        <div class="chip-list">
          ${quickChipsHtml}
        </div>
      </section>

      <section class="chapter-grid" id="home-chapters" aria-label="Danh sách 5 chương">
        ${chaptersHtml}
      </section>
    `;

    const openDrawerBtn = document.getElementById("home-open-drawer");
    if (openDrawerBtn) {
      openDrawerBtn.addEventListener("click", () => openDrawer());
    }

    scheduleMathRender(appEl);

    // Nạp nền dữ liệu các chương để tự nâng cấp số câu luyện và tóm tắt
    for (const meta of CHAPTER_META) {
      if (state.chapters.has(meta.so)) continue;
      loadChapter(meta.so).then((data) => {
        if (!data) return;
        const card = document.querySelector(`[data-chapter-card="${meta.so}"]`);
        if (card) {
          const temp = document.createElement("div");
          temp.innerHTML = buildChapterCardHtml(meta, data);
          const newCard = temp.firstElementChild;
          card.replaceWith(newCard);
          scheduleMathRender(newCard);
        }
      });
    }
  }

  // ================= Screen 2: Trang bài học =================

  async function renderLesson(ma) {
    const chNum = chapterNumberFromLessonCode(ma);
    const meta = CHAPTER_META.find((c) => c.so === chNum);

    if (!chNum || !meta) {
      appEl.innerHTML = `
        <div class="notice-card">
          <h2>Không tìm thấy bài học</h2>
          <p>Mã bài học <code>${escapeHtml(ma)}</code> không hợp lệ.</p>
          <a href="#/" class="btn btn-primary">Quay về Trang chủ</a>
        </div>
      `;
      return;
    }

    appEl.innerHTML = '<div class="loading-state">Đang tải bài học...</div>';
    const chapter = await loadChapter(chNum);

    if (!chapter) {
      const lessonMeta = meta.baiHoc.find((b) => b.ma === ma);
      setDrawerContext({
        title: meta.ten,
        congThuc: [],
        nen: meta.nen
      });
      appEl.innerHTML = `
        <div class="breadcrumb">
          <a href="#/">Trang chủ</a> <span>/</span> <span>${escapeHtml(meta.ten)}</span>
        </div>
        <div class="notice-card">
          <h2>Nội dung chương này đang được cập nhật</h2>
          <p>${lessonMeta ? `Bài <strong>${escapeHtml(lessonMeta.ma)} ${escapeHtml(lessonMeta.ten)}</strong> thuộc ${escapeHtml(meta.ten)} chưa có dữ liệu.` : `Dữ liệu cho ${escapeHtml(meta.ten)} hiện chưa sẵn sàng.`}</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <a href="#/" class="btn btn-primary">Quay về Trang chủ</a>
            <a href="#/so-tay" class="btn">Sổ tay công thức</a>
          </div>
        </div>
      `;
      return;
    }

    const lessons = Array.isArray(chapter.baiHoc) ? chapter.baiHoc : [];
    const lessonIdx = lessons.findIndex((b) => b.ma === ma);
    const lesson = lessonIdx >= 0 ? lessons[lessonIdx] : null;

    if (!lesson) {
      appEl.innerHTML = `
        <div class="notice-card">
          <h2>Không tìm thấy bài học ${escapeHtml(ma)}</h2>
          <a href="#/" class="btn btn-primary">Quay về Trang chủ</a>
        </div>
      `;
      return;
    }

    const lessonCongThuc = Array.isArray(lesson.congThuc) ? lesson.congThuc : [];
    const lessonNen = Array.isArray(lesson.nen) ? lesson.nen : [];

    setDrawerContext({
      title: `Bài ${lesson.ma} — ${lesson.ten}`,
      congThuc: lessonCongThuc,
      nen: lessonNen
    });

    // Block 1: Cần biết trước (Y8, D3)
    const prereqHtml = `
      <section class="section-block" aria-label="Cần biết trước">
        <div class="prereq-bar">
          <span class="prereq-label">Cần biết trước:</span>
          ${lessonNen.length ? buildPrereqChipsHtml(lessonNen, "drawer") : '<span style="color:#475569;font-size:0.88rem;">Không có yêu cầu nền riêng</span>'}
        </div>
      </section>
    `;

    // Block 2: Lý thuyết (Y1)
    const theoryItems = Array.isArray(lesson.lyThuyet) ? lesson.lyThuyet : [];
    const theoryHtml = theoryItems.length
      ? theoryItems
          .map((item) => {
            const loai = item.loai || "vanBan";
            const badgeText = item.soHieu || THEORY_TYPE_LABEL[loai] || "";
            const headerHtml = (badgeText || item.tieuDe)
              ? `<div class="theory-header">
                  ${badgeText ? `<span class="theory-badge">${escapeHtml(badgeText)}</span>` : ""}
                  ${item.tieuDe ? `<span class="theory-title">${renderTheoryHtml(item.tieuDe)}</span>` : ""}
                </div>`
              : "";
            return `
              <article class="theory-box theory-box--${escapeHtml(loai)}">
                ${headerHtml}
                <div class="theory-body">${renderTheoryHtml(item.noiDung || "")}</div>
              </article>
            `;
          })
          .join("")
      : '<p class="empty-state">Chưa có nội dung lý thuyết.</p>';

    // Block 3: Công thức của bài (Y2)
    const formulaCards = [];
    for (const code of lessonCongThuc) {
      if (isGroupCode(code)) {
        for (const f of state.formulasByGroup.get(code) || []) {
          formulaCards.push(buildFormulaCardHtml(f));
        }
      } else if (state.formulasByCode.has(code)) {
        formulaCards.push(buildFormulaCardHtml(state.formulasByCode.get(code)));
      }
    }
    const formulasSectionHtml = formulaCards.length
      ? `<div class="formula-grid">${formulaCards.join("")}</div>`
      : '<p class="empty-state">Bài học này không có công thức chương riêng; xem thêm ở mục Cần biết trước hoặc Sổ tay công thức.</p>';

    // Block 4: Ví dụ minh họa (Y3, Y6)
    const examples = Array.isArray(lesson.viDu) ? lesson.viDu : [];
    const examplesHtml = examples.length
      ? `<div class="example-list">
          ${examples
            .map((vd, idx) => `
              <article class="example-card">
                <div class="example-header">
                  <span class="example-code">${escapeHtml(vd.soHieu || `Ví dụ ${idx + 1}`)}</span>
                </div>
                <div class="example-de">${renderTheoryHtml(vd.de || "")}</div>
                ${buildStepsHtml(vd.loiGiai || [], `vd-${lesson.ma}-${idx}`)}
              </article>
            `)
            .join("")}
        </div>`
      : '<p class="empty-state">Chưa có ví dụ minh họa cho bài học này.</p>';

    // Block 5: Danh sách bài luyện (Y4)
    const exerciseMap = new Map();
    for (const bt of Array.isArray(chapter.baiTap) ? chapter.baiTap : []) {
      exerciseMap.set(bt.ma, bt);
    }
    const lessonExCodes = Array.isArray(lesson.baiTap) && lesson.baiTap.length
      ? lesson.baiTap
      : (Array.isArray(chapter.baiTap) ? chapter.baiTap.filter((b) => b.baiHoc === lesson.ma).map((b) => b.ma) : []);

    const exercisesHtml = lessonExCodes.length
      ? `<div class="exercise-list">
          ${lessonExCodes
            .map((exCode) => {
              const bt = exerciseMap.get(exCode);
              if (!bt) return "";
              return `
                <a class="exercise-row" href="#/bai-tap/${encodeURIComponent(bt.ma)}">
                  <div class="exercise-row-main">
                    <div class="exercise-row-top">
                      <span class="exercise-code">${escapeHtml(bt.ma)}</span>
                      ${buildSupplementBadge(bt.nguon)}
                    </div>
                    <div class="exercise-preview">${renderTheoryHtml(bt.de || "")}</div>
                  </div>
                  <span class="btn btn-sm">Làm bài &rarr;</span>
                </a>
              `;
            })
            .join("")}
        </div>`
      : '<p class="empty-state">Chưa có bài tập luyện cho bài học này.</p>';

    // Pager giữa các bài học
    const prevLesson = lessonIdx > 0 ? lessons[lessonIdx - 1] : null;
    const nextLesson = lessonIdx < lessons.length - 1 ? lessons[lessonIdx + 1] : null;

    appEl.innerHTML = `
      <div class="breadcrumb">
        <a href="#/">Trang chủ</a>
        <span>/</span>
        <span>${escapeHtml(chapter.ten || meta.ten)}</span>
        <span>/</span>
        <span>Bài ${escapeHtml(lesson.ma)}</span>
      </div>

      <header class="page-header">
        <div class="page-kicker">${escapeHtml(chapter.ten || meta.ten)}</div>
        <h1 class="page-title">${escapeHtml(lesson.ma)}. ${escapeHtml(lesson.ten)}</h1>
      </header>

      ${prereqHtml}

      <section class="section-block">
        <h2 class="section-heading">Lý thuyết</h2>
        <div class="theory-list">${theoryHtml}</div>
      </section>

      <section class="section-block">
        <h2 class="section-heading">Công thức của bài</h2>
        ${formulasSectionHtml}
      </section>

      <section class="section-block">
        <h2 class="section-heading">Ví dụ minh họa</h2>
        ${examplesHtml}
      </section>

      <section class="section-block">
        <h2 class="section-heading">Danh sách bài luyện (${lessonExCodes.length})</h2>
        ${exercisesHtml}
      </section>

      <nav class="lesson-pager" aria-label="Chuyển bài học">
        ${prevLesson
          ? `<a class="btn" href="#/bai-hoc/${encodeURIComponent(prevLesson.ma)}">&larr; ${escapeHtml(prevLesson.ma)} ${escapeHtml(prevLesson.ten)}</a>`
          : '<a class="btn" href="#/">&larr; Trang chủ</a>'}
        ${nextLesson
          ? `<a class="btn btn-primary" href="#/bai-hoc/${encodeURIComponent(nextLesson.ma)}">${escapeHtml(nextLesson.ma)} ${escapeHtml(nextLesson.ten)} &rarr;</a>`
          : '<a class="btn" href="#/">Về danh sách chương</a>'}
      </nav>
    `;

    scheduleMathRender(appEl);
  }

  // ================= Screen 3: Trang bài tập =================

  async function renderExercise(ma) {
    const chNum = chapterNumberFromExerciseCode(ma);
    const meta = CHAPTER_META.find((c) => c.so === chNum);

    if (!chNum || !meta) {
      appEl.innerHTML = `
        <div class="notice-card">
          <h2>Không tìm thấy bài tập</h2>
          <p>Mã bài tập <code>${escapeHtml(ma)}</code> không hợp lệ.</p>
          <a href="#/" class="btn btn-primary">Quay về Trang chủ</a>
        </div>
      `;
      return;
    }

    appEl.innerHTML = '<div class="loading-state">Đang tải bài tập...</div>';
    const chapter = await loadChapter(chNum);

    if (!chapter) {
      setDrawerContext({
        title: meta.ten,
        congThuc: [],
        nen: meta.nen
      });
      appEl.innerHTML = `
        <div class="breadcrumb">
          <a href="#/">Trang chủ</a> <span>/</span> <span>${escapeHtml(meta.ten)}</span>
        </div>
        <div class="notice-card">
          <h2>Nội dung chương này đang được cập nhật</h2>
          <p>Bài tập <strong>${escapeHtml(ma)}</strong> thuộc ${escapeHtml(meta.ten)} hiện chưa có dữ liệu.</p>
          <a href="#/" class="btn btn-primary">Quay về Trang chủ</a>
        </div>
      `;
      return;
    }

    const allEx = Array.isArray(chapter.baiTap) ? chapter.baiTap : [];
    const exIdx = allEx.findIndex((b) => b.ma === ma);
    const bt = exIdx >= 0 ? allEx[exIdx] : null;

    if (!bt) {
      appEl.innerHTML = `
        <div class="notice-card">
          <h2>Không tìm thấy bài tập ${escapeHtml(ma)}</h2>
          <a href="#/" class="btn btn-primary">Quay về Trang chủ</a>
        </div>
      `;
      return;
    }

    const prevEx = exIdx > 0 ? allEx[exIdx - 1] : null;
    const nextEx = exIdx < allEx.length - 1 ? allEx[exIdx + 1] : null;
    const lesson = (chapter.baiHoc || []).find((b) => b.ma === bt.baiHoc);

    const exCongThuc = Array.isArray(bt.congThuc) ? bt.congThuc : [];
    const exNen = Array.isArray(bt.nen) ? bt.nen : [];

    setDrawerContext({
      title: `Bài tập ${bt.ma}`,
      congThuc: exCongThuc,
      nen: exNen
    });

    appEl.innerHTML = `
      <div class="exercise-nav-top">
        <a class="btn btn-sm" href="#/bai-hoc/${encodeURIComponent(bt.baiHoc)}">
          &larr; Quay lại bài ${escapeHtml(bt.baiHoc)}${lesson ? `: ${escapeHtml(lesson.ten)}` : ""}
        </a>
        <div class="exercise-nav-pair">
          ${prevEx
            ? `<a class="btn btn-sm" href="#/bai-tap/${encodeURIComponent(prevEx.ma)}">&larr; Bài trước</a>`
            : '<span class="btn btn-sm is-disabled" aria-disabled="true">&larr; Bài trước</span>'}
          ${nextEx
            ? `<a class="btn btn-sm" href="#/bai-tap/${encodeURIComponent(nextEx.ma)}">Bài sau &rarr;</a>`
            : '<span class="btn btn-sm is-disabled" aria-disabled="true">Bài sau &rarr;</span>'}
        </div>
      </div>

      <article class="problem-card">
        <div class="problem-head">
          <h1 class="problem-code" style="margin:0;">Bài ${escapeHtml(bt.ma)}</h1>
          ${buildSupplementBadge(bt.nguon)}
        </div>
        <div class="problem-de">${renderTheoryHtml(bt.de || "")}</div>
        <div class="chapter-prereq" style="margin-bottom:0;">
          <strong>Kiến thức nền:</strong>
          ${exNen.length ? buildPrereqChipsHtml(exNen, "drawer") : '<span style="color:#475569;font-size:0.86rem;">Xem công thức của bài trong ngăn kéo</span>'}
        </div>
      </article>

      <div class="reveal-controls" role="group" aria-label="Mở dần đáp án">
        <button type="button" class="reveal-btn" data-reveal-target="panel-hint" aria-expanded="false" aria-controls="panel-hint">Gợi ý</button>
        <button type="button" class="reveal-btn" data-reveal-target="panel-answer" aria-expanded="false" aria-controls="panel-answer">Đáp số</button>
        <button type="button" class="reveal-btn" data-reveal-target="panel-solution" aria-expanded="false" aria-controls="panel-solution">Lời giải</button>
      </div>

      <section id="panel-hint" class="reveal-panel reveal-panel--hint" hidden>
        <h2 class="reveal-panel-title">Gợi ý</h2>
        <div>${renderTheoryHtml(bt.goiY || "Chưa có gợi ý.")}</div>
      </section>

      <section id="panel-answer" class="reveal-panel reveal-panel--answer" hidden>
        <h2 class="reveal-panel-title">Đáp số</h2>
        <div>${renderTheoryHtml(bt.dapSo || "Chưa có đáp số.")}</div>
      </section>

      <section id="panel-solution" class="reveal-panel reveal-panel--solution" hidden>
        <h2 class="reveal-panel-title">Lời giải từng bước</h2>
        <p class="solution-tip">Bấm vào từng bước để mở ngăn kéo và tô sáng công thức được dùng ở bước đó.</p>
        ${buildStepsHtml(bt.loiGiai || [], `bt-${bt.ma}`)}
      </section>
    `;

    // Ba nút mở dần D1 — mặc định ĐÓNG cả 3
    appEl.querySelectorAll("[data-reveal-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-reveal-target");
        const panel = document.getElementById(targetId);
        if (!panel) return;
        const willOpen = panel.hasAttribute("hidden");
        if (willOpen) {
          panel.removeAttribute("hidden");
          btn.setAttribute("aria-expanded", "true");
          renderMath(panel);
        } else {
          panel.setAttribute("hidden", "");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });

    scheduleMathRender(appEl);
  }

  // ================= Screen 4: Sổ tay công thức =================

  function filterFormulas(query, filterNhom) {
    const qNorm = normalizeVN(query);
    const allFormulas = state.catalog.congThuc || [];

    return allFormulas.filter((f) => {
      const g = state.groupsByCode.get(f.nhom);
      if (filterNhom && filterNhom !== "all") {
        if (filterNhom === "nen") {
          if (!g || g.loai !== "nen") return false;
        } else if (filterNhom === "chuong") {
          if (!g || g.loai !== "chuong") return false;
        } else if (f.nhom !== filterNhom) {
          return false;
        }
      }

      if (!qNorm) return true;

      const haystack = normalizeVN([
        f.ma,
        f.nhom,
        f.ten,
        f.ghiChu || "",
        Array.isArray(f.tuKhoa) ? f.tuKhoa.join(" ") : ""
      ].join(" "));

      return haystack.includes(qNorm);
    });
  }

  function renderHandbookResults(container, statusEl) {
    const { q, nhom } = state.handbook;
    const filtered = filterFormulas(q, nhom);

    if (statusEl) {
      if (q.trim()) {
        statusEl.textContent = `Tìm thấy ${filtered.length} công thức cho "${q.trim()}"`;
      } else {
        statusEl.textContent = `Hiển thị ${filtered.length} / ${state.catalog.congThuc.length} công thức`;
      }
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          Không tìm thấy công thức phù hợp với từ khóa <strong>${escapeHtml(q)}</strong>.
          Thử tìm bằng từ khóa ngắn hơn như <em>Sarrus</em>, <em>từng phần</em>, <em>đạo hàm</em>, <em>N-DH</em>.
        </div>
      `;
      return;
    }

    const byGroup = new Map();
    for (const f of filtered) {
      if (!byGroup.has(f.nhom)) byGroup.set(f.nhom, []);
      byGroup.get(f.nhom).push(f);
    }

    const sectionsHtml = (state.catalog.nhom || [])
      .filter((g) => byGroup.has(g.ma))
      .map((g) => {
        const list = byGroup.get(g.ma);
        const pillCls = g.loai === "nen" ? "group-code-pill is-nen" : "group-code-pill";
        return `
          <section class="handbook-group" data-handbook-group="${escapeHtml(g.ma)}">
            <h2 class="handbook-group-title">
              <span class="${pillCls}">${escapeHtml(g.ma)}</span>
              <span>${escapeHtml(g.ten)}</span>
            </h2>
            <div class="formula-grid">
              ${list.map((f) => buildFormulaCardHtml(f)).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    container.innerHTML = sectionsHtml;
    scheduleMathRender(container);
  }

  function updateHandbookHash() {
    const params = new URLSearchParams();
    if (state.handbook.q.trim()) params.set("q", state.handbook.q.trim());
    if (state.handbook.nhom && state.handbook.nhom !== "all") params.set("nhom", state.handbook.nhom);
    const qs = params.toString();
    const targetHash = qs ? `#/so-tay?${qs}` : "#/so-tay";
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, "", targetHash);
    }
  }

  function renderHandbook() {
    const nenGroups = (state.catalog.nhom || []).filter((g) => g.loai === "nen");
    setDrawerContext({
      title: "Kiến thức nền cấp 3",
      congThuc: [],
      nen: nenGroups.map((g) => g.ma)
    });

    const tabs = [
      { id: "all", label: "Tất cả" },
      { id: "nen", label: "Kiến thức nền cấp 3" },
      { id: "C1", label: "Chương I" },
      { id: "C2", label: "Chương II" },
      { id: "C3", label: "Chương III" },
      { id: "C4", label: "Chương IV" },
      { id: "C5", label: "Chương V" }
    ];

    const isSubNen = nenGroups.some((g) => g.ma === state.handbook.nhom);
    const activeTabId = isSubNen ? "nen" : state.handbook.nhom;

    appEl.innerHTML = `
      <div class="breadcrumb">
        <a href="#/">Trang chủ</a> <span>/</span> <span>Sổ tay công thức</span>
      </div>

      <header class="page-header">
        <div class="page-kicker">Tra cứu nhanh (${state.catalog.nhom.length} nhóm • ${state.catalog.congThuc.length} công thức)</div>
        <h1 class="page-title">Sổ tay công thức</h1>
      </header>

      <section class="handbook-controls" aria-label="Tìm kiếm và lọc công thức">
        <div class="search-wrap">
          <input
            type="search"
            id="handbook-search"
            class="search-input"
            placeholder="Tìm theo tên, mã hoặc từ khóa (vd: Sarrus, từng phần, đạo hàm, N-DH)..."
            value="${escapeHtml(state.handbook.q)}"
            autocomplete="off"
          />
          <button type="button" id="handbook-clear" class="search-clear" aria-label="Xóa từ khóa"${state.handbook.q ? "" : " hidden"}>&times;</button>
        </div>

        <div class="filter-tabs" role="tablist" aria-label="Lọc theo nhóm công thức">
          ${tabs
            .map((t) => `
              <button
                type="button"
                class="filter-tab${activeTabId === t.id ? " is-active" : ""}"
                data-filter-nhom="${escapeHtml(t.id)}"
                role="tab"
                aria-selected="${activeTabId === t.id ? "true" : "false"}"
              >${escapeHtml(t.label)}</button>
            `)
            .join("")}
        </div>

        ${isSubNen || activeTabId === "nen"
          ? `<div class="chip-list" id="handbook-nen-chips">
              ${nenGroups
                .map((g) => `
                  <button
                    type="button"
                    class="chip${state.handbook.nhom === g.ma ? " is-highlighted" : ""}"
                    data-filter-nhom="${escapeHtml(g.ma)}"
                    style="${state.handbook.nhom === g.ma ? "background:#fef08a;border-color:#ca8a04;color:#854d0e;" : ""}"
                  ><span class="chip-code">${escapeHtml(g.ma)}</span><span>${escapeHtml(g.ten)}</span></button>
                `)
                .join("")}
            </div>`
          : ""}
      </section>

      <div id="handbook-status" class="handbook-status" aria-live="polite"></div>
      <div id="handbook-results"></div>
    `;

    const searchInput = document.getElementById("handbook-search");
    const clearBtn = document.getElementById("handbook-clear");
    const statusEl = document.getElementById("handbook-status");
    const resultsEl = document.getElementById("handbook-results");

    renderHandbookResults(resultsEl, statusEl);

    searchInput.addEventListener("input", () => {
      state.handbook.q = searchInput.value;
      clearBtn.hidden = !state.handbook.q;
      updateHandbookHash();
      renderHandbookResults(resultsEl, statusEl);
    });

    clearBtn.addEventListener("click", () => {
      state.handbook.q = "";
      searchInput.value = "";
      clearBtn.hidden = true;
      updateHandbookHash();
      renderHandbookResults(resultsEl, statusEl);
      searchInput.focus();
    });

    appEl.querySelectorAll("[data-filter-nhom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextNhom = btn.getAttribute("data-filter-nhom");
        state.handbook.nhom = nextNhom;
        updateHandbookHash();
        renderHandbook();
      });
    });
  }

  // ================= Init =================

  function init() {
    bindDrawerGestures();
    bindContentInteractions();
    window.addEventListener("hashchange", handleRoute);
    handleRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
