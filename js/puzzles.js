window.Adilou = window.Adilou || {};

window.Adilou.Puzzles = {
  // Minimum strictly 12 pieces, scaling up to 100 pieces!
  DIFFICULTIES: [
    { id: '4x3', cols: 4, rows: 3, label: '12 pièces', name: 'Facile', tag: '🟢 Facile', reward: 10, levels: ['PS', 'MS', 'GS', 'CP'], snapRatio: 0.36 },
    { id: '6x5', cols: 6, rows: 5, label: '30 pièces', name: 'Moyen', tag: '🟠 Moyen', reward: 20, levels: ['CE1', 'CE2'], snapRatio: 0.36 },
    { id: '10x7', cols: 10, rows: 7, label: '70 pièces', name: 'Difficile', tag: '🔴 Difficile', reward: 35, levels: ['CM1'], snapRatio: 0.40 },
    { id: '10x10', cols: 10, rows: 10, label: '100 pièces', name: 'Expert', tag: '👑 Expert', reward: 50, levels: ['CM2'], snapRatio: 0.44 }
  ],

  selectedCategory: 'all',
  state: null,
  rafId: null,
  thumbRafId: null,
  resizeHandler: null,
  keyDownHandler: null,

  getCatalog() {
    return window.Adilou.PuzzleArt ? window.Adilou.PuzzleArt.CATALOG : [];
  },

  getCategories() {
    return window.Adilou.PuzzleArt ? window.Adilou.PuzzleArt.CATEGORIES : [];
  },

  getArtwork(puzzleId) {
    return window.Adilou.PuzzleArt.getArtwork(puzzleId);
  },

  defaultDiffForLevel(levelId) {
    const found = this.DIFFICULTIES.find(d => d.levels.includes(levelId));
    return found ? found.id : '4x3';
  },

  getDiff(diffId) {
    return this.DIFFICULTIES.find(d => d.id === diffId) || this.DIFFICULTIES[0];
  },

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.thumbRafId) {
      cancelAnimationFrame(this.thumbRafId);
      this.thumbRafId = null;
    }
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
      this.resizeHandler = null;
    }
    if (this.keyDownHandler) {
      window.removeEventListener('keydown', this.keyDownHandler);
      this.keyDownHandler = null;
    }
    document.body.classList.remove('puzzle-fullscreen');
    if (this.state) {
      this.state.active = false;
      this.state = null;
    }
  },

  // --------------------------------------------------------------------------
  // JIGSAW PATH & EDGE GENERATION
  // --------------------------------------------------------------------------
  buildEdges(cols, rows, seed) {
    let s = seed;
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const hEdges = [];
    for (let r = 0; r < rows - 1; r++) {
      hEdges[r] = [];
      for (let c = 0; c < cols; c++) hEdges[r][c] = rnd() > 0.5 ? 1 : -1;
    }
    const vEdges = [];
    for (let r = 0; r < rows; r++) {
      vEdges[r] = [];
      for (let c = 0; c < cols - 1; c++) vEdges[r][c] = rnd() > 0.5 ? 1 : -1;
    }
    return { hEdges, vEdges };
  },

  drawEdgeSegment(ctx, x1, y1, x2, y2, tabSign) {
    if (!tabSign) {
      ctx.lineTo(x2, y2);
      return;
    }
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const nx = uy * tabSign;
    const ny = -ux * tabSign;
    const tabH = len * 0.22;
    const neck = len * 0.36;
    const bulb = len * 0.14;

    const p = (t, n) => [x1 + ux * t + nx * n, y1 + uy * t + ny * n];
    const [a1x, a1y] = p(neck, 0);
    const [c1x, c1y] = p(neck + len * 0.04, tabH * 0.45);
    const [c2x, c2y] = p(len * 0.5 - bulb * 1.15, tabH * 1.05);
    const [tx, ty] = p(len * 0.5, tabH * 1.08);
    const [c3x, c3y] = p(len * 0.5 + bulb * 1.15, tabH * 1.05);
    const [c4x, c4y] = p(len - neck - len * 0.04, tabH * 0.45);
    const [a2x, a2y] = p(len - neck, 0);

    ctx.lineTo(a1x, a1y);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, tx, ty);
    ctx.bezierCurveTo(c3x, c3y, c4x, c4y, a2x, a2y);
    ctx.lineTo(x2, y2);
  },

  tracePiecePath(ctx, x, y, pw, ph, tabs) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    this.drawEdgeSegment(ctx, x, y, x + pw, y, tabs.top);
    this.drawEdgeSegment(ctx, x + pw, y, x + pw, y + ph, tabs.right);
    this.drawEdgeSegment(ctx, x + pw, y + ph, x, y + ph, tabs.bottom);
    this.drawEdgeSegment(ctx, x, y + ph, x, y, tabs.left);
    ctx.closePath();
  },

  // --------------------------------------------------------------------------
  // GALLERY SCREEN (40 puzzles + category filters + per-puzzle difficulty modal)
  // --------------------------------------------------------------------------
  openGallery(category) {
    this.stop();
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!profile) return;
    if (category) this.selectedCategory = category;

    const catalog = this.getCatalog();
    const cats = this.getCategories();
    const doneMap = profile.puzzlesDone || {};
    const doneDistinct = new Set(Object.keys(doneMap).map(k => k.replace(/_[^_]+$/, ''))).size;
    const list = this.selectedCategory === 'all'
      ? catalog
      : catalog.filter(p => p.cat === this.selectedCategory);

    const container = document.getElementById('screen-minigames');
    if (!container) return;
    window.Adilou.Minigames.mode = 'puzzles';

    container.innerHTML = `
      <div class="minigames-world">
        <div class="minigames-header">
          <button type="button" class="btn btn-cream" id="pz-back-hub">⬅️ Fête Foraine</button>
          <div class="page-title-card">
            <span style="font-size:1.7rem;">🧩</span>
            <h1>L’Atelier des Puzzles</h1>
          </div>
          <div class="hud-stat stat-stars" style="font-size:1rem;">⭐ ${doneDistinct} / ${catalog.length}</div>
        </div>

        <div class="puzzle-cat-bar">
          ${cats.map(c => {
            const count = c.id === 'all' ? catalog.length : catalog.filter(p => p.cat === c.id).length;
            return `
              <button type="button" class="btn btn-sm ${c.id === this.selectedCategory ? 'btn-orange' : 'btn-cream'}" data-cat-id="${c.id}">
                ${c.emoji} ${c.label} (${count})
              </button>`;
          }).join('')}
        </div>

        <div class="puzzle-gallery-grid">
          ${list.map(p => {
            const anyDone = this.DIFFICULTIES.some(d => doneMap[`${p.id}_${d.id}`]);
            const badges = this.DIFFICULTIES.map(d => {
              const num = d.cols * d.rows;
              const isD = !!doneMap[`${p.id}_${d.id}`];
              return `<span class="pz-chip ${isD ? 'won' : ''}">${num}</span>`;
            }).join('');
            return `
              <button type="button" class="puzzle-card ${anyDone ? 'done' : ''}" data-puzzle-id="${p.id}">
                ${anyDone ? `<span class="puzzle-badge-done">⭐</span>` : ''}
                <canvas class="puzzle-thumb" width="240" height="180" data-thumb-id="${p.id}"></canvas>
                <div class="puzzle-card-title">${p.emoji} ${p.title}</div>
                <div class="puzzle-card-badges">${badges}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Batched thumbnail rendering so 40 canvases appear smoothly without blocking UI
    const thumbs = Array.from(container.querySelectorAll('[data-thumb-id]'));
    let idx = 0;
    const renderBatch = () => {
      const end = Math.min(idx + 5, thumbs.length);
      for (; idx < end; idx++) {
        const cv = thumbs[idx];
        const art = this.getArtwork(cv.dataset.thumbId);
        cv.getContext('2d').drawImage(art, 0, 0, cv.width, cv.height);
      }
      if (idx < thumbs.length) {
        this.thumbRafId = requestAnimationFrame(renderBatch);
      } else {
        this.thumbRafId = null;
      }
    };
    renderBatch();

    document.getElementById('pz-back-hub')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.renderHub();
    });

    container.querySelectorAll('[data-cat-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        this.openGallery(btn.dataset.catId);
      });
    });

    container.querySelectorAll('[data-puzzle-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playPop();
        this.openDifficultyPicker(btn.dataset.puzzleId);
      });
    });
  },

  openDifficultyPicker(puzzleId) {
    const puzzle = this.getCatalog().find(p => p.id === puzzleId);
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!puzzle || !profile) return;

    const recDiffId = this.defaultDiffForLevel(profile.level);
    const doneMap = profile.puzzlesDone || {};

    const buttonsHtml = this.DIFFICULTIES.map(d => {
      const isDone = !!doneMap[`${puzzle.id}_${d.id}`];
      const isRec = d.id === recDiffId;
      const cls = d.id === '4x3' ? 'btn-green' : d.id === '6x5' ? 'btn-orange' : d.id === '10x7' ? 'btn-red' : 'btn-purple';
      return `
        <button type="button" class="btn ${cls} pz-diff-choice" data-pick-diff="${d.id}">
          <span class="pz-diff-top">${d.tag} — ${d.label}</span>
          <span class="pz-diff-sub">+${d.reward} ☀️ ${isDone ? '• ⭐ Réussi' : (isRec ? '• Conseillé' : '')}</span>
        </button>`;
    }).join('');

    window.Adilou.App.openModal(`
      <h2 style="margin:0 0 8px;font-size:1.55rem;font-weight:900;">${puzzle.emoji} ${puzzle.title}</h2>
      <canvas id="pz-modal-preview" width="320" height="240" style="width:100%;max-width:300px;height:auto;border-radius:16px;border:4px solid #fff;box-shadow:0 8px 18px rgba(0,0,0,0.14);margin:4px auto 12px;display:block;"></canvas>
      <p style="margin:0 0 12px;font-weight:800;color:#475569;">Choisis ton niveau de difficulté :</p>
      <div class="puzzle-diff-modal-grid">${buttonsHtml}</div>
      <div style="margin-top:16px;">
        <button type="button" class="btn btn-cream" id="pz-modal-cancel">⬅️ Retour</button>
      </div>
    `);

    const prev = document.getElementById('pz-modal-preview');
    if (prev) prev.getContext('2d').drawImage(this.getArtwork(puzzle.id), 0, 0, prev.width, prev.height);

    document.getElementById('pz-modal-cancel')?.addEventListener('click', () => window.Adilou.App.closeModal());
    document.querySelectorAll('[data-pick-diff]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playPop();
        window.Adilou.App.closeModal();
        this.startPuzzle(puzzle.id, btn.dataset.pickDiff);
      });
    });
  },

  // --------------------------------------------------------------------------
  // HIGH-PERFORMANCE INTERLOCKING JIGSAW ENGINE (12 / 30 / 70 / 100 pieces)
  // --------------------------------------------------------------------------
  startPuzzle(puzzleId, diffId) {
    this.stop();
    const puzzle = this.getCatalog().find(p => p.id === puzzleId) || this.getCatalog()[0];
    const diff = this.getDiff(diffId);
    const profile = window.Adilou.Storage.getActiveProfile();
    const level = profile ? window.Adilou.Config.getLevel(profile.level) : { cycle: 'cycle2' };
    const art = this.getArtwork(puzzle.id);

    const container = document.getElementById('screen-minigames');
    if (!container) return;

    const total = diff.cols * diff.rows;
    const initGhost = (diff.id === '4x3' || level.cycle === 'maternelle') ? 1 : 0;
    document.body.classList.add('puzzle-fullscreen');

    container.innerHTML = `
      <div class="puzzle-play-world">
        <div class="puzzle-topbar">
          <div class="puzzle-topbar-left">
            <button type="button" class="btn btn-cream btn-sm" id="pz-to-gallery">⬅️ Puzzles</button>
            <div class="puzzle-title-badge">
              <span class="puzzle-title-text" title="${puzzle.title} (${diff.label})">${puzzle.emoji} ${puzzle.title} (${diff.label})</span>
              <span class="game-stat-pill">🧩 <span id="pz-progress">0</span>/${total}</span>
            </div>
          </div>
          <div class="puzzle-topbar-actions">
            <button type="button" class="btn btn-orange btn-sm" id="pz-peek-btn">🖼️ Image</button>
            <button type="button" class="btn btn-sm ${initGhost === 1 ? 'btn-yellow' : 'btn-cream'}" id="pz-toggle-ghost">${initGhost === 1 ? '👁️ Modèle ½' : '👁️ Modèle'}</button>
            <button type="button" class="btn btn-cream btn-sm" id="pz-toggle-borders">📐 Bords</button>
            <button type="button" class="btn btn-purple btn-sm" id="pz-hint-btn">💡 Indice</button>
            <button type="button" class="btn btn-cream btn-sm" id="pz-shuffle-btn">🔀 Mélanger</button>
          </div>
        </div>
        <div class="puzzle-canvas-wrap" id="puzzle-canvas-wrap">
          <canvas id="puzzle-canvas"></canvas>
        </div>
        <div class="puzzle-peek-overlay hidden" id="pz-peek-overlay" role="dialog" aria-label="Aperçu de l’image du puzzle">
          <canvas id="pz-peek-canvas" class="puzzle-peek-canvas" width="960" height="720"></canvas>
          <div class="puzzle-peek-bar">
            <span>${puzzle.emoji} ${puzzle.title} — Clique n’importe où pour revenir</span>
            <button type="button" class="btn btn-cream btn-sm" id="pz-peek-close">✕ Fermer</button>
          </div>
        </div>
      </div>
    `;

    const peekCanvas = document.getElementById('pz-peek-canvas');
    if (peekCanvas) peekCanvas.getContext('2d').drawImage(art, 0, 0, peekCanvas.width, peekCanvas.height);

    const wrap = document.getElementById('puzzle-canvas-wrap');
    const canvas = document.getElementById('puzzle-canvas');
    const ctx = canvas.getContext('2d');
    const placedCanvas = document.createElement('canvas');
    const placedCtx = placedCanvas.getContext('2d');

    const seed = puzzle.id.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7) % 100000 + diff.cols * 13 + diff.rows * 17;
    const { hEdges, vEdges } = this.buildEdges(diff.cols, diff.rows, seed);

    const pieces = [];
    for (let r = 0; r < diff.rows; r++) {
      for (let c = 0; c < diff.cols; c++) {
        const tabs = {
          top: r === 0 ? 0 : -hEdges[r - 1][c],
          right: c === diff.cols - 1 ? 0 : vEdges[r][c],
          bottom: r === diff.rows - 1 ? 0 : hEdges[r][c],
          left: c === 0 ? 0 : -vEdges[r][c - 1]
        };
        const isBorder = (r === 0 || r === diff.rows - 1 || c === 0 || c === diff.cols - 1);
        pieces.push({
          id: `${r}_${c}`,
          r, c,
          tabs,
          isBorder,
          placed: false,
          x: 0, y: 0,
          angle: 0,
          z: r * diff.cols + c,
          sprite: null,
          spritePad: 0
        });
      }
    }

    let topZ = pieces.length + 10;
    const state = {
      active: true,
      initialized: false,
      puzzle,
      diff,
      art,
      pieces,
      placedCount: 0,
      ghostLevel: initGhost, // 0 = off, 1 = discret (0.28), 2 = bien visible (0.56)
      bordersOnly: false,
      draggingId: null,
      hoveredId: null,
      activePointerId: null,
      dragOffX: 0,
      dragOffY: 0,
      hintPieceId: null,
      hintUntil: 0,
      sparkles: [],
      layout: null,
      won: false,
      placedDirty: true
    };
    this.state = state;

    const getVisibleUnplaced = () => state.pieces.filter(p => !p.placed && (!state.bordersOnly || p.isBorder));

    // Pre-render each piece onto an offscreen sprite canvas with generous padding so tabs & strokes never clip
    const buildPieceSprites = () => {
      const { pw, ph, boardW, boardH } = state.layout;
      const padPx = Math.ceil(Math.max(pw, ph) * 0.34);
      const sw = Math.ceil(pw + padPx * 2);
      const sh = Math.ceil(ph + padPx * 2);

      for (const p of state.pieces) {
        const sc = document.createElement('canvas');
        sc.width = sw;
        sc.height = sh;
        const sCtx = sc.getContext('2d');

        this.tracePiecePath(sCtx, padPx, padPx, pw, ph, p.tabs);
        sCtx.save();
        sCtx.clip();
        sCtx.drawImage(art, padPx - p.c * pw, padPx - p.r * ph, boardW, boardH);
        sCtx.restore();

        // Crisp border & subtle inner highlight so overlapping pieces in a real pile stand out
        sCtx.strokeStyle = 'rgba(255,255,255,0.92)';
        sCtx.lineWidth = diff.cols >= 10 ? 1.6 : 2.2;
        sCtx.stroke();

        sCtx.strokeStyle = 'rgba(15,23,42,0.18)';
        sCtx.lineWidth = 0.8;
        sCtx.stroke();

        p.sprite = sc;
        p.spritePad = padPx;
      }
    };

    // Organic jittered scatter across the entire tabletop pile zone (no rigid column or pagination!)
    const scatterPile = (onlyUnplaced = true, includeHidden = false) => {
      if (!state.layout) return;
      const { pileX, pileY, pileW, pileH, pw, ph } = state.layout;
      const pool = state.pieces.filter(p => (!onlyUnplaced || !p.placed) && (includeHidden || !state.bordersOnly || p.isBorder));
      if (pool.length === 0) return;

      // Shuffle order so z-stacking and cell placement are fresh
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }

      const marginX = Math.min(26, pw * 0.25);
      const marginY = Math.min(26, ph * 0.25);
      const bottomLabelGap = 24;
      const usableW = Math.max(20, pileW - pw - marginX * 2);
      const usableH = Math.max(20, pileH - ph - marginY * 2 - bottomLabelGap);
      const minX = pileX + marginX;
      const minY = pileY + marginY;

      const aspect = Math.max(0.4, usableW / Math.max(1, usableH));
      const gCols = Math.max(1, Math.ceil(Math.sqrt(pool.length * aspect)));
      const gRows = Math.max(1, Math.ceil(pool.length / gCols));
      const cellW = usableW / gCols;
      const cellH = usableH / gRows;

      pool.forEach((p, idx) => {
        const gc = idx % gCols;
        const gr = Math.floor(idx / gCols);
        const jx = (Math.random() - 0.5) * cellW * 0.95;
        const jy = (Math.random() - 0.5) * cellH * 0.95;
        const rx = minX + (gc + 0.5) * cellW - pw * 0.08 + jx;
        const ry = minY + (gr + 0.5) * cellH - ph * 0.08 + jy;

        p.x = Math.min(minX + usableW, Math.max(minX, rx));
        p.y = Math.min(minY + usableH, Math.max(minY, ry));
        p.angle = (Math.random() - 0.5) * 0.22; // natural ±6° tabletop tilt
        p.z = ++topZ;
      });
    };

    const computeLayout = () => {
      const prev = state.layout;
      const rect = wrap.getBoundingClientRect();
      const cw = Math.max(300, Math.floor(rect.width));
      const ch = Math.max(320, Math.floor(rect.height || 560));
      canvas.width = cw;
      canvas.height = ch;
      placedCanvas.width = cw;
      placedCanvas.height = ch;

      const pad = 10;
      const sideBySide = cw >= ch * 1.05;
      let boardW, boardH, boardX, boardY, pileX, pileY, pileW, pileH;

      if (sideBySide) {
        const boardShare = diff.cols >= 6 ? 0.72 : 0.68;
        const maxBW = Math.floor((cw - pad * 3) * boardShare);
        const maxBH = Math.floor((ch - pad * 2) * 0.97);
        if (maxBW / maxBH > 4 / 3) {
          boardH = maxBH;
          boardW = Math.floor(boardH * (4 / 3));
        } else {
          boardW = maxBW;
          boardH = Math.floor(boardW * (3 / 4));
        }
        boardX = pad;
        boardY = Math.floor((ch - boardH) / 2);
        pileX = boardX + boardW + pad;
        pileY = pad;
        pileW = Math.max(120, cw - pileX - pad);
        pileH = Math.max(120, ch - pad * 2);
      } else {
        const maxBW = Math.floor((cw - pad * 2) * 0.98);
        const maxBH = Math.floor((ch - pad * 3) * 0.62);
        if (maxBW / maxBH > 4 / 3) {
          boardH = maxBH;
          boardW = Math.floor(boardH * (4 / 3));
        } else {
          boardW = maxBW;
          boardH = Math.floor(boardW * (3 / 4));
        }
        boardX = Math.floor((cw - boardW) / 2);
        boardY = pad;
        pileX = pad;
        pileY = boardY + boardH + pad;
        pileW = Math.max(120, cw - pad * 2);
        pileH = Math.max(120, ch - pileY - pad);
      }

      const pw = boardW / diff.cols;
      const ph = boardH / diff.rows;
      state.layout = { cw, ch, boardX, boardY, boardW, boardH, pileX, pileY, pileW, pileH, pw, ph, sideBySide };

      buildPieceSprites();

      if (!state.initialized) {
        scatterPile(true, true);
        state.initialized = true;
      } else if (prev) {
        if (prev.sideBySide !== sideBySide) {
          for (const p of state.pieces) {
            if (p.placed) {
              p.x = boardX + p.c * pw;
              p.y = boardY + p.r * ph;
            }
          }
          scatterPile(true, true);
        } else {
          // Proportionally remap hand-sorted unplaced pieces into the new viewport
          const sx = cw / Math.max(1, prev.cw);
          const sy = ch / Math.max(1, prev.ch);
          for (const p of state.pieces) {
            if (p.placed) {
              p.x = boardX + p.c * pw;
              p.y = boardY + p.r * ph;
            } else {
              p.x = Math.min(cw - pw * 0.85, Math.max(-pw * 0.15, p.x * sx));
              p.y = Math.min(ch - ph * 0.85, Math.max(-ph * 0.15, p.y * sy));
            }
          }
        }
      }

      state.placedDirty = true;
    };

    const drawPlacedPiece = (targetCtx, p) => {
      const { pw, ph, boardW, boardH } = state.layout;
      targetCtx.save();
      this.tracePiecePath(targetCtx, p.x, p.y, pw, ph, p.tabs);
      targetCtx.save();
      targetCtx.clip();
      targetCtx.drawImage(art, p.x - p.c * pw, p.y - p.r * ph, boardW, boardH);
      targetCtx.restore();
      targetCtx.strokeStyle = 'rgba(255,255,255,0.28)';
      targetCtx.lineWidth = diff.cols >= 8 ? 0.8 : 1.3;
      targetCtx.stroke();
      targetCtx.restore();
    };

    const drawSpritePiece = (targetCtx, p, isDragged, isHovered, isHint) => {
      if (!p.sprite) return;
      const { pw, ph } = state.layout;
      const cx = p.x + pw / 2;
      const cy = p.y + ph / 2;
      const scale = isDragged ? 1.04 : 1.0;

      targetCtx.save();
      targetCtx.translate(cx, cy);
      if (p.angle) targetCtx.rotate(p.angle);
      if (scale !== 1.0) targetCtx.scale(scale, scale);

      if (isDragged) {
        targetCtx.shadowColor = 'rgba(15,23,42,0.42)';
        targetCtx.shadowBlur = 18;
        targetCtx.shadowOffsetY = 9;
      } else if (isHovered) {
        targetCtx.shadowColor = 'rgba(56,189,248,0.65)';
        targetCtx.shadowBlur = 12;
        targetCtx.shadowOffsetY = 4;
      } else {
        targetCtx.shadowColor = 'rgba(15,23,42,0.24)';
        targetCtx.shadowBlur = 6;
        targetCtx.shadowOffsetY = 3;
      }

      targetCtx.drawImage(p.sprite, -pw / 2 - p.spritePad, -ph / 2 - p.spritePad);

      if (isHint || isHovered) {
        targetCtx.shadowColor = 'transparent';
        this.tracePiecePath(targetCtx, -pw / 2, -ph / 2, pw, ph, p.tabs);
        targetCtx.strokeStyle = isHint ? '#fde047' : '#38bdf8';
        targetCtx.lineWidth = isHint ? 4.5 : 3;
        targetCtx.stroke();
      }
      targetCtx.restore();
    };

    const rebuildPlacedLayer = () => {
      const { cw, ch } = state.layout;
      placedCtx.clearRect(0, 0, cw, ch);
      for (const p of state.pieces) {
        if (p.placed) drawPlacedPiece(placedCtx, p);
      }
      state.placedDirty = false;
    };

    computeLayout();
    this.resizeHandler = () => computeLayout();
    window.addEventListener('resize', this.resizeHandler);

    const addSparkles = (x, y, count = 14) => {
      const colors = ['#fde047', '#f97316', '#22c55e', '#38bdf8', '#ec4899', '#fff'];
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.8 + Math.random() * 4.2;
        state.sparkles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 26, color: colors[i % colors.length] });
      }
    };

    const renderFrame = () => {
      if (!state.active) return;
      const now = performance.now();
      const { cw, ch, boardX, boardY, boardW, boardH, pileX, pileY, pileW, pileH, pw, ph } = state.layout;
      ctx.clearRect(0, 0, cw, ch);

      if (state.placedDirty) rebuildPlacedLayer();

      // Tabletop pile mat
      ctx.fillStyle = 'rgba(255,255,255,0.44)';
      ctx.beginPath(); ctx.roundRect(pileX, pileY, pileW, pileH, 18); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3; ctx.stroke();

      const visibleUnplaced = getVisibleUnplaced();
      if (visibleUnplaced.length > 0 && !state.won) {
        ctx.save();
        ctx.fillStyle = 'rgba(71,85,105,0.34)';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Tas de pièces — déplace et trie librement', pileX + pileW / 2, pileY + pileH - 12);
        ctx.restore();
      }

      // Framed puzzle board
      ctx.fillStyle = '#fffdf5';
      ctx.beginPath(); ctx.roundRect(boardX - 6, boardY - 6, boardW + 12, boardH + 12, 18); ctx.fill();
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(boardX, boardY, boardW, boardH);

      if (state.ghostLevel > 0 && !state.won) {
        ctx.save();
        ctx.globalAlpha = state.ghostLevel === 2 ? 0.56 : 0.28;
        ctx.drawImage(art, boardX, boardY, boardW, boardH);
        ctx.restore();
      }

      if (!state.won) {
        ctx.save();
        ctx.strokeStyle = 'rgba(71,85,105,0.18)';
        ctx.lineWidth = diff.cols >= 8 ? 0.8 : 1.2;
        for (const p of state.pieces) {
          this.tracePiecePath(ctx, boardX + p.c * pw, boardY + p.r * ph, pw, ph, p.tabs);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Cached placed pieces in 1 blit!
      ctx.drawImage(placedCanvas, 0, 0);

      // Empty borders-only helper notice
      if (state.bordersOnly && visibleUnplaced.length === 0 && !state.won) {
        ctx.fillStyle = '#15803d';
        ctx.font = 'bold 17px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Tous les bords sont posés ! 🎉', pileX + pileW / 2, pileY + pileH / 2 - 10);
        ctx.font = 'bold 13px sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText('Désactive « Bords » pour continuer.', pileX + pileW / 2, pileY + pileH / 2 + 16);
      }

      // Hint pulse on target board slot
      const hintActive = state.hintPieceId && now < state.hintUntil;
      if (hintActive) {
        const hp = state.pieces.find(p => p.id === state.hintPieceId);
        if (hp && !hp.placed) {
          const pulse = 0.55 + 0.45 * Math.sin(now / 120);
          ctx.save();
          ctx.fillStyle = `rgba(250,204,21,${0.28 + pulse * 0.28})`;
          ctx.strokeStyle = '#eab308';
          ctx.lineWidth = 4;
          this.tracePiecePath(ctx, boardX + hp.c * pw, boardY + hp.r * ph, pw, ph, hp.tabs);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      } else {
        state.hintPieceId = null;
      }

      // All unplaced visible pieces sorted bottom-to-top by z (real tabletop stacking!)
      const ordered = visibleUnplaced
        .filter(p => p.id !== state.draggingId)
        .sort((a, b) => a.z - b.z);
      for (const p of ordered) {
        drawSpritePiece(ctx, p, false, p.id === state.hoveredId, hintActive && p.id === state.hintPieceId);
      }

      // Dragged piece always on top
      if (state.draggingId) {
        const dp = state.pieces.find(p => p.id === state.draggingId);
        if (dp) drawSpritePiece(ctx, dp, true, false, hintActive && dp.id === state.hintPieceId);
      }

      if (state.won) {
        ctx.save();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.strokeRect(boardX, boardY, boardW, boardH);
        ctx.restore();
      }

      // Sparkles
      for (let i = state.sparkles.length - 1; i >= 0; i--) {
        const sp = state.sparkles[i];
        sp.x += sp.vx; sp.y += sp.vy; sp.life -= 1;
        if (sp.life <= 0) { state.sparkles.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = sp.life / 26; ctx.fillStyle = sp.color;
        ctx.beginPath(); ctx.arc(sp.x, sp.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }

      this.rafId = requestAnimationFrame(renderFrame);
    };

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (canvas.width / r.width),
        y: (e.clientY - r.top) * (canvas.height / r.height)
      };
    };

    // Exact top-to-bottom hit-testing with rotated silhouette + forgiving box fallback
    const hitPiece = (px, py) => {
      const { pw, ph } = state.layout;
      const list = getVisibleUnplaced().sort((a, b) => b.z - a.z);

      // Pass 1: exact rotated jigsaw silhouette
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (const p of list) {
        const cx = p.x + pw / 2;
        const cy = p.y + ph / 2;
        let lx = px, ly = py;
        if (p.angle) {
          const dx = px - cx;
          const dy = py - cy;
          const ca = Math.cos(-p.angle);
          const sa = Math.sin(-p.angle);
          lx = cx + dx * ca - dy * sa;
          ly = cy + dx * sa + dy * ca;
        }
        this.tracePiecePath(ctx, p.x, p.y, pw, ph, p.tabs);
        if (ctx.isPointInPath(lx, ly)) {
          ctx.restore();
          return p;
        }
      }
      ctx.restore();

      // Pass 2: forgiving expanded box (+8px) for easy tablet picking on 70/100-piece puzzles
      const pad = 8;
      for (const p of list) {
        const cx = p.x + pw / 2;
        const cy = p.y + ph / 2;
        let lx = px, ly = py;
        if (p.angle) {
          const dx = px - cx;
          const dy = py - cy;
          const ca = Math.cos(-p.angle);
          const sa = Math.sin(-p.angle);
          lx = cx + dx * ca - dy * sa;
          ly = cy + dx * sa + dy * ca;
        }
        if (lx >= p.x - pad && lx <= p.x + pw + pad && ly >= p.y - pad && ly <= p.y + ph + pad) {
          return p;
        }
      }
      return null;
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (state.won || state.activePointerId !== null) return;
      const pos = getPos(e);
      const p = hitPiece(pos.x, pos.y);
      if (!p) return;

      window.Adilou.Audio.playFlip();
      state.activePointerId = e.pointerId;
      state.draggingId = p.id;
      state.hoveredId = null;
      p.z = ++topZ;
      p.angle = 0; // straighten piece smoothly when picked up
      state.dragOffX = pos.x - p.x;
      state.dragOffY = pos.y - p.y;
      canvas.style.cursor = 'grabbing';
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }, { passive: false });

    canvas.addEventListener('pointermove', (e) => {
      const pos = getPos(e);
      if (!state.draggingId) {
        if (e.pointerType === 'mouse' && !state.won) {
          const over = hitPiece(pos.x, pos.y);
          state.hoveredId = over ? over.id : null;
          canvas.style.cursor = over ? 'grab' : 'default';
        }
        return;
      }
      if (e.pointerId !== state.activePointerId) return;
      e.preventDefault();
      const p = state.pieces.find(it => it.id === state.draggingId);
      if (!p) return;
      const { cw, ch, pw, ph } = state.layout;
      p.x = Math.min(cw - pw * 0.65, Math.max(-pw * 0.35, pos.x - state.dragOffX));
      p.y = Math.min(ch - ph * 0.65, Math.max(-ph * 0.35, pos.y - state.dragOffY));
    }, { passive: false });

    canvas.addEventListener('pointerleave', () => {
      if (!state.draggingId) {
        state.hoveredId = null;
        canvas.style.cursor = 'default';
      }
    });

    const finishDrag = (e) => {
      if (!state.draggingId) return;
      if (e && state.activePointerId !== null && e.pointerId !== state.activePointerId) return;
      const p = state.pieces.find(it => it.id === state.draggingId);
      state.draggingId = null;
      state.activePointerId = null;
      canvas.style.cursor = 'default';
      if (!p) return;

      const { boardX, boardY, pw, ph } = state.layout;
      const targetX = boardX + p.c * pw;
      const targetY = boardY + p.r * ph;
      const snapDist = Math.max(20, Math.min(pw, ph) * diff.snapRatio);

      if (Math.hypot(p.x - targetX, p.y - targetY) <= snapDist) {
        p.x = targetX;
        p.y = targetY;
        p.angle = 0;
        p.placed = true;
        state.placedDirty = true;
        if (state.hintPieceId === p.id) state.hintPieceId = null;
        state.placedCount += 1;
        window.Adilou.Audio.playPop();
        addSparkles(p.x + pw / 2, p.y + ph / 2, 16);
        const progEl = document.getElementById('pz-progress');
        if (progEl) progEl.textContent = state.placedCount;

        if (state.placedCount === state.pieces.length) {
          state.won = true;
          this.onPuzzleWon(puzzle, diff);
        }
      }
      // Otherwise leave piece right where the user dropped it!
    };

    canvas.addEventListener('pointerup', finishDrag);
    canvas.addEventListener('pointercancel', finishDrag);

    // Toolbar buttons & full-screen artwork preview
    const peekOverlay = document.getElementById('pz-peek-overlay');
    const closePeek = () => peekOverlay?.classList.add('hidden');
    document.getElementById('pz-peek-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      peekOverlay?.classList.remove('hidden');
    });
    peekOverlay?.addEventListener('click', () => closePeek());
    document.getElementById('pz-peek-close')?.addEventListener('click', (e) => {
      e.stopPropagation();
      closePeek();
    });
    this.keyDownHandler = (e) => {
      if (e.code === 'Escape' && peekOverlay && !peekOverlay.classList.contains('hidden')) {
        e.preventDefault();
        closePeek();
      }
    };
    window.addEventListener('keydown', this.keyDownHandler);

    document.getElementById('pz-to-gallery')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.openGallery(this.selectedCategory);
    });

    const syncGhostBtn = (btn) => {
      if (!btn) return;
      if (state.ghostLevel === 0) {
        btn.className = 'btn btn-cream btn-sm';
        btn.textContent = '👁️ Modèle';
      } else if (state.ghostLevel === 1) {
        btn.className = 'btn btn-yellow btn-sm';
        btn.textContent = '👁️ Modèle ½';
      } else {
        btn.className = 'btn btn-orange btn-sm';
        btn.textContent = '👁️ Modèle +';
      }
    };

    document.getElementById('pz-toggle-ghost')?.addEventListener('click', (e) => {
      window.Adilou.Audio.playClick();
      state.ghostLevel = (state.ghostLevel + 1) % 3;
      syncGhostBtn(e.currentTarget);
    });

    document.getElementById('pz-toggle-borders')?.addEventListener('click', (e) => {
      window.Adilou.Audio.playClick();
      state.bordersOnly = !state.bordersOnly;
      e.currentTarget.className = `btn btn-sm ${state.bordersOnly ? 'btn-green' : 'btn-cream'}`;
    });

    document.getElementById('pz-hint-btn')?.addEventListener('click', () => {
      let vis = getVisibleUnplaced();
      if (vis.length === 0) {
        if (state.bordersOnly) {
          state.bordersOnly = false;
          const bBtn = document.getElementById('pz-toggle-borders');
          if (bBtn) bBtn.className = 'btn btn-cream btn-sm';
          vis = getVisibleUnplaced();
        }
      }
      if (vis.length === 0) return;
      const next = vis[Math.floor(Math.random() * vis.length)];
      window.Adilou.Audio.playSuccess();
      state.hintPieceId = next.id;
      state.hintUntil = performance.now() + 3500;
      next.z = ++topZ;
    });

    document.getElementById('pz-shuffle-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playFlip();
      scatterPile(true);
    });

    renderFrame();
  },

  onPuzzleWon(puzzle, diff) {
    const newStickers = window.Adilou.Storage.recordPuzzleComplete(puzzle.id, diff.id, diff.reward);
    window.Adilou.App.updateHUD(true);
    window.Adilou.Audio.playFanfare();
    window.Adilou.App.launchConfetti();

    const catalog = this.getCatalog();
    const curIdx = catalog.findIndex(p => p.id === puzzle.id);
    const nextPuzzle = catalog[(curIdx + 1) % catalog.length];
    const dIdx = this.DIFFICULTIES.findIndex(d => d.id === diff.id);
    const harderDiff = dIdx < this.DIFFICULTIES.length - 1 ? this.DIFFICULTIES[dIdx + 1] : null;

    let stickerHtml = '';
    if (newStickers.length > 0) {
      const st = window.Adilou.Config.STICKERS.find(s => s.id === newStickers[0]);
      if (st) {
        stickerHtml = `
          <div class="new-sticker-banner">
            <span style="font-size:2.1rem;">${st.emoji}</span>
            <div style="text-align:left;">
              <div style="font-size:0.78rem;color:#b45309;text-transform:uppercase;">Nouvel autocollant !</div>
              <div style="font-size:1.05rem;">${st.name}</div>
            </div>
          </div>`;
      }
    }

    setTimeout(() => {
      window.Adilou.App.openModal(`
        <div style="font-size:3.2rem;">🧩🎉</div>
        <h2 style="margin:6px 0;font-size:1.95rem;font-weight:900;color:#15803d;">Bravo ! Puzzle réussi !</h2>
        <p style="margin:0;font-size:1.12rem;font-weight:700;color:#475569;">
          Tu as assemblé <strong>${puzzle.emoji} ${puzzle.title}</strong> (${diff.name} • ${diff.label}) !
        </p>
        <div class="rewards-row">
          <span class="reward-chip r-coins">+${diff.reward} soleils ☀️</span>
        </div>
        ${stickerHtml}
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px;">
          ${harderDiff ? `<button type="button" class="btn btn-purple" id="pz-win-harder">⬆️ Essayer ${harderDiff.label}</button>` : ''}
          <button type="button" class="btn btn-green btn-lg" id="pz-win-next">➡️ ${nextPuzzle.emoji} Puzzle suivant</button>
          <button type="button" class="btn btn-orange" id="pz-win-gallery">🧩 Choisir un puzzle</button>
          <button type="button" class="btn btn-cream" id="pz-win-hub">🎪 Fête Foraine</button>
        </div>
      `);

      document.getElementById('pz-win-harder')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        this.startPuzzle(puzzle.id, harderDiff.id);
      });
      document.getElementById('pz-win-next')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        this.startPuzzle(nextPuzzle.id, diff.id);
      });
      document.getElementById('pz-win-gallery')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        this.openGallery(this.selectedCategory);
      });
      document.getElementById('pz-win-hub')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        window.Adilou.Minigames.renderHub();
      });
    }, 350);
  }
};
