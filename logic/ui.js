/* =====================================================
   CompTIA A+ 220-1201 Exam Simulator
   ui.js — All DOM rendering functions
   Save to: comptia-simulator/logic/ui.js
   ===================================================== */

const UI = (() => {
  /* =====================================================
     TIMER DISPLAY
     ===================================================== */
  function updateTimer(seconds) {
    const el = document.getElementById("timer");
    if (!el) return;
    el.textContent = Engine.formatTime(seconds);
    el.className = "";
    if (seconds <= 300) el.classList.add("critical");
    else if (seconds <= 900) el.classList.add("warning");
  }

  /* =====================================================
     QUESTION GRID (sidebar)
     ===================================================== */
  function buildGrid(questions) {
    const grid = document.getElementById("q-grid");
    if (!grid) return;
    grid.innerHTML = "";
    questions.forEach((q, i) => {
      const btn = document.createElement("button");
      btn.className = "qg-btn" + (q.type === "PBQ" ? " is-pbq" : "");
      btn.textContent = i + 1;
      btn.title = `Q${i + 1} — ${q.domain}`;
      btn.addEventListener("click", () => {
        Engine.goToQuestion(
          i,
          () => {},
          (idx) => renderQuestion(idx),
        );
        updateGrid();
      });
      if (q.type === "PBQ") {
        const dot = document.createElement("span");
        dot.className = "pbq-dot";
        dot.textContent = "P";
        btn.appendChild(dot);
      }
      grid.appendChild(btn);
    });
    updateGrid();
  }

  function updateGrid() {
    const btns = document.querySelectorAll(".qg-btn");
    const st = Engine.state;
    btns.forEach((btn, i) => {
      btn.className =
        "qg-btn" +
        (st.questions[i] && st.questions[i].type === "PBQ" ? " is-pbq" : "");
      if (i === st.currentQ) btn.classList.add("curr");
      else if (st.flags.has(i)) btn.classList.add("flagged");
      else if (st.answers[i] !== undefined) btn.classList.add("answered");
    });

    const answered = Engine.getAnsweredCount();
    const total = Engine.getTotalQuestions();

    _setText("s-answered", `${answered}/${total}`);
    _setText("s-flagged", st.flags.size);
    _setText("s-remaining", total - answered);

    // Flag button
    const flagBtn = document.getElementById("flag-btn");
    if (flagBtn) {
      const flagged = st.flags.has(st.currentQ);
      flagBtn.textContent = flagged ? "🚩 Flagged" : "🚩 Flag";
      flagBtn.className = flagged ? "flagged" : "";
    }

    // Submit / Next visibility
    const isLast = st.currentQ === st.questions.length - 1;
    _show("submit-btn", isLast);
    _show("btn-next", !isLast);

    // Prev button
    const prevBtn = document.getElementById("btn-prev");
    if (prevBtn) prevBtn.disabled = st.currentQ === 0;
  }

  /* =====================================================
     QUESTION RENDER
     ===================================================== */
  function renderQuestion(idx) {
    const q = Engine.getQuestion(idx);
    const st = Engine.state;
    if (!q) return;

    // Header
    _setText("q-number-label", `Question ${idx + 1} of ${st.questions.length}`);

    // Badges
    const badges = document.getElementById("q-badges");
    if (badges) {
      badges.innerHTML =
        `<span class="badge bd-domain">${q.domain}</span>` +
        `<span class="badge bd-extreme">EXTREME</span>` +
        (q.type === "PBQ" ? `<span class="badge bd-pbq">PBQ</span>` : "") +
        `<span class="badge bd-time">~${Math.ceil((q.estimated_time || 90) / 60)}min</span>`;
    }

    // Tool buttons state
    _toggleClass("tool-simplify", "active", st.simplifyOn);
    _toggleClass("tool-focus", "active", st.focusOn);
    _toggleClass("tool-highlight", "active", st.highlightOn);

    // Simplified box
    const simpBox = document.getElementById("simplified-box");
    const simpText = document.getElementById("simplified-text");
    if (simpBox && simpText) {
      simpBox.style.display = st.simplifyOn ? "block" : "none";
      simpText.textContent = q.simplified_text || "";
    }

    // Question text
    const qtEl = document.getElementById("q-text");
    if (qtEl) {
      let txt = q.question_text || "";
      if (st.highlightOn) txt = Engine.highlightKeywords(txt, q.keywords);
      if (st.focusOn) txt = _applyFocusMode(txt);
      qtEl.innerHTML = txt;
    }

    // MCQ / PBQ
    const optionsArea = document.getElementById("options-area");
    const pbqArea = document.getElementById("pbq-area");

    if (q.type === "MCQ") {
      if (optionsArea) optionsArea.style.display = "flex";
      if (pbqArea) pbqArea.style.display = "none";
      renderMCQ(q, idx);
    } else {
      if (optionsArea) optionsArea.style.display = "none";
      if (pbqArea) pbqArea.style.display = "block";
      PBQ.render(q, idx);
    }

    // Explanation box — only shown after submission
    const expBox = document.getElementById("explanation-box");
    if (expBox) {
      if (st.submitted) {
        expBox.style.display = "block";
        _setText(
          "explanation-text",
          q.explanation || "No explanation available.",
        );
      } else {
        expBox.style.display = "none";
      }
    }

    // Start reading timer
    Engine.startReadingTimer(idx, (secs) => {
      _setText("reading-timer", `⏱ ${secs}s`);
    });

    updateGrid();
  }

  /* ── MCQ ── */
  function renderMCQ(q, idx) {
    const area = document.getElementById("options-area");
    if (!area) return;
    area.innerHTML = "";

    const opts = Engine.getShuffledOptions(idx);
    const letters = ["A", "B", "C", "D", "E"];
    const given = Engine.getAnswer(idx);
    const givenC = given ? given.replace(/^[A-D]\.\s*/, "") : null;
    const ca = (q.correct_answer || "").replace(/^[A-D]\.\s*/, "");

    opts.forEach((opt, i) => {
      const clean = opt.replace(/^[A-D]\.\s*/, "");
      const btn = document.createElement("button");
      btn.className = "option-btn";

      // State classes
      const isSelected = givenC && givenC === clean;
      const isCorrect = clean === ca;

      if (Engine.state.submitted) {
        if (isCorrect) btn.classList.add("show-correct");
        if (isSelected && isCorrect) btn.classList.add("correct");
        if (isSelected && !isCorrect) btn.classList.add("wrong");
      } else {
        if (isSelected) btn.classList.add("selected");
      }

      btn.innerHTML =
        `<span class="opt-letter">${letters[i]}</span>` +
        `<span>${clean}</span>`;

      btn.addEventListener("click", () => {
        if (Engine.state.submitted) return;
        Engine.recordAnswer(idx, opt);
        renderQuestion(idx);
        updateGrid();
      });

      area.appendChild(btn);
    });
  }

  /* =====================================================
     EXAM HOME SCREEN
     ===================================================== */
  function renderHomeScreen(examConfig, result) {
    _setText("home-exam-title", examConfig.title || "CompTIA A+ Exam");
    _setText("home-exam-subtitle", examConfig.subtitle || "220-1201");

    const statusEl = document.getElementById("hist-status");
    const bestEl = document.getElementById("hist-best");
    const attEl = document.getElementById("hist-attempts");
    const dateEl = document.getElementById("hist-date");
    const startBtn = document.getElementById("btn-start-exam");
    const reviewBtn = document.getElementById("btn-review-last");

    if (result) {
      if (statusEl) {
        statusEl.textContent =
          result.status === "completed" ? "Completed" : "In Progress";
        statusEl.style.color =
          result.status === "completed" ? "var(--gn)" : "var(--yw)";
      }
      if (bestEl) {
        bestEl.textContent = result.bestScore
          ? `${result.bestScore} / 900`
          : "—";
        bestEl.style.color =
          (result.bestScore || 0) >= 675 ? "var(--gn)" : "var(--rd)";
      }
      if (attEl) attEl.textContent = result.attempts || 0;
      if (dateEl) dateEl.textContent = result.lastAttempt || "—";

      if (startBtn) {
        startBtn.textContent =
          result.status === "completed"
            ? "↺ Retake Exam"
            : result.status === "in-progress"
              ? "↩ Continue Exam"
              : "▶ Begin Exam";
      }

      if (reviewBtn) {
        reviewBtn.style.display =
          result.status === "completed" ? "block" : "none";
      }
    } else {
      if (statusEl) {
        statusEl.textContent = "Not Started";
        statusEl.style.color = "var(--tx2)";
      }
      if (bestEl) bestEl.textContent = "—";
      if (attEl) attEl.textContent = "0";
      if (dateEl) dateEl.textContent = "—";
      if (startBtn) startBtn.textContent = "▶ Begin Exam";
      if (reviewBtn) reviewBtn.style.display = "none";
    }
  }

  /* =====================================================
     REVIEW SCREEN
     ===================================================== */
  function renderReview(result, questions, optionOrders) {
    const body = document.getElementById("review-body");
    if (!body) return;

    const score = result.score || 0;
    const scoreCol = score >= 675 ? "var(--gn)" : "var(--rd)";
    const timeUsed = result.timeUsed || 0;
    const avgTime = result.total > 0 ? Math.round(timeUsed / result.total) : 0;
    const accuracy =
      result.total > 0 ? Math.round((result.correct / result.total) * 100) : 0;

    // Domain bars HTML
    const domainBarsHTML = Object.entries(result.domainStats || {})
      .map(([d, s]) => {
        const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
        const col =
          pct >= 70 ? "var(--gn)" : pct >= 50 ? "var(--yw)" : "var(--rd)";
        return `
        <div class="domain-bar-row">
          <div class="domain-bar-header">
            <span>${d}</span>
            <span style="color:${col}">${pct}% (${Math.round(s.correct)}/${s.total})</span>
          </div>
          <div class="domain-bar-bg">
            <div class="domain-bar-fill" style="width:${pct}%;background:${col}"></div>
          </div>
        </div>`;
      })
      .join("");

    // Insights
    const insightsHTML = buildInsights(result, questions)
      .map(
        (ins) =>
          `<div class="insight-item">
        <div class="insight-icon">${ins.icon}</div>
        <div class="insight-text">${ins.text}</div>
      </div>`,
      )
      .join("");

    // Questions review
    const qReviewHTML = questions
      .map((q, idx) => buildQuestionReview(q, idx, result, optionOrders))
      .join("");

    body.innerHTML = `
      <!-- Score Hero -->
      <div class="score-hero">
        <div class="score-hero-num" style="color:${scoreCol}">${score}</div>
        <div class="score-hero-label">Scaled Score / 900 &nbsp;·&nbsp; Passing Score: 675</div>
        <div class="score-hero-chip ${score >= 675 ? "pass" : "fail"}">
          ${score >= 675 ? "✅ PASS" : "❌ FAIL — Score Below 675"}
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="review-cards">
        <div class="rev-card">
          <h3>MCQ Performance</h3>
          <div class="rev-stat"><span>Correct</span><span style="color:var(--gn)">${result.correct}</span></div>
          <div class="rev-stat"><span>Scored</span><span>${result.total}</span></div>
          <div class="rev-stat"><span>Accuracy</span><span>${accuracy}%</span></div>
        </div>
        <div class="rev-card">
          <h3>Time Analytics</h3>
          <div class="rev-stat"><span>Total Used</span><span>${Math.floor(timeUsed / 60)}m ${timeUsed % 60}s</span></div>
          <div class="rev-stat"><span>Avg / Question</span><span>${avgTime}s</span></div>
          <div class="rev-stat"><span>Attempt #</span><span>${result.attempts || 1}</span></div>
        </div>
        <div class="rev-card">
          <h3>Best Score</h3>
          <div class="rev-stat"><span>Score</span><span style="color:${(result.bestScore || 0) >= 675 ? "var(--gn)" : "var(--rd)"}">${result.bestScore || score}</span></div>
          <div class="rev-stat"><span>Status</span><span>${(result.bestScore || 0) >= 675 ? "PASS" : "FAIL"}</span></div>
          <div class="rev-stat"><span>Total Tries</span><span>${result.attempts || 1}</span></div>
        </div>
        <div class="rev-card">
          <h3>Completion</h3>
          <div class="rev-stat"><span>Answered</span><span>${Object.keys(result.answers || {}).length}/${questions.length}</span></div>
          <div class="rev-stat"><span>Date</span><span>${result.lastAttempt || "—"}</span></div>
        </div>
      </div>

      <!-- Domain Breakdown -->
      <div class="domain-section">
        <h2>Domain Breakdown</h2>
        ${domainBarsHTML}
      </div>

      <!-- Insights -->
      <div class="insights-section">
        <h2>Performance Insights</h2>
        ${insightsHTML}
      </div>

      <!-- Action Buttons -->
      <div class="review-actions">
        <button class="rev-btn primary" onclick="window.ExamApp.retakeExam()">↺ Retake This Exam</button>
        <button class="rev-btn" onclick="window.ExamApp.goHome()">🏠 Back to Dashboard</button>
        <button class="rev-btn" onclick="Storage.exportAsJSON()" title="Download your results as JSON">💾 Export Results</button>
      </div>

      <!-- Question by Question -->
      <div class="q-review-section">
        <h2>Question-by-Question Review (${questions.length} questions)</h2>
        ${qReviewHTML}
      </div>

      <!-- Bottom Actions -->
      <div class="review-actions">
        <button class="rev-btn primary" onclick="window.ExamApp.retakeExam()">↺ Retake This Exam</button>
        <button class="rev-btn" onclick="window.ExamApp.goHome()">🏠 Back to Dashboard</button>
      </div>`;

    // Attach expand/collapse toggles
    document.querySelectorAll(".q-rev-header").forEach((hdr) => {
      hdr.addEventListener("click", () => {
        const body = hdr.nextElementSibling;
        const toggle = hdr.querySelector(".q-rev-toggle");
        const isOpen = body.classList.toggle("open");
        if (toggle) toggle.textContent = isOpen ? "▲" : "▼";
      });
    });
  }

  function buildQuestionReview(q, idx, result, optionOrders) {
    const answers = result.answers || {};
    const given = answers[idx];

    let isCorrect = false;
    let statusText = "Skipped";
    let statusColor = "var(--tx2)";
    let itemClass = "skipped-q";
    let optionsHTML = "";
    let pbqResultHTML = "";

    if (q.type === "MCQ") {
      const ca = (q.correct_answer || "").replace(/^[A-D]\.\s*/, "");
      const givenC = given ? given.replace(/^[A-D]\.\s*/, "") : null;
      isCorrect = givenC === ca;

      if (given !== undefined) {
        statusText = isCorrect ? "Correct" : "Incorrect";
        statusColor = isCorrect ? "var(--gn)" : "var(--rd)";
        itemClass = isCorrect ? "correct-q" : "wrong-q";
      }

      const opts = optionOrders[idx] || q.options || [];
      optionsHTML = opts
        .map((opt) => {
          const clean = opt.replace(/^[A-D]\.\s*/, "");
          const isC = clean === ca;
          const isSel = givenC === clean;
          let cls = "rev-option";
          let prefix = "";
          if (isC && isSel) {
            cls += " your-correct";
            prefix = "✅ Your answer (Correct) — ";
          } else if (isSel) {
            cls += " your-wrong";
            prefix = "❌ Your answer (Wrong) — ";
          } else if (isC) {
            cls += " show-correct";
            prefix = "✅ Correct answer — ";
          }
          return `<div class="${cls}">${prefix}${clean}</div>`;
        })
        .join("");
    } else {
      // PBQ scoring
      const ans = given || {};
      let pts = 0,
        tot = 0;
      if (q.interaction_type === "drag-drop" && q.correct_mapping) {
        Object.entries(q.correct_mapping).forEach(([ii, ti]) => {
          tot++;
          if (ans[parseInt(ti)] === parseInt(ii)) pts++;
        });
      } else if (q.config_fields) {
        q.config_fields.forEach((f, fi) => {
          tot++;
          if (
            (ans[fi] || "").trim().toLowerCase() ===
            (f.correct_value || "").trim().toLowerCase()
          )
            pts++;
        });
      }
      isCorrect = pts === tot && tot > 0;
      statusText = given !== undefined ? `${pts}/${tot} correct` : "Skipped";
      statusColor = isCorrect
        ? "var(--gn)"
        : pts > 0
          ? "var(--yw)"
          : "var(--rd)";
      itemClass = isCorrect ? "correct-q" : "wrong-q";
      pbqResultHTML = `<div class="pbq-review-result">
        <strong>PBQ Score: ${pts} / ${tot} points</strong><br>
        ${
          q.interaction_type === "drag-drop"
            ? _buildDragDropReview(q, ans)
            : _buildConfigSimReview(q, ans)
        }
      </div>`;
    }

    return `
      <div class="q-rev-item ${itemClass}">
        <div class="q-rev-header">
          <span class="q-rev-num">Q${idx + 1}</span>
          <span class="q-rev-status" style="color:${statusColor}">${given !== undefined ? (isCorrect ? "✅" : "❌") : "⬜"} ${statusText}</span>
          <span class="q-rev-domain">${q.domain}</span>
          <span class="q-rev-preview">${(q.question_text || "").slice(0, 90)}...</span>
          <span class="q-rev-toggle">▼</span>
        </div>
        <div class="q-rev-body">
          <div class="q-rev-question-text">${q.question_text || ""}</div>
          ${optionsHTML}
          ${pbqResultHTML}
          <div class="rev-explanation">
            <div class="rev-exp-label">📖 Explanation</div>
            <div class="rev-exp-text">${q.explanation || "No explanation provided."}</div>
          </div>
        </div>
      </div>`;
  }

  function _buildDragDropReview(q, ans) {
    if (!q.items || !q.targets) return "";
    return q.targets
      .map((tgt, ti) => {
        const placedIdx = ans[ti];
        const placed =
          placedIdx !== undefined
            ? q.items[placedIdx] || "—"
            : "— not placed —";
        const correctIdx = Object.entries(q.correct_mapping || {}).find(
          ([ii, t]) => parseInt(t) === ti,
        );
        const correct = correctIdx
          ? q.items[parseInt(correctIdx[0])] || "—"
          : "—";
        const ok =
          placedIdx !== undefined && placedIdx === parseInt(correctIdx?.[0]);
        return `<div style="margin-bottom:4px;font-size:11px;">
        <span style="color:var(--tx2)">${tgt.slice(0, 50)}</span> →
        <span style="color:${ok ? "var(--gn)" : "var(--rd)"}">${placed}</span>
        ${!ok ? `<span style="color:var(--tx2)"> (correct: ${correct})</span>` : ""}
      </div>`;
      })
      .join("");
  }

  function _buildConfigSimReview(q, ans) {
    if (!q.config_fields) return "";
    return q.config_fields
      .map((f, fi) => {
        const given = ans[fi] || "— not answered —";
        const correct = f.correct_value || "—";
        const ok =
          (given || "").trim().toLowerCase() === correct.trim().toLowerCase();
        return `<div style="margin-bottom:4px;font-size:11px;">
        <span style="color:var(--tx2)">${f.label}</span> →
        <span style="color:${ok ? "var(--gn)" : "var(--rd)"}">${given}</span>
        ${!ok ? `<span style="color:var(--tx2)"> (correct: ${correct})</span>` : ""}
      </div>`;
      })
      .join("");
  }

  /* =====================================================
     INSIGHTS
     ===================================================== */
  function buildInsights(result, questions) {
    const ins = [];
    const domainStats = result.domainStats || {};

    const weak = Object.entries(domainStats)
      .filter(([, s]) => s.total > 0 && s.correct / s.total < 0.6)
      .map(([d]) => d);
    const strong = Object.entries(domainStats)
      .filter(([, s]) => s.total > 0 && s.correct / s.total >= 0.8)
      .map(([d]) => d);

    if (weak.length)
      ins.push({
        icon: "⚠️",
        text: `<strong>Weak Domains:</strong> ${weak.join(", ")} — prioritise these in your study plan before retaking.`,
      });
    if (strong.length)
      ins.push({
        icon: "✅",
        text: `<strong>Strong Domains:</strong> ${strong.join(", ")} — good work; consolidate these areas.`,
      });

    const changes = Object.values(result.qChanges || {}).reduce(
      (a, b) => a + b,
      0,
    );
    if (changes > 8)
      ins.push({
        icon: "🔄",
        text: `<strong>Answer Hesitation:</strong> You changed answers ${changes} times. On CompTIA exams your first instinct is statistically more reliable.`,
      });

    const unanswered =
      questions.length - Object.keys(result.answers || {}).length;
    if (unanswered > 0)
      ins.push({
        icon: "⬜",
        text: `<strong>Unanswered Questions:</strong> ${unanswered} left blank. CompTIA has NO penalty for guessing — always select an answer.`,
      });

    // Reading time
    const times = Object.values(result.readTimes || {});
    const avg = times.length
      ? Math.round(times.reduce((a, b) => a + b, 0) / times.length)
      : 0;
    if (avg > 90)
      ins.push({
        icon: "📖",
        text: `<strong>Reading Speed:</strong> Average ${avg}s per question is above the 60s target. Practice active reading — scan for keywords and negatives first.`,
      });
    if (avg < 20 && avg > 0)
      ins.push({
        icon: "⚡",
        text: `<strong>Reading Too Fast:</strong> Average ${avg}s per question. Extreme-difficulty questions require careful reading — slow down.`,
      });

    if ((result.score || 0) < 675)
      ins.push({
        icon: "📚",
        text: `<strong>Study Tip:</strong> Expand the questions below that you got wrong and read each explanation carefully. Understanding <em>why</em> beats memorising answers.`,
      });
    if (ins.length === 0)
      ins.push({
        icon: "🌟",
        text: `<strong>Excellent work!</strong> Review any incorrect questions below to reinforce your knowledge before moving to the next exam.`,
      });

    return ins;
  }

  /* =====================================================
     DASHBOARD CARDS
     ===================================================== */
  function renderDashboard(examsMeta, allResults) {
    const grid = document.getElementById("exam-grid");
    if (!grid) return;
    grid.innerHTML = "";

    let completed = 0,
      passed = 0,
      totalAttempts = 0,
      globalBest = 0;

    examsMeta.forEach((ex) => {
      const result = allResults[ex.id];
      if (result) {
        if (result.status === "completed") {
          completed++;
          if (result.passed) passed++;
        }
        totalAttempts += result.attempts || 0;
        if ((result.bestScore || 0) > globalBest) globalBest = result.bestScore;
      }
      grid.appendChild(buildDashCard(ex, result));
    });

    _setText("stat-completed", completed);
    _setText("stat-passed", passed);
    _setText("stat-best", globalBest > 0 ? globalBest : "—");
    _setText("stat-attempts", totalAttempts);

    const pct = (completed / examsMeta.length) * 100;
    const fill = document.getElementById("progress-fill");
    if (fill) fill.style.width = pct + "%";
    _setText(
      "progress-text",
      `${completed} of ${examsMeta.length} exams completed`,
    );
  }

  function buildDashCard(ex, result) {
    const card = document.createElement("div");
    card.className = "exam-card";

    const status = result ? result.status || "not-started" : "not-started";
    const score = result ? result.bestScore || 0 : 0;
    const attempts = result ? result.attempts || 0 : 0;
    const lastDate = result ? result.lastAttempt || "—" : "—";
    const sbClass =
      {
        completed: "sb-completed",
        "in-progress": "sb-in-progress",
        "not-started": "sb-not-started",
      }[status] || "sb-not-started";
    const sbLabel = {
      completed: "Completed",
      "in-progress": "In Progress",
      "not-started": "Not Started",
    }[status];
    const scoreCol =
      score >= 675 ? "var(--gn)" : score > 0 ? "var(--rd)" : "var(--tx2)";

    const pillsHTML = ex.domains
      .map((d, i) => {
        const col = ex.domainColors
          ? ex.domainColors[i] || "#1a2d4f"
          : "#1a2d4f";
        return `<span class="dpill" style="background:${col};color:${ex.accentColor || "var(--ac)"}">${d}</span>`;
      })
      .join("");

    const scoreHTML =
      score > 0
        ? `
      <div class="card-score">
        <div class="score-big" style="color:${scoreCol}">${score}</div>
        <div>
          <div class="score-meta">Best Score / 900</div>
          <span class="pass-chip ${score >= 675 ? "pass" : "fail"}">${score >= 675 ? "PASS" : "FAIL"}</span>
        </div>
      </div>`
        : "";

    card.innerHTML = `
      <div class="card-top-bar" style="background:linear-gradient(90deg,${ex.color1 || "var(--ac)"},${ex.color2 || "var(--ac2)"})"></div>
      <div class="card-body">
        <div class="card-meta">
          <span class="card-exam-num">Exam ${ex.id}</span>
          <span class="card-pbq-type">${ex.pbqType === "drag-drop" ? "🔀 Drag-Drop" : "⚙️ Config-Sim"}</span>
          <span class="status-badge ${sbClass}">${sbLabel}</span>
        </div>
        <div class="card-title">${ex.title}</div>
        <div class="card-subtitle">${ex.subtitle}</div>
        <div class="domain-pills">${pillsHTML}</div>
        ${scoreHTML}
        <div class="card-stats">
          <div class="cstat"><div class="cstat-val" style="color:var(--ac)">90</div><div class="cstat-lbl">Questions</div></div>
          <div class="cstat"><div class="cstat-val" style="color:var(--yw)">${attempts}</div><div class="cstat-lbl">Attempts</div></div>
          <div class="cstat"><div class="cstat-val" style="color:var(--tx2);font-size:10px">${lastDate}</div><div class="cstat-lbl">Last Taken</div></div>
        </div>
        <div class="card-actions" id="card-actions-${ex.id}"></div>
      </div>`;

    // Inject buttons
    const actionsEl = card.querySelector(`#card-actions-${ex.id}`);
    if (actionsEl) actionsEl.appendChild(buildCardActions(ex, status));

    return card;
  }

  function buildCardActions(ex, status) {
    const frag = document.createDocumentFragment();

    if (status === "not-started") {
      const b = _makeBtn("btn-primary", "▶ Start Exam", () =>
        launchExam(ex.id, "start"),
      );
      frag.appendChild(b);
    } else if (status === "in-progress") {
      frag.appendChild(
        _makeBtn("btn-primary", "↩ Continue", () =>
          launchExam(ex.id, "continue"),
        ),
      );
      frag.appendChild(
        _makeBtn("btn", "↺ Restart", () =>
          confirmAction(
            "Restart Exam?",
            `Discard your in-progress session for Exam ${ex.id} and start fresh?`,
            "Restart",
            () => {
              Storage.clearResult(ex.id);
              launchExam(ex.id, "start");
            },
          ),
        ),
      );
    } else {
      const b1 = _makeBtn("btn-primary", "↺ Retake", () =>
        confirmAction(
          "Retake Exam?",
          `Start a new attempt for Exam ${ex.id}? Your best score will be preserved.`,
          "Retake",
          () => {
            Storage.clearProgress(ex.id);
            launchExam(ex.id, "start");
          },
        ),
      );
      b1.style.flex = "1";
      frag.appendChild(b1);
      frag.appendChild(
        _makeBtn("btn", "📋 Review", () => launchExam(ex.id, "review")),
      );
    }

    return frag;
  }

  function launchExam(examId, mode) {
    // Save launch params so exam.html can read them
    const params = { examId, mode, ts: Date.now() };
    try {
      localStorage.setItem("comptia_launch", JSON.stringify(params));
    } catch (e) {}
    // Navigate to exam page
    window.location.href = `exam.html?exam=${examId}&mode=${mode}`;
  }

  /* =====================================================
     MODAL
     ===================================================== */
  function confirmAction(title, body, confirmLabel, onConfirm) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").textContent = body;
    const btn = document.getElementById("modal-confirm-btn");
    btn.textContent = confirmLabel;
    btn.onclick = () => {
      closeModal();
      onConfirm();
    };
    document.getElementById("confirm-modal").classList.add("open");
  }

  function closeModal() {
    document.getElementById("confirm-modal").classList.remove("open");
  }

  /* =====================================================
     TOAST
     ===================================================== */
  function toast(message, type = "", duration = 3500) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.className = `toast ${type} show`;
    setTimeout(() => {
      el.className = "toast";
    }, duration);
  }

  /* =====================================================
     SHOW / HIDE SCREENS
     ===================================================== */
  function showScreen(id) {
    document
      .querySelectorAll(".screen")
      .forEach((s) => s.classList.remove("active"));
    const el = document.getElementById(id);
    if (el) el.classList.add("active");
  }

  /* =====================================================
     HELPERS
     ===================================================== */
  function _setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function _show(id, visible) {
    const el = document.getElementById(id);
    if (el) el.style.display = visible ? "" : "none";
  }

  function _toggleClass(id, cls, on) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle(cls, on);
  }

  function _makeBtn(className, label, onClick) {
    const b = document.createElement("button");
    b.className = `btn ${className}`;
    b.textContent = label;
    b.addEventListener("click", onClick);
    return b;
  }

  function _applyFocusMode(text) {
    // Strip HTML tags except kw spans, show only key sentences
    return `<em style="color:var(--tx2);font-size:11px;display:block;margin-bottom:8px">🎯 Focus Mode — key content highlighted</em>${text}`;
  }

  /* ── PUBLIC API ── */
  return {
    updateTimer,
    buildGrid,
    updateGrid,
    renderQuestion,
    renderMCQ,
    renderHomeScreen,
    renderReview,
    renderDashboard,
    buildInsights,
    confirmAction,
    closeModal,
    toast,
    showScreen,
    launchExam,
  };
})();
