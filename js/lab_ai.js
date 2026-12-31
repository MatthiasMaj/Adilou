window.Adilou = window.Adilou || {};

window.Adilou.LabAI = {
  tab: 'knn', // 'knn' | 'mlp' | 'qlearn'
  container: null,
  timer: null,

  // ---------------- TAB A: k-NN DRAWING & BIAS ----------------
  KNN_CLASSES: [
    { id: 'cercle', label: '⭕ Cercle', color: '#3b82f6' },
    { id: 'triangle', label: '🔺 Triangle', color: '#f97316' },
    { id: 'etoile', label: '⭐ Étoile', color: '#eab308' }
  ],
  knn: {
    samples: [], // { label, vec: number[144] }
    lastPred: null,
    correctTests: 0,
    drawing: false,
    hasInk: false,
    biasLoaded: false,
    msg: 'Dessine un cercle, un triangle ou une étoile, puis ajoute-le à la mémoire de l’IA !'
  },

  // ---------------- TAB B: REAL MLP (2 -> 4 -> 1) ----------------
  mlp: {
    dataset: 'linear', // 'linear' | 'circle' | 'xor'
    lr: 0.35,
    epoch: 0,
    lossHistory: [],
    points: [],
    w1: null, b1: null, w2: null, b2: null,
    running: false,
    accuracy: 0
  },

  // ---------------- TAB C: REAL Q-LEARNING (6x6) ----------------
  ql: {
    size: 6,
    start: { x: 0, y: 5 },
    goal: { x: 5, y: 0 },
    traps: ['2,3', '3,3', '4,1'],
    walls: ['1,2', '1,3', '4,4'],
    editTool: 'trap', // 'trap' | 'wall' | 'erase'
    rGoal: 60,
    rTrap: -50,
    rStep: -1,
    eps: 0.25,
    episodes: 0,
    q: {},
    agentPos: { x: 0, y: 5 },
    lastPath: [],
    lastResult: '',
    successRate: 0
  },

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.mlp.running = false;
  },

  mount(container) {
    this.stop();
    this.container = container;
    if (!this.mlp.w1) this.initMlp(this.mlp.dataset);
    this.render();
  },

  // Synthetic 12x12 vector templates so users can test fast & see bias demo
  makeTemplateVec(type, variant = 0) {
    const N = 12;
    const v = new Array(N * N).fill(0);
    const jitter = (variant - 1) * 0.6;
    const set = (x, y) => {
      const ix = Math.round(x), iy = Math.round(y);
      if (ix >= 0 && ix < N && iy >= 0 && iy < N) v[iy * N + ix] = 1;
    };
    const drawLine = (x0, y0, x1, y1) => {
      for (let t = 0; t <= 24; t++) {
        const u = t / 24;
        set(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u);
      }
    };
    if (type === 'cercle') {
      for (let a = 0; a < 36; a++) {
        const ang = (a / 36) * Math.PI * 2;
        set(5.5 + Math.cos(ang) * (4.1 + jitter * 0.4), 5.5 + Math.sin(ang) * (4.1 - jitter * 0.2));
      }
    } else if (type === 'triangle') {
      drawLine(5.5 + jitter * 0.5, 1.2, 1.2, 9.8);
      drawLine(1.2, 9.8, 9.8, 9.8);
      drawLine(9.8, 9.8, 5.5 + jitter * 0.5, 1.2);
    } else {
      // star
      const pts = [];
      for (let k = 0; k < 10; k++) {
        const ang = -Math.PI / 2 + k * Math.PI / 5 + jitter * 0.08;
        const rad = k % 2 === 0 ? 4.8 : 2.1;
        pts.push([5.5 + Math.cos(ang) * rad, 5.5 + Math.sin(ang) * rad]);
      }
      for (let k = 0; k < 10; k++) {
        drawLine(pts[k][0], pts[k][1], pts[(k + 1) % 10][0], pts[(k + 1) % 10][1]);
      }
    }
    return this.normalizeVec(v);
  },

  normalizeVec(v) {
    let norm = 0;
    for (let i = 0; i < v.length; i++) norm += v[i] * v[i];
    norm = Math.sqrt(norm) || 1;
    return v.map(x => x / norm);
  },

  cosineSim(a, b) {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += a[i] * b[i];
    return s;
  },

  predictKnn(vec) {
    const samples = this.knn.samples;
    if (samples.length === 0) return null;
    const scored = samples.map(s => ({ label: s.label, sim: this.cosineSim(vec, s.vec) }))
      .sort((a, b) => b.sim - a.sim);
    const k = Math.min(3, scored.length);
    const votes = {};
    this.KNN_CLASSES.forEach(c => { votes[c.id] = 0; });
    for (let i = 0; i < k; i++) {
      votes[scored[i].label] = (votes[scored[i].label] || 0) + Math.max(0.01, scored[i].sim);
    }
    const total = Object.values(votes).reduce((a, b) => a + b, 0) || 1;
    const probs = this.KNN_CLASSES.map(c => ({
      id: c.id, label: c.label, color: c.color, pct: Math.round((votes[c.id] / total) * 100)
    })).sort((a, b) => b.pct - a.pct);
    return { best: probs[0], probs, neighbors: scored.slice(0, k) };
  },

  extractCanvasVec(canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const img = ctx.getImageData(0, 0, W, H).data;
    let minX = W, minY = H, maxX = 0, maxY = 0, found = false;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const a = img[(y * W + x) * 4 + 3];
        if (a > 20) {
          found = true;
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (!found) return null;
    const N = 12;
    const vec = new Array(N * N).fill(0);
    const bw = Math.max(10, maxX - minX + 1);
    const bh = Math.max(10, maxY - minY + 1);
    const pad = Math.max(bw, bh) * 1.15;
    const ox = minX - (pad - bw) / 2;
    const oy = minY - (pad - bh) / 2;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const a = img[(y * W + x) * 4 + 3];
        if (a > 20) {
          const gx = Math.min(N - 1, Math.max(0, Math.floor(((x - ox) / pad) * N)));
          const gy = Math.min(N - 1, Math.max(0, Math.floor(((y - oy) / pad) * N)));
          vec[gy * N + gx] += 1;
        }
      }
    }
    return this.normalizeVec(vec);
  },

  // ---------------- MLP CORE ----------------
  genMlpPoints(kind) {
    const pts = [];
    let seed = 42;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed / 4294967296) * 2 - 1; };
    for (let i = 0; i < 64; i++) {
      const x = rand() * 0.92;
      const y = rand() * 0.92;
      let t = 0;
      if (kind === 'linear') t = (x + y * 0.7 > 0) ? 1 : 0;
      else if (kind === 'circle') t = (x * x + y * y < 0.36) ? 1 : 0;
      else t = (x * y > 0) ? 1 : 0;
      pts.push({ x, y, t });
    }
    return pts;
  },

  initMlp(kind = 'linear') {
    this.mlp.dataset = kind;
    this.mlp.points = this.genMlpPoints(kind);
    this.mlp.epoch = 0;
    this.mlp.lossHistory = [];
    const r = () => (Math.random() - 0.5) * 2.2;
    this.mlp.w1 = Array.from({ length: 4 }, () => [r(), r()]);
    this.mlp.b1 = Array.from({ length: 4 }, () => r() * 0.4);
    this.mlp.w2 = Array.from({ length: 4 }, () => r());
    this.mlp.b2 = r() * 0.2;
    this.evalMlpStats();
  },

  mlpForward(x, y) {
    const h = [];
    for (let j = 0; j < 4; j++) {
      const z = this.mlp.w1[j][0] * x + this.mlp.w1[j][1] * y + this.mlp.b1[j];
      h.push(Math.tanh(z));
    }
    let z2 = this.mlp.b2;
    for (let j = 0; j < 4; j++) z2 += this.mlp.w2[j] * h[j];
    const out = 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z2))));
    return { h, out };
  },

  trainMlpSteps(steps = 10) {
    const lr = this.mlp.lr;
    for (let s = 0; s < steps; s++) {
      let totalLoss = 0;
      for (const p of this.mlp.points) {
        const { h, out } = this.mlpForward(p.x, p.y);
        const err = out - p.t;
        totalLoss += err * err;
        const dOut = err * out * (1 - out);
        for (let j = 0; j < 4; j++) {
          const oldW2 = this.mlp.w2[j];
          this.mlp.w2[j] -= lr * dOut * h[j];
          const dH = dOut * oldW2 * (1 - h[j] * h[j]);
          this.mlp.w1[j][0] -= lr * dH * p.x;
          this.mlp.w1[j][1] -= lr * dH * p.y;
          this.mlp.b1[j] -= lr * dH;
        }
        this.mlp.b2 -= lr * dOut;
      }
      this.mlp.epoch += 1;
      if (this.mlp.epoch % 5 === 0 || s === steps - 1) {
        this.mlp.lossHistory.push(totalLoss / this.mlp.points.length);
        if (this.mlp.lossHistory.length > 60) this.mlp.lossHistory.shift();
      }
    }
    this.evalMlpStats();
    // Auto-complete missions
    if (this.mlp.dataset === 'linear' && this.mlp.accuracy >= 92) {
      this.award('ai_2', '🧠 Réseau linéaire maîtrisé !');
    }
    if ((this.mlp.dataset === 'circle' || this.mlp.dataset === 'xor') && this.mlp.accuracy >= 88) {
      this.award('ai_3', '🧠 Problème non-linéaire résolu par la couche cachée !');
    }
  },

  evalMlpStats() {
    let ok = 0;
    for (const p of this.mlp.points) {
      const pred = this.mlpForward(p.x, p.y).out >= 0.5 ? 1 : 0;
      if (pred === p.t) ok += 1;
    }
    this.mlp.accuracy = Math.round((ok / this.mlp.points.length) * 100);
  },

  // ---------------- Q-LEARNING CORE ----------------
  qKey(x, y) { return `${x},${y}`; },
  getQ(x, y) {
    const k = this.qKey(x, y);
    if (!this.ql.q[k]) this.ql.q[k] = [0, 0, 0, 0]; // U, R, D, L
    return this.ql.q[k];
  },
  resetQ() {
    this.ql.q = {};
    this.ql.episodes = 0;
    this.ql.agentPos = { ...this.ql.start };
    this.ql.lastPath = [];
    this.ql.successRate = 0;
    this.ql.lastResult = 'Mémoire Q remise à zéro.';
  },
  stepEnv(x, y, a) {
    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const nx = x + dirs[a][0], ny = y + dirs[a][1];
    if (nx < 0 || nx >= this.ql.size || ny < 0 || ny >= this.ql.size || this.ql.walls.includes(this.qKey(nx, ny))) {
      return { x, y, r: this.ql.rStep - 2, done: false, kind: 'wall' };
    }
    if (nx === this.ql.goal.x && ny === this.ql.goal.y) {
      return { x: nx, y: ny, r: this.ql.rGoal, done: true, kind: 'goal' };
    }
    if (this.ql.traps.includes(this.qKey(nx, ny))) {
      return { x: nx, y: ny, r: this.ql.rTrap, done: true, kind: 'trap' };
    }
    return { x: nx, y: ny, r: this.ql.rStep, done: false, kind: 'move' };
  },
  runQEpisodes(count = 50) {
    const alpha = 0.25, gamma = 0.92;
    let wins = 0;
    let lastPath = [];
    let lastKind = '';
    for (let e = 0; e < count; e++) {
      let { x, y } = this.ql.start;
      lastPath = [{ x, y }];
      for (let t = 0; t < 40; t++) {
        const q = this.getQ(x, y);
        let a = 0;
        if (Math.random() < this.ql.eps) {
          a = Math.floor(Math.random() * 4);
        } else {
          const maxQ = Math.max(...q);
          const ties = q.map((v, i) => v === maxQ ? i : -1).filter(i => i >= 0);
          a = ties[Math.floor(Math.random() * ties.length)];
        }
        const next = this.stepEnv(x, y, a);
        const nq = this.getQ(next.x, next.y);
        q[a] += alpha * (next.r + gamma * Math.max(...nq) - q[a]);
        x = next.x; y = next.y;
        lastPath.push({ x, y });
        lastKind = next.kind;
        if (next.done) {
          if (next.kind === 'goal') wins += 1;
          break;
        }
      }
      this.ql.episodes += 1;
    }
    this.ql.lastPath = lastPath;
    this.ql.successRate = Math.round((wins / count) * 100);
    this.ql.lastResult = `${count} épisodes exécutés — réussite : ${this.ql.successRate}% (dernier : ${lastKind === 'goal' ? '💎 gagné en ' + (lastPath.length - 1) + ' pas' : lastKind === 'trap' ? '🔥 piège' : 'hors délai'}).`;
  },
  testQPolicy() {
    let { x, y } = this.ql.start;
    const path = [{ x, y }];
    let kind = 'timeout';
    for (let t = 0; t < 24; t++) {
      const q = this.getQ(x, y);
      const maxQ = Math.max(...q);
      const a = q.indexOf(maxQ);
      const next = this.stepEnv(x, y, a);
      x = next.x; y = next.y;
      path.push({ x, y });
      if (next.done) { kind = next.kind; break; }
    }
    this.ql.lastPath = path;
    this.ql.agentPos = { x, y };
    const steps = path.length - 1;
    if (kind === 'goal' && steps <= 14) {
      this.ql.lastResult = `🏆 Politique apprise : 💎 atteint en ${steps} pas sans piège !`;
      this.award('ai_4', `🤖 Robot RL expert (${steps} pas) !`);
    } else {
      this.ql.lastResult = `Test politique : ${kind === 'trap' ? '🔥 tombé dans un piège' : 'pas encore optimal (' + steps + ' pas)'}. Entraîne encore !`;
    }
  },

  award(missionId, msg) {
    const res = window.Adilou.Storage.completeLabMission(missionId, 'ai', 20, 1);
    if (res.isFirstTime) {
      window.Adilou.Audio?.playFanfare();
      window.Adilou.App?.launchConfetti();
      window.Adilou.App?.updateHUD(true);
      window.Adilou.App?.toast(`${msg} +${res.stars} ⭐ +${res.coins} ☀️`);
    }
  },

  render() {
    this.stop();
    const c = this.container;
    if (!c) return;
    let body = '';
    if (this.tab === 'knn') body = this.renderKnnHtml();
    else if (this.tab === 'mlp') body = this.renderMlpHtml();
    else body = this.renderQlHtml();

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div>
            <h3>🧠 L’Atelier IA &amp; Données</h3>
            <p class="lab-station-desc">Comprends l’intelligence artificielle en la construisant : données &amp; biais (k-NN), réseau de neurones réel et apprentissage par renforcement !</p>
          </div>
          <div class="lab-subtabs">
            <button type="button" class="lab-subtab ${this.tab === 'knn' ? 'active' : ''}" data-atab="knn">🎨 Dresse ton IA</button>
            <button type="button" class="lab-subtab ${this.tab === 'mlp' ? 'active' : ''}" data-atab="mlp">🕸️ Réseau de Neurones</button>
            <button type="button" class="lab-subtab ${this.tab === 'qlearn' ? 'active' : ''}" data-atab="qlearn">🐭 Renforcement (RL)</button>
          </div>
        </div>
        ${body}
      </div>
    `;
    c.querySelectorAll('[data-atab]').forEach(b => b.addEventListener('click', () => {
      this.tab = b.dataset.atab;
      this.render();
    }));

    if (this.tab === 'knn') this.bindKnn();
    else if (this.tab === 'mlp') this.bindMlp();
    else this.bindQl();
  },

  renderKnnHtml() {
    const counts = {};
    this.KNN_CLASSES.forEach(cl => { counts[cl.id] = 0; });
    this.knn.samples.forEach(s => { counts[s.label] = (counts[s.label] || 0) + 1; });
    const done = (window.Adilou.Storage.getLab().completed || []).includes('ai_1');

    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-panel-label">Dessine une forme ici (souris ou doigt) :</div>
          <canvas id="ai-draw-canvas" width="220" height="220" class="ai-draw-canvas"></canvas>
          <div class="lab-controls-row" style="margin-top:8px;">
            <button type="button" class="btn btn-cream" id="ai-clear-draw">🧹 Effacer</button>
            <button type="button" class="btn btn-blue" id="ai-predict-btn">🔮 Demander à l’IA</button>
          </div>
          <div class="lab-panel-label" style="margin-top:10px;">Apprends à l’IA ce que tu viens de dessiner :</div>
          <div class="lab-controls-row">
            ${this.KNN_CLASSES.map(cl => `<button type="button" class="btn btn-cream" data-add-sample="${cl.id}">${cl.label} (${counts[cl.id]})</button>`).join('')}
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">📊 Prédiction &amp; Confiance (k-NN) ${done ? '✅ Mission validée' : ''}</div>
            ${this.knn.lastPred ? this.knn.lastPred.probs.map(p => `
              <div class="ai-prob-row">
                <span>${p.label}</span>
                <div class="ai-prob-bar"><div style="width:${p.pct}%;background:${p.color};"></div></div>
                <strong>${p.pct}%</strong>
              </div>`).join('') : '<div class="lab-muted">Clique « 🔮 Demander à l’IA » après avoir ajouté des exemples !</div>'}
            <div class="lab-status-bar" style="margin-top:8px;">${this.knn.msg}</div>
          </div>
          <div class="lab-code-panel">
            <div class="lab-panel-label">⚠️ Laboratoire des Biais de Données</div>
            <p class="lab-muted">Teste ce qui arrive quand une IA ne voit jamais d’étoiles pendant son entraînement :</p>
            <div class="lab-controls-row">
              <button type="button" class="btn btn-orange" id="ai-load-biased">⚠️ Charger dataset biaisé</button>
              <button type="button" class="btn btn-green" id="ai-load-balanced">✅ Charger dataset équilibré</button>
              <button type="button" class="btn btn-cream" id="ai-reset-knn">🗑️ Oublier tout</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  bindKnn() {
    const c = this.container;
    const canvas = c.querySelector('#ai-draw-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width * canvas.width, y: (e.clientY - r.top) / r.height * canvas.height };
    };
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      this.knn.drawing = true;
      this.knn.hasInk = true;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!this.knn.drawing) return;
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const endDraw = () => { this.knn.drawing = false; };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);

    c.querySelector('#ai-clear-draw')?.addEventListener('click', () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      this.knn.hasInk = false;
    });

    c.querySelectorAll('[data-add-sample]').forEach(btn => btn.addEventListener('click', () => {
      const vec = this.extractCanvasVec(canvas);
      if (!vec) { window.Adilou.App?.toast('Dessine d’abord une forme !'); return; }
      this.knn.samples.push({ label: btn.dataset.addSample, vec });
      this.knn.msg = `✅ Exemple ajouté ! L’IA connaît maintenant ${this.knn.samples.length} dessins.`;
      window.Adilou.Audio?.playPop();
      this.render();
    }));

    c.querySelector('#ai-predict-btn')?.addEventListener('click', () => {
      const vec = this.extractCanvasVec(canvas);
      if (!vec) { window.Adilou.App?.toast('Dessine d’abord une forme !'); return; }
      const pred = this.predictKnn(vec);
      if (!pred) { window.Adilou.App?.toast('Ajoute des exemples d’entraînement avant !'); return; }
      this.knn.lastPred = pred;
      this.knn.correctTests += 1;
      this.knn.msg = `L’IA reconnaît : ${pred.best.label} (${pred.best.pct}% de confiance).`;
      const counts = { cercle: 0, triangle: 0, etoile: 0 };
      this.knn.samples.forEach(s => { counts[s.label] = (counts[s.label] || 0) + 1; });
      if (counts.cercle >= 2 && counts.triangle >= 2 && counts.etoile >= 2 && this.knn.correctTests >= 2) {
        this.award('ai_1', '🎨 IA entraînée sans biais !');
      }
      this.render();
    });

    c.querySelector('#ai-load-biased')?.addEventListener('click', () => {
      this.knn.samples = [
        { label: 'cercle', vec: this.makeTemplateVec('cercle', 0) },
        { label: 'cercle', vec: this.makeTemplateVec('cercle', 1) },
        { label: 'cercle', vec: this.makeTemplateVec('cercle', 2) },
        { label: 'triangle', vec: this.makeTemplateVec('triangle', 0) },
        { label: 'triangle', vec: this.makeTemplateVec('triangle', 1) },
        { label: 'triangle', vec: this.makeTemplateVec('triangle', 2) }
      ];
      this.knn.msg = '⚠️ Dataset BIAISÉ chargé : 0 étoile ! Dessine une ⭐ et observe l’erreur.';
      this.render();
    });

    c.querySelector('#ai-load-balanced')?.addEventListener('click', () => {
      this.knn.samples = [];
      ['cercle', 'triangle', 'etoile'].forEach(t => {
        for (let v = 0; v < 3; v++) this.knn.samples.push({ label: t, vec: this.makeTemplateVec(t, v) });
      });
      this.knn.msg = '✅ Dataset équilibré chargé (3 exemples par forme). Teste ton dessin !';
      this.render();
    });

    c.querySelector('#ai-reset-knn')?.addEventListener('click', () => {
      this.knn.samples = [];
      this.knn.lastPred = null;
      this.knn.msg = 'Mémoire effacée.';
      this.render();
    });
  },

  renderMlpHtml() {
    const m = this.mlp;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const lastLoss = m.lossHistory.length ? m.lossHistory[m.lossHistory.length - 1].toFixed(3) : '—';
    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="mlp-dataset" class="lab-select">
              <option value="linear" ${m.dataset === 'linear' ? 'selected' : ''}>${completed.includes('ai_2') ? '✅ ' : ''}Séparation Linéaire (ai_2)</option>
              <option value="circle" ${m.dataset === 'circle' ? 'selected' : ''}>${completed.includes('ai_3') ? '✅ ' : ''}Cercle non-linéaire (ai_3)</option>
              <option value="xor" ${m.dataset === 'xor' ? 'selected' : ''}>XOR en damier (ai_3)</option>
            </select>
            <button type="button" class="btn btn-green" id="mlp-run-btn">${m.running ? '⏸️ Stop' : '▶️ Entraîner'}</button>
            <button type="button" class="btn btn-blue" id="mlp-step-btn">⏭️ +20 étapes</button>
            <button type="button" class="btn btn-cream" id="mlp-reset-btn">🔄 Réinit</button>
          </div>
          <canvas id="mlp-canvas" width="280" height="280" class="lab-canvas" style="max-width:300px;margin:8px auto;"></canvas>
          <div class="lab-stats-bar">
            <span>Époque : <strong>${m.epoch}</strong></span>
            <span>Précision : <strong>${m.accuracy}%</strong></span>
            <span>Erreur (Loss) : <strong>${lastLoss}</strong></span>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">🕸️ Poids du réseau (2 entrées → 4 neurones → 1 sortie)</div>
            <div id="mlp-svg-wrap">${this.renderMlpSvg()}</div>
            <label class="lab-panel-label" for="mlp-lr">Taux d’apprentissage (lr) : <strong id="mlp-lr-val">${m.lr.toFixed(2)}</strong></label>
            <input type="range" id="mlp-lr" min="0.05" max="0.9" step="0.05" value="${m.lr}" style="width:100%;">
          </div>
          <div class="lab-tip-box">
            Bleu = poids positif, Rouge = poids négatif. Plus le fil est épais, plus la connexion influence la décision !
          </div>
        </div>
      </div>
    `;
  },

  renderMlpSvg() {
    const m = this.mlp;
    const inP = [{ x: 35, y: 75, l: 'X' }, { x: 35, y: 145, l: 'Y' }];
    const hP = [0, 1, 2, 3].map(j => ({ x: 150, y: 32 + j * 52, l: `H${j + 1}` }));
    const outP = { x: 265, y: 110, l: 'Out' };
    const line = (a, b, w) => {
      const col = w >= 0 ? '#38bdf8' : '#f87171';
      const sw = Math.min(7, Math.max(1, Math.abs(w) * 1.8));
      return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${col}" stroke-width="${sw}" opacity="0.85"/>`;
    };
    let lines = '';
    for (let j = 0; j < 4; j++) {
      lines += line(inP[0], hP[j], m.w1[j][0]);
      lines += line(inP[1], hP[j], m.w1[j][1]);
      lines += line(hP[j], outP, m.w2[j]);
    }
    const nodes = [...inP, ...hP, outP].map(n =>
      `<circle cx="${n.x}" cy="${n.y}" r="14" fill="#1e293b" stroke="#e2e8f0" stroke-width="2"/><text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold">${n.l}</text>`
    ).join('');
    return `<svg viewBox="0 0 300 220" style="width:100%;max-height:200px;background:#0f172a;border-radius:12px;">${lines}${nodes}</svg>`;
  },

  drawMlpCanvas() {
    const canvas = this.container?.querySelector('#mlp-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const step = 8;
    for (let py = 0; py < H; py += step) {
      for (let px = 0; px < W; px += step) {
        const x = (px / W) * 2 - 1;
        const y = -((py / H) * 2 - 1);
        const o = this.mlpForward(x, y).out;
        const r = Math.round(249 * (1 - o) + 56 * o);
        const g = Math.round(115 * (1 - o) + 189 * o);
        const b = Math.round(22 * (1 - o) + 248 * o);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(px, py, step, step);
      }
    }
    this.mlp.points.forEach(p => {
      const cx = ((p.x + 1) / 2) * W;
      const cy = ((-p.y + 1) / 2) * H;
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = p.t ? '#0284c7' : '#c2410c';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  },

  bindMlp() {
    const c = this.container;
    this.drawMlpCanvas();
    c.querySelector('#mlp-dataset')?.addEventListener('change', (e) => {
      this.stop();
      this.initMlp(e.target.value);
      this.render();
    });
    c.querySelector('#mlp-lr')?.addEventListener('input', (e) => {
      this.mlp.lr = Number(e.target.value);
      const lbl = c.querySelector('#mlp-lr-val');
      if (lbl) lbl.textContent = this.mlp.lr.toFixed(2);
    });
    c.querySelector('#mlp-step-btn')?.addEventListener('click', () => {
      this.trainMlpSteps(20);
      this.render();
    });
    c.querySelector('#mlp-reset-btn')?.addEventListener('click', () => {
      this.stop();
      this.initMlp(this.mlp.dataset);
      this.render();
    });
    c.querySelector('#mlp-run-btn')?.addEventListener('click', () => {
      if (this.mlp.running) {
        this.stop();
        this.render();
        return;
      }
      this.mlp.running = true;
      c.querySelector('#mlp-run-btn').textContent = '⏸️ Stop';
      this.timer = setInterval(() => {
        this.trainMlpSteps(8);
        this.drawMlpCanvas();
        const svgWrap = c.querySelector('#mlp-svg-wrap');
        if (svgWrap) svgWrap.innerHTML = this.renderMlpSvg();
        const stats = c.querySelector('.lab-stats-bar');
        if (stats) {
          const last = this.mlp.lossHistory.length ? this.mlp.lossHistory[this.mlp.lossHistory.length - 1].toFixed(3) : '—';
          stats.innerHTML = `<span>Époque : <strong>${this.mlp.epoch}</strong></span><span>Précision : <strong>${this.mlp.accuracy}%</strong></span><span>Erreur (Loss) : <strong>${last}</strong></span>`;
        }
      }, 160);
    });
  },

  renderQlHtml() {
    const q = this.ql;
    const arrows = ['↑', '→', '↓', '←'];
    const done = (window.Adilou.Storage.getLab().completed || []).includes('ai_4');
    let cells = '';
    for (let y = 0; y < q.size; y++) {
      for (let x = 0; x < q.size; x++) {
        const k = this.qKey(x, y);
        const isStart = x === q.start.x && y === q.start.y;
        const isGoal = x === q.goal.x && y === q.goal.y;
        const isTrap = q.traps.includes(k);
        const isWall = q.walls.includes(k);
        const inPath = q.lastPath.some(p => p.x === x && p.y === y);
        const vals = q.q[k] || [0, 0, 0, 0];
        const maxV = Math.max(...vals);
        const bestA = vals.indexOf(maxV);
        const bg = isWall ? '#475569' : isGoal ? '#dcfce7' : isTrap ? '#fee2e2' : maxV > 0 ? `rgba(34,197,94,${Math.min(0.6, maxV / (q.rGoal + 1))})` : maxV < -1 ? 'rgba(239,68,68,0.22)' : '#1e293b';
        const icon = isGoal ? '💎' : isTrap ? '🔥' : isWall ? '🧱' : isStart ? '🤖' : (vals.some(v => v !== 0) ? arrows[bestA] : '·');
        cells += `<button type="button" class="ql-cell ${inPath ? 'in-path' : ''}" data-ql="${k}" style="background:${bg};">${icon}</button>`;
      }
    }

    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <button type="button" class="lab-tool-btn ${q.editTool === 'trap' ? 'active' : ''}" data-ql-tool="trap">🔥 Piège</button>
            <button type="button" class="lab-tool-btn ${q.editTool === 'wall' ? 'active' : ''}" data-ql-tool="wall">🧱 Mur</button>
            <button type="button" class="lab-tool-btn ${q.editTool === 'erase' ? 'active' : ''}" data-ql-tool="erase">🧹 Effacer</button>
          </div>
          <div class="ql-grid">${cells}</div>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-blue" id="ql-train-1">▶️ +10 épisodes</button>
            <button type="button" class="btn btn-orange" id="ql-train-50">⚡ +100 épisodes</button>
            <button type="button" class="btn btn-green" id="ql-test-btn">🏆 Tester politique</button>
            <button type="button" class="btn btn-cream" id="ql-reset-btn">🔄 Réinit Q</button>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">🎛️ Récompenses &amp; Exploration ${done ? '✅' : ''}</div>
            <label class="lab-muted">Récompense 💎 : <strong>+${q.rGoal}</strong></label>
            <input type="range" id="ql-rgoal" min="10" max="120" step="10" value="${q.rGoal}" style="width:100%;">
            <label class="lab-muted">Pénalité 🔥 : <strong>${q.rTrap}</strong></label>
            <input type="range" id="ql-rtrap" min="-100" max="-5" step="5" value="${q.rTrap}" style="width:100%;">
            <label class="lab-muted">Exploration ε : <strong>${Math.round(q.eps * 100)}%</strong></label>
            <input type="range" id="ql-eps" min="5" max="60" step="5" value="${Math.round(q.eps * 100)}" style="width:100%;">
          </div>
          <div class="lab-stats-bar">
            <span>Épisodes : <strong>${q.episodes}</strong></span>
            <span>Succès : <strong>${q.successRate}%</strong></span>
          </div>
          <div class="lab-status-bar">${q.lastResult || 'Clique « ⚡ +100 épisodes » puis « 🏆 Tester politique » !'}</div>
        </div>
      </div>
    `;
  },

  bindQl() {
    const c = this.container;
    const q = this.ql;
    c.querySelectorAll('[data-ql-tool]').forEach(b => b.addEventListener('click', () => {
      q.editTool = b.dataset.qlTool;
      this.render();
    }));
    c.querySelectorAll('[data-ql]').forEach(cell => cell.addEventListener('click', () => {
      const k = cell.dataset.ql;
      if (k === this.qKey(q.start.x, q.start.y) || k === this.qKey(q.goal.x, q.goal.y)) return;
      q.traps = q.traps.filter(t => t !== k);
      q.walls = q.walls.filter(w => w !== k);
      if (q.editTool === 'trap') q.traps.push(k);
      else if (q.editTool === 'wall') q.walls.push(k);
      this.resetQ();
      this.render();
    }));
    c.querySelector('#ql-rgoal')?.addEventListener('input', (e) => { q.rGoal = Number(e.target.value); });
    c.querySelector('#ql-rtrap')?.addEventListener('input', (e) => { q.rTrap = Number(e.target.value); });
    c.querySelector('#ql-eps')?.addEventListener('input', (e) => { q.eps = Number(e.target.value) / 100; });
    c.querySelector('#ql-train-1')?.addEventListener('click', () => { this.runQEpisodes(10); this.render(); });
    c.querySelector('#ql-train-50')?.addEventListener('click', () => { this.runQEpisodes(100); this.render(); });
    c.querySelector('#ql-test-btn')?.addEventListener('click', () => { this.testQPolicy(); this.render(); });
    c.querySelector('#ql-reset-btn')?.addEventListener('click', () => { this.resetQ(); this.render(); });
  }
};
