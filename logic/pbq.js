/* =====================================================
   CompTIA A+ 220-1201 Exam Simulator
   pbq.js — PBQ drag-drop and config-sim interactions
   Save to: comptia-simulator/logic/pbq.js
   ===================================================== */

const PBQ = (() => {
  /* =====================================================
     MAIN RENDER DISPATCHER
     ===================================================== */
  function render(q, idx) {
    const area = document.getElementById("pbq-area");
    if (!area) return;
    area.innerHTML = "";

    if (q.interaction_type === "drag-drop") {
      renderDragDrop(q, idx, area);
    } else if (q.interaction_type === "config-sim") {
      renderConfigSim(q, idx, area);
    } else {
      // Fallback to drag-drop
      renderDragDrop(q, idx, area);
    }
  }

  /* =====================================================
     DRAG-DROP MATCHING
     ===================================================== */
  function renderDragDrop(q, idx, container) {
    const ans = Engine.getAnswer(idx) || {};

    // Instruction banner
    const instr = document.createElement("div");
    instr.className = "pbq-instruction";
    instr.innerHTML =
      "<strong>Performance-Based Question — Drag &amp; Drop:</strong> " +
      "Drag each item from the pool below and drop it onto its correct matching target. " +
      "All items must be placed. You can drag items back to the pool to change your answer.";
    container.appendChild(instr);

    // Build pool — items not yet placed
    const usedItemIndices = new Set(Object.values(ans).map((v) => parseInt(v)));

    const poolSection = document.createElement("div");
    poolSection.innerHTML =
      '<div class="pbq-section-label">Items — drag to match:</div>';
    const pool = document.createElement("div");
    pool.className = "drag-pool";
    pool.id = `pool-${idx}`;

    (q.items || []).forEach((itemText, itemIdx) => {
      if (!usedItemIndices.has(itemIdx)) {
        pool.appendChild(makeDragItem(itemText, itemIdx, idx, ""));
      }
    });

    poolSection.appendChild(pool);
    container.appendChild(poolSection);

    // Pool drop target setup
    setupPoolDrop(pool, idx);

    // Build drop zones
    const zonesSection = document.createElement("div");
    zonesSection.innerHTML =
      '<div class="pbq-section-label" style="margin-top:12px">Targets — drop items here:</div>';
    const zonesWrap = document.createElement("div");
    zonesWrap.className = "drop-zones-wrap";

    (q.targets || []).forEach((targetText, targetIdx) => {
      const row = document.createElement("div");
      row.className = "drop-zone-row";

      const lbl = document.createElement("div");
      lbl.className = "dz-label";
      lbl.textContent =
        targetText.length > 55 ? targetText.slice(0, 52) + "..." : targetText;
      lbl.title = targetText;

      const zone = document.createElement("div");
      zone.className = "dz-target";
      zone.dataset.zoneIdx = targetIdx;
      zone.dataset.qIdx = idx;

      // If item already placed in this zone, render it
      if (ans[targetIdx] !== undefined) {
        const placedItemIdx = parseInt(ans[targetIdx]);
        const placedItemText = (q.items || [])[placedItemIdx] || "";
        zone.appendChild(
          makeDragItem(placedItemText, placedItemIdx, idx, String(targetIdx)),
        );
      }

      setupZoneDrop(zone, idx);

      row.appendChild(lbl);
      row.appendChild(zone);
      zonesWrap.appendChild(row);
    });

    zonesSection.appendChild(zonesWrap);
    container.appendChild(zonesSection);

    // Progress indicator
    const placed = Object.keys(ans).length;
    const total = (q.targets || []).length;
    const progress = document.createElement("div");
    progress.style.cssText =
      "font-size:10px;color:var(--tx2);margin-top:10px;text-align:right;";
    progress.id = `pbq-progress-${idx}`;
    progress.textContent = `${placed} / ${total} placed`;
    container.appendChild(progress);
  }

  /* ── DRAG ITEM FACTORY ── */
  function makeDragItem(text, itemIdx, qIdx, fromZone) {
    const el = document.createElement("div");
    el.className = "drag-item" + (fromZone !== "" ? " in-zone" : "");
    el.draggable = true;
    el.dataset.itemIdx = itemIdx;
    el.dataset.qIdx = qIdx;
    el.dataset.fromZone = fromZone;

    // Truncate display but keep full text in title
    el.textContent = text.length > 52 ? text.slice(0, 49) + "..." : text;
    el.title = text;

    el.addEventListener("dragstart", onDragStart);
    el.addEventListener("dragend", onDragEnd);

    // Touch support
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);

    return el;
  }

  /* ── POOL DROP SETUP ── */
  function setupPoolDrop(pool, qIdx) {
    pool.addEventListener("dragover", (e) => {
      e.preventDefault();
      pool.classList.add("over");
    });
    pool.addEventListener("dragleave", () => pool.classList.remove("over"));
    pool.addEventListener("drop", (e) => {
      e.preventDefault();
      pool.classList.remove("over");

      const itemIdx = parseInt(e.dataTransfer.getData("itemIdx"));
      const fromZone = e.dataTransfer.getData("fromZone");
      const qIdx2 = parseInt(e.dataTransfer.getData("qIdx"));

      if (isNaN(qIdx2) || qIdx2 !== qIdx) return;

      // Remove from zone if it came from one
      if (fromZone !== "") {
        const ans = Engine.getAnswer(qIdx) || {};
        delete ans[parseInt(fromZone)];
        Engine.recordAnswer(qIdx, { ...ans });
      }

      // Re-render
      UI.renderQuestion(qIdx);
      UI.updateGrid();
    });
  }

  /* ── ZONE DROP SETUP ── */
  function setupZoneDrop(zone, qIdx) {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("over");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("over"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("over");

      const itemIdx = parseInt(e.dataTransfer.getData("itemIdx"));
      const fromZone = e.dataTransfer.getData("fromZone");
      const qIdx2 = parseInt(e.dataTransfer.getData("qIdx"));
      const targetIdx = parseInt(zone.dataset.zoneIdx);

      if (isNaN(qIdx2) || qIdx2 !== qIdx) return;

      const ans = { ...(Engine.getAnswer(qIdx) || {}) };

      // Remove item from its previous zone
      if (fromZone !== "") {
        delete ans[parseInt(fromZone)];
      }

      // If target zone already has an item, send it back to pool
      // (no action needed — it just won't appear in any zone)
      if (ans[targetIdx] !== undefined) {
        delete ans[targetIdx];
      }

      // Place item in new zone
      ans[targetIdx] = itemIdx;
      Engine.recordAnswer(qIdx, ans);

      UI.renderQuestion(qIdx);
      UI.updateGrid();
    });
  }

  /* ── DRAG EVENTS ── */
  function onDragStart(e) {
    const el = e.currentTarget;
    e.dataTransfer.setData("itemIdx", el.dataset.itemIdx);
    e.dataTransfer.setData("qIdx", el.dataset.qIdx);
    e.dataTransfer.setData("fromZone", el.dataset.fromZone);
    e.dataTransfer.effectAllowed = "move";
    setTimeout(() => el.classList.add("dragging"), 0);
  }

  function onDragEnd(e) {
    e.currentTarget.classList.remove("dragging");
    document
      .querySelectorAll(".dz-target.over, .drag-pool.over")
      .forEach((el) => {
        el.classList.remove("over");
      });
  }

  /* ── TOUCH DRAG (mobile support) ── */
  let _touchItem = null;
  let _touchClone = null;
  let _touchOrigin = null;

  function onTouchStart(e) {
    _touchItem = e.currentTarget;
    _touchOrigin = {
      itemIdx: _touchItem.dataset.itemIdx,
      qIdx: _touchItem.dataset.qIdx,
      fromZone: _touchItem.dataset.fromZone,
    };

    // Create a floating clone for visual feedback
    _touchClone = _touchItem.cloneNode(true);
    _touchClone.style.cssText = `
      position:fixed;opacity:0.85;pointer-events:none;z-index:9999;
      background:var(--sf2);border:1px solid var(--ac);border-radius:5px;
      padding:5px 12px;font-size:11px;color:var(--tx);white-space:nowrap;
    `;
    document.body.appendChild(_touchClone);
  }

  function onTouchMove(e) {
    e.preventDefault();
    if (!_touchClone) return;
    const touch = e.touches[0];
    _touchClone.style.left = touch.clientX - 40 + "px";
    _touchClone.style.top = touch.clientY - 20 + "px";

    // Highlight drop target under finger
    document
      .querySelectorAll(".dz-target.over, .drag-pool.over")
      .forEach((el) => el.classList.remove("over"));
    const under = document.elementFromPoint(touch.clientX, touch.clientY);
    if (under) {
      const zone = under.closest(".dz-target, .drag-pool");
      if (zone) zone.classList.add("over");
    }
  }

  function onTouchEnd(e) {
    if (_touchClone) {
      _touchClone.remove();
      _touchClone = null;
    }
    if (!_touchItem || !_touchOrigin) return;

    const touch = e.changedTouches[0];
    const under = document.elementFromPoint(touch.clientX, touch.clientY);
    const qIdx = parseInt(_touchOrigin.qIdx);

    if (under) {
      const zoneEl = under.closest(".dz-target");
      const poolEl = under.closest(".drag-pool");

      if (zoneEl) {
        const targetIdx = parseInt(zoneEl.dataset.zoneIdx);
        const itemIdx = parseInt(_touchOrigin.itemIdx);
        const fromZone = _touchOrigin.fromZone;
        const ans = { ...(Engine.getAnswer(qIdx) || {}) };
        if (fromZone !== "") delete ans[parseInt(fromZone)];
        if (ans[targetIdx] !== undefined) delete ans[targetIdx];
        ans[targetIdx] = itemIdx;
        Engine.recordAnswer(qIdx, ans);
        UI.renderQuestion(qIdx);
        UI.updateGrid();
      } else if (poolEl && _touchOrigin.fromZone !== "") {
        const ans = { ...(Engine.getAnswer(qIdx) || {}) };
        delete ans[parseInt(_touchOrigin.fromZone)];
        Engine.recordAnswer(qIdx, ans);
        UI.renderQuestion(qIdx);
        UI.updateGrid();
      }
    }

    document
      .querySelectorAll(".dz-target.over, .drag-pool.over")
      .forEach((el) => el.classList.remove("over"));
    _touchItem = null;
    _touchOrigin = null;
  }

  /* =====================================================
     CONFIG SIM
     ===================================================== */
  function renderConfigSim(q, idx, container) {
    const ans = Engine.getAnswer(idx) || {};

    const instr = document.createElement("div");
    instr.className = "pbq-instruction";
    instr.innerHTML =
      "<strong>Performance-Based Question — Configuration Simulation:</strong> " +
      "Select or type the correct value for each configuration field based on the scenario described above.";
    container.appendChild(instr);

    const wrap = document.createElement("div");
    wrap.className = "config-sim-wrap";

    (q.config_fields || []).forEach((field, fi) => {
      const row = document.createElement("div");
      row.className = "config-row";

      const lbl = document.createElement("div");
      lbl.className = "config-label";
      lbl.textContent = field.label || `Setting ${fi + 1}`;

      let input;

      if (field.type === "select" && field.options && field.options.length) {
        input = document.createElement("select");
        input.className = "config-select";

        const defOpt = document.createElement("option");
        defOpt.value = "";
        defOpt.textContent = "— Select a value —";
        input.appendChild(defOpt);

        field.options.forEach((opt) => {
          const o = document.createElement("option");
          o.value = opt;
          o.textContent = opt;
          if (ans[fi] === opt) o.selected = true;
          input.appendChild(o);
        });

        input.addEventListener("change", () => {
          const current = { ...(Engine.getAnswer(idx) || {}) };
          current[fi] = input.value;
          Engine.recordAnswer(idx, current);
          UI.updateGrid();
        });
      } else {
        input = document.createElement("input");
        input.type = "text";
        input.className = "config-input";
        input.placeholder = field.placeholder || "Enter value...";
        input.value = ans[fi] || "";

        input.addEventListener("input", () => {
          const current = { ...(Engine.getAnswer(idx) || {}) };
          current[fi] = input.value.trim();
          Engine.recordAnswer(idx, current);
          UI.updateGrid();
        });
      }

      row.appendChild(lbl);
      row.appendChild(input);
      wrap.appendChild(row);
    });

    container.appendChild(wrap);

    // Progress indicator
    const filled = Object.keys(ans).filter((k) => ans[k] !== "").length;
    const total = (q.config_fields || []).length;
    const prog = document.createElement("div");
    prog.style.cssText =
      "font-size:10px;color:var(--tx2);margin-top:10px;text-align:right;";
    prog.textContent = `${filled} / ${total} fields completed`;
    container.appendChild(prog);
  }

  /* ── PUBLIC API ── */
  return { render, renderDragDrop, renderConfigSim };
})();
