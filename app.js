/* ============================================================
   Vật Lý 12 · Ôn Cấp Tốc — Core Application Logic
   Works cleanly on file://, HTTPS, and Google Sites iframe
   ============================================================ */

(function () {
  "use strict";

  var DATA = window.QUIZ_DATA;
  var STORAGE_KEY = "vl12_quiz_state_v1";

  // ===== Safe Storage (try/catch + RAM fallback for Safari iOS iframe) =====
  var ramStore = {};
  var SafeStorage = {
    isRamOnly: false,
    get: function (k) {
      try {
        var v = window.localStorage.getItem(k);
        return v !== null ? v : (k in ramStore ? ramStore[k] : null);
      } catch (e) {
        SafeStorage.isRamOnly = true;
        return k in ramStore ? ramStore[k] : null;
      }
    },
    set: function (k, v) {
      ramStore[k] = v;
      try {
        window.localStorage.setItem(k, v);
      } catch (e) {
        SafeStorage.isRamOnly = true;
      }
    }
  };

  function loadProgress() {
    var raw = SafeStorage.get(STORAGE_KEY);
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (!parsed.mastery) parsed.mastery = {};
          if (!parsed.bestScores) parsed.bestScores = {};
          if (!parsed.sessions) parsed.sessions = {};
          return parsed;
        }
      } catch (e) {}
    }
    return { theme: "light", mastery: {}, bestScores: {}, sessions: {}, activeSessionKey: null };
  }

  function saveProgress() {
    SafeStorage.set(STORAGE_KEY, JSON.stringify(progress));
  }

  function sessionKey(examId, mode) {
    return examId ? ("d" + examId + "_" + mode) : null;
  }

  function saveActiveSession() {
    var qz = state.quiz;
    if (!qz || qz.reviewMode || !qz.examId) return;
    var key = sessionKey(qz.examId, qz.mode);
    if (!key) return;
    progress.sessions[key] = {
      examId: qz.examId,
      mode: qz.mode,
      title: qz.title,
      idx: qz.idx,
      answers: qz.answers,
      checked: qz.checked,
      flags: qz.flags,
      secondsLeft: qz.secondsLeft,
      updatedAt: Date.now()
    };
    progress.activeSessionKey = key;
    saveProgress();
  }

  function clearSession(examId, mode) {
    var key = sessionKey(examId, mode);
    if (key && progress.sessions[key]) {
      delete progress.sessions[key];
    }
    if (progress.activeSessionKey === key) {
      progress.activeSessionKey = null;
    }
    saveProgress();
  }

  var progress = loadProgress();

  // ===== Theme =====
  function applyTheme(theme) {
    progress.theme = theme;
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    var icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
    saveProgress();
  }

  // ===== Math & Rich Text Rendering (KaTeX + graceful Unicode fallback) =====
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readBalancedGroup(str, startIdx) {
    if (str[startIdx] !== "{") return null;
    var depth = 0;
    for (var i = startIdx; i < str.length; i++) {
      if (str[i] === "{") depth++;
      else if (str[i] === "}") {
        depth--;
        if (depth === 0) return { content: str.slice(startIdx + 1, i), next: i + 1 };
      }
    }
    return null;
  }

  function replaceLatexCommand1(str, cmd, fn) {
    var out = str;
    var guard = 0;
    while (guard++ < 30) {
      var idx = out.indexOf(cmd + "{");
      if (idx === -1) break;
      var g1 = readBalancedGroup(out, idx + cmd.length);
      if (!g1) break;
      out = out.slice(0, idx) + fn(g1.content) + out.slice(g1.next);
    }
    return out;
  }

  function replaceLatexFracs(str) {
    var out = str;
    var guard = 0;
    while (guard++ < 30) {
      var idxD = out.indexOf("\\dfrac{");
      var idxF = out.indexOf("\\frac{");
      var idx = -1, len = 0;
      if (idxD !== -1 && (idxF === -1 || idxD < idxF)) { idx = idxD; len = 6; }
      else if (idxF !== -1) { idx = idxF; len = 5; }
      if (idx === -1) break;
      var g1 = readBalancedGroup(out, idx + len);
      if (!g1) break;
      var p2 = g1.next;
      while (p2 < out.length && out[p2] === " ") p2++;
      var g2 = readBalancedGroup(out, p2);
      if (!g2) break;
      out = out.slice(0, idx) + "(" + g1.content + ")/(" + g2.content + ")" + out.slice(g2.next);
    }
    return out;
  }

  function fallbackMath(tex) {
    var s = String(tex == null ? "" : tex);
    // 1. Resolve \text{...} first so nested subscripts inside fractions work cleanly
    s = replaceLatexCommand1(s, "\\text", function (c) { return c; });
    // 2. Resolve \xrightarrow{label}
    s = replaceLatexCommand1(s, "\\xrightarrow", function (c) { return " →(" + c + ") "; });
    // 3. Resolve \overline{...}
    s = replaceLatexCommand1(s, "\\overline", function (c) { return c === "v^2" ? "v̄²" : c + "̄"; });
    // 4. Resolve nested \frac / \dfrac
    s = replaceLatexFracs(s);
    // 5. Escape HTML & substitute standard math symbols
    return escapeHtml(s)
      .replace(/\\Delta/g, "Δ").replace(/\\lambda/g, "λ").replace(/\\mu/g, "μ")
      .replace(/\\rho/g, "ρ").replace(/\\tau/g, "τ").replace(/\\pi/g, "π")
      .replace(/\\alpha/g, "α").replace(/\\circ/g, "°").replace(/\\cdot/g, "·")
      .replace(/\\times/g, "×").replace(/\\approx/g, "≈").replace(/\\Rightarrow/g, "⇒")
      .replace(/\\Leftarrow/g, "⇐").replace(/\\to/g, "→").replace(/\\propto/g, "∝")
      .replace(/\\le/g, "≤").replace(/\\ge/g, "≥").replace(/\\perp/g, "⊥")
      .replace(/\\equiv/g, "≡").replace(/\\neq/g, "≠").replace(/\\sin/g, "sin").replace(/\\cos/g, "cos")
      .replace(/\\uparrow/g, "↑").replace(/\\downarrow/g, "↓").replace(/\\sim/g, "~")
      .replace(/\\quad|\\qquad|\\;|\\,|\\left|\\right/g, " ")
      .replace(/\\%/g, "%").replace(/\{|\}/g, "");
  }

  function renderTex(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(tex, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: false
        });
      } catch (e) {}
    }
    return '<span class="math-fb">' + fallbackMath(tex) + "</span>";
  }

  function splitWideFormula(tex) {
    if (Array.isArray(tex)) return tex;
    var s = String(tex || "").trim();
    if (!s) return [];
    // Split explicit multi-part separators onto clean stacked lines for 360px mobile
    var parts = s.split(/\s*\\quad\|\s*\\quad\s*|\s*;\s*\\qquad\s*|\s*;\s*\\quad\s*|\s*\\qquad\s*/g)
      .map(function (p) { return p.trim(); })
      .filter(Boolean);
    if (parts.length > 1) return parts;
    // Also wrap single long implication chains (> 52 chars) cleanly before \Rightarrow
    if (s.length > 52 && s.indexOf("\\Rightarrow") > 12) {
      var idx = s.indexOf("\\Rightarrow");
      return [s.slice(0, idx).trim(), s.slice(idx).trim()];
    }
    if (s.length > 52 && s.indexOf(";") > 10) {
      var sp = s.split(/;\s*(?:\\;)?/g).map(function (p) { return p.trim(); }).filter(Boolean);
      if (sp.length > 1) return sp;
    }
    return [s];
  }

  function renderFormulaBlock(tex) {
    var lines = splitWideFormula(tex);
    if (!lines.length) return "";
    return '<div class="formula-stack">' + lines.map(function (ln) {
      return '<div class="formula-line">' + renderTex(ln, true) + "</div>";
    }).join("") + "</div>";
  }

  function renderRich(str) {
    if (!str) return "";
    // Split on $...$ math segments first
    var parts = String(str).split(/(\$[^$]+\$)/g);
    return parts.map(function (seg) {
      if (seg.length >= 2 && seg[0] === "$" && seg[seg.length - 1] === "$") {
        return renderTex(seg.slice(1, -1), false);
      }
      var safe = escapeHtml(seg);
      return safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    }).join("");
  }

  // ===== 2025 Scoring Engine =====
  function parseShortNumber(raw, unit) {
    if (raw == null) return NaN;
    var cleaned = String(raw).trim().replace(/\s+/g, "");
    if (unit === "%" && cleaned.endsWith("%")) {
      cleaned = cleaned.slice(0, -1).trim();
    }
    cleaned = cleaned.replace(/,/g, ".");
    if (!cleaned) return NaN;
    var num = Number(cleaned);
    return Number.isFinite(num) ? num : NaN;
  }

  function gradeQuestion(q, ans) {
    if (q.part === 1) {
      var ok = ans === q.answer;
      return { score: ok ? 0.25 : 0, max: 0.25, isFull: ok, isAnswered: ans !== undefined && ans !== null };
    }
    if (q.part === 2) {
      var arr = Array.isArray(ans) ? ans : [null, null, null, null];
      var answeredCount = arr.filter(function (v) { return typeof v === "boolean"; }).length;
      var rightCount = 0;
      for (var i = 0; i < 4; i++) {
        if (arr[i] === q.answer[i]) rightCount++;
      }
      var table = [0, 0.1, 0.25, 0.5, 1.0];
      return {
        score: table[rightCount],
        max: 1.0,
        rightCount: rightCount,
        isFull: rightCount === 4,
        isAnswered: answeredCount === 4,
        isPartial: answeredCount > 0 && answeredCount < 4,
        answeredCount: answeredCount
      };
    }
    if (q.part === 3) {
      var str = typeof ans === "string" ? ans.trim() : "";
      var val = parseShortNumber(str, q.unit);
      var tol = typeof q.tolerance === "number" ? q.tolerance : 0.01;
      var ok3 = !isNaN(val) && Math.abs(val - q.answer) <= tol + 1e-9;
      return { score: ok3 ? 0.25 : 0, max: 0.25, isFull: ok3, isAnswered: str.length > 0, parsedVal: val };
    }
    return { score: 0, max: 0, isFull: false, isAnswered: false };
  }

  // Expose pure grading & math helpers for automated verification
  window.__QUIZ_DEBUG__ = { gradeQuestion: gradeQuestion, parseShortNumber: parseShortNumber, fallbackMath: fallbackMath };

  // ===== App State =====
  var state = {
    view: "home", // "home" | "cards" | "quiz" | "result"
    cardTab: "cards", // "cards" | "dict"
    cardIdx: 0,
    quiz: null, // { title, examId, mode: "practice"|"exam"|"wrong", reviewMode: false, questions: [], idx: 0, answers: {}, checked: {}, flags: {}, hintOpen: {}, extraOpen: {}, secondsLeft: 3000, timerId: null }
    lastResult: null
  };

  var appRoot = document.getElementById("appRoot");
  var stickyBar = document.getElementById("stickyBar");

  function stopTimer() {
    if (state.quiz && state.quiz.timerId) {
      clearInterval(state.quiz.timerId);
      state.quiz.timerId = null;
    }
  }

  function getAllQuestions() {
    var list = [];
    for (var id = 1; id <= 5; id++) {
      var ex = DATA.exams[id];
      if (ex && ex.questions) {
        ex.questions.forEach(function (q) {
          list.push({ examId: id, q: q });
        });
      }
    }
    return list;
  }

  function getWrongQuestions() {
    var out = [];
    getAllQuestions().forEach(function (item) {
      if (progress.mastery[item.q.id] === "wrong") out.push(item.q);
    });
    return out;
  }

  function recordMastery(q, isFull) {
    progress.mastery[q.id] = isFull ? "ok" : "wrong";
    saveProgress();
  }

  // ===== Cheat Sheet Opener (with in-page overlay fallback if popup blocked) =====
  var cheatModal = document.getElementById("cheatModal");
  var cheatFrame = document.getElementById("cheatFrame");

  function openCheatSheetOverlay() {
    if (!cheatModal || !cheatFrame) return;
    if (window.__STANDALONE_CHEATSHEET_HTML__) {
      cheatFrame.removeAttribute("src");
      cheatFrame.srcdoc = window.__STANDALONE_CHEATSHEET_HTML__;
    } else {
      cheatFrame.removeAttribute("srcdoc");
      cheatFrame.src = "sotay.html";
    }
    cheatModal.classList.remove("hidden");
  }

  function closeCheatSheetOverlay() {
    if (cheatModal) cheatModal.classList.add("hidden");
  }

  var btnCheatClose = document.getElementById("btnCheatClose");
  var btnCheatPrint = document.getElementById("btnCheatPrint");
  if (btnCheatClose) btnCheatClose.onclick = closeCheatSheetOverlay;
  if (btnCheatPrint) {
    btnCheatPrint.onclick = function () {
      try {
        if (cheatFrame && cheatFrame.contentWindow) {
          cheatFrame.contentWindow.focus();
          cheatFrame.contentWindow.print();
          return;
        }
      } catch (e) {}
      window.print();
    };
  }

  function openCheatSheet() {
    var w = null;
    try {
      if (window.__STANDALONE_CHEATSHEET_HTML__) {
        w = window.open("", "_blank");
        if (w) {
          w.document.open();
          w.document.write(window.__STANDALONE_CHEATSHEET_HTML__);
          w.document.close();
          return;
        }
      } else {
        w = window.open("sotay.html", "_blank", "noopener");
        if (w) return;
      }
    } catch (e) {
      w = null;
    }
    if (!w) openCheatSheetOverlay();
  }

  // ===== Render Router =====
  var appHeader = document.getElementById("appHeader");
  var btnHomeLogo = document.getElementById("btnHomeLogo");
  var quizHeaderLeft = document.getElementById("quizHeaderLeft");
  var topProgress = document.getElementById("topProgress");
  var btnToggleConst = document.getElementById("btnToggleConst");
  var quizTimerEl = document.getElementById("quizTimer");

  function syncHeaderForView() {
    var inQuiz = state.view === "quiz" && !!state.quiz;
    appHeader.classList.toggle("quiz-mode", inQuiz);
    btnHomeLogo.classList.toggle("hidden", inQuiz);
    quizHeaderLeft.classList.toggle("hidden", !inQuiz);
    topProgress.classList.toggle("hidden", !inQuiz);
    btnToggleConst.classList.toggle("hidden", !inQuiz);
    if (!inQuiz) {
      quizTimerEl.classList.add("hidden");
    }
  }

  function render() {
    syncHeaderForView();
    if (state.view === "home") {
      stickyBar.classList.add("hidden");
      appRoot.classList.remove("quiz-container");
      renderHome();
    } else if (state.view === "cards") {
      stickyBar.classList.add("hidden");
      appRoot.classList.remove("quiz-container");
      renderCards();
    } else if (state.view === "quiz") {
      stickyBar.classList.remove("hidden");
      appRoot.classList.add("quiz-container");
      renderQuiz();
    } else if (state.view === "result") {
      stickyBar.classList.add("hidden");
      appRoot.classList.remove("quiz-container");
      renderResult();
    }
  }

  // ===== 1. HOME VIEW =====
  function renderHome() {
    var all = getAllQuestions();
    var totalQ = all.length;
    var okCount = 0;
    var wrongCount = 0;
    all.forEach(function (item) {
      var m = progress.mastery[item.q.id];
      if (m === "ok") okCount++;
      else if (m === "wrong") wrongCount++;
    });
    var doneCount = okCount + wrongCount;
    var pct = totalQ ? Math.round((doneCount / totalQ) * 100) : 0;

    var examsHtml = "";
    for (var id = 1; id <= 5; id++) {
      var ex = DATA.exams[id];
      var exDone = 0;
      ex.questions.forEach(function (q) {
        if (progress.mastery[q.id]) exDone++;
      });
      var best = progress.bestScores[id];
      var bestText = typeof best === "number" ? ("Cao nhất: " + best.toFixed(2).replace(".", ",") + " đ") : "Chưa thi";
      var pSess = progress.sessions[sessionKey(id, "practice")];
      var eSess = progress.sessions[sessionKey(id, "exam")];
      var pCount = pSess ? Object.keys(pSess.answers || {}).length : 0;
      var eCount = eSess ? Object.keys(eSess.answers || {}).length : 0;
      var pLabel = pSess ? ("▶️ Tiếp tục (" + pCount + "/28)") : "📖 Luyện tập";
      var eLabel = eSess ? ("⏱️ Tiếp tục (" + eCount + "/28)") : "⏱️ Thi 50 phút";
      var resetRow = (pSess || eSess)
        ? '<div class="exam-draft-row">' +
            (pSess ? '<button type="button" class="link-btn" data-reset-sess="' + id + '" data-mode="practice">↺ Làm lại Luyện tập</button>' : '<span></span>') +
            (eSess ? '<button type="button" class="link-btn" data-reset-sess="' + id + '" data-mode="exam">↺ Làm lại Thi thử</button>' : '<span></span>') +
          "</div>"
        : "";
      examsHtml +=
        '<div class="exam-card">' +
          '<div class="exam-top">' +
            '<div>' +
              '<h3 class="exam-name">Đề ' + id + " · Ôn thi Cuối kì 1</h3>" +
              '<p class="exam-sub tabular">28 câu (18 TN · 4 Đ/S · 6 TLN) · Đã luyện ' + exDone + "/28</p>" +
            "</div>" +
            '<span class="score-chip tabular">' + bestText + "</span>" +
          "</div>" +
          '<div class="progress-track"><div class="progress-fill" style="width:' + Math.round((exDone / 28) * 100) + '%"></div></div>' +
          '<div class="exam-btns">' +
            '<button type="button" class="btn btn-primary btn-sm" data-start-exam="' + id + '" data-mode="practice">' + pLabel + "</button>" +
            '<button type="button" class="btn btn-secondary btn-sm" data-start-exam="' + id + '" data-mode="exam">' + eLabel + "</button>" +
          "</div>" +
          resetRow +
        "</div>";
    }

    var ramBanner = SafeStorage.isRamOnly
      ? '<div class="ram-notice">ℹ️ Trình duyệt đang chặn lưu cục bộ (chế độ riêng tư hoặc iframe). Tiến độ vẫn chạy bình thường trong phiên này nhưng sẽ đặt lại khi tải lại trang.</div>'
      : "";

    appRoot.innerHTML =
      ramBanner +
      '<section class="hero-card">' +
        '<span class="hero-kicker">⚡ LỘ TRÌNH MẤT GỐC · MAI THI</span>' +
        '<h1 class="hero-title">Mai thi? Đừng lo. Làm đúng 3 bước dưới đây.</h1>' +
        '<p class="hero-desc">Mỗi câu đều có giải thích "như nói với học sinh lớp 3", công thức từng bước và cảnh báo bẫy hay gặp.</p>' +
        '<div class="progress-meta tabular"><span>Tiến độ tổng 5 đề</span><span>' + doneCount + "/" + totalQ + " câu (" + pct + "%)</span></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="stats-row tabular">' +
          '<div class="stat-pill"><div class="stat-num">' + doneCount + '</div><div class="stat-label">Đã làm</div></div>' +
          '<div class="stat-pill"><div class="stat-num" style="color:var(--ok-text)">' + okCount + '</div><div class="stat-label">Nắm chắc ✓</div></div>' +
          '<div class="stat-pill"><div class="stat-num" style="color:var(--err-text)">' + wrongCount + '</div><div class="stat-label">Cần ôn lại</div></div>' +
        "</div>" +
      "</section>" +

      '<div class="quick-grid">' +
        '<div class="action-card">' +
          '<div>' +
            '<h3><span class="step-badge">1</span>Học nhanh 9 ý cốt lõi</h3>' +
            '<p>12 phút nắm hết xương sống Vật lý 12 HK1 + Từ điển ký hiệu 1 phút (mol, N_A, bar, kPa…).</p>' +
          "</div>" +
          '<button type="button" class="btn btn-primary btn-full" id="btnGoCards">🃏 Mở 9 thẻ kiến thức</button>' +
        "</div>" +
        '<div class="action-card">' +
          '<div>' +
            '<h3><span class="step-badge" style="background:var(--accent);color:var(--accent-text)">★</span>Sổ tay 1 trang (In / PDF)</h3>' +
            '<p>Toàn bộ công thức, bản đồ chuyển thể và 15 bẫy kinh điển gói gọn trong 1 tờ giấy mang theo ôn.</p>' +
          "</div>" +
          '<button type="button" class="btn btn-accent btn-full" id="btnCheatSheet">🖨️ Mở Sổ tay ở tab mới</button>' +
        "</div>" +
      "</div>" +

      '<div class="section-heading"><span><span class="step-badge">2</span>Luyện 5 đề Cuối kì 1 (140 câu)</span></div>' +
      '<div class="exam-list">' + examsHtml + "</div>" +

      '<div class="section-heading"><span><span class="step-badge">3</span>Lấp lỗ hổng</span></div>' +
      '<div class="action-card">' +
        '<div>' +
          '<h3>🔁 Ôn lại câu làm sai</h3>' +
          '<p>' + (wrongCount > 0 ? ("Bạn đang có <strong>" + wrongCount + " câu</strong> từng làm sai hoặc thiếu ý. Ôn lại ngay để hết mất điểm oan!") : "Tuyệt vời! Hiện chưa có câu sai nào lưu lại. Hãy làm thử Đề 1 trước nhé.") + "</p>" +
        "</div>" +
        '<button type="button" class="btn btn-secondary btn-full" id="btnDrillWrong" ' + (wrongCount === 0 ? "disabled" : "") + '>🎯 Luyện ngay ' + wrongCount + " câu sai</button>" +
      "</div>" +
      (doneCount > 0 || Object.keys(progress.sessions || {}).length > 0
        ? '<div style="text-align:center;margin-top:16px"><button type="button" class="link-btn" id="btnResetAllProgress">🗑️ Xóa toàn bộ tiến độ để học lại từ đầu</button></div>'
        : "");

    document.getElementById("btnGoCards").onclick = function () {
      state.view = "cards";
      state.cardTab = "cards";
      render();
      window.scrollTo(0, 0);
    };

    document.getElementById("btnCheatSheet").onclick = openCheatSheet;

    document.getElementById("btnDrillWrong").onclick = function () {
      var wrongs = getWrongQuestions();
      if (wrongs.length) startQuiz({ title: "Ôn lại " + wrongs.length + " câu sai", examId: null, mode: "wrong", questions: wrongs });
    };

    var startBtns = appRoot.querySelectorAll("[data-start-exam]");
    startBtns.forEach(function (btn) {
      btn.onclick = function () {
        var eid = Number(btn.getAttribute("data-start-exam"));
        var mode = btn.getAttribute("data-mode");
        var ex = DATA.exams[eid];
        var saved = progress.sessions[sessionKey(eid, mode)];
        startQuiz({
          title: "Đề " + eid + (mode === "exam" ? " · Thi thử 50 phút" : " · Luyện tập"),
          examId: eid,
          mode: mode,
          questions: ex.questions,
          resume: saved || null
        });
      };
    });

    appRoot.querySelectorAll("[data-reset-sess]").forEach(function (btn) {
      btn.onclick = function () {
        var eid = Number(btn.getAttribute("data-reset-sess"));
        var mode = btn.getAttribute("data-mode");
        if (window.confirm("Bạn muốn xóa bài đang làm dở của Đề " + eid + " để làm lại từ câu 1?")) {
          clearSession(eid, mode);
          renderHome();
        }
      };
    });

    var btnResetAll = document.getElementById("btnResetAllProgress");
    if (btnResetAll) {
      btnResetAll.onclick = function () {
        if (window.confirm("Xóa toàn bộ tiến độ đã làm, điểm cao nhất và các bài đang làm dở của cả 5 đề?")) {
          progress.mastery = {};
          progress.bestScores = {};
          progress.sessions = {};
          progress.activeSessionKey = null;
          saveProgress();
          renderHome();
        }
      };
    }
  }

  // ===== 2. CORE CARDS VIEW =====
  function renderCards() {
    var cards = DATA.coreCards;
    var c = cards[state.cardIdx];

    var bodyHtml = "";
    if (state.cardTab === "cards") {
      var cardPct = Math.round(((state.cardIdx + 1) / cards.length) * 100);
      bodyHtml =
        '<div class="progress-track" style="height:6px;margin-bottom:10px"><div class="progress-fill" style="width:' + cardPct + '%"></div></div>' +
        '<article class="flashcard" id="flashcardStage">' +
          '<span class="flashcard-tag">' + escapeHtml(c.tag) + "</span>" +
          "<h2>" + escapeHtml(c.title) + "</h2>" +
          '<p class="flashcard-body">' + escapeHtml(c.kid) + "</p>" +
          '<div class="formula-box">' + renderFormulaBlock(c.formula) + "</div>" +
          '<div class="remember-box">💡 Ghi nhớ nhanh: ' + escapeHtml(c.remember) + "</div>" +
        "</article>" +
        '<div class="card-nav">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btnPrevCard" ' + (state.cardIdx === 0 ? "disabled" : "") + ">← Trước</button>" +
          '<span class="card-counter tabular">' + (state.cardIdx + 1) + " / " + cards.length + "</span>" +
          '<button type="button" class="btn btn-primary btn-sm" id="btnNextCard">' + (state.cardIdx === cards.length - 1 ? "Làm Đề 1 →" : "Tiếp →") + "</button>" +
        "</div>";
    } else {
      var dictRows = DATA.symbolDict.map(function (it) {
        return '<div class="dict-item"><div class="dict-sym">' + escapeHtml(it.sym) + '</div><div><strong>' + escapeHtml(it.name) + '</strong><div style="font-size:14px;color:var(--text-muted)">' + escapeHtml(it.meaning) + "</div></div></div>";
      }).join("");
      bodyHtml = '<div class="dict-list">' + dictRows + "</div>";
    }

    appRoot.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">' +
        '<button type="button" class="btn btn-secondary btn-sm" id="btnCardsBack">← Trang chủ</button>' +
        '<span style="font-size:13px;font-weight:700;color:var(--text-muted)">Bấm Trước / Tiếp để đổi thẻ</span>' +
      "</div>" +
      '<div class="tabs-row">' +
        '<button type="button" class="tab-btn' + (state.cardTab === "cards" ? " active" : "") + '" id="tabCore">🃏 9 Thẻ cốt lõi</button>' +
        '<button type="button" class="tab-btn' + (state.cardTab === "dict" ? " active" : "") + '" id="tabDict">📖 Từ điển ký hiệu</button>' +
      "</div>" +
      bodyHtml;

    document.getElementById("btnCardsBack").onclick = function () { state.view = "home"; render(); };
    document.getElementById("tabCore").onclick = function () { state.cardTab = "cards"; renderCards(); };
    document.getElementById("tabDict").onclick = function () { state.cardTab = "dict"; renderCards(); };

    if (state.cardTab === "cards") {
      document.getElementById("btnPrevCard").onclick = function () {
        if (state.cardIdx > 0) { state.cardIdx--; renderCards(); window.scrollTo(0, 0); }
      };
      document.getElementById("btnNextCard").onclick = function () {
        if (state.cardIdx < cards.length - 1) { state.cardIdx++; renderCards(); window.scrollTo(0, 0); }
        else startQuiz({ title: "Đề 1 · Luyện tập", examId: 1, mode: "practice", questions: DATA.exams[1].questions });
      };
    }
  }

  // ===== 3. QUIZ ENGINE =====
  function startQuiz(opts) {
    stopTimer();
    var r = opts.resume || null;
    state.quiz = {
      title: opts.title,
      examId: opts.examId,
      mode: opts.mode, // "practice" | "exam" | "wrong"
      reviewMode: false,
      questions: opts.questions,
      idx: r && typeof r.idx === "number" ? Math.min(r.idx, opts.questions.length - 1) : 0,
      answers: r && r.answers ? Object.assign({}, r.answers) : {},
      checked: r && r.checked ? Object.assign({}, r.checked) : {},
      flags: r && r.flags ? Object.assign({}, r.flags) : {},
      hintOpen: {},
      extraOpen: {},
      inputErr: {},
      showConstants: false,
      secondsLeft: r && typeof r.secondsLeft === "number" && r.secondsLeft > 0 ? r.secondsLeft : (50 * 60),
      timerId: null
    };
    saveActiveSession();
    if (opts.mode === "exam") {
      state.quiz.timerId = setInterval(function () {
        if (!state.quiz || state.quiz.reviewMode) return;
        state.quiz.secondsLeft--;
        updateTimerDom();
        if (state.quiz.secondsLeft % 5 === 0) saveActiveSession();
        if (state.quiz.secondsLeft <= 0) {
          finishQuiz(true);
        }
      }, 1000);
    }
    state.view = "quiz";
    render();
    window.scrollTo(0, 0);
  }

  function formatTime(sec) {
    var s = Math.max(0, sec);
    var m = Math.floor(s / 60);
    var r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function updateTimerDom() {
    if (!quizTimerEl || !state.quiz) return;
    var isExamLive = state.quiz.mode === "exam" && !state.quiz.reviewMode;
    quizTimerEl.classList.toggle("hidden", !isExamLive);
    if (!isExamLive) return;
    quizTimerEl.textContent = "⏱ " + formatTime(state.quiz.secondsLeft);
    quizTimerEl.classList.remove("warn", "danger");
    if (state.quiz.secondsLeft <= 60) quizTimerEl.classList.add("danger");
    else if (state.quiz.secondsLeft <= 300) quizTimerEl.classList.add("warn");
  }

  function partLabel(p) {
    return p === 1 ? "Phần I · Trắc nghiệm" : p === 2 ? "Phần II · Đúng/Sai" : "Phần III · Trả lời ngắn";
  }

  function renderQuiz() {
    var qz = state.quiz;
    var q = qz.questions[qz.idx];
    var ans = qz.answers[q.id];
    var isExamLive = qz.mode === "exam" && !qz.reviewMode;
    var isChecked = qz.reviewMode || !!qz.checked[q.id];
    var grade = isChecked ? gradeQuestion(q, ans) : null;
    var flagged = !!qz.flags[q.id];
    var topicName = DATA.topics[q.topic] || q.topic;
    var constantsText = (qz.examId && DATA.exams[qz.examId]) ? DATA.exams[qz.examId].constants : "Cho biết: π = 3,14; T(K) = t(°C) + 273; R = 8,31 J·mol⁻¹·K⁻¹; Nₐ = 6,02·10²³ hạt/mol.";

    // Image & Table blocks
    var imgHtml = "";
    if (q.image) {
      imgHtml =
        '<div class="q-img-wrap" id="qImgTrigger" role="button" tabindex="0" aria-label="Phóng to hình minh họa">' +
          '<img src="' + q.image + '" alt="Hình minh họa ' + q.id + '">' +
          '<span class="zoom-hint">🔍 Chạm phóng to</span>' +
        "</div>";
    }

    var tableHtml = "";
    if (q.table) {
      tableHtml =
        '<div class="q-table-wrap"><table class="q-table"><thead><tr>' +
        q.table.headers.map(function (h) { return "<th>" + escapeHtml(h) + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
        q.table.rows.map(function (r) {
          return "<tr>" + r.map(function (c) { return "<td>" + escapeHtml(c) + "</td>"; }).join("") + "</tr>";
        }).join("") +
        "</tbody></table></div>";
    }

    // Question interaction HTML by part
    var bodyHtml = "";
    if (q.part === 1) {
      var letters = ["A", "B", "C", "D"];
      bodyHtml = '<div class="opt-list">' + q.options.map(function (opt, i) {
        var cls = "opt-btn";
        var badge = "";
        if (isChecked) {
          if (i === q.answer) { cls += " correct"; badge = '<span class="opt-status">✓ Đúng</span>'; }
          else if (ans === i) { cls += " wrong"; badge = '<span class="opt-status">✗ Sai</span>'; }
        } else if (ans === i) {
          cls += " selected";
        }
        return (
          '<button type="button" class="' + cls + '" data-opt="' + i + '" ' + (isChecked ? "disabled" : "") + ">" +
            '<span class="opt-key">' + letters[i] + "</span>" +
            '<span>' + renderRich(opt) + "</span>" +
            badge +
          "</button>"
        );
      }).join("") + "</div>";
    } else if (q.part === 2) {
      var arr = Array.isArray(ans) ? ans : [null, null, null, null];
      bodyHtml = '<div class="tf-list">' + q.statements.map(function (st, i) {
        var userV = arr[i];
        var trueV = q.answer[i];
        var rowCls = "tf-row";
        if (isChecked) rowCls += (userV === trueV ? " correct" : " wrong");

        var tCls = "tf-btn" + (userV === true ? " selected" : "") + (isChecked && trueV === true && userV !== true ? " correct-ans" : "");
        var fCls = "tf-btn" + (userV === false ? " selected" : "") + (isChecked && trueV === false && userV !== false ? " correct-ans" : "");
        var itemExp = "";
        if (isChecked && q.explain_items && q.explain_items[st.key]) {
          var rawKid = String(q.explain_items[st.key].kid || "")
            .replace(/^\s*(ĐÚNG|SAI)(\s*\([^)]*\))?\s*[:.\-–—]\s*/i, "")
            .trim();
          var mark = userV === trueV
            ? "✓ Đúng"
            : ("✗ Sai (đáp án: " + (trueV ? "Đúng" : "Sai") + ")");
          itemExp = '<div class="tf-item-explain"><strong>' + mark + "</strong> — " + renderRich(rawKid) + "</div>";
        }
        return (
          '<div class="' + rowCls + '">' +
            '<p class="tf-text"><strong>' + st.key + ")</strong> " + renderRich(st.text) + "</p>" +
            '<div class="tf-controls">' +
              '<button type="button" class="' + tCls + '" data-tf-i="' + i + '" data-tf-v="1" ' + (isChecked ? "disabled" : "") + ">✓ Đúng</button>" +
              '<button type="button" class="' + fCls + '" data-tf-i="' + i + '" data-tf-v="0" ' + (isChecked ? "disabled" : "") + ">✗ Sai</button>" +
            "</div>" +
            itemExp +
          "</div>"
        );
      }).join("") + "</div>";
      if (isChecked) {
        bodyHtml += '<div class="sa-verdict ' + (grade.isFull ? "correct" : "wrong") + ' tabular">' +
          "Bạn đúng " + grade.rightCount + "/4 ý → <strong>+" + grade.score.toFixed(2).replace(".", ",") + " / 1,00 điểm</strong> (thang 2025)" +
        "</div>";
      }
    } else if (q.part === 3) {
      var valStr = typeof ans === "string" ? ans : "";
      var inpCls = "sa-input" + (isChecked ? (grade.isFull ? " correct" : " wrong") : "");
      var verdictHtml = "";
      if (isChecked) {
        var ansFormatted = String(q.answer).replace(".", ",");
        verdictHtml =
          '<div class="sa-verdict ' + (grade.isFull ? "correct" : "wrong") + '">' +
          (grade.isFull
            ? ("✓ Chính xác! Đáp số: <strong>" + ansFormatted + (q.unit ? " " + q.unit : "") + "</strong> (+0,25 điểm)")
            : ("✗ Chưa đúng. Đáp số chuẩn: <strong>" + ansFormatted + (q.unit ? " " + q.unit : "") + "</strong>")) +
          "</div>";
      }
      var inpErr = qz.inputErr && qz.inputErr[q.id] ? '<div class="sa-input-err" role="alert">⚠️ ' + escapeHtml(qz.inputErr[q.id]) + "</div>" : "";
      bodyHtml =
        '<div class="sa-box">' +
          '<label for="saInput" style="display:block;font-size:14px;font-weight:700;margin-bottom:6px">Nhập đáp số của bạn:</label>' +
          '<div class="sa-input-row">' +
            '<input id="saInput" class="' + inpCls + '" type="text" inputmode="decimal" autocomplete="off" placeholder="Nhập số (vd: 12,5)" value="' + escapeHtml(valStr) + '" ' + (isChecked ? "disabled" : "") + ">" +
            (q.unit ? '<span class="sa-unit">' + escapeHtml(q.unit) + "</span>" : "") +
          "</div>" +
          inpErr +
          '<p class="sa-hint">📌 Yêu cầu đề: <strong>' + escapeHtml(q.rounding_hint || "nhập số") + "</strong> (nhập dấu phẩy <code>,</code> hay dấu chấm <code>.</code> đều được).</p>" +
          verdictHtml +
        "</div>";
    }

    // Formula hint drawer (before checking, practice mode)
    var hintHtml = "";
    if (!isChecked && !isExamLive && qz.hintOpen[q.id]) {
      var hintContent = (q.explain && q.explain.formula)
        ? renderFormulaBlock(q.explain.formula)
        : "<em>Gợi ý:</em> Hãy nghĩ về chuyển động và khoảng cách giữa các phân tử, hoặc xem lại 9 thẻ kiến thức cốt lõi!";
      hintHtml = '<div class="hint-drawer"><strong>💡 Gợi ý công thức (chưa lộ đáp án):</strong><div style="margin-top:6px">' + hintContent + "</div></div>";
    }

    // 4-Tier Explanation Panel (after check or in review mode)
    // For Part II, each item a-d already shows its concise explanation inline, so keep the bottom block compact!
    var explainHtml = "";
    if (isChecked) {
      var ex = q.explain || {};
      var kidSection = "";
      if (q.part === 2) {
        var openP2 = !!qz.extraOpen[q.id];
        if (ex.kid || ex.kid_extra) {
          kidSection =
            '<div class="exp-block exp-kid">' +
              '<button type="button" class="btn btn-secondary btn-sm btn-full" id="btnKidExtra">' +
                (openP2 ? "▲ Ẩn ví dụ tổng quát" : "🧒 Chưa hiểu? Xem ví dụ đời thường dễ hiểu") +
              "</button>" +
              (openP2 ? ('<div class="exp-extra" style="margin-top:10px">' + renderRich(ex.kid) + (ex.kid_extra ? ('<div style="margin-top:8px">' + renderRich(ex.kid_extra) + "</div>") : "") + "</div>") : "") +
            "</div>";
        }
      } else {
        var extraBtn = "";
        var extraBlock = "";
        if (ex.kid_extra) {
          var open = !!qz.extraOpen[q.id];
          extraBtn = '<button type="button" class="btn btn-secondary btn-sm" id="btnKidExtra" style="margin-top:10px">' + (open ? "▲ Thu gọn" : "🤔 Chưa hiểu? Giải thích dễ hơn nữa") + "</button>";
          if (open) {
            extraBlock = '<div class="exp-extra">' + renderRich(ex.kid_extra) + "</div>";
          }
        }
        kidSection =
          '<div class="exp-block exp-kid">' +
            '<div class="exp-title">🧒 Nói như lớp 3</div>' +
            '<div>' + renderRich(ex.kid) + "</div>" +
            extraBlock + extraBtn +
          "</div>";
      }

      explainHtml = '<section class="explain-panel" aria-label="Lời giải chi tiết">' +
        kidSection +
        (ex.formula ? '<div class="exp-block exp-formula"><div class="exp-title">📐 Công thức cần dùng</div><div style="padding-top:4px">' + renderFormulaBlock(ex.formula) + "</div></div>" : "") +
        (ex.steps && ex.steps.length ? '<div class="exp-block exp-steps"><div class="exp-title">🪜 Từng bước bấm máy</div><ol>' + ex.steps.map(function (st) { return "<li>" + renderRich(st) + "</li>"; }).join("") + "</ol></div>" : "") +
        (ex.trap ? '<div class="exp-block exp-trap"><div class="exp-title">⚠️ Cẩn thận bẫy</div><div>' + renderRich(ex.trap) + "</div></div>" : "") +
        (q.note ? '<div class="exp-block exp-note"><strong>📌 Lưu ý:</strong> ' + renderRich(q.note.replace(/^Ghi chú(\s+đề gốc|\s+hình gốc)?:\s*/i, "")) + "</div>" : "") +
      "</section>";
    }

    var pct = Math.round(((qz.idx + 1) / qz.questions.length) * 100);
    var shortTitle = (qz.examId ? ("Đề " + qz.examId) : "Ôn câu sai") + " · Câu " + (qz.idx + 1) + "/" + qz.questions.length;
    document.getElementById("quizHeaderTitle").textContent = shortTitle;
    document.getElementById("quizHeaderSub").textContent = partLabel(q.part) + (qz.reviewMode ? " · Xem lại" : "");
    document.getElementById("topProgressFill").style.width = pct + "%";
    btnToggleConst.classList.toggle("active", !!qz.showConstants);

    var flagSvg = flagged
      ? '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>'
      : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>';

    var constHtml = qz.showConstants ? ('<div class="constants-strip">' + escapeHtml(constantsText) + "</div>") : "";

    appRoot.innerHTML =
      constHtml +
      '<article class="q-card">' +
        '<div class="q-header">' +
          '<div class="q-header-left">' +
            '<span class="q-num-label">Câu ' + q.num + " · P." + (q.part === 1 ? "I" : q.part === 2 ? "II" : "III") + "</span>" +
            '<span class="q-topic">' + escapeHtml(topicName) + "</span>" +
          "</div>" +
          '<button type="button" class="q-flag-btn' + (flagged ? " flagged" : "") + '" id="btnFlag" aria-label="' + (flagged ? "Bỏ đánh dấu cờ đỏ" : "Đánh dấu câu phân vân") + '" title="Đánh dấu phân vân">' + flagSvg + "</button>" +
        "</div>" +
        '<div class="q-text">' + renderRich(q.question) + "</div>" +
        imgHtml +
        tableHtml +
        bodyHtml +
        hintHtml +
        explainHtml +
      "</article>";

    updateTimerDom();
    bindQuizEvents(q, isExamLive, isChecked);
    renderStickyBar(q, isExamLive, isChecked);
  }

  function bindQuizEvents(q, isExamLive, isChecked) {
    var qz = state.quiz;

    // Flag toggle
    document.getElementById("btnFlag").onclick = function () {
      qz.flags[q.id] = !qz.flags[q.id];
      saveActiveSession();
      renderQuiz();
    };

    // Lightbox trigger
    var imgTrigger = document.getElementById("qImgTrigger");
    if (imgTrigger && q.image) {
      imgTrigger.onclick = function () { openLightbox(q.image); };
      imgTrigger.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(q.image); } };
    }

    // Kid Extra toggle
    var extraBtn = document.getElementById("btnKidExtra");
    if (extraBtn) {
      extraBtn.onclick = function () {
        qz.extraOpen[q.id] = !qz.extraOpen[q.id];
        renderQuiz();
      };
    }

    if (isChecked) return;

    if (q.part === 1) {
      appRoot.querySelectorAll("[data-opt]").forEach(function (btn) {
        btn.onclick = function () {
          var chosen = Number(btn.getAttribute("data-opt"));
          qz.answers[q.id] = chosen;
          if (!isExamLive) {
            qz.checked[q.id] = true;
            var g = gradeQuestion(q, chosen);
            recordMastery(q, g.isFull);
          }
          saveActiveSession();
          renderQuiz();
        };
      });
    } else if (q.part === 2) {
      appRoot.querySelectorAll("[data-tf-i]").forEach(function (btn) {
        btn.onclick = function () {
          var idx = Number(btn.getAttribute("data-tf-i"));
          var val = btn.getAttribute("data-tf-v") === "1";
          var arr = Array.isArray(qz.answers[q.id]) ? qz.answers[q.id].slice() : [null, null, null, null];
          arr[idx] = val;
          qz.answers[q.id] = arr;
          saveActiveSession();
          renderQuiz();
        };
      });
    } else if (q.part === 3) {
      var inp = document.getElementById("saInput");
      if (inp) {
        inp.oninput = function () {
          qz.answers[q.id] = inp.value;
          saveActiveSession();
          if (qz.inputErr && qz.inputErr[q.id]) {
            delete qz.inputErr[q.id];
            var errEl = appRoot.querySelector(".sa-input-err");
            if (errEl) errEl.remove();
          }
          renderStickyBar(q, isExamLive, false);
        };
        inp.onkeydown = function (e) {
          if (e.key === "Enter" && !isExamLive && inp.value.trim()) {
            e.preventDefault();
            checkCurrentQuestion();
          }
        };
      }
    }
  }

  function checkCurrentQuestion() {
    var qz = state.quiz;
    var q = qz.questions[qz.idx];
    if (q.part === 3) {
      var val = parseShortNumber(qz.answers[q.id], q.unit);
      if (isNaN(val)) {
        qz.inputErr[q.id] = "Vui lòng chỉ nhập số hợp lệ (vd: 12,5)";
        renderQuiz();
        var inp = document.getElementById("saInput");
        if (inp) inp.focus();
        return;
      }
      delete qz.inputErr[q.id];
    }
    var g = gradeQuestion(q, qz.answers[q.id]);
    qz.checked[q.id] = true;
    recordMastery(q, g.isFull);
    saveActiveSession();
    renderQuiz();
  }

  function renderStickyBar(q, isExamLive, isChecked) {
    var qz = state.quiz;
    var answeredTotal = qz.questions.filter(function (qq) {
      return gradeQuestion(qq, qz.answers[qq.id]).isAnswered;
    }).length;
    document.getElementById("sheetCountText").textContent = answeredTotal + "/" + qz.questions.length;

    var hintBtn = document.getElementById("btnFormulaHint");
    if (!isExamLive && !isChecked) {
      hintBtn.classList.remove("hidden");
      hintBtn.onclick = function () {
        qz.hintOpen[q.id] = !qz.hintOpen[q.id];
        renderQuiz();
      };
    } else {
      hintBtn.classList.add("hidden");
    }

    var right = document.getElementById("stickyRight");
    var isLast = qz.idx === qz.questions.length - 1;

    if (qz.reviewMode) {
      right.innerHTML =
        '<button type="button" class="btn btn-secondary btn-sm" id="btnPrevQ" ' + (qz.idx === 0 ? "disabled" : "") + ">←</button>" +
        '<button type="button" class="btn btn-primary btn-sm" id="btnNextQ">' + (isLast ? "📊 Về kết quả" : "Câu tiếp →") + "</button>";
      document.getElementById("btnPrevQ").onclick = function () { if (qz.idx > 0) { qz.idx--; renderQuiz(); window.scrollTo(0, 0); } };
      document.getElementById("btnNextQ").onclick = function () {
        if (!isLast) { qz.idx++; renderQuiz(); window.scrollTo(0, 0); }
        else { state.view = "result"; render(); window.scrollTo(0, 0); }
      };
      return;
    }

    if (isExamLive) {
      right.innerHTML =
        '<button type="button" class="btn btn-secondary btn-sm" id="btnPrevQ" ' + (qz.idx === 0 ? "disabled" : "") + ">←</button>" +
        (!isLast
          ? '<button type="button" class="btn btn-primary btn-sm" id="btnNextQ">Câu tiếp →</button>'
          : '<button type="button" class="btn btn-accent btn-sm" id="btnSubmitExam">✅ Nộp bài</button>');
      document.getElementById("btnPrevQ").onclick = function () { if (qz.idx > 0) { qz.idx--; saveActiveSession(); renderQuiz(); window.scrollTo(0, 0); } };
      if (!isLast) {
        document.getElementById("btnNextQ").onclick = function () { qz.idx++; saveActiveSession(); renderQuiz(); window.scrollTo(0, 0); };
      } else {
        document.getElementById("btnSubmitExam").onclick = function () { requestSubmitExam(); };
      }
      return;
    }

    // Practice / Wrong drill mode
    if (!isChecked && (q.part === 2 || q.part === 3)) {
      var canCheck = gradeQuestion(q, qz.answers[q.id]).isAnswered;
      right.innerHTML =
        '<button type="button" class="btn btn-primary btn-sm" id="btnCheckQ" ' + (canCheck ? "" : "disabled") + ">✓ Kiểm tra</button>";
      document.getElementById("btnCheckQ").onclick = checkCurrentQuestion;
    } else if (!isChecked && q.part === 1) {
      right.innerHTML =
        '<button type="button" class="btn btn-secondary btn-sm" id="btnSkipQ">' + (isLast ? "Kết thúc →" : "Bỏ qua →") + "</button>";
      document.getElementById("btnSkipQ").onclick = function () {
        if (!isLast) { qz.idx++; saveActiveSession(); renderQuiz(); window.scrollTo(0, 0); }
        else finishQuiz(false);
      };
    } else {
      right.innerHTML =
        '<button type="button" class="btn btn-primary btn-sm" id="btnNextQ">' + (isLast ? "📊 Xem kết quả" : "Câu tiếp theo →") + "</button>";
      document.getElementById("btnNextQ").onclick = function () {
        if (!isLast) { qz.idx++; saveActiveSession(); renderQuiz(); window.scrollTo(0, 0); }
        else finishQuiz(false);
      };
    }
  }

  // ===== Bottom Sheet (28 Questions) =====
  var sheetBackdrop = document.getElementById("sheetBackdrop");
  function openSheet() {
    var qz = state.quiz;
    if (!qz) return;
    var isExamLive = qz.mode === "exam" && !qz.reviewMode;
    var body = document.getElementById("sheetBody");

    var groups = [1, 2, 3].map(function (p) {
      var items = [];
      qz.questions.forEach(function (q, idx) {
        if (q.part === p) items.push({ q: q, idx: idx });
      });
      return { part: p, items: items };
    }).filter(function (g) { return g.items.length > 0; });

    var legend = isExamLive
      ? '<div class="sheet-legend"><span>⬜ Chưa làm</span><span>🟨 Làm dở (Đ/S)</span><span>🟩 Đã chọn đủ</span><span>🚩 Phân vân</span></div>'
      : '<div class="sheet-legend"><span>⬜ Chưa làm</span><span>🟩 Đúng</span><span>🟥 Sai/thiếu ý</span><span>🚩 Phân vân</span></div>';

    var html = legend + groups.map(function (g) {
      return '<div class="sheet-group-title">' + partLabel(g.part) + " (" + g.items.length + " câu)</div>" +
        '<div class="nav-grid">' + g.items.map(function (it) {
          var ans = qz.answers[it.q.id];
          var gr = gradeQuestion(it.q, ans);
          var checked = qz.reviewMode || !!qz.checked[it.q.id];
          var cls = "nav-cell";
          if (it.idx === qz.idx) cls += " current";
          if (checked) cls += gr.isFull ? " ok" : " bad";
          else if (gr.isAnswered) cls += " answered";
          else if (gr.isPartial) cls += " partial";
          if (qz.flags[it.q.id]) cls += " flagged";
          var titleAttr = gr.isPartial ? (' title="Đã chọn ' + gr.answeredCount + '/4 ý"') : "";
          return '<button type="button" class="' + cls + '" data-jump="' + it.idx + '"' + titleAttr + ">" + it.q.num + (gr.isPartial && !checked ? "·" : "") + "</button>";
        }).join("") + "</div>";
    }).join("");

    if (isExamLive) {
      html += '<div style="margin-top:18px"><button type="button" class="btn btn-accent btn-full" id="btnSheetSubmit">✅ Nộp bài &amp; Chấm điểm ngay</button></div>';
    } else if (!qz.reviewMode) {
      html += '<div style="margin-top:18px"><button type="button" class="btn btn-secondary btn-full" id="btnSheetSubmit">📊 Kết thúc &amp; Xem kết quả</button></div>';
    }

    body.innerHTML = html;
    body.querySelectorAll("[data-jump]").forEach(function (b) {
      b.onclick = function () {
        qz.idx = Number(b.getAttribute("data-jump"));
        saveActiveSession();
        closeSheet();
        renderQuiz();
        window.scrollTo(0, 0);
      };
    });
    var subBtn = document.getElementById("btnSheetSubmit");
    if (subBtn) {
      subBtn.onclick = function () {
        closeSheet();
        if (isExamLive) requestSubmitExam();
        else finishQuiz(false);
      };
    }
    sheetBackdrop.classList.remove("hidden");
  }

  function closeSheet() {
    sheetBackdrop.classList.add("hidden");
  }

  document.getElementById("btnOpenSheet").onclick = openSheet;
  document.getElementById("btnCloseSheet").onclick = closeSheet;
  sheetBackdrop.onclick = function (e) { if (e.target === sheetBackdrop) closeSheet(); };

  // ===== Submit Confirmation Modal (Exam Mode) =====
  var submitModal = document.getElementById("submitModal");
  var submitModalTitle = document.getElementById("submitModalTitle");
  var submitModalBody = document.getElementById("submitModalBody");
  var submitModalActions = document.getElementById("submitModalActions");

  function closeSubmitModal() {
    if (submitModal) submitModal.classList.add("hidden");
  }

  var btnCloseSubmitModal = document.getElementById("btnCloseSubmitModal");
  if (btnCloseSubmitModal) btnCloseSubmitModal.onclick = closeSubmitModal;
  if (submitModal) {
    submitModal.onclick = function (e) { if (e.target === submitModal) closeSubmitModal(); };
  }

  function requestSubmitExam() {
    var qz = state.quiz;
    if (!qz) return;
    var missingByPart = { 1: [], 2: [], 3: [] };
    var totalMissing = 0;
    var firstMissingIdx = -1;

    qz.questions.forEach(function (q, idx) {
      var g = gradeQuestion(q, qz.answers[q.id]);
      if (!g.isAnswered) {
        totalMissing++;
        if (firstMissingIdx === -1) firstMissingIdx = idx;
        missingByPart[q.part].push({
          idx: idx,
          num: q.num,
          partialText: g.isPartial ? (" (" + g.answeredCount + "/4 ý)") : ""
        });
      }
    });

    if (totalMissing > 0) {
      submitModalTitle.textContent = "⚠️ Còn " + totalMissing + " câu chưa làm xong!";
      var groupsHtml = [1, 2, 3].map(function (p) {
        var list = missingByPart[p];
        if (!list.length) return "";
        return (
          '<div class="missing-group">' +
            '<div class="missing-group-title">' + partLabel(p) + " (" + list.length + " câu):</div>" +
            '<div class="missing-chips">' +
              list.map(function (m) {
                return '<button type="button" class="missing-chip" data-miss-jump="' + m.idx + '">Câu ' + m.num + m.partialText + "</button>";
              }).join("") +
            "</div>" +
          "</div>"
        );
      }).join("");

      submitModalBody.innerHTML =
        '<p class="missing-intro">Chạm vào từng câu bên dưới để nhảy thẳng tới câu đó làm tiếp, hoặc bấm nộp nếu bạn muốn bỏ qua:</p>' +
        groupsHtml;

      submitModalActions.innerHTML =
        '<button type="button" class="btn btn-primary btn-full" id="btnResumeMissing">← Quay lại làm tiếp (tới câu ' + (firstMissingIdx + 1) + ")</button>" +
        '<button type="button" class="btn btn-secondary btn-full" id="btnForceSubmit">Vẫn nộp bài (bỏ ' + totalMissing + " câu chưa xong)</button>";

      submitModalBody.querySelectorAll("[data-miss-jump]").forEach(function (btn) {
        btn.onclick = function () {
          qz.idx = Number(btn.getAttribute("data-miss-jump"));
          saveActiveSession();
          closeSubmitModal();
          renderQuiz();
          window.scrollTo(0, 0);
        };
      });
      document.getElementById("btnResumeMissing").onclick = function () {
        qz.idx = firstMissingIdx;
        saveActiveSession();
        closeSubmitModal();
        renderQuiz();
        window.scrollTo(0, 0);
      };
      document.getElementById("btnForceSubmit").onclick = function () {
        closeSubmitModal();
        finishQuiz(false);
      };
    } else {
      submitModalTitle.textContent = "✅ Sẵn sàng nộp bài?";
      submitModalBody.innerHTML =
        '<p class="missing-intro">Bạn đã trả lời đủ cả <strong>' + qz.questions.length + "/" + qz.questions.length + " câu</strong>. Nộp bài ngay để chấm điểm theo thang 2025 nhé?</p>";
      submitModalActions.innerHTML =
        '<button type="button" class="btn btn-primary btn-full" id="btnForceSubmit">✅ Nộp bài &amp; Chấm điểm ngay</button>' +
        '<button type="button" class="btn btn-secondary btn-full" id="btnStayCheck">← Quay lại soát bài</button>';
      document.getElementById("btnForceSubmit").onclick = function () {
        closeSubmitModal();
        finishQuiz(false);
      };
      document.getElementById("btnStayCheck").onclick = closeSubmitModal;
    }

    submitModal.classList.remove("hidden");
  }

  // ===== 4. FINISH & RESULT VIEW =====
  function finishQuiz(autoTimeout) {
    stopTimer();
    closeSheet();
    closeLightbox();
    closeSubmitModal();
    var qz = state.quiz;
    var isExam = qz.mode === "exam";
    var pScore = { 1: 0, 2: 0, 3: 0 };
    var pMax = { 1: 0, 2: 0, 3: 0 };
    var topicStats = {};
    var wrongList = [];
    var totalScore = 0;
    var totalMax = 0;
    var attemptedCount = 0;

    qz.questions.forEach(function (q) {
      var g = gradeQuestion(q, qz.answers[q.id]);
      var attempted = isExam || g.isAnswered || g.isPartial || !!qz.checked[q.id];
      if (!attempted) return;

      attemptedCount++;
      qz.checked[q.id] = true;
      recordMastery(q, g.isFull);
      pScore[q.part] += g.score;
      pMax[q.part] += g.max;
      totalScore += g.score;
      totalMax += g.max;
      if (!topicStats[q.topic]) topicStats[q.topic] = { score: 0, max: 0 };
      topicStats[q.topic].score += g.score;
      topicStats[q.topic].max += g.max;
      if (!g.isFull) wrongList.push(q);
    });

    if (qz.examId) {
      clearSession(qz.examId, qz.mode);
    }

    if (qz.examId && totalMax >= 9.99) {
      var prev = progress.bestScores[qz.examId];
      if (typeof prev !== "number" || totalScore > prev) {
        progress.bestScores[qz.examId] = Number(totalScore.toFixed(2));
        saveProgress();
      }
    }

    state.lastResult = {
      title: qz.title,
      examId: qz.examId,
      autoTimeout: !!autoTimeout,
      attemptedCount: attemptedCount,
      totalQuestions: qz.questions.length,
      totalScore: totalScore,
      totalMax: totalMax,
      pScore: pScore,
      pMax: pMax,
      topicStats: topicStats,
      wrongList: wrongList
    };
    state.view = "result";
    render();
    window.scrollTo(0, 0);
  }

  function renderResult() {
    var r = state.lastResult;
    var scaled10 = r.totalMax > 0 ? (r.totalScore / r.totalMax) * 10 : 0;
    var msg = scaled10 >= 8.5 ? "Xuất sắc! Bạn đã rất vững cho kỳ thi mai rồi 🎉"
      : scaled10 >= 6.5 ? "Khá ổn! Ôn kỹ các câu sai bên dưới là dễ lên 8–9 điểm 💪"
      : "Đừng lo! Mở ngay 9 thẻ cốt lõi + ôn lại câu sai là điểm sẽ vọt lên rất nhanh 🌱";

    var topicsArr = Object.keys(r.topicStats).map(function (k) {
      var st = r.topicStats[k];
      var pct = st.max > 0 ? Math.round((st.score / st.max) * 100) : 0;
      return { key: k, name: DATA.topics[k] || k, pct: pct, score: st.score, max: st.max };
    }).sort(function (a, b) { return a.pct - b.pct; });

    var weakest = topicsArr.length ? topicsArr[0] : null;
    var barsHtml = topicsArr.map(function (t) {
      var cls = t.pct < 50 ? "weak" : t.pct < 80 ? "mid" : "strong";
      return (
        '<div class="topic-bar-row">' +
          '<div class="topic-bar-head tabular"><span>' + escapeHtml(t.name) + '</span><span>' + t.pct + "% (" + t.score.toFixed(2).replace(".", ",") + "/" + t.max.toFixed(2).replace(".", ",") + ")</span></div>" +
          '<div class="topic-bar-track"><div class="topic-bar-fill ' + cls + '" style="width:' + t.pct + '%"></div></div>' +
        "</div>"
      );
    }).join("");

    appRoot.innerHTML =
      '<section class="card result-hero">' +
        (r.autoTimeout ? '<div class="exp-block exp-trap" style="margin-bottom:12px">⏱️ Hết 50 phút! Hệ thống đã tự động nộp bài.</div>' : "") +
        '<div style="font-size:14px;font-weight:700;color:var(--text-muted)">' + escapeHtml(r.title) +
          (r.attemptedCount < r.totalQuestions ? (' · Đã chấm ' + r.attemptedCount + '/' + r.totalQuestions + ' câu đã làm') : '') +
        "</div>" +
        '<div class="big-score tabular">' + r.totalScore.toFixed(2).replace(".", ",") + ' <span style="font-size:20px;color:var(--text-muted)">/ ' + r.totalMax.toFixed(2).replace(".", ",") + "</span></div>" +
        '<p style="margin:6px 0 0;font-weight:600">' + msg + "</p>" +
        '<div class="part-grid tabular">' +
          '<div class="stat-pill"><div class="stat-num">' + r.pScore[1].toFixed(2).replace(".", ",") + '/' + r.pMax[1].toFixed(1).replace(".", ",") + '</div><div class="stat-label">Phần I</div></div>' +
          '<div class="stat-pill"><div class="stat-num">' + r.pScore[2].toFixed(2).replace(".", ",") + '/' + r.pMax[2].toFixed(1).replace(".", ",") + '</div><div class="stat-label">Phần II</div></div>' +
          '<div class="stat-pill"><div class="stat-num">' + r.pScore[3].toFixed(2).replace(".", ",") + '/' + r.pMax[3].toFixed(1).replace(".", ",") + '</div><div class="stat-label">Phần III</div></div>' +
        "</div>" +
      "</section>" +

      '<section class="card" style="margin-top:14px">' +
        '<h2 style="margin:0 0 12px;font-size:17px">📊 Mức độ nắm chắc theo chủ đề</h2>' +
        barsHtml +
        (weakest && weakest.pct < 80
          ? '<div class="exp-block exp-trap" style="margin-top:10px">🎯 <strong>Ưu tiên ôn ngay:</strong> Chủ đề <strong>' + escapeHtml(weakest.name) + "</strong> đang yếu nhất (" + weakest.pct + "%).</div>"
          : "") +
      "</section>" +

      '<div style="display:flex;flex-direction:column;gap:10px;margin-top:14px">' +
        (r.wrongList.length
          ? '<button type="button" class="btn btn-primary btn-full" id="btnResDrillWrong">🔁 Ôn lại ngay ' + r.wrongList.length + " câu sai</button>"
          : "") +
        '<button type="button" class="btn btn-secondary btn-full" id="btnResReview">🔍 Xem lại toàn bộ bài &amp; lời giải lớp 3</button>' +
        '<button type="button" class="btn btn-soft btn-full" id="btnResHome">🏠 Về trang chủ chọn đề khác</button>' +
      "</div>";

    var drillBtn = document.getElementById("btnResDrillWrong");
    if (drillBtn) {
      drillBtn.onclick = function () {
        startQuiz({ title: "Ôn lại " + r.wrongList.length + " câu sai", examId: null, mode: "wrong", questions: r.wrongList });
      };
    }
    document.getElementById("btnResReview").onclick = function () {
      state.quiz.reviewMode = true;
      state.quiz.idx = 0;
      state.view = "quiz";
      render();
      window.scrollTo(0, 0);
    };
    document.getElementById("btnResHome").onclick = function () {
      state.view = "home";
      render();
      window.scrollTo(0, 0);
    };
  }

  // ===== Lightbox Image Zoom =====
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbScale = 1;

  function setLbScale(s) {
    lbScale = Math.max(0.75, Math.min(3.5, s));
    lbImg.style.transform = "scale(" + lbScale + ")";
    document.getElementById("lbZoomReset").textContent = Math.round(lbScale * 100) + "%";
  }

  function openLightbox(src) {
    lbImg.src = src;
    setLbScale(1);
    lb.classList.remove("hidden");
  }

  function closeLightbox() {
    lb.classList.add("hidden");
  }

  document.getElementById("lbZoomIn").onclick = function () { setLbScale(lbScale + 0.4); };
  document.getElementById("lbZoomOut").onclick = function () { setLbScale(lbScale - 0.4); };
  document.getElementById("lbZoomReset").onclick = function () { setLbScale(1); };
  document.getElementById("lbClose").onclick = closeLightbox;
  lbImg.ondblclick = function () { setLbScale(lbScale > 1.2 ? 1 : 2); };
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLightbox();
      closeSheet();
      closeSubmitModal();
      closeCheatSheetOverlay();
    }
  });

  // ===== Header Controls =====
  function handleGoHome() {
    if (state.view === "quiz" && state.quiz && !state.quiz.reviewMode) {
      if (state.quiz.mode === "exam") {
        if (!window.confirm("Bạn đang thi thử 50 phút. Tiến độ đã được tự động lưu tạm để làm tiếp sau — bạn muốn tạm dừng về trang chủ?")) {
          return;
        }
      }
      saveActiveSession();
      progress.activeSessionKey = null;
      saveProgress();
    }
    stopTimer();
    closeSheet();
    closeLightbox();
    state.view = "home";
    render();
    window.scrollTo(0, 0);
  }

  btnHomeLogo.onclick = handleGoHome;
  var btnQuizBack = document.getElementById("btnQuizBack");
  if (btnQuizBack) btnQuizBack.onclick = handleGoHome;

  btnToggleConst.onclick = function () {
    if (!state.quiz) return;
    state.quiz.showConstants = !state.quiz.showConstants;
    renderQuiz();
  };

  document.getElementById("btnTheme").onclick = function () {
    applyTheme(progress.theme === "dark" ? "light" : "dark");
  };

  // Re-render once KaTeX finishes deferred loading
  window.addEventListener("load", function () {
    if (window.katex) render();
  });

  // Boot: auto-restore in-progress quiz if browser reloaded / iOS Safari refreshed tab!
  applyTheme(progress.theme || "light");
  if (progress.activeSessionKey && progress.sessions && progress.sessions[progress.activeSessionKey]) {
    var savedAct = progress.sessions[progress.activeSessionKey];
    var exAct = DATA.exams[savedAct.examId];
    if (exAct && exAct.questions) {
      startQuiz({
        title: savedAct.title || ("Đề " + savedAct.examId + (savedAct.mode === "exam" ? " · Thi thử 50 phút" : " · Luyện tập")),
        examId: savedAct.examId,
        mode: savedAct.mode,
        questions: exAct.questions,
        resume: savedAct
      });
    } else {
      render();
    }
  } else {
    render();
  }
})();
