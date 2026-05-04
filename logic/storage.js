/* =====================================================
   CompTIA A+ 220-1201 Exam Simulator
   storage.js — localStorage persistence layer
   Save to: comptia-simulator/logic/storage.js
   ===================================================== */

const Storage = (() => {
  const PREFIX = "comptia_";

  /* ── CORE READ / WRITE / DELETE ── */

  function save(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error("[Storage] save failed:", key, e);
      return false;
    }
  }

  function load(key) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error("[Storage] load failed:", key, e);
      return null;
    }
  }

  function remove(key) {
    try {
      localStorage.removeItem(PREFIX + key);
      return true;
    } catch (e) {
      return false;
    }
  }

  function clear() {
    try {
      const keys = Object.keys(localStorage).filter((k) =>
        k.startsWith(PREFIX),
      );
      keys.forEach((k) => localStorage.removeItem(k));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ── EXAM RESULT ── */
  // Stored under key: "exam_{id}_result"
  // Shape:
  // {
  //   examId      : Number,
  //   status      : 'not-started' | 'in-progress' | 'completed',
  //   score       : Number  (0-900, scaled),
  //   bestScore   : Number,
  //   passed      : Boolean,
  //   attempts    : Number,
  //   lastAttempt : String  (locale date),
  //   timeUsed    : Number  (seconds),
  //   correct     : Number,
  //   total       : Number,
  //   domainStats : Object  { domainName: { correct, total } },
  //   answers     : Object  { qIndex: answerValue },
  //   qChanges    : Object  { qIndex: changeCount },
  //   readTimes   : Object  { qIndex: seconds }
  // }

  function saveResult(examId, result) {
    const key = `exam_${examId}_result`;
    const existing = loadResult(examId) || {};

    // Preserve best score across retakes
    const bestScore = Math.max(result.score || 0, existing.bestScore || 0);
    const attempts = (existing.attempts || 0) + 1;

    const merged = {
      ...result,
      examId,
      bestScore,
      attempts,
      passed: bestScore >= 675,
      status: "completed",
      lastAttempt: new Date().toLocaleDateString(),
    };

    save(key, merged);
    return merged;
  }

  function loadResult(examId) {
    return load(`exam_${examId}_result`);
  }

  function clearResult(examId) {
    remove(`exam_${examId}_result`);
    remove(`exam_${examId}_progress`);
  }

  /* ── IN-PROGRESS SAVE (auto-save every 60s) ── */
  // Shape:
  // {
  //   currentQ  : Number,
  //   timeLeft  : Number,
  //   answers   : Object,
  //   flags     : Array<Number>,
  //   qChanges  : Object,
  //   readTimes : Object
  // }

  function saveProgress(examId, progressData) {
    save(`exam_${examId}_progress`, progressData);
    // Also update the result record status to in-progress
    const existing = loadResult(examId) || {};
    if (existing.status !== "completed") {
      save(`exam_${examId}_result`, {
        ...existing,
        examId,
        status: "in-progress",
        lastAttempt: new Date().toLocaleDateString(),
      });
    }
  }

  function loadProgress(examId) {
    return load(`exam_${examId}_progress`);
  }

  function clearProgress(examId) {
    remove(`exam_${examId}_progress`);
  }

  /* ── QUESTION ORDER (locked per exam instance) ── */
  // Stores the shuffled question ID order so review
  // always shows questions in the order taken.

  function saveQuestionOrder(examId, order) {
    save(`exam_${examId}_order`, order);
  }

  function loadQuestionOrder(examId) {
    return load(`exam_${examId}_order`);
  }

  function clearQuestionOrder(examId) {
    remove(`exam_${examId}_order`);
  }

  /* ── OPTION ORDER (locked per question per exam) ── */
  // Stores the shuffled option order for each MCQ so review
  // shows options in the same order as during the exam.

  function saveOptionOrders(examId, optionOrders) {
    save(`exam_${examId}_opts`, optionOrders);
  }

  function loadOptionOrders(examId) {
    return load(`exam_${examId}_opts`) || {};
  }

  /* ── ALL EXAM SUMMARIES (for dashboard) ── */

  function loadAllResults() {
    const results = {};
    for (let id = 1; id <= 10; id++) {
      results[id] = loadResult(id);
    }
    return results;
  }

  /* ── EXPORT / IMPORT (backup utility) ── */

  function exportAll() {
    const data = {};
    const keys = Object.keys(localStorage).filter((k) => k.startsWith(PREFIX));
    keys.forEach((k) => {
      try {
        data[k.replace(PREFIX, "")] = JSON.parse(localStorage.getItem(k));
      } catch (e) {
        data[k.replace(PREFIX, "")] = localStorage.getItem(k);
      }
    });
    return data;
  }

  function exportAsJSON() {
    const data = exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `comptia_results_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importFromJSON(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      Object.entries(data).forEach(([key, value]) => {
        save(key, value);
      });
      return true;
    } catch (e) {
      console.error("[Storage] import failed:", e);
      return false;
    }
  }

  /* ── STORAGE STATS ── */

  function getStorageSize() {
    let total = 0;
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => {
        total += localStorage.getItem(k).length;
      });
    return Math.round((total / 1024) * 10) / 10; // KB
  }

  /* ── PUBLIC API ── */
  return {
    save,
    load,
    remove,
    clear,

    saveResult,
    loadResult,
    clearResult,

    saveProgress,
    loadProgress,
    clearProgress,

    saveQuestionOrder,
    loadQuestionOrder,
    clearQuestionOrder,

    saveOptionOrders,
    loadOptionOrders,

    loadAllResults,

    exportAsJSON,
    importFromJSON,
    getStorageSize,
  };
})();
