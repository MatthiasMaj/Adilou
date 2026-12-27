window.Adilou = window.Adilou || {};

window.Adilou.Voxel = {
  ORIGIN_X_MIN: -24,
  ORIGIN_X_MAX: 72,
  ORIGIN_Z_MIN: -24,
  ORIGIN_Z_MAX: 72,
  ORIGIN_W: 96,
  ORIGIN_H: 28,
  WY: 48,
  CHUNK_SIZE: 16,
  WATER_LEVEL: 6,
  RENDER_RADIUS: 4,   // 9x9 = 81 active chunks around player
  UNLOAD_RADIUS: 6,   // unload chunks further than 6 chunks away
  MAX_WATER_FLOW: 7,  // horizontal spread distance in blocks
  DAY_CYCLE_SECONDS: 180, // 3-minute automatic sunrise -> noon -> sunset -> night cycle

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

  isTouchDevice() {
    if (typeof window === 'undefined') return false;
    const coarse = window.matchMedia && (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches
    );
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    const mobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua);
    return !!(coarse || mobileUA);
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
  // WORLD GENERATION (INFINITE CHUNKS + PRESERVED [-24..71]x[0..27]x[-24..71])
  // --------------------------------------------------------------------------
  idx(x, y, z) {
    return (x - this.ORIGIN_X_MIN) + this.ORIGIN_W * ((z - this.ORIGIN_Z_MIN) + this.ORIGIN_W * y);
  },

  hmIdx(x, z) {
    return (x - this.ORIGIN_X_MIN) + (z - this.ORIGIN_Z_MIN) * this.ORIGIN_W;
  },

  inOrigin(x, y, z) {
    return x >= this.ORIGIN_X_MIN && x < this.ORIGIN_X_MAX && y >= 0 && y < this.ORIGIN_H && z >= this.ORIGIN_Z_MIN && z < this.ORIGIN_Z_MAX;
  },

  inBounds(x, y, z) {
    // Infinite X and Z; bounded vertical height [0..WY-1]
    return Number.isFinite(x) && Number.isFinite(z) && y >= 0 && y < this.WY;
  },

  chunkKey(cx, cz) {
    return `${cx},${cz}`;
  },

  localIdx(lx, y, lz) {
    return lx + this.CHUNK_SIZE * (lz + this.CHUNK_SIZE * y);
  },

  hash2(x, z, seed) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263) + Math.imul(seed | 0, 1442695041);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  },

  hash3(x, y, z, seed) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 1274126177) + Math.imul(z | 0, 668265263) + Math.imul(seed | 0, 1442695041);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  },

  buildEditsIndex(edits) {
    const map = new Map();
    if (!edits || typeof edits !== 'object') return map;
    const CS = this.CHUNK_SIZE;
    for (const [k, val] of Object.entries(edits)) {
      const parts = k.split(',');
      if (parts.length !== 3) continue;
      const ex = Number(parts[0]) | 0;
      const ey = Number(parts[1]) | 0;
      const ez = Number(parts[2]) | 0;
      if (ey < 0 || ey >= this.WY) continue;
      const cx = Math.floor(ex / CS);
      const cz = Math.floor(ez / CS);
      const lx = ex - cx * CS;
      const lz = ez - cz * CS;
      const ck = `${cx},${cz}`;
      let list = map.get(ck);
      if (!list) { list = []; map.set(ck, list); }
      list.push({ lx, y: ey, lz, val: val | 0 });
    }
    return map;
  },

  generateOriginRegion(seed) {
    const W = this.ORIGIN_W;
    const H = this.ORIGIN_H;
    const data = new Uint8Array(W * H * W);
    let s = Math.max(1, seed | 0);
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

    const set = (x, y, z, id) => {
      if (this.inOrigin(x, y, z)) data[this.idx(x, y, z)] = id;
    };
    const get = (x, y, z) => (this.inOrigin(x, y, z) ? data[this.idx(x, y, z)] : 0);

    const WATER = this.WATER_LEVEL;
    const heightMap = new Int16Array(W * W);
    const CORE = 48;

    // PASS 1: CORE [0..47] x [0..47] — preserved byte-for-byte!
    for (let z = 0; z < CORE; z++) {
      for (let x = 0; x < CORE; x++) {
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
        heightMap[this.hmIdx(x, z)] = h;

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
    if (get(5, heightMap[this.hmIdx(5, 5)], 5) === 11) {
      set(5, heightMap[this.hmIdx(5, 5)], 5, 19);
      set(6, heightMap[this.hmIdx(6, 5)], 5, 19);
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
    // Scattered underground ores in stone layer (exact core range)
    for (let i = 0; i < 18; i++) {
      const ox = 2 + Math.floor(rnd() * (CORE - 4));
      const oz = 2 + Math.floor(rnd() * (CORE - 4));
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

    // Mixed Oak (4) and Birch (18) trees inside core
    const plantTree = (tx, tz, trunkId) => {
      const th = heightMap[this.hmIdx(tx, tz)];
      if (th <= WATER + 1 || th >= 11) return;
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
    };

    const treeSpots = [
      [14, 24, 4], [12, 32, 18], [18, 34, 4], [22, 39, 18],
      [33, 15, 4], [38, 12, 18], [41, 20, 4], [38, 41, 18],
      [21, 7, 18], [29, 7, 4], [16, 42, 4], [42, 36, 4],
      [8, 20, 18], [15, 29, 18]
    ];
    for (const [tx, tz, trunkId] of treeSpots) {
      if (tx < 3 || tx > CORE - 4 || tz < 3 || tz > CORE - 4) continue;
      if (tx >= 19 && tx <= 29 && tz >= 13 && tz <= 28) continue;
      plantTree(tx, tz, trunkId);
    }

    // ------------------------------------------------------------------
    // PASS 2: OUTER RING ([-24..71] \ [0..47]) — SEAMLESS 4 BIOMES
    // Separate PRNG so core [0..47]x[0..47] stays 100% unchanged!
    // ------------------------------------------------------------------
    let s2 = Math.max(1, (seed + 7919) | 0);
    const rnd2 = () => { s2 = (s2 * 16807) % 2147483647; return (s2 - 1) / 2147483646; };

    for (let z = this.ORIGIN_Z_MIN; z < this.ORIGIN_Z_MAX; z++) {
      for (let x = this.ORIGIN_X_MIN; x < this.ORIGIN_X_MAX; x++) {
        if (x >= 0 && x < CORE && z >= 0 && z < CORE) continue;

        const dxOut = x < 0 ? -x : (x >= CORE ? x - (CORE - 1) : 0);
        const dzOut = z < 0 ? -z : (z >= CORE ? z - (CORE - 1) : 0);
        const distOut = Math.hypot(dxOut, dzOut);
        const blend = Math.min(1, distOut / 8);

        // Same smooth base rolling wave as core
        const o1 = Math.sin((x + seed * 1.1) * 0.14) * 1.8 + Math.cos((z + seed * 0.7) * 0.13) * 1.7;
        const o2 = Math.sin((x * 0.29 - z * 0.21 + seed)) * 0.9;
        let h = 8 + Math.round(o1 + o2);

        const isWest = x < 0;
        const isEast = x >= CORE;
        const isNorth = z < 0;
        const isSouth = z >= CORE;

        let biome = 'forest';
        if (isWest && dxOut >= dzOut) biome = 'snow';
        else if (isSouth && dzOut >= dxOut) biome = 'desert';
        else if (isEast && dxOut >= dzOut) biome = 'coast';
        else if (isNorth) biome = 'forest';

        if (biome === 'snow') {
          const ridge = Math.max(0, Math.sin((z + seed) * 0.11) * 4.5 + Math.cos(x * 0.19) * 3.0 + 4.5);
          h = Math.round(h + ridge * blend);
          // Flat alpine ice lake around (-14, 20)
          const fl = Math.hypot(x + 14, z - 20);
          if (fl < 5.2) h = 8;
        } else if (biome === 'desert') {
          const dune = Math.sin((x * 0.16 + z * 0.08 + seed)) * 2.2 + 0.6;
          h = Math.round(h * (1 - blend) + (7.5 + dune) * blend);
          // Small oasis pond around (11, 58)
          const oasis = Math.hypot(x - 11, z - 58);
          if (oasis < 4.5) h = 4;
          else if (oasis < 6.0) h = 6;
        } else if (biome === 'coast') {
          // Coastal lagoon & lighthouse island at (58, 22)
          const island = Math.hypot(x - 58, z - 22);
          if (island < 6.8) h = Math.max(7, Math.round(7 + (6.8 - island) * 0.25));
          else if (distOut > 5) h = Math.round(h * (1 - blend) + 4.2 * blend);
        }

        // Flatten landmarks softly
        if (x >= -17 && x <= -11 && z >= 29 && z <= 35) h = 11; // igloo pad
        if (x >= 19 && x <= 29 && z >= 53 && z <= 63) h = 7;    // pyramid pad
        if (x >= 19 && x <= 27 && z >= -19 && z <= -11) h = 8;  // watchtower pad

        h = Math.max(3, Math.min(19, h));
        heightMap[this.hmIdx(x, z)] = h;

        for (let y = 0; y <= h; y++) {
          if (y === 0) set(x, y, z, 3);
          else if (biome === 'snow') {
            if (Math.hypot(x + 14, z - 20) < 5.2 && y === h) set(x, y, z, 19); // frozen pond
            else if (y === h && blend > 0.35) set(x, y, z, (x + z) % 11 === 0 ? 19 : 11);
            else if (y >= h - 1) set(x, y, z, h >= 12 ? 3 : 2);
            else set(x, y, z, 3);
          } else if (biome === 'desert') {
            if (y >= h - 2 && blend > 0.25) set(x, y, z, 7);
            else set(x, y, z, 3);
          } else if (biome === 'coast') {
            if (h <= WATER + 1 && y === h) set(x, y, z, 7);
            else if (y === h) set(x, y, z, rnd2() < 0.08 ? 15 : 1);
            else if (y >= h - 2) set(x, y, z, 2);
            else set(x, y, z, 3);
          } else {
            if (h >= 13 && y === h) set(x, y, z, 11);
            else if (y === h) set(x, y, z, rnd2() < 0.12 ? 15 : 1);
            else if (y >= h - 2) set(x, y, z, 2);
            else set(x, y, z, 3);
          }
        }
        // Water fill
        for (let y = h + 1; y <= WATER; y++) {
          set(x, y, z, 10);
        }
      }
    }

    // 1. WEST BIOME LANDMARK: Cozy Snow Igloo (-16..-12, z=30..34, base y=11)
    const igY = 11;
    for (let y = igY + 1; y <= igY + 4; y++) {
      for (let z = 30; z <= 34; z++) {
        for (let x = -16; x <= -12; x++) {
          const isWall = (x === -16 || x === -12 || z === 30 || z === 34);
          if (y === igY + 4) {
            if (x > -16 && x < -12 && z > 30 && z < 34) set(x, y, z, 11);
          } else if (y === igY + 3) {
            if (isWall && !(Math.abs(x + 14) === 2 && Math.abs(z - 32) === 2)) set(x, y, z, 11);
            else set(x, y, z, 0);
          } else {
            set(x, y, z, isWall ? 11 : 0);
          }
        }
      }
    }
    set(-12, igY + 1, 32, 0); set(-12, igY + 2, 32, 0); // entrance facing core
    set(-14, igY + 1, 32, 14); // warm lantern inside
    set(-15, igY + 1, 31, 13); // sparkling diamond surprise

    // 2. SOUTH BIOME LANDMARK: Desert Mini Pyramid (x=20..28, z=54..62, base y=7)
    const pyY = 7;
    for (let lvl = 0; lvl <= 4; lvl++) {
      for (let z = 54 + lvl; z <= 62 - lvl; z++) {
        for (let x = 20 + lvl; x <= 28 - lvl; x++) {
          const edge = (x === 20 + lvl || x === 28 - lvl || z === 54 + lvl || z === 62 - lvl);
          if (edge || lvl === 4) set(x, pyY + 1 + lvl, z, lvl === 4 ? 12 : 7); // gold capstone!
          else set(x, pyY + 1 + lvl, z, 0);
        }
      }
    }
    set(24, pyY + 1, 54, 0); set(24, pyY + 2, 54, 0); // entrance facing north/core
    set(23, pyY + 1, 53, 14); set(25, pyY + 1, 53, 14); // lanterns
    set(24, pyY + 1, 58, 12); set(24, pyY + 2, 58, 14); // treasure pedestal

    // 3. EAST BIOME LANDMARK: Coastal Striped Lighthouse (center x=58, z=22)
    const lhY = heightMap[this.hmIdx(58, 22)];
    for (let z = 20; z <= 24; z++) {
      for (let x = 56; x <= 60; x++) set(x, lhY, z, 17); // cobble base
    }
    for (let y = 1; y <= 11; y++) {
      const stripe = (y % 2 === 0) ? 6 : 11; // red brick & white snow stripes
      for (let z = 21; z <= 23; z++) {
        for (let x = 57; x <= 59; x++) {
          const corner = (x === 57 || x === 59) && (z === 21 || z === 23);
          const coreIn = (x === 58 && z === 22);
          if (!coreIn && (!corner || y <= 3)) set(x, lhY + y, z, stripe);
        }
      }
    }
    set(57, lhY + 1, 22, 0); set(57, lhY + 2, 22, 0); // doorway
    // Glowing glass lantern beacon on top
    for (let z = 21; z <= 23; z++) {
      for (let x = 57; x <= 59; x++) {
        set(x, lhY + 12, z, (x === 58 && z === 22) ? 14 : 8);
        set(x, lhY + 13, z, 6);
      }
    }
    set(58, lhY + 14, 22, 14);

    // 4. NORTH BIOME LANDMARK: Forest Wooden Watchtower (x=21..25, z=-17..-13, base y=8)
    const wtY = 8;
    for (let z = -17; z <= -13; z++) {
      for (let x = 21; x <= 25; x++) set(x, wtY, z, 17);
    }
    for (let y = 1; y <= 7; y++) {
      set(21, wtY + y, -17, 4); set(25, wtY + y, -17, 4);
      set(21, wtY + y, -13, 4); set(25, wtY + y, -13, 4);
      if (y === 4 || y === 7) {
        for (let z = -17; z <= -13; z++) {
          for (let x = 21; x <= 25; x++) set(x, wtY + y, z, 5);
        }
      }
    }
    // Railings & lanterns at top deck
    for (let x = 21; x <= 25; x++) {
      set(x, wtY + 8, -17, 5); set(x, wtY + 8, -13, 5);
    }
    set(21, wtY + 8, -15, 5); set(25, wtY + 8, -15, 5);
    set(21, wtY + 9, -17, 14); set(25, wtY + 9, -17, 14);
    set(21, wtY + 9, -13, 14); set(25, wtY + 9, -13, 14);

    // Extra mixed oak/birch trees across outer forest & oasis edges
    const outerTrees = [
      [-10, -10, 18], [4, -8, 4], [12, -14, 18], [16, -9, 4], [31, -10, 18], [38, -14, 4], [44, -8, 18],
      [6, -18, 4], [34, -18, 18], [48, -12, 4], [56, -8, 18],
      [15, 56, 4], [8, 63, 4], [40, 56, 18], [52, 54, 4], [60, 44, 18], [62, 10, 4],
      [-6, 40, 18], [-8, 6, 18], [-16, -4, 4]
    ];
    for (const [tx, tz, trunkId] of outerTrees) {
      if (this.inBounds(tx, 1, tz) && get(tx, heightMap[this.hmIdx(tx, tz)], tz) === 1) {
        plantTree(tx, tz, trunkId);
      }
    }

    // Scattered underground ores in the outer ring of origin
    for (let i = 0; i < 42; i++) {
      const ox = this.ORIGIN_X_MIN + 2 + Math.floor(rnd2() * (W - 4));
      const oz = this.ORIGIN_Z_MIN + 2 + Math.floor(rnd2() * (W - 4));
      if (ox >= 0 && ox < CORE && oz >= 0 && oz < CORE) continue;
      const oy = 1 + Math.floor(rnd2() * 5);
      if (get(ox, oy, oz) === 3) set(ox, oy, oz, rnd2() < 0.42 ? 13 : 12);
    }

    return { data, heightMap };
  },

  // Generate one 16 x WY x 16 infinite procedural chunk
  generateChunkData(cx, cz, seed, originData, editsIndex) {
    const CS = this.CHUNK_SIZE;
    const WY = this.WY;
    const WATER = this.WATER_LEVEL;
    const data = new Uint8Array(CS * WY * CS);
    const x0 = cx * CS;
    const z0 = cz * CS;

    const setL = (lx, y, lz, id) => {
      if (lx >= 0 && lx < CS && lz >= 0 && lz < CS && y >= 0 && y < WY) {
        data[lx + CS * (lz + CS * y)] = id;
      }
    };
    const getL = (lx, y, lz) => (lx >= 0 && lx < CS && lz >= 0 && lz < CS && y >= 0 && y < WY
      ? data[lx + CS * (lz + CS * y)]
      : 0);

    const colHeight = new Int16Array(CS * CS);
    const colBiome = new Array(CS * CS);

    for (let lz = 0; lz < CS; lz++) {
      const z = z0 + lz;
      for (let lx = 0; lx < CS; lx++) {
        const x = x0 + lx;

        // Preserve existing 96x28x96 origin region verbatim!
        if (x >= this.ORIGIN_X_MIN && x < this.ORIGIN_X_MAX && z >= this.ORIGIN_Z_MIN && z < this.ORIGIN_Z_MAX) {
          if (originData) {
            for (let y = 0; y < this.ORIGIN_H; y++) {
              setL(lx, y, lz, originData[this.idx(x, y, z)]);
            }
          }
          colBiome[lx + lz * CS] = 'origin';
          colHeight[lx + lz * CS] = 0;
          continue;
        }

        // Seamless blend distance from the origin region edge
        const dxOut = x < this.ORIGIN_X_MIN ? this.ORIGIN_X_MIN - x : (x >= this.ORIGIN_X_MAX ? x - (this.ORIGIN_X_MAX - 1) : 0);
        const dzOut = z < this.ORIGIN_Z_MIN ? this.ORIGIN_Z_MIN - z : (z >= this.ORIGIN_Z_MAX ? z - (this.ORIGIN_Z_MAX - 1) : 0);
        const blend = Math.min(1, Math.hypot(dxOut, dzOut) / 10);

        // Smooth continuous climate waves
        const temp = Math.sin(x * 0.021 + seed * 0.37) * 0.65 + Math.cos(z * 0.019 - seed * 0.23) * 0.65;
        const moist = Math.sin(z * 0.024 + seed * 0.19) * 0.65 + Math.cos(x * 0.022 + seed * 0.41) * 0.65;

        let biome = 'meadow';
        if (temp < -0.35) biome = 'snow';
        else if (temp > 0.42 && moist < 0.2) biome = 'desert';
        else if (moist > 0.58) biome = 'ocean';
        else if (moist > 0.05) biome = 'forest';

        // Base continuous wave matching origin edge
        const o1 = Math.sin((x + seed * 1.1) * 0.14) * 1.8 + Math.cos((z + seed * 0.7) * 0.13) * 1.7;
        const o2 = Math.sin(x * 0.29 - z * 0.21 + seed) * 0.9;
        let h = 8 + Math.round(o1 + o2);

        if (biome === 'snow') {
          const ridge = Math.abs(Math.sin(x * 0.065 + seed * 0.1) * Math.cos(z * 0.065 - seed * 0.1)) * 16;
          h = Math.round(h + (4 + ridge) * blend);
        } else if (biome === 'desert') {
          const dune = Math.sin(x * 0.11 + z * 0.07 + seed) * 2.5 + 1.2;
          h = Math.round(h * (1 - blend) + (7.5 + dune) * blend);
        } else if (biome === 'ocean') {
          const sea = 3 + Math.sin(x * 0.09 + z * 0.08 + seed) * 2.2;
          h = Math.round(h * (1 - blend) + sea * blend);
        } else if (biome === 'forest') {
          const hill = Math.sin(x * 0.07 - z * 0.06 + seed) * 3.2 + 1.5;
          h = Math.round(h * (1 - blend) + (8 + hill) * blend);
        }

        h = Math.max(3, Math.min(30, h));
        colHeight[lx + lz * CS] = h;
        colBiome[lx + lz * CS] = biome;

        for (let y = 0; y <= h; y++) {
          if (y === 0) {
            setL(lx, y, lz, 3);
            continue;
          }
          // Deterministic underground cave pockets
          if (y >= 2 && y <= Math.min(8, h - 3)) {
            const cv = Math.sin(x * 0.23 + y * 0.31 + seed) + Math.cos(z * 0.22 - y * 0.27);
            if (cv > 1.48) continue;
          }

          if (biome === 'snow') {
            if (y === h) setL(lx, y, lz, h >= 18 && this.hash2(x, z, seed) < 0.16 ? 19 : 11);
            else if (y >= h - 1) setL(lx, y, lz, h >= 14 ? 3 : 2);
            else setL(lx, y, lz, 3);
          } else if (biome === 'desert') {
            if (y >= h - 2) setL(lx, y, lz, 7);
            else setL(lx, y, lz, 3);
          } else if (biome === 'ocean') {
            if (h <= WATER + 1 && y === h) setL(lx, y, lz, 7);
            else if (y === h) setL(lx, y, lz, this.hash2(x, z, seed) < 0.06 ? 15 : 1);
            else if (y >= h - 2) setL(lx, y, lz, 2);
            else setL(lx, y, lz, 3);
          } else {
            if (h >= 19 && y === h) setL(lx, y, lz, 11);
            else if (h <= WATER && y === h) setL(lx, y, lz, 7);
            else if (y === h) setL(lx, y, lz, this.hash2(x, z, seed) < (biome === 'meadow' ? 0.11 : 0.06) ? 15 : 1);
            else if (y >= h - 2) setL(lx, y, lz, 2);
            else setL(lx, y, lz, 3);
          }

          // Deterministic gold & diamond ores in stone layer
          if (y >= 1 && y <= Math.min(10, h - 2) && getL(lx, y, lz) === 3) {
            const oh = this.hash3(x, y, z, seed + 313);
            if (oh < 0.012) setL(lx, y, lz, 13); // diamond
            else if (oh < 0.032) setL(lx, y, lz, 12); // gold
          }
        }

        // Fill sea/ponds up to WATER_LEVEL
        for (let y = h + 1; y <= WATER; y++) {
          setL(lx, y, lz, 10);
        }
      }
    }

    // Deterministic chunk-contained trees (lx,lz in [2..13] so canopies never clip edges)
    for (let lz = 2; lz <= CS - 3; lz++) {
      for (let lx = 2; lx <= CS - 3; lx++) {
        const biome = colBiome[lx + lz * CS];
        if (biome !== 'forest' && biome !== 'meadow') continue;
        const h = colHeight[lx + lz * CS];
        if (h <= WATER + 1 || h >= 18) continue;
        const r = this.hash2(x0 + lx, z0 + lz, seed + 911);
        const prob = biome === 'forest' ? 0.045 : 0.014;
        if (r >= prob) continue;
        const trunkId = this.hash2(x0 + lx, z0 + lz, seed + 1777) < 0.45 ? 18 : 4;
        const trunkH = trunkId === 18 ? 5 : 4;
        for (let y = 1; y <= trunkH; y++) setL(lx, h + y, lz, trunkId);
        for (let dx = -2; dx <= 2; dx++) {
          for (let dz = -2; dz <= 2; dz++) {
            for (let dy = trunkH - 1; dy <= trunkH + 1; dy++) {
              const pen = dy === trunkH + 1 ? 1 : 0;
              if (Math.abs(dx) + Math.abs(dz) + pen <= 3 && getL(lx + dx, h + dy, lz + dz) === 0) {
                setL(lx + dx, h + dy, lz + dz, 9);
              }
            }
          }
        }
      }
    }

    // Apply saved player edits belonging to this chunk
    const edits = editsIndex ? editsIndex.get(`${cx},${cz}`) : null;
    if (edits) {
      for (let i = 0; i < edits.length; i++) {
        const ed = edits[i];
        setL(ed.lx, ed.y, ed.lz, ed.val);
      }
    }
    return data;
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

    const isTouch = this.isTouchDevice();

    container.innerHTML = `
      <div class="voxel-world ${isTouch ? 'touch-mode' : ''}" id="voxel-world">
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

          <!-- Minecraft PE circular hold-to-break progress ring -->
          <div class="voxel-break-ring hidden" id="vx-break-ring" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="64" height="64">
              <circle class="vx-ring-bg" cx="32" cy="32" r="24"></circle>
              <circle class="vx-ring-fg" id="vx-ring-fg" cx="32" cy="32" r="24"></circle>
            </svg>
          </div>

          <!-- Animated first-person held block -->
          <div class="voxel-held-wrap" id="vx-held-wrap" aria-hidden="true">
            <canvas id="vx-held-canvas" width="96" height="96"></canvas>
          </div>

          <!-- Left touch sliding D-pad (visible ONLY on smartphone/tablet) -->
          <div class="voxel-dpad" id="vx-dpad" aria-label="Déplacements tactiles">
            <div class="vx-pad-diag" data-pad="nw"></div>
            <button type="button" class="vx-pad-btn" data-move="fwd" aria-label="Avancer">▲</button>
            <div class="vx-pad-diag" data-pad="ne"></div>
            <button type="button" class="vx-pad-btn" data-move="left" aria-label="Gauche">◀</button>
            <button type="button" class="vx-pad-btn vx-pad-center" data-pad="center" aria-label="Sauter">●</button>
            <button type="button" class="vx-pad-btn" data-move="right" aria-label="Droite">▶</button>
            <div class="vx-pad-diag" data-pad="sw"></div>
            <button type="button" class="vx-pad-btn" data-move="back" aria-label="Reculer">▼</button>
            <div class="vx-pad-diag" data-pad="se"></div>
          </div>

          <!-- Right touch actions (visible ONLY on smartphone/tablet) -->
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
    if (this.touchHoldTimeout) {
      clearTimeout(this.touchHoldTimeout);
      this.touchHoldTimeout = null;
    }
    if (this.touchRingTimeout) {
      clearTimeout(this.touchRingTimeout);
      this.touchRingTimeout = null;
    }
    if (this.touchBreakInterval) {
      clearInterval(this.touchBreakInterval);
      this.touchBreakInterval = null;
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
      if (this.state.gl && this.state.chunks instanceof Map) {
        for (const ch of this.state.chunks.values()) {
          if (ch.opaqueBuf) this.state.gl.deleteBuffer(ch.opaqueBuf);
          if (ch.transBuf) this.state.gl.deleteBuffer(ch.transBuf);
        }
        this.state.chunks.clear();
      }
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
        float fog = clamp((vDist - 32.0) / 30.0, 0.0, 1.0);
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
    const worldSeed = vxData.seed || 42;
    const originRegion = this.generateOriginRegion(worldSeed);
    const editsIndex = this.buildEditsIndex(vxData.edits || {});

    // Generate 24 drifting 3D clouds wrapping around the player
    const clouds = [];
    for (let i = 0; i < 24; i++) {
      clouds.push({
        ox: ((i * 11.3) % 120) - 60,
        oz: ((i * 17.7) % 120) - 60,
        y: 33.0 + (i % 3) * 1.8,
        w: 4.5 + (i % 3) * 2.0,
        d: 3.2 + ((i + 1) % 2) * 1.8,
        speed: 0.42 + (i % 3) * 0.14
      });
    }

    // Generate 64 twinkling night stars (anchored relative to player)
    const stars = [];
    let ss = 12345;
    const srnd = () => { ss = (ss * 16807) % 2147483647; return (ss - 1) / 2147483646; };
    for (let i = 0; i < 64; i++) {
      const ang = srnd() * Math.PI * 2;
      const rad = 42 + srnd() * 38;
      stars.push({
        ox: Math.cos(ang) * rad,
        y: 34 + srnd() * 24,
        oz: Math.sin(ang) * rad,
        size: 0.28 + srnd() * 0.24,
        phase: srnd() * Math.PI * 2
      });
    }

    const state = {
      active: true,
      gl,
      touchMode: this.isTouchDevice(),
      touchSprint: false,
      lastFwdTap: 0,
      lastJumpTap: 0,
      seed: worldSeed,
      originData: originRegion.data,
      editsIndex,
      hotbar: this.DEFAULT_HOTBAR.slice(),
      hotbarIdx: 4, // Briques
      selectedBlock: this.DEFAULT_HOTBAR[4],
      inventoryOpen: false,
      pointerLocked: false,
      night: false,
      timeOfDay: 0.18, // 0=dawn, 0.25=noon, 0.5=sunset, 0.75=midnight
      phaseTag: '',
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
      chunks: new Map(),
      waterQueue: [],
      waterQueuedKeys: new Set(),
      waterDist: new Map(),
      waterAccum: 0,
      lastWaterSfx: 0,
      lineBuf: gl.createBuffer(),
      dynBuf: gl.createBuffer(),
      target: null,
      particles: [],
      clouds,
      stars,
      missionProgress: { placed: 0, broken: 0, byBlock: {} },
      mobs: [
        // Core meadow mobs
        { x: 19, z: 18, ang: 0.4, speed: 0.85, kind: 'sheep', legPhase: 0 },
        { x: 29, z: 19, ang: 2.3, speed: 0.78, kind: 'pig', legPhase: 1.2 },
        { x: 20, z: 29, ang: 4.1, speed: 1.15, kind: 'fox', legPhase: 2.4 },
        { x: 30, z: 24, ang: 1.5, speed: 0.7, kind: 'cow', legPhase: 0.7 },
        { x: 26, z: 14, ang: 3.1, speed: 1.05, kind: 'chicken', legPhase: 3.0 },
        { x: 16, z: 22, ang: 0.9, speed: 0.72, kind: 'sheep', legPhase: 1.9 },
        // Outer biome mobs
        { x: -10, z: 28, ang: 1.1, speed: 0.8, kind: 'fox', legPhase: 0.5 },
        { x: -8, z: 12, ang: 3.7, speed: 0.68, kind: 'sheep', legPhase: 2.1 },
        { x: 24, z: 51, ang: 2.5, speed: 0.75, kind: 'chicken', legPhase: 1.4 },
        { x: 32, z: 56, ang: 0.2, speed: 0.82, kind: 'pig', legPhase: 2.8 },
        { x: 22, z: -9, ang: 4.6, speed: 0.72, kind: 'cow', legPhase: 0.3 },
        { x: 54, z: 18, ang: 2.0, speed: 0.76, kind: 'sheep', legPhase: 1.7 }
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
      toggleInventory: null,
      goHome: null
    };
    this.state = state;

    const CS = this.CHUNK_SIZE;
    const isChunkLoaded = (x, z) => state.chunks.has(`${Math.floor(x / CS)},${Math.floor(z / CS)}`);
    const getV = (x, y, z) => {
      if (y < 0 || y >= this.WY) return 0;
      const cx = Math.floor(x / CS);
      const cz = Math.floor(z / CS);
      const ch = state.chunks.get(`${cx},${cz}`);
      if (!ch) return 0;
      const lx = x - cx * CS;
      const lz = z - cz * CS;
      return ch.data[lx + CS * (lz + CS * y)];
    };
    const markChunkDirty = (cx, cz) => {
      const ch = state.chunks.get(`${cx},${cz}`);
      if (ch) ch.dirty = true;
    };
    const setV = (x, y, z, id, markDirty = true) => {
      if (y < 0 || y >= this.WY) return false;
      const cx = Math.floor(x / CS);
      const cz = Math.floor(z / CS);
      const ch = state.chunks.get(`${cx},${cz}`);
      if (!ch) return false;
      const lx = x - cx * CS;
      const lz = z - cz * CS;
      ch.data[lx + CS * (lz + CS * y)] = id;
      if (markDirty) {
        ch.dirty = true;
        if (lx === 0) markChunkDirty(cx - 1, cz);
        if (lx === CS - 1) markChunkDirty(cx + 1, cz);
        if (lz === 0) markChunkDirty(cx, cz - 1);
        if (lz === CS - 1) markChunkDirty(cx, cz + 1);
      }
      return true;
    };
    const recordEditInIndex = (x, y, z, val) => {
      const cx = Math.floor(x / CS);
      const cz = Math.floor(z / CS);
      const lx = x - cx * CS;
      const lz = z - cz * CS;
      const ck = `${cx},${cz}`;
      let list = state.editsIndex.get(ck);
      if (!list) { list = []; state.editsIndex.set(ck, list); }
      for (let i = 0; i < list.length; i++) {
        if (list[i].lx === lx && list[i].y === y && list[i].lz === lz) {
          list[i].val = val;
          return;
        }
      }
      list.push({ lx, y, lz, val });
    };

    const isSolidAt = (x, y, z) => {
      const id = getV(Math.floor(x), Math.floor(y), Math.floor(z));
      if (!id) return false;
      const b = this.getBlock(id);
      return b ? b.solid : false;
    };

    const getLiveGroundY = (x, z) => {
      const bx = Math.floor(x);
      const bz = Math.floor(z);
      const cx = Math.floor(bx / CS);
      const cz = Math.floor(bz / CS);
      const ch = state.chunks.get(`${cx},${cz}`);
      if (!ch) return 8;
      const lx = bx - cx * CS;
      const lz = bz - cz * CS;
      for (let y = this.WY - 1; y >= 0; y--) {
        const id = ch.data[lx + CS * (lz + CS * y)];
        if (id && id !== 10) {
          const b = this.getBlock(id);
          if (b && b.solid) return y + 1;
        }
      }
      return 1;
    };

    // Separate horizontal / floor / ceiling checks to eliminate vertical jitter
    const R = 0.28;
    const FEET = 1.52;
    const HEAD = 0.14;
    const collidesHorizontal = (px, py, pz) => {
      const xs = [px - R, px + R];
      const zs = [pz - R, pz + R];
      const ys = [py - FEET + 0.10, py - FEET * 0.5, py + HEAD - 0.02];
      for (let yi = 0; yi < ys.length; yi++) {
        for (let zi = 0; zi < zs.length; zi++) {
          for (let xi = 0; xi < xs.length; xi++) {
            if (isSolidAt(xs[xi], ys[yi], zs[zi])) return true;
          }
        }
      }
      return false;
    };
    const collidesFloor = (px, py, pz) => {
      const fy = py - FEET - 0.001;
      return isSolidAt(px - R, fy, pz - R) || isSolidAt(px + R, fy, pz - R) ||
             isSolidAt(px - R, fy, pz + R) || isSolidAt(px + R, fy, pz + R);
    };
    const collidesCeiling = (px, py, pz) => {
      const cy = py + HEAD;
      return isSolidAt(px - R, cy, pz - R) || isSolidAt(px + R, cy, pz - R) ||
             isSolidAt(px - R, cy, pz + R) || isSolidAt(px + R, cy, pz + R);
    };

    // Face-culled infinite chunk mesh builder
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

    const rebuildChunkObj = (ch) => {
      const op = [];
      const tr = [];
      const UV_UNIT = 1 / 16;
      const EPS = 0.002;
      const WY = this.WY;
      const data = ch.data;
      const blocks = this.BLOCKS;
      const x0 = ch.x0, z0 = ch.z0;
      const nPX = state.chunks.get(`${ch.cx + 1},${ch.cz}`);
      const nNX = state.chunks.get(`${ch.cx - 1},${ch.cz}`);
      const nPZ = state.chunks.get(`${ch.cx},${ch.cz + 1}`);
      const nNZ = state.chunks.get(`${ch.cx},${ch.cz - 1}`);

      const getNeighbor = (lx, y, lz) => {
        if (y < 0 || y >= WY) return 0;
        if (lx >= 0 && lx < CS && lz >= 0 && lz < CS) return data[lx + CS * (lz + CS * y)];
        if (lx === CS) return nPX ? nPX.data[CS * (lz + CS * y)] : 0;
        if (lx === -1) return nNX ? nNX.data[(CS - 1) + CS * (lz + CS * y)] : 0;
        if (lz === CS) return nPZ ? nPZ.data[lx + CS * (CS * y)] : 0;
        if (lz === -1) return nNZ ? nNZ.data[lx + CS * ((CS - 1) + CS * y)] : 0;
        return 0;
      };

      for (let y = 0; y < WY; y++) {
        const yOff = CS * y;
        for (let lz = 0; lz < CS; lz++) {
          const z = z0 + lz;
          const baseIdx = CS * (lz + yOff);
          for (let lx = 0; lx < CS; lx++) {
            const id = data[lx + baseIdx];
            if (!id) continue;
            const b = blocks[id - 1];
            if (!b) continue;
            const x = x0 + lx;
            const target = b.trans ? tr : op;
            const glow = b.glow ? 1.0 : 0.0;

            for (let fi = 0; fi < 6; fi++) {
              const f = FACES[fi];
              const nid = getNeighbor(lx + f.dir[0], y + f.dir[1], lz + f.dir[2]);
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

      gl.bindBuffer(gl.ARRAY_BUFFER, ch.opaqueBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(op), gl.STATIC_DRAW);
      ch.opaqueCount = op.length / 7;

      gl.bindBuffer(gl.ARRAY_BUFFER, ch.transBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(tr), gl.STATIC_DRAW);
      ch.transCount = tr.length / 7;
      ch.dirty = false;
    };

    const ensureChunk = (cx, cz) => {
      const ck = `${cx},${cz}`;
      let ch = state.chunks.get(ck);
      if (ch) return ch;
      ch = {
        cx, cz,
        x0: cx * CS,
        z0: cz * CS,
        centerX: (cx + 0.5) * CS,
        centerZ: (cz + 0.5) * CS,
        data: this.generateChunkData(cx, cz, state.seed, state.originData, state.editsIndex),
        dirty: true,
        opaqueBuf: gl.createBuffer(),
        opaqueCount: 0,
        transBuf: gl.createBuffer(),
        transCount: 0
      };
      state.chunks.set(ck, ch);
      markChunkDirty(cx + 1, cz);
      markChunkDirty(cx - 1, cz);
      markChunkDirty(cx, cz + 1);
      markChunkDirty(cx, cz - 1);
      return ch;
    };

    const rebuildDirty = (maxCount = 8) => {
      const pcx = Math.floor(state.px / CS);
      const pcz = Math.floor(state.pz / CS);
      const dirtyList = [];
      for (const ch of state.chunks.values()) {
        if (ch.dirty) dirtyList.push(ch);
      }
      if (dirtyList.length === 0) return;
      dirtyList.sort((a, b) =>
        (Math.abs(a.cx - pcx) + Math.abs(a.cz - pcz)) - (Math.abs(b.cx - pcx) + Math.abs(b.cz - pcz))
      );
      const n = Math.min(maxCount, dirtyList.length);
      for (let i = 0; i < n; i++) rebuildChunkObj(dirtyList[i]);
    };

    const streamChunks = (eager = false) => {
      const pcx = Math.floor(state.px / CS);
      const pcz = Math.floor(state.pz / CS);

      // Unload distant chunks to keep memory & GPU buffers bounded
      for (const [ck, ch] of state.chunks.entries()) {
        if (Math.max(Math.abs(ch.cx - pcx), Math.abs(ch.cz - pcz)) > this.UNLOAD_RADIUS) {
          gl.deleteBuffer(ch.opaqueBuf);
          gl.deleteBuffer(ch.transBuf);
          state.chunks.delete(ck);
        }
      }

      const missing = [];
      const rad = this.RENDER_RADIUS;
      for (let dz = -rad; dz <= rad; dz++) {
        for (let dx = -rad; dx <= rad; dx++) {
          const cx = pcx + dx;
          const cz = pcz + dz;
          if (!state.chunks.has(`${cx},${cz}`)) {
            missing.push({ cx, cz, d2: dx * dx + dz * dz });
          }
        }
      }
      missing.sort((a, b) => a.d2 - b.d2);

      if (eager) {
        for (let i = 0; i < missing.length; i++) {
          if (missing[i].d2 <= 8) ensureChunk(missing[i].cx, missing[i].cz);
        }
        rebuildDirty(60);
      } else {
        const genLimit = Math.min(2, missing.length);
        for (let i = 0; i < genLimit; i++) {
          ensureChunk(missing[i].cx, missing[i].cz);
        }
        rebuildDirty(6);
      }
    };

    // Initial eager load around spawn & place player cleanly on ground
    streamChunks(true);
    state.py = getLiveGroundY(state.px, state.pz) + 1.52;
    state.onGround = true;

    const goHome = () => {
      state.px = 24.5;
      state.pz = 15.5;
      state.yaw = 0.04;
      state.pitch = -0.10;
      streamChunks(true);
      state.py = getLiveGroundY(state.px, state.pz) + 1.52;
      state.vy = 0;
      state.onGround = true;
      window.Adilou.App.toast('🏡 Retour à la cabane de départ !');
    };
    state.goHome = goHome;

    // ------------------------------------------------------------------
    // DYNAMIC FLOWING WATER PHYSICS (falls down & spreads up to 7 blocks)
    // ------------------------------------------------------------------
    const enqueueWater = (x, y, z, dist = 0) => {
      if (y < 1 || y >= this.WY || state.waterQueue.length > 600) return;
      const k = `${x},${y},${z}`;
      if (state.waterQueuedKeys.has(k)) return;
      state.waterQueuedKeys.add(k);
      state.waterQueue.push({ x, y, z, dist });
    };

    const triggerWaterAround = (x, y, z) => {
      const checks = [
        [x, y + 1, z], [x + 1, y, z], [x - 1, y, z], [x, y, z + 1], [x, y, z - 1]
      ];
      for (let i = 0; i < checks.length; i++) {
        const [cx, cy, cz] = checks[i];
        if (getV(cx, cy, cz) === 10) {
          const d = state.waterDist.get(`${cx},${cy},${cz}`);
          enqueueWater(cx, cy, cz, d !== undefined ? d : 0);
        }
      }
    };

    const stepWater = (now) => {
      if (state.waterQueue.length === 0) return;
      const batchEdits = [];
      const limit = Math.min(32, state.waterQueue.length);

      for (let i = 0; i < limit; i++) {
        const item = state.waterQueue.shift();
        const k = `${item.x},${item.y},${item.z}`;
        state.waterQueuedKeys.delete(k);
        if (getV(item.x, item.y, item.z) !== 10) continue;

        // 1. Fall downward first (waterfall resets horizontal spread distance to 0)
        const by = item.y - 1;
        if (by >= 1 && isChunkLoaded(item.x, item.z) && getV(item.x, by, item.z) === 0) {
          setV(item.x, by, item.z, 10, true);
          recordEditInIndex(item.x, by, item.z, 10);
          state.waterDist.set(`${item.x},${by},${item.z}`, 0);
          batchEdits.push([item.x, by, item.z, 10]);
          enqueueWater(item.x, by, item.z, 0);
          continue;
        }

        // 2. Spread horizontally up to MAX_WATER_FLOW blocks
        if (item.dist < this.MAX_WATER_FLOW) {
          const dirs = [
            [item.x + 1, item.z], [item.x - 1, item.z],
            [item.x, item.z + 1], [item.x, item.z - 1]
          ];
          for (let d = 0; d < 4; d++) {
            const [nx, nz] = dirs[d];
            if (isChunkLoaded(nx, nz) && getV(nx, item.y, nz) === 0) {
              setV(nx, item.y, nz, 10, true);
              recordEditInIndex(nx, item.y, nz, 10);
              const nd = item.dist + 1;
              state.waterDist.set(`${nx},${item.y},${nz}`, nd);
              batchEdits.push([nx, item.y, nz, 10]);
              enqueueWater(nx, item.y, nz, nd);
            }
          }
        }
      }

      if (batchEdits.length > 0) {
        window.Adilou.Storage.updateActive(p => {
          window.Adilou.Storage.ensureMigrations(p);
          for (let i = 0; i < batchEdits.length; i++) {
            const [ex, ey, ez, val] = batchEdits[i];
            p.voxelWorld.edits[`${ex},${ey},${ez}`] = val;
          }
        });
        rebuildDirty(10);
        if (now - state.lastWaterSfx > 260) {
          state.lastWaterSfx = now;
          this.playBlockSound('water', false);
        }
      }
    };

    state.rebuildMesh = () => rebuildDirty(60);

    // Hotbar & Held Block UI sync
    const heldCanvas = document.getElementById('vx-held-canvas');
    const heldWrap = document.getElementById('vx-held-wrap');
    const hotbarEl = document.getElementById('voxel-hotbar');
    const hintEl = document.getElementById('vx-pc-hint');
    const underwaterEl = document.getElementById('vx-underwater');
    const invOverlay = document.getElementById('vx-inventory');
    const worldEl = document.getElementById('voxel-world');
    const breakRing = document.getElementById('vx-break-ring');
    const ringFg = document.getElementById('vx-ring-fg');
    const dpadEl = document.getElementById('vx-dpad');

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

    const setTouchMode = (on) => {
      state.touchMode = !!on;
      worldEl?.classList.toggle('touch-mode', state.touchMode);
      updateHint();
    };
    state.setTouchMode = setTouchMode;

    const updateHint = () => {
      if (!hintEl) return;
      if (state.inventoryOpen) {
        hintEl.textContent = '🎒 Choisis un bloc à placer dans la case active • E ou Échap : fermer';
      } else if (state.touchMode) {
        hintEl.textContent = '👆 Tap : poser • Appui long : casser • Glisse : regarder • 2× Sauter : voler';
      } else if (state.pointerLocked) {
        hintEl.textContent = '🔒 Souris verrouillée • Clic G : casser • Clic D : poser • Molette / 1-9 • Échap : libérer';
      } else {
        hintEl.textContent = '🖱️ Clic : viser • G : casser • D : poser • E : blocs • F : voler • H : maison • N : nuit';
      }
    };

    const hideBreakRing = () => {
      if (breakRing) breakRing.classList.add('hidden');
      if (ringFg) ringFg.style.strokeDashoffset = '150.8';
    };

    const stopTouchHold = () => {
      if (this.touchRingTimeout) { clearTimeout(this.touchRingTimeout); this.touchRingTimeout = null; }
      if (this.touchHoldTimeout) { clearTimeout(this.touchHoldTimeout); this.touchHoldTimeout = null; }
      if (this.touchBreakInterval) { clearInterval(this.touchBreakInterval); this.touchBreakInterval = null; }
      hideBreakRing();
    };

    const clearHeldInputs = () => {
      state.keys = {};
      state.move.fwd = false;
      state.move.back = false;
      state.move.left = false;
      state.move.right = false;
      state.move.down = false;
      state.touchSprint = false;
      if (this.breakTimer) {
        clearInterval(this.breakTimer);
        this.breakTimer = null;
      }
      stopTouchHold();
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

    const raycast = (ndcX = 0, ndcY = 0) => {
      let dirX = Math.cos(state.pitch) * Math.sin(state.yaw);
      let dirY = Math.sin(state.pitch);
      let dirZ = Math.cos(state.pitch) * Math.cos(state.yaw);

      if (ndcX !== 0 || ndcY !== 0) {
        // Build camera basis (right = F x (0,1,0), up = right x F) matching mat4LookAt
        let sx = -dirZ, sy = 0, sz = dirX;
        const sl = Math.hypot(sx, sz) || 1;
        sx /= sl; sz /= sl;
        const ux = sy * dirZ - sz * dirY;
        const uy = sz * dirX - sx * dirZ;
        const uz = sx * dirY - sy * dirX;
        const tanHalf = Math.tan(state.fov / 2);
        const aspect = canvas.width / Math.max(1, canvas.height);
        const rx = ndcX * aspect * tanHalf;
        const ry = ndcY * tanHalf;
        dirX = dirX + sx * rx + ux * ry;
        dirY = dirY + sy * rx + uy * ry;
        dirZ = dirZ + sz * rx + uz * ry;
        const dl = Math.hypot(dirX, dirY, dirZ) || 1;
        dirX /= dl; dirY /= dl; dirZ /= dl;
      }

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

    const raycastAtClient = (clientX, clientY) => {
      const r = wrap.getBoundingClientRect();
      const ndcX = ((clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      const ndcY = 1 - ((clientY - r.top) / Math.max(1, r.height)) * 2;
      return raycast(ndcX, ndcY);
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

    const doBreak = (customHit) => {
      if (state.inventoryOpen) return;
      const hit = customHit !== undefined ? customHit : raycast();
      if (!hit || hit.y === 0) return;
      const block = this.getBlock(hit.id);
      triggerSwing();
      setV(hit.x, hit.y, hit.z, 0, true);
      recordEditInIndex(hit.x, hit.y, hit.z, 0);
      state.waterDist.delete(`${hit.x},${hit.y},${hit.z}`);
      window.Adilou.Storage.saveVoxelEdit(hit.x, hit.y, hit.z, 0);
      window.Adilou.Storage.unlockSticker('petit_batisseur');

      if (hit.id === 16) {
        // Festive Confetti TNT burst: gentle 1-block dig + rainbow cubes!
        const cleared = [];
        for (let dy = -1; dy <= 1; dy++) {
          for (let dz = -1; dz <= 1; dz++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > 1) continue;
              const nx = hit.x + dx, ny = hit.y + dy, nz = hit.z + dz;
              if (ny <= 0 || !this.inBounds(nx, ny, nz)) continue;
              const nid = getV(nx, ny, nz);
              if (nid && nid !== 10 && nid !== 14) {
                setV(nx, ny, nz, 0, true);
                recordEditInIndex(nx, ny, nz, 0);
                state.waterDist.delete(`${nx},${ny},${nz}`);
                window.Adilou.Storage.saveVoxelEdit(nx, ny, nz, 0);
                cleared.push([nx, ny, nz]);
              }
            }
          }
        }
        for (let i = 0; i < cleared.length; i++) triggerWaterAround(cleared[i][0], cleared[i][1], cleared[i][2]);
        triggerWaterAround(hit.x, hit.y, hit.z);
        spawnParticles(hit.x, hit.y, hit.z, block, 28, true);
        this.playBlockSound('tnt', true);
        window.Adilou.App.launchConfetti();
        rebuildDirty(12);
      } else {
        triggerWaterAround(hit.x, hit.y, hit.z);
        spawnParticles(hit.x, hit.y, hit.z, block, 13, false);
        this.playBlockSound(block ? block.mat : 'dirt', true);
        rebuildDirty(8);
      }

      state.missionProgress.broken += 1;
      checkMissions('break', hit.id, hit.y);
    };

    const doPlace = (customHit) => {
      if (state.inventoryOpen) return;
      const hit = customHit !== undefined ? customHit : raycast();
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
      setV(tx, ty, tz, state.selectedBlock, true);
      recordEditInIndex(tx, ty, tz, state.selectedBlock);
      window.Adilou.Storage.saveVoxelEdit(tx, ty, tz, state.selectedBlock);
      window.Adilou.Storage.unlockSticker('petit_batisseur');

      if (state.selectedBlock === 10) {
        state.waterDist.set(`${tx},${ty},${tz}`, 0);
        enqueueWater(tx, ty, tz, 0);
      }
      rebuildDirty(8);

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
      const mx = Math.abs(e.movementX) < 180 ? e.movementX : 0;
      const my = Math.abs(e.movementY) < 180 ? e.movementY : 0;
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

    let touchDownTime = 0;
    let touchBroke = false;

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
      } else if (!state.touchMode) {
        // Hybrid laptop/tablet: enable virtual touch UI on first real touch
        setTouchMode(true);
      }

      if (state.dragId !== null) return;
      state.dragId = e.pointerId;
      state.dragPointerType = e.pointerType || 'touch';
      state.dragDownX = e.clientX;
      state.dragDownY = e.clientY;
      state.dragMoved = false;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      touchDownTime = performance.now();
      touchBroke = false;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}

      // Minecraft PE direct-touch gestures: hold to break with circular progress ring
      if (state.dragPointerType !== 'mouse') {
        stopTouchHold();
        const downX = e.clientX, downY = e.clientY;
        const r = wrap.getBoundingClientRect();
        this.touchRingTimeout = setTimeout(() => {
          if (!state.active || state.dragId !== e.pointerId || state.dragMoved) return;
          if (breakRing) {
            breakRing.style.left = `${downX - r.left}px`;
            breakRing.style.top = `${downY - r.top}px`;
            breakRing.classList.remove('hidden');
          }
          if (ringFg) {
            ringFg.style.transition = 'none';
            ringFg.style.strokeDashoffset = '150.8';
            void ringFg.getBoundingClientRect();
            ringFg.style.transition = 'stroke-dashoffset 0.18s linear';
            ringFg.style.strokeDashoffset = '0';
          }
        }, 80);

        this.touchHoldTimeout = setTimeout(() => {
          if (!state.active || state.dragId !== e.pointerId || state.dragMoved) return;
          touchBroke = true;
          hideBreakRing();
          doBreak(raycastAtClient(downX, downY));
          this.touchBreakInterval = setInterval(() => {
            if (!state.active || state.dragId !== e.pointerId || state.dragMoved) {
              stopTouchHold();
              return;
            }
            doBreak(raycastAtClient(state.lastX, state.lastY));
          }, 300);
        }, 260);
      }
    }, { passive: false });

    canvas.addEventListener('pointermove', (e) => {
      if (state.pointerLocked) return;
      if (e.pointerId !== state.dragId) return;
      e.preventDefault();
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      if (Math.hypot(e.clientX - state.dragDownX, e.clientY - state.dragDownY) > 10) {
        if (!state.dragMoved) {
          state.dragMoved = true;
          if (state.dragPointerType !== 'mouse') stopTouchHold();
        }
      }
      state.yaw -= dx * 0.0062;
      state.pitch = Math.max(-1.42, Math.min(1.42, state.pitch - dy * 0.0062));
    }, { passive: false });

    const endDrag = (e) => {
      if (e.button === 0) stopBreakHold();
      if (e.pointerId === state.dragId) {
        if (state.dragPointerType === 'mouse' && !state.pointerLocked && !state.dragMoved && e.button === 0) {
          doBreak();
        } else if (state.dragPointerType !== 'mouse') {
          const elapsed = performance.now() - touchDownTime;
          stopTouchHold();
          // Minecraft PE quick tap places block right on the tapped face!
          if (!state.dragMoved && !touchBroke && elapsed < 260) {
            doPlace(raycastAtClient(state.dragDownX, state.dragDownY));
          }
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

    // Topbar toggles & dynamic time-of-day indicator
    const syncTimeButton = (t) => {
      let tag = 'day';
      let label = '☀️ Jour';
      let cls = 'btn btn-sm btn-yellow';
      if (t < 0.08 || t >= 0.94) {
        tag = 'dawn'; label = '🌅 Aube'; cls = 'btn btn-sm btn-orange';
      } else if (t >= 0.44 && t < 0.56) {
        tag = 'sunset'; label = '🌇 Soir'; cls = 'btn btn-sm btn-orange';
      } else if (t >= 0.56 && t < 0.94) {
        tag = 'night'; label = '🌙 Nuit'; cls = 'btn btn-sm btn-purple';
      }
      if (state.phaseTag === tag) return;
      state.phaseTag = tag;
      const btn = document.getElementById('vx-daynight');
      if (btn) {
        btn.textContent = label;
        btn.className = cls;
      }
    };

    const setDayNight = (isNight) => {
      state.timeOfDay = isNight ? 0.75 : 0.22;
      state.night = isNight;
      state.phaseTag = '';
      syncTimeButton(state.timeOfDay);
    };
    state.setNight = setDayNight;
    syncTimeButton(state.timeOfDay);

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
        state.seed = newSeed;
        state.originData = this.generateOriginRegion(newSeed).data;
        state.editsIndex.clear();
        state.waterQueue = [];
        state.waterQueuedKeys.clear();
        state.waterDist.clear();
        for (const ch of state.chunks.values()) {
          gl.deleteBuffer(ch.opaqueBuf);
          gl.deleteBuffer(ch.transBuf);
        }
        state.chunks.clear();
        state.px = 24.5; state.pz = 15.5;
        state.yaw = 0.04; state.pitch = -0.10;
        streamChunks(true);
        state.py = getLiveGroundY(state.px, state.pz) + 1.52;
        state.vy = 0;
        state.onGround = true;
        state.particles = [];
        window.Adilou.App.toast('🌍 Nouveau monde infini créé !');
      });
    });

    // Touch action buttons (double-tap Jump toggles Fly like Minecraft PE)
    document.getElementById('vx-break-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); doBreak(); });
    document.getElementById('vx-place-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); doPlace(); });
    document.getElementById('vx-jump-btn')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const nowT = performance.now();
      if (nowT - state.lastJumpTap < 300) {
        state.lastJumpTap = 0;
        window.Adilou.Audio.playClick();
        setFlying(!state.flying);
        return;
      }
      state.lastJumpTap = nowT;
      if (state.flying || state.inWater) state.keys.touchUp = true;
      else if (state.onGround) { state.vy = 7.4; state.onGround = false; }
    });
    document.getElementById('vx-jump-btn')?.addEventListener('pointerup', () => { state.keys.touchUp = false; });
    document.getElementById('vx-jump-btn')?.addEventListener('pointercancel', () => { state.keys.touchUp = false; });
    document.getElementById('vx-down-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); state.move.down = true; });
    document.getElementById('vx-down-btn')?.addEventListener('pointerup', () => { state.move.down = false; });
    document.getElementById('vx-down-btn')?.addEventListener('pointercancel', () => { state.move.down = false; });

    // Minecraft PE sliding 3x3 D-pad (supports diagonals + double-tap forward to sprint + center jump)
    if (dpadEl) {
      let padPointerId = null;
      const updatePad = (clientX, clientY) => {
        const r = dpadEl.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = clientX - cx;
        const dy = clientY - cy;
        const dead = Math.max(12, r.width * 0.14);

        const fwd = dy < -dead;
        const back = dy > dead;
        const left = dx < -dead;
        const right = dx > dead;
        state.move.fwd = fwd;
        state.move.back = back;
        state.move.left = left;
        state.move.right = right;

        dpadEl.querySelector('[data-move="fwd"]')?.classList.toggle('pressed', fwd);
        dpadEl.querySelector('[data-move="back"]')?.classList.toggle('pressed', back);
        dpadEl.querySelector('[data-move="left"]')?.classList.toggle('pressed', left);
        dpadEl.querySelector('[data-move="right"]')?.classList.toggle('pressed', right);
        dpadEl.querySelector('[data-pad="center"]')?.classList.toggle('pressed', !fwd && !back && !left && !right);
      };
      const releasePad = (e) => {
        if (padPointerId !== null && e && e.pointerId !== padPointerId) return;
        padPointerId = null;
        state.move.fwd = false; state.move.back = false;
        state.move.left = false; state.move.right = false;
        state.touchSprint = false;
        state.keys.touchUp = false;
        dpadEl.querySelectorAll('.vx-pad-btn.pressed').forEach(b => b.classList.remove('pressed'));
      };
      dpadEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (padPointerId !== null) return;
        padPointerId = e.pointerId;
        try { dpadEl.setPointerCapture(e.pointerId); } catch (_) {}
        updatePad(e.clientX, e.clientY);

        if (state.move.fwd && !state.move.back) {
          const nowT = performance.now();
          if (nowT - state.lastFwdTap < 320) state.touchSprint = true;
          state.lastFwdTap = nowT;
        } else if (!state.move.fwd && !state.move.back && !state.move.left && !state.move.right) {
          // Center button jump / ascend
          if (state.flying || state.inWater) state.keys.touchUp = true;
          else if (state.onGround) { state.vy = 7.4; state.onGround = false; }
        }
      }, { passive: false });
      dpadEl.addEventListener('pointermove', (e) => {
        if (e.pointerId !== padPointerId) return;
        e.preventDefault();
        updatePad(e.clientX, e.clientY);
      }, { passive: false });
      dpadEl.addEventListener('pointerup', releasePad);
      dpadEl.addEventListener('pointercancel', releasePad);
    }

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

      const sprinting = !state.inWater && moving && (state.touchSprint || state.keys.ControlLeft || state.keys.ControlRight || state.keys.KeyR);
      const baseSpeed = state.flying ? (sprinting ? 12.0 : 8.2) : (state.inWater ? 3.2 : (sprinting ? 7.4 : 4.8));
      const sinY = Math.sin(state.yaw), cosY = Math.cos(state.yaw);
      const dx = (sinY * f - cosY * s) * baseSpeed * dt;
      const dz = (cosY * f + sinY * s) * baseSpeed * dt;

      // Smooth FOV boost while sprinting
      const targetFov = sprinting ? 1.13 : 1.05;
      state.fov += (targetFov - state.fov) * Math.min(1, dt * 10);

      // Infinite chunk streaming + dynamic flowing water tick
      streamChunks(false);
      state.waterAccum += dt;
      if (state.waterAccum >= 0.18) {
        state.waterAccum = 0;
        stepWater(now);
      }

      // 3-axis AABB wall sliding (NO horizontal world boundary — truly infinite!)
      const nx = state.px + dx;
      if (state.flying || !collidesHorizontal(nx, state.py, state.pz)) {
        state.px = nx;
      }
      const nz = state.pz + dz;
      if (state.flying || !collidesHorizontal(state.px, state.py, nz)) {
        state.pz = nz;
      }

      // Vertical physics (Fly / Swim / Zero-tremble Grounded Gravity + Ceiling)
      const jumpHeld = !state.inventoryOpen && (state.keys.Space || state.keys.touchUp);
      const downHeld = !state.inventoryOpen && (state.move.down || state.keys.ShiftLeft || state.keys.ShiftRight);

      if (state.flying) {
        if (jumpHeld) state.py = Math.min(this.WY + 8, state.py + 6.4 * dt);
        if (downHeld) state.py = Math.max(2.2, state.py - 6.4 * dt);
        state.vy = 0;
        state.onGround = false;
      } else if (state.inWater) {
        if (jumpHeld) state.vy = Math.min(3.8, state.vy + 14 * dt);
        else state.vy = Math.max(-2.2, state.vy - 5.5 * dt);
        const ny = state.py + state.vy * dt;
        if (state.vy > 0 && collidesCeiling(state.px, ny, state.pz)) {
          state.vy = 0;
        } else if (state.vy <= 0 && collidesFloor(state.px, ny, state.pz)) {
          state.py = Math.floor(ny - FEET - 0.001) + 1 + FEET;
          state.vy = 0;
          state.onGround = true;
        } else {
          state.py = Math.max(2.2, ny);
          state.onGround = false;
        }
      } else if (state.onGround && !jumpHeld && collidesFloor(state.px, state.py - 0.02, state.pz)) {
        // Rock-solid resting state: zero micro-fall / zero snapback camera tremble!
        state.vy = 0;
      } else {
        if (jumpHeld && state.onGround) {
          state.vy = 7.6;
          state.onGround = false;
        }
        state.vy -= 19.5 * dt;
        const ny = state.py + state.vy * dt;
        if (state.vy > 0 && collidesCeiling(state.px, ny, state.pz)) {
          state.py = Math.floor(ny + HEAD) - HEAD - 0.002;
          state.vy = 0;
        } else if (state.vy <= 0 && collidesFloor(state.px, ny, state.pz)) {
          state.py = Math.floor(ny - FEET - 0.001) + 1 + FEET;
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

      // Gentle head bobbing & held block swing animation
      if (moving && state.onGround && !state.flying) {
        state.bobPhase += dt * (sprinting ? 13 : 9.0);
        state.bobAmt += (1 - state.bobAmt) * Math.min(1, dt * 8);
      } else {
        state.bobAmt *= Math.max(0, 1 - dt * 10);
      }
      const bobY = Math.sin(state.bobPhase) * 0.032 * state.bobAmt;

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
        if (Math.hypot(m.x - state.px, m.z - state.pz) > 52) {
          const ang = Math.random() * Math.PI * 2;
          const dist = 16 + Math.random() * 18;
          m.x = state.px + Math.cos(ang) * dist;
          m.z = state.pz + Math.sin(ang) * dist;
        } else if (Math.random() < 0.007) {
          m.ang += (Math.random() - 0.5) * 2.2;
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

      // Smooth automatic Day/Night cycle (3 minutes full orbit)
      state.timeOfDay = (state.timeOfDay + dt / this.DAY_CYCLE_SECONDS) % 1;
      const sunAngle = state.timeOfDay * Math.PI * 2;
      const sunElev = Math.sin(sunAngle);
      const sunHoriz = Math.cos(sunAngle);
      state.night = sunElev < -0.05;
      syncTimeButton(state.timeOfDay);

      const dayK = Math.max(0, Math.min(1, (sunElev + 0.18) / 0.50));
      const twilight = Math.max(0, 1 - Math.abs(sunElev) / 0.28);
      const nightAlpha = Math.max(0, Math.min(1, (-sunElev + 0.05) / 0.35));

      const lerp = (a, b, t) => a + (b - a) * t;
      const baseR = lerp(0.05, 0.46, dayK);
      const baseG = lerp(0.08, 0.78, dayK);
      const baseB = lerp(0.20, 0.98, dayK);
      const sky = [
        lerp(baseR, 0.95, twilight * 0.62),
        lerp(baseG, 0.48, twilight * 0.62),
        lerp(baseB, 0.28, twilight * 0.62)
      ];
      const ambient = 0.34 + 0.66 * dayK;

      // Drifting 3D clouds tinted smoothly by time of day
      const clCol = [
        lerp(lerp(0.22, 0.98, dayK), 0.99, twilight * 0.58),
        lerp(lerp(0.26, 0.99, dayK), 0.74, twilight * 0.58),
        lerp(lerp(0.40, 1.00, dayK), 0.58, twilight * 0.58)
      ];
      for (const cl of state.clouds) {
        cl.ox += cl.speed * dt;
        if (cl.ox > 62) cl.ox -= 124;
        const cx = Math.floor(state.px / 24) * 24 + cl.ox;
        const cz = Math.floor(state.pz / 24) * 24 + cl.oz;
        pushBoxVerts(dynVerts, cx, cl.y, cz, cx + cl.w, cl.y + 0.95, cz + cl.d, clCol);
      }

      // Twinkling stars fading in smoothly at dusk and out at dawn
      if (nightAlpha > 0.02) {
        for (const st of state.stars) {
          const tw = (0.72 + Math.sin(now * 0.003 + st.phase) * 0.28) * nightAlpha;
          const r = st.size;
          const sx = state.px + st.ox;
          const sz = state.pz + st.oz;
          const sc = [
            lerp(sky[0], 1.0, tw),
            lerp(sky[1], 1.0, tw),
            lerp(sky[2], 0.92, tw)
          ];
          pushBoxVerts(dynVerts, sx - r, st.y - r, sz - r, sx + r, st.y + r, sz + r, sc);
        }
      }

      // Orbiting 3D Sun & Moon cubes on opposite sides of the sky arc
      const orbitR = 78;
      const sunX = state.px + sunHoriz * orbitR;
      const sunY = 12 + sunElev * orbitR;
      const sunZ = state.pz + 18;
      if (sunY > -6) {
        const sCol = [1.0, lerp(0.55, 0.94, dayK), lerp(0.20, 0.34, dayK)];
        pushBoxVerts(dynVerts, sunX - 4.5, sunY - 4.5, sunZ - 4.5, sunX + 4.5, sunY + 4.5, sunZ + 4.5, sCol);
      }
      const moonX = state.px - sunHoriz * orbitR;
      const moonY = 12 - sunElev * orbitR;
      const moonZ = state.pz + 18;
      if (moonY > -6) {
        pushBoxVerts(dynVerts, moonX - 4.0, moonY - 4.0, moonZ - 4.0, moonX + 4.0, moonY + 4.0, moonZ + 4.0, [0.92, 0.95, 1.0]);
      }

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
      gl.clearColor(sky[0], sky[1], sky[2], 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);

      const camY = state.py + bobY;
      const aspect = canvas.width / Math.max(1, canvas.height);
      const proj = mat4Perspective(state.fov, aspect, 0.12, 115);
      const lookX = state.px + Math.cos(state.pitch) * Math.sin(state.yaw);
      const lookY = camY + Math.sin(state.pitch);
      const lookZ = state.pz + Math.cos(state.pitch) * Math.cos(state.yaw);
      const view = mat4LookAt(state.px, camY, state.pz, lookX, lookY, lookZ);
      const mvp = mat4Mul(proj, view);

      // Draw streamed chunked voxel world (distance culled)
      gl.useProgram(prog);
      gl.uniformMatrix4fv(loc.uMVP, false, mvp);
      gl.uniform3f(loc.uCamPos, state.px, camY, state.pz);
      gl.uniform3f(loc.uFogColor, sky[0], sky[1], sky[2]);
      gl.uniform1f(loc.uAmbient, ambient);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(loc.uTex, 0);

      const visibleChunks = [];
      for (const ch of state.chunks.values()) {
        if (Math.hypot(ch.centerX - state.px, ch.centerZ - state.pz) < 76) {
          visibleChunks.push(ch);
        }
      }

      // Opaque blocks per chunk
      gl.disable(gl.BLEND);
      for (let i = 0; i < visibleChunks.length; i++) {
        const ch = visibleChunks[i];
        if (ch.opaqueCount <= 0) continue;
        gl.bindBuffer(gl.ARRAY_BUFFER, ch.opaqueBuf);
        bindAttrib(loc.aPos, 3, 7, 0);
        bindAttrib(loc.aUV, 2, 7, 3);
        bindAttrib(loc.aShade, 1, 7, 5);
        bindAttrib(loc.aGlow, 1, 7, 6);
        gl.drawArrays(gl.TRIANGLES, 0, ch.opaqueCount);
      }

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

      // Translucent water, glass & ice per chunk
      gl.useProgram(prog);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      for (let i = 0; i < visibleChunks.length; i++) {
        const ch = visibleChunks[i];
        if (ch.transCount <= 0) continue;
        gl.bindBuffer(gl.ARRAY_BUFFER, ch.transBuf);
        bindAttrib(loc.aPos, 3, 7, 0);
        bindAttrib(loc.aUV, 2, 7, 3);
        bindAttrib(loc.aShade, 1, 7, 5);
        bindAttrib(loc.aGlow, 1, 7, 6);
        gl.drawArrays(gl.TRIANGLES, 0, ch.transCount);
      }
      gl.depthMask(true);
      gl.disable(gl.BLEND);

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

    // Teleport back to starter cabin (H)
    if (code === 'KeyH' && !e.repeat) {
      e.preventDefault();
      window.Adilou.Audio.playClick();
      if (st.goHome) st.goHome();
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
