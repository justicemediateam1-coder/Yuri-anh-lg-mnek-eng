// ==UserScript==
// @name         Chrono Divide Freedom Custom HUD + PS4 Quick-Buy v8.0
// @version      8.0
// @description  Freedom Custom Layout (every button independent & draggable anywhere with per-button Size/Opacity/On-Off + Snap Grid), Fixed Control Groups 1-0 Assignment (Long-Press / SET / CTRL), Crisp SVG Icons, Multi-Theme, PS4 Controller & R2 Rainbow Shop
// @match        *://game.chronodivide.com/*
// @include      *://game.chronodivide.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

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

    // EVERY SINGLE ITEM IS 100% INDEPENDENT (NO CATEGORY CONTAINERS!)
    // rx, ry = normalized screen position (0.0 to 1.0) so buttons stay on-screen across resizes & Fullscreen
    const ITEM_DEFS = [
        { id: 'PAD',     name: 'Joystick / D-Pad',       sub: null,       baseSize: 130, rx: 0.020, ry: 0.720, type: 'pad' },
        // Action / Special Buttons
        { id: 'HOLDCNL', name: 'Hold/Cancel ទិញ',        sub: 'ផ្អាក/លុប', baseSize: 56,  rx: 0.695, ry: 0.855, type: 'hold' },
        { id: 'DESEL',   name: 'ដោះទ័ព (Deselect)',      sub: 'ដោះទ័ព',   baseSize: 56,  rx: 0.762, ry: 0.855, type: 'desel' },
        { id: 'SETGRP',  name: 'ចងក្រុមទ័ព (Set Group)', sub: 'ចងក្រុម',  baseSize: 44,  rx: 0.185, ry: 0.885, type: 'setgrp' },
        // Individual Control Group Numbers 1-9, 0 (fully independent!)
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
        // Individual Combat & Command Buttons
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
        // Individual Tactical Modifiers
        { id: 'CTRL', name: 'បាញ់បង្ខំ (CTRL)',  sub: 'បាញ់បង្ខំ', baseSize: 46, rx: 0.715, ry: 0.480, type: 'mod' },
        { id: 'ALT',  name: 'ជាន់កិន (ALT)',     sub: 'ជាន់កិន',  baseSize: 46, rx: 0.770, ry: 0.480, type: 'mod' },
        { id: 'ATKM', name: 'ដើរបាញ់ (ATK-M)',   sub: 'ដើរបាញ់',  baseSize: 46, rx: 0.715, ry: 0.570, type: 'mod' },
        { id: 'SHFT', name: 'រើសថែម (SHFT)',     sub: 'រើសថែម',  baseSize: 46, rx: 0.770, ry: 0.570, type: 'mod' },
        // Individual Build / Repair / Sell Buttons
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
            map[d.id] = {
                enabled: true,
                scale: 1.0,
                opacity: null, // null = inherit global opacity
                rx: d.rx,
                ry: d.ry
            };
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
        shopGrid: {
            topPx: 205,
            rightPx: 14,
            cellW: 60,
            cellH: 48,
            gapX: 4,
            gapY: 2,
            rows: 9
        }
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
    let setGroupMode = false; // One-tap Assign Control Group mode!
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

    // Focus helper so HUD buttons never steal keyboard focus from the game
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
            location: loc,
            repeat: false,
            ctrlKey: useCtrl,
            altKey: useAlt,
            shiftKey: useShift,
            metaKey: false,
            bubbles: true,
            cancelable: true,
            composed: true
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

    // ===== FIXED CONTROL GROUP ASSIGNMENT & SELECTION =====
    // Uses proper multi-frame timing + explicit clean modifiers (ctrl=true, alt=false, shift=false)
    function assignControlGroup(num) {
        const keyStr = String(num);
        const digitCode = 'Digit' + num;
        const digitKeyCode = 48 + num;

        // Step 1: Ensure Control is cleanly down (frame 1)
        sendKey('keydown', 'Control', 'ControlLeft', 17, { ctrl: true, alt: false, shift: false });

        // Step 2: Wait ~45ms (2-3 game frames) then press Digit with ctrlKey=true, alt=false, shift=false
        setTimeout(() => {
            sendKey('keydown', keyStr, digitCode, digitKeyCode, { ctrl: true, alt: false, shift: false });
        }, 45);

        // Step 3: Hold Digit for ~95ms so Chrono Divide definitely registers team creation, then release Digit
        setTimeout(() => {
            sendKey('keyup', keyStr, digitCode, digitKeyCode, { ctrl: true, alt: false, shift: false });
        }, 140);

        // Step 4: Release Control ~45ms later (unless user manually toggled CTRL or ATK-M on)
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
        // Clean select (supports Shift+Num if SHFT is toggled on to add team to selection)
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
            btn.style.background = active ? t.holdActive : t.holdBg;
            btn.style.color = active ? '#2b1000' : '#ffffff';
            btn.style.borderColor = active ? '#ffffff' : t.holdBorder;
        } else if (variant === 'setgrp') {
            btn.style.background = active ? t.setActive : t.setBg;
            btn.style.color = active ? '#042612' : '#ffffff';
            btn.style.borderColor = active ? '#ffffff' : t.setBorder;
        } else {
            btn.style.background = active ? t.btnActive : t.btnBg;
            btn.style.color = active ? t.activeText : t.text;
            btn.style.borderColor = t.border;
        }
        btn.style.transform = active ? 'scale(0.92)' : 'scale(1)';
    }

    function showToast(msg, duration) {
        const host = document.getElementById('cd-pro-hud');
        if (!host) return;
        const t = getTheme();
        let toast = document.getElementById('cd-hud-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'cd-hud-toast';
            toast.style.cssText = 'position:fixed; top:14px; left:50%; transform:translateX(-50%); padding:6px 14px; border-radius:16px; font-size:12.5px; font-weight:bold; pointer-events:none; z-index:2147483647; box-shadow:0 3px 12px rgba(0,0,0,0.75); transition:opacity 0.25s; white-space:nowrap;';
            host.appendChild(toast);
        }
        toast.style.background = t.modalBg;
        toast.style.border = `1.5px solid ${t.border}`;
        toast.style.color = t.text;
        toast.textContent = msg;
        toast.style.opacity = '1';
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, duration || 1500);
    }

    function showTapRipple(x, y, color) {
        const host = document.getElementById('cd-pro-hud');
        if (!host) return;
        const c = color || '#ffeb3b';
        const dot = document.createElement('div');
        dot.style.cssText = `position:fixed; left:${x - 16}px; top:${y - 16}px; width:32px; height:32px; border-radius:50%; border:2.5px solid ${c}; background:rgba(255,215,0,0.22); pointer-events:none; z-index:2147483646; transition:transform 0.24s ease-out, opacity 0.24s ease-out;`;
        host.appendChild(dot);
        requestAnimationFrame(() => { dot.style.transform = 'scale(1.55)'; dot.style.opacity = '0'; });
        setTimeout(() => dot.remove(), 260);
    }

    // ===== FREEDOM DRAGGER (FOR EVERY SINGLE INDEPENDENT BUTTON) =====
    function attachFreedomDrag(el, itemId, onSelect) {
        let dragging = false, moved = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;

        el.addEventListener('pointerdown', (e) => {
            if (!editMode) return;
            e.preventDefault(); e.stopPropagation();
            dragging = true; moved = false;
            try { el.setPointerCapture(e.pointerId); } catch (err) {}
            const rect = el.getBoundingClientRect();
            startX = e.clientX; startY = e.clientY;
            origLeft = rect.left; origTop = rect.top;
            if (onSelect) onSelect(itemId);
        }, { passive: false });

        el.addEventListener('pointermove', (e) => {
            if (!dragging || !editMode) return;
            e.preventDefault(); e.stopPropagation();
            const dx = e.clientX - startX, dy = e.clientY - startY;
            if (!moved && Math.hypot(dx, dy) > 4) moved = true;
            if (!moved) return;

            const vw = Math.max(300, window.innerWidth);
            const vh = Math.max(250, window.innerHeight);
            const w = el.offsetWidth || 44;
            const h = el.offsetHeight || 44;

            let nx = origLeft + dx;
            let ny = origTop + dy;
            if (settings.snapGrid) {
                nx = Math.round(nx / 10) * 10;
                ny = Math.round(ny / 10) * 10;
            }
            nx = Math.max(2, Math.min(vw - w - 2, nx));
            ny = Math.max(2, Math.min(vh - h - 2, ny));

            el.style.left = Math.round(nx) + 'px';
            el.style.top = Math.round(ny) + 'px';
            settings.items[itemId].rx = Number((nx / vw).toFixed(4));
            settings.items[itemId].ry = Number((ny / vh).toFixed(4));
        }, { passive: false });

        const endDrag = () => {
            if (!dragging) return;
            dragging = false;
            if (moved) saveSettings();
        };
        el.addEventListener('pointerup', endDrag);
        el.addEventListener('pointercancel', endDrag);
    }

    function positionFreeItem(el, itemId, itemW, itemH) {
        const cfg = getItemCfg(itemId);
        const vw = Math.max(300, window.innerWidth);
        const vh = Math.max(250, window.innerHeight);
        const x = Math.max(2, Math.min(vw - itemW - 2, Math.round(cfg.rx * vw)));
        const y = Math.max(2, Math.min(vh - itemH - 2, Math.round(cfg.ry * vh)));
        el.style.left = x + 'px';
        el.style.top = y + 'px';
    }

    // Shared DOM refs
    let hudSyncFn = null;
    let gpStatusEl = null;
    let gpCursorEl = null;
    let gpBadgeEl = null;
    let shopFrameEl = null;
    let shopHintEl = null;
    let calibOverlayEl = null;

    function updateShopFramePosition() {
        if (!shopFrameEl) return;
        const show = shopState.active || calibrateGridMode;
        shopFrameEl.style.display = show ? 'block' : 'none';
        if (shopHintEl) shopHintEl.style.display = shopState.active ? 'flex' : 'none';
        if (!show) return;

        shopState.row = Math.max(0, Math.min(settings.shopGrid.rows - 1, shopState.row));
        shopState.col = shopState.col ? 1 : 0;
        const r = getShopCellRect(shopState.row, shopState.col);
        shopFrameEl.style.left = (r.left - 3) + 'px';
        shopFrameEl.style.top = (r.top - 3) + 'px';
        shopFrameEl.style.width = (r.width + 6) + 'px';
        shopFrameEl.style.height = (r.height + 6) + 'px';

        if (shopHintEl) {
            const bounds = getGameBounds();
            const g = settings.shopGrid;
            const gridLeft = bounds.right - g.rightPx - (g.cellW * 2 + g.gapX);
            const tab = BUILD_TABS[shopState.tabIdx];
            shopHintEl.style.right = (window.innerWidth - gridLeft + 8) + 'px';
            shopHintEl.style.top = Math.max(12, r.top - 6) + 'px';
            shopHintEl.innerHTML = [
                `<div style="font-weight:900;font-size:12px;color:#fff;margin-bottom:2px;">🌈 ទិញ៖ ${tab.label} (ជួរ ${shopState.row + 1}-${shopState.col + 1})</div>`,
                '<div style="font-size:10.5px;color:#ffe57f;"><b>✕</b> ទិញ &nbsp;|&nbsp; <b>○/L2</b> ផ្អាក/លុប &nbsp;|&nbsp; <b>□</b> ដាក់ផ្ទះ</div>',
                '<div style="font-size:10px;color:#b9f6ca;"><b>L1/R1</b> ប្តូរ Tab &nbsp;|&nbsp; <b>R2</b> បិទ</div>'
            ].join('');
        }
    }

    function renderCalibGrid() {
        if (!calibOverlayEl) return;
        calibOverlayEl.style.display = calibrateGridMode ? 'block' : 'none';
        if (!calibrateGridMode) return;
        calibOverlayEl.innerHTML = '';
        const g = settings.shopGrid;
        for (let r = 0; r < g.rows; r++) {
            for (let c = 0; c < 2; c++) {
                const cell = getShopCellRect(r, c);
                const box = document.createElement('div');
                box.style.cssText = `position:fixed; left:${cell.left}px; top:${cell.top}px; width:${cell.width}px; height:${cell.height}px; border:1.5px dashed rgba(255,255,255,0.85); background:rgba(0,229,255,0.14); color:#fff; font-size:10px; font-weight:800; display:flex; align-items:center; justify-content:center; box-sizing:border-box; pointer-events:none; text-shadow:0 1px 3px #000;`;
                box.textContent = `${r + 1}-${c + 1}`;
                calibOverlayEl.appendChild(box);
            }
        }
        updateShopFramePosition();
    }

    function setShopActive(active, silent) {
        if (shopState.active === active) return;
        shopState.active = active;
        if (active) {
            if (gpState.leftDown) {
                dispatchMouseEvent(gpState.leftDragTarget || document.querySelector('canvas'), 'mouseup', gpState.cursorX, gpState.cursorY, 0, 0);
                gpState.leftDown = false; gpState.leftDragTarget = null; setCursorVisual('normal');
            }
            const cell = getShopCellRect(shopState.row, shopState.col);
            dispatchMouseEvent(document.elementFromPoint(cell.cx, cell.cy) || document.querySelector('canvas'), 'mousemove', cell.cx, cell.cy, 0, 0);
            if (!silent) showToast('🌈 បើកស៊ុមទិញ (✕ ទិញ | ○ ផ្អាក/លុប | R2 បិទ)', 1600);
        } else {
            dispatchMouseEvent(document.elementFromPoint(gpState.cursorX, gpState.cursorY) || document.querySelector('canvas'), 'mousemove', gpState.cursorX, gpState.cursorY, 0, 0);
        }
        updateShopFramePosition();
    }

    function moveShopSelection(dRow, dCol) {
        const maxRow = settings.shopGrid.rows - 1;
        let nextRow = shopState.row + dRow, nextCol = shopState.col + dCol;
        if (nextCol < 0) nextCol = 1;
        if (nextCol > 1) nextCol = 0;
        if (nextRow > maxRow) { dispatchWheelAt(getShopCellRect(maxRow, shopState.col).cx, getShopCellRect(maxRow, shopState.col).cy, 120); nextRow = maxRow; }
        else if (nextRow < 0) { dispatchWheelAt(getShopCellRect(0, shopState.col).cx, getShopCellRect(0, shopState.col).cy, -120); nextRow = 0; }
        shopState.row = nextRow; shopState.col = nextCol;
        updateShopFramePosition();
        const cell = getShopCellRect(shopState.row, shopState.col);
        dispatchMouseEvent(document.elementFromPoint(cell.cx, cell.cy) || document.querySelector('canvas'), 'mousemove', cell.cx, cell.cy, 0, 0);
    }

    function switchShopTab(delta) {
        shopState.tabIdx = (shopState.tabIdx + delta + BUILD_TABS.length) % BUILD_TABS.length;
        const tab = BUILD_TABS[shopState.tabIdx];
        tapKey(tab.key, tab.code, tab.keyCode);
        shopState.row = 0; shopState.col = 0;
        updateShopFramePosition();
        showToast('🌈 Tab៖ ' + tab.label, 900);
    }

    function shopTriggerAction(type, autoExit) {
        const cell = getShopCellRect(shopState.row, shopState.col);
        const target = document.elementFromPoint(cell.cx, cell.cy) || document.querySelector('canvas');
        shopState.pulseUntil = performance.now() + 160;
        if (type === 'buy') {
            shopState.pulseColor = '#00ff88';
            showTapRipple(cell.cx, cell.cy, '#00ff88');
            dispatchLeftClickAt(cell.cx, cell.cy, target);
            if (autoExit) setTimeout(() => { setShopActive(false, true); showToast('📍 ចុច ✕ លើផែនទីដើម្បីដាក់ផ្ទះ', 1300); }, 70);
        } else {
            shopState.pulseColor = '#ff9100';
            showTapRipple(cell.cx, cell.cy, '#ff9100');
            dispatchRightClickAt(cell.cx, cell.cy, target);
        }
    }

    // ===== PS4 DUALSHOCK 4 ENGINE =====
    const gpState = {
        connected: false, id: '',
        cursorX: Math.round(window.innerWidth * 0.45),
        cursorY: Math.round(window.innerHeight * 0.5),
        leftDown: false, leftDragTarget: null, leftStartX: 0, leftStartY: 0, leftAtkMove: false,
        prevButtons: {}, dpadTimers: {}, dpadLongFired: {}, lastFrameTime: 0
    };

    function getActiveGamepad() {
        if (!navigator.getGamepads) return null;
        const pads = navigator.getGamepads();
        if (!pads) return null;
        for (let i = 0; i < pads.length; i++) if (pads[i] && pads[i].connected) return pads[i];
        return null;
    }

    function isBtnPressed(gp, idx) {
        const b = gp.buttons && gp.buttons[idx];
        return !!(b && (b.pressed || b.value > 0.35));
    }

    function updateGamepadStatusUI() {
        if (gpStatusEl) {
            if (gpState.connected) {
                const shortName = gpState.id.length > 34 ? gpState.id.slice(0, 34) + '…' : gpState.id;
                gpStatusEl.innerHTML = `<span style="color:#69f0ae;font-weight:800;">🟢 បានភ្ជាប់៖</span> ${shortName}`;
            } else {
                gpStatusEl.innerHTML = '<span style="color:#ffb74d;font-weight:800;">⚪ មិនទាន់ស្គាល់ដៃហ្គេម</span> — ភ្ជាប់ Bluetooth រួចចុច ✕ លើដៃហ្គេម';
            }
        }
        if (gpBadgeEl) gpBadgeEl.style.display = (gpState.connected && settings.gamepad.enabled) ? 'flex' : 'none';
        if (gpCursorEl) gpCursorEl.style.display = (gpState.connected && settings.gamepad.enabled) ? 'block' : 'none';
    }

    function setCursorVisual(mode) {
        if (!gpCursorEl) return;
        const ring = gpCursorEl.firstChild;
        if (!ring) return;
        if (mode === 'left') { ring.style.borderColor = '#69f0ae'; ring.style.transform = 'scale(0.86)'; }
        else if (mode === 'right') { ring.style.borderColor = '#ff9800'; ring.style.transform = 'scale(1.18)'; }
        else { ring.style.borderColor = getTheme().border; ring.style.transform = 'scale(1)'; }
    }

    function animateRainbowFrame(now) {
        if (!shopFrameEl || (!shopState.active && !calibrateGridMode)) return;
        const hue = (now * 0.24) % 360, angle = (now * 0.18) % 360;
        const pulsing = now < shopState.pulseUntil;
        const c1 = `hsl(${hue}, 100%, 55%)`, c2 = `hsl(${(hue + 60) % 360}, 100%, 55%)`, c3 = `hsl(${(hue + 120) % 360}, 100%, 52%)`;
        const c4 = `hsl(${(hue + 180) % 360}, 100%, 55%)`, c5 = `hsl(${(hue + 240) % 360}, 100%, 60%)`, c6 = `hsl(${(hue + 300) % 360}, 100%, 58%)`;
        shopFrameEl.style.borderImage = `linear-gradient(${angle}deg, ${c1}, ${c2}, ${c3}, ${c4}, ${c5}, ${c6}, ${c1}) 1`;
        shopFrameEl.style.boxShadow = pulsing
            ? `0 0 22px ${shopState.pulseColor}, inset 0 0 18px ${shopState.pulseColor}`
            : `0 0 15px ${c1}, 0 0 6px ${c4}, inset 0 0 10px ${c3}`;
        shopFrameEl.style.transform = pulsing ? 'scale(0.92)' : 'scale(1)';
    }

    function pollGamepad(now) {
        requestAnimationFrame(pollGamepad);
        animateRainbowFrame(now);

        const dt = gpState.lastFrameTime ? Math.min(48, now - gpState.lastFrameTime) : 16.67;
        gpState.lastFrameTime = now;
        const dtScale = dt / 16.67;

        const gp = getActiveGamepad();
        if (!gp) {
            if (gpState.connected) {
                gpState.connected = false; gpState.id = ''; controllerPadOverride = null;
                releaseAllArrows('gamepad');
                if (shopState.active) setShopActive(false, true);
                if (gpState.leftDown) {
                    dispatchMouseEvent(gpState.leftDragTarget || document.querySelector('canvas'), 'mouseup', gpState.cursorX, gpState.cursorY, 0, 0);
                    gpState.leftDown = false;
                }
                updateGamepadStatusUI();
                if (hudSyncFn) hudSyncFn();
                showToast('ដៃហ្គេម PS4 ត្រូវបានផ្តាច់ (Disconnected)');
            }
            return;
        }

        if (!gpState.connected) {
            gpState.connected = true; gpState.id = gp.id || 'PS4 DualShock 4'; controllerPadOverride = null;
            gpState.cursorX = Math.round(window.innerWidth * 0.45);
            gpState.cursorY = Math.round(window.innerHeight * 0.5);
            if (settings.gamepad.autoHideTouch) settings.hudVisible = false;
            updateGamepadStatusUI();
            if (hudSyncFn) hudSyncFn();
            showToast('🎮 ភ្ជាប់ PS4 រួចរាល់! R2 = ស៊ុមទិញ | L1+Touchpad = បើក/បិទ Joystick', 2500);
        }

        if (!settings.gamepad.enabled) { releaseAllArrows('gamepad'); return; }

        function onJustPressed(keyId, isDown, fn) {
            const wasDown = !!gpState.prevButtons[keyId];
            gpState.prevButtons[keyId] = isDown;
            if (isDown && !wasDown) fn();
        }

        const r2Down = isBtnPressed(gp, 7);
        if (settings.gamepad.r2HoldMode) {
            if (r2Down && !shopState.active) setShopActive(true);
            else if (!r2Down && shopState.active) setShopActive(false, true);
            gpState.prevButtons.r2 = r2Down;
        } else {
            onJustPressed('r2', r2Down, () => setShopActive(!shopState.active));
        }

        const dz = settings.gamepad.deadzone;
        const rawLX = gp.axes[0] || 0, rawLY = gp.axes[1] || 0, rawRX = gp.axes[2] || 0, rawRY = gp.axes[3] || 0;
        const curAxisX = settings.gamepad.swapSticks ? rawRX : rawLX;
        const curAxisY = settings.gamepad.swapSticks ? rawRY : rawLY;
        const panAxisX = settings.gamepad.swapSticks ? rawLX : rawRX;
        const panAxisY = settings.gamepad.swapSticks ? rawLY : rawRY;

        const panDz = Math.max(0.28, dz + 0.1);
        setArrowState(panAxisY < -panDz, panAxisY > panDz, panAxisX < -panDz, panAxisX > panDz, 'gamepad');

        const l1 = isBtnPressed(gp, 4);

        onJustPressed('b17', isBtnPressed(gp, 17), () => {
            if (l1) togglePadQuick();
            else {
                settings.hudVisible = !settings.hudVisible; saveSettings();
                if (hudSyncFn) hudSyncFn();
                showToast(settings.hudVisible ? '👁 បង្ហាញប៊ូតុងអេក្រង់' : '🎮 លាក់ប៊ូតុងអេក្រង់');
            }
        });

        onJustPressed('b9', isBtnPressed(gp, 9), () => tapKey('Escape', 'Escape', 27));

        // MODE A: RAINBOW SHOP
        if (shopState.active) {
            [{ key:'up',idx:12,dr:-1,dc:0 },{ key:'down',idx:13,dr:1,dc:0 },{ key:'left',idx:14,dr:0,dc:-1 },{ key:'right',idx:15,dr:0,dc:1 }].forEach(d => {
                const down = isBtnPressed(gp, d.idx), prev = !!gpState.prevButtons['shop_' + d.key];
                gpState.prevButtons['shop_' + d.key] = down;
                if (down) {
                    if (!prev) { moveShopSelection(d.dr, d.dc); shopState.lastDpadNav[d.key] = now + 260; }
                    else if (now >= shopState.lastDpadNav[d.key]) { moveShopSelection(d.dr, d.dc); shopState.lastDpadNav[d.key] = now + 110; }
                }
            });

            if (Math.hypot(curAxisX, curAxisY) > Math.max(0.45, dz + 0.2)) {
                if (now - shopState.lastStickMove > 175) {
                    const dr = Math.abs(curAxisY) >= Math.abs(curAxisX) ? (curAxisY > 0 ? 1 : -1) : 0;
                    const dc = Math.abs(curAxisX) > Math.abs(curAxisY) ? (curAxisX > 0 ? 1 : -1) : 0;
                    if (dr !== 0 || dc !== 0) { moveShopSelection(dr, dc); shopState.lastStickMove = now; }
                }
            } else shopState.lastStickMove = 0;

            onJustPressed('shop_l1', isBtnPressed(gp, 4), () => switchShopTab(-1));
            onJustPressed('shop_r1', isBtnPressed(gp, 5), () => switchShopTab(1));
            onJustPressed('shop_buy', isBtnPressed(gp, 0), () => shopTriggerAction('buy', false));
            onJustPressed('shop_place', isBtnPressed(gp, 2), () => shopTriggerAction('buy', true));
            onJustPressed('shop_cancel', isBtnPressed(gp, 1) || isBtnPressed(gp, 6), () => shopTriggerAction('cancel', false));
            onJustPressed('shop_close', isBtnPressed(gp, 3), () => setShopActive(false, true));

            gpState.prevButtons.b2 = isBtnPressed(gp, 2);
            gpState.prevButtons.b3 = isBtnPressed(gp, 3);
            gpState.prevButtons.b5 = isBtnPressed(gp, 5);
            gpState.prevButtons.rclick = isBtnPressed(gp, 1) || isBtnPressed(gp, 6);
            return;
        }

        // MODE B: BATTLEFIELD CURSOR
        const mag = Math.hypot(curAxisX, curAxisY);
        if (mag > dz) {
            const norm = Math.min(1, (mag - dz) / (1 - dz));
            const speed = settings.gamepad.cursorSpeed * (norm * (0.45 + 0.55 * norm)) * dtScale;
            gpState.cursorX = Math.max(2, Math.min(window.innerWidth - 2, gpState.cursorX + (curAxisX / mag) * speed));
            gpState.cursorY = Math.max(2, Math.min(window.innerHeight - 2, gpState.cursorY + (curAxisY / mag) * speed));
            if (gpCursorEl) gpCursorEl.style.transform = `translate3d(${Math.round(gpState.cursorX)}px, ${Math.round(gpState.cursorY)}px, 0)`;

            const hoverTarget = gpState.leftDown
                ? (gpState.leftDragTarget || document.querySelector('canvas'))
                : (document.elementFromPoint(gpState.cursorX, gpState.cursorY) || document.querySelector('canvas'));
            dispatchMouseEvent(hoverTarget, 'mousemove', gpState.cursorX, gpState.cursorY, 0, gpState.leftDown ? 1 : 0, gpState.leftAtkMove ? { ctrl: true, shift: true } : null);
        } else if (gpCursorEl && !gpCursorEl._positioned) {
            gpCursorEl._positioned = true;
            gpCursorEl.style.transform = `translate3d(${Math.round(gpState.cursorX)}px, ${Math.round(gpState.cursorY)}px, 0)`;
        }

        const leftClickNow = isBtnPressed(gp, 0);
        const rightClickNow = isBtnPressed(gp, 1) || isBtnPressed(gp, 6);

        if (leftClickNow && !gpState.leftDown) {
            gpState.leftDown = true; gpState.leftStartX = gpState.cursorX; gpState.leftStartY = gpState.cursorY; gpState.leftAtkMove = l1;
            const el = document.elementFromPoint(gpState.cursorX, gpState.cursorY) || document.querySelector('canvas');
            gpState.leftDragTarget = el;
            if (gpState.leftAtkMove) {
                sendKey('keydown', 'Control', 'ControlLeft', 17, { ctrl: true, shift: true });
                sendKey('keydown', 'Shift', 'ShiftLeft', 16, { ctrl: true, shift: true });
                showTapRipple(gpState.cursorX, gpState.cursorY, '#ff5252');
            } else showTapRipple(gpState.cursorX, gpState.cursorY, '#69f0ae');
            setCursorVisual('left');
            const mods = gpState.leftAtkMove ? { ctrl: true, shift: true } : null;
            dispatchMouseEvent(el, 'mousemove', gpState.cursorX, gpState.cursorY, 0, 0, mods);
            dispatchMouseEvent(el, 'mousedown', gpState.cursorX, gpState.cursorY, 0, 1, mods);
        } else if (!leftClickNow && gpState.leftDown) {
            gpState.leftDown = false;
            const upEl = document.elementFromPoint(gpState.cursorX, gpState.cursorY) || gpState.leftDragTarget || document.querySelector('canvas');
            const mods = gpState.leftAtkMove ? { ctrl: true, shift: true } : null;
            dispatchMouseEvent(upEl, 'mouseup', gpState.cursorX, gpState.cursorY, 0, 0, mods);
            if (Math.hypot(gpState.cursorX - gpState.leftStartX, gpState.cursorY - gpState.leftStartY) < 10) {
                dispatchMouseEvent(upEl, 'click', gpState.cursorX, gpState.cursorY, 0, 0, mods);
            }
            if (gpState.leftAtkMove) {
                if (!modState.ctrl && !modState.atkMove) sendKey('keyup', 'Control', 'ControlLeft', 17, { ctrl: false });
                if (!modState.shift && !modState.atkMove) sendKey('keyup', 'Shift', 'ShiftLeft', 16, { shift: false });
                gpState.leftAtkMove = false;
            }
            gpState.leftDragTarget = null; setCursorVisual('normal');
        }

        onJustPressed('rclick', rightClickNow, () => {
            if (l1) {
                const el = document.elementFromPoint(gpState.cursorX, gpState.cursorY) || document.querySelector('canvas');
                sendKey('keydown', 'Control', 'ControlLeft', 17, { ctrl: true });
                dispatchMouseEvent(el, 'mousedown', gpState.cursorX, gpState.cursorY, 0, 1, { ctrl: true });
                showTapRipple(gpState.cursorX, gpState.cursorY, '#ff1744');
                setTimeout(() => {
                    dispatchMouseEvent(el, 'mouseup', gpState.cursorX, gpState.cursorY, 0, 0, { ctrl: true });
                    if (!modState.ctrl && !modState.atkMove) sendKey('keyup', 'Control', 'ControlLeft', 17, { ctrl: false });
                }, 45);
            } else {
                setCursorVisual('right'); showTapRipple(gpState.cursorX, gpState.cursorY, '#ff9800');
                dispatchRightClickAt(gpState.cursorX, gpState.cursorY);
                setTimeout(() => setCursorVisual(gpState.leftDown ? 'left' : 'normal'), 140);
            }
        });

        onJustPressed('b2', isBtnPressed(gp, 2), () => { if (l1) { tapKey('x','KeyX',88); showToast('បំបែកជួរ (X)',900); } else tapKey('d','KeyD',68); });
        onJustPressed('b3', isBtnPressed(gp, 3), () => { if (l1) { tapKey('g','KeyG',71); showToast('យាម (G)',900); } else tapKey('s','KeyS',83); });
        onJustPressed('b5', isBtnPressed(gp, 5), () => { if (l1) { tapKey('p','KeyP',80); showToast('ទ័ពទាំងអស់ (P)',900); } else tapKey('t','KeyT',84); });
        onJustPressed('b10', isBtnPressed(gp, 10), () => tapKey('h','KeyH',72));
        onJustPressed('b11', isBtnPressed(gp, 11), () => tapKey(' ','Space',32));
        onJustPressed('b8', isBtnPressed(gp, 8), () => { if (l1) { tapKey('l','KeyL',76); showToast('លក់ផ្ទះ (L)',900); } else { tapKey('k','KeyK',75); showToast('ជួសជុល (K)',900); } });

        // Fixed PS4 L1 + D-Pad Control Groups 1-4 using assignControlGroup / selectControlGroup
        [{ idx:12, tab:0, grp:1 }, { idx:15, tab:1, grp:2 }, { idx:13, tab:2, grp:3 }, { idx:14, tab:3, grp:4 }].forEach(d => {
            const keyId = 'dp' + d.idx;
            const down = isBtnPressed(gp, d.idx), was = !!gpState.prevButtons[keyId];
            gpState.prevButtons[keyId] = down;
            if (down && !was) {
                if (l1) {
                    gpState.dpadLongFired[keyId] = false;
                    gpState.dpadTimers[keyId] = setTimeout(() => {
                        gpState.dpadLongFired[keyId] = true;
                        assignControlGroup(d.grp);
                    }, 420);
                } else {
                    shopState.tabIdx = d.tab;
                    const tb = BUILD_TABS[d.tab]; tapKey(tb.key, tb.code, tb.keyCode);
                }
            } else if (!down && was && gpState.dpadTimers[keyId]) {
                clearTimeout(gpState.dpadTimers[keyId]); gpState.dpadTimers[keyId] = null;
                if (!gpState.dpadLongFired[keyId]) selectControlGroup(d.grp);
            }
        });
    }

    function createHUD() {
        if (document.getElementById('cd-pro-hud')) return;
        if (!document.body) return;

        const root = document.createElement('div');
        root.id = 'cd-pro-hud';
        root.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; pointer-events:none; z-index:2147483647; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; font-family:-apple-system, BlinkMacSystemFont, sans-serif;';

        // Freedom Edit Mode Subtle Grid Backdrop
        const snapGridOverlay = document.createElement('div');
        snapGridOverlay.style.cssText = 'position:fixed; inset:0; display:none; pointer-events:none; z-index:2147483641; background-image:linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px); background-size:40px 40px;';

        // Rainbow Shop Frame + Calibration Grid
        calibOverlayEl = document.createElement('div');
        calibOverlayEl.style.cssText = 'position:fixed; inset:0; display:none; pointer-events:none; z-index:2147483644;';

        shopFrameEl = document.createElement('div');
        shopFrameEl.style.cssText = 'position:fixed; display:none; box-sizing:border-box; border:4px solid transparent; border-radius:4px; background:transparent; pointer-events:none; z-index:2147483647; transition:left 0.07s ease-out, top 0.07s ease-out, transform 0.08s ease-out;';

        shopHintEl = document.createElement('div');
        shopHintEl.style.cssText = 'position:fixed; display:none; flex-direction:column; padding:6px 10px; border-radius:10px; background:rgba(14,14,24,0.92); border:1.5px solid #ffd700; box-shadow:0 4px 16px rgba(0,0,0,0.85); pointer-events:none; z-index:2147483647; line-height:1.35; white-space:nowrap; transition:top 0.09s ease-out;';

        // PS4 Virtual Cursor
        gpCursorEl = document.createElement('div');
        gpCursorEl.style.cssText = 'position:fixed; top:-14px; left:-14px; width:28px; height:28px; pointer-events:none; z-index:2147483647; display:none; will-change:transform;';
        const cursorRing = document.createElement('div');
        cursorRing.style.cssText = 'width:28px; height:28px; border-radius:50%; border:2.5px solid #ffd700; background:rgba(0,0,0,0.18); box-shadow:0 0 8px rgba(0,0,0,0.9); display:flex; align-items:center; justify-content:center; transition:transform 0.08s, border-color 0.08s;';
        const cursorDot = document.createElement('div');
        cursorDot.style.cssText = 'width:6px; height:6px; border-radius:50%; background:#ff3333; border:1px solid #fff;';
        cursorRing.appendChild(cursorDot);
        gpCursorEl.appendChild(cursorRing);

        // Hold / Cancel Right-Click Overlay
        const rclickOverlay = document.createElement('div');
        rclickOverlay.style.cssText = 'position:fixed; inset:0; display:none; pointer-events:auto; touch-action:none; z-index:2147483640; box-shadow:inset 0 0 0 4px rgba(255,165,0,0.85); background:rgba(255,145,0,0.04);';
        const rclickBanner = document.createElement('div');
        rclickBanner.style.cssText = 'position:fixed; top:12px; left:50%; transform:translateX(-50%); background:rgba(160,75,0,0.94); border:2px solid #ffeb3b; color:#fff; padding:6px 14px; border-radius:18px; font-size:12.5px; font-weight:800; pointer-events:none; box-shadow:0 4px 16px rgba(0,0,0,0.8); white-space:nowrap;';
        rclickBanner.textContent = '⏸ HOLD / CANCEL បើក៖ ចុច ១ ដង = ផ្អាក (Hold) | ចុច ២ ដង = លុប (Cancel)';
        rclickOverlay.appendChild(rclickBanner);
        rclickOverlay.addEventListener('pointerdown', (e) => {
            if (!holdCancelMode) return;
            e.preventDefault(); e.stopPropagation();
            showTapRipple(e.clientX, e.clientY, '#ff9800');
            rclickOverlay.style.pointerEvents = 'none';
            const underlying = document.elementFromPoint(e.clientX, e.clientY);
            rclickOverlay.style.pointerEvents = 'auto';
            dispatchRightClickAt(e.clientX, e.clientY, underlying);
        }, { passive: false });

        function setHoldCancelMode(active) {
            holdCancelMode = active;
            rclickOverlay.style.display = active ? 'block' : 'none';
            if (freeBtnMap.HOLDCNL) applyBtnStyle(freeBtnMap.HOLDCNL.btn, holdCancelMode, 'hold');
            if (active) showToast('ចុចលើរូបផ្ទះ/ទ័ពខាងស្តាំដើម្បី Hold ឬ Cancel', 1800);
        }

        function setGroupAssignMode(active) {
            setGroupMode = active;
            if (freeBtnMap.SETGRP) applyBtnStyle(freeBtnMap.SETGRP.btn, setGroupMode, 'setgrp');
            if (active) showToast('🔗 រើសទ័ពរួច ចុចលេខ 1–0 ណាមួយដើម្បីចងក្រុម!', 1800);
        }

        // Helper: prevent iPad Safari long-press callout/selection on every button
        function protectTouchElement(el) {
            el.tabIndex = -1;
            el.addEventListener('touchstart', (e) => { e.preventDefault(); }, { passive: false });
            el.addEventListener('contextmenu', (e) => { e.preventDefault(); e.stopPropagation(); }, { passive: false });
        }

        function selectForEdit(itemId) {
            selectedEditId = itemId;
            syncUI();
        }

        // ===== BUILD EVERY INDEPENDENT FLOATING ELEMENT =====
        const freeBtnMap = {};
        const toolbarBtns = [];

        function createToolbarButton(opts) {
            const btn = document.createElement('button');
            btn.type = 'button';
            protectTouchElement(btn);
            btn.style.cssText = 'pointer-events:auto; touch-action:none; width:38px; height:38px; border-radius:50%; border-width:2px; border-style:solid; display:flex; align-items:center; justify-content:center; box-shadow:0 3px 10px rgba(0,0,0,0.75); padding:0; margin:0; outline:none; -webkit-tap-highlight-color:transparent; user-select:none; -webkit-user-select:none; box-sizing:border-box; flex-shrink:0;';
            if (opts.iconId) btn.innerHTML = makeSvgIcon(opts.iconId, 19);
            else { btn.textContent = opts.text; btn.style.fontSize = '16px'; }
            btn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); opts.onClick(); }, { passive: false });
            toolbarBtns.push({ btn, isActive: opts.isActive || (() => false) });
            return btn;
        }

        // 1. INDEPENDENT MOVEMENT PAD (Joystick / D-Pad)
        const padEl = document.createElement('div');
        padEl.id = 'cd-free-PAD';
        protectTouchElement(padEl);
        padEl.style.cssText = 'position:fixed; pointer-events:auto; touch-action:none; border-radius:50%; z-index:2147483645;';

        const joystickEl = document.createElement('div');
        joystickEl.style.cssText = 'position:relative; border-radius:50%; border-width:3px; border-style:solid; box-shadow:0 4px 16px rgba(0,0,0,0.8); pointer-events:auto; touch-action:none; display:flex; align-items:center; justify-content:center; box-sizing:border-box;';
        const joyMarkers = [];
        [['▲','top:5px; left:50%; transform:translateX(-50%);'],['▼','bottom:5px; left:50%; transform:translateX(-50%);'],['◀','left:7px; top:50%; transform:translateY(-50%);'],['▶','right:7px; top:50%; transform:translateY(-50%);']].forEach(([txt,pos]) => {
            const m = document.createElement('span'); m.textContent = txt;
            m.style.cssText = `position:absolute; ${pos} font-size:11px; opacity:0.7; pointer-events:none;`;
            joystickEl.appendChild(m); joyMarkers.push(m);
        });
        const joyKnob = document.createElement('div');
        joyKnob.style.cssText = 'border-radius:50%; border-width:2.5px; border-style:solid; box-shadow:0 3px 10px rgba(0,0,0,0.8); pointer-events:none; transition:transform 0.05s linear;';
        joystickEl.appendChild(joyKnob);

        let joyPtr = null;
        function updateStick(cx, cy) {
            const rect = joystickEl.getBoundingClientRect();
            const maxR = Math.max(20, rect.width * 0.28), dzPx = Math.max(8, rect.width * 0.09);
            let dx = cx - (rect.left + rect.width / 2), dy = cy - (rect.top + rect.height / 2);
            const dist = Math.hypot(dx, dy);
            if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
            joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
            setArrowState(dy < -dzPx, dy > dzPx, dx < -dzPx, dx > dzPx, 'touch');
        }
        function resetStick() { joyPtr = null; joyKnob.style.transform = 'translate(0px,0px)'; releaseAllArrows('touch'); }
        joystickEl.addEventListener('pointerdown', (e) => { if (editMode) return; e.preventDefault(); e.stopPropagation(); joyPtr = e.pointerId; try { joystickEl.setPointerCapture(e.pointerId); } catch(err){} updateStick(e.clientX, e.clientY); }, { passive: false });
        joystickEl.addEventListener('pointermove', (e) => { if (editMode || joyPtr !== e.pointerId) return; e.preventDefault(); e.stopPropagation(); updateStick(e.clientX, e.clientY); }, { passive: false });
        joystickEl.addEventListener('pointerup', (e) => { if (joyPtr === e.pointerId) { e.preventDefault(); e.stopPropagation(); resetStick(); } }, { passive: false });
        joystickEl.addEventListener('pointercancel', (e) => { if (joyPtr === e.pointerId) resetStick(); }, { passive: false });

        const dpadEl = document.createElement('div');
        dpadEl.style.cssText = 'position:relative; border-radius:50%; border-width:3px; border-style:solid; box-shadow:0 4px 16px rgba(0,0,0,0.85); pointer-events:auto; touch-action:none; box-sizing:border-box;';
        const dpadCenter = document.createElement('div');
        dpadCenter.style.cssText = 'position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); border-radius:50%; border-width:2px; border-style:solid; pointer-events:none;';
        dpadEl.appendChild(dpadCenter);
        const dpadDirs = {};
        [{ id:'up',label:'▲',css:'top:4px; left:50%; transform:translateX(-50%);' },
         { id:'down',label:'▼',css:'bottom:4px; left:50%; transform:translateX(-50%);' },
         { id:'left',label:'◀',css:'left:4px; top:50%; transform:translateY(-50%);' },
         { id:'right',label:'▶',css:'right:4px; top:50%; transform:translateY(-50%);' }].forEach(d => {
            const el = document.createElement('div'); el.textContent = d.label;
            el.style.cssText = `position:absolute; ${d.css} display:flex; align-items:center; justify-content:center; font-weight:bold; border-radius:50%; pointer-events:none;`;
            dpadEl.appendChild(el); dpadDirs[d.id] = el;
        });
        let dpadPtr = null;
        function highlightDpad(up, down, left, right) {
            const t = getTheme(), map = { up, down, left, right };
            for (const k of ['up','down','left','right']) {
                dpadDirs[k].style.background = map[k] ? t.border : 'transparent';
                dpadDirs[k].style.color = map[k] ? t.activeText : t.text;
            }
        }
        function handleDpad(cx, cy) {
            const rect = dpadEl.getBoundingClientRect();
            const dx = cx - (rect.left + rect.width / 2), dy = cy - (rect.top + rect.height / 2);
            if (Math.hypot(dx, dy) < rect.width * 0.11) { highlightDpad(false,false,false,false); releaseAllArrows('touch'); return; }
            const a = Math.atan2(dy, dx) * (180 / Math.PI);
            const right = a > -67.5 && a < 67.5, down = a > 22.5 && a < 157.5, left = a > 112.5 || a < -112.5, up = a > -157.5 && a < -22.5;
            highlightDpad(up, down, left, right); setArrowState(up, down, left, right, 'touch');
        }
        function stopDpad() { dpadPtr = null; highlightDpad(false,false,false,false); releaseAllArrows('touch'); }
        dpadEl.addEventListener('pointerdown', (e) => { if (editMode) return; e.preventDefault(); e.stopPropagation(); dpadPtr = e.pointerId; try { dpadEl.setPointerCapture(e.pointerId); } catch(err){} handleDpad(e.clientX, e.clientY); }, { passive: false });
        dpadEl.addEventListener('pointermove', (e) => { if (editMode || dpadPtr !== e.pointerId) return; e.preventDefault(); e.stopPropagation(); handleDpad(e.clientX, e.clientY); }, { passive: false });
        dpadEl.addEventListener('pointerup', (e) => { if (dpadPtr === e.pointerId) { e.preventDefault(); e.stopPropagation(); stopDpad(); } }, { passive: false });
        dpadEl.addEventListener('pointercancel', (e) => { if (dpadPtr === e.pointerId) stopDpad(); }, { passive: false });

        padEl.appendChild(joystickEl);
        padEl.appendChild(dpadEl);
        attachFreedomDrag(padEl, 'PAD', selectForEdit);
        root.appendChild(padEl);

        // 2. ALL OTHER BUTTONS — EACH ONE COMPLETELY INDEPENDENT & DIRECTLY IN ROOT
        ITEM_DEFS.filter(d => d.type !== 'pad').forEach(def => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'cd-free-' + def.id;
            protectTouchElement(btn);
            btn.style.cssText = 'position:fixed; pointer-events:auto; touch-action:none; border-radius:50%; border-width:2px; border-style:solid; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; box-shadow:0 3px 10px rgba(0,0,0,0.75); padding:0; margin:0; outline:none; -webkit-tap-highlight-color:transparent; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; box-sizing:border-box; z-index:2147483645;';

            const iconWrap = document.createElement('span');
            iconWrap.style.cssText = 'display:flex; align-items:center; justify-content:center; pointer-events:none; line-height:1;';
            if (def.type === 'group') {
                iconWrap.textContent = String(def.num);
                iconWrap.style.fontWeight = '900';
            } else {
                iconWrap.innerHTML = makeSvgIcon(def.id, Math.round(def.baseSize * 0.44));
            }
            btn.appendChild(iconWrap);

            let lblEl = null;
            if (def.sub) {
                lblEl = document.createElement('span');
                lblEl.textContent = def.sub;
                lblEl.style.cssText = 'font-weight:800; line-height:1; letter-spacing:-0.2px; pointer-events:none; white-space:nowrap;';
                btn.appendChild(lblEl);
            }

            let variant = 'normal';
            if (def.type === 'desel') variant = 'desel';
            else if (def.type === 'hold') variant = 'hold';
            else if (def.type === 'setgrp') variant = 'setgrp';

            let isActiveFn = () => false;

            // Wire exact button behavior
            if (def.type === 'key') {
                btn.addEventListener('pointerdown', (e) => {
                    if (editMode) return;
                    e.preventDefault(); e.stopPropagation();
                    try { btn.setPointerCapture(e.pointerId); } catch (err) {}
                    applyBtnStyle(btn, true, variant);
                    sendKey('keydown', def.key, def.code, def.keyCode);
                }, { passive: false });
                const rel = (e) => {
                    if (editMode) return;
                    e.preventDefault(); e.stopPropagation();
                    applyBtnStyle(btn, false, variant);
                    sendKey('keyup', def.key, def.code, def.keyCode);
                };
                btn.addEventListener('pointerup', rel, { passive: false });
                btn.addEventListener('pointercancel', rel, { passive: false });
            } else if (def.type === 'mod') {
                if (def.id === 'CTRL') {
                    isActiveFn = () => modState.ctrl;
                    btn.addEventListener('pointerdown', (e) => {
                        if (editMode) return; e.preventDefault(); e.stopPropagation();
                        modState.ctrl = !modState.ctrl;
                        applyBtnStyle(btn, modState.ctrl, 'normal');
                        sendKey(modState.ctrl ? 'keydown' : 'keyup', 'Control', 'ControlLeft', 17);
                        showToast(modState.ctrl ? 'CTRL: បើក (បាញ់បង្ខំ / ចុចលេខដើម្បីចងក្រុម)' : 'CTRL: បិទ');
                    }, { passive: false });
                } else if (def.id === 'ALT') {
                    isActiveFn = () => modState.alt;
                    btn.addEventListener('pointerdown', (e) => {
                        if (editMode) return; e.preventDefault(); e.stopPropagation();
                        modState.alt = !modState.alt;
                        applyBtnStyle(btn, modState.alt, 'normal');
                        sendKey(modState.alt ? 'keydown' : 'keyup', 'Alt', 'AltLeft', 18);
                        showToast(modState.alt ? 'ALT: បើក (ជាន់កិន / បង្ខំដើរ)' : 'ALT: បិទ');
                    }, { passive: false });
                } else if (def.id === 'ATKM') {
                    isActiveFn = () => modState.atkMove;
                    btn.addEventListener('pointerdown', (e) => {
                        if (editMode) return; e.preventDefault(); e.stopPropagation();
                        modState.atkMove = !modState.atkMove;
                        applyBtnStyle(btn, modState.atkMove, 'normal');
                        sendKey(modState.atkMove ? 'keydown' : 'keyup', 'Control', 'ControlLeft', 17);
                        sendKey(modState.atkMove ? 'keydown' : 'keyup', 'Shift', 'ShiftLeft', 16);
                        showToast(modState.atkMove ? 'Attack Move: បើក' : 'Attack Move: បិទ');
                    }, { passive: false });
                } else if (def.id === 'SHFT') {
                    isActiveFn = () => modState.shift;
                    btn.addEventListener('pointerdown', (e) => {
                        if (editMode) return; e.preventDefault(); e.stopPropagation();
                        modState.shift = !modState.shift;
                        applyBtnStyle(btn, modState.shift, 'normal');
                        sendKey(modState.shift ? 'keydown' : 'keyup', 'Shift', 'ShiftLeft', 16);
                    }, { passive: false });
                }
            } else if (def.type === 'hold') {
                isActiveFn = () => holdCancelMode;
                btn.addEventListener('pointerdown', (e) => {
                    if (editMode) return; e.preventDefault(); e.stopPropagation();
                    setHoldCancelMode(!holdCancelMode);
                }, { passive: false });
            } else if (def.type === 'setgrp') {
                isActiveFn = () => setGroupMode;
                btn.addEventListener('pointerdown', (e) => {
                    if (editMode) return; e.preventDefault(); e.stopPropagation();
                    setGroupAssignMode(!setGroupMode);
                }, { passive: false });
            } else if (def.type === 'desel') {
                btn.addEventListener('pointerdown', (e) => {
                    if (editMode) return; e.preventDefault(); e.stopPropagation();
                    applyBtnStyle(btn, true, 'desel');
                    if (holdCancelMode) setHoldCancelMode(false);
                    if (setGroupMode) setGroupAssignMode(false);
                    triggerRightClickDeselect();
                    if (modState.atkMove) {
                        modState.atkMove = false;
                        if (freeBtnMap.ATKM) applyBtnStyle(freeBtnMap.ATKM.btn, false, 'normal');
                        sendKey('keyup', 'Control', 'ControlLeft', 17);
                        sendKey('keyup', 'Shift', 'ShiftLeft', 16);
                    }
                }, { passive: false });
                const relDes = (e) => { if (editMode) return; e.preventDefault(); e.stopPropagation(); applyBtnStyle(btn, false, 'desel'); };
                btn.addEventListener('pointerup', relDes, { passive: false });
                btn.addEventListener('pointercancel', relDes, { passive: false });
            } else if (def.type === 'group') {
                // FIXED CONTROL GROUP BUTTON:
                // 1) If SETGRP or CTRL is ON -> Instant 1-tap Assign!
                // 2) Hold >= 380ms -> Instant Long-Press Assign (with pointer capture, never cancelled by iPad Safari!)
                // 3) Short tap -> Clean Select group (Double-tap centers camera automatically in RA2)
                let pressTimer = null;
                let didAssign = false;
                let activePtr = null;

                btn.addEventListener('pointerdown', (e) => {
                    if (editMode) return;
                    e.preventDefault(); e.stopPropagation();
                    activePtr = e.pointerId;
                    try { btn.setPointerCapture(e.pointerId); } catch (err) {}
                    didAssign = false;
                    applyBtnStyle(btn, true, 'normal');

                    if (setGroupMode || modState.ctrl) {
                        didAssign = true;
                        assignControlGroup(def.num);
                        showTapRipple(e.clientX, e.clientY, '#69f0ae');
                        if (setGroupMode) setGroupAssignMode(false);
                        return;
                    }

                    pressTimer = setTimeout(() => {
                        pressTimer = null;
                        didAssign = true;
                        assignControlGroup(def.num);
                        const r = btn.getBoundingClientRect();
                        showTapRipple(r.left + r.width / 2, r.top + r.height / 2, '#69f0ae');
                    }, 380);
                }, { passive: false });

                const endGroup = (e) => {
                    if (editMode || activePtr !== e.pointerId) return;
                    activePtr = null;
                    e.preventDefault(); e.stopPropagation();
                    if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
                    applyBtnStyle(btn, false, 'normal');
                    if (!didAssign) {
                        selectControlGroup(def.num);
                    }
                };
                btn.addEventListener('pointerup', endGroup, { passive: false });
                btn.addEventListener('pointercancel', endGroup, { passive: false });
            }

            attachFreedomDrag(btn, def.id, selectForEdit);
            root.appendChild(btn);

            freeBtnMap[def.id] = { def, btn, iconWrap, lblEl, variant, isActive: isActiveFn };
        });

        // ===== LIVE FLOATING FREEDOM INSPECTOR BAR =====
        const inspectorBar = document.createElement('div');
        inspectorBar.style.cssText = 'position:fixed; bottom:14px; left:50%; transform:translateX(-50%); width:355px; max-width:94vw; border-width:2px; border-style:solid; border-radius:14px; padding:10px 12px; color:#fff; display:none; flex-direction:column; gap:7px; pointer-events:auto; z-index:2147483647; box-shadow:0 8px 28px rgba(0,0,0,0.92); font-size:12px;';
        inspectorBar.addEventListener('pointerdown', (e) => e.stopPropagation());

        const inspHead = document.createElement('div');
        inspHead.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:6px;';
        const inspTitle = document.createElement('strong');
        inspTitle.style.cssText = 'font-size:12px; display:flex; align-items:center; gap:6px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;';
        const inspActions = document.createElement('div');
        inspActions.style.cssText = 'display:flex; gap:5px; flex-shrink:0;';

        const inspFlipBtn = document.createElement('button');
        inspFlipBtn.type = 'button'; inspFlipBtn.textContent = '⇅';
        inspFlipBtn.style.cssText = 'padding:3px 7px; border-radius:7px; border-width:1px; border-style:solid; font-size:11px; font-weight:bold;';
        const inspHideBtn = document.createElement('button');
        inspHideBtn.type = 'button'; inspHideBtn.textContent = 'លាក់';
        inspHideBtn.style.cssText = 'padding:3px 7px; border-radius:7px; border-width:1px; border-style:solid; font-size:11px; font-weight:bold;';
        const inspResetBtn = document.createElement('button');
        inspResetBtn.type = 'button'; inspResetBtn.textContent = '↺ ដើម';
        inspResetBtn.style.cssText = 'padding:3px 7px; border-radius:7px; border-width:1px; border-style:solid; font-size:11px; font-weight:bold;';
        const inspCloseBtn = document.createElement('button');
        inspCloseBtn.type = 'button'; inspCloseBtn.textContent = '✕';
        inspCloseBtn.style.cssText = 'background:transparent; border:none; font-size:15px; font-weight:bold; padding:0 4px;';

        inspActions.appendChild(inspFlipBtn); inspActions.appendChild(inspHideBtn); inspActions.appendChild(inspResetBtn); inspActions.appendChild(inspCloseBtn);
        inspHead.appendChild(inspTitle); inspHead.appendChild(inspActions);

        const inspSizeRow = document.createElement('div');
        const inspSizeLbl = document.createElement('div'); inspSizeLbl.style.cssText = 'display:flex; justify-content:space-between; font-size:11.5px;';
        const inspSizeInp = document.createElement('input');
        inspSizeInp.type = 'range'; inspSizeInp.min = '0.55'; inspSizeInp.max = '1.85'; inspSizeInp.step = '0.05'; inspSizeInp.style.cssText = 'width:100%;';
        inspSizeRow.appendChild(inspSizeLbl); inspSizeRow.appendChild(inspSizeInp);

        const inspOpRow = document.createElement('div');
        const inspOpLbl = document.createElement('div'); inspOpLbl.style.cssText = 'display:flex; justify-content:space-between; font-size:11.5px;';
        const inspOpInp = document.createElement('input');
        inspOpInp.type = 'range'; inspOpInp.min = '0.15'; inspOpInp.max = '1.0'; inspOpInp.step = '0.05'; inspOpInp.style.cssText = 'width:100%;';
        inspOpRow.appendChild(inspOpLbl); inspOpRow.appendChild(inspOpInp);

        inspectorBar.appendChild(inspHead);
        inspectorBar.appendChild(inspSizeRow);
        inspectorBar.appendChild(inspOpRow);

        inspSizeInp.addEventListener('input', () => {
            if (!selectedEditId || !settings.items[selectedEditId]) return;
            settings.items[selectedEditId].scale = parseFloat(inspSizeInp.value);
            saveSettings(); syncUI();
        });
        inspOpInp.addEventListener('input', () => {
            if (!selectedEditId || !settings.items[selectedEditId]) return;
            settings.items[selectedEditId].opacity = parseFloat(inspOpInp.value);
            saveSettings(); syncUI();
        });
        inspFlipBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            settings.inspectorAtTop = !settings.inspectorAtTop;
            saveSettings(); syncUI();
        });
        inspHideBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            if (!selectedEditId || !settings.items[selectedEditId]) return;
            settings.items[selectedEditId].enabled = false;
            selectedEditId = null;
            saveSettings(); syncUI();
            showToast('បានលាក់ប៊ូតុង (អាចបើកវិញក្នុង ⚙️ → ប៊ូតុង)');
        });
        inspResetBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            if (!selectedEditId || !settings.items[selectedEditId]) return;
            const def = ITEM_DEFS.find(d => d.id === selectedEditId);
            settings.items[selectedEditId].scale = 1.0;
            settings.items[selectedEditId].opacity = null;
            if (def) { settings.items[selectedEditId].rx = def.rx; settings.items[selectedEditId].ry = def.ry; }
            saveSettings(); syncUI();
        });
        inspCloseBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); selectedEditId = null; syncUI(); });

        // ===== TOP-LEFT TOOLBAR (⚙️ | 👁 | 🕹 Pad Toggle | ✋ Freedom Layout | 🎮 PS4 | Edit Controls) =====
        const topBar = document.createElement('div');
        topBar.style.cssText = 'position:fixed; top:10px; left:12px; display:flex; gap:7px; align-items:center; pointer-events:none; z-index:2147483647;';

        const settingsBtn = createToolbarButton({
            text: '⚙️',
            onClick: () => {
                const open = settingsModal.style.display !== 'flex';
                settingsModal.style.display = open ? 'flex' : 'none';
                if (!open && calibrateGridMode) { calibrateGridMode = false; renderCalibGrid(); }
            }
        });

        const eyeBtn = createToolbarButton({
            text: '👁',
            onClick: () => {
                settings.hudVisible = !settings.hudVisible;
                if (!settings.hudVisible) { if (holdCancelMode) setHoldCancelMode(false); if (setGroupMode) setGroupAssignMode(false); }
                saveSettings(); syncUI();
            }
        });

        const padQuickBtn = createToolbarButton({
            iconId: 'PAD',
            isActive: () => isPadVisibleNow(),
            onClick: () => togglePadQuick()
        });

        const freedomBtn = createToolbarButton({
            iconId: 'MOVE',
            isActive: () => editMode,
            onClick: () => {
                editMode = !editMode;
                selectedEditId = null;
                if (editMode) {
                    releaseAllArrows('touch');
                    if (holdCancelMode) setHoldCancelMode(false);
                    settings.hudVisible = true;
                    settingsModal.style.display = 'none';
                    showToast('✋ Freedom Layout៖ អូសប៊ូតុងណាមួយដាក់ទីណាក៏បាន (ចុចដើម្បីកែទំហំ)', 2500);
                } else {
                    saveSettings();
                    showToast('✓ បានរក្សាទុកទីតាំងប៊ូតុងទាំងអស់!');
                }
                syncUI();
            }
        });

        gpBadgeEl = document.createElement('div');
        gpBadgeEl.textContent = '🎮 PS4';
        gpBadgeEl.style.cssText = 'display:none; align-items:center; padding:4px 9px; border-radius:14px; background:rgba(0,120,55,0.9); border:1.5px solid #69f0ae; color:#fff; font-size:11px; font-weight:800; box-shadow:0 2px 8px rgba(0,0,0,0.7);';

        const snapBtn = document.createElement('button');
        snapBtn.type = 'button';
        snapBtn.style.cssText = 'display:none; pointer-events:auto; touch-action:none; height:34px; padding:0 11px; border-radius:17px; border-width:1.5px; border-style:solid; font-weight:800; font-size:11.5px; box-shadow:0 3px 10px rgba(0,0,0,0.75);';
        snapBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            settings.snapGrid = !settings.snapGrid;
            saveSettings(); syncUI();
        }, { passive: false });

        const doneEditBtn = document.createElement('button');
        doneEditBtn.type = 'button'; doneEditBtn.textContent = '✓ រក្សាទុក (Done)';
        doneEditBtn.style.cssText = 'display:none; pointer-events:auto; touch-action:none; height:34px; padding:0 13px; border-radius:17px; border:2px solid #fff; font-weight:800; font-size:12px; box-shadow:0 3px 12px rgba(0,0,0,0.8);';
        doneEditBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            editMode = false; selectedEditId = null;
            saveSettings(); syncUI(); showToast('✓ បានរក្សាទុក Freedom Layout!');
        }, { passive: false });

        topBar.appendChild(settingsBtn);
        topBar.appendChild(eyeBtn);
        topBar.appendChild(padQuickBtn);
        topBar.appendChild(freedomBtn);
        topBar.appendChild(gpBadgeEl);
        topBar.appendChild(snapBtn);
        topBar.appendChild(doneEditBtn);

        // ===== SETTINGS MODAL (5 Tabs: ប៊ូតុង | 🎮 PS4 | 🌈 ទិញ | ទូទៅ | ពណ៌) =====
        const settingsModal = document.createElement('div');
        settingsModal.id = 'cd-settings-modal';
        settingsModal.style.cssText = 'position:fixed; top:56px; left:12px; width:365px; max-width:94vw; max-height:82vh; border-width:2px; border-style:solid; border-radius:14px; padding:12px; color:#fff; display:none; flex-direction:column; gap:9px; pointer-events:auto; box-shadow:0 10px 30px rgba(0,0,0,0.92); font-size:12px; z-index:2147483647;';

        const modalHead = document.createElement('div');
        modalHead.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding-bottom:6px; border-bottom:1px solid rgba(255,255,255,0.2);';
        const modalTitle = document.createElement('strong');
        modalTitle.style.cssText = 'font-size:13.5px;';
        modalTitle.textContent = '⚙️ Freedom Custom HUD v8.0';
        const closeModalBtn = document.createElement('button');
        closeModalBtn.textContent = '✕';
        closeModalBtn.style.cssText = 'background:transparent; border:none; font-size:16px; font-weight:bold; padding:2px 6px;';
        closeModalBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            settingsModal.style.display = 'none';
            if (calibrateGridMode) { calibrateGridMode = false; renderCalibGrid(); }
        });
        modalHead.appendChild(modalTitle); modalHead.appendChild(closeModalBtn);
        settingsModal.appendChild(modalHead);

        let activeTab = 'buttons';
        let expandedBtnId = null;
        const tabBar = document.createElement('div');
        tabBar.style.cssText = 'display:flex; gap:4px;';
        const tabBtns = {}, tabPanels = {};
        [['buttons','🎛 ប៊ូតុង'],['gamepad','🎮 PS4'],['shop','🌈 ទិញ'],['general','ទូទៅ'],['themes','ពណ៌']].forEach(([key, label]) => {
            const tb = document.createElement('button'); tb.type = 'button'; tb.textContent = label;
            tb.style.cssText = 'flex:1; padding:6px 2px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:800; font-size:11px;';
            tb.addEventListener('pointerdown', (e) => {
                e.preventDefault(); e.stopPropagation(); activeTab = key;
                if (key !== 'shop' && calibrateGridMode) { calibrateGridMode = false; renderCalibGrid(); }
                syncUI();
            });
            tabBar.appendChild(tb); tabBtns[key] = tb;
            const panel = document.createElement('div');
            panel.style.cssText = 'display:none; flex-direction:column; gap:8px; overflow-y:auto; max-height:60vh; padding-right:2px;';
            tabPanels[key] = panel;
        });
        settingsModal.appendChild(tabBar);
        Object.values(tabPanels).forEach(p => settingsModal.appendChild(p));

        // --- TAB 1: FLAT PER-BUTTON CUSTOMIZER (NO FORCED GROUPING) ---
        const btnTopNote = document.createElement('div');
        btnTopNote.style.cssText = 'font-size:11px; opacity:0.88; background:rgba(255,255,255,0.07); padding:6px 8px; border-radius:8px; line-height:1.38;';
        btnTopNote.innerHTML = '✋ <b>Freedom Layout៖</b> គ្រប់ប៊ូតុងទាំង ៣៦ អាចអូសដាក់ទីណាក៏បានដោយសេរី! ចុច <b>🎚</b> ដើម្បីកែទំហំ/ភាពច្បាស់ប៊ូតុងនីមួយៗ។';
        tabPanels.buttons.appendChild(btnTopNote);

        const btnQuickRow = document.createElement('div'); btnQuickRow.style.cssText = 'display:flex; gap:5px;';
        const showAllB = document.createElement('button'); showAllB.type = 'button'; showAllB.textContent = 'បើកទាំងអស់';
        const minimalB = document.createElement('button'); minimalB.type = 'button'; minimalB.textContent = 'តែសំខាន់ៗ';
        const labelToggleB = document.createElement('button'); labelToggleB.type = 'button';
        [showAllB, minimalB, labelToggleB].forEach(b => { b.style.cssText = 'flex:1; padding:6px 3px; border-radius:7px; border-width:1px; border-style:solid; font-weight:bold; font-size:11px;'; });
        showAllB.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); ITEM_DEFS.forEach(d => { settings.items[d.id].enabled = true; }); saveSettings(); syncUI(); });
        minimalB.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            const ess = new Set(['PAD','DEP','STP','ALL','HOM','CTRL','ATKM','HOLDCNL','DESEL','SETGRP','G1','G2','G3','G4','G5']);
            ITEM_DEFS.forEach(d => { settings.items[d.id].enabled = ess.has(d.id); });
            saveSettings(); syncUI();
        });
        labelToggleB.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); settings.showLabels = !settings.showLabels; saveSettings(); syncUI(); });
        btnQuickRow.appendChild(showAllB); btnQuickRow.appendChild(minimalB); btnQuickRow.appendChild(labelToggleB);
        tabPanels.buttons.appendChild(btnQuickRow);

        const perBtnRows = {};
        const perBtnList = document.createElement('div'); perBtnList.style.cssText = 'display:flex; flex-direction:column; gap:5px;';

        ITEM_DEFS.forEach(def => {
            const card = document.createElement('div');
            card.style.cssText = 'border-radius:9px; border-width:1px; border-style:solid; padding:6px 8px; display:flex; flex-direction:column; gap:6px;';
            const rowTop = document.createElement('div'); rowTop.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:6px;';
            const leftToggle = document.createElement('button'); leftToggle.type = 'button';
            leftToggle.style.cssText = 'flex:1; display:flex; align-items:center; gap:7px; background:transparent; border:none; padding:0; text-align:left; font-size:11.5px; font-weight:700; color:inherit;';
            leftToggle.addEventListener('pointerdown', (e) => {
                e.preventDefault(); e.stopPropagation();
                settings.items[def.id].enabled = !settings.items[def.id].enabled;
                if (def.id === 'HOLDCNL' && !settings.items.HOLDCNL.enabled && holdCancelMode) setHoldCancelMode(false);
                if (def.id === 'SETGRP' && !settings.items.SETGRP.enabled && setGroupMode) setGroupAssignMode(false);
                saveSettings(); syncUI();
            });
            const badgeInfo = document.createElement('span'); badgeInfo.style.cssText = 'font-size:10px; opacity:0.75; white-space:nowrap;';
            const expandBtn = document.createElement('button'); expandBtn.type = 'button'; expandBtn.textContent = '🎚';
            expandBtn.style.cssText = 'padding:3px 7px; border-radius:6px; border-width:1px; border-style:solid; font-size:12px;';
            expandBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); expandedBtnId = expandedBtnId === def.id ? null : def.id; syncUI(); });

            rowTop.appendChild(leftToggle); rowTop.appendChild(badgeInfo); rowTop.appendChild(expandBtn);

            const drawer = document.createElement('div');
            drawer.style.cssText = 'display:none; flex-direction:column; gap:6px; padding-top:5px; border-top:1px solid rgba(255,255,255,0.16);';
            const szLbl = document.createElement('div'); szLbl.style.cssText = 'display:flex; justify-content:space-between; font-size:11px;';
            const szInp = document.createElement('input'); szInp.type = 'range'; szInp.min = '0.55'; szInp.max = '1.85'; szInp.step = '0.05'; szInp.style.cssText = 'width:100%;';
            szInp.addEventListener('input', () => { settings.items[def.id].scale = parseFloat(szInp.value); saveSettings(); syncUI(); });

            const opLbl = document.createElement('div'); opLbl.style.cssText = 'display:flex; justify-content:space-between; font-size:11px;';
            const opInp = document.createElement('input'); opInp.type = 'range'; opInp.min = '0.15'; opInp.max = '1.0'; opInp.step = '0.05'; opInp.style.cssText = 'width:100%;';
            opInp.addEventListener('input', () => { settings.items[def.id].opacity = parseFloat(opInp.value); saveSettings(); syncUI(); });

            const resetSingle = document.createElement('button'); resetSingle.type = 'button'; resetSingle.textContent = '↺ ទីតាំង & ទំហំដើមវិញ';
            resetSingle.style.cssText = 'padding:4px 8px; border-radius:6px; border-width:1px; border-style:solid; font-size:10.5px; font-weight:bold; align-self:flex-end;';
            resetSingle.addEventListener('pointerdown', (e) => {
                e.preventDefault(); e.stopPropagation();
                settings.items[def.id] = { enabled: true, scale: 1.0, opacity: null, rx: def.rx, ry: def.ry };
                saveSettings(); syncUI();
            });

            drawer.appendChild(szLbl); drawer.appendChild(szInp); drawer.appendChild(opLbl); drawer.appendChild(opInp); drawer.appendChild(resetSingle);
            card.appendChild(rowTop); card.appendChild(drawer);
            perBtnList.appendChild(card);
            perBtnRows[def.id] = { def, card, leftToggle, badgeInfo, expandBtn, drawer, szLbl, szInp, opLbl, opInp, resetSingle };
        });
        tabPanels.buttons.appendChild(perBtnList);

        // --- TAB 2: GAMEPAD (PS4) ---
        gpStatusEl = document.createElement('div');
        gpStatusEl.style.cssText = 'padding:8px 10px; border-radius:9px; background:rgba(255,255,255,0.08); font-size:11.5px; line-height:1.35;';
        tabPanels.gamepad.appendChild(gpStatusEl);

        const gpEnableBtn = document.createElement('button'); gpEnableBtn.type = 'button';
        gpEnableBtn.style.cssText = 'padding:8px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:bold; font-size:12px;';
        gpEnableBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            settings.gamepad.enabled = !settings.gamepad.enabled;
            if (!settings.gamepad.enabled) { releaseAllArrows('gamepad'); setShopActive(false, true); }
            saveSettings(); syncUI(); updateGamepadStatusUI();
        });
        tabPanels.gamepad.appendChild(gpEnableBtn);

        const gpPadAutoHideBtn = document.createElement('button'); gpPadAutoHideBtn.type = 'button';
        gpPadAutoHideBtn.style.cssText = 'padding:8px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:bold; font-size:11px;';
        gpPadAutoHideBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            settings.gamepad.hidePadWhenConnected = !settings.gamepad.hidePadWhenConnected;
            controllerPadOverride = null; saveSettings(); syncUI();
        });
        tabPanels.gamepad.appendChild(gpPadAutoHideBtn);

        const gpPadNowBtn = document.createElement('button'); gpPadNowBtn.type = 'button';
        gpPadNowBtn.style.cssText = 'padding:8px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:800; font-size:11.5px;';
        gpPadNowBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); togglePadQuick(); });
        tabPanels.gamepad.appendChild(gpPadNowBtn);

        const gpStickBtn = document.createElement('button'); gpStickBtn.type = 'button';
        gpStickBtn.style.cssText = 'padding:7px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:bold; font-size:11px;';
        gpStickBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); settings.gamepad.swapSticks = !settings.gamepad.swapSticks; saveSettings(); syncUI(); });
        tabPanels.gamepad.appendChild(gpStickBtn);

        const gpAutoHideBtn = document.createElement('button'); gpAutoHideBtn.type = 'button';
        gpAutoHideBtn.style.cssText = 'padding:7px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:bold; font-size:11px;';
        gpAutoHideBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); settings.gamepad.autoHideTouch = !settings.gamepad.autoHideTouch; saveSettings(); syncUI(); });
        tabPanels.gamepad.appendChild(gpAutoHideBtn);

        const gpSpeedWrap = document.createElement('div');
        const gpSpeedLabel = document.createElement('div'); gpSpeedLabel.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:2px;';
        const gpSpeedInput = document.createElement('input'); gpSpeedInput.type = 'range'; gpSpeedInput.min = '6'; gpSpeedInput.max = '26'; gpSpeedInput.step = '1';
        gpSpeedInput.value = String(settings.gamepad.cursorSpeed); gpSpeedInput.style.cssText = 'width:100%;';
        gpSpeedInput.addEventListener('input', () => { settings.gamepad.cursorSpeed = parseInt(gpSpeedInput.value, 10); saveSettings(); syncUI(); });
        gpSpeedWrap.appendChild(gpSpeedLabel); gpSpeedWrap.appendChild(gpSpeedInput);
        tabPanels.gamepad.appendChild(gpSpeedWrap);

        const gpDzWrap = document.createElement('div');
        const gpDzLabel = document.createElement('div'); gpDzLabel.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:2px;';
        const gpDzInput = document.createElement('input'); gpDzInput.type = 'range'; gpDzInput.min = '0.08'; gpDzInput.max = '0.35'; gpDzInput.step = '0.02';
        gpDzInput.value = String(settings.gamepad.deadzone); gpDzInput.style.cssText = 'width:100%;';
        gpDzInput.addEventListener('input', () => { settings.gamepad.deadzone = parseFloat(gpDzInput.value); saveSettings(); syncUI(); });
        gpDzWrap.appendChild(gpDzLabel); gpDzWrap.appendChild(gpDzInput);
        tabPanels.gamepad.appendChild(gpDzWrap);

        const gpMapBox = document.createElement('div');
        gpMapBox.style.cssText = 'font-size:11px; line-height:1.45; opacity:0.92; background:rgba(0,0,0,0.34); padding:8px; border-radius:8px;';
        gpMapBox.innerHTML = [
            '<b>🌈 R2:</b> បើក/បិទ ស៊ុម Rainbow ទិញ (✕ ទិញ | ○ ផ្អាក/លុប | □ ដាក់ផ្ទះ)',
            '<b>🕹 L1 + Touchpad:</b> បើក/បិទ Joystick/D-Pad លើអេក្រង់',
            '<b>👁 Touchpad:</b> លាក់/បង្ហាញប៊ូតុងអេក្រង់ទាំងអស់',
            '<b>✕ / ○-L2:</b> ចុចឆ្វេង-អូសប្រអប់ / ចុចស្តាំ-ដោះទ័ព',
            '<b>L1 + D-Pad:</b> ក្រុម 1–4 (ចុចជាប់ 0.4s ដើម្បីចងក្រុម)',
            '<b>L1 + ✕ / L1 + L2:</b> ដើរបាញ់ (Attack Move) / បាញ់បង្ខំ',
            '<b>□ / △ / R1:</b> បើក D / ឈប់ S / ដូចគ្នា T (+L1: X / G / P)'
        ].join('<br>');
        tabPanels.gamepad.appendChild(gpMapBox);

        // --- TAB 3: RAINBOW SHOP ---
        const shopDesc = document.createElement('div');
        shopDesc.style.cssText = 'font-size:11.5px; line-height:1.4; background:rgba(255,255,255,0.08); padding:8px; border-radius:8px;';
        shopDesc.innerHTML = '🌈 <b>ស៊ុម Rainbow ទិញផ្ទះ/ទ័ព (R2):</b> បើកស៊ុមសារ៉េ ដើម្បីតម្រឹមប្រអប់ឱ្យចំរូបទិញខាងស្តាំ។';
        tabPanels.shop.appendChild(shopDesc);

        const calibToggleBtn = document.createElement('button'); calibToggleBtn.type = 'button';
        calibToggleBtn.style.cssText = 'padding:8px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:800; font-size:12px;';
        calibToggleBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); calibrateGridMode = !calibrateGridMode; renderCalibGrid(); syncUI(); });
        tabPanels.shop.appendChild(calibToggleBtn);

        const r2ModeBtn = document.createElement('button'); r2ModeBtn.type = 'button';
        r2ModeBtn.style.cssText = 'padding:7px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:bold; font-size:11.5px;';
        r2ModeBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); settings.gamepad.r2HoldMode = !settings.gamepad.r2HoldMode; saveSettings(); syncUI(); });
        tabPanels.shop.appendChild(r2ModeBtn);

        function makeShopSlider(labelTxt, prop, min, max, step, unit) {
            const w = document.createElement('div');
            const lbl = document.createElement('div'); lbl.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:2px; font-size:11.5px;';
            const inp = document.createElement('input'); inp.type = 'range'; inp.min = String(min); inp.max = String(max); inp.step = String(step);
            inp.value = String(settings.shopGrid[prop]); inp.style.cssText = 'width:100%;';
            inp.addEventListener('input', () => {
                settings.shopGrid[prop] = parseInt(inp.value, 10); saveSettings();
                if (!calibrateGridMode) calibrateGridMode = true;
                renderCalibGrid(); syncUI();
            });
            w.appendChild(lbl); w.appendChild(inp); tabPanels.shop.appendChild(w);
            return { lbl, inp, labelTxt, prop, unit };
        }
        const shopSliders = [
            makeShopSlider('ទីតាំងពីលើ (Top Y)', 'topPx', 80, 420, 2, 'px'),
            makeShopSlider('គម្លាតពីស្តាំ (Right X)', 'rightPx', 0, 120, 1, 'px'),
            makeShopSlider('ទទឹងប្រអប់ (Width)', 'cellW', 36, 95, 1, 'px'),
            makeShopSlider('កម្ពស់ប្រអប់ (Height)', 'cellH', 30, 80, 1, 'px'),
            makeShopSlider('គម្លាតជួរ (Gap Y)', 'gapY', 0, 16, 1, 'px'),
            makeShopSlider('ចំនួនជួរសរុប (Rows)', 'rows', 4, 14, 1, ' ជួរ')
        ];
        const shopResetBtn = document.createElement('button'); shopResetBtn.type = 'button'; shopResetBtn.textContent = '↺ សារ៉េស៊ុមទិញដូចដើមវិញ';
        shopResetBtn.style.cssText = 'padding:7px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:bold; font-size:11.5px;';
        shopResetBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            settings.shopGrid = JSON.parse(JSON.stringify(defaultSettings.shopGrid));
            shopSliders.forEach(s => { s.inp.value = String(settings.shopGrid[s.prop]); });
            saveSettings(); renderCalibGrid(); syncUI(); showToast('បានកំណត់ស៊ុមទិញដូចដើមវិញ!');
        });
        tabPanels.shop.appendChild(shopResetBtn);

        // --- TAB 4: GENERAL ---
        const padTitle = document.createElement('div'); padTitle.style.cssText = 'font-weight:bold; margin-bottom:4px;';
        padTitle.textContent = 'របៀបអូសផែនទីលើអេក្រង់ (D-Pad / Joystick):';
        const padRow = document.createElement('div'); padRow.style.cssText = 'display:flex; gap:6px;';
        const padModeBtns = {};
        [['joystick','Joystick'],['dpad','D-Pad'],['off','បិទ (Off)']].forEach(([mode,label]) => {
            const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
            b.style.cssText = 'flex:1; padding:7px 4px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:bold; font-size:12px;';
            b.addEventListener('pointerdown', (e) => {
                e.preventDefault(); e.stopPropagation(); releaseAllArrows('touch');
                settings.padMode = mode;
                if (mode !== 'off') { settings.lastActivePadMode = mode; settings.items.PAD.enabled = true; if (gpState.connected) controllerPadOverride = true; }
                else if (gpState.connected) controllerPadOverride = false;
                saveSettings(); syncUI();
            });
            padRow.appendChild(b); padModeBtns[mode] = b;
        });
        const padSec = document.createElement('div'); padSec.appendChild(padTitle); padSec.appendChild(padRow);
        tabPanels.general.appendChild(padSec);

        const scaleWrap = document.createElement('div');
        const scaleLabel = document.createElement('div'); scaleLabel.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:3px;';
        const scaleInput = document.createElement('input'); scaleInput.type = 'range'; scaleInput.min = '0.7'; scaleInput.max = '1.35'; scaleInput.step = '0.05';
        scaleInput.value = String(settings.scale); scaleInput.style.cssText = 'width:100%;';
        scaleInput.addEventListener('input', () => { settings.scale = parseFloat(scaleInput.value); saveSettings(); syncUI(); });
        scaleWrap.appendChild(scaleLabel); scaleWrap.appendChild(scaleInput);
        tabPanels.general.appendChild(scaleWrap);

        const opWrap = document.createElement('div');
        const opLabel = document.createElement('div'); opLabel.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:3px;';
        const opInput = document.createElement('input'); opInput.type = 'range'; opInput.min = '0.2'; opInput.max = '1.0'; opInput.step = '0.05';
        opInput.value = String(settings.opacity); opInput.style.cssText = 'width:100%;';
        opInput.addEventListener('input', () => { settings.opacity = parseFloat(opInput.value); saveSettings(); syncUI(); });
        opWrap.appendChild(opLabel); opWrap.appendChild(opInput);
        tabPanels.general.appendChild(opWrap);

        const footerRow = document.createElement('div'); footerRow.style.cssText = 'display:flex; gap:8px; margin-top:2px;';
        const editBtn = document.createElement('button'); editBtn.type = 'button'; editBtn.textContent = '✋ Freedom Custom Layout';
        editBtn.style.cssText = 'flex:1.5; padding:9px 6px; border-radius:8px; border:none; font-weight:800; font-size:11.5px;';
        editBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation(); releaseAllArrows('touch');
            if (holdCancelMode) setHoldCancelMode(false);
            editMode = true; selectedEditId = null; settings.hudVisible = true; settingsModal.style.display = 'none';
            syncUI(); showToast('✋ អូសប៊ូតុងណាមួយដាក់ទីណាក៏បាន — ចុចដើម្បីកែទំហំ/ភាពច្បាស់', 2600);
        });
        const resetBtn = document.createElement('button'); resetBtn.type = 'button'; resetBtn.textContent = '↺ ដើមវិញ';
        resetBtn.style.cssText = 'flex:0.7; padding:9px 6px; border-radius:8px; border-width:1.5px; border-style:solid; font-weight:bold; font-size:11.5px;';
        resetBtn.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation(); releaseAllArrows();
            if (holdCancelMode) setHoldCancelMode(false);
            if (setGroupMode) setGroupAssignMode(false);
            controllerPadOverride = null; selectedEditId = null;
            settings = JSON.parse(JSON.stringify(defaultSettings));
            scaleInput.value = String(settings.scale); opInput.value = String(settings.opacity);
            gpSpeedInput.value = String(settings.gamepad.cursorSpeed); gpDzInput.value = String(settings.gamepad.deadzone);
            shopSliders.forEach(s => { s.inp.value = String(settings.shopGrid[s.prop]); });
            saveSettings(); renderCalibGrid(); syncUI(); updateGamepadStatusUI();
            showToast('បានកំណត់ទាំងអស់ដូចដើមវិញ!');
        });
        footerRow.appendChild(editBtn); footerRow.appendChild(resetBtn);
        tabPanels.general.appendChild(footerRow);

        const groupTip = document.createElement('div');
        groupTip.style.cssText = 'font-size:11px; opacity:0.86; line-height:1.4; border-top:1px solid rgba(255,255,255,0.16); padding-top:6px;';
        groupTip.innerHTML = '🔗 <b>របៀបចងក្រុមទ័ព (3 វិធីងាយៗ)៖</b><br>1. ចុចលេខ 1–0 ឱ្យជាប់ 0.4 វិនាទី<br>2. ចុចប៊ូតុង <b>ចងក្រុម (🔗)</b> រួចចុចលេខ 1–0<br>3. បើក <b>CTRL</b> រួចចុចលេខ 1–0';
        tabPanels.general.appendChild(groupTip);

        // --- TAB 5: THEMES ---
        const themeBtns = {};
        Object.entries(THEMES).forEach(([key, th]) => {
            const tb = document.createElement('button'); tb.type = 'button';
            tb.style.cssText = 'display:flex; align-items:center; gap:10px; padding:9px 10px; border-radius:10px; border-width:2px; border-style:solid; font-weight:700; font-size:12.5px; text-align:left;';
            const sw = document.createElement('span'); sw.style.cssText = `width:18px; height:18px; border-radius:50%; background:${th.swatch}; border:2px solid ${th.border}; flex-shrink:0;`;
            const lbl = document.createElement('span'); lbl.textContent = th.name;
            tb.appendChild(sw); tb.appendChild(lbl);
            tb.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); settings.theme = key; saveSettings(); syncUI(); });
            tabPanels.themes.appendChild(tb); themeBtns[key] = tb;
        });

        settingsModal.addEventListener('pointerdown', (e) => e.stopPropagation());

        root.appendChild(snapGridOverlay);
        root.appendChild(rclickOverlay);
        root.appendChild(calibOverlayEl);
        root.appendChild(topBar);
        root.appendChild(settingsModal);
        root.appendChild(inspectorBar);
        root.appendChild(shopFrameEl);
        root.appendChild(shopHintEl);
        root.appendChild(gpCursorEl);

        function syncUI() {
            const t = getTheme(), vis = settings.hudVisible;

            snapGridOverlay.style.display = (editMode && settings.snapGrid) ? 'block' : 'none';
            snapBtn.style.display = editMode ? 'block' : 'none';
            snapBtn.textContent = settings.snapGrid ? '🧲 Grid: ON' : '🧲 Grid: OFF';
            snapBtn.style.background = settings.snapGrid ? t.border : t.accentBtnBg;
            snapBtn.style.color = settings.snapGrid ? t.activeText : t.accentText;
            snapBtn.style.borderColor = t.border;

            doneEditBtn.style.display = editMode ? 'block' : 'none';
            doneEditBtn.style.background = t.border; doneEditBtn.style.color = t.activeText;

            // Toolbar buttons
            toolbarBtns.forEach(tb => {
                applyBtnStyle(tb.btn, tb.isActive(), 'normal');
                tb.btn.style.opacity = (tb.btn === eyeBtn && !vis) ? '0.45' : '0.92';
            });

            // Sync Independent PAD (Joystick / D-Pad)
            const padCfg = getItemCfg('PAD');
            const padPx = Math.max(72, Math.round(130 * settings.scale * padCfg.scale));
            const padShown = isPadVisibleNow();
            padEl.style.display = padShown ? 'block' : 'none';
            padEl.style.width = padPx + 'px';
            padEl.style.height = padPx + 'px';
            padEl.style.opacity = String(editMode ? Math.max(0.55, getEffOpacity('PAD')) : getEffOpacity('PAD'));
            positionFreeItem(padEl, 'PAD', padPx, padPx);
            padEl.style.outline = (editMode && selectedEditId === 'PAD') ? '3px solid #fff' : (editMode ? `2px dashed ${t.border}` : 'none');

            joystickEl.style.display = settings.padMode === 'joystick' ? 'flex' : 'none';
            joystickEl.style.width = padPx + 'px'; joystickEl.style.height = padPx + 'px';
            joystickEl.style.background = t.padBg; joystickEl.style.borderColor = t.border;
            joyKnob.style.width = Math.round(padPx * 0.39) + 'px'; joyKnob.style.height = Math.round(padPx * 0.39) + 'px';
            joyKnob.style.background = t.knobBg; joyKnob.style.borderColor = t.border;
            joyMarkers.forEach(m => { m.style.color = t.text; m.style.fontSize = Math.max(9, Math.round(padPx * 0.085)) + 'px'; });

            dpadEl.style.display = settings.padMode === 'dpad' ? 'block' : 'none';
            dpadEl.style.width = padPx + 'px'; dpadEl.style.height = padPx + 'px';
            dpadEl.style.background = t.dpadBg; dpadEl.style.borderColor = t.border;
            dpadCenter.style.width = Math.round(padPx * 0.25) + 'px'; dpadCenter.style.height = Math.round(padPx * 0.25) + 'px';
            dpadCenter.style.background = t.knobBg; dpadCenter.style.borderColor = t.border;
            const arrowBox = Math.round(padPx * 0.31), arrowFont = Math.max(11, Math.round(padPx * 0.12));
            Object.values(dpadDirs).forEach(el => { el.style.width = arrowBox + 'px'; el.style.height = arrowBox + 'px'; el.style.fontSize = arrowFont + 'px'; el.style.color = t.text; });

            // Sync Every Single Independent Button
            Object.values(freeBtnMap).forEach(entry => {
                const id = entry.def.id;
                const cfg = getItemCfg(id);
                const shown = vis && cfg.enabled;
                entry.btn.style.display = shown ? 'flex' : 'none';

                applyBtnStyle(entry.btn, entry.isActive(), entry.variant);

                const sz = Math.max(26, Math.round(entry.def.baseSize * settings.scale * cfg.scale));
                entry.btn.style.width = sz + 'px';
                entry.btn.style.height = sz + 'px';
                entry.btn.style.opacity = String(editMode ? Math.max(0.55, getEffOpacity(id)) : getEffOpacity(id));
                positionFreeItem(entry.btn, id, sz, sz);

                if (entry.def.type === 'group') {
                    entry.iconWrap.style.fontSize = Math.max(12, Math.round(sz * 0.44)) + 'px';
                } else {
                    const hasLbl = !!(entry.lblEl && settings.showLabels && sz >= 34);
                    const iconPx = Math.max(13, Math.round(sz * (hasLbl ? 0.43 : 0.56)));
                    const svg = entry.iconWrap.firstChild;
                    if (svg && svg.setAttribute) { svg.setAttribute('width', String(iconPx)); svg.setAttribute('height', String(iconPx)); }
                    if (entry.lblEl) {
                        entry.lblEl.style.display = hasLbl ? 'block' : 'none';
                        entry.lblEl.style.fontSize = Math.max(7, Math.round(sz * 0.165)) + 'px';
                    }
                }

                if (editMode) {
                    const isSel = selectedEditId === id;
                    entry.btn.style.boxShadow = isSel ? `0 0 0 3px #ffffff, 0 0 18px ${t.border}` : `0 0 0 1.5px dashed ${t.border}, 0 3px 10px rgba(0,0,0,0.75)`;
                    entry.btn.style.zIndex = isSel ? '2147483646' : '2147483645';
                } else {
                    entry.btn.style.boxShadow = '0 3px 10px rgba(0,0,0,0.75)';
                    entry.btn.style.zIndex = '2147483645';
                }
            });

            if (!gpState.leftDown) setCursorVisual('normal');

            // Sync Live Freedom Inspector Bar
            if (editMode && selectedEditId && settings.items[selectedEditId]) {
                const def = ITEM_DEFS.find(d => d.id === selectedEditId);
                const cfg = settings.items[selectedEditId];
                const opVal = getEffOpacity(selectedEditId);
                inspectorBar.style.display = 'flex';
                inspectorBar.style.top = settings.inspectorAtTop ? '54px' : 'auto';
                inspectorBar.style.bottom = settings.inspectorAtTop ? 'auto' : '14px';
                inspectorBar.style.background = t.modalBg;
                inspectorBar.style.borderColor = t.border;
                inspTitle.style.color = t.text;
                inspTitle.innerHTML = `${makeSvgIcon(selectedEditId, 16)} <span>${def ? def.name : selectedEditId}</span>`;
                [inspFlipBtn, inspHideBtn, inspResetBtn].forEach(b => { b.style.background = t.accentBtnBg; b.style.color = t.accentText; b.style.borderColor = t.border; });
                inspCloseBtn.style.color = t.text;
                inspSizeInp.value = String(cfg.scale); inspSizeInp.style.accentColor = t.border;
                inspSizeLbl.innerHTML = `<span>ទំហំប៊ូតុងនេះ (Size):</span><strong style="color:${t.text};">${Math.round(cfg.scale * 100)}%</strong>`;
                inspOpInp.value = String(opVal); inspOpInp.style.accentColor = t.border;
                inspOpLbl.innerHTML = `<span>ភាពច្បាស់ប៊ូតុងនេះ (Opacity):</span><strong style="color:${t.text};">${Math.round(opVal * 100)}%</strong>`;
            } else {
                inspectorBar.style.display = 'none';
            }

            // Style Settings Modal
            settingsModal.style.background = t.modalBg; settingsModal.style.borderColor = t.border;
            modalTitle.style.color = t.text; closeModalBtn.style.color = t.text; padTitle.style.color = t.text;
            [scaleInput, opInput, gpSpeedInput, gpDzInput, ...shopSliders.map(s => s.inp)].forEach(inp => { inp.style.accentColor = t.border; });

            for (const key of ['buttons','gamepad','shop','general','themes']) {
                const isAct = activeTab === key;
                tabBtns[key].style.background = isAct ? t.border : t.accentBtnBg;
                tabBtns[key].style.color = isAct ? t.activeText : t.accentText;
                tabBtns[key].style.borderColor = t.border;
                tabPanels[key].style.display = isAct ? 'flex' : 'none';
            }

            // Per-Button Tab Sync
            labelToggleB.textContent = settings.showLabels ? '✓ មានអក្សរ' : '✕ តែ Icon';
            [showAllB, minimalB, labelToggleB].forEach(b => { b.style.background = t.accentBtnBg; b.style.color = t.accentText; b.style.borderColor = t.border; });

            Object.values(perBtnRows).forEach(r => {
                const cfg = getItemCfg(r.def.id);
                const opVal = getEffOpacity(r.def.id);
                const isExp = expandedBtnId === r.def.id;
                r.card.style.background = cfg.enabled ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.22)';
                r.card.style.borderColor = isExp ? t.border : (cfg.enabled ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)');
                r.leftToggle.style.color = cfg.enabled ? t.text : 'rgba(255,255,255,0.42)';
                r.leftToggle.innerHTML = `<span style="width:14px;">${cfg.enabled ? '✓' : '✕'}</span> ${makeSvgIcon(r.def.id, 15)} <span>${r.def.name}</span>`;
                r.badgeInfo.textContent = `${Math.round(cfg.scale * 100)}% · ${Math.round(opVal * 100)}%`;
                r.expandBtn.style.background = isExp ? t.border : t.accentBtnBg;
                r.expandBtn.style.color = isExp ? t.activeText : t.accentText;
                r.expandBtn.style.borderColor = t.border;
                r.drawer.style.display = isExp ? 'flex' : 'none';
                if (isExp) {
                    r.szInp.value = String(cfg.scale); r.szInp.style.accentColor = t.border;
                    r.szLbl.innerHTML = `<span>ទំហំ (Size):</span><strong style="color:${t.text};">${Math.round(cfg.scale * 100)}%</strong>`;
                    r.opInp.value = String(opVal); r.opInp.style.accentColor = t.border;
                    r.opLbl.innerHTML = `<span>ភាពច្បាស់ (Opacity):</span><strong style="color:${t.text};">${Math.round(opVal * 100)}%${cfg.opacity === null ? ' (ទូទៅ)' : ''}</strong>`;
                    r.resetSingle.style.background = t.accentBtnBg; r.resetSingle.style.color = t.accentText; r.resetSingle.style.borderColor = t.border;
                }
            });

            // Gamepad Tab Sync
            gpEnableBtn.textContent = settings.gamepad.enabled ? '✓ បើកការប្រើដៃហ្គេម PS4 (Enabled)' : '✕ បិទការប្រើដៃហ្គេម PS4 (Disabled)';
            gpEnableBtn.style.background = settings.gamepad.enabled ? t.border : t.accentBtnBg;
            gpEnableBtn.style.color = settings.gamepad.enabled ? t.activeText : t.accentText;
            gpEnableBtn.style.borderColor = t.border;

            gpPadAutoHideBtn.textContent = settings.gamepad.hidePadWhenConnected
                ? '✓ លាក់ Joystick/D-Pad ស្វ័យប្រវត្តិពេលភ្ជាប់ Controller'
                : '✕ ទុក Joystick/D-Pad ឱ្យបង្ហាញពេលភ្ជាប់ Controller';
            gpPadAutoHideBtn.style.background = t.accentBtnBg; gpPadAutoHideBtn.style.color = t.accentText; gpPadAutoHideBtn.style.borderColor = t.border;

            gpPadNowBtn.textContent = padShown
                ? `🕹 បច្ចុប្បន្ន៖ បើក (${settings.padMode === 'dpad' ? 'D-Pad' : 'Joystick'}) — ចុចដើម្បីបិទ`
                : '🕹 បច្ចុប្បន្ន៖ បិទ Joystick/D-Pad — ចុចដើម្បីបើក';
            gpPadNowBtn.style.background = padShown ? t.border : t.accentBtnBg;
            gpPadNowBtn.style.color = padShown ? t.activeText : t.accentText;
            gpPadNowBtn.style.borderColor = t.border;

            gpStickBtn.textContent = settings.gamepad.swapSticks ? '🕹 ឆ្វេង = អូសផែនទី | ស្តាំ = ព្រួញ Mouse' : '🕹 ឆ្វេង = ព្រួញ Mouse | ស្តាំ = អូសផែនទី';
            gpStickBtn.style.background = t.accentBtnBg; gpStickBtn.style.color = t.accentText; gpStickBtn.style.borderColor = t.border;

            gpAutoHideBtn.textContent = settings.gamepad.autoHideTouch ? '✓ លាក់ប៊ូតុងអេក្រង់ទាំងអស់ពេលភ្ជាប់ PS4' : '✕ ទុកប៊ូតុងអេក្រង់ឱ្យបង្ហាញ (Touchpad លាក់/បង្ហាញ)';
            gpAutoHideBtn.style.background = t.accentBtnBg; gpAutoHideBtn.style.color = t.accentText; gpAutoHideBtn.style.borderColor = t.border;

            gpSpeedLabel.innerHTML = `<span>ល្បឿនព្រួញ Mouse:</span><strong style="color:${t.text};">${settings.gamepad.cursorSpeed}</strong>`;
            gpDzLabel.innerHTML = `<span>ការពាររំកិលឯង (Deadzone):</span><strong style="color:${t.text};">${Math.round(settings.gamepad.deadzone * 100)}%</strong>`;

            // Shop Tab Sync
            calibToggleBtn.textContent = calibrateGridMode ? '✓ កំពុងបង្ហាញស៊ុមសារ៉េ (ចុចដើម្បីបិទ)' : '📐 បង្ហាញស៊ុមសារ៉េលើបញ្ជីទិញ (Calibrate)';
            calibToggleBtn.style.background = calibrateGridMode ? t.border : t.accentBtnBg;
            calibToggleBtn.style.color = calibrateGridMode ? t.activeText : t.accentText;
            calibToggleBtn.style.borderColor = t.border;

            r2ModeBtn.textContent = settings.gamepad.r2HoldMode ? 'របៀប R2៖ ចុចជាប់ដើម្បីបើកស៊ុម (Hold R2)' : 'របៀប R2៖ ចុច ១ ដងបើក / ម្តងទៀតបិទ (Toggle)';
            r2ModeBtn.style.background = t.accentBtnBg; r2ModeBtn.style.color = t.accentText; r2ModeBtn.style.borderColor = t.border;
            shopSliders.forEach(s => { s.lbl.innerHTML = `<span>${s.labelTxt}:</span><strong style="color:${t.text};">${settings.shopGrid[s.prop]}${s.unit}</strong>`; });
            shopResetBtn.style.background = t.accentBtnBg; shopResetBtn.style.color = t.accentText; shopResetBtn.style.borderColor = t.border;

            // General & Theme Sync
            for (const m of ['joystick','dpad','off']) {
                const isAct = settings.padMode === m;
                padModeBtns[m].style.background = isAct ? t.border : t.accentBtnBg;
                padModeBtns[m].style.color = isAct ? t.activeText : t.accentText;
                padModeBtns[m].style.borderColor = t.border;
            }
            scaleLabel.innerHTML = `<span>ទំហំរួមទាំងអស់ (Master Size):</span><strong style="color:${t.text};">${Math.round(settings.scale * 100)}%</strong>`;
            opLabel.innerHTML = `<span>ភាពច្បាស់រួម (Master Opacity):</span><strong style="color:${t.text};">${Math.round(settings.opacity * 100)}%</strong>`;
            editBtn.style.background = t.border; editBtn.style.color = t.activeText;
            resetBtn.style.background = t.accentBtnBg; resetBtn.style.color = t.accentText; resetBtn.style.borderColor = t.border;

            Object.entries(themeBtns).forEach(([k, b]) => {
                const isAct = settings.theme === k, th = THEMES[k];
                b.style.background = isAct ? th.btnBg : 'rgba(255,255,255,0.06)';
                b.style.borderColor = isAct ? th.border : 'rgba(255,255,255,0.22)';
                b.style.color = isAct ? th.text : '#e0e0e0';
            });

            updateShopFramePosition();
        }

        hudSyncFn = syncUI;
        syncUI();
        updateGamepadStatusUI();

        const host = document.fullscreenElement || document.webkitFullscreenElement || document.body;
        host.appendChild(root);
    }

    function keepAlive() {
        const ui = document.getElementById('cd-pro-hud');
        const host = document.fullscreenElement || document.webkitFullscreenElement || document.body;
        if (!ui) createHUD();
        else if (host && ui.parentElement !== host) host.appendChild(ui);
    }

    createHUD();
    setInterval(keepAlive, 1500);
    document.addEventListener('fullscreenchange', () => { keepAlive(); if (hudSyncFn) hudSyncFn(); });
    document.addEventListener('webkitfullscreenchange', () => { keepAlive(); if (hudSyncFn) hudSyncFn(); });
    window.addEventListener('resize', () => { if (hudSyncFn) hudSyncFn(); if (calibrateGridMode) renderCalibGrid(); });
    window.addEventListener('gamepadconnected', updateGamepadStatusUI);
    window.addEventListener('gamepaddisconnected', updateGamepadStatusUI);
    requestAnimationFrame(pollGamepad);
})();
