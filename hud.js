(function () {
  try {
    if (window.__RA2_HUD_V3_LOADED__) return;
    window.__RA2_HUD_V3_LOADED__ = true;

    const STORAGE_KEY = "ra2_hud_v3_config";
    const CUSTOM_CODE_KEY = "ra2_hud_custom_code";
    const clone = (obj) => JSON.parse(JSON.stringify(obj));

    function mountCodeUpdater(showFloatingBtn) {
      const css = document.createElement("style");
      css.textContent = `
        #ra2-code-fab { position:fixed; top:10px; left:calc(50% + 46px); transform:translateX(-50%); pointer-events:auto; width:34px; height:34px; border-radius:50%; background:rgba(255,165,0,0.9); color:#000; border:1.5px solid #fff; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:bold; z-index:1000005; }
        #ra2-code-modal { position:fixed; inset:0; background:rgba(0,0,0,0.78); z-index:1000006; display:none; align-items:center; justify-content:center; pointer-events:auto; font-family:-apple-system,sans-serif; }
        #ra2-code-box { width:min(94vw,480px); background:#141722; color:#fff; border:1px solid rgba(255,255,255,0.22); border-radius:14px; padding:14px; }
        .ra2-code-toolbar { display:flex; gap:6px; margin-bottom:8px; }
        .ra2-code-toolbar button { flex:1; padding:7px 6px; border:none; border-radius:7px; font-weight:700; font-size:12px; color:#fff; background:#2d3548; }
        .ra2-code-toolbar button:disabled { opacity:0.4; }
        .ra2-code-toolbar button#ra2-code-clearall { background:#e17055; }
        #ra2-code-input { width:100%; height:170px; box-sizing:border-box; background:#0b0d14; color:#00ffcc; border:1px solid #333c52; border-radius:8px; padding:8px; font-family:monospace; font-size:12px; }
        .ra2-code-actions { display:flex; gap:8px; margin-top:10px; }
        .ra2-code-actions button { flex:1; padding:9px; border:none; border-radius:8px; font-weight:700; color:#fff; }
      `;
      document.head.appendChild(css);

      const modal = document.createElement("div");
      modal.id = "ra2-code-modal";
      modal.innerHTML = `
        <div id="ra2-code-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong>⚡ Instant HUD Code Update</strong>
            <button id="ra2-code-close" style="background:#2d3548;color:#fff;border:none;border-radius:6px;padding:4px 10px;">✕</button>
          </div>
          <div class="ra2-code-toolbar">
            <button id="ra2-code-undo">↩️ Undo</button>
            <button id="ra2-code-redo">↪️ Redo</button>
            <button id="ra2-code-clearall">🗑️ Clear All</button>
          </div>
          <textarea id="ra2-code-input" placeholder="Paste JavaScript HUD code here..."></textarea>
          <div class="ra2-code-actions">
            <button id="ra2-code-save" style="background:#00b894;">Save & Reload</button>
            <button id="ra2-code-clear" style="background:#d63031;">Reset Default</button>
          </div>
        </div>`;
      document.body.appendChild(modal);

      const input = modal.querySelector("#ra2-code-input");
      const btnUndo = modal.querySelector("#ra2-code-undo");
      const btnRedo = modal.querySelector("#ra2-code-redo");
      const btnClearAll = modal.querySelector("#ra2-code-clearall");

      let history = [];
      let histIdx = -1;

      function updateToolbar() {
        btnUndo.disabled = histIdx <= 0;
        btnRedo.disabled = histIdx >= history.length - 1;
      }

      function pushHistory(val) {
        if (history[histIdx] === val) return;
        history = history.slice(0, histIdx + 1);
        history.push(val);
        if (history.length > 30) history.shift();
        histIdx = history.length - 1;
        updateToolbar();
      }

      input.addEventListener("input", () => pushHistory(input.value));

      btnUndo.onclick = () => {
        if (histIdx > 0) {
          histIdx--;
          input.value = history[histIdx];
          updateToolbar();
        }
      };

      btnRedo.onclick = () => {
        if (histIdx < history.length - 1) {
          histIdx++;
          input.value = history[histIdx];
          updateToolbar();
        }
      };

      btnClearAll.onclick = () => {
        if (input.value !== "") {
          input.value = "";
          pushHistory("");
        }
        input.focus();
      };

      window.__RA2_OPEN_CODE_UPDATER__ = () => {
        const current = localStorage.getItem(CUSTOM_CODE_KEY) || "";
        input.value = current;
        history = [current];
        histIdx = 0;
        updateToolbar();
        modal.style.display = "flex";
      };

      modal.querySelector("#ra2-code-close").onclick = () => (modal.style.display = "none");
      modal.querySelector("#ra2-code-save").onclick = () => {
        const code = input.value.trim();
        if (!code) localStorage.removeItem(CUSTOM_CODE_KEY);
        else localStorage.setItem(CUSTOM_CODE_KEY, code);
        location.reload();
      };
      modal.querySelector("#ra2-code-clear").onclick = () => {
        localStorage.removeItem(CUSTOM_CODE_KEY);
        location.reload();
      };

      if (showFloatingBtn) {
        const fab = document.createElement("div");
        fab.id = "ra2-code-fab";
        fab.textContent = "⚡";
        fab.onclick = () => window.__RA2_OPEN_CODE_UPDATER__();
        document.body.appendChild(fab);
      }
    }

    const savedCustomCode = localStorage.getItem(CUSTOM_CODE_KEY);
    if (savedCustomCode && savedCustomCode.trim().length > 0) {
      mountCodeUpdater(true);
      try {
        (new Function(savedCustomCode))();
        return;
      } catch (err) {
        alert("Custom HUD Error: " + err.message);
      }
    } else {
      mountCodeUpdater(false);
    }

    const DEFAULT_BUTTONS = {
      movePad: { label: "🕹️", type: "pad", x: 10, y: 58, size: 120, opacity: 0.75, visible: true },
      attack:  { label: "⚔️", key: "KeyA", code: 65, x: 80, y: 55, size: 54, opacity: 0.85, visible: true },
      deploy:  { label: "🛡️", key: "KeyD", code: 68, x: 90, y: 55, size: 54, opacity: 0.85, visible: true },
      guard:   { label: "👁️", key: "KeyG", code: 71, x: 80, y: 70, size: 50, opacity: 0.85, visible: true },
      stop:    { label: "✋", key: "KeyS", code: 83, x: 90, y: 70, size: 50, opacity: 0.85, visible: true },
      scatter: { label: "💨", key: "KeyX", code: 88, x: 70, y: 70, size: 50, opacity: 0.8, visible: true },
      cancel:  { label: "❌", key: "Escape", code: 27, rightClick: true, x: 90, y: 84, size: 52, opacity: 0.85, visible: true },
      sell:    { label: "💰", key: "KeyK", code: 75, x: 70, y: 84, size: 46, opacity: 0.8, visible: true },
      repair:  { label: "🔧", key: "KeyL", code: 76, x: 80, y: 84, size: 46, opacity: 0.8, visible: true },
      grp1:    { label: "1", group: 1, x: 26, y: 86, size: 40, opacity: 0.8, visible: true },
      grp2:    { label: "2", group: 2, x: 33, y: 86, size: 40, opacity: 0.8, visible: true },
      grp3:    { label: "3", group: 3, x: 40, y: 86, size: 40, opacity: 0.8, visible: true },
      grp4:    { label: "4", group: 4, x: 47, y: 86, size: 40, opacity: 0.8, visible: true },
      grp5:    { label: "5", group: 5, x: 54, y: 86, size: 40, opacity: 0.8, visible: true }
    };

    let config = (function () {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (saved && saved.buttons) {
          return { padMode: saved.padMode || "joystick", buttons: Object.assign(clone(DEFAULT_BUTTONS), saved.buttons) };
        }
      } catch (e) {}
      return { padMode: "joystick", buttons: clone(DEFAULT_BUTTONS) };
    })();

    let editMode = false;
    const saveConfig = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(config));

    function sendKey(type, key, keyCode, ctrlKey) {
      const target = document.querySelector("canvas") || document.body;
      const ev = new KeyboardEvent(type, {
        key: key.replace("Key", "").toLowerCase(), code: key, keyCode: keyCode, which: keyCode,
        ctrlKey: !!ctrlKey, bubbles: true, cancelable: true
      });
      target.dispatchEvent(ev);
      window.dispatchEvent(ev);
    }

    function tapKey(key, keyCode, ctrlKey) {
      sendKey("keydown", key, keyCode, ctrlKey);
      setTimeout(() => sendKey("keyup", key, keyCode, ctrlKey), 60);
    }

    function sendRightClick() {
      const canvas = document.querySelector("canvas");
      if (!canvas) return;
      const r = canvas.getBoundingClientRect();
      ["mousedown", "mouseup", "contextmenu"].forEach((t) => {
        canvas.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, button: 2, buttons: 2, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }));
      });
    }

    const style = document.createElement("style");
    style.textContent = `
      #ra2-hud-root { position:fixed; inset:0; pointer-events:none; z-index:999999; user-select:none; -webkit-user-select:none; touch-action:none; font-family:-apple-system,sans-serif; }
      .ra2-btn { position:fixed; pointer-events:auto; display:flex; align-items:center; justify-content:center; border-radius:50%; background:rgba(20,24,34,0.8); color:#fff; border:2px solid rgba(255,255,255,0.35); font-weight:700; }
      .ra2-btn:active { transform:scale(0.9); border-color:#ffcc00; }
      .ra2-btn.editing, .ra2-pad.editing { border:2px dashed #00ffcc !important; }
      .ra2-pad { position:fixed; pointer-events:auto; border-radius:50%; background:rgba(15,20,30,0.45); border:2px solid rgba(255,255,255,0.3); display:flex; align-items:center; justify-content:center; }
      .ra2-knob { width:44%; height:44%; border-radius:50%; background:rgba(255,255,255,0.65); pointer-events:none; }
      .ra2-dpad-grid { display:grid; grid-template-columns:repeat(3,1fr); grid-template-rows:repeat(3,1fr); width:100%; height:100%; gap:2px; padding:6px; box-sizing:border-box; }
      .ra2-dpad-cell { display:flex; align-items:center; justify-content:center; background:rgba(255,255,255,0.2); border-radius:8px; color:#fff; }
      #ra2-gear { position:fixed; top:10px; left:50%; transform:translateX(-50%); pointer-events:auto; width:38px; height:38px; border-radius:50%; background:rgba(0,0,0,0.7); color:#fff; border:1.5px solid rgba(255,255,255,0.45); display:flex; align-items:center; justify-content:center; font-size:18px; z-index:1000001; }
      #ra2-panel { position:fixed; top:56px; left:50%; transform:translateX(-50%); width:min(92vw,420px); max-height:75vh; overflow-y:auto; background:rgba(18,20,28,0.95); color:#fff; border-radius:14px; border:1px solid rgba(255,255,255,0.2); padding:14px; pointer-events:auto; display:none; z-index:1000002; }
      .ra2-row { display:flex; align-items:center; justify-content:space-between; gap:8px; margin:8px 0; font-size:13px; }
      .ra2-pill { padding:6px 10px; border-radius:8px; border:none; background:#2d3548; color:#fff; font-weight:600; }
      .ra2-pill.active { background:#00b894; }
      .ra2-pill.warn { background:#e17055; }
      .ra2-pill.danger { background:#d63031; }
      .ra2-item-card { background:rgba(255,255,255,0.06); padding:8px; border-radius:8px; margin-bottom:8px; }
    `;
    document.head.appendChild(style);

    const root = document.createElement("div");
    root.id = "ra2-hud-root";
    document.body.appendChild(root);

    const gear = document.createElement("div");
    gear.id = "ra2-gear";
    gear.textContent = "⚙️";
    root.appendChild(gear);

    const panel = document.createElement("div");
    panel.id = "ra2-panel";
    root.appendChild(panel);

    const hudLayer = document.createElement("div");
    root.appendChild(hudLayer);

    gear.onclick = () => {
      const open = panel.style.display === "block";
      panel.style.display = open ? "none" : "block";
      if (!open) renderPanel();
    };

    const activeDirs = { up: false, down: false, left: false, right: false };
    function setDir(dir, state) {
      if (activeDirs[dir] === state) return;
      activeDirs[dir] = state;
      const map = { up: ["ArrowUp", 38], down: ["ArrowDown", 40], left: ["ArrowLeft", 37], right: ["ArrowRight", 39] };
      sendKey(state ? "keydown" : "keyup", map[dir][0], map[dir][1]);
    }

    function renderHUD() {
      hudLayer.innerHTML = "";
      Object.entries(config.buttons).forEach(([id, b]) => {
        if (!b.visible) return;
        const el = document.createElement("div");
        el.style.left = b.x + "%";
        el.style.top = b.y + "%";
        el.style.width = b.size + "px";
        el.style.height = b.size + "px";
        el.style.opacity = b.opacity;

        if (b.type === "pad") {
          el.className = "ra2-pad" + (editMode ? " editing" : "");
          if (config.padMode === "joystick") {
            const knob = document.createElement("div");
            knob.className = "ra2-knob";
            el.appendChild(knob);
            let center = null;
            el.addEventListener("touchstart", (e) => {
              if (editMode) return;
              e.preventDefault();
              const r = el.getBoundingClientRect();
              center = { x: r.left + r.width / 2, y: r.top + r.height / 2, max: r.width * 0.35 };
            }, { passive: false });
            el.addEventListener("touchmove", (e) => {
              if (editMode || !center) return;
              e.preventDefault();
              const t = e.touches[0];
              let dx = t.clientX - center.x, dy = t.clientY - center.y;
              const dist = Math.hypot(dx, dy);
              if (dist > center.max) { dx = (dx / dist) * center.max; dy = (dy / dist) * center.max; }
              knob.style.transform = `translate(${dx}px,${dy}px)`;
              setDir("left", dx < -12); setDir("right", dx > 12); setDir("up", dy < -12); setDir("down", dy > 12);
            }, { passive: false });
            el.addEventListener("touchend", () => {
              if (editMode) return;
              center = null; knob.style.transform = "translate(0,0)";
              ["up", "down", "left", "right"].forEach((d) => setDir(d, false));
            });
          } else {
            const grid = document.createElement("div");
            grid.className = "ra2-dpad-grid";
            const arrows = { up: "▲", down: "▼", left: "◀", right: "▶" };
            ["", "up", "", "left", "", "right", "", "down", ""].forEach((dir) => {
              const c = document.createElement("div");
              if (dir) {
                c.className = "ra2-dpad-cell";
                c.textContent = arrows[dir];
                c.addEventListener("touchstart", (e) => { if (!editMode) { e.preventDefault(); setDir(dir, true); } }, { passive: false });
                c.addEventListener("touchend", (e) => { if (!editMode) { e.preventDefault(); setDir(dir, false); } }, { passive: false });
              }
              grid.appendChild(c);
            });
            el.appendChild(grid);
          }
        } else {
          el.className = "ra2-btn" + (editMode ? " editing" : "");
          el.textContent = b.label;
          el.style.fontSize = Math.max(12, Math.round(b.size * 0.38)) + "px";
          let holdTimer = null, held = false;
          el.addEventListener("touchstart", (e) => {
            if (editMode) return;
            e.preventDefault(); held = false;
            if (b.group) {
              holdTimer = setTimeout(() => { held = true; tapKey("Digit" + b.group, 48 + b.group, true); }, 450);
            }
          }, { passive: false });
          el.addEventListener("touchend", (e) => {
            if (editMode) return;
            e.preventDefault();
            if (holdTimer) clearTimeout(holdTimer);
            if (b.group) { if (!held) tapKey("Digit" + b.group, 48 + b.group, false); }
            else if (b.rightClick) { sendRightClick(); tapKey(b.key, b.code); }
            else if (b.key) { tapKey(b.key, b.code); }
          }, { passive: false });
        }

        if (editMode) {
          let sx, sy, ox, oy;
          el.addEventListener("touchstart", (e) => { e.preventDefault(); const t = e.touches[0]; sx = t.clientX; sy = t.clientY; ox = b.x; oy = b.y; }, { passive: false });
          el.addEventListener("touchmove", (e) => {
            e.preventDefault(); const t = e.touches[0];
            b.x = Math.min(96, Math.max(0, ox + ((t.clientX - sx) / window.innerWidth) * 100));
            b.y = Math.min(95, Math.max(0, oy + ((t.clientY - sy) / window.innerHeight) * 100));
            el.style.left = b.x + "%"; el.style.top = b.y + "%";
          }, { passive: false });
          el.addEventListener("touchend", saveConfig);
        }
        hudLayer.appendChild(el);
      });
    }

    function renderPanel() {
      panel.innerHTML = `
        <div class="ra2-row"><strong>HUD v3.0 Settings</strong><button class="ra2-pill" id="ra2-close">✕</button></div>
        <div class="ra2-row"><span>Instant Update:</span><button class="ra2-pill warn" id="open-code-updater">⚡ Paste Custom Code</button></div>
        <div class="ra2-row"><span>Move Pad:</span><div>
          <button class="ra2-pill ${config.padMode === "joystick" ? "active" : ""}" id="mode-joy">Joystick</button>
          <button class="ra2-pill ${config.padMode === "dpad" ? "active" : ""}" id="mode-dpad">D-Pad</button>
        </div></div>
        <div class="ra2-row"><span>Layout:</span><div>
          <button class="ra2-pill ${editMode ? "active" : ""}" id="toggle-edit">${editMode ? "Done" : "Move Buttons"}</button>
          <button class="ra2-pill danger" id="reset-hud">Reset</button>
        </div></div>
        <div id="ra2-btn-list"></div>`;

      panel.querySelector("#ra2-close").onclick = () => (panel.style.display = "none");
      panel.querySelector("#open-code-updater").onclick = () => { panel.style.display = "none"; window.__RA2_OPEN_CODE_UPDATER__(); };
      panel.querySelector("#mode-joy").onclick = () => { config.padMode = "joystick"; saveConfig(); renderHUD(); renderPanel(); };
      panel.querySelector("#mode-dpad").onclick = () => { config.padMode = "dpad"; saveConfig(); renderHUD(); renderPanel(); };
      panel.querySelector("#toggle-edit").onclick = () => { editMode = !editMode; renderHUD(); renderPanel(); };
      panel.querySelector("#reset-hud").onclick = () => { config = { padMode: "joystick", buttons: clone(DEFAULT_BUTTONS) }; saveConfig(); renderHUD(); renderPanel(); };

      const list = panel.querySelector("#ra2-btn-list");
      Object.entries(config.buttons).forEach(([id, b]) => {
        const card = document.createElement("div");
        card.className = "ra2-item-card";
        card.innerHTML = `
          <div class="ra2-row"><strong>${id.toUpperCase()} (${b.label})</strong><label><input type="checkbox" ${b.visible ? "checked" : ""}> Show</label></div>
          <div class="ra2-row">
            <span>Icon: <input type="text" value="${b.label}" style="width:38px;text-align:center;background:#111;color:#fff;border:1px solid #444;"></span>
            <span>Size: <input type="range" min="32" max="150" value="${b.size}" style="width:75px;"></span>
            <span>Op: <input type="range" min="20" max="100" value="${Math.round(b.opacity * 100)}" style="width:60px;"></span>
          </div>`;
        const [chk, txt, rngSize, rngOp] = card.querySelectorAll("input");
        chk.onchange = () => { b.visible = chk.checked; saveConfig(); renderHUD(); };
        txt.onchange = () => { b.label = txt.value || b.label; saveConfig(); renderHUD(); };
        rngSize.oninput = () => { b.size = Number(rngSize.value); saveConfig(); renderHUD(); };
        rngOp.oninput = () => { b.opacity = Number(rngOp.value) / 100; saveConfig(); renderHUD(); };
        list.appendChild(card);
      });
    }

    renderHUD();
  } catch (err) {
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;bottom:10px;left:10px;right:10px;z-index:9999999;background:orange;color:#000;padding:10px;border-radius:8px;font-size:13px;";
    d.textContent = "HUD Runtime Error: " + err.message;
    document.body.appendChild(d);
  }
})();
