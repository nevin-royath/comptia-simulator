/* =====================================================
   CompTIA A+ 220-1201 Exam Simulator
   engine.js — Core exam state, timer, scoring, logic
   Save to: comptia-simulator/js/engine.js
   ===================================================== */

const Engine = (() => {
  /* ── STATE ── */
  const state = {
    examId: null,
    examTitle: "",
    examSubtitle: "",
    pbqType: "drag-drop",
    questions: [], // ordered array for this session
    answers: {}, // { qIndex: answerValue }
    flags: new Set(),
    currentQ: 0,
    timeLeft: 90 * 60, // seconds
    timerInterval: null,
    autoSaveInt: null,
    submitted: false,
    reviewMode: false,

    // Tools
    simplifyOn: false,
    focusOn: false,
    highlightOn: true,

    // Analytics
    qChanges: {}, // { qIndex: count }
    readTimes: {}, // { qIndex: seconds }
    _readStart: null,
    _readTimerInt: null,

    // Option shuffle cache
    optionOrders: {}, // { qIndex: [shuffled option strings] }
  };

  /* ── INIT ── */

  function init(examConfig) {
    state.examId = examConfig.examId;
    state.examTitle = examConfig.title || `Exam ${examConfig.examId}`;
    state.examSubtitle = examConfig.subtitle || "";
    state.pbqType = examConfig.pbqType || "drag-drop";
  }

  /* ── QUESTION SETUP ── */

  function loadQuestions(questionBank) {
    // Separate MCQ and PBQ
    const mcqs = questionBank.filter((q) => q.type === "MCQ");
    const pbqs = questionBank.filter((q) => q.type === "PBQ");

    // Check for a saved order (resume)
    const savedOrder = Storage.loadQuestionOrder(state.examId);
    if (savedOrder && savedOrder.length === questionBank.length) {
      // Rehydrate from saved ID order
      const byId = {};
      questionBank.forEach((q) => {
        byId[q.id] = q;
      });
      state.questions = savedOrder.map((id) => byId[id]).filter(Boolean);
    } else {
      // Fresh shuffle: MCQs first, then PBQs
      state.questions = [...shuffle(mcqs), ...shuffle(pbqs)];
      Storage.saveQuestionOrder(
        state.examId,
        state.questions.map((q) => q.id),
      );
    }

    // Load saved option orders
    state.optionOrders = Storage.loadOptionOrders(state.examId);
  }

  function loadProgress() {
    const prog = Storage.loadProgress(state.examId);
    if (prog) {
      state.answers = prog.answers || {};
      state.flags = new Set(prog.flags || []);
      state.currentQ = prog.currentQ || 0;
      state.timeLeft = prog.timeLeft || 90 * 60;
      state.qChanges = prog.qChanges || {};
      state.readTimes = prog.readTimes || {};
      return true; // was in progress
    }
    return false;
  }

  function freshStart() {
    state.answers = {};
    state.flags = new Set();
    state.currentQ = 0;
    state.timeLeft = 90 * 60;
    state.qChanges = {};
    state.readTimes = {};
    state.submitted = false;
    state.optionOrders = {};
    Storage.clearProgress(state.examId);
    Storage.clearQuestionOrder(state.examId);
  }

  /* ── TIMER ── */

  function startTimer(onTick, onExpire) {
    _onTick = onTick;
    _onExpire = onExpire;
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.timeLeft--;
      if (typeof _onTick === "function") _onTick(state.timeLeft);
      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        if (typeof _onExpire === "function") _onExpire();
      }
    }, 1000);
  }

  let _onTick = null,
    _onExpire = null;

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function startAutoSave() {
    if (state.autoSaveInt) clearInterval(state.autoSaveInt);
    state.autoSaveInt = setInterval(() => {
      if (!state.submitted) _persistProgress();
    }, 60000);
  }

  function _persistProgress() {
    Storage.saveProgress(state.examId, {
      currentQ: state.currentQ,
      timeLeft: state.timeLeft,
      answers: state.answers,
      flags: [...state.flags],
      qChanges: state.qChanges,
      readTimes: state.readTimes,
    });
    Storage.saveOptionOrders(state.examId, state.optionOrders);
  }

  /* ── READING TIME TRACKING ── */

  function startReadingTimer(qIndex, onUpdate) {
    if (state._readTimerInt) clearInterval(state._readTimerInt);
    state._readStart = Date.now();
    if (typeof onUpdate === "function") {
      state._readTimerInt = setInterval(() => {
        const existing = state.readTimes[qIndex] || 0;
        const elapsed = existing + (Date.now() - state._readStart) / 1000;
        onUpdate(Math.floor(elapsed));
      }, 1000);
    }
  }

  function commitReadingTime(qIndex) {
    if (state._readStart) {
      if (!state.readTimes[qIndex]) state.readTimes[qIndex] = 0;
      state.readTimes[qIndex] += (Date.now() - state._readStart) / 1000;
      state._readStart = null;
    }
    if (state._readTimerInt) {
      clearInterval(state._readTimerInt);
      state._readTimerInt = null;
    }
  }

  /* ── NAVIGATION ── */

  function goToQuestion(index, onLeave, onArrive) {
    if (index < 0 || index >= state.questions.length) return;
    commitReadingTime(state.currentQ);
    if (typeof onLeave === "function") onLeave(state.currentQ);
    state.currentQ = index;
    state.simplifyOn = false; // reset simplify on question change
    if (typeof onArrive === "function") onArrive(index);
  }

  function navigate(direction, onLeave, onArrive) {
    goToQuestion(state.currentQ + direction, onLeave, onArrive);
  }

  /* ── ANSWERING ── */

  function recordAnswer(qIndex, value) {
    if (state.submitted) return;
    if (state.answers[qIndex] !== undefined) {
      state.qChanges[qIndex] = (state.qChanges[qIndex] || 0) + 1;
    }
    state.answers[qIndex] = value;
  }

  function clearAnswer(qIndex) {
    delete state.answers[qIndex];
  }

  /* ── FLAGGING ── */

  function toggleFlag(qIndex) {
    if (state.flags.has(qIndex)) state.flags.delete(qIndex);
    else state.flags.add(qIndex);
  }

  /* ── OPTION SHUFFLE ── */

  function getShuffledOptions(qIndex) {
    const q = state.questions[qIndex];
    if (!q || q.type !== "MCQ") return [];
    if (!state.optionOrders[qIndex]) {
      const opts = [...(q.options || [])];
      state.optionOrders[qIndex] = shuffle(opts);
    }
    return state.optionOrders[qIndex];
  }

  /* ── TOOLS ── */

  function toggleSimplify() {
    state.simplifyOn = !state.simplifyOn;
  }
  function toggleFocus() {
    state.focusOn = !state.focusOn;
  }
  function toggleHighlight() {
    state.highlightOn = !state.highlightOn;
  }

  /* ── SCORING ── */

  function scoreExam() {
    let correct = 0;
    let total = 0;
    const domainStats = {};

    state.questions.forEach((q, idx) => {
      const domain = q.domain || "General";
      if (!domainStats[domain]) domainStats[domain] = { correct: 0, total: 0 };

      if (q.type === "MCQ") {
        total++;
        domainStats[domain].total++;
        const given = state.answers[idx];
        const ca = (q.correct_answer || "").replace(/^[A-D]\.\s*/, "");
        const givenC = given ? given.replace(/^[A-D]\.\s*/, "") : "";
        if (givenC && givenC === ca) {
          correct++;
          domainStats[domain].correct++;
        }
      } else if (q.type === "PBQ") {
        // Drag-drop matching
        if (q.interaction_type === "drag-drop" && q.correct_mapping) {
          const ans = state.answers[idx] || {};
          Object.entries(q.correct_mapping).forEach(([itemIdx, targetIdx]) => {
            total++;
            domainStats[domain].total++;
            const ti = parseInt(targetIdx);
            const ii = parseInt(itemIdx);
            if (ans[ti] !== undefined && ans[ti] === ii) {
              correct++;
              domainStats[domain].correct++;
            }
          });

          // Config sim
        } else if (q.interaction_type === "config-sim" && q.config_fields) {
          const ans = state.answers[idx] || {};
          q.config_fields.forEach((field, fi) => {
            total++;
            domainStats[domain].total++;
            const given = (ans[fi] || "").trim().toLowerCase();
            const expected = (field.correct_value || "").trim().toLowerCase();
            if (given && given === expected) {
              correct++;
              domainStats[domain].correct++;
            }
          });
        }
      }
    });

    const pct = total > 0 ? correct / total : 0;
    const scaledScore = Math.round(100 + pct * 800);

    return {
      score: scaledScore,
      passed: scaledScore >= 675,
      correct,
      total,
      domainStats,
      timeUsed: 90 * 60 - state.timeLeft,
      answers: { ...state.answers },
      qChanges: { ...state.qChanges },
      readTimes: { ...state.readTimes },
    };
  }

  /* ── SUBMIT ── */

  function submitExam() {
    if (state.submitted) return null;
    state.submitted = true;
    commitReadingTime(state.currentQ);
    stopTimer();
    if (state.autoSaveInt) clearInterval(state.autoSaveInt);

    const result = scoreExam();
    Storage.clearProgress(state.examId);
    const saved = Storage.saveResult(state.examId, result);
    return saved;
  }

  /* ── RETAKE ── */

  function retake(questionBank) {
    freshStart();
    loadQuestions(questionBank);
  }

  /* ── STATS HELPERS ── */

  function getAnsweredCount() {
    return Object.keys(state.answers).length;
  }

  function getTotalQuestions() {
    return state.questions.length;
  }

  function isAnswered(qIndex) {
    return state.answers[qIndex] !== undefined;
  }

  function isFlagged(qIndex) {
    return state.flags.has(qIndex);
  }

  function isCurrent(qIndex) {
    return state.currentQ === qIndex;
  }

  function getQuestion(qIndex) {
    return state.questions[qIndex] || null;
  }

  function getCurrentQuestion() {
    return state.questions[state.currentQ] || null;
  }

  function getAnswer(qIndex) {
    return state.answers[qIndex];
  }

  /* ── UTILITY ── */

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function highlightKeywords(text, keywords) {
    if (!state.highlightOn || !keywords || !keywords.length) return text;
    let t = text;
    keywords.forEach((kw) => {
      if (!kw) return;
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${escaped})`, "gi");
      t = t.replace(re, '<span class="kw">$1</span>');
    });
    return t;
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  /* ── PUBLIC API ── */
  return {
    state,

    init,
    loadQuestions,
    loadProgress,
    freshStart,

    startTimer,
    stopTimer,
    startAutoSave,

    startReadingTimer,
    commitReadingTime,

    goToQuestion,
    navigate,

    recordAnswer,
    clearAnswer,
    toggleFlag,

    getShuffledOptions,

    toggleSimplify,
    toggleFocus,
    toggleHighlight,

    scoreExam,
    submitExam,
    retake,

    getAnsweredCount,
    getTotalQuestions,
    isAnswered,
    isFlagged,
    isCurrent,
    getQuestion,
    getCurrentQuestion,
    getAnswer,

    shuffle,
    highlightKeywords,
    formatTime,
  };
})();
