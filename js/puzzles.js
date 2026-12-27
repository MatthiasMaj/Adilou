window.Adilou = window.Adilou || {};

window.Adilou.Puzzles = {
  // Minimum strictly 12 pieces, scaling up to 100 pieces!
  DIFFICULTIES: [
    { id: '4x3', cols: 4, rows: 3, label: '12 pièces', name: 'Facile', tag: '🟢 Facile', reward: 10, levels: ['PS', 'MS', 'GS', 'CP'], snapRatio: 0.36 },
    { id: '6x5', cols: 6, rows: 5, label: '30 pièces', name: 'Moyen', tag: '🟠 Moyen', reward: 20, levels: ['CE1', 'CE2'], snapRatio: 0.36 },
    { id: '10x7', cols: 10, rows: 7, label: '70 pièces', name: 'Difficile', tag: '🔴 Difficile', reward: 35, levels: ['CM1'], snapRatio: 0.40 },
    { id: '10x10', cols: 10, rows: 10, label: '100 pièces', name: 'Expert', tag: '👑 Expert', reward: 50, levels: ['CM2'], snapRatio: 0.44 }
  ],

  PAGE_SIZE: 12,
  selectedCategory: 'all',
  state: null,
  rafId: null,
  thumbRafId: null,
  resizeHandler: null,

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
    if (this.state) {
      this.state.active = false;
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
    container.innerHTML = `
      <div class="minigames-world">
        <div class="game-stage-card puzzle-stage-card">
          <div class="game-stage-bar">
            <button type="button" class="btn btn-cream btn-sm" id="pz-to-gallery">⬅️ Puzzles</button>
            <strong style="font-size:1.1rem;">${puzzle.emoji} ${puzzle.title} — ${diff.name} (${diff.label})</strong>
            <div class="game-stat-pill">🧩 <span id="pz-progress">0</span> / ${total}</div>
          </div>

          <div class="puzzle-toolbar">
            <button type="button" class="btn btn-sm ${diff.id === '4x3' || level.cycle === 'maternelle' ? 'btn-yellow' : 'btn-cream'}" id="pz-toggle-ghost">👁️ Modèle</button>
            <button type="button" class="btn btn-cream btn-sm" id="pz-toggle-borders">🖼️ Bords</button>
            <button type="button" class="btn btn-purple btn-sm" id="pz-hint-btn">💡 Indice</button>
            <button type="button" class="btn btn-cream btn-sm" id="pz-shuffle-btn">🔀 Mélanger</button>
            <div class="puzzle-tray-pager" id="pz-pager">
              <button type="button" class="btn btn-cream btn-sm" id="pz-prev-page" aria-label="Page précédente">◀</button>
              <span id="pz-page-label" style="font-weight:800;font-size:0.9rem;min-width:74px;text-align:center;">1 / 1</span>
              <button type="button" class="btn btn-cream btn-sm" id="pz-next-page" aria-label="Page suivante">▶</button>
            </div>
          </div>

          <canvas id="puzzle-canvas"></canvas>
        </div>
      </div>
    `;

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
          freePos: false,
          x: 0, y: 0,
          z: r * diff.cols + c
        });
      }
    }
    // Initial shuffle
    for (let i = pieces.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }

    const state = {
      active: true,
      puzzle,
      diff,
      art,
      pieces,
      placedCount: 0,
      showGhost: diff.id === '4x3' || level.cycle === 'maternelle',
      bordersOnly: false,
      page: 0,
      draggingId: null,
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

    const getTrayPool = () => state.pieces.filter(p => !p.placed && !p.freePos && (!state.bordersOnly || p.isBorder));
    const getTotalPages = () => Math.max(1, Math.ceil(getTrayPool().length / this.PAGE_SIZE));
    const getVisibleTrayPieces = () => {
      const pool = getTrayPool();
      const totalPages = Math.max(1, Math.ceil(pool.length / this.PAGE_SIZE));
      if (state.page >= totalPages) state.page = totalPages - 1;
      if (state.page < 0) state.page = 0;
      const start = state.page * this.PAGE_SIZE;
      return pool.slice(start, start + this.PAGE_SIZE);
    };

    const syncPagerUI = () => {
      const totalPages = getTotalPages();
      const lbl = document.getElementById('pz-page-label');
      const prev = document.getElementById('pz-prev-page');
      const next = document.getElementById('pz-next-page');
      const pager = document.getElementById('pz-pager');
      if (lbl) lbl.textContent = `Page ${state.page + 1}/${totalPages}`;
      if (prev) prev.disabled = state.page <= 0;
      if (next) next.disabled = state.page >= totalPages - 1;
      if (pager) pager.style.display = totalPages > 1 ? 'inline-flex' : 'none';
    };

    const layoutTraySlots = () => {
      if (!state.layout) return;
      const { trayX, trayY, trayW, trayH, pw, ph, sideBySide } = state.layout;
      const trayPad = 14;
      const innerTW = Math.max(80, trayW - trayPad * 2);
      const innerTH = Math.max(80, trayH - trayPad * 2);
      const unitW = pw * 1.56;
      const unitH = ph * 1.56;

      // Grid size tailored to at most PAGE_SIZE (12) pieces per page -> crisp, big, readable pieces!
      const tCols = sideBySide ? 3 : 4;
      const tRows = Math.ceil(this.PAGE_SIZE / tCols);
      const sx = innerTW / (tCols * unitW);
      const sy = innerTH / (tRows * unitH);
      const trayScale = Math.min(1.35, Math.max(0.45, Math.min(sx, sy)));
      const cellW = innerTW / tCols;
      const cellH = innerTH / tRows;

      state.layout.trayPad = trayPad;
      state.layout.trayScale = trayScale;
      state.layout.tCols = tCols;
      state.layout.cellW = cellW;
      state.layout.cellH = cellH;

      const visible = getVisibleTrayPieces();
      visible.forEach((p, idx) => {
        if (state.draggingId === p.id) return;
        const gr = Math.floor(idx / tCols);
        const gc = idx % tCols;
        const spw = pw * trayScale;
        const sph = ph * trayScale;
        p.x = trayX + trayPad + (gc + 0.5) * cellW - spw / 2;
        p.y = trayY + trayPad + (gr + 0.5) * cellH - sph / 2;
      });
      syncPagerUI();
    };

    const computeLayout = () => {
      const rect = canvas.getBoundingClientRect();
      const cw = Math.max(300, Math.floor(rect.width));
      const ch = Math.max(390, Math.floor(rect.height || 520));
      canvas.width = cw;
      canvas.height = ch;
      placedCanvas.width = cw;
      placedCanvas.height = ch;

      const pad = 16;
      const sideBySide = cw >= 620;
      let boardW, boardH, boardX, boardY, trayX, trayY, trayW, trayH;

      if (sideBySide) {
        const availW = cw - pad * 3;
        const maxBW = Math.floor(availW * 0.62);
        const maxBH = ch - pad * 2;
        if (maxBW / maxBH > 4 / 3) {
          boardH = maxBH;
          boardW = Math.floor(boardH * (4 / 3));
        } else {
          boardW = maxBW;
          boardH = Math.floor(boardW * (3 / 4));
        }
        boardX = pad;
        boardY = Math.floor((ch - boardH) / 2);
        trayX = boardX + boardW + pad;
        trayY = pad;
        trayW = cw - trayX - pad;
        trayH = ch - pad * 2;
      } else {
        const maxBW = cw - pad * 2;
        const maxBH = Math.floor((ch - pad * 3) * 0.54);
        if (maxBW / maxBH > 4 / 3) {
          boardH = maxBH;
          boardW = Math.floor(boardH * (4 / 3));
        } else {
          boardW = maxBW;
          boardH = Math.floor(boardW * (3 / 4));
        }
        boardX = Math.floor((cw - boardW) / 2);
        boardY = pad;
        trayX = pad;
        trayY = boardY + boardH + pad;
        trayW = cw - pad * 2;
        trayH = ch - trayY - pad;
      }

      const pw = boardW / diff.cols;
      const ph = boardH / diff.rows;
      state.layout = { cw, ch, boardX, boardY, boardW, boardH, trayX, trayY, trayW, trayH, pw, ph, sideBySide };

      for (const p of state.pieces) {
        if (p.placed) {
          p.x = boardX + p.c * pw;
          p.y = boardY + p.r * ph;
        }
      }
      state.placedDirty = true;
      layoutTraySlots();
    };

    const drawPieceOn = (targetCtx, p, scale, isDragged, isHint) => {
      const { pw, ph, boardW, boardH } = state.layout;
      const dpW = pw * scale;
      const dpH = ph * scale;

      targetCtx.save();
      if (isDragged) {
        targetCtx.shadowColor = 'rgba(15,23,42,0.42)';
        targetCtx.shadowBlur = 18;
        targetCtx.shadowOffsetY = 8;
      } else if (!p.placed) {
        targetCtx.shadowColor = 'rgba(15,23,42,0.22)';
        targetCtx.shadowBlur = 6;
        targetCtx.shadowOffsetY = 3;
      }
      this.tracePiecePath(targetCtx, p.x, p.y, dpW, dpH, p.tabs);
      targetCtx.save();
      targetCtx.clip();

      const dx = p.x - p.c * dpW;
      const dy = p.y - p.r * dpH;
      targetCtx.drawImage(art, dx, dy, boardW * scale, boardH * scale);
      targetCtx.restore();

      targetCtx.shadowColor = 'transparent';
      if (isHint) {
        targetCtx.strokeStyle = '#fde047';
        targetCtx.lineWidth = 5;
      } else if (p.placed) {
        targetCtx.strokeStyle = 'rgba(255,255,255,0.32)';
        targetCtx.lineWidth = diff.cols >= 8 ? 0.9 : 1.4;
      } else {
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = 2.2;
      }
      targetCtx.stroke();
      targetCtx.restore();
    };

    const rebuildPlacedLayer = () => {
      const { cw, ch } = state.layout;
      placedCtx.clearRect(0, 0, cw, ch);
      for (const p of state.pieces) {
        if (p.placed) drawPieceOn(placedCtx, p, 1, false, false);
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
      const { cw, ch, boardX, boardY, boardW, boardH, trayX, trayY, trayW, trayH, pw, ph, trayScale } = state.layout;
      ctx.clearRect(0, 0, cw, ch);

      if (state.placedDirty) rebuildPlacedLayer();

      // Framed puzzle board
      ctx.fillStyle = '#fffdf5';
      ctx.beginPath(); ctx.roundRect(boardX - 6, boardY - 6, boardW + 12, boardH + 12, 18); ctx.fill();
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(boardX, boardY, boardW, boardH);

      if (state.showGhost && !state.won) {
        ctx.save();
        ctx.globalAlpha = 0.28;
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

      // Draw cached placed pieces in 1 blit!
      ctx.drawImage(placedCanvas, 0, 0);

      // Tray panel
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath(); ctx.roundRect(trayX, trayY, trayW, trayH, 18); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 3; ctx.stroke();

      // Empty borders-only helper notice
      const trayVisible = getVisibleTrayPieces();
      if (state.bordersOnly && trayVisible.length === 0 && !state.won) {
        ctx.fillStyle = '#15803d';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Tous les bords sont posés ! 🎉', trayX + trayW / 2, trayY + trayH / 2 - 10);
        ctx.font = 'bold 13px sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText('Désactive « Bords » pour la suite.', trayX + trayW / 2, trayY + trayH / 2 + 16);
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

      // Visible tray pieces (max 12!)
      for (const p of trayVisible) {
        if (p.id === state.draggingId) continue;
        drawPieceOn(ctx, p, trayScale, false, hintActive && p.id === state.hintPieceId);
      }

      // Free pieces sitting outside the tray (if user dropped one temporarily on the board)
      const freePieces = state.pieces.filter(p => !p.placed && p.freePos && p.id !== state.draggingId).sort((a, b) => a.z - b.z);
      for (const p of freePieces) {
        drawPieceOn(ctx, p, 1, false, hintActive && p.id === state.hintPieceId);
      }

      // Dragged piece always on top at full 1.0 scale
      if (state.draggingId) {
        const dp = state.pieces.find(p => p.id === state.draggingId);
        if (dp) drawPieceOn(ctx, dp, 1, true, hintActive && dp.id === state.hintPieceId);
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

    let topZ = 200;
    const hitPiece = (px, py) => {
      const { pw, ph, trayScale } = state.layout;
      const freePieces = state.pieces.filter(p => !p.placed && p.freePos).sort((a, b) => b.z - a.z);
      for (const p of freePieces) {
        if (px >= p.x - pw * 0.22 && px <= p.x + pw * 1.22 && py >= p.y - ph * 0.22 && py <= p.y + ph * 1.22) {
          return { p, scale: 1 };
        }
      }
      const vis = getVisibleTrayPieces();
      for (let i = vis.length - 1; i >= 0; i--) {
        const p = vis[i];
        const dpW = pw * trayScale;
        const dpH = ph * trayScale;
        if (px >= p.x - dpW * 0.22 && px <= p.x + dpW * 1.22 && py >= p.y - dpH * 0.22 && py <= p.y + dpH * 1.22) {
          return { p, scale: trayScale };
        }
      }
      return null;
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (state.won || state.activePointerId !== null) return;
      const pos = getPos(e);
      const hit = hitPiece(pos.x, pos.y);
      if (!hit) return;
      const { p, scale } = hit;
      const { pw, ph } = state.layout;
      const cx = p.x + (pw * scale) / 2;
      const cy = p.y + (ph * scale) / 2;
      window.Adilou.Audio.playFlip();
      state.activePointerId = e.pointerId;
      state.draggingId = p.id;
      p.freePos = true;
      p.z = ++topZ;
      p.x = cx - pw / 2;
      p.y = cy - ph / 2;
      state.dragOffX = pw / 2;
      state.dragOffY = ph / 2;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }, { passive: false });

    canvas.addEventListener('pointermove', (e) => {
      if (!state.draggingId || e.pointerId !== state.activePointerId) return;
      e.preventDefault();
      const pos = getPos(e);
      const p = state.pieces.find(it => it.id === state.draggingId);
      if (!p) return;
      const { cw, ch, pw, ph } = state.layout;
      p.x = Math.min(cw - pw * 0.65, Math.max(-pw * 0.35, pos.x - state.dragOffX));
      p.y = Math.min(ch - ph * 0.65, Math.max(-ph * 0.35, pos.y - state.dragOffY));
    }, { passive: false });

    const finishDrag = (e) => {
      if (!state.draggingId) return;
      if (e && state.activePointerId !== null && e.pointerId !== state.activePointerId) return;
      const p = state.pieces.find(it => it.id === state.draggingId);
      state.draggingId = null;
      state.activePointerId = null;
      if (!p) return;

      const { boardX, boardY, pw, ph, trayX, trayY, trayW, trayH } = state.layout;
      const targetX = boardX + p.c * pw;
      const targetY = boardY + p.r * ph;
      const snapDist = Math.max(20, Math.min(pw, ph) * diff.snapRatio);

      if (Math.hypot(p.x - targetX, p.y - targetY) <= snapDist) {
        p.x = targetX;
        p.y = targetY;
        p.placed = true;
        p.freePos = false;
        state.placedDirty = true;
        if (state.hintPieceId === p.id) state.hintPieceId = null;
        state.placedCount += 1;
        window.Adilou.Audio.playPop();
        addSparkles(p.x + pw / 2, p.y + ph / 2, 16);
        const progEl = document.getElementById('pz-progress');
        if (progEl) progEl.textContent = state.placedCount;
        layoutTraySlots();

        if (state.placedCount === state.pieces.length) {
          state.won = true;
          this.onPuzzleWon(puzzle, diff);
        }
      } else {
        const insideTray = p.x + pw / 2 >= trayX && p.x + pw / 2 <= trayX + trayW && p.y + ph / 2 >= trayY && p.y + ph / 2 <= trayY + trayH;
        if (insideTray) {
          p.freePos = false;
          layoutTraySlots();
        }
      }
    };

    canvas.addEventListener('pointerup', finishDrag);
    canvas.addEventListener('pointercancel', finishDrag);

    // Toolbar buttons
    document.getElementById('pz-to-gallery')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.openGallery(this.selectedCategory);
    });

    document.getElementById('pz-toggle-ghost')?.addEventListener('click', (e) => {
      window.Adilou.Audio.playClick();
      state.showGhost = !state.showGhost;
      e.currentTarget.className = `btn btn-sm ${state.showGhost ? 'btn-yellow' : 'btn-cream'}`;
    });

    document.getElementById('pz-toggle-borders')?.addEventListener('click', (e) => {
      window.Adilou.Audio.playClick();
      state.bordersOnly = !state.bordersOnly;
      state.page = 0;
      e.currentTarget.className = `btn btn-sm ${state.bordersOnly ? 'btn-green' : 'btn-cream'}`;
      layoutTraySlots();
    });

    document.getElementById('pz-hint-btn')?.addEventListener('click', () => {
      const next = state.pieces.find(p => !p.placed);
      if (!next) return;
      if (state.bordersOnly && !next.isBorder) {
        state.bordersOnly = false;
        const bBtn = document.getElementById('pz-toggle-borders');
        if (bBtn) bBtn.className = 'btn btn-cream btn-sm';
      }
      if (!next.freePos) {
        const pool = getTrayPool();
        const idx = pool.findIndex(p => p.id === next.id);
        if (idx !== -1) state.page = Math.floor(idx / this.PAGE_SIZE);
        layoutTraySlots();
      }
      window.Adilou.Audio.playSuccess();
      state.hintPieceId = next.id;
      state.hintUntil = performance.now() + 3000;
      next.z = ++topZ;
    });

    document.getElementById('pz-shuffle-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playFlip();
      state.pieces.forEach(p => { if (!p.placed) p.freePos = false; });
      for (let i = state.pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.pieces[i], state.pieces[j]] = [state.pieces[j], state.pieces[i]];
      }
      state.page = 0;
      layoutTraySlots();
    });

    document.getElementById('pz-prev-page')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      if (state.page > 0) { state.page -= 1; layoutTraySlots(); }
    });

    document.getElementById('pz-next-page')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      if (state.page < getTotalPages() - 1) { state.page += 1; layoutTraySlots(); }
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
