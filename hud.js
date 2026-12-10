// ==UserScript==
// @name         Chrono Divide Freedom Custom HUD + PS4 Quick-Buy v8.0 (Instant Updater)
// @version      8.0
// @description  Freedom Custom Layout (every button independent & draggable anywhere with per-button Size/Opacity/On-Off + Snap Grid), Fixed Control Groups 1-0 Assignment (Long-Press / SET / CTRL), Crisp SVG Icons, Multi-Theme, PS4 Controller & R2 Rainbow Shop + Instant In-App Code Updater
// @match        *://game.chronodivide.com/*
// @include      *://game.chronodivide.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // =========================================================
    // INSTANT IN-APP CODE UPDATER (0-SECOND LOCAL OVERRIDE)
    // =========================================================
    const CUSTOM_CODE_KEY = 'cd_pro_hud_custom_code';

    function mountCodeUpdater(showFloatingBtn) {
        if (document.getElementById('cd-code-modal')) return;
        const modal = document.createElement('div');
        modal.id = 'cd-code-modal';
        modal.style.cssText = 'position:fixed; inset:0; background:rgba(0,0,0,0.78); z-index:2147483647; display:none; align-items:center; justify-content:center; pointer-events:auto; font-family:-apple-system, BlinkMacSystemFont, sans-serif;';
        modal.innerHTML = `
            <div style="width:min(92vw, 460px); background:#141722; color:#fff; border:2px solid #ffd700; border-radius:14px; padding:14px; box-shadow:0 12px 32px rgba(0,0,0,0.9); box-sizing:border-box;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <strong style="font-size:14px; color:#ffd700;">⚡ Instant HUD Code Update (0s)</strong>
                    <button id="cd-code-close" type="button" style="background:#2d3548; color:#fff; border:none; border-radius:6px; padding:4px 10px; font-weight:bold;">✕</button>
                </div>
                <textarea id="cd-code-input" placeholder="Paste កូដ HUD JavaScript ថ្មីនៅទីនេះ..." style="width:100%; height:200px; box-sizing:border-box; background:#0b0d14; color:#69f0ae; border:1px solid #444; border-radius:8px; padding:8px; font-family:monospace; font-size:11.5px;"></textarea>
                <div style="display:flex; gap:8px; margin-top:10px;">
                    <button id="cd-code-save" type="button" style="flex:1.3; padding:9px; border:none; border-radius:8px; background:#00b894; color:#fff; font-weight:800; font-size:12.5px;">✓ Save & Reload</button>
                    <button id="cd-code-clear" type="button" style="flex:1; padding:9px; border:none; border-radius:8px; background:#d63031; color:#fff; font-weight:800; font-size:12.5px;">↺ GitHub Default</button>
                </div>
            </div>
        `;
        modal.addEventListener('pointerdown', (e) => e.stopPropagation());
        document.body.appendChild(modal);

        const input = modal.querySelector('#cd-code-input');
        window.__CD_OPEN_CODE_UPDATER__ = () => {
            input.value = localStorage.getItem(CUSTOM_CODE_KEY) || '';
            modal.style.display = 'flex';
        };
        modal.querySelector('#cd-code-close').addEventListener('click', () => { modal.style.display = 'none'; });
        modal.querySelector('#cd-code-save').addEventListener('click', () => {
            const code = input.value.trim();
            if (!code) localStorage.removeItem(CUSTOM_CODE_KEY);
            else localStorage.setItem(CUSTOM_CODE_KEY, code);
            location.reload();
        });
        modal.querySelector('#cd-code-clear').addEventListener('click', () => {
            localStorage.removeItem(CUSTOM_CODE_KEY);
            location.reload();
        });

        if (showFloatingBtn) {
            const fab = document.createElement('button');
            fab.type = 'button';
            fab.textContent = '⚡';
            fab.style.cssText = 'position:fixed; top:10px; right:12px; width:34px; height:34px; border-radius:50%; background:rgba(255,165,0,0.9); color:#000; border:2px solid #fff; font-size:16px; font-weight:bold; z-index:2147483647; pointer-events:auto; display:flex; align-items:center; justify-content:center; box-shadow:0 3px 10px rgba(0,0,0,0.75);';
            fab.addEventListener('click', (e) => { e.stopPropagation(); window.__CD_OPEN_CODE_UPDATER__(); });
            document.body.appendChild(fab);
        }
    }

    const savedCustomCode = localStorage.getItem(CUSTOM_CODE_KEY);
    if (savedCustomCode && savedCustomCode.trim().length > 0) {
        if (document.body) mountCodeUpdater(true);
        else window.addEventListener('DOMContentLoaded', () => mountCodeUpdater(true));
        try {
            (new Function(savedCustomCode))();
            return;
        } catch (err) {
            alert('Custom HUD Error (ត្រឡប់មក v8.0 ដើមវិញ):\n' + err.message);
        }
    }

    // =========================================================
    // CHRONO DIVIDE FREEDOM CUSTOM HUD + PS4 QUICK-BUY v8.0
    // =========================================================
    const STORAGE_KEY = 'cd_pro_hud_v8_settings';

    const THEMES = {
        soviet: {
            name: 'Soviet (ក្រហម-មាស)',
            swatch: '#c91414',
            btnBg: 'radial-gradient(circle at 35% 30%, #c91414 0%, #7a0000 65%, #420000 100%)',
            btnActive: 'radial-gradient(circle, #ffe566 0%, #d4a000 100%)',
            border: '#ffd700',
            text: '#ffd700',
            activeText: '#3d0000',
            modalBg: 'rgba(24, 3, 3, 0.96)',
            padBg: 'radial-gradient(circle, rgba(95,0,0,0.68) 0%, rgba(35,0,0,0.88) 100%)',
            knobBg: 'radial-gradient(circle at 35% 30%, #ff3333 0%, #990000 70%, #4d0000 100%)',
            dpadBg: 'radial-gradient(circle, #7a0000 0%, #3d0000 75%, #240000 100%)',
            accentBtnBg: '#5c0000',
            accentText: '#ffd700',
            deselBg: 'radial-gradient(circle at 35% 30%, #1d5ca8 0%, #0d2b57 100%)',
            deselActive: 'radial-gradient(circle, #66d9ff 0%, #1d7cc2 100%)',
            deselBorder: '#66d9ff',
            holdBg: 'radial-gradient(circle at 35% 30%, #d96b00 0%, #7d3600 100%)',
            holdActive: 'radial-gradient(circle, #ffeb3b 0%, #ff9800 100%)',
            holdBorder: '#ffb74d',
            setBg: 'radial-gradient(circle at 35% 30%, #1b8a4b 0%, #0d4a27 100%)',
            setActive: 'radial-gradient(circle, #69f0ae 0%, #00c853 100%)',
            setBorder: '#69f0ae'
        },
        allied: {
            name: 'Allied (ខៀវ-ប្រាក់)',
            swatch: '#1a68c4',
            btnBg: 'radial-gradient(circle at 35% 30%, #1e6fd9 0%, #0e3d82 65%, #071f47 100%)',
            btnActive: 'radial-gradient(circle, #e8f4ff 0%, #8ec5ff 100%)',
            border: '#c8e0ff',
            text: '#e8f4ff',
            activeText: '#071f47',
            modalBg: 'rgba(6, 18, 40, 0.96)',
            padBg: 'radial-gradient(circle, rgba(20,75,155,0.65) 0%, rgba(7,25,60,0.88) 100%)',
            knobBg: 'radial-gradient(circle at 35% 30%, #4fa3ff 0%, #1655a8 70%, #0a2a5c 100%)',
            dpadBg: 'radial-gradient(circle, #124891 0%, #092552 75%, #051533 100%)',
            accentBtnBg: '#0f3875',
            accentText: '#d9ecff',
            deselBg: 'radial-gradient(circle at 35% 30%, #a82424 0%, #5c0d0d 100%)',
            deselActive: 'radial-gradient(circle, #ff8080 0%, #d93636 100%)',
            deselBorder: '#ff8a8a',
            holdBg: 'radial-gradient(circle at 35% 30%, #c97a00 0%, #6e3d00 100%)',
            holdActive: 'radial-gradient(circle, #ffe566 0%, #ff9d00 100%)',
            holdBorder: '#ffd166',
            setBg: 'radial-gradient(circle at 35% 30%, #00897b 0%, #004d40 100%)',
            setActive: 'radial-gradient(circle, #64ffda 0%, #00bfa5 100%)',
            setBorder: '#64ffda'
        },
        yuri: {
            name: 'Yuri (ស្វាយ-បៃតង Neon)',
            swatch: '#7b1fa2',
            btnBg: 'radial-gradient(circle at 35% 30%, #8e24aa 0%, #4a0e63 65%, #230433 100%)',
            btnActive: 'radial-gradient(circle, #76ff03 0%, #00c853 100%)',
            border: '#69f0ae',
            text: '#b9f6ca',
            activeText: '#1a0026',
            modalBg: 'rgba(20, 3, 32, 0.96)',
            padBg: 'radial-gradient(circle, rgba(105,22,140,0.65) 0%, rgba(30,5,45,0.88) 100%)',
            knobBg: 'radial-gradient(circle at 35% 30%, #ba68c8 0%, #6a1b9a 70%, #31084a 100%)',
            dpadBg: 'radial-gradient(circle, #5e147d 0%, #2f0742 75%, #190226 100%)',
            accentBtnBg: '#460c5e',
            accentText: '#69f0ae',
            deselBg: 'radial-gradient(circle at 35% 30%, #00838f 0%, #00424a 100%)',
            deselActive: 'radial-gradient(circle, #84ffff 0%, #00bcd4 100%)',
            deselBorder: '#84ffff',
            holdBg: 'radial-gradient(circle at 35% 30%, #ad1457 0%, #5c062c 100%)',
            holdActive: 'radial-gradient(circle, #ff80ab 0%, #f50057 100%)',
            holdBorder: '#ff80ab',
            setBg: 'radial-gradient(circle at 35% 30%, #2e7d32 0%, #1b5e20 100%)',
            setActive: 'radial-gradient(circle, #b2ff59 0%, #64dd17 100%)',
            setBorder: '#b2ff59'
        },
        darkglass: {
            name: 'Dark Glass (ខ្មៅថ្លា Minimal)',
            swatch: '#3a3a40',
            btnBg: 'radial-gradient(circle at 35% 30%, rgba(72,72,82,0.82) 0%, rgba(28,28,34,0.88) 100%)',
            btnActive: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(190,200,215,0.92) 100%)',
            border: 'rgba(255,255,255,0.55)',
            text: '#f2f4f8',
            activeText: '#141418',
            modalBg: 'rgba(18, 18, 22, 0.95)',
            padBg: 'radial-gradient(circle, rgba(55,55,64,0.52) 0%, rgba(18,18,22,0.75) 100%)',
            knobBg: 'radial-gradient(circle at 35% 30%, rgba(155,160,175,0.9) 0%, rgba(65,68,78,0.95) 100%)',
            dpadBg: 'radial-gradient(circle, rgba(52,52,60,0.78) 0%, rgba(20,20,26,0.88) 100%)',
            accentBtnBg: 'rgba(52,52,60,0.9)',
            accentText: '#ffffff',
            deselBg: 'radial-gradient(circle at 35% 30%, rgba(56,120,190,0.82) 0%, rgba(22,52,88,0.88) 100%)',
            deselActive: 'radial-gradient(circle, #90caf9 0%, #42a5f5 100%)',
            deselBorder: '#90caf9',
            holdBg: 'radial-gradient(circle at 35% 30%, rgba(210,120,25,0.85) 0%, rgba(110,55,10,0.9) 100%)',
            holdActive: 'radial-gradient(circle, #ffe082 0%, #ffb300 100%)',
            holdBorder: '#ffcc80',
            setBg: 'radial-gradient(circle at 35% 30%, rgba(46,155,95,0.85) 0%, rgba(20,75,45,0.9) 100%)',
            setActive: 'radial-gradient(circle, #a5d6a7 0%, #4caf50 100%)',
            setBorder: '#a5d6a7'
        }
    };

    const ICONS = {
        DEP: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/>',
        STP: '<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="currentColor"/>',
        GRD: '<path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M12 7v10M8.5 11.5h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
        SCT: '<circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M9.5 4.5L12 2l2.5 2.5M9.5 19.5L12 22l2.5-2.5M4.5 9.5L2 12l2.5 2.5M19.5 9.5L22 12l-2.5 2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        ALL: '<rect x="3" y="8" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="12" y="4" width="9" height="9" rx="2" fill="currentColor" opacity="0.9"/><path d="M8 17v3h9v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
        CMB: '<path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 17.5L21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        HOM: '<path d="M3 10.5L12 3l9 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 9.5V20h5v-5h4v5h5V9.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>',
        EVT: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="16.5" r="1.4" fill="currentColor"/>',
        WPT: '<path d="M5 21V4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M5 4h11l-2.5 4L16 12H5" fill="currentColor" opacity="0.9"/><circle cx="18" cy="18" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 18h7" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2.5 2"/>',
        FLW: '<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/>',
        BCN: '<path d="M12 21s-6-5.7-6-10.5a6 6 0 1112 0C18 15.3 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="12" cy="10.5" r="2.3" fill="currentColor"/>',
        CHT: '<path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
        ESC: '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
        CTRL: '<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
        ALT: '<path d="M5 17h14M7 13l5-6 5 6M7 10l5-6 5 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="4" y="17" width="16" height="3.5" rx="1.5" fill="currentColor"/>',
        ATKM: '<path d="M4 18l8-8M8 10h4v4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="7" r="1.3" fill="currentColor"/>',
        SHFT: '<rect x="3" y="3" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 11v10M11 16h10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
        Q: '<path d="M3 21h18M5 21V9l5 3V9l5 3V5h4v16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="8" y="15" width="3" height="3" fill="currentColor"/><rect x="13" y="15" width="3" height="3" fill="currentColor"/>',
        W: '<path d="M6 21h12M8 21l1-9h6l1 9M7 12h10V6h-2v2h-2V6h-2v2H9V6H7v6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
        E: '<circle cx="12" cy="5.5" r="2.8" fill="currentColor"/><path d="M7 21v-5l2-5h6l2 5v5M9.5 11v10M14.5 11v10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        R: '<rect x="3" y="13" width="18" height="6" rx="3" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M7 13V9h7l2 4M14 10h7" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="16" r="1.2" fill="currentColor"/><circle cx="12" cy="16" r="1.2" fill="currentColor"/><circle cx="17" cy="16" r="1.2" fill="currentColor"/>',
        REP: '<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
        SEL: '<path d="M12 2v20M17 6.5c0-1.93-2.24-3.5-5-3.5S7 4.57 7 6.5 9.24 10 12 10s5 1.57 5 3.5S14.76 17 12 17s-5-1.57-5-3.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
        HOLDCNL: '<rect x="4" y="5" width="3.5" height="14" rx="1" fill="currentColor"/><rect x="9.5" y="5" width="3.5" height="14" rx="1" fill="currentColor"/><path d="M15.5 8.5l5 7M20.5 8.5l-5 7" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>',
        DESEL: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
        SETGRP: '<path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
        PAD: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M12 4.5v2M12 17.5v2M4.5 12h2M17.5 12h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
        MOVE: '<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    };

    function makeSvgIcon(iconId, px) {
        if (iconId && iconId.startsWith('G') && iconId.length === 2) {
            const num = iconId[1];
            return `<span style="font-weight:900;font-size:${Math.round(px * 0.95)}px;line-height:1;display:inline-flex;align-items:center;justify-content:center;width:${px}px;height:${px}px;">${num}</span>`;
        }
        const inner = ICONS[iconId] || ICONS.DEP;
        return `<svg viewBox="0 0 24 24" width="${px}" height="${px}" style="display:block;flex-shrink:0;pointer-events:none;">${inner}</svg>`;
    }

    const ITEM_DEFS = [
        { id: 'PAD',     name: 'Joystick / D-Pad',       sub: null,       baseSize: 130, rx: 0.020, ry: 0.720, type: 'pad' },
        { id: 'HOLDCNL', name: 'Hold/Cancel ទិញ',        sub: 'ផ្អាក/លុប', baseSize: 56,  rx: 0.695, ry: 0.855, type: 'hold' },
        { id: 'DESEL',   name: 'ដោះទ័ព (Deselect)',      sub: 'ដោះទ័ព',   baseSize: 56,  rx: 0.762, ry: 0.855, type: 'desel' },
        { id: 'SETGRP',  name: 'ចងក្រុមទ័ព (Set Group)', sub: 'ចងក្រុម',  baseSize: 44,  rx: 0.185, ry: 0.885, type: 'setgrp' },
        { id: 'G1', name: 'ក្រុមទ័ព 1', num: 1, baseSize: 38, rx: 0.242, ry: 0.892, type: 'group' },
        { id: 'G2', name: 'ក្រុមទ័ព 2', num: 2, baseSize: 38, rx: 0.285, ry: 0.892, type: 'group' },
        { id: 'G3', name: 'ក្រុមទ័ព 3', num: 3, baseSize: 38, rx: 0.328, ry: 0.892, type: 'group' },
        { id: 'G4', name: 'ក្រុមទ័ព 4', num: 4, baseSize: 38, rx: 0.371, ry: 0.892, type: 'group' },
        { id: 'G5', name: 'ក្រុមទ័ព 5', num: 5, baseSize: 38, rx: 0.414, ry: 0.892, type: 'group' },
        { id: 'G6', name: 'ក្រុមទ័ព 6', num: 6, baseSize: 38, rx: 0.457, ry: 0.892, type: 'group' },
        { id: 'G7', name: 'ក្រុមទ័ព 7', num: 7, baseSize: 38, rx: 0.500, ry: 0.892, type: 'group' },
        { id: 'G8', name: 'ក្រុមទ័ព 8', num: 8, baseSize: 38, rx: 0.543, ry: 0.892, type: 'group' },
        { id: 'G9', name: 'ក្រុមទ័ព 9', num: 9, baseSize: 38, rx: 0.586, ry: 0.892, type: 'group' },
        { id: 'G0', name: 'ក្រុមទ័ព 0', num: 0, baseSize: 38, rx: 0.629, ry: 0.892, type: 'group' },
        { id: 'DEP', name: 'បើកផ្ទះ/ទាហាន (D)', sub: 'បើក',    baseSize: 46, rx: 0.014, ry: 0.105, type: 'key', key: 'd', code: 'KeyD', keyCode: 68 },
        { id: 'STP', name: 'ឈប់ (S)',            sub: 'ឈប់',    baseSize: 46, rx: 0.066, ry: 0.105, type: 'key', key: 's', code: 'KeyS', keyCode: 83 },
        { id: 'GRD', name: 'យាម (G)',            sub: 'យាម',    baseSize: 46, rx: 0.118, ry: 0.105, type: 'key', key: 'g', code: 'KeyG', keyCode: 71 },
        { id: 'SCT', name: 'បំបែកជួរ (X)',      sub: 'បំបែក',  baseSize: 46, rx: 0.014, ry: 0.195, type: 'key', key: 'x', code: 'KeyX', keyCode: 88 },
        { id: 'ALL', name: 'ទ័ពដូចគ្នា (T)',     sub: 'ដូចគ្នា', baseSize: 46, rx: 0.066, ry: 0.195, type: 'key', key: 't', code: 'KeyT', keyCode: 84 },
        { id: 'CMB', name: 'ទ័ពទាំងអស់ (P)',     sub: 'ទាំងអស់', baseSize: 46, rx: 0.118, ry: 0.195, type: 'key', key: 'p', code: 'KeyP', keyCode: 80 },
        { id: 'HOM', name: 'ផ្ទះមេ (H)',         sub: 'ផ្ទះមេ',  baseSize: 46, rx: 0.014, ry: 0.285, type: 'key', key: 'h', code: 'KeyH', keyCode: 72 },
        { id: 'EVT', name: 'សញ្ញាផ្ទុះ (Space)', sub: 'សញ្ញា',  baseSize: 46, rx: 0.066, ry: 0.285, type: 'key', key: ' ', code: 'Space', keyCode: 32 },
        { id: 'WPT', name: 'ផ្លូវដើរ (Z)',       sub: 'ផ្លូវ',   baseSize: 46, rx: 0.118, ry: 0.285, type: 'key', key: 'z', code: 'KeyZ', keyCode: 90 },
        { id: 'FLW', name: 'តាមទ័ព (F)',         sub: 'តាម',    baseSize: 46, rx: 0.014, ry: 0.375, type: 'key', key: 'f', code: 'KeyF', keyCode: 70 },
        { id: 'BCN', name: 'បោះសញ្ញា (B)',       sub: 'ហៅ',     baseSize: 46, rx: 0.066, ry: 0.375, type: 'key', key: 'b', code: 'KeyB', keyCode: 66 },
        { id: 'CHT', name: 'ឆាត (Enter)',        sub: 'ឆាត',    baseSize: 46, rx: 0.118, ry: 0.375, type: 'key', key: 'Enter', code: 'Enter', keyCode: 13 },
        { id: 'ESC', name: 'ម៉ឺនុយ (Esc)',       sub: 'ម៉ឺនុយ',  baseSize: 46, rx: 0.014, ry: 0.465, type: 'key', key: 'Escape', code: 'Escape', keyCode: 27 },
        { id: 'CTRL', name: 'បាញ់បង្ខំ (CTRL)',  sub: 'បាញ់បង្ខំ', baseSize: 46, rx: 0.715, ry: 0.480, type: 'mod' },
        { id: 'ALT',  name: 'ជាន់កិន (ALT)',     sub: 'ជាន់កិន',  baseSize: 46, rx: 0.770, ry: 0.480, type: 'mod' },
        { id: 'ATKM', name: 'ដើរបាញ់ (ATK-M)',   sub: 'ដើរបាញ់',  baseSize: 46, rx: 0.715, ry: 0.570, type: 'mod' },
        { id: 'SHFT', name: 'រើសថែម (SHFT)',     sub: 'រើសថែម',  baseSize: 46, rx: 0.770, ry: 0.570, type: 'mod' },
        { id: 'Q',   name: 'Tab ផ្ទះ (Q)',       sub: 'ផ្ទះ',   baseSize: 42, rx: 0.682, ry: 0.675, type: 'key', key: 'q', code: 'KeyQ', keyCode: 81 },
        { id: 'W',   name: 'Tab ប៉ម (W)',        sub: 'ប៉ម',    baseSize: 42, rx: 0.732, ry: 0.675, type: 'key', key: 'w', code: 'KeyW', keyCode: 87 },
        { id: 'E',   name: 'Tab ទាហាន (E)',      sub: 'ទាហាន',  baseSize: 42, rx: 0.782, ry: 0.675, type: 'key', key: 'e', code: 'KeyE', keyCode: 69 },
        { id: 'R',   name: 'Tab ឡាន (R)',        sub: 'ឡាន',    baseSize: 42, rx: 0.682, ry: 0.758, type: 'key', key: 'r', code: 'KeyR', keyCode: 82 },
        { id: 'REP', name: 'ជួសជុល (K)',         sub: 'ជួសជុល', baseSize: 42, rx: 0.732, ry: 0.758, type: 'key', key: 'k', code: 'KeyK', keyCode: 75 },
        { id: 'SEL', name: 'លក់ (L)',            sub: 'លក់',    baseSize: 42, rx: 0.782, ry: 0.758, type: 'key', key: 'l', code: 'KeyL', keyCode: 76 }
    ];

    const BUILD_TABS = [
        { key: 'q', code: 'KeyQ', keyCode: 81, label: 'Q ផ្ទះ' },
        { key: 'w', code: 'KeyW', keyCode: 87, label: 'W ប៉ម' },
        { key: 'e', code: 'KeyE', keyCode: 69, label: 'E ទាហាន' },
        { key: 'r', code: 'KeyR', keyCode: 82, label: 'R ឡាន' }
    ];

    function buildDefaultItems() {
        const map = {};
        ITEM_DEFS.forEach(d => {
            map[d.id] = { enabled: true, scale: 1.0, opacity: null, rx: d.rx, ry: d.ry };
        });
        return map;
    }

    const defaultSettings = {
        theme: 'soviet',
        padMode: 'joystick',
        lastActivePadMode: 'joystick',
        scale: 1.0,
        opacity: 0.88,
        showLabels: true,
        hudVisible: true,
        snapGrid: false,
        inspectorAtTop: false,
        items: buildDefaultItems(),
        gamepad: {
            enabled: true,
            swapSticks: false,
            cursorSpeed: 14,
            deadzone: 0.18,
            autoHideTouch: false,
            hidePadWhenConnected: true,
            r2HoldMode: false
        },
        shopGrid: { topPx: 205, rightPx: 14, cellW: 60, cellH: 48, gapX: 4, gapY: 2, rows: 9 }
    };

    function loadSettings() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return JSON.parse(JSON.stringify(defaultSettings));
            const parsed = JSON.parse(raw);
            const mergedItems = buildDefaultItems();
            if (parsed.items) {
                Object.keys(mergedItems).forEach(id => {
                    if (parsed.items[id]) mergedItems[id] = { ...mergedItems[id], ...parsed.items[id] };
                });
            }
            return {
                ...defaultSettings,
                ...parsed,
                theme: THEMES[parsed.theme] ? parsed.theme : 'soviet',
                items: mergedItems,
                gamepad: { ...defaultSettings.gamepad, ...(parsed.gamepad || {}) },
                shopGrid: { ...defaultSettings.shopGrid, ...(parsed.shopGrid || {}) }
            };
        } catch (e) {
            return JSON.parse(JSON.stringify(defaultSettings));
        }
    }

    function saveSettings() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch (e) {}
    }

    let settings = loadSettings();
    let editMode = false;
    let selectedEditId = null;
    let calibrateGridMode = false;
    let holdCancelMode = false;
    let setGroupMode = false;
    let controllerPadOverride = null;

    const shopState = {
        active: false, row: 0, col: 0, tabIdx: 0,
        pulseUntil: 0, pulseColor: '#00ff88',
        lastStickMove: 0,
        lastDpadNav: { up: 0, down: 0, left: 0, right: 0 }
    };

    const modState = { ctrl: false, alt: false, shift: false, atkMove: false };
    const heldArrows = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false };
    const ARROW_CODES = { ArrowUp: 38, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39 };
    const arrowSources = {
        touch: { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false },
        gamepad: { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false }
    };

    function getTheme() { return THEMES[settings.theme] || THEMES.soviet; }
    function getItemCfg(id) { return settings.items[id] || { enabled: true, scale: 1.0, opacity: null, rx: 0.5, ry: 0.5 }; }
    function getEffOpacity(id) {
        const cfg = getItemCfg(id);
        return (cfg.opacity !== null && cfg.opacity !== undefined) ? cfg.opacity : settings.opacity;
    }

    function isPadVisibleNow() {
        if (!settings.hudVisible) return false;
        if (!getItemCfg('PAD').enabled) return false;
        if (settings.padMode === 'off') return false;
        if (gpState.connected && settings.gamepad.enabled) {
            if (controllerPadOverride !== null) return controllerPadOverride;
            if (settings.gamepad.hidePadWhenConnected) return false;
        }
        return true;
    }

    function togglePadQuick() {
        releaseAllArrows('touch');
        if (gpState.connected && settings.gamepad.enabled) {
            if (isPadVisibleNow()) {
                controllerPadOverride = false;
                showToast('🎮 បិទ Joystick/D-Pad លើអេក្រង់');
            } else {
                if (settings.padMode === 'off') settings.padMode = settings.lastActivePadMode || 'joystick';
                settings.items.PAD.enabled = true;
                settings.hudVisible = true;
                controllerPadOverride = true;
                showToast(`🕹 បើក ${settings.padMode === 'dpad' ? 'D-Pad' : 'Joystick'} លើអេក្រង់`);
            }
        } else {
            if (settings.padMode === 'off' || !settings.items.PAD.enabled) {
                settings.padMode = settings.lastActivePadMode || 'joystick';
                settings.items.PAD.enabled = true;
                showToast(`🕹 បើក ${settings.padMode === 'dpad' ? 'D-Pad' : 'Joystick'}`);
            } else {
                settings.lastActivePadMode = settings.padMode;
                settings.padMode = 'off';
                showToast('✕ បិទ Joystick/D-Pad');
            }
        }
        saveSettings();
        if (hudSyncFn) hudSyncFn();
    }

    function getGameBounds() {
        const canvas = document.querySelector('canvas');
        if (canvas) {
            const r = canvas.getBoundingClientRect();
            if (r.width > 200 && r.height > 200) return r;
        }
        return { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight, width: window.innerWidth, height: window.innerHeight };
    }

    function getShopCellRect(row, col) {
        const bounds = getGameBounds();
        const g = settings.shopGrid;
        const gridLeft = bounds.right - g.rightPx - (g.cellW * 2 + g.gapX);
        const gridTop = bounds.top + g.topPx;
        const x = gridLeft + col * (g.cellW + g.gapX);
        const y = gridTop + row * (g.cellH + g.gapY);
        return { left: Math.round(x), top: Math.round(y), width: g.cellW, height: g.cellH, cx: Math.round(x + g.cellW / 2), cy: Math.round(y + g.cellH / 2) };
    }

    function clearButtonFocus() {
        try {
            const ae = document.activeElement;
            if (ae && ae !== document.body && ae.tagName === 'BUTTON') ae.blur();
        } catch (e) {}
    }

    function sendKey(type, key, code, keyCode, extraMods) {
        clearButtonFocus();
        const useCtrl = (extraMods && extraMods.ctrl !== undefined) ? extraMods.ctrl : (modState.ctrl || modState.atkMove || key === 'Control');
        const useAlt = (extraMods && extraMods.alt !== undefined) ? extraMods.alt : (modState.alt || key === 'Alt');
        const useShift = (extraMods && extraMods.shift !== undefined) ? extraMods.shift : (modState.shift || modState.atkMove || key === 'Shift');
        const loc = (key === 'Control' || key === 'Shift' || key === 'Alt') ? 1 : 0;

        const event = new KeyboardEvent(type, {
            key, code, keyCode, which: keyCode,
            location: loc, repeat: false,
            ctrlKey: useCtrl, altKey: useAlt, shiftKey: useShift, metaKey: false,
            bubbles: true, cancelable: true, composed: true
        });
        try {
            Object.defineProperty(event, 'keyCode', { get: () => keyCode });
            Object.defineProperty(event, 'which', { get: () => keyCode });
        } catch (e) {}

        const canvas = document.querySelector('canvas');
        const target = (canvas && canvas.isConnected) ? canvas : (document.body || window);
        target.dispatchEvent(event);
    }

    function tapKey(key, code, keyCode, extraMods) {
        sendKey('keydown', key, code, keyCode, extraMods);
        setTimeout(() => sendKey('keyup', key, code, keyCode, extraMods), 55);
    }

    function assignControlGroup(num) {
        const keyStr = String(num);
        const digitCode = 'Digit' + num;
        const digitKeyCode = 48 + num;
        sendKey('keydown', 'Control', 'ControlLeft', 17, { ctrl: true, alt: false, shift: false });
        setTimeout(() => { sendKey('keydown', keyStr, digitCode, digitKeyCode, { ctrl: true, alt: false, shift: false }); }, 45);
        setTimeout(() => { sendKey('keyup', keyStr, digitCode, digitKeyCode, { ctrl: true, alt: false, shift: false }); }, 140);
        setTimeout(() => {
            if (!modState.ctrl && !modState.atkMove) {
                sendKey('keyup', 'Control', 'ControlLeft', 17, { ctrl: false, alt: false, shift: false });
            }
        }, 185);
        showToast('✓ បានចងក្រុមទ័ពលេខ ' + num, 1300);
    }

    function selectControlGroup(num) {
        const keyStr = String(num);
        const digitCode = 'Digit' + num;
        const digitKeyCode = 48 + num;
        sendKey('keydown', keyStr, digitCode, digitKeyCode, { ctrl: false, alt: false, shift: modState.shift });
        setTimeout(() => {
            sendKey('keyup', keyStr, digitCode, digitKeyCode, { ctrl: false, alt: false, shift: modState.shift });
        }, 60);
    }

    function syncArrows() {
        for (const dir of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']) {
            const desired = arrowSources.touch[dir] || arrowSources.gamepad[dir];
            if (desired !== heldArrows[dir]) {
                heldArrows[dir] = desired;
                sendKey(desired ? 'keydown' : 'keyup', dir, dir, ARROW_CODES[dir]);
            }
        }
    }

    function setArrowState(up, down, left, right, source) {
        const src = arrowSources[source || 'touch'];
        src.ArrowUp = up; src.ArrowDown = down; src.ArrowLeft = left; src.ArrowRight = right;
        syncArrows();
    }

    function releaseAllArrows(source) {
        if (source) setArrowState(false, false, false, false, source);
        else { setArrowState(false, false, false, false, 'touch'); setArrowState(false, false, false, false, 'gamepad'); }
    }

    function dispatchMouseEvent(target, type, x, y, button, buttons, extraMods) {
        if (!target) return;
        const useCtrl = (extraMods && extraMods.ctrl) || modState.ctrl || modState.atkMove;
        const useAlt = (extraMods && extraMods.alt) || modState.alt;
        const useShift = (extraMods && extraMods.shift) || modState.shift || modState.atkMove;
        const which = buttons === 0 ? 0 : (button === 2 ? 3 : 1);
        const common = {
            bubbles: true, cancelable: true, view: window,
            clientX: Math.round(x), clientY: Math.round(y),
            screenX: Math.round(x), screenY: Math.round(y),
            button, buttons, which, ctrlKey: useCtrl, altKey: useAlt, shiftKey: useShift
        };
        const ptrMap = { mousedown: 'pointerdown', mousemove: 'pointermove', mouseup: 'pointerup' };
        if (ptrMap[type]) {
            try { target.dispatchEvent(new PointerEvent(ptrMap[type], { ...common, pointerId: 1, pointerType: 'mouse', isPrimary: true })); } catch (e) {}
        }
        target.dispatchEvent(new MouseEvent(type, common));
    }

    function dispatchLeftClickAt(clientX, clientY, explicitTarget, extraMods) {
        const target = explicitTarget || document.elementFromPoint(clientX, clientY) || document.querySelector('canvas');
        if (!target) return;
        dispatchMouseEvent(target, 'mousemove', clientX, clientY, 0, 0, extraMods);
        dispatchMouseEvent(target, 'mousedown', clientX, clientY, 0, 1, extraMods);
        setTimeout(() => {
            dispatchMouseEvent(target, 'mouseup', clientX, clientY, 0, 0, extraMods);
            dispatchMouseEvent(target, 'click', clientX, clientY, 0, 0, extraMods);
        }, 40);
    }

    function dispatchRightClickAt(clientX, clientY, explicitTarget, extraMods) {
        const target = explicitTarget || document.elementFromPoint(clientX, clientY) || document.querySelector('canvas');
        if (!target) return;
        dispatchMouseEvent(target, 'mousemove', clientX, clientY, 0, 0, extraMods);
        dispatchMouseEvent(target, 'mousedown', clientX, clientY, 2, 2, extraMods);
        setTimeout(() => {
            dispatchMouseEvent(target, 'mouseup', clientX, clientY, 2, 0, extraMods);
            dispatchMouseEvent(target, 'contextmenu', clientX, clientY, 2, 0, extraMods);
        }, 40);
    }

    function dispatchWheelAt(clientX, clientY, deltaY) {
        const target = document.elementFromPoint(clientX, clientY) || document.querySelector('canvas');
        if (!target) return;
        try { target.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, view: window, clientX: Math.round(clientX), clientY: Math.round(clientY), deltaY, deltaMode: 0 })); } catch (e) {}
    }

    function triggerRightClickDeselect() {
        const bounds = getGameBounds();
        dispatchRightClickAt(bounds.left + bounds.width * 0.35, bounds.top + bounds.height * 0.45, document.querySelector('canvas'));
    }

    function applyBtnStyle(btn, active, variant) {
        const t = getTheme();
        if (variant === 'desel') {
            btn.style.background = active ? t.deselActive : t.deselBg;
            btn.style.color = active ? '#061a38' : '#ffffff';
            btn.style.borderColor = active ? '#ffffff' : t.deselBorder;
        } else if (variant === 'hold') {
            btn.style.background = active ? t.holdActive : t
