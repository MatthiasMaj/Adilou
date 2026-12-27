window.Adilou = window.Adilou || {};

window.Adilou.Voxel = {
  WX: 48,
  WY: 28,
  WZ: 48,
  WATER_LEVEL: 6,

  // Block definitions (IDs 1..16 preserved for localStorage compatibility; 17..20 added)
  BLOCKS: [
    { id: 1, name: 'Herbe', top: 0, side: 1, bot: 2, solid: true, mat: 'grass', col: [0.30, 0.78, 0.36] },
    { id: 2, name: 'Terre', top: 2, side: 2, bot: 2, solid: true, mat: 'dirt', col: [0.56, 0.32, 0.14] },
    { id: 3, name: 'Pierre', top: 3, side: 3, bot: 3, solid: true, mat: 'stone', col: [0.58, 0.62, 0.68] },
    { id: 4, name: 'Bois', top: 5, side: 4, bot: 5, solid: true, mat: 'wood', col: [0.46, 0.25, 0.10] },
    { id: 5, name: 'Planches', top: 6, side: 6, bot: 6, solid: true, mat: 'wood', col: [0.85, 0.56, 0.18] },
    { id: 6, name: 'Briques', top: 7, side: 7, bot: 7, solid: true, mat: 'stone', col: [0.86, 0.24, 0.24] },
    { id: 7, name: 'Sable', top: 8, side: 8, bot: 8, solid: true, mat: 'sand', col: [0.96, 0.85, 0.45] },
    { id: 8, name: 'Verre', top: 9, side: 9, bot: 9, solid: true, trans: true, mat: 'glass', col: [0.75, 0.92, 1.0] },
    { id: 9, name: 'Feuilles', top: 10, side: 10, bot: 10, solid: true, mat: 'leaves', col: [0.16, 0.65, 0.26] },
    { id: 10, name: 'Eau', top: 11, side: 11, bot: 11, solid: false, trans: true, mat: 'water', col: [0.18, 0.66, 0.94] },
    { id: 11, name: 'Neige', top: 12, side: 12, bot: 12, solid: true, mat: 'snow', col: [0.96, 0.98, 1.0] },
    { id: 12, name: 'Or', top: 13, side: 13, bot: 13, solid: true, mat: 'metal', col: [0.98, 0.82, 0.16] },
    { id: 13, name: 'Diamant', top: 14, side: 14, bot: 14, solid: true, mat: 'metal', col: [0.18, 0.84, 0.92] },
    { id: 14, name: 'Lampe', top: 15, side: 15, bot: 15, solid: true, glow: true, mat: 'glass', col: [1.0, 0.92, 0.42] },
    { id: 15, name: 'Fleurs', top: 16, side: 17, bot: 2, solid: true, mat: 'grass', col: [0.94, 0.36, 0.62] },
    { id: 16, name: 'Confetti', top: 18, side: 19, bot: 18, solid: true, festive: true, mat: 'tnt', col: [0.96, 0.26, 0.32] },
    { id: 17, name: 'Pavé', top: 20, side: 20, bot: 20, solid: true, mat: 'stone', col: [0.52, 0.55, 0.58] },
    { id: 18, name: 'Bouleau', top: 22, side: 21, bot: 22, solid: true, mat: 'wood', col: [0.90, 0.89, 0.86] },
    { id: 19, name: 'Glace', top: 23, side: 23, bot: 23, solid: true, trans: true, mat: 'glass', col: [0.64, 0.86, 1.0] },
    { id: 20, name: 'Bibliothèque', top: 6, side: 24, bot: 6, solid: true, mat: 'wood', col: [0.76, 0.46, 0.22] }
  ],

  MISSIONS: [
    { id: 'place_5', text: 'Pose 5 blocs', goal: 5, reward: 10 },
    { id: 'break_5', text: 'Casse 5 blocs', goal: 5, reward: 10 },
    { id: 'place_briques', text: 'Pose 3 Briques', blockId: 6, goal: 3, reward: 10 },
    { id: 'place_verre', text: 'Pose 2 blocs de Verre', blockId: 8, goal: 2, reward: 10 },
    { id: 'place_diamant', text: 'Pose 1 bloc Diamant ou Or', anyOf: [12, 13], goal: 1, reward: 10 },
    { id: 'place_lampe', text: 'Pose une Lampe la nuit', blockId: 14, requireNight: true, goal: 1, reward: 10 },
    { id: 'build_high', text: 'Pose un bloc en hauteur', requireY: 12, goal: 1, reward: 10 },
    { id: 'festive_pop', text: 'Utilise le bloc Confetti !', blockId: 16, goal: 1, reward: 10 }
  ],

  DEFAULT_HOTBAR: [1, 3, 4, 5, 6, 8, 14, 17, 16],

  state: null,
  rafId: null,
  resizeHandler: null,
  keyUpHandler: null,
  mouseMoveHandler: null,
  blurHandler: null,
  pointerLockHandler: null,
  breakTimer: null,
  atlasCanvas: null,
  blockIcons: null,

  getBlock(id) {
    return this.BLOCKS[id - 1] || null;
  },

  // --------------------------------------------------------------------------
  // PROCEDURAL 16x16 PIXEL-ART ATLAS (256x256, 16x16 grid of tiles)
  // --------------------------------------------------------------------------
  buildAtlas() {
    if (this.atlasCanvas) return this.atlasCanvas;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const S = 16;

    const tile = (idx, drawFn) => {
      const ox = (idx % 16) * S;
      const oy = Math.floor(idx / 16) * S;
      ctx.save();
      ctx.translate(ox, oy);
      drawFn(ctx, S);
      ctx.restore();
    };
    const px = (x, y, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); };
    const noise = (cols, seed, alpha = 1) => {
      let s = seed;
      const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
      ctx.globalAlpha = alpha;
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          px(x, y, cols[Math.floor(rnd() * cols.length)]);
        }
      }
      ctx.globalAlpha = 1;
    };

    // 0: Grass top
    tile(0, () => noise(['#4ade80', '#22c55e', '#16a34a', '#65a30d'], 11));
    // 1: Grass side
    tile(1, () => {
      noise(['#92400e', '#78350f', '#a16207', '#b45309'], 23);
      for (let x = 0; x < S; x++) {
        const drop = 3 + ((x * 7 + 3) % 3);
        for (let y = 0; y < drop; y++) {
          px(x, y, (x + y) % 3 === 0 ? '#4ade80' : '#22c55e');
        }
        px(x, drop, '#15803d');
      }
    });
    // 2: Dirt
    tile(2, () => noise(['#92400e', '#78350f', '#a16207', '#b45309'], 31));
    // 3: Stone
    tile(3, () => noise(['#94a3b8', '#64748b', '#cbd5e1', '#475569'], 47));
    // 4: Oak Wood bark side
    tile(4, () => {
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const cols = ['#78350f', '#5c2d0c', '#92400e', '#6c340e'];
          px(x, y, cols[(x + (y % 4 === 0 ? 1 : 0)) % cols.length]);
        }
      }
    });
    // 5: Oak Wood top (rings)
    tile(5, () => {
      ctx.fillStyle = '#5c2d0c'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#d97706'; ctx.fillRect(1, 1, S - 2, S - 2);
      ctx.fillStyle = '#92400e'; ctx.fillRect(3, 3, S - 6, S - 6);
      ctx.fillStyle = '#f59e0b'; ctx.fillRect(5, 5, S - 10, S - 10);
      ctx.fillStyle = '#b45309'; ctx.fillRect(7, 7, 2, 2);
    });
    // 6: Planks
    tile(6, () => {
      noise(['#f59e0b', '#d97706', '#eab308', '#b45309'], 61);
      ctx.fillStyle = '#78350f';
      for (let y = 0; y < S; y += 4) ctx.fillRect(0, y, S, 1);
      ctx.fillRect(7, 0, 1, 4); ctx.fillRect(12, 4, 1, 4); ctx.fillRect(4, 8, 1, 4); ctx.fillRect(10, 12, 1, 4);
    });
    // 7: Bricks
    tile(7, () => {
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, 0, S, S);
      const bCols = ['#dc2626', '#ef4444', '#b91c1c'];
      for (let r = 0; r < 4; r++) {
        const y = r * 4;
        const off = (r % 2) * 4;
        for (let bx = -4; bx < S; bx += 8) {
          ctx.fillStyle = bCols[Math.abs(r + bx) % bCols.length];
          ctx.fillRect(bx + off + 1, y + 1, 7, 3);
        }
      }
    });
    // 8: Sand
    tile(8, () => noise(['#fde68a', '#fcd34d', '#fbbf24', '#fef3c7'], 83));
    // 9: Glass (translucent)
    tile(9, () => {
      ctx.clearRect(0, 0, S, S);
      ctx.fillStyle = 'rgba(186,230,253,0.40)'; ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = 'rgba(255,255,255,0.94)'; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, S - 1, S - 1);
      px(3, 3, '#fff'); px(4, 3, '#fff'); px(3, 4, '#fff');
      px(11, 12, '#fff'); px(12, 11, '#fff');
    });
    // 10: Leaves
    tile(10, () => noise(['#16a34a', '#15803d', '#22c55e', '#4ade80', '#166534'], 101));
    // 11: Water (translucent)
    tile(11, () => {
      ctx.clearRect(0, 0, S, S);
      noise(['#0ea5e9', '#38bdf8', '#0284c7', '#7dd3fc'], 111, 0.72);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(2, 4, 5, 1); ctx.fillRect(9, 10, 4, 1);
    });
    // 12: Snow
    tile(12, () => noise(['#ffffff', '#f1f5f9', '#e2e8f0', '#f8fafc'], 127));
    // 13: Gold
    tile(13, () => {
      noise(['#facc15', '#eab308', '#fde047', '#ca8a04'], 139);
      ctx.strokeStyle = '#fff9c4'; ctx.lineWidth = 1; ctx.strokeRect(1.5, 1.5, S - 3, S - 3);
      px(4, 4, '#fff'); px(5, 4, '#fff'); px(10, 11, '#fff');
    });
    // 14: Diamond
    tile(14, () => {
      noise(['#22d3ee', '#06b6d4', '#67e8f9', '#0891b2'], 149);
      ctx.strokeStyle = '#cffafe'; ctx.lineWidth = 1; ctx.strokeRect(1.5, 1.5, S - 3, S - 3);
      px(4, 3, '#fff'); px(5, 3, '#fff'); px(4, 4, '#fff'); px(11, 10, '#fff');
    });
    // 15: Glowing Lantern
    tile(15, () => {
      ctx.fillStyle = '#92400e'; ctx.fillRect(0, 0, S, S);
      noise(['#fef08a', '#fde047', '#fffbeb', '#fbbf24'], 157);
      ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, S - 2, S - 2);
      ctx.fillStyle = '#b45309'; ctx.fillRect(7, 1, 2, 14); ctx.fillRect(1, 7, 14, 2);
    });
    // 16: Flower top
    tile(16, () => {
      noise(['#22c55e', '#4ade80', '#16a34a'], 163);
      const fl = (cx, cy, col) => { px(cx, cy, '#fde047'); px(cx - 1, cy, col); px(cx + 1, cy, col); px(cx, cy - 1, col); px(cx, cy + 1, col); };
      fl(4, 4, '#ec4899'); fl(11, 6, '#fff'); fl(6, 12, '#f97316'); fl(12, 12, '#a855f7');
    });
    // 17: Flower side
    tile(17, () => {
      noise(['#78350f', '#92400e', '#a16207'], 173);
      for (let x = 0; x < S; x++) {
        for (let y = 0; y < 4; y++) px(x, y, '#22c55e');
        if (x % 4 === 1) px(x, 1, '#ec4899');
        if (x % 4 === 3) px(x, 2, '#fde047');
      }
    });
    // 18: Confetti top/bot
    tile(18, () => {
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(0, 0, S, S);
      ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#ec4899'].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect((i * 3 + 1) % 13, (i * 5 + 2) % 13, 3, 2);
      });
    });
    // 19: Confetti side (festive TNT style)
    tile(19, () => {
      ctx.fillStyle = '#ef4444'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#fde047'; ctx.fillRect(0, 0, S, 2); ctx.fillRect(0, 14, S, 2);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 5, S, 6);
      ctx.fillStyle = '#ec4899'; ctx.fillRect(2, 6, 3, 4);
      ctx.fillStyle = '#3b82f6'; ctx.fillRect(6, 6, 4, 4);
      ctx.fillStyle = '#22c55e'; ctx.fillRect(11, 6, 3, 4);
    });
    // 20: Pavé (Cobblestone)
    tile(20, () => {
      ctx.fillStyle = '#475569'; ctx.fillRect(0, 0, S, S);
      const stones = [
        [1, 1, 6, 4, '#94a3b8'], [8, 1, 7, 4, '#cbd5e1'],
        [1, 6, 4, 4, '#cbd5e1'], [6, 6, 5, 4, '#64748b'], [12, 6, 3, 4, '#94a3b8'],
        [1, 11, 7, 4, '#94a3b8'], [9, 11, 6, 4, '#64748b']
      ];
      for (const [x, y, w, h, col] of stones) {
        ctx.fillStyle = col; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x, y, w, 1);
      }
      px(3, 2, '#e2e8f0'); px(10, 3, '#94a3b8'); px(7, 8, '#94a3b8'); px(11, 12, '#94a3b8');
    });
    // 21: Bouleau side (Birch bark)
    tile(21, () => {
      noise(['#f8fafc', '#f1f5f9', '#e2e8f0', '#fefce8'], 211);
      const marks = [
        [1, 2, 4, 1], [9, 4, 5, 2], [3, 7, 3, 1],
        [11, 9, 4, 1], [0, 11, 5, 2], [7, 13, 4, 1], [12, 1, 2, 1]
      ];
      for (const [x, y, w, h] of marks) {
        ctx.fillStyle = '#334155'; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = '#64748b'; ctx.fillRect(x, y, Math.max(1, w - 2), 1);
      }
    });
    // 22: Bouleau top (Birch rings)
    tile(22, () => {
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#fde68a'; ctx.fillRect(1, 1, S - 2, S - 2);
      ctx.fillStyle = '#d6d3d1'; ctx.fillRect(3, 3, S - 6, S - 6);
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(5, 5, S - 10, S - 10);
      ctx.fillStyle = '#a8a29e'; ctx.fillRect(7, 7, 2, 2);
    });
    // 23: Glace (Ice - translucent)
    tile(23, () => {
      ctx.clearRect(0, 0, S, S);
      noise(['#7dd3fc', '#bae6fd', '#38bdf8', '#e0f2fe'], 233, 0.78);
      ctx.fillStyle = 'rgba(255,255,255,0.68)';
      for (let i = 0; i < 6; i++) { px(2 + i, 8 - i, '#fff'); px(3 + i, 8 - i, 'rgba(255,255,255,0.6)'); }
      for (let i = 0; i < 5; i++) { px(8 + i, 13 - i, '#fff'); }
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, S - 1, S - 1);
    });
    // 24: Bibliothèque (Bookshelf)
    tile(24, () => {
      // Wooden frame
      ctx.fillStyle = '#b45309'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#d97706'; ctx.fillRect(0, 0, S, 2); ctx.fillRect(0, 7, S, 2); ctx.fillRect(0, 14, S, 2);
      // Dark interior shelf backing
      ctx.fillStyle = '#451a03'; ctx.fillRect(1, 2, S - 2, 5); ctx.fillRect(1, 9, S - 2, 5);
      // Colorful books top shelf
      const topBooks = ['#ef4444', '#3b82f6', '#22c55e', '#facc15', '#a855f7', '#f97316', '#06b6d4'];
      topBooks.forEach((col, i) => {
        const bx = 1 + i * 2;
        const bh = i % 2 === 0 ? 5 : 4;
        ctx.fillStyle = col;
        ctx.fillRect(bx, 7 - bh, 2, bh);
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.fillRect(bx, 7 - bh + 1, 2, 1);
      });
      // Colorful books bottom shelf
      const botBooks = ['#22c55e', '#ec4899', '#3b82f6', '#ef4444', '#eab308', '#8b5cf6', '#14b8a6'];
      botBooks.forEach((col, i) => {
        const bx = 1 + i * 2;
        const bh = i % 3 === 0 ? 4 : 5;
        ctx.fillStyle = col;
        ctx.fillRect(bx, 14 - bh, 2, bh);
        ctx.fillStyle = 'rgba(255,255,255,0.32)';
        ctx.fillRect(bx, 14 - bh + 1, 2, 1);
      });
    });

    this.atlasCanvas = c;
    return c;
  },

  getBlockIconUrl(block) {
    if (!this.blockIcons) this.blockIcons = {};
    if (this.blockIcons[block.id]) return this.blockIcons[block.id];
    const atlas = this.buildAtlas();
    const ic = document.createElement('canvas');
    ic.width = 48;
    ic.height = 48;
    const ctx = ic.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const t = block.side;
    ctx.drawImage(atlas, (t % 16) * 16, Math.floor(t / 16) * 16, 16, 16, 0, 0, 48, 48);
    const url = ic.toDataURL();
    this.blockIcons[block.id] = url;
    return url;
  },

  // Isometric 3D held block rendered on a 96x96 canvas
  drawHeldBlock(canvas, block) {
    if (!canvas || !block) return;
    const ctx = canvas.getContext('2d');
    const atlas = this.buildAtlas();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;

    const s = 32; // half-width of isometric cube
    const cx = 48;
    const cy = 48;
    const h = 18;
    const v = 34;

    const sampleTile = (idx) => {
      const sx = (idx % 16) * 16;
      const sy = Math.floor(idx / 16) * 16;
      return { sx, sy };
    };

    // Top face (diamond)
    const topT = sampleTile(block.top);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - v + 4);
    ctx.lineTo(cx + s, cy - h + 4);
    ctx.lineTo(cx, cy + 4);
    ctx.lineTo(cx - s, cy - h + 4);
    ctx.closePath();
    ctx.clip();
    ctx.transform(s / 16, h / 16, -s / 16, h / 16, cx, cy - v + 4);
    ctx.drawImage(atlas, topT.sx, topT.sy, 16, 16, 0, 0, 16, 16);
    ctx.restore();

    // Left face
    const sideT = sampleTile(block.side);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - s, cy - h + 4);
    ctx.lineTo(cx, cy + 4);
    ctx.lineTo(cx, cy + v + 4);
    ctx.lineTo(cx - s, cy + h + 4);
    ctx.closePath();
    ctx.clip();
    ctx.transform(s / 16, h / 16, 0, v / 16, cx - s, cy - h + 4);
    ctx.drawImage(atlas, sideT.sx, sideT.sy, 16, 16, 0, 0, 16, 16);
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(0, 0, 16, 16);
    ctx.restore();

    // Right face (darker shading)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy + 4);
    ctx.lineTo(cx + s, cy - h + 4);
    ctx.lineTo(cx + s, cy + h + 4);
    ctx.lineTo(cx, cy + v + 4);
    ctx.closePath();
    ctx.clip();
    ctx.transform(s / 16, -h / 16, 0, v / 16, cx, cy + 4);
    ctx.drawImage(atlas, sideT.sx, sideT.sy, 16, 16, 0, 0, 16, 16);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(0, 0, 16, 16);
    ctx.restore();
  },

  // Material-specific Web Audio sound synthesis
  playBlockSound(mat, isBreak) {
    const audio = window.Adilou && window.Adilou.Audio;
    if (!audio || !audio.soundEnabled) return;
    let ctx = audio.ctx;
    if (!ctx) {
      if (audio.init) audio.init();
      ctx = audio.ctx;
    }
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    const noiseBurst = (dur, freq, q, gainVal) => {
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(freq, now);
      flt.Q.setValueAtTime(q, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(gainVal, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(flt);
      flt.connect(g);
      g.connect(ctx.destination);
      src.start(now);
    };

    const tone = (type, f0, f1, dur, gainVal) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), now + dur);
      g.gain.setValueAtTime(gainVal, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    };

    switch (mat) {
      case 'wood':
        tone('triangle', isBreak ? 210 : 185, isBreak ? 95 : 120, 0.09, 0.16);
        break;
      case 'stone':
        tone('square', isBreak ? 290 : 350, 140, 0.06, 0.06);
        noiseBurst(0.06, 1400, 1.4, 0.09);
        break;
      case 'glass':
        tone('sine', isBreak ? 1480 : 1120, isBreak ? 920 : 1380, 0.13, 0.09);
        if (isBreak) noiseBurst(0.09, 3200, 2.2, 0.07);
        break;
      case 'metal':
        tone('triangle', isBreak ? 680 : 820, isBreak ? 540 : 1020, 0.14, 0.11);
        break;
      case 'water':
        tone('sine', 240, 540, 0.12, 0.08);
        noiseBurst(0.11, 900, 0.9, 0.07);
        break;
      case 'tnt':
        tone('sawtooth', 160, 42, 0.28, 0.16);
        noiseBurst(0.24, 520, 0.7, 0.16);
        break;
      case 'sand':
      case 'snow':
        noiseBurst(0.08, isBreak ? 2100 : 1600, 1.1, 0.08);
        break;
      case 'leaves':
        noiseBurst(0.09, isBreak ? 1700 : 1300, 0.8, 0.07);
        break;
      default: // grass / dirt
        noiseBurst(0.07, isBreak ? 680 : 520, 0.9, 0.09);
        tone('sine', isBreak ? 140 : 120, 75, 0.06, 0.09);
        break;
    }
  },

  // --------------------------------------------------------------------------
  // WORLD GENERATION (48x28x48 with biomes, cabin, cave+ores, mixed trees)
  // --------------------------------------------------------------------------
  idx(x, y, z) {
    return x + this.WX * (z + this.WZ * y);
  },

  inBounds(x, y, z) {
    return x >= 0 && x < this.WX && y >= 0 && y < this.WY && z >= 0 && z < this.WZ;
  },

  generateWorld(seed, edits) {
    const data = new Uint8Array(this.WX * this.WY * this.WZ);
    let s = Math.max(1, seed | 0);
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

    const set = (x, y, z, id) => {
      if (this.inBounds(x, y, z)) data[this.idx(x, y, z)] = id;
    };
    const get = (x, y, z) => (this.inBounds(x, y, z) ? data[this.idx(x, y, z)] : 0);

    const WATER = this.WATER_LEVEL;
    const heightMap = new Int16Array(this.WX * this.WZ);

    for (let z = 0; z < this.WZ; z++) {
      for (let x = 0; x < this.WX; x++) {
        // Multi-octave smooth rolling terrain
        const o1 = Math.sin((x + seed * 1.1) * 0.14) * 1.8 + Math.cos((z + seed * 0.7) * 0.13) * 1.7;
        const o2 = Math.sin((x * 0.29 - z * 0.21 + seed)) * 0.9;
        let h = 8 + Math.round(o1 + o2);

        // Lake with sandy beach in SE quadrant
        const lake = Math.hypot(x - 33, z - 31);
        if (lake < 6.4) h = 3;
        else if (lake < 8.6) h = 5;
        else if (lake < 10.6) h = 6;

        // Snow-capped mountain peak in NW corner
        const peak = Math.hypot(x - 6, z - 6);
        if (peak < 10.5) {
          h = Math.max(h, 8 + Math.round((10.5 - peak) * 0.85));
        }

        // Flatten sunny meadow terrace for spawn (24,15) & starter cabin (21..27, 20..26)
        if (x >= 18 && x <= 30 && z >= 12 && z <= 28) {
          h = 7;
        } else if (x >= 16 && x <= 32 && z >= 10 && z <= 30) {
          h = Math.round((h + 7) * 0.5);
        }

        h = Math.max(3, Math.min(16, h));
        heightMap[x + z * this.WX] = h;

        for (let y = 0; y <= h; y++) {
          if (y === 0) set(x, y, z, 3); // bedrock-like stone base
          else if (h <= WATER && y === h) set(x, y, z, 7); // sand bed & beach
          else if (h <= WATER + 1 && lake < 12 && y === h) set(x, y, z, 7); // sandy shoreline
          else if (h >= 13 && y === h) set(x, y, z, (x + z) % 7 === 0 ? 19 : 11); // snow peak with ice glint
          else if (h >= 11 && y >= h - 1) set(x, y, z, 3); // alpine stone
          else if (y === h) set(x, y, z, rnd() < 0.08 ? 15 : 1); // grass or wildflowers
          else if (y >= h - 2) set(x, y, z, 2); // dirt
          else set(x, y, z, 3); // stone
        }

        // Lake water fill
        for (let y = h + 1; y <= WATER; y++) {
          set(x, y, z, 10);
        }
      }
    }

    // Small frozen pond glint high on the snow peak
    if (get(5, heightMap[5 + 5 * this.WX], 5) === 11) {
      set(5, heightMap[5 + 5 * this.WX], 5, 19);
      set(6, heightMap[6 + 5 * this.WX], 5, 19);
    }

    // Carve an explorable natural cave inside the hillside (near x=10..16, z=10..16)
    for (let y = 3; y <= 6; y++) {
      for (let z = 10; z <= 16; z++) {
        for (let x = 9; x <= 16; x++) {
          const dist = Math.hypot((x - 12) * 0.9, (y - 4.4) * 1.15, (z - 12.5) * 0.95);
          if (dist < 2.8) set(x, y, z, 0);
        }
      }
    }
    // Open cave mouth facing meadow (x=15..17, z=12..14, y=7..9 -> gently carved entrance)
    for (let x = 13; x <= 18; x++) {
      for (let z = 12; z <= 14; z++) {
        const yFloor = 6;
        for (let y = yFloor; y <= 8; y++) {
          if (y === yFloor && x >= 15) set(x, y, z, 17); // cobblestone stepping path
          else set(x, y, z, 0);
        }
      }
    }
    // Cave lantern + Gold & Diamond ore veins
    set(11, 4, 12, 14);
    set(9, 4, 11, 12); set(9, 5, 12, 12); set(10, 3, 13, 12);
    set(10, 4, 10, 13); set(11, 3, 10, 13); set(12, 5, 9, 13);
    // Scattered underground ores in stone layer
    for (let i = 0; i < 18; i++) {
      const ox = 2 + Math.floor(rnd() * (this.WX - 4));
      const oz = 2 + Math.floor(rnd() * (this.WZ - 4));
      const oy = 1 + Math.floor(rnd() * 4);
      if (get(ox, oy, oz) === 3) set(ox, oy, oz, rnd() < 0.42 ? 13 : 12);
    }

    // ------------------------------------------------------------------
    // STARTER WOODEN CABIN (x=21..27, z=20..26, ground y=7)
    // ------------------------------------------------------------------
    const cx0 = 21, cx1 = 27, cz0 = 20, cz1 = 26, fy = 7;
    // Clear interior space & front porch
    for (let y = fy + 1; y <= fy + 7; y++) {
      for (let z = cz0 - 2; z <= cz1 + 2; z++) {
        for (let x = cx0 - 2; x <= cx1 + 2; x++) {
          set(x, y, z, 0);
        }
      }
    }
    // Cobblestone floor + front stepping stone path
    for (let z = cz0; z <= cz1; z++) {
      for (let x = cx0; x <= cx1; x++) set(x, fy, z, 17);
    }
    for (let z = cz0 - 3; z <= cz0 - 1; z++) set(24, fy, z, 17);
    // Flower planters flanking the front entrance
    set(22, fy + 1, cz0 - 1, 15);
    set(26, fy + 1, cz0 - 1, 15);
    set(23, fy + 1, cz0 - 1, 14); // porch lantern
    set(25, fy + 1, cz0 - 1, 14);

    // Walls (y = fy+1 .. fy+3)
    for (let y = fy + 1; y <= fy + 3; y++) {
      for (let x = cx0; x <= cx1; x++) {
        set(x, y, cz0, 5);
        set(x, y, cz1, 5);
      }
      for (let z = cz0; z <= cz1; z++) {
        set(cx0, y, z, 5);
        set(cx1, y, z, 5);
      }
      // Corner oak log pillars
      set(cx0, y, cz0, 4);
      set(cx1, y, cz0, 4);
      set(cx0, y, cz1, 4);
      set(cx1, y, cz1, 4);
    }
    // Front doorway (open 1-wide, 2-tall facing spawn)
    set(24, fy + 1, cz0, 0);
    set(24, fy + 2, cz0, 0);
    // Glass windows
    set(22, fy + 2, cz0, 8); set(26, fy + 2, cz0, 8);
    set(cx0, fy + 2, 22, 8); set(cx0, fy + 2, 24, 8);
    set(cx1, fy + 2, 22, 8); set(cx1, fy + 2, 24, 8);
    set(23, fy + 2, cz1, 8); set(24, fy + 2, cz1, 8); set(25, fy + 2, cz1, 8);

    // Cozy interior: bookshelf, table & glowing lantern
    set(22, fy + 1, 25, 20); set(23, fy + 1, 25, 20);
    set(22, fy + 2, 25, 20);
    set(26, fy + 1, 25, 14);
    set(25, fy + 1, 23, 5);

    // Pitched plank roof with overhang & brick chimney
    for (let z = cz0 - 1; z <= cz1 + 1; z++) {
      for (let x = cx0 - 1; x <= cx1 + 1; x++) set(x, fy + 4, z, 5);
      for (let x = cx0; x <= cx1; x++) set(x, fy + 5, z, 5);
      for (let x = cx0 + 1; x <= cx1 - 1; x++) set(x, fy + 6, z, 5);
      for (let x = cx0 + 2; x <= cx1 - 2; x++) set(x, fy + 7, z, 4);
    }
    // Brick chimney on corner
    set(26, fy + 5, 24, 6);
    set(26, fy + 6, 24, 6);
    set(26, fy + 7, 24, 6);
    set(26, fy + 8, 24, 6);

    // Mixed Oak (4) and Birch (18) trees
    const treeSpots = [
      [14, 24, 4], [12, 32, 18], [18, 34, 4], [22, 39, 18],
      [33, 15, 4], [38, 12, 18], [41, 20, 4], [38, 41, 18],
      [21, 7, 18], [29, 7, 4], [16, 42, 4], [42, 36, 4],
      [8, 20, 18], [15, 29, 18]
    ];
    for (const [tx, tz, trunkId] of treeSpots) {
      if (tx < 3 || tx > this.WX - 4 || tz < 3 || tz > this.WZ - 4) continue;
      // Avoid cabin & spawn sightline
      if (tx >= 19 && tx <= 29 && tz >= 13 && tz <= 28) continue;
      const th = heightMap[tx + tz * this.WX];
      if (th <= WATER + 1 || th >= 11) continue;
      const trunkH = trunkId === 18 ? 5 : 4;
      for (let y = 1; y <= trunkH; y++) set(tx, th + y, tz, trunkId);
      for (let lx = -2; lx <= 2; lx++) {
        for (let lz = -2; lz <= 2; lz++) {
          for (let ly = trunkH - 1; ly <= trunkH + 1; ly++) {
            const topPen = ly === trunkH + 1 ? 1 : 0;
            if (Math.abs(lx) + Math.abs(lz) + topPen <= 3) {
              if (get(tx + lx, th + ly, tz + lz) === 0) {
                set(tx + lx, th + ly, tz + lz, 9);
              }
            }
          }
        }
      }
    }

    // Apply child's saved edits (backwards compatible)
    if (edits && typeof edits === 'object') {
      for (const [k, val] of Object.entries(edits)) {
        const [ex, ey, ez] = k.split(',').map(Number);
        if (this.inBounds(ex, ey, ez)) set(ex, ey, ez, val | 0);
      }
    }

    return { data, heightMap };
  },

  // --------------------------------------------------------------------------
  // OPEN / CLOSE
  // --------------------------------------------------------------------------
  open() {
    this.stop();
    window.Adilou.Minigames.mode = 'voxel';
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!profile) return;
    if (!profile.voxelWorld) {
      window.Adilou.Storage.ensureMigrations(profile);
    }

    const container = document.getElementById('screen-minigames');
    if (!container) return;

    const invHtml = this.BLOCKS.map(b => `
      <button type="button" class="voxel-inv-item" data-inv-block="${b.id}" title="${b.name}">
        <img src="${this.getBlockIconUrl(b)}" alt="${b.name}">
        <span>${b.name}</span>
      </button>
    `).join('');

    container.innerHTML = `
      <div class="voxel-world">
        <div class="voxel-topbar">
          <button type="button" class="btn btn-cream btn-sm" id="vx-back">⬅️ Fête Foraine</button>
          <span class="voxel-mission-pill" id="vx-mission">🎯 Défi…</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
            <button type="button" class="btn btn-yellow btn-sm" id="vx-daynight">☀️ Jour</button>
            <button type="button" class="btn btn-purple btn-sm" id="vx-fly">🪽 Voler</button>
            <button type="button" class="btn btn-cream btn-sm" id="vx-reset">🔄 Monde</button>
          </div>
        </div>

        <div class="voxel-canvas-wrap" id="voxel-canvas-wrap">
          <canvas id="voxel-canvas"></canvas>
          <div class="voxel-underwater" id="vx-underwater" aria-hidden="true"></div>
          <div class="voxel-pc-hint" id="vx-pc-hint">🖱️ Clic : viser • Gauche : casser • Droit : poser • ZQSD/Flèches • E : blocs • F : voler</div>
          <div class="voxel-crosshair" aria-hidden="true">+</div>

          <!-- Animated first-person held block -->
          <div class="voxel-held-wrap" id="vx-held-wrap" aria-hidden="true">
            <canvas id="vx-held-canvas" width="96" height="96"></canvas>
          </div>

          <!-- Left touch D-pad (kept visible for unified PC + tablet UI) -->
          <div class="voxel-dpad" aria-label="Déplacements">
            <div></div>
            <button type="button" class="vx-pad-btn" data-move="fwd" aria-label="Avancer">▲</button>
            <div></div>
            <button type="button" class="vx-pad-btn" data-move="left" aria-label="Gauche">◀</button>
            <button type="button" class="vx-pad-btn" data-move="back" aria-label="Reculer">▼</button>
            <button type="button" class="vx-pad-btn" data-move="right" aria-label="Droite">▶</button>
          </div>

          <!-- Right touch actions -->
          <div class="voxel-actions">
            <button type="button" class="vx-act-btn vx-break" id="vx-break-btn">🔨<span>Casser</span></button>
            <button type="button" class="vx-act-btn vx-place" id="vx-place-btn">🧱<span>Poser</span></button>
            <button type="button" class="vx-act-btn vx-jump" id="vx-jump-btn">⬆️<span>Sauter</span></button>
            <button type="button" class="vx-act-btn vx-down hidden" id="vx-down-btn">⬇️<span>Bas</span></button>
          </div>

          <!-- Creative 20-block inventory overlay (toggle with E or 🎒 Blocs) -->
          <div class="voxel-inv-overlay hidden" id="vx-inventory">
            <div class="voxel-inv-card">
              <div class="voxel-inv-head">
                <h3>🎒 Choisis un bloc (20 blocs)</h3>
                <button type="button" class="btn btn-cream btn-sm" id="vx-inv-close">✕ Fermer</button>
              </div>
              <div class="voxel-inv-grid">${invHtml}</div>
            </div>
          </div>

          <div id="vx-webgl-fallback" class="voxel-fallback hidden">
            <h3>😢 WebGL indisponible</h3>
            <p>Cet appareil ne supporte pas la 3D WebGL.</p>
          </div>
        </div>

        <div class="voxel-hotbar" id="voxel-hotbar"></div>
      </div>
    `;

    this.initEngine(profile);
  },

  stop() {
    if (this.breakTimer) {
      clearInterval(this.breakTimer);
      this.breakTimer = null;
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
      this.resizeHandler = null;
    }
    if (this.keyUpHandler) {
      window.removeEventListener('keyup', this.keyUpHandler);
      this.keyUpHandler = null;
    }
    if (this.mouseMoveHandler) {
      document.removeEventListener('mousemove', this.mouseMoveHandler);
      this.mouseMoveHandler = null;
    }
    if (this.blurHandler) {
      window.removeEventListener('blur', this.blurHandler);
      this.blurHandler = null;
    }
    if (this.pointerLockHandler) {
      document.removeEventListener('pointerlockchange', this.pointerLockHandler);
      this.pointerLockHandler = null;
    }
    if (document.pointerLockElement && document.exitPointerLock) {
      try { document.exitPointerLock(); } catch (_) {}
    }
    if (this.state) {
      this.state.active = false;
      this.state = null;
    }
  },

  // --------------------------------------------------------------------------
  // WEBGL 1.0 ENGINE
  // --------------------------------------------------------------------------
  initEngine(profile) {
    const canvas = document.getElementById('voxel-canvas');
    const wrap = document.getElementById('voxel-canvas-wrap');
    if (!canvas || !wrap) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) {
      document.getElementById('vx-webgl-fallback')?.classList.remove('hidden');
      document.getElementById('vx-back')?.addEventListener('click', () => window.Adilou.Minigames.renderHub());
      return;
    }

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec2 aUV;
      attribute float aShade;
      attribute float aGlow;
      uniform mat4 uMVP;
      uniform vec3 uCamPos;
      varying vec2 vUV;
      varying float vShade;
      varying float vGlow;
      varying float vDist;
      void main() {
        gl_Position = uMVP * vec4(aPos, 1.0);
        vUV = aUV;
        vShade = aShade;
        vGlow = aGlow;
        vDist = length(aPos - uCamPos);
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform sampler2D uTex;
      uniform vec3 uFogColor;
      uniform float uAmbient;
      varying vec2 vUV;
      varying float vShade;
      varying float vGlow;
      varying float vDist;
      void main() {
        vec4 c = texture2D(uTex, vUV);
        if (c.a < 0.08) discard;
        float light = mix(vShade * uAmbient, 1.0, vGlow);
        vec3 lit = c.rgb * light;
        float fog = clamp((vDist - 24.0) / 34.0, 0.0, 1.0);
        gl_FragColor = vec4(mix(lit, uFogColor, fog), c.a);
      }
    `;
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const loc = {
      aPos: gl.getAttribLocation(prog, 'aPos'),
      aUV: gl.getAttribLocation(prog, 'aUV'),
      aShade: gl.getAttribLocation(prog, 'aShade'),
      aGlow: gl.getAttribLocation(prog, 'aGlow'),
      uMVP: gl.getUniformLocation(prog, 'uMVP'),
      uCamPos: gl.getUniformLocation(prog, 'uCamPos'),
      uTex: gl.getUniformLocation(prog, 'uTex'),
      uFogColor: gl.getUniformLocation(prog, 'uFogColor'),
      uAmbient: gl.getUniformLocation(prog, 'uAmbient')
    };

    // Solid-color shader for selection box, articulated mobs, clouds, stars, particles & sun/moon
    const vsCol = `attribute vec3 aPos; attribute vec3 aCol; uniform mat4 uMVP; varying vec3 vCol; void main(){ gl_Position = uMVP * vec4(aPos,1.0); vCol = aCol; }`;
    const fsCol = `precision mediump float; varying vec3 vCol; void main(){ gl_FragColor = vec4(vCol, 1.0); }`;
    const progCol = gl.createProgram();
    gl.attachShader(progCol, compile(gl.VERTEX_SHADER, vsCol));
    gl.attachShader(progCol, compile(gl.FRAGMENT_SHADER, fsCol));
    gl.linkProgram(progCol);
    const colLoc = {
      aPos: gl.getAttribLocation(progCol, 'aPos'),
      aCol: gl.getAttribLocation(progCol, 'aCol'),
      uMVP: gl.getUniformLocation(progCol, 'uMVP')
    };

    // Upload pixel-art atlas texture
    const atlas = this.buildAtlas();
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const vxData = profile.voxelWorld || { seed: 42, edits: {}, missionsDone: [] };
    const world = this.generateWorld(vxData.seed || 42, vxData.edits || {});

    // Generate 10 drifting 3D clouds
    const clouds = [];
    for (let i = 0; i < 10; i++) {
      clouds.push({
        x: (i * 5.2 + 3) % (this.WX + 12) - 6,
        y: 23.5 + (i % 3) * 1.3,
        z: ((i * 11 + 5) % (this.WZ + 6)) - 3,
        w: 4 + (i % 3) * 1.6,
        d: 3 + ((i + 1) % 2) * 1.5,
        speed: 0.45 + (i % 3) * 0.14
      });
    }

    // Generate 36 twinkling night stars
    const stars = [];
    let ss = 12345;
    const srnd = () => { ss = (ss * 16807) % 2147483647; return (ss - 1) / 2147483646; };
    for (let i = 0; i < 36; i++) {
      const ang = srnd() * Math.PI * 2;
      const rad = 28 + srnd() * 32;
      stars.push({
        x: 24 + Math.cos(ang) * rad,
        y: 26 + srnd() * 20,
        z: 24 + Math.sin(ang) * rad,
        size: 0.25 + srnd() * 0.22,
        phase: srnd() * Math.PI * 2
      });
    }

    const state = {
      active: true,
      worldData: world.data,
      heightMap: world.heightMap,
      hotbar: this.DEFAULT_HOTBAR.slice(),
      hotbarIdx: 4, // Briques
      selectedBlock: this.DEFAULT_HOTBAR[4],
      inventoryOpen: false,
      pointerLocked: false,
      night: false,
      flying: false,
      px: 24.5, py: 10.0, pz: 15.5,
      vy: 0,
      yaw: 0.04,
      pitch: -0.10,
      fov: 1.05,
      bobPhase: 0,
      bobAmt: 0,
      swingT: 0,
      onGround: false,
      inWater: false,
      lastSpaceTap: 0,
      keys: {},
      move: { fwd: false, back: false, left: false, right: false, down: false },
      opaqueBuf: gl.createBuffer(), opaqueCount: 0,
      transBuf: gl.createBuffer(), transCount: 0,
      lineBuf: gl.createBuffer(),
      dynBuf: gl.createBuffer(),
      target: null,
      particles: [],
      clouds,
      stars,
      missionProgress: { placed: 0, broken: 0, byBlock: {} },
      mobs: [
        { x: 19, z: 18, ang: 0.4, speed: 0.85, kind: 'sheep', legPhase: 0 },
        { x: 29, z: 19, ang: 2.3, speed: 0.78, kind: 'pig', legPhase: 1.2 },
        { x: 20, z: 29, ang: 4.1, speed: 1.15, kind: 'fox', legPhase: 2.4 },
        { x: 30, z: 24, ang: 1.5, speed: 0.7, kind: 'cow', legPhase: 0.7 },
        { x: 26, z: 14, ang: 3.1, speed: 1.05, kind: 'chicken', legPhase: 3.0 },
        { x: 16, z: 22, ang: 0.9, speed: 0.72, kind: 'sheep', legPhase: 1.9 }
      ],
      dragId: null,
      dragPointerType: '',
      dragDownX: 0,
      dragDownY: 0,
      dragMoved: false,
      lastX: 0,
      lastY: 0,
      rebuildMesh: null,
      setFlying: null,
      setNight: null,
      selectHotbarIdx: null,
      toggleInventory: null
    };
    this.state = state;

    const getV = (x, y, z) => (this.inBounds(x, y, z) ? state.worldData[this.idx(x, y, z)] : 0);
    const isSolidAt = (x, y, z) => {
      const id = getV(Math.floor(x), Math.floor(y), Math.floor(z));
      if (!id) return false;
      const b = this.getBlock(id);
      return b ? b.solid : false;
    };

    const getLiveGroundY = (x, z) => {
      const bx = Math.max(0, Math.min(this.WX - 1, Math.floor(x)));
      const bz = Math.max(0, Math.min(this.WZ - 1, Math.floor(z)));
      for (let y = this.WY - 1; y >= 0; y--) {
        const id = state.worldData[this.idx(bx, y, bz)];
        if (id && id !== 10) {
          const b = this.getBlock(id);
          if (b && b.solid) return y + 1;
        }
      }
      return 1;
    };

    // Place player cleanly above spawn facing the starter cabin
    state.py = getLiveGroundY(state.px, state.pz) + 1.56;

    // 3-axis AABB collision check (smooth wall sliding + ceiling check)
    const R = 0.28;
    const FEET = 1.52;
    const HEAD = 0.14;
    const collidesAt = (px, py, pz) => {
      const xs = [px - R, px + R];
      const zs = [pz - R, pz + R];
      const ys = [py - FEET + 0.06, py - FEET * 0.5, py + HEAD];
      for (let yi = 0; yi < ys.length; yi++) {
        for (let zi = 0; zi < zs.length; zi++) {
          for (let xi = 0; xi < xs.length; xi++) {
            if (isSolidAt(xs[xi], ys[yi], zs[zi])) return true;
          }
        }
      }
      return false;
    };

    // Face-culled mesh builder
    const FACES = [
      { dir: [0, 1, 0], shade: 1.0, face: 'top', verts: [[0,1,0],[0,1,1],[1,1,1],[1,1,0]] },
      { dir: [0, -1, 0], shade: 0.58, face: 'bot', verts: [[0,0,1],[0,0,0],[1,0,0],[1,0,1]] },
      { dir: [0, 0, 1], shade: 0.86, face: 'side', verts: [[0,1,1],[0,0,1],[1,0,1],[1,1,1]] },
      { dir: [0, 0, -1], shade: 0.82, face: 'side', verts: [[1,1,0],[1,0,0],[0,0,0],[0,1,0]] },
      { dir: [1, 0, 0], shade: 0.76, face: 'side', verts: [[1,1,1],[1,0,1],[1,0,0],[1,1,0]] },
      { dir: [-1, 0, 0], shade: 0.72, face: 'side', verts: [[0,1,0],[0,0,0],[0,0,1],[0,1,1]] }
    ];
    const UVS = [[0, 0], [0, 1], [1, 1], [1, 0]];
    const QUAD_IDX = [0, 1, 2, 0, 2, 3];

    const rebuildMesh = () => {
      const op = [];
      const tr = [];
      const UV_UNIT = 1 / 16;
      const EPS = 0.002;
      const WX = this.WX, WY = this.WY, WZ = this.WZ;
      const data = state.worldData;
      const blocks = this.BLOCKS;
      for (let y = 0; y < WY; y++) {
        const yOff = WZ * y;
        for (let z = 0; z < WZ; z++) {
          const baseIdx = WX * (z + yOff);
          for (let x = 0; x < WX; x++) {
            const id = data[x + baseIdx];
            if (!id) continue;
            const b = blocks[id - 1];
            if (!b) continue;
            const target = b.trans ? tr : op;
            const glow = b.glow ? 1.0 : 0.0;

            for (let fi = 0; fi < 6; fi++) {
              const f = FACES[fi];
              const nx = x + f.dir[0], ny = y + f.dir[1], nz = z + f.dir[2];
              const nid = (nx >= 0 && nx < WX && ny >= 0 && ny < WY && nz >= 0 && nz < WZ)
                ? data[nx + WX * (nz + WZ * ny)]
                : 0;
              if (nid) {
                const nb = blocks[nid - 1];
                if (nb && (!nb.trans || (b.trans && nid === id))) continue;
              }
              const tileIdx = b[f.face];
              const u0 = (tileIdx % 16) * UV_UNIT + EPS;
              const v0 = Math.floor(tileIdx / 16) * UV_UNIT + EPS;
              const u1 = u0 + UV_UNIT - EPS * 2;
              const v1 = v0 + UV_UNIT - EPS * 2;
              const shade = f.shade;
              for (let k = 0; k < 6; k++) {
                const qi = QUAD_IDX[k];
                const v = f.verts[qi];
                const uv = UVS[qi];
                target.push(
                  x + v[0], y + v[1], z + v[2],
                  uv[0] ? u1 : u0, uv[1] ? v1 : v0,
                  shade, glow
                );
              }
            }
          }
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, state.opaqueBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(op), gl.STATIC_DRAW);
      state.opaqueCount = op.length / 7;

      gl.bindBuffer(gl.ARRAY_BUFFER, state.transBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(tr), gl.STATIC_DRAW);
      state.transCount = tr.length / 7;
    };
    state.rebuildMesh = rebuildMesh;
    rebuildMesh();

    // Hotbar & Held Block UI sync
    const heldCanvas = document.getElementById('vx-held-canvas');
    const heldWrap = document.getElementById('vx-held-wrap');
    const hotbarEl = document.getElementById('voxel-hotbar');
    const hintEl = document.getElementById('vx-pc-hint');
    const underwaterEl = document.getElementById('vx-underwater');
    const invOverlay = document.getElementById('vx-inventory');

    const updateHeldBlock = () => {
      const b = this.getBlock(state.selectedBlock);
      if (b) this.drawHeldBlock(heldCanvas, b);
    };

    const renderHotbar = () => {
      if (!hotbarEl) return;
      const slotsHtml = state.hotbar.map((id, i) => {
        const b = this.getBlock(id) || this.BLOCKS[0];
        return `
          <button type="button" class="voxel-slot ${i === state.hotbarIdx ? 'active' : ''}" data-slot-idx="${i}" title="${i + 1}. ${b.name}">
            <span class="voxel-slot-num">${i + 1}</span>
            <img src="${this.getBlockIconUrl(b)}" alt="${b.name}">
            <span>${b.name}</span>
          </button>
        `;
      }).join('');
      hotbarEl.innerHTML = `${slotsHtml}<button type="button" class="voxel-slot voxel-inv-btn" id="vx-inv-btn" title="Ouvrir tous les blocs (E)"><span class="voxel-inv-emoji">🎒</span><span>Blocs (E)</span></button>`;
      hotbarEl.querySelectorAll('[data-slot-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.Adilou.Audio.playClick();
          selectHotbarIdx(Number(btn.dataset.slotIdx));
        });
      });
      document.getElementById('vx-inv-btn')?.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        toggleInventory();
      });
    };

    const selectHotbarIdx = (idx) => {
      const i = ((idx % 9) + 9) % 9;
      state.hotbarIdx = i;
      state.selectedBlock = state.hotbar[i];
      hotbarEl?.querySelectorAll('[data-slot-idx]').forEach(b => {
        b.classList.toggle('active', Number(b.dataset.slotIdx) === i);
      });
      updateHeldBlock();
    };
    state.selectHotbarIdx = selectHotbarIdx;

    const updateHint = () => {
      if (!hintEl) return;
      if (state.inventoryOpen) {
        hintEl.textContent = '🎒 Choisis un bloc à placer dans la case active • E ou Échap : fermer';
      } else if (state.pointerLocked) {
        hintEl.textContent = '🔒 Souris verrouillée • Clic G : casser • Clic D : poser • Molette / 1-9 • Échap : libérer';
      } else {
        hintEl.textContent = '🖱️ Clic : viser • G : casser • D : poser • ZQSD/Flèches • E : blocs • F : voler • N : nuit';
      }
    };

    const clearHeldInputs = () => {
      state.keys = {};
      state.move.fwd = false;
      state.move.back = false;
      state.move.left = false;
      state.move.right = false;
      state.move.down = false;
      if (this.breakTimer) {
        clearInterval(this.breakTimer);
        this.breakTimer = null;
      }
      document.querySelectorAll('.vx-pad-btn.pressed').forEach(b => b.classList.remove('pressed'));
    };

    const toggleInventory = (forceState) => {
      const next = typeof forceState === 'boolean' ? forceState : !state.inventoryOpen;
      state.inventoryOpen = next;
      invOverlay?.classList.toggle('hidden', !next);
      if (next) {
        clearHeldInputs();
        if (document.pointerLockElement && document.exitPointerLock) {
          try { document.exitPointerLock(); } catch (_) {}
        }
      }
      updateHint();
    };
    state.toggleInventory = toggleInventory;

    renderHotbar();
    updateHeldBlock();
    updateHint();

    // Minimal matrix helpers
    const mat4Mul = (a, b) => {
      const o = new Float32Array(16);
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          o[j * 4 + i] = a[i] * b[j * 4] + a[i + 4] * b[j * 4 + 1] + a[i + 8] * b[j * 4 + 2] + a[i + 12] * b[j * 4 + 3];
        }
      }
      return o;
    };
    const mat4Perspective = (fov, aspect, near, far) => {
      const f = 1 / Math.tan(fov / 2);
      const nf = 1 / (near - far);
      return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
    };
    const mat4LookAt = (ex, ey, ez, cx, cy, cz) => {
      let fx = cx - ex, fy = cy - ey, fz = cz - ez;
      let fl = Math.hypot(fx, fy, fz) || 1;
      fx /= fl; fy /= fl; fz /= fl;
      let sx = -fz, sy = 0, sz = fx;
      let sl = Math.hypot(sx, sy, sz) || 1;
      sx /= sl; sz /= sl;
      const ux = sy * fz - sz * fy;
      const uy = sz * fx - sx * fz;
      const uz = sx * fy - sy * fx;
      return new Float32Array([
        sx, ux, -fx, 0,
        sy, uy, -fy, 0,
        sz, uz, -fz, 0,
        -(sx * ex + sy * ey + sz * ez),
        -(ux * ex + uy * ey + uz * ez),
        fx * ex + fy * ey + fz * ez,
        1
      ]);
    };

    const raycast = () => {
      const dirX = Math.cos(state.pitch) * Math.sin(state.yaw);
      const dirY = Math.sin(state.pitch);
      const dirZ = Math.cos(state.pitch) * Math.cos(state.yaw);
      let x = state.px, y = state.py, z = state.pz;
      let lastX = Math.floor(x), lastY = Math.floor(y), lastZ = Math.floor(z);
      const step = 0.06;
      for (let t = 0; t < 7.2; t += step) {
        x = state.px + dirX * t;
        y = state.py + dirY * t;
        z = state.pz + dirZ * t;
        const bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
        const id = getV(bx, by, bz);
        if (id && id !== 10) {
          return { x: bx, y: by, z: bz, placeX: lastX, placeY: lastY, placeZ: lastZ, id };
        }
        lastX = bx; lastY = by; lastZ = bz;
      }
      return null;
    };

    const pushBoxVerts = (out, x0, y0, z0, x1, y1, z1, col) => {
      const v = [
        [x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],
        [x0,y0,z1],[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],
        [x0,y1,z1],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],
        [x1,y1,z0],[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],
        [x1,y1,z1],[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],
        [x0,y1,z0],[x0,y0,z0],[x0,y0,z1],[x0,y1,z1]
      ];
      const sh = [1.0, 0.65, 0.9, 0.85, 0.78, 0.74];
      for (let f = 0; f < 6; f++) {
        const s = sh[f];
        for (let k = 0; k < 6; k++) {
          const pt = v[f * 4 + QUAD_IDX[k]];
          out.push(pt[0], pt[1], pt[2], col[0] * s, col[1] * s, col[2] * s);
        }
      }
    };

    // Rotated box helper for articulated walking mobs
    const pushOrientedBox = (out, cx, cy, cz, ang, lx0, ly0, lz0, lx1, ly1, lz1, col, swingX = 0) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const tf = (lx, ly, lz) => [
        cx + lx * ca - lz * sa,
        cy + ly,
        cz + lx * sa + lz * ca
      ];
      // Optional simple pitch-like shift on bottom vertices for swinging legs
      const corners = [
        tf(lx0, ly1, lz0), tf(lx0, ly1, lz1), tf(lx1, ly1, lz1), tf(lx1, ly1, lz0),
        tf(lx0 + swingX, ly0, lz1), tf(lx0 + swingX, ly0, lz0), tf(lx1 + swingX, ly0, lz0), tf(lx1 + swingX, ly0, lz1)
      ];
      const faceIdx = [
        [0, 1, 2, 3], // top
        [4, 5, 6, 7], // bot
        [1, 4, 7, 2], // +z
        [3, 6, 5, 0], // -z
        [2, 7, 6, 3], // +x
        [0, 5, 4, 1]  // -x
      ];
      const sh = [1.0, 0.62, 0.9, 0.84, 0.78, 0.72];
      for (let f = 0; f < 6; f++) {
        const s = sh[f];
        const fi = faceIdx[f];
        for (let k = 0; k < 6; k++) {
          const pt = corners[fi[QUAD_IDX[k]]];
          out.push(pt[0], pt[1], pt[2], col[0] * s, col[1] * s, col[2] * s);
        }
      }
    };

    // 3D debris particles
    const spawnParticles = (bx, by, bz, block, count = 12, festive = false) => {
      const rainbow = [
        [0.98, 0.25, 0.25], [0.98, 0.82, 0.16], [0.18, 0.82, 0.36],
        [0.24, 0.56, 0.98], [0.94, 0.28, 0.68], [0.68, 0.34, 0.98]
      ];
      const baseCol = (block && block.col) || [0.8, 0.8, 0.8];
      for (let i = 0; i < count; i++) {
        const col = festive
          ? rainbow[i % rainbow.length]
          : [
              Math.min(1, Math.max(0.05, baseCol[0] + (Math.random() - 0.5) * 0.14)),
              Math.min(1, Math.max(0.05, baseCol[1] + (Math.random() - 0.5) * 0.14)),
              Math.min(1, Math.max(0.05, baseCol[2] + (Math.random() - 0.5) * 0.14))
            ];
        state.particles.push({
          x: bx + 0.2 + Math.random() * 0.6,
          y: by + 0.2 + Math.random() * 0.6,
          z: bz + 0.2 + Math.random() * 0.6,
          vx: (Math.random() - 0.5) * (festive ? 7.2 : 3.6),
          vy: (festive ? 3.5 : 1.6) + Math.random() * (festive ? 4.5 : 2.8),
          vz: (Math.random() - 0.5) * (festive ? 7.2 : 3.6),
          size: festive ? 0.11 + Math.random() * 0.08 : 0.08 + Math.random() * 0.07,
          col,
          life: festive ? 0.95 : 0.55
        });
      }
      if (state.particles.length > 160) {
        state.particles.splice(0, state.particles.length - 160);
      }
    };

    // Mission helper
    const getActiveMission = () => {
      const p = window.Adilou.Storage.getActiveProfile();
      const done = p?.voxelWorld?.missionsDone || [];
      return this.MISSIONS.find(m => !done.includes(m.id)) || null;
    };
    const updateMissionUI = () => {
      const el = document.getElementById('vx-mission');
      if (!el) return;
      const m = getActiveMission();
      if (!m) {
        el.textContent = '👑 Tous les défis réussis ! Mode libre';
        return;
      }
      el.textContent = `🎯 ${m.text} (+${m.reward} ☀️)`;
    };
    const checkMissions = (action, blockId, yVal) => {
      const m = getActiveMission();
      if (!m) return;
      let ok = false;
      if (m.id === 'place_5' && action === 'place' && state.missionProgress.placed >= 5) ok = true;
      if (m.id === 'break_5' && action === 'break' && state.missionProgress.broken >= 5) ok = true;
      if (m.blockId && action === 'place' && blockId === m.blockId && (!m.requireNight || state.night)) {
        if ((state.missionProgress.byBlock[blockId] || 0) >= m.goal) ok = true;
      }
      if (m.anyOf && action === 'place' && m.anyOf.includes(blockId)) ok = true;
      if (m.requireY && action === 'place' && yVal >= m.requireY) ok = true;
      if (ok) {
        window.Adilou.Storage.completeVoxelMission(m.id, m.reward);
        window.Adilou.App.updateHUD(true);
        window.Adilou.Audio.playFanfare();
        window.Adilou.App.launchConfetti();
        window.Adilou.App.toast(`🎉 Défi réussi : ${m.text} (+${m.reward} ☀️) !`);
        updateMissionUI();
      }
    };
    updateMissionUI();

    const triggerSwing = () => { state.swingT = 1.0; };

    const doBreak = () => {
      if (state.inventoryOpen) return;
      const hit = raycast();
      if (!hit || hit.y === 0) return;
      const block = this.getBlock(hit.id);
      triggerSwing();
      state.worldData[this.idx(hit.x, hit.y, hit.z)] = 0;
      window.Adilou.Storage.saveVoxelEdit(hit.x, hit.y, hit.z, 0);
      window.Adilou.Storage.unlockSticker('petit_batisseur');

      if (hit.id === 16) {
        // Festive Confetti TNT burst: gentle 1-block dig + rainbow cubes!
        for (let dy = -1; dy <= 1; dy++) {
          for (let dz = -1; dz <= 1; dz++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > 1) continue;
              const nx = hit.x + dx, ny = hit.y + dy, nz = hit.z + dz;
              if (ny <= 0 || !this.inBounds(nx, ny, nz)) continue;
              const nid = state.worldData[this.idx(nx, ny, nz)];
              if (nid && nid !== 10 && nid !== 14) {
                state.worldData[this.idx(nx, ny, nz)] = 0;
                window.Adilou.Storage.saveVoxelEdit(nx, ny, nz, 0);
              }
            }
          }
        }
        spawnParticles(hit.x, hit.y, hit.z, block, 28, true);
        this.playBlockSound('tnt', true);
        window.Adilou.App.launchConfetti();
      } else {
        spawnParticles(hit.x, hit.y, hit.z, block, 13, false);
        this.playBlockSound(block ? block.mat : 'dirt', true);
      }

      rebuildMesh();
      state.missionProgress.broken += 1;
      checkMissions('break', hit.id, hit.y);
    };

    const doPlace = () => {
      if (state.inventoryOpen) return;
      const hit = raycast();
      if (!hit) return;
      const { placeX: tx, placeY: ty, placeZ: tz } = hit;
      if (!this.inBounds(tx, ty, tz)) return;
      // Avoid trapping player inside newly placed solid block
      const b = this.getBlock(state.selectedBlock);
      if (b && b.solid) {
        const overlapsX = tx + 1 > state.px - R && tx < state.px + R;
        const overlapsZ = tz + 1 > state.pz - R && tz < state.pz + R;
        const overlapsY = ty + 1 > state.py - FEET && ty < state.py + HEAD;
        if (overlapsX && overlapsZ && overlapsY) return;
      }

      triggerSwing();
      state.worldData[this.idx(tx, ty, tz)] = state.selectedBlock;
      window.Adilou.Storage.saveVoxelEdit(tx, ty, tz, state.selectedBlock);
      window.Adilou.Storage.unlockSticker('petit_batisseur');
      rebuildMesh();

      if (state.selectedBlock === 16) {
        spawnParticles(tx, ty, tz, b, 24, true);
        this.playBlockSound('tnt', false);
        window.Adilou.App.launchConfetti();
      } else {
        spawnParticles(tx, ty, tz, b, 5, false);
        this.playBlockSound(b ? b.mat : 'stone', false);
      }

      state.missionProgress.placed += 1;
      state.missionProgress.byBlock[state.selectedBlock] = (state.missionProgress.byBlock[state.selectedBlock] || 0) + 1;
      checkMissions('place', state.selectedBlock, ty);
    };

    const doPickBlock = () => {
      if (state.inventoryOpen) return;
      const hit = raycast();
      if (!hit || !hit.id) return;
      const existingIdx = state.hotbar.indexOf(hit.id);
      if (existingIdx !== -1) {
        selectHotbarIdx(existingIdx);
      } else {
        state.hotbar[state.hotbarIdx] = hit.id;
        state.selectedBlock = hit.id;
        renderHotbar();
        updateHeldBlock();
      }
      window.Adilou.Audio.playClick();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = Math.max(260, Math.floor(wrap.clientHeight));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(resize);
    this.resizeHandler = resize;
    window.addEventListener('resize', resize);

    // Pointer Lock listener
    this.pointerLockHandler = () => {
      state.pointerLocked = document.pointerLockElement === canvas;
      if (!state.pointerLocked) {
        clearHeldInputs();
      }
      updateHint();
    };
    document.addEventListener('pointerlockchange', this.pointerLockHandler);

    // Mouse look while Pointer Lock is engaged
    this.mouseMoveHandler = (e) => {
      if (!state.active || !state.pointerLocked || state.inventoryOpen) return;
      const mx = Math.abs(e.movementX) < 200 ? e.movementX : 0;
      const my = Math.abs(e.movementY) < 200 ? e.movementY : 0;
      state.yaw -= mx * 0.0024;
      state.pitch = Math.max(-1.42, Math.min(1.42, state.pitch - my * 0.0024));
    };
    document.addEventListener('mousemove', this.mouseMoveHandler);

    // Clear inputs if window loses focus
    this.blurHandler = () => clearHeldInputs();
    window.addEventListener('blur', this.blurHandler);

    // Canvas pointer interactions (Mouse FPS + Touch Drag unified)
    const startBreakHold = () => {
      if (this.breakTimer) clearInterval(this.breakTimer);
      this.breakTimer = setInterval(() => {
        if (!state.active || state.inventoryOpen) {
          clearInterval(this.breakTimer);
          this.breakTimer = null;
          return;
        }
        doBreak();
      }, 260);
    };
    const stopBreakHold = () => {
      if (this.breakTimer) {
        clearInterval(this.breakTimer);
        this.breakTimer = null;
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (state.inventoryOpen) return;
      e.preventDefault();
      if (e.pointerType === 'mouse') {
        if (e.button === 1) {
          doPickBlock();
          return;
        }
        if (e.button === 2) {
          doPlace();
          return;
        }
        if (state.pointerLocked) {
          if (e.button === 0) {
            doBreak();
            startBreakHold();
          }
          return;
        }
        // Request pointer lock on mouse left-click; also track drag fallback
        if (e.button === 0 && canvas.requestPointerLock) {
          try {
            const p = canvas.requestPointerLock();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch (_) {}
        }
      }
      if (state.dragId !== null) return;
      state.dragId = e.pointerId;
      state.dragPointerType = e.pointerType || 'touch';
      state.dragDownX = e.clientX;
      state.dragDownY = e.clientY;
      state.dragMoved = false;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }, { passive: false });

    canvas.addEventListener('pointermove', (e) => {
      if (state.pointerLocked) return;
      if (e.pointerId !== state.dragId) return;
      e.preventDefault();
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      if (Math.hypot(e.clientX - state.dragDownX, e.clientY - state.dragDownY) > 6) {
        state.dragMoved = true;
      }
      state.yaw -= dx * 0.0062;
      state.pitch = Math.max(-1.42, Math.min(1.42, state.pitch - dy * 0.0062));
    }, { passive: false });

    const endDrag = (e) => {
      if (e.button === 0) stopBreakHold();
      if (e.pointerId === state.dragId) {
        // Fallback if pointer lock wasn't granted: crisp left click breaks block
        if (state.dragPointerType === 'mouse' && !state.pointerLocked && !state.dragMoved && e.button === 0) {
          doBreak();
        }
        state.dragId = null;
      }
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); });

    // Mouse wheel cycles hotbar slots 1..9
    wrap.addEventListener('wheel', (e) => {
      if (state.inventoryOpen) return;
      e.preventDefault();
      const dir = e.deltaY > 0 ? 1 : -1;
      selectHotbarIdx(state.hotbarIdx + dir);
    }, { passive: false });

    // Creative 20-block inventory clicks
    invOverlay?.addEventListener('click', (e) => {
      if (e.target === invOverlay) toggleInventory(false);
    });
    document.getElementById('vx-inv-close')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      toggleInventory(false);
    });
    invOverlay?.querySelectorAll('[data-inv-block]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.invBlock);
        window.Adilou.Audio.playClick();
        state.hotbar[state.hotbarIdx] = id;
        state.selectedBlock = id;
        renderHotbar();
        updateHeldBlock();
        toggleInventory(false);
      });
    });

    // Topbar toggles
    const setDayNight = (isNight) => {
      state.night = isNight;
      const btn = document.getElementById('vx-daynight');
      if (btn) {
        btn.textContent = state.night ? '🌙 Nuit' : '☀️ Jour';
        btn.className = `btn btn-sm ${state.night ? 'btn-purple' : 'btn-yellow'}`;
      }
    };
    state.setNight = setDayNight;

    const setFlying = (isFlying) => {
      state.flying = isFlying;
      state.vy = 0;
      const btn = document.getElementById('vx-fly');
      if (btn) {
        btn.className = `btn btn-sm ${state.flying ? 'btn-green' : 'btn-purple'}`;
        btn.textContent = state.flying ? '🪽 Vol ON' : '🪽 Voler';
      }
      document.getElementById('vx-down-btn')?.classList.toggle('hidden', !state.flying);
      const jb = document.getElementById('vx-jump-btn');
      if (jb) jb.innerHTML = state.flying ? '⬆️<span>Haut</span>' : '⬆️<span>Sauter</span>';
    };
    state.setFlying = setFlying;

    document.getElementById('vx-back')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.renderHub();
    });
    document.getElementById('vx-daynight')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      setDayNight(!state.night);
    });
    document.getElementById('vx-fly')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      setFlying(!state.flying);
    });
    document.getElementById('vx-reset')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.App.openModal(`
        <div style="font-size:2.6rem;">🌍✨</div>
        <h2 style="margin:6px 0;font-size:1.5rem;font-weight:900;">Créer un nouveau monde ?</h2>
        <p style="margin:0 0 18px;font-weight:700;color:#64748b;">Tes constructions actuelles seront remplacées par une nouvelle île !</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-cream" id="vx-rst-cancel">Annuler</button>
          <button type="button" class="btn btn-orange" id="vx-rst-ok">🔄 Nouveau monde</button>
        </div>
      `);
      document.getElementById('vx-rst-cancel')?.addEventListener('click', () => window.Adilou.App.closeModal());
      document.getElementById('vx-rst-ok')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        const newSeed = Math.floor(Math.random() * 9999) + 1;
        window.Adilou.Storage.resetVoxelWorld(newSeed);
        const w = this.generateWorld(newSeed, {});
        state.worldData = w.data;
        state.heightMap = w.heightMap;
        state.px = 24.5; state.pz = 15.5;
        state.yaw = 0.04; state.pitch = -0.10;
        state.py = getLiveGroundY(state.px, state.pz) + 1.56;
        state.particles = [];
        rebuildMesh();
        window.Adilou.App.toast('🌍 Nouvelle île créée !');
      });
    });

    // Touch action buttons
    document.getElementById('vx-break-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); doBreak(); });
    document.getElementById('vx-place-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); doPlace(); });
    document.getElementById('vx-jump-btn')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (state.flying || state.inWater) state.keys.touchUp = true;
      else if (state.onGround) { state.vy = 7.4; state.onGround = false; }
    });
    document.getElementById('vx-jump-btn')?.addEventListener('pointerup', () => { state.keys.touchUp = false; });
    document.getElementById('vx-jump-btn')?.addEventListener('pointercancel', () => { state.keys.touchUp = false; });
    document.getElementById('vx-down-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); state.move.down = true; });
    document.getElementById('vx-down-btn')?.addEventListener('pointerup', () => { state.move.down = false; });
    document.getElementById('vx-down-btn')?.addEventListener('pointercancel', () => { state.move.down = false; });

    document.querySelectorAll('[data-move]').forEach(btn => {
      const dir = btn.dataset.move;
      btn.addEventListener('pointerdown', (e) => { e.preventDefault(); state.move[dir] = true; btn.classList.add('pressed'); });
      const stopM = () => { state.move[dir] = false; btn.classList.remove('pressed'); };
      btn.addEventListener('pointerup', stopM);
      btn.addEventListener('pointercancel', stopM);
      btn.addEventListener('pointerleave', stopM);
    });

    this.keyUpHandler = (e) => {
      state.keys[e.code] = false;
      const lk = e.key ? e.key.toLowerCase() : '';
      if (lk === 'z' || lk === 'w') state.keys._fwdKey = false;
      if (lk === 'q' || lk === 'a') state.keys._leftKey = false;
    };
    window.addEventListener('keyup', this.keyUpHandler);

    // Main render loop
    let lastT = performance.now();
    const bindAttrib = (locIdx, size, stride, offset) => {
      gl.enableVertexAttribArray(locIdx);
      gl.vertexAttribPointer(locIdx, size, gl.FLOAT, false, stride * 4, offset * 4);
    };

    const tick = (now) => {
      if (!state.active) return;
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      // Water detection (feet/torso + camera eye)
      const bodyInWater = getV(Math.floor(state.px), Math.floor(state.py - 0.9), Math.floor(state.pz)) === 10;
      const eyeInWater = getV(Math.floor(state.px), Math.floor(state.py), Math.floor(state.pz)) === 10;
      state.inWater = bodyInWater || eyeInWater;
      if (underwaterEl) underwaterEl.classList.toggle('active', eyeInWater);

      // Movement input
      let f = 0, s = 0;
      if (!state.inventoryOpen) {
        if (state.move.fwd || state.keys.KeyW || state.keys.KeyZ || state.keys._fwdKey || state.keys.ArrowUp) f += 1;
        if (state.move.back || state.keys.KeyS || state.keys.ArrowDown) f -= 1;
        if (state.move.right || state.keys.KeyD || state.keys.ArrowRight) s += 1;
        if (state.move.left || state.keys.KeyA || state.keys._leftKey || state.keys.KeyQ || state.keys.ArrowLeft) s -= 1;
      }
      const moving = f !== 0 || s !== 0;
      if (moving) {
        const len = Math.hypot(f, s);
        f /= len; s /= len;
      }

      const sprinting = !state.inWater && moving && (state.keys.ControlLeft || state.keys.ControlRight || state.keys.KeyR);
      const baseSpeed = state.flying ? (sprinting ? 12.0 : 8.2) : (state.inWater ? 3.2 : (sprinting ? 7.4 : 4.8));
      const sinY = Math.sin(state.yaw), cosY = Math.cos(state.yaw);
      const dx = (sinY * f - cosY * s) * baseSpeed * dt;
      const dz = (cosY * f + sinY * s) * baseSpeed * dt;

      // Smooth FOV boost while sprinting
      const targetFov = sprinting ? 1.13 : 1.05;
      state.fov += (targetFov - state.fov) * Math.min(1, dt * 10);

      // 3-axis AABB wall sliding
      const nx = state.px + dx;
      if (nx > 1.0 && nx < this.WX - 1.0 && (state.flying || !collidesAt(nx, state.py, state.pz))) {
        state.px = nx;
      }
      const nz = state.pz + dz;
      if (nz > 1.0 && nz < this.WZ - 1.0 && (state.flying || !collidesAt(state.px, state.py, nz))) {
        state.pz = nz;
      }

      // Vertical physics (Fly / Swim / Gravity + Ceiling)
      const jumpHeld = !state.inventoryOpen && (state.keys.Space || state.keys.touchUp);
      const downHeld = !state.inventoryOpen && (state.move.down || state.keys.ShiftLeft || state.keys.ShiftRight);

      if (state.flying) {
        if (jumpHeld) state.py = Math.min(this.WY + 6, state.py + 6.2 * dt);
        if (downHeld) state.py = Math.max(2.2, state.py - 6.2 * dt);
        state.onGround = false;
      } else if (state.inWater) {
        if (jumpHeld) state.vy = Math.min(3.8, state.vy + 14 * dt);
        else state.vy = Math.max(-2.2, state.vy - 5.5 * dt);
        const ny = state.py + state.vy * dt;
        if (state.vy > 0 && collidesAt(state.px, ny, state.pz)) {
          state.vy = 0;
        } else if (state.vy <= 0 && collidesAt(state.px, ny, state.pz)) {
          state.py = Math.floor(ny - FEET) + 1 + FEET;
          state.vy = 0;
          state.onGround = true;
        } else {
          state.py = Math.max(2.2, ny);
          state.onGround = false;
        }
      } else {
        if (jumpHeld && state.onGround) {
          state.vy = 7.6;
          state.onGround = false;
        }
        state.vy -= 19.5 * dt;
        const ny = state.py + state.vy * dt;
        if (state.vy > 0 && collidesAt(state.px, ny, state.pz)) {
          state.py = Math.floor(ny + HEAD) - HEAD - 0.002;
          state.vy = 0;
        } else if (state.vy <= 0 && collidesAt(state.px, ny, state.pz)) {
          state.py = Math.floor(ny - FEET) + 1 + FEET;
          state.vy = 0;
          state.onGround = true;
        } else if (ny < 2.2) {
          state.py = 2.2;
          state.vy = 0;
          state.onGround = true;
        } else {
          state.py = ny;
          state.onGround = false;
        }
      }

      // Head bobbing & held block swing animation
      if (moving && state.onGround && !state.flying) {
        state.bobPhase += dt * (sprinting ? 14 : 9.5);
        state.bobAmt += (1 - state.bobAmt) * Math.min(1, dt * 10);
      } else {
        state.bobAmt *= Math.max(0, 1 - dt * 10);
      }
      const bobY = Math.sin(state.bobPhase) * 0.055 * state.bobAmt;

      if (state.swingT > 0) state.swingT = Math.max(0, state.swingT - dt * 5.2);
      if (heldWrap) {
        const sw = Math.sin(state.swingT * Math.PI);
        const hx = Math.cos(state.bobPhase * 0.5) * 4 * state.bobAmt - sw * 22;
        const hy = Math.abs(Math.sin(state.bobPhase * 0.5)) * 5 * state.bobAmt + sw * 14;
        const hr = -sw * 28;
        heldWrap.style.transform = `translate(${hx.toFixed(1)}px, ${hy.toFixed(1)}px) rotate(${hr.toFixed(1)}deg)`;
      }

      // Dynamic geometry buffer: mobs + clouds + stars + sun/moon + debris particles
      const dynVerts = [];

      // Articulated 4-legged wandering mobs
      for (const m of state.mobs) {
        m.x += Math.cos(m.ang) * m.speed * dt;
        m.z += Math.sin(m.ang) * m.speed * dt;
        m.legPhase += dt * m.speed * 8.5;
        if (m.x < 4 || m.x > this.WX - 5 || m.z < 4 || m.z > this.WZ - 5 || Math.random() < 0.007) {
          m.ang += (Math.random() - 0.5) * 2.2;
          m.x = Math.max(4, Math.min(this.WX - 5, m.x));
          m.z = Math.max(4, Math.min(this.WZ - 5, m.z));
        }
        const my = getLiveGroundY(m.x, m.z);
        const legSw = Math.sin(m.legPhase) * 0.14;

        if (m.kind === 'chicken') {
          // Compact white body, red comb, orange beak, 2 legs
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.18, 0.22, -0.16, 0.18, 0.52, 0.16, [0.98, 0.98, 0.96]);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.10, 0.45, -0.11, 0.28, 0.68, 0.11, [0.98, 0.98, 0.96]);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.28, 0.52, -0.05, 0.36, 0.58, 0.05, [0.98, 0.58, 0.12]);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.16, 0.68, -0.03, 0.24, 0.74, 0.03, [0.92, 0.18, 0.22]);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.03, 0.0, -0.09, 0.03, 0.24, -0.03, [0.95, 0.62, 0.15], legSw);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.03, 0.0, 0.03, 0.03, 0.24, 0.09, [0.95, 0.62, 0.15], -legSw);
        } else {
          const isFox = m.kind === 'fox';
          const isPig = m.kind === 'pig';
          const isCow = m.kind === 'cow';
          const bodyCol = isFox ? [0.96, 0.48, 0.14] : isPig ? [0.98, 0.66, 0.74] : isCow ? [0.42, 0.28, 0.20] : [0.96, 0.96, 0.94];
          const headCol = isFox ? [0.98, 0.52, 0.16] : isPig ? [0.98, 0.60, 0.68] : isCow ? [0.38, 0.24, 0.18] : [0.90, 0.86, 0.80];
          const legCol = isFox ? [0.24, 0.18, 0.16] : isPig ? [0.92, 0.54, 0.64] : isCow ? [0.32, 0.22, 0.16] : [0.35, 0.32, 0.30];
          const legH = isPig ? 0.32 : 0.40;
          const bH = isPig ? 0.72 : 0.90;

          // Body
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.44, legH, -0.28, 0.42, bH, 0.28, bodyCol);
          if (isCow) {
            pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.22, legH + 0.12, -0.29, 0.14, bH - 0.06, 0.29, [0.94, 0.94, 0.94]);
          }
          // Head
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.36, legH + 0.16, -0.22, 0.72, bH + 0.14, 0.22, headCol);
          // Eyes
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.70, bH - 0.04, -0.15, 0.74, bH + 0.04, -0.07, [0.1, 0.1, 0.12]);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.70, bH - 0.04, 0.07, 0.74, bH + 0.04, 0.15, [0.1, 0.1, 0.12]);
          // Snout
          const snCol = isPig ? [0.98, 0.48, 0.60] : isFox ? [0.98, 0.94, 0.88] : [0.82, 0.78, 0.74];
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.71, legH + 0.20, -0.10, 0.82, legH + 0.36, 0.10, snCol);
          // Fox fluffy tail & ears
          if (isFox) {
            pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.86, legH + 0.10, -0.10, -0.44, legH + 0.32, 0.10, [0.98, 0.50, 0.14]);
            pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.96, legH + 0.12, -0.08, -0.82, legH + 0.30, 0.08, [0.98, 0.98, 0.96]);
            pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.48, bH + 0.14, -0.20, 0.58, bH + 0.28, -0.10, [0.22, 0.16, 0.14]);
            pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.48, bH + 0.14, 0.10, 0.58, bH + 0.28, 0.20, [0.22, 0.16, 0.14]);
          }
          // 4 swinging legs
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.20, 0.0, -0.22, 0.36, legH + 0.02, -0.06, legCol, legSw);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, 0.20, 0.0, 0.06, 0.36, legH + 0.02, 0.22, legCol, -legSw);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.36, 0.0, -0.22, -0.20, legH + 0.02, -0.06, legCol, -legSw);
          pushOrientedBox(dynVerts, m.x, my, m.z, m.ang, -0.36, 0.0, 0.06, -0.20, legH + 0.02, 0.22, legCol, legSw);
        }
      }

      // Drifting 3D white clouds
      const clCol = state.night ? [0.24, 0.28, 0.42] : [0.98, 0.99, 1.0];
      for (const cl of state.clouds) {
        cl.x += cl.speed * dt;
        if (cl.x > this.WX + 10) cl.x = -cl.w - 6;
        pushBoxVerts(dynVerts, cl.x, cl.y, cl.z, cl.x + cl.w, cl.y + 0.95, cl.z + cl.d, clCol);
      }

      // Twinkling stars at night
      if (state.night) {
        for (const st of state.stars) {
          const tw = 0.72 + Math.sin(now * 0.003 + st.phase) * 0.28;
          const r = st.size;
          pushBoxVerts(dynVerts, st.x - r, st.y - r, st.z - r, st.x + r, st.y + r, st.z + r, [tw, tw, tw * 0.92]);
        }
      }

      // Sun / Moon cube high in the sky
      const sunCol = state.night ? [0.95, 0.96, 1.0] : [1.0, 0.92, 0.30];
      const arcAng = Math.sin(now * 0.00008) * 10;
      pushBoxVerts(dynVerts, 20 + arcAng, 34, 58, 27 + arcAng, 41, 65, sunCol);

      // Update & render 3D break/place debris particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          state.particles.splice(i, 1);
          continue;
        }
        pt.vy -= 14 * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.z += pt.vz * dt;
        const r = pt.size * Math.min(1, pt.life * 2.4);
        pushBoxVerts(dynVerts, pt.x - r, pt.y - r, pt.z - r, pt.x + r, pt.y + r, pt.z + r, pt.col);
      }

      // Sky & fog
      const sky = state.night ? [0.06, 0.09, 0.22] : [0.46, 0.78, 0.98];
      gl.clearColor(sky[0], sky[1], sky[2], 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);

      const camY = state.py + bobY;
      const aspect = canvas.width / Math.max(1, canvas.height);
      const proj = mat4Perspective(state.fov, aspect, 0.12, 110);
      const lookX = state.px + Math.cos(state.pitch) * Math.sin(state.yaw);
      const lookY = camY + Math.sin(state.pitch);
      const lookZ = state.pz + Math.cos(state.pitch) * Math.cos(state.yaw);
      const view = mat4LookAt(state.px, camY, state.pz, lookX, lookY, lookZ);
      const mvp = mat4Mul(proj, view);

      // Draw voxel world
      gl.useProgram(prog);
      gl.uniformMatrix4fv(loc.uMVP, false, mvp);
      gl.uniform3f(loc.uCamPos, state.px, camY, state.pz);
      gl.uniform3f(loc.uFogColor, sky[0], sky[1], sky[2]);
      gl.uniform1f(loc.uAmbient, state.night ? 0.36 : 1.0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(loc.uTex, 0);

      // Opaque blocks
      gl.disable(gl.BLEND);
      gl.bindBuffer(gl.ARRAY_BUFFER, state.opaqueBuf);
      bindAttrib(loc.aPos, 3, 7, 0);
      bindAttrib(loc.aUV, 2, 7, 3);
      bindAttrib(loc.aShade, 1, 7, 5);
      bindAttrib(loc.aGlow, 1, 7, 6);
      gl.drawArrays(gl.TRIANGLES, 0, state.opaqueCount);

      // Dynamic solid-color geometry (mobs, clouds, stars, sun/moon, particles)
      if (dynVerts.length > 0) {
        gl.useProgram(progCol);
        gl.uniformMatrix4fv(colLoc.uMVP, false, mvp);
        gl.bindBuffer(gl.ARRAY_BUFFER, state.dynBuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dynVerts), gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(colLoc.aPos);
        gl.vertexAttribPointer(colLoc.aPos, 3, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(colLoc.aCol);
        gl.vertexAttribPointer(colLoc.aCol, 3, gl.FLOAT, false, 24, 12);
        gl.drawArrays(gl.TRIANGLES, 0, dynVerts.length / 6);
      }

      // Wireframe selection box around aimed block
      const hit = raycast();
      state.target = hit;
      if (hit) {
        const e = 0.015;
        const x0 = hit.x - e, y0 = hit.y - e, z0 = hit.z - e;
        const x1 = hit.x + 1 + e, y1 = hit.y + 1 + e, z1 = hit.z + 1 + e;
        const segs = [
          x0,y0,z0, x1,y0,z0,  x1,y0,z0, x1,y0,z1,  x1,y0,z1, x0,y0,z1,  x0,y0,z1, x0,y0,z0,
          x0,y1,z0, x1,y1,z0,  x1,y1,z0, x1,y1,z1,  x1,y1,z1, x0,y1,z1,  x0,y1,z1, x0,y1,z0,
          x0,y0,z0, x0,y1,z0,  x1,y0,z0, x1,y1,z0,  x1,y0,z1, x1,y1,z1,  x0,y0,z1, x0,y1,z1
        ];
        const lineData = [];
        for (let i = 0; i < segs.length; i += 3) {
          lineData.push(segs[i], segs[i + 1], segs[i + 2], 1.0, 0.96, 0.25);
        }
        gl.useProgram(progCol);
        gl.uniformMatrix4fv(colLoc.uMVP, false, mvp);
        gl.bindBuffer(gl.ARRAY_BUFFER, state.lineBuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(lineData), gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(colLoc.aPos);
        gl.vertexAttribPointer(colLoc.aPos, 3, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(colLoc.aCol);
        gl.vertexAttribPointer(colLoc.aCol, 3, gl.FLOAT, false, 24, 12);
        gl.drawArrays(gl.LINES, 0, lineData.length / 6);
      }

      // Translucent water, glass & ice
      if (state.transCount > 0) {
        gl.useProgram(prog);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.bindBuffer(gl.ARRAY_BUFFER, state.transBuf);
        bindAttrib(loc.aPos, 3, 7, 0);
        bindAttrib(loc.aUV, 2, 7, 3);
        bindAttrib(loc.aShade, 1, 7, 5);
        bindAttrib(loc.aGlow, 1, 7, 6);
        gl.drawArrays(gl.TRIANGLES, 0, state.transCount);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  },

  handleKeyDown(e) {
    const st = this.state;
    if (!st || !st.active) return;

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const modal = document.getElementById('modal-overlay');
    if (modal && !modal.classList.contains('hidden')) return;

    const code = e.code;
    const lk = e.key ? e.key.toLowerCase() : '';

    // Creative 20-block inventory toggle (E) or close (Escape)
    if (code === 'KeyE' && !e.repeat) {
      e.preventDefault();
      if (st.toggleInventory) st.toggleInventory();
      return;
    }
    if (code === 'Escape' && st.inventoryOpen) {
      e.preventDefault();
      if (st.toggleInventory) st.toggleInventory(false);
      return;
    }

    if (st.inventoryOpen) return;

    // Hotbar 1..9 (top row Digit1..9 or Numpad1..9, AZERTY safe!)
    if (/^Digit[1-9]$/.test(code)) {
      e.preventDefault();
      if (st.selectHotbarIdx) st.selectHotbarIdx(Number(code.charAt(5)) - 1);
      return;
    }
    if (/^Numpad[1-9]$/.test(code)) {
      e.preventDefault();
      if (st.selectHotbarIdx) st.selectHotbarIdx(Number(code.charAt(6)) - 1);
      return;
    }

    // Fly toggle (F)
    if (code === 'KeyF' && !e.repeat) {
      e.preventDefault();
      window.Adilou.Audio.playClick();
      if (st.setFlying) st.setFlying(!st.flying);
      return;
    }

    // Day / Night toggle (N)
    if (code === 'KeyN' && !e.repeat) {
      e.preventDefault();
      window.Adilou.Audio.playClick();
      if (st.setNight) st.setNight(!st.night);
      return;
    }

    // Double-Space toggles Fly mode
    if (code === 'Space' && !e.repeat) {
      const now = performance.now();
      if (now - st.lastSpaceTap < 300) {
        st.lastSpaceTap = 0;
        window.Adilou.Audio.playClick();
        if (st.setFlying) st.setFlying(!st.flying);
        e.preventDefault();
        return;
      }
      st.lastSpaceTap = now;
    }

    st.keys[code] = true;
    if (lk === 'z' || lk === 'w') st.keys._fwdKey = true;
    if (lk === 'q' || lk === 'a') st.keys._leftKey = true;
    if (code === 'Space' || code.startsWith('Arrow')) e.preventDefault();
  }
};
