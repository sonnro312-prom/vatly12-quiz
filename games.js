/* ============================================================
   Vật Lý 12 · 2 Mini-Games Module
   1) Phản Xạ Siêu Tốc (Đúng/Sai 1 Chạm & Khoanh Nhanh 10 Câu)
   2) Ghép Đôi Thần Tốc (3 vòng x 4 cặp = 12 cặp, chống trùng)
   ============================================================ */

(function () {
  "use strict";

  var CONFETTI_COLORS = ["#0F766E", "#F59E0B", "#16A34A", "#EA580C"];
  var confettiTimer = null;
  var autoNextTimer = null;
  var mismatchTimer = null;
  var roundNextTimer = null;
  var stopwatchId = null;

  var gState = {
    screen: "lobby", // "lobby" | "tf" | "mcq" | "match" | "victory"
    source: "all", // "all" | "cram" | "1".."6"
    lastMode: "tf",
    elapsedSec: 0,
    score: 0,
    total: 10,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    // Sprint (tf / mcq)
    items: [],
    idx: 0,
    answered: false,
    wasRight: false,
    chosen: null,
    // Match
    rounds: [],
    roundTopics: [],
    roundIdx: 0,
    leftCards: [],
    rightCards: [],
    selLeft: null,
    selRight: null,
    matchedIds: {},
    mismatchPair: null, // { leftId, rightId }
    lastFeedback: null, // { kind: "ok"|"warn", pair, leftPair }
    roundDone: false
  };

  function APP() { return window.QUIZ_APP; }
  function AUDIO() { return window.QUIZ_AUDIO; }
  function DATA() { return window.QUIZ_DATA; }

  function clearAllTimers() {
    if (autoNextTimer) { clearTimeout(autoNextTimer); autoNextTimer = null; }
    if (mismatchTimer) { clearTimeout(mismatchTimer); mismatchTimer = null; }
    if (roundNextTimer) { clearTimeout(roundNextTimer); roundNextTimer = null; }
    if (stopwatchId) { clearInterval(stopwatchId); stopwatchId = null; }
  }

  function clearConfetti() {
    if (confettiTimer) { clearTimeout(confettiTimer); confettiTimer = null; }
    var el = document.getElementById("confettiLayer");
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function launchConfetti() {
    clearConfetti();
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
    } catch (e) {}
    var layer = document.createElement("div");
    layer.id = "confettiLayer";
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 20; i++) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      var leftPct = (i * 5 + Math.random() * 4).toFixed(1);
      var delay = (Math.random() * 0.45).toFixed(2);
      var dur = (1.7 + Math.random() * 0.7).toFixed(2);
      var rot = Math.round(180 + Math.random() * 360);
      piece.style.left = leftPct + "%";
      piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.animationDelay = delay + "s";
      piece.style.animationDuration = dur + "s";
      piece.style.setProperty("--cf-rot", rot + "deg");
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    confettiTimer = setTimeout(clearConfetti, 2600);
  }

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function fmtTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function startStopwatch() {
    if (stopwatchId) clearInterval(stopwatchId);
    gState.elapsedSec = 0;
    stopwatchId = setInterval(function () {
      gState.elapsedSec++;
      var el = document.getElementById("gameWatch");
      if (el) el.textContent = "⏱ " + fmtTime(gState.elapsedSec);
    }, 1000);
  }

  function sourceLabel(src) {
    if (src === "all") return "Trộn tất cả 6 đề + Học Vẹt";
    if (src === "cram") return "Học Vẹt 60 Câu Lõi";
    return "Đề " + src;
  }

  // ===== Pool Builders =====
  function buildTfItems(src, count) {
    var bank = (DATA().games && DATA().games.tfBank) || [];
    var filtered = bank.filter(function (it) {
      if (src === "all") return true;
      if (src === "cram") return !!it.cram;
      var eid = Number(src);
      return Array.isArray(it.exams) && it.exams.indexOf(eid) !== -1;
    });
    if (filtered.length < count) {
      var used = {};
      filtered.forEach(function (x) { used[x.id] = true; });
      shuffle(bank).forEach(function (x) {
        if (!used[x.id] && filtered.length < count) {
          filtered.push(x);
          used[x.id] = true;
        }
      });
    }
    return shuffle(filtered).slice(0, count);
  }

  function isIndependentTextQuestion(q) {
    if (!q || q.image || q.table) return false;
    var txt = String(q.question || "");
    if (/Cùng dữ kiện|Cùng đồ thị|hình bên|hình vẽ|đồ thị bên|bảng trên/i.test(txt)) return false;
    return Array.isArray(q.options) && q.options.length === 4;
  }

  function buildMcqItems(src, count) {
    var pool = [];
    var seenQ = {};
    function pushQ(q) {
      if (!isIndependentTextQuestion(q)) return;
      var key = q.question.slice(0, 60);
      if (seenQ[key]) return;
      seenQ[key] = true;
      var order = shuffle([0, 1, 2, 3]);
      var kidExp = (q.explain && q.explain.kid) || "";
      var kw = q.keyword ? ("🔑 Mẹo: " + q.keyword + (kidExp ? " — " : "")) : "";
      pool.push({
        id: q.id,
        question: q.question,
        options: order.map(function (i) { return q.options[i]; }),
        answer: order.indexOf(q.answer),
        tip: kw + kidExp
      });
    }

    if (src === "all" || src === "cram") {
      (DATA().cram60 || []).forEach(function (c) {
        pushQ(c);
      });
    }
    if (src === "all") {
      APP().getExamIds().forEach(function (eid) {
        (DATA().exams[eid].questions || []).forEach(function (q) {
          if (q.part === 1) pushQ(q);
        });
      });
    } else if (src !== "cram") {
      var ex = DATA().exams[Number(src)];
      if (ex) {
        ex.questions.forEach(function (q) {
          if (q.part === 1) pushQ(q);
        });
      }
      if (pool.length < count) {
        (DATA().cram60 || []).forEach(function (c) {
          if (pool.length < count + 5) pushQ(c);
        });
      }
    }
    return shuffle(pool).slice(0, count);
  }

  // Topic-grouped, conflict-free 3 rounds x 4 pairs builder (1 coherent topic per round!)
  function buildMatchRounds(src, numRounds, perRound) {
    var allPairs = (DATA().games && DATA().games.matchPairs) || [];
    function isPrimary(p) {
      if (src === "all") return true;
      if (src === "cram") return !!p.cram;
      var eid = Number(src);
      return Array.isArray(p.exams) && p.exams.indexOf(eid) !== -1;
    }

    var topicIds = [1, 2, 3, 4, 5];
    var topicBuckets = topicIds.map(function (tid) {
      var inTopic = allPairs.filter(function (p) { return p.topic === tid; });
      var prim = shuffle(inTopic.filter(isPrimary));
      var rest = shuffle(inTopic.filter(function (p) { return !isPrimary(p); }));
      return { tid: tid, primCount: prim.length, list: prim.concat(rest) };
    });

    // Prefer topics with more pairs from the chosen source, shuffle ties for variety
    topicBuckets = shuffle(topicBuckets).sort(function (a, b) {
      return b.primCount - a.primCount;
    });

    var usedPairIds = {};
    var rounds = [];
    for (var t = 0; t < topicBuckets.length && rounds.length < numRounds; t++) {
      var candList = topicBuckets[t].list;
      var round = [];
      var usedRight = {};
      var usedCG = {};
      for (var i = 0; i < candList.length && round.length < perRound; i++) {
        var cand = candList[i];
        if (usedPairIds[cand.id]) continue;
        if (usedRight[cand.right]) continue;
        if (usedCG[cand.conflictGroup]) continue;
        usedPairIds[cand.id] = true;
        usedRight[cand.right] = true;
        usedCG[cand.conflictGroup] = true;
        round.push(cand);
      }
      if (round.length === perRound) {
        round.topicId = topicBuckets[t].tid;
        rounds.push(round);
      }
    }
    return rounds;
  }

  // ===== Game Starters =====
  function startSprint(mode) {
    clearAllTimers();
    clearConfetti();
    AUDIO().unlock();
    gState.screen = mode;
    gState.lastMode = mode;
    gState.items = mode === "tf" ? buildTfItems(gState.source, 10) : buildMcqItems(gState.source, 10);
    gState.total = gState.items.length;
    gState.idx = 0;
    gState.score = 0;
    gState.combo = 0;
    gState.bestCombo = 0;
    gState.mistakes = 0;
    gState.answered = false;
    gState.wasRight = false;
    gState.chosen = null;
    startStopwatch();
    render();
    window.scrollTo(0, 0);
  }

  function loadMatchRound(rIdx) {
    gState.roundIdx = rIdx;
    var pairs = gState.rounds[rIdx] || [];
    gState.leftCards = shuffle(pairs.map(function (p) { return { id: p.id, text: p.left }; }));
    gState.rightCards = shuffle(pairs.map(function (p) { return { id: p.id, text: p.right }; }));
    gState.selLeft = null;
    gState.selRight = null;
    gState.matchedIds = {};
    gState.mismatchPair = null;
    gState.lastFeedback = null;
    gState.roundDone = false;
  }

  function startMatch() {
    clearAllTimers();
    clearConfetti();
    AUDIO().unlock();
    gState.screen = "match";
    gState.lastMode = "match";
    gState.rounds = buildMatchRounds(gState.source, 3, 4);
    gState.total = gState.rounds.reduce(function (acc, r) { return acc + r.length; }, 0);
    gState.score = 0;
    gState.combo = 0;
    gState.bestCombo = 0;
    gState.mistakes = 0;
    loadMatchRound(0);
    startStopwatch();
    render();
    window.scrollTo(0, 0);
  }

  function enterVictory() {
    clearAllTimers();
    gState.screen = "victory";
    var prog = APP().getProgress();
    prog.gameStats = prog.gameStats || { played: 0, bestCombo: 0 };
    prog.gameStats.played = (prog.gameStats.played || 0) + 1;
    if (gState.bestCombo > (prog.gameStats.bestCombo || 0)) {
      prog.gameStats.bestCombo = gState.bestCombo;
    }
    APP().saveProgress();
    AUDIO().victory();
    render();
    launchConfetti();
    window.scrollTo(0, 0);
  }

  // ===== Renderers =====
  function render() {
    var root = document.getElementById("appRoot");
    if (!root) return;
    if (gState.screen === "lobby") {
      APP().setCompactHeader("🎮 Trò Chơi Ôn Thi", "Vừa chơi vừa nhớ · Siêu nhẹ", 0);
      renderLobby(root);
    } else if (gState.screen === "tf" || gState.screen === "mcq") {
      var pct = gState.total ? Math.round(((gState.idx + (gState.answered ? 1 : 0)) / gState.total) * 100) : 0;
      APP().setCompactHeader(
        (gState.screen === "tf" ? "⚡ Đúng/Sai" : "🎯 Khoanh Nhanh") + " · " + (gState.idx + 1) + "/" + gState.total,
        sourceLabel(gState.source),
        pct
      );
      renderSprint(root);
    } else if (gState.screen === "match") {
      var mPct = gState.total ? Math.round((gState.score / gState.total) * 100) : 0;
      APP().setCompactHeader(
        "🧩 Ghép Đôi · Vòng " + (gState.roundIdx + 1) + "/" + gState.rounds.length,
        sourceLabel(gState.source),
        mPct
      );
      renderMatch(root);
    } else if (gState.screen === "victory") {
      APP().setCompactHeader("🎉 Hoàn thành!", sourceLabel(gState.source), 100);
      renderVictory(root);
    }
  }

  function renderLobby(root) {
    var esc = APP().escapeHtml;
    var examIds = APP().getExamIds();
    var sources = [
      { id: "all", label: "🔀 Trộn tất cả" },
      { id: "cram", label: "⚡ Học Vẹt 60" }
    ].concat(examIds.map(function (id) {
      return { id: String(id), label: "Đề " + id };
    }));

    var chipsHtml = sources.map(function (s) {
      return '<button type="button" class="filter-pill' + (gState.source === s.id ? " active" : "") + '" data-g-src="' + s.id + '">' + esc(s.label) + "</button>";
    }).join("");

    root.innerHTML =
      '<section class="card" style="margin-bottom:12px">' +
        '<div style="font-size:13.5px;font-weight:800;color:var(--primary-soft-text);margin-bottom:8px">1. Chọn nguồn câu hỏi muốn chơi:</div>' +
        '<div class="pill-row">' + chipsHtml + "</div>" +
      "</section>" +

      '<section class="game-menu-list">' +
        '<article class="card game-pick-card">' +
          '<div class="game-pick-head">' +
            '<span class="game-icon-box" aria-hidden="true">⚡</span>' +
            '<div>' +
              '<h3>Trò chơi 1 · Phản Xạ Siêu Tốc</h3>' +
              '<p>10 câu ngắn gọn không giới hạn giờ · Chọn Đúng hay Sai đều hiện giải thích có đầu đuôi ngay bên dưới để hiểu bản chất.</p>' +
            "</div>" +
          "</div>" +
          '<div class="exam-btns">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btnStartTf">⚡ Đúng / Sai (1 chạm)</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="btnStartMcq">🎯 Khoanh nhanh A–D</button>' +
          "</div>" +
        "</article>" +

        '<article class="card game-pick-card">' +
          '<div class="game-pick-head">' +
            '<span class="game-icon-box accent" aria-hidden="true">🧩</span>' +
            '<div>' +
              '<h3>Trò chơi 2 · Ghép Đôi Theo Chủ Đề</h3>' +
              '<p>3 vòng × 4 cặp gom cùng 1 chủ đề · Ghép xong hiện ngay giải thích "vì sao đi với nhau", chạm lại ô xanh để đọc lại bất cứ lúc nào.</p>' +
            "</div>" +
          "</div>" +
          '<button type="button" class="btn btn-accent btn-full" id="btnStartMatch">🧩 Chơi Ghép Đôi ngay</button>' +
        "</article>" +
      "</section>";

    root.querySelectorAll("[data-g-src]").forEach(function (btn) {
      btn.onclick = function () {
        AUDIO().tap();
        gState.source = btn.getAttribute("data-g-src");
        renderLobby(root);
      };
    });
    document.getElementById("btnStartTf").onclick = function () { startSprint("tf"); };
    document.getElementById("btnStartMcq").onclick = function () { startSprint("mcq"); };
    document.getElementById("btnStartMatch").onclick = startMatch;
  }

  function advanceSprint() {
    if (autoNextTimer) { clearTimeout(autoNextTimer); autoNextTimer = null; }
    if (gState.idx < gState.items.length - 1) {
      gState.idx++;
      gState.answered = false;
      gState.wasRight = false;
      gState.chosen = null;
      render();
      window.scrollTo(0, 0);
    } else {
      enterVictory();
    }
  }

  function renderSprint(root) {
    var item = gState.items[gState.idx];
    if (!item) { enterVictory(); return; }
    var rich = APP().renderRich;
    var esc = APP().escapeHtml;
    var isTf = gState.screen === "tf";

    var hudHtml =
      '<div class="game-hud tabular">' +
        '<span class="hud-chip">✓ ' + gState.score + "/" + gState.total + "</span>" +
        '<span class="hud-chip' + (gState.combo >= 2 ? " combo-hot" : "") + '">🔥 Combo ' + gState.combo + "</span>" +
        '<span class="hud-chip" id="gameWatch">⏱ ' + fmtTime(gState.elapsedSec) + "</span>" +
      "</div>";

    var bodyHtml = "";
    if (isTf) {
      var tCls = "btn game-tf-btn" + (gState.answered ? (item.answer === true ? " ok" : (gState.chosen === true ? " bad" : "")) : "");
      var fCls = "btn game-tf-btn" + (gState.answered ? (item.answer === false ? " ok" : (gState.chosen === false ? " bad" : "")) : "");
      bodyHtml =
        '<div class="game-tf-row">' +
          '<button type="button" class="' + tCls + '" data-tf-ans="1" ' + (gState.answered ? "disabled" : "") + ">✓ ĐÚNG</button>" +
          '<button type="button" class="' + fCls + '" data-tf-ans="0" ' + (gState.answered ? "disabled" : "") + ">✗ SAI</button>" +
        "</div>";
    } else {
      var letters = ["A", "B", "C", "D"];
      bodyHtml = '<div class="opt-list">' + item.options.map(function (opt, i) {
        var cls = "opt-btn";
        var badge = "";
        if (gState.answered) {
          if (i === item.answer) { cls += " correct"; badge = '<span class="opt-status">✓</span>'; }
          else if (i === gState.chosen) { cls += " wrong"; badge = '<span class="opt-status">✗</span>'; }
        }
        return (
          '<button type="button" class="' + cls + '" data-mcq-ans="' + i + '" ' + (gState.answered ? "disabled" : "") + ">" +
            '<span class="opt-key">' + letters[i] + "</span>" +
            '<span>' + rich(opt) + "</span>" +
            badge +
          "</button>"
        );
      }).join("") + "</div>";
    }

    var feedbackHtml = "";
    if (gState.answered) {
      var expText = isTf ? item.explain : item.tip;
      if (gState.wasRight) {
        feedbackHtml =
          '<div class="game-fb ok">' +
            '<div style="font-weight:800;margin-bottom:4px">✓ Chính xác!' + (gState.combo >= 2 ? (" 🔥 Chuỗi ×" + gState.combo + "!") : "") + "</div>" +
            (expText ? '<div class="game-fb-exp">🧒 ' + rich(expText) + "</div>" : "") +
            '<button type="button" class="btn btn-primary btn-full" id="btnGameNext">' + (gState.idx === gState.items.length - 1 ? "Xem kết quả →" : "Câu tiếp theo →") + "</button>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="game-fb bad">' +
            '<div style="font-weight:800;margin-bottom:4px">✗ Chưa đúng — đọc kỹ để nhớ luôn nhé:</div>' +
            '<div class="game-fb-exp">🧒 ' + rich(expText) + "</div>" +
            '<button type="button" class="btn btn-primary btn-full" id="btnGameNext">' + (gState.idx === gState.items.length - 1 ? "Xem kết quả →" : "Đã hiểu · Câu tiếp →") + "</button>" +
          "</div>";
      }
    }

    root.innerHTML =
      hudHtml +
      '<article class="q-card">' +
        '<div class="q-text" style="margin-bottom:14px">' + (isTf ? esc(item.text) : rich(item.question)) + "</div>" +
        bodyHtml +
        feedbackHtml +
      "</article>";

    if (!gState.answered) {
      if (isTf) {
        root.querySelectorAll("[data-tf-ans]").forEach(function (btn) {
          btn.onclick = function () {
            var val = btn.getAttribute("data-tf-ans") === "1";
            handleSprintAnswer(val === item.answer, val);
          };
        });
      } else {
        root.querySelectorAll("[data-mcq-ans]").forEach(function (btn) {
          btn.onclick = function () {
            var idx = Number(btn.getAttribute("data-mcq-ans"));
            handleSprintAnswer(idx === item.answer, idx);
          };
        });
      }
    } else {
      var nextBtn = document.getElementById("btnGameNext");
      if (nextBtn) nextBtn.onclick = advanceSprint;
    }
  }

  function handleSprintAnswer(isRight, chosenVal) {
    if (gState.answered) return;
    gState.answered = true;
    gState.wasRight = isRight;
    gState.chosen = chosenVal;
    if (isRight) {
      gState.score++;
      gState.combo++;
      if (gState.combo > gState.bestCombo) gState.bestCombo = gState.combo;
      AUDIO().correct(gState.combo);
      render(); // Stay so learner can read WHY it is right before clicking Next
    } else {
      gState.mistakes++;
      gState.combo = 0;
      AUDIO().wrong();
      render(); // Stay until learner clicks Next
    }
  }

  // ===== Game 2: Match Pairs (2 columns, 4 rows, topic-grouped + live explanation) =====
  function findPairInRound(id) {
    var pairs = gState.rounds[gState.roundIdx] || [];
    for (var i = 0; i < pairs.length; i++) {
      if (pairs[i].id === id) return pairs[i];
    }
    return null;
  }

  function renderMatch(root) {
    var esc = APP().escapeHtml;
    var curRound = gState.rounds[gState.roundIdx] || [];
    var topicsMap = (DATA().games && DATA().games.topics) || {};
    var topicId = curRound.topicId || (curRound[0] && curRound[0].topic) || 1;
    var topicInfo = topicsMap[topicId] || { name: "Ôn tập tổng hợp", intro: "" };

    var hudHtml =
      '<div class="game-hud tabular">' +
        '<span class="hud-chip">🧩 ' + gState.score + "/" + gState.total + " cặp</span>" +
        '<span class="hud-chip' + (gState.combo >= 2 ? " combo-hot" : "") + '">🔥 Combo ' + gState.combo + "</span>" +
        '<span class="hud-chip" id="gameWatch">⏱ ' + fmtTime(gState.elapsedSec) + "</span>" +
      "</div>";

    var topicHtml =
      '<div class="match-topic-banner">' +
        '<div class="match-topic-title">📚 Chủ đề vòng ' + (gState.roundIdx + 1) + "/" + gState.rounds.length + ": " + esc(topicInfo.name) + "</div>" +
        (topicInfo.intro ? '<div class="match-topic-sub">' + esc(topicInfo.intro) + "</div>" : "") +
      "</div>";

    var reviewId = (gState.lastFeedback && gState.lastFeedback.kind === "ok" && gState.lastFeedback.pair) ? gState.lastFeedback.pair.id : null;

    function renderCol(cards, side) {
      return cards.map(function (c) {
        var matched = !!gState.matchedIds[c.id];
        var selected = !matched && ((side === "L" && gState.selLeft === c.id) || (side === "R" && gState.selRight === c.id));
        var bad = !matched && gState.mismatchPair && ((side === "L" && gState.mismatchPair.leftId === c.id) || (side === "R" && gState.mismatchPair.rightId === c.id));
        var reviewing = matched && reviewId === c.id;
        var cls = "match-tile" + (matched ? " matched" : bad ? " mismatch" : selected ? " selected" : "") + (reviewing ? " reviewing" : "");
        var icon = matched ? '<span class="tile-badge" aria-hidden="true">✓</span>'
          : bad ? '<span class="tile-badge" aria-hidden="true">✕</span>'
          : selected ? '<span class="tile-badge" aria-hidden="true">●</span>' : "";
        return (
          '<button type="button" class="' + cls + '" data-m-side="' + side + '" data-m-id="' + c.id + '">' +
            icon +
            '<span class="tile-text">' + esc(c.text) + "</span>" +
          "</button>"
        );
      }).join("");
    }

    var explainHtml = "";
    if (gState.lastFeedback && gState.lastFeedback.kind === "ok" && gState.lastFeedback.pair) {
      var mp = gState.lastFeedback.pair;
      explainHtml =
        '<div class="match-explain-box ok">' +
          '<div class="match-exp-head">✓ ' + esc(mp.left) + " ↔ " + esc(mp.right) + "</div>" +
          '<div class="match-exp-body">🧒 ' + esc(mp.why || "") + "</div>" +
          '<div class="match-exp-tip">Mẹo: Chạm lại bất kỳ ô xanh nào ở trên để đọc lại giải thích.</div>' +
        "</div>";
    } else if (gState.lastFeedback && gState.lastFeedback.kind === "warn" && gState.lastFeedback.leftPair) {
      var lp = gState.lastFeedback.leftPair;
      explainHtml =
        '<div class="match-explain-box warn">' +
          '<div class="match-exp-head">💡 Chưa khớp! Đọc hiểu ý "' + esc(lp.left) + '" để chọn lại:</div>' +
          '<div class="match-exp-body">🧒 ' + esc(lp.why || "") + "</div>" +
        "</div>";
    } else {
      explainHtml =
        '<div class="match-explain-box idle">' +
          '💡 Chạm 1 ô trái và 1 ô phải cùng nghĩa. Ghép xong mỗi cặp sẽ hiện <strong>giải thích có đầu đuôi</strong> ngay tại đây để bạn hiểu bản chất!' +
        "</div>";
    }

    var nextRoundHtml = gState.roundDone
      ? '<div style="margin-top:10px">' +
          '<button type="button" class="btn btn-primary btn-full" id="btnNextMatchRound">' +
            (gState.roundIdx < gState.rounds.length - 1
              ? ("✓ Đã hiểu vòng " + (gState.roundIdx + 1) + " · Sang vòng " + (gState.roundIdx + 2) + "/" + gState.rounds.length + " →")
              : "🎉 Hoàn thành cả 3 vòng · Xem kết quả →") +
          "</button>" +
        "</div>"
      : "";

    root.innerHTML =
      hudHtml +
      topicHtml +
      '<div class="match-board">' +
        '<div class="match-col">' + renderCol(gState.leftCards, "L") + "</div>" +
        '<div class="match-col">' + renderCol(gState.rightCards, "R") + "</div>" +
      "</div>" +
      explainHtml +
      nextRoundHtml;

    root.querySelectorAll("[data-m-id]").forEach(function (btn) {
      btn.onclick = function () {
        var side = btn.getAttribute("data-m-side");
        var id = btn.getAttribute("data-m-id");
        handleMatchTap(side, id);
      };
    });

    var btnNextR = document.getElementById("btnNextMatchRound");
    if (btnNextR) {
      btnNextR.onclick = function () {
        AUDIO().tap();
        if (gState.roundIdx < gState.rounds.length - 1) {
          loadMatchRound(gState.roundIdx + 1);
          render();
          window.scrollTo(0, 0);
        } else {
          enterVictory();
        }
      };
    }
  }

  function handleMatchTap(side, id) {
    // Tapping an already matched green tile lets the student re-read its explanation!
    if (gState.matchedIds[id]) {
      var revPair = findPairInRound(id);
      if (revPair) {
        gState.lastFeedback = { kind: "ok", pair: revPair };
        AUDIO().tap();
        render();
      }
      return;
    }

    // Cancel any active mismatch shake timer immediately so fast tapping never sticks red!
    if (mismatchTimer) {
      clearTimeout(mismatchTimer);
      mismatchTimer = null;
      gState.mismatchPair = null;
    }

    if (side === "L") {
      if (gState.selLeft === id) {
        gState.selLeft = null;
        AUDIO().tap();
        render();
        return;
      }
      gState.selLeft = id;
    } else {
      if (gState.selRight === id) {
        gState.selRight = null;
        AUDIO().tap();
        render();
        return;
      }
      gState.selRight = id;
    }

    if (!gState.selLeft || !gState.selRight) {
      AUDIO().tap();
      render();
      return;
    }

    // Check pair match!
    if (gState.selLeft === gState.selRight) {
      var matchedPair = findPairInRound(id);
      gState.matchedIds[id] = true;
      gState.selLeft = null;
      gState.selRight = null;
      gState.score++;
      gState.combo++;
      if (gState.combo > gState.bestCombo) gState.bestCombo = gState.combo;
      gState.lastFeedback = { kind: "ok", pair: matchedPair };

      var doneRound = Object.keys(gState.matchedIds).length >= gState.leftCards.length;
      if (doneRound) {
        gState.roundDone = true;
        AUDIO().roundClear();
        render();
      } else {
        AUDIO().correct(gState.combo);
        render();
      }
    } else {
      var leftPair = findPairInRound(gState.selLeft);
      gState.mistakes++;
      gState.combo = 0;
      gState.mismatchPair = { leftId: gState.selLeft, rightId: gState.selRight };
      gState.lastFeedback = { kind: "warn", leftPair: leftPair };
      gState.selLeft = null;
      gState.selRight = null;
      AUDIO().wrong();
      render();
      mismatchTimer = setTimeout(function () {
        mismatchTimer = null;
        gState.mismatchPair = null;
        render();
      }, 280);
    }
  }

  // ===== Victory Screen (Personalized for Võ Hoàng Ngọc Hân) =====
  function renderVictory(root) {
    var modeName = gState.lastMode === "match" ? "Ghép Đôi Thần Tốc"
      : gState.lastMode === "tf" ? "Phản Xạ Đúng/Sai" : "Khoanh Nhanh 10 Câu";
    var scoreLabel = gState.lastMode === "match"
      ? (gState.score + "/" + gState.total + " cặp")
      : (gState.score + "/" + gState.total + " câu");
    var pct = gState.total ? Math.round((gState.score / gState.total) * 100) : 100;
    var sweetLine = gState.mistakes === 0
      ? "Không sai một câu nào luôn, đỉnh quá eiu ơi! Mai đi thi cứ tự tin khoanh rẹt rẹt nhé!"
      : pct >= 80
        ? "Nhớ bài chắc lắm rồi đó eiu, làm thêm 1 ván trộn đề nữa là mai thi nhẹ tênh!"
        : "Eiu chăm chỉ quá, chơi thêm 1 ván nữa là thuộc làu hết mẹo luôn nè!";

    root.innerHTML =
      '<section class="card victory-card">' +
        '<div class="victory-medal" aria-hidden="true">🏆</div>' +
        '<span class="hero-kicker" style="margin-bottom:8px">✨ HOÀN THÀNH ' + modeName.toUpperCase() + "</span>" +
        '<h1 class="victory-title">Chúc mừng: Võ Hoàng Ngọc Hân, eiu học tốt lắm! 💛</h1>' +
        '<p class="victory-sub">' + sweetLine + "</p>" +
        '<div class="stats-row tabular" style="margin-top:14px">' +
          '<div class="stat-pill"><div class="stat-num" style="color:var(--ok-text)">' + scoreLabel + '</div><div class="stat-label">Hoàn thành</div></div>' +
          '<div class="stat-pill"><div class="stat-num" style="color:var(--accent-dark)">🔥 ' + gState.bestCombo + '</div><div class="stat-label">Combo cao nhất</div></div>' +
          '<div class="stat-pill"><div class="stat-num">' + fmtTime(gState.elapsedSec) + '</div><div class="stat-label">Thời gian</div></div>' +
        "</div>" +
        '<div style="display:flex;flex-direction:column;gap:10px;margin-top:18px">' +
          '<button type="button" class="btn btn-primary btn-full" id="btnGameReplay">🔄 Chơi ván mới (Trộn câu khác)</button>' +
          '<button type="button" class="btn btn-accent btn-full" id="btnGameLobby">🎮 Đổi trò chơi / Đổi đề</button>' +
          '<button type="button" class="btn btn-secondary btn-full" id="btnGameHome">🏠 Về trang chủ</button>' +
        "</div>" +
      "</section>";

    document.getElementById("btnGameReplay").onclick = function () {
      clearConfetti();
      if (gState.lastMode === "match") startMatch();
      else startSprint(gState.lastMode);
    };
    document.getElementById("btnGameLobby").onclick = function () {
      clearAllTimers();
      clearConfetti();
      gState.screen = "lobby";
      render();
      window.scrollTo(0, 0);
    };
    document.getElementById("btnGameHome").onclick = function () {
      APP().goHome();
    };
  }

  window.QUIZ_GAMES = {
    open: function (quickStartMode) {
      clearAllTimers();
      clearConfetti();
      if (quickStartMode === "tf" || quickStartMode === "mcq") startSprint(quickStartMode);
      else if (quickStartMode === "match") startMatch();
      else {
        gState.screen = "lobby";
        render();
      }
    },
    render: render,
    cleanup: function () {
      clearAllTimers();
      clearConfetti();
    },
    isInActiveRound: function () {
      return gState.screen === "tf" || gState.screen === "mcq" || gState.screen === "match";
    },
    // Export pure builder for automated verification
    _buildMatchRounds: buildMatchRounds
  };
})();
