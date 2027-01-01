window.Adilou = window.Adilou || {};

window.Adilou.LabAI = {
  tab: 'knn', // 'knn' | 'mlp' | 'qlearn'
  container: null,
  timer: null,
  runTimer: null,

  KNN_CLASSES: [
    { id: 'cercle', label: '⭕ Cercle', color: '#3b82f6' },
    { id: 'triangle', label: '🔺 Triangle', color: '#f97316' },
    { id: 'etoile', label: '⭐ Étoile', color: '#eab308' }
  ],
  knn: {
    tier: null, missionNum: 1, customSeed: null, mission: null,
    samples: [], lastPred: null, testsRun: 0, drawing: false, mood: 'idle', // idle | happy | wow | think
    msg: 'Dessine un cercle, un triangle ou une étoile, puis entraîne ton robot IA !'
  },

  mlp: {
    tier: null, missionNum: 1, customSeed: null, mission: null,
    lr: 0.35, epoch: 0, lossHistory: [], points: [],
    w1: null, b1: null, w2: null, b2: null, running: false, accuracy: 0
  },

  ql: {
    tier: null, missionNum: 1, customSeed: null, mission: null,
    size: 6, start: { x: 0, y: 5 }, goal: { x: 5, y: 0 },
    traps: [], walls: [], editTool: 'trap',
    rGoal: 60, rTrap: -50, rStep: -1, eps: 0.25,
    episodes: 0, q: {}, agentPos: { x: 0, y: 5 }, lastPath: [], lastResult: '', successRate: 0, totalWins: 0, totalTraps: 0, animating: false
  },

  getTier() { return window.Adilou.Lab?.getTier() || 'gs_cp'; },

  stop() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.runTimer) { clearInterval(this.runTimer); this.runTimer = null; }
    this.mlp.running = false;
    this.ql.animating = false;
  },

  // ---------------- PROCEDURAL GENERATORS ----------------
  generateKnnMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `ai_knn_r_${customSeed}` : `ai_knn_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `ai_knn_${tier}_rand_${customSeed % 99999}` : `ai_knn_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `k-NN ${num}/10`;
    const missing = rng.pick(['cercle', 'triangle', 'etoile']);
    const minPerClass = tier === 'gs_cp' ? 1 : tier === 'ce1_ce2' ? 2 : 3;
    const knnThemes = [
      { title: 'Robot trieur de formes', ctx: 'Apprends à ton robot d’usine à distinguer 3 pièces sans oublier aucune catégorie !' },
      { title: 'Tri du recyclage intelligent', ctx: 'Entraîne l’IA à reconnaître 3 catégories de déchets recyclables de façon équilibrée !' },
      { title: 'Station météo automatique', ctx: 'Aide le capteur IA à classer 3 types de signaux météo sans biais !' },
      { title: 'Trieur agricole de fruits', ctx: 'Entraîne la caméra à classer 3 variétés en donnant autant d’exemples de chaque !' },
      { title: 'Scanner médical d’aide', ctx: 'Équilibre les exemples pour éviter les faux diagnostics d’une classe oubliée !' },
      { title: 'Analyse de trafic routier', ctx: 'Apprends au modèle à reconnaître 3 formes de panneaux sans négliger « ' + missing + ' » !' },
      { title: 'Contrôle qualité batterie', ctx: 'Chaque catégorie doit être représentée dans le jeu de données pour une prédiction fiable !' },
      { title: 'Détecteur de signes marins', ctx: 'Entraîne l’IA de navigation à classer 3 balises avec un jeu équilibré !' },
      { title: 'Télescope astronomique IA', ctx: 'Apprends à l’algorithme k-NN à trier 3 signatures d’objets célestes !' },
      { title: 'Modèle anti-biais complet', ctx: 'Vérifie que l’IA vote avec ses 3 voisins les plus proches sur un dataset équilibré !' }
    ];
    const theme = knnThemes[(num - 1) % knnThemes.length];
    return {
      id, tier, num, missing, minPerClass,
      title: `${numLbl} · ${theme.title}`,
      desc: `Entraîne l’IA avec au moins ${minPerClass} exemple(s) de chaque forme (cercle, triangle, étoile) puis teste-la ! Astuce : essaie le dataset biaisé sans « ${missing} ».`,
      story: theme.ctx,
      steps: [`Dessine ou charge ≥ ${minPerClass} exemple(s) par forme`, 'Dessine une forme mystère', 'Clique 🔮 Demander à l’IA !'],
      hints: [
        `Si une forme manque (ex: « ${missing} »), l’IA est biaisée et fait des erreurs en toute confiance !`,
        `Clique ✅ Dataset équilibré pour charger 3 exemples par forme, dessine une forme puis clique 🔮 Demander à l’IA.`
      ]
    };
  },

  generateMlpMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `ai_mlp_r_${customSeed}` : `ai_mlp_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `ai_mlp_${tier}_rand_${customSeed % 99999}` : `ai_mlp_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `Neurones ${num}/10`;

    let kind = 'linear';
    let targetAcc = 90;
    if (tier === 'gs_cp' || tier === 'ce1_ce2') { kind = rng.pick(['horiz', 'vert']); targetAcc = 90; }
    else if (tier === 'cm1_cm2') { kind = rng.pick(['diag', 'linear']); targetAcc = 90; }
    else if (tier === '6e_5e') { kind = rng.pick(['circle', 'band']); targetAcc = 86; }
    else { kind = rng.pick(['xor', 'circle', 'ring']); targetAcc = 85; }

    const angle = rng.float(-1.2, 1.2);
    const ox = rng.float(-0.22, 0.22), oy = rng.float(-0.22, 0.22);
    const pts = [];
    for (let i = 0; i < 64; i++) {
      const x = rng.float(-0.92, 0.92);
      const y = rng.float(-0.92, 0.92);
      let t = 0;
      if (kind === 'horiz') t = y > oy ? 1 : 0;
      else if (kind === 'vert') t = x > ox ? 1 : 0;
      else if (kind === 'diag' || kind === 'linear') t = (Math.cos(angle) * (x - ox) + Math.sin(angle) * (y - oy) > 0) ? 1 : 0;
      else if (kind === 'circle') t = ((x - ox) * (x - ox) + (y - oy) * (y - oy) < 0.34) ? 1 : 0;
      else if (kind === 'band') t = Math.abs(x * 0.8 + y * 0.6) < 0.38 ? 1 : 0;
      else if (kind === 'ring') { const d = Math.hypot(x, y); t = (d > 0.28 && d < 0.72) ? 1 : 0; }
      else t = (x * y > 0) ? 1 : 0;
      pts.push({ x, y, t });
    }
    const labelMap = { horiz: 'Coupe horizontale', vert: 'Coupe verticale', diag: 'Diagonale', linear: 'Séparation linéaire', circle: 'Cercle décentré', band: 'Bande centrale', ring: 'Anneau', xor: 'Damier XOR' };
    return {
      id, tier, num, kind, targetAcc, points: pts,
      title: `${numLbl} · ${labelMap[kind]}`,
      desc: `Entraîne le réseau 2→4→1 jusqu’à atteindre ≥ ${targetAcc}% de précision !`,
      story: `Apprends au réseau de neurones à séparer les points bleus des points orange jusqu’à ${targetAcc}% de réussite !`,
      steps: ['Clique ▶️ Entraîner ou ⏭️ +20 étapes', 'Regarde la courbe Loss descendre', `Atteins ≥ ${targetAcc}% de précision !`],
      hints: [
        `Plus la courbe Loss descend vers 0, mieux les poids (fils bleus/rouges) séparent les deux familles de points.`,
        `Laisse tourner ▶️ Entraîner quelques secondes, ou monte un peu le taux lr (0.45) puis clique ⏭️ +20 étapes.`
      ]
    };
  },

  bfsSolvable(size, start, goal, traps, walls) {
    const blocked = new Set(traps.concat(walls));
    const q = [[start.x, start.y]];
    const seen = new Set([`${start.x},${start.y}`]);
    while (q.length > 0) {
      const [x, y] = q.shift();
      if (x === goal.x && y === goal.y) return true;
      for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
        const nx = x + dx, ny = y + dy;
        const k = `${nx},${ny}`;
        if (nx < 0 || nx >= size || ny < 0 || ny >= size || seen.has(k) || blocked.has(k)) continue;
        seen.add(k);
        q.push([nx, ny]);
      }
    }
    return false;
  },

  generateQlMission(tier, num, customSeed = null) {
    const baseSeed = customSeed !== null ? `ai_ql_r_${customSeed}` : `ai_ql_${tier}_${num}`;
    const id = customSeed !== null ? `ai_ql_${tier}_rand_${customSeed % 99999}` : `ai_ql_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `RL ${num}/10`;
    const trapCount = tier === 'gs_cp' ? 1 : tier === 'ce1_ce2' ? 2 : tier === 'cm1_cm2' ? 3 : tier === '6e_5e' ? 4 : 5;
    const wallCount = tier === 'gs_cp' ? 1 : tier === 'ce1_ce2' ? 2 : 3;
    const start = { x: 0, y: 5 };
    const goal = { x: 5, y: 0 };

    let traps = [], walls = [];
    for (let attempt = 0; attempt < 40; attempt++) {
      const rng = window.Adilou.Lab.makeRng(`${baseSeed}_${attempt}`);
      const used = new Set(['0,5', '5,0']);
      traps = []; walls = [];
      const pickCell = () => {
        for (let k = 0; k < 20; k++) {
          const x = rng.int(0, 5), y = rng.int(0, 5), key = `${x},${y}`;
          if (!used.has(key)) { used.add(key); return key; }
        }
        return null;
      };
      for (let i = 0; i < wallCount; i++) { const c = pickCell(); if (c) walls.push(c); }
      for (let i = 0; i < trapCount; i++) { const c = pickCell(); if (c) traps.push(c); }
      if (this.bfsSolvable(6, start, goal, traps, walls)) break;
    }
    return {
      id, tier, num, start, goal, traps, walls,
      title: `${numLbl} · Labyrinthe ${trapCount}🔥`,
      desc: `Entraîne le robot par essais/erreurs jusqu’à atteindre 💎 sans tomber dans les ${trapCount} pièges !`,
      story: `Le petit robot 🤖 ne connaît pas le chemin ! Fais-le s’entraîner par essais/erreurs pour trouver le diamant 💎 sans toucher le feu 🔥.`,
      steps: ['Clique ⚡ +120 épisodes pour entraîner', 'Observe les flèches vertes apparaître', 'Clique 🎬 Voir le robot courir !'],
      hints: [
        `Une grosse récompense 💎 (+60) et une grosse pénalité 🔥 (-50) aident le robot à éviter le feu.`,
        `Appuie 1 ou 2 fois sur ⚡ +120 épisodes puis lance 🎬 Voir le robot courir pour valider !`
      ]
    };
  },

  ensureTierInitialized(tier = null) {
    const t = tier || this.getTier();
    if (this.knn.tier !== t || !this.knn.mission) {
      this.knn.tier = t; this.knn.missionNum = 1; this.knn.customSeed = null;
      this.knn.mission = this.generateKnnMission(t, 1);
    }
    if (this.mlp.tier !== t || !this.mlp.mission) {
      this.mlp.tier = t; this.mlp.missionNum = 1; this.mlp.customSeed = null;
      this.loadMlpMission(this.generateMlpMission(t, 1));
    }
    if (this.ql.tier !== t || !this.ql.mission) {
      this.ql.tier = t; this.ql.missionNum = 1; this.ql.customSeed = null;
      this.loadQlMission(this.generateQlMission(t, 1));
    }
  },

  loadMlpMission(mission) {
    this.mlp.mission = mission;
    this.mlp.points = mission.points;
    this.mlp.epoch = 0;
    this.mlp.lossHistory = [];
    const r = () => (Math.random() - 0.5) * 2.2;
    this.mlp.w1 = Array.from({ length: 4 }, () => [r(), r()]);
    this.mlp.b1 = Array.from({ length: 4 }, () => r() * 0.4);
    this.mlp.w2 = Array.from({ length: 4 }, () => r());
    this.mlp.b2 = r() * 0.2;
    this.evalMlpStats();
  },

  loadQlMission(mission) {
    this.ql.mission = mission;
    this.ql.start = { ...mission.start };
    this.ql.goal = { ...mission.goal };
    this.ql.traps = mission.traps.slice();
    this.ql.walls = mission.walls.slice();
    this.resetQ();
  },

  onTierChange(tierId) {
    this.stop();
    this.ensureTierInitialized(tierId);
  },

  mount(container) {
    this.stop();
    this.container = container;
    this.ensureTierInitialized(this.getTier());
    this.render();
  },

  // ---------------- k-NN CORE ----------------
  makeTemplateVec(type, variant = 0) {
    const N = 12, v = new Array(N * N).fill(0), jitter = (variant - 1) * 0.6;
    const set = (x, y) => { const ix = Math.round(x), iy = Math.round(y); if (ix >= 0 && ix < N && iy >= 0 && iy < N) v[iy * N + ix] = 1; };
    const line = (x0, y0, x1, y1) => { for (let t = 0; t <= 24; t++) { const u = t / 24; set(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u); } };
    if (type === 'cercle') {
      for (let a = 0; a < 36; a++) { const ang = (a / 36) * Math.PI * 2; set(5.5 + Math.cos(ang) * (4.1 + jitter * 0.4), 5.5 + Math.sin(ang) * (4.1 - jitter * 0.2)); }
    } else if (type === 'triangle') {
      line(5.5 + jitter * 0.5, 1.2, 1.2, 9.8); line(1.2, 9.8, 9.8, 9.8); line(9.8, 9.8, 5.5 + jitter * 0.5, 1.2);
    } else {
      const pts = [];
      for (let k = 0; k < 10; k++) { const ang = -Math.PI / 2 + k * Math.PI / 5 + jitter * 0.08; const rad = k % 2 === 0 ? 4.8 : 2.1; pts.push([5.5 + Math.cos(ang) * rad, 5.5 + Math.sin(ang) * rad]); }
      for (let k = 0; k < 10; k++) line(pts[k][0], pts[k][1], pts[(k + 1) % 10][0], pts[(k + 1) % 10][1]);
    }
    return this.normalizeVec(v);
  },

  normalizeVec(v) {
    let norm = 0; for (let i = 0; i < v.length; i++) norm += v[i] * v[i];
    norm = Math.sqrt(norm) || 1;
    return v.map(x => x / norm);
  },

  cosineSim(a, b) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; },

  predictKnn(vec) {
    const samples = this.knn.samples;
    if (!samples.length) return null;
    const scored = samples.map((s, idx) => ({ sampleIdx: idx + 1, label: s.label, sim: this.cosineSim(vec, s.vec) })).sort((a, b) => b.sim - a.sim);
    const k = Math.min(3, scored.length);
    const votes = {}; this.KNN_CLASSES.forEach(c => { votes[c.id] = 0; });
    for (let i = 0; i < k; i++) votes[scored[i].label] = (votes[scored[i].label] || 0) + Math.max(0.01, scored[i].sim);
    const total = Object.values(votes).reduce((a, b) => a + b, 0) || 1;
    const probs = this.KNN_CLASSES.map(c => ({ id: c.id, label: c.label, color: c.color, pct: Math.round((votes[c.id] / total) * 100) })).sort((a, b) => b.pct - a.pct);
    return { best: probs[0], probs, neighbors: scored.slice(0, k) };
  },

  extractCanvasVec(canvas) {
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    const img = ctx.getImageData(0, 0, W, H).data;
    let minX = W, minY = H, maxX = 0, maxY = 0, found = false;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (img[(y * W + x) * 4 + 3] > 20) {
      found = true; if (x < minX) minX = x; if (y < minY) minY = y; if (x > maxX) maxX = x; if (y > maxY) maxY = y;
    }
    if (!found) return null;
    const N = 12, vec = new Array(N * N).fill(0);
    const bw = Math.max(10, maxX - minX + 1), bh = Math.max(10, maxY - minY + 1);
    const pad = Math.max(bw, bh) * 1.15;
    const ox = minX - (pad - bw) / 2, oy = minY - (pad - bh) / 2;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (img[(y * W + x) * 4 + 3] > 20) {
      const gx = Math.min(N - 1, Math.max(0, Math.floor(((x - ox) / pad) * N)));
      const gy = Math.min(N - 1, Math.max(0, Math.floor(((y - oy) / pad) * N)));
      vec[gy * N + gx] += 1;
    }
    return this.normalizeVec(vec);
  },

  // ---------------- MLP CORE ----------------
  mlpForward(x, y) {
    const h = [];
    for (let j = 0; j < 4; j++) h.push(Math.tanh(this.mlp.w1[j][0] * x + this.mlp.w1[j][1] * y + this.mlp.b1[j]));
    let z2 = this.mlp.b2; for (let j = 0; j < 4; j++) z2 += this.mlp.w2[j] * h[j];
    return { h, out: 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z2)))) };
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
      if (this.mlp.epoch % 4 === 0 || s === steps - 1) {
        this.mlp.lossHistory.push(totalLoss / this.mlp.points.length);
        if (this.mlp.lossHistory.length > 50) this.mlp.lossHistory.shift();
      }
    }
    this.evalMlpStats();
    if (this.mlp.mission && this.mlp.accuracy >= this.mlp.mission.targetAcc) {
      this.award(this.mlp.mission.id, `🧠 Précision ${this.mlp.accuracy}% atteinte !`);
    }
  },

  evalMlpStats() {
    let ok = 0;
    for (const p of this.mlp.points) { if ((this.mlpForward(p.x, p.y).out >= 0.5 ? 1 : 0) === p.t) ok += 1; }
    this.mlp.accuracy = Math.round((ok / this.mlp.points.length) * 100);
  },

  // ---------------- Q-LEARNING CORE ----------------
  qKey(x, y) { return `${x},${y}`; },
  getQ(x, y) { const k = this.qKey(x, y); if (!this.ql.q[k]) this.ql.q[k] = [0, 0, 0, 0]; return this.ql.q[k]; },
  resetQ() {
    this.ql.q = {}; this.ql.episodes = 0; this.ql.totalWins = 0; this.ql.totalTraps = 0; this.ql.agentPos = { ...this.ql.start };
    this.ql.lastPath = []; this.ql.successRate = 0; this.ql.lastResult = 'Mémoire remise à zéro.';
  },
  stepEnv(x, y, a) {
    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const nx = x + dirs[a][0], ny = y + dirs[a][1];
    if (nx < 0 || nx >= 6 || ny < 0 || ny >= 6 || this.ql.walls.includes(this.qKey(nx, ny))) return { x, y, r: this.ql.rStep - 2, done: false, kind: 'wall' };
    if (nx === this.ql.goal.x && ny === this.ql.goal.y) return { x: nx, y: ny, r: this.ql.rGoal, done: true, kind: 'goal' };
    if (this.ql.traps.includes(this.qKey(nx, ny))) return { x: nx, y: ny, r: this.ql.rTrap, done: true, kind: 'trap' };
    return { x: nx, y: ny, r: this.ql.rStep, done: false, kind: 'move' };
  },
  runQEpisodes(count = 100) {
    const alpha = 0.25, gamma = 0.92;
    let wins = 0, lastPath = [], lastKind = '';
    for (let e = 0; e < count; e++) {
      let { x, y } = this.ql.start; lastPath = [{ x, y }];
      for (let t = 0; t < 40; t++) {
        const q = this.getQ(x, y);
        const a = Math.random() < this.ql.eps ? Math.floor(Math.random() * 4) : q.indexOf(Math.max(...q));
        const next = this.stepEnv(x, y, a);
        const nq = this.getQ(next.x, next.y);
        q[a] += alpha * (next.r + gamma * Math.max(...nq) - q[a]);
        x = next.x; y = next.y; lastPath.push({ x, y }); lastKind = next.kind;
        if (next.done) {
          if (next.kind === 'goal') { wins += 1; this.ql.totalWins = (this.ql.totalWins || 0) + 1; }
          else if (next.kind === 'trap') { this.ql.totalTraps = (this.ql.totalTraps || 0) + 1; }
          break;
        }
      }
      this.ql.episodes += 1;
    }
    this.ql.lastPath = lastPath;
    this.ql.successRate = Math.round((wins / count) * 100);
    this.ql.lastResult = `${count} épisodes — succès : ${this.ql.successRate}% (dernier : ${lastKind === 'goal' ? '💎 en ' + (lastPath.length - 1) + ' pas' : lastKind === 'trap' ? '🔥 piège' : 'hors délai'}).`;
  },
  testQPolicy(animate = false) {
    let { x, y } = this.ql.start;
    const path = [{ x, y }];
    let kind = 'timeout';
    for (let t = 0; t < 24; t++) {
      const q = this.getQ(x, y);
      const next = this.stepEnv(x, y, q.indexOf(Math.max(...q)));
      x = next.x; y = next.y; path.push({ x, y });
      if (next.done) { kind = next.kind; break; }
    }
    this.ql.lastPath = path;
    const steps = path.length - 1;
    const finish = () => {
      this.ql.agentPos = { x, y };
      this.ql.animating = false;
      if (kind === 'goal' && steps <= 16) {
        this.ql.lastResult = `🏆 Bravo ! 💎 atteint en ${steps} pas sans piège !`;
        if (this.ql.mission) this.award(this.ql.mission.id, `🤖 Labyrinthe résolu en ${steps} pas !`);
      } else {
        this.ql.lastResult = `Test : ${kind === 'trap' ? '🔥 tombé dans un piège !' : 'pas encore optimal (' + steps + ' pas)'}. Entraîne encore !`;
      }
      this.render();
    };
    if (!animate) { finish(); return; }
    if (this.runTimer) clearInterval(this.runTimer);
    this.ql.animating = true;
    let stepIdx = 0;
    this.runTimer = setInterval(() => {
      if (stepIdx >= path.length) { clearInterval(this.runTimer); this.runTimer = null; finish(); return; }
      this.ql.agentPos = path[stepIdx];
      this.renderQlGridOnly();
      stepIdx += 1;
    }, 240);
  },

  award(missionId, msg) {
    const res = window.Adilou.Storage.completeLabMission(missionId, 'ai', 20, 1);
    if (res.isFirstTime) {
      window.Adilou.Audio?.playFanfare();
      window.Adilou.App?.launchConfetti();
      window.Adilou.App?.updateHUD(true);
      window.Adilou.Lab?.updateStationBadge('ai');
      window.Adilou.App?.toast(`${msg} +${res.stars} ⭐ +${res.coins} ☀️`);
    }
  },

  render() {
    this.stop();
    const c = this.container; if (!c) return;
    let body = '';
    if (this.tab === 'knn') body = this.renderKnnHtml();
    else if (this.tab === 'mlp') body = this.renderMlpHtml();
    else body = this.renderQlHtml();

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div>
            <h3>🧠 L’Atelier IA &amp; Données</h3>
            <p class="lab-station-desc">Comprends comment une IA <strong>compare</strong>, <strong>colorie une carte</strong> et <strong>apprend par essais/erreurs</strong> !</p>
          </div>
          <div class="lab-subtabs">
            <button type="button" class="lab-subtab ${this.tab === 'knn' ? 'active' : ''}" data-atab="knn">🎨 L’IA qui compare</button>
            <button type="button" class="lab-subtab ${this.tab === 'mlp' ? 'active' : ''}" data-atab="mlp">🕸️ Colorier la carte</button>
            <button type="button" class="lab-subtab ${this.tab === 'qlearn' ? 'active' : ''}" data-atab="qlearn">🐭 Essais / erreurs</button>
          </div>
        </div>
        ${body}
      </div>
    `;
    c.querySelectorAll('[data-atab]').forEach(b => b.addEventListener('click', () => { this.tab = b.dataset.atab; this.render(); }));
    if (this.tab === 'knn') this.bindKnn();
    else if (this.tab === 'mlp') this.bindMlp();
    else this.bindQl();
  },

  renderKnnHtml() {
    const st = this.knn;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const counts = { cercle: 0, triangle: 0, etoile: 0 };
    st.samples.forEach(s => { counts[s.label] = (counts[s.label] || 0) + 1; });
    const moodEmoji = st.mood === 'happy' ? '😄' : st.mood === 'wow' ? '🤯' : st.mood === 'think' ? '🤔' : '🤖';
    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`ai_knn_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}k-NN ${n}/10</option>`;
    }).join('');

    const iconMap = { cercle: '⭕', triangle: '🔺', etoile: '⭐' };
    const startIdx = Math.max(0, st.samples.length - 18);
    const sampleChipsHtml = st.samples.length === 0
      ? '<div class="lab-muted">Aucun exemple mémorisé.</div>'
      : st.samples.slice(startIdx).map((s, offset) => {
          const idx = startIdx + offset;
          return `<button type="button" class="ai-sample-chip" data-del-sample="${idx}" title="Supprimer cet exemple">${iconMap[s.label] || '•'} #${idx + 1} <span class="ai-chip-x">✕</span></button>`;
        }).join('');

    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: st.mission.id, emoji: '🎨', title: st.mission.title,
        realLife: window.Adilou.Lab.REAL_LIFE.ai,
        story: st.mission.story || st.mission.desc, steps: st.mission.steps || [], hints: st.mission.hints || [],
        done: completed.includes(st.mission.id), rewardCoins: 20, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="knn-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="knn-rand-btn">🎲 Aléatoire</button>
          </div>
          <canvas id="ai-draw-canvas" width="220" height="220" class="ai-draw-canvas"></canvas>
          <div class="lab-controls-row" style="margin-top:8px;">
            <button type="button" class="btn btn-cream" id="ai-clear-draw">🧹 Effacer</button>
            <button type="button" class="btn btn-blue" id="ai-predict-btn">🔮 Demander à l’IA</button>
          </div>
          <div class="lab-controls-row">
            ${this.KNN_CLASSES.map(cl => `<button type="button" class="btn btn-cream" data-add-sample="${cl.id}">${cl.label} (${counts[cl.id]})</button>`).join('')}
          </div>
          <div class="ai-samples-wrap">
            <div class="lab-muted" style="margin-bottom:4px;">Exemples mémorisés (${st.samples.length}) — clique pour en supprimer un seul :</div>
            <div class="ai-samples-list">${sampleChipsHtml}</div>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel ai-robot-panel">
            <div class="ai-robot-face ${st.mood}">${moodEmoji}</div>
            <div style="flex:1;">
              <div class="lab-panel-label">📊 Prédiction &amp; Confiance (k-NN)</div>
              ${st.lastPred ? `
                ${st.lastPred.probs.map(p => `<div class="ai-prob-row"><span>${p.label}</span><div class="ai-prob-bar"><div style="width:${p.pct}%;background:${p.color};"></div></div><strong>${p.pct}%</strong></div>`).join('')}
                <div class="ai-neighbors-box">
                  <span>🔍 <strong>3 plus proches voisins :</strong></span>
                  ${st.lastPred.neighbors.map(n => `<span class="ai-nb-chip">${iconMap[n.label] || '•'} #${n.sampleIdx} (${Math.round(Math.max(0, n.sim) * 100)}%)</span>`).join('')}
                </div>
              ` : '<div class="lab-muted">Entraîne puis interroge ton robot !</div>'}
            </div>
          </div>
          <div class="lab-status-bar">${st.msg}</div>
          <div class="lab-code-panel" style="margin-top:8px;">
            <div class="lab-panel-label">⚠️ Laboratoire des Biais de Données</div>
            <div class="lab-controls-row">
              <button type="button" class="btn btn-orange" id="ai-load-biased">⚠️ Dataset biaisé</button>
              <button type="button" class="btn btn-green" id="ai-load-balanced">✅ Dataset équilibré</button>
              <button type="button" class="btn btn-cream" id="ai-reset-knn">🗑️ Oublier</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  bindKnn() {
    const c = this.container, st = this.knn;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.desc, hints: st.mission.hints || [] });
    c.querySelector('#knn-mission-sel')?.addEventListener('change', (e) => {
      st.missionNum = Number(e.target.value); st.customSeed = null;
      st.mission = this.generateKnnMission(st.tier, st.missionNum);
      this.render();
    });
    c.querySelector('#knn-rand-btn')?.addEventListener('click', () => {
      st.customSeed = Date.now() & 0xffffff;
      st.mission = this.generateKnnMission(st.tier, 1, st.customSeed);
      this.render();
    });
    const canvas = c.querySelector('#ai-draw-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const pos = (e) => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * canvas.width, y: (e.clientY - r.top) / r.height * canvas.height }; };
    canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); canvas.setPointerCapture(e.pointerId); const p = pos(e); st.drawing = true; ctx.beginPath(); ctx.moveTo(p.x, p.y); });
    canvas.addEventListener('pointermove', (e) => { if (!st.drawing) return; const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
    canvas.addEventListener('pointerup', () => { st.drawing = false; });
    canvas.addEventListener('pointercancel', () => { st.drawing = false; });
    c.querySelector('#ai-clear-draw')?.addEventListener('click', () => ctx.clearRect(0, 0, canvas.width, canvas.height));
    c.querySelectorAll('[data-add-sample]').forEach(btn => btn.addEventListener('click', () => {
      const vec = this.extractCanvasVec(canvas);
      if (!vec) { window.Adilou.App?.toast('Dessine d’abord une forme !'); return; }
      st.samples.push({ label: btn.dataset.addSample, vec });
      st.mood = 'think';
      st.msg = `✅ Exemple mémorisé ! Total : ${st.samples.length} dessins.`;
      window.Adilou.Audio?.playPop();
      this.render();
    }));
    c.querySelectorAll('[data-del-sample]').forEach(btn => btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.delSample);
      if (idx >= 0 && idx < st.samples.length) {
        st.samples.splice(idx, 1);
        st.msg = `🗑️ Exemple supprimé ! Restant : ${st.samples.length} dessins.`;
        window.Adilou.Audio?.playPop();
        this.render();
      }
    }));
    c.querySelector('#ai-predict-btn')?.addEventListener('click', () => {
      const vec = this.extractCanvasVec(canvas);
      if (!vec) { window.Adilou.App?.toast('Dessine d’abord une forme !'); return; }
      const pred = this.predictKnn(vec);
      if (!pred) { window.Adilou.App?.toast('Ajoute d’abord des exemples !'); return; }
      st.lastPred = pred; st.testsRun += 1;
      const counts = { cercle: 0, triangle: 0, etoile: 0 };
      st.samples.forEach(s => { counts[s.label] = (counts[s.label] || 0) + 1; });
      const biased = counts.cercle === 0 || counts.triangle === 0 || counts.etoile === 0;
      st.mood = biased ? 'wow' : 'happy';
      st.msg = biased
        ? `🤯 Je n’ai pas appris toutes les formes, alors je réponds « ${pred.best.label} » (${pred.best.pct}%) !`
        : `L’IA compare avec ses voisins et reconnaît : ${pred.best.label} (${pred.best.pct}%) !`;
      if (!biased && counts.cercle >= st.mission.minPerClass && counts.triangle >= st.mission.minPerClass && counts.etoile >= st.mission.minPerClass) {
        this.award(st.mission.id, '🎨 IA équilibrée entraînée !');
      }
      this.render();
    });
    c.querySelector('#ai-load-biased')?.addEventListener('click', () => {
      st.samples = [];
      ['cercle', 'triangle', 'etoile'].filter(t => t !== st.mission.missing).forEach(t => {
        for (let v = 0; v < 3; v++) st.samples.push({ label: t, vec: this.makeTemplateVec(t, v) });
      });
      st.mood = 'wow';
      st.msg = `⚠️ Dataset BIAISÉ : 0 exemple de « ${st.mission.missing} » ! Dessine un(e) ${st.mission.missing} et regarde l’erreur !`;
      this.render();
    });
    c.querySelector('#ai-load-balanced')?.addEventListener('click', () => {
      st.samples = [];
      ['cercle', 'triangle', 'etoile'].forEach(t => { for (let v = 0; v < 3; v++) st.samples.push({ label: t, vec: this.makeTemplateVec(t, v) }); });
      st.mood = 'happy';
      st.msg = '✅ Dataset équilibré chargé (3× par forme) !';
      this.render();
    });
    c.querySelector('#ai-reset-knn')?.addEventListener('click', () => { st.samples = []; st.lastPred = null; st.mood = 'idle'; st.msg = 'Mémoire effacée.'; this.render(); });
  },

  renderLossSvg() {
    const h = this.mlp.lossHistory;
    if (h.length < 2) return '<div class="lab-muted">Lance l’entraînement pour voir la courbe d’erreur (Loss) descendre…</div>';
    const maxV = Math.max(0.35, ...h);
    const pts = h.map((v, i) => `${(i / (h.length - 1)) * 280},${68 - (v / maxV) * 60}`).join(' ');
    return `<svg viewBox="0 0 280 74" class="ai-loss-svg"><polyline points="${pts}" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><line x1="0" y1="68" x2="280" y2="68" stroke="#334155"/></svg>`;
  },

  renderMlpHtml() {
    const m = this.mlp;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const lastLoss = m.lossHistory.length ? m.lossHistory[m.lossHistory.length - 1].toFixed(3) : '—';
    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`ai_mlp_${m.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${m.customSeed === null && n === m.missionNum ? 'selected' : ''}>${done}Neurones ${n}/10</option>`;
    }).join('');
    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: m.mission.id, emoji: '🕸️', title: m.mission.title,
        story: m.mission.story || m.mission.desc, steps: m.mission.steps || [], hints: m.mission.hints || [],
        done: completed.includes(m.mission.id), rewardCoins: 20, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="mlp-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="mlp-rand-btn">🎲 Aléatoire</button>
          </div>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-green" id="mlp-run-btn">${m.running ? '⏸️ Stop' : '▶️ Entraîner'}</button>
            <button type="button" class="btn btn-blue" id="mlp-step-btn">⏭️ +20 étapes</button>
            <button type="button" class="btn btn-cream" id="mlp-reset-btn">🔄 Réinit</button>
          </div>
          <canvas id="mlp-canvas" width="280" height="280" class="lab-canvas" style="max-width:300px;margin:8px auto;cursor:crosshair;"></canvas>
          <div id="mlp-test-pill" class="ai-mlp-test-pill">👆 Clique dans la carte pour tester ce que l’IA prédit ! (Les points entourés de rouge sont encore faux.)</div>
          <div class="lab-stats-bar" id="mlp-stats"><span>Essais : <strong>${m.epoch}</strong></span><span>Réussis : <strong>${Math.round(m.accuracy * m.points.length / 100)}/${m.points.length}</strong> (${m.accuracy}% · but ${m.mission.targetAcc}%)</span><span>Erreurs : <strong>${lastLoss}</strong></span></div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">🕸️ Les 4 petits cerveaux qui votent</div>
            <div id="mlp-svg-wrap">${this.renderMlpSvg()}</div>
            <div class="lab-muted" style="margin-bottom:4px;">🔵 Fil bleu = pousse vers Bleu • 🔴 Fil rouge = pousse vers Orange • Épaisseur = force du vote</div>
            <label class="lab-panel-label" for="mlp-lr">Vitesse d’apprentissage : <strong id="mlp-lr-val">${m.lr.toFixed(2)}</strong></label>
            <input type="range" id="mlp-lr" min="0.05" max="0.9" step="0.05" value="${m.lr}" style="width:100%;">
            <div class="ai-lr-presets">
              <button type="button" class="lab-mini-btn" data-lr-preset="0.05">🐢 Tortue (0.05)</button>
              <button type="button" class="lab-mini-btn" data-lr-preset="0.35">✅ Idéal (0.35)</button>
              <button type="button" class="lab-mini-btn" data-lr-preset="0.85">⚡ Turbo (0.85)</button>
            </div>
          </div>
          <div class="lab-code-panel">
            <div class="lab-panel-label">📉 Score d’erreurs (plus bas = mieux !)</div>
            <div id="mlp-loss-wrap">${this.renderLossSvg()}</div>
            <div class="lab-muted" style="margin-top:4px;">💡 À chaque essai, l’IA ajuste légèrement l’épaisseur des fils qui se sont trompés.</div>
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
    const line = (a, b, w) => `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${w >= 0 ? '#38bdf8' : '#f87171'}" stroke-width="${Math.min(7, Math.max(1, Math.abs(w) * 1.8))}" opacity="0.88" class="${m.running ? 'synapse-pulse' : ''}"/>`;
    let lines = '';
    for (let j = 0; j < 4; j++) { lines += line(inP[0], hP[j], m.w1[j][0]) + line(inP[1], hP[j], m.w1[j][1]) + line(hP[j], outP, m.w2[j]); }
    const nodes = [...inP, ...hP, outP].map(n => `<circle cx="${n.x}" cy="${n.y}" r="14" fill="#1e293b" stroke="#e2e8f0" stroke-width="2"/><text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold">${n.l}</text>`).join('');
    return `<svg viewBox="0 0 300 220" style="width:100%;max-height:190px;background:#0f172a;border-radius:12px;">${lines}${nodes}</svg>`;
  },

  drawMlpCanvas() {
    const canvas = this.container?.querySelector('#mlp-canvas'); if (!canvas) return;
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height, step = 8;
    for (let py = 0; py < H; py += step) for (let px = 0; px < W; px += step) {
      const o = this.mlpForward((px / W) * 2 - 1, -((py / H) * 2 - 1)).out;
      ctx.fillStyle = `rgb(${Math.round(249 * (1 - o) + 56 * o)},${Math.round(115 * (1 - o) + 189 * o)},${Math.round(22 * (1 - o) + 248 * o)})`;
      ctx.fillRect(px, py, step, step);
    }
    this.mlp.points.forEach(p => {
      const cx = ((p.x + 1) / 2) * W, cy = ((-p.y + 1) / 2) * H;
      const pred = this.mlpForward(p.x, p.y).out >= 0.5 ? 1 : 0;
      const wrong = pred !== p.t;
      if (wrong) {
        ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2);
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = p.t ? '#0284c7' : '#c2410c'; ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    });
  },

  bindMlp() {
    const c = this.container, m = this.mlp;
    window.Adilou.Lab.bindMissionCard(c, { missionId: m.mission.id, story: m.mission.story || m.mission.desc, hints: m.mission.hints || [] });
    this.drawMlpCanvas();
    c.querySelector('#mlp-canvas')?.addEventListener('pointerdown', (e) => {
      const cv = c.querySelector('#mlp-canvas');
      const r = cv.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      const out = this.mlpForward(nx, ny).out;
      const isBlue = out >= 0.5;
      const pct = Math.round((isBlue ? out : 1 - out) * 100);
      const pill = c.querySelector('#mlp-test-pill');
      if (pill) pill.textContent = `📍 Ici, l’IA prédit : ${isBlue ? '🔵 Camp BLEU' : '🟠 Camp ORANGE'} (${pct}% sûre) !`;
      window.Adilou.Audio?.playPop();
    });
    c.querySelector('#mlp-mission-sel')?.addEventListener('change', (e) => {
      this.stop(); m.missionNum = Number(e.target.value); m.customSeed = null;
      this.loadMlpMission(this.generateMlpMission(m.tier, m.missionNum)); this.render();
    });
    c.querySelector('#mlp-rand-btn')?.addEventListener('click', () => {
      this.stop(); m.customSeed = Date.now() & 0xffffff;
      this.loadMlpMission(this.generateMlpMission(m.tier, 1, m.customSeed)); this.render();
    });
    c.querySelector('#mlp-lr')?.addEventListener('input', (e) => { m.lr = Number(e.target.value); const l = c.querySelector('#mlp-lr-val'); if (l) l.textContent = m.lr.toFixed(2); });
    c.querySelectorAll('[data-lr-preset]').forEach(b => b.addEventListener('click', () => {
      m.lr = Number(b.dataset.lrPreset);
      const sl = c.querySelector('#mlp-lr'); if (sl) sl.value = String(m.lr);
      const l = c.querySelector('#mlp-lr-val'); if (l) l.textContent = m.lr.toFixed(2);
      window.Adilou.Audio?.playPop();
    }));
    c.querySelector('#mlp-step-btn')?.addEventListener('click', () => { this.trainMlpSteps(20); this.render(); });
    c.querySelector('#mlp-reset-btn')?.addEventListener('click', () => { this.stop(); this.loadMlpMission(m.mission); this.render(); });
    c.querySelector('#mlp-run-btn')?.addEventListener('click', () => {
      if (m.running) { this.stop(); this.render(); return; }
      m.running = true; c.querySelector('#mlp-run-btn').textContent = '⏸️ Stop';
      this.timer = setInterval(() => {
        this.trainMlpSteps(10); this.drawMlpCanvas();
        const sw = c.querySelector('#mlp-svg-wrap'); if (sw) sw.innerHTML = this.renderMlpSvg();
        const lw = c.querySelector('#mlp-loss-wrap'); if (lw) lw.innerHTML = this.renderLossSvg();
        const stEl = c.querySelector('#mlp-stats');
        if (stEl) {
          const last = m.lossHistory.length ? m.lossHistory[m.lossHistory.length - 1].toFixed(3) : '—';
          stEl.innerHTML = `<span>Essais : <strong>${m.epoch}</strong></span><span>Réussis : <strong>${Math.round(m.accuracy * m.points.length / 100)}/${m.points.length}</strong> (${m.accuracy}% · but ${m.mission.targetAcc}%)</span><span>Erreurs : <strong>${last}</strong></span>`;
        }
      }, 160);
    });
  },

  renderQlGridHtml() {
    const q = this.ql, arrows = ['↑', '→', '↓', '←'];
    let cells = '';
    for (let y = 0; y < q.size; y++) for (let x = 0; x < q.size; x++) {
      const k = this.qKey(x, y);
      const isAgent = x === q.agentPos.x && y === q.agentPos.y;
      const isGoal = x === q.goal.x && y === q.goal.y;
      const isTrap = q.traps.includes(k), isWall = q.walls.includes(k);
      const inPath = q.lastPath.some(p => p.x === x && p.y === y);
      const vals = q.q[k] || [0, 0, 0, 0];
      const maxV = Math.max(...vals), bestA = vals.indexOf(maxV);
      const bg = isWall ? '#475569' : isGoal ? '#166534' : isTrap ? '#7f1d1d' : maxV > 0 ? `rgba(34,197,94,${Math.min(0.65, maxV / (q.rGoal + 1))})` : maxV < -1 ? 'rgba(239,68,68,0.28)' : '#1e293b';
      const icon = isAgent ? '🤖' : isGoal ? '💎' : isTrap ? '🔥' : isWall ? '🧱' : (vals.some(v => v !== 0) ? arrows[bestA] : '·');
      cells += `<button type="button" class="ql-cell ${inPath ? 'in-path' : ''} ${isAgent ? 'ql-agent-cell' : ''}" data-ql="${k}" style="background:${bg};">${icon}</button>`;
    }
    return cells;
  },

  renderQlGridOnly() {
    const g = this.container?.querySelector('#ql-grid');
    if (g) g.innerHTML = this.renderQlGridHtml();
  },

  renderQlHtml() {
    const q = this.ql;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`ai_ql_${q.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${q.customSeed === null && n === q.missionNum ? 'selected' : ''}>${done}RL ${n}/10</option>`;
    }).join('');
    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: q.mission.id, emoji: '🐭', title: q.mission.title,
        story: q.mission.story || q.mission.desc, steps: q.mission.steps || [], hints: q.mission.hints || [],
        done: completed.includes(q.mission.id), rewardCoins: 20, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="ql-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="ql-rand-btn">🎲 Aléatoire</button>
          </div>
          <div class="lab-toolbar">
            <button type="button" class="lab-tool-btn ${q.editTool === 'trap' ? 'active' : ''}" data-ql-tool="trap">🔥 Piège</button>
            <button type="button" class="lab-tool-btn ${q.editTool === 'wall' ? 'active' : ''}" data-ql-tool="wall">🧱 Mur</button>
            <button type="button" class="lab-tool-btn fac-erase-btn ${q.editTool === 'erase' ? 'active' : ''}" data-ql-tool="erase">${q.editTool === 'erase' ? '🗑️ Gomme ON' : '🗑️ Gomme'}</button>
          </div>
          <div id="ql-grid" class="ql-grid">${this.renderQlGridHtml()}</div>
          <div id="ql-q-inspector" class="ai-q-inspector">Passe la souris (ou touche) une case pour voir ses scores ↑ → ↓ ← !</div>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-blue" id="ql-train-1">▶️ +20 épisodes</button>
            <button type="button" class="btn btn-orange" id="ql-train-100">⚡ +120 épisodes</button>
            <button type="button" class="btn btn-green" id="ql-watch-btn">🎬 Voir le robot courir</button>
            <button type="button" class="btn btn-cream" id="ql-reset-btn">🔄 Réinit Q</button>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">🎛️ Récompenses &amp; Exploration</div>
            <label class="lab-muted">Récompense 💎 : <strong id="ql-rgoal-val">+${q.rGoal}</strong></label>
            <input type="range" id="ql-rgoal" min="10" max="120" step="10" value="${q.rGoal}" style="width:100%;">
            <label class="lab-muted">Pénalité 🔥 : <strong id="ql-rtrap-val">${q.rTrap}</strong></label>
            <input type="range" id="ql-rtrap" min="-100" max="-5" step="5" value="${q.rTrap}" style="width:100%;">
            <label class="lab-muted">Envie d’explorer (curiosité) : <strong id="ql-eps-val">${Math.round(q.eps * 100)}%</strong></label>
            <input type="range" id="ql-eps" min="5" max="60" step="5" value="${Math.round(q.eps * 100)}" style="width:100%;">
          </div>
          <div class="lab-stats-bar"><span>Essais : <strong>${q.episodes}</strong></span><span>💎 <strong>${q.totalWins || 0}</strong> · 🔥 <strong>${q.totalTraps || 0}</strong></span><span>Succès récent : <strong>${q.successRate}%</strong></span></div>
          <div class="lab-status-bar">${q.lastResult || 'Clique ⚡ +120 épisodes puis 🎬 Voir le robot courir !'}</div>
        </div>
      </div>
    `;
  },

  bindQl() {
    const c = this.container, q = this.ql;
    window.Adilou.Lab.bindMissionCard(c, { missionId: q.mission.id, story: q.mission.story || q.mission.desc, hints: q.mission.hints || [] });
    c.querySelector('#ql-mission-sel')?.addEventListener('change', (e) => {
      this.stop(); q.missionNum = Number(e.target.value); q.customSeed = null;
      this.loadQlMission(this.generateQlMission(q.tier, q.missionNum)); this.render();
    });
    c.querySelector('#ql-rand-btn')?.addEventListener('click', () => {
      this.stop(); q.customSeed = Date.now() & 0xffffff;
      this.loadQlMission(this.generateQlMission(q.tier, 1, q.customSeed)); this.render();
    });
    c.querySelectorAll('[data-ql-tool]').forEach(b => b.addEventListener('click', () => {
      const nextTool = b.dataset.qlTool;
      q.editTool = (nextTool === 'erase' && q.editTool === 'erase') ? 'trap' : nextTool;
      this.render();
    }));
    c.querySelectorAll('[data-ql]').forEach(cell => cell.addEventListener('pointerenter', () => {
      const k = cell.dataset.ql;
      const v = q.q[k] || [0, 0, 0, 0];
      const insp = c.querySelector('#ql-q-inspector');
      if (insp) insp.textContent = `Case (${k}) — ↑ ${v[0].toFixed(1)} · → ${v[1].toFixed(1)} · ↓ ${v[2].toFixed(1)} · ← ${v[3].toFixed(1)}`;
    }));
    c.querySelectorAll('[data-ql]').forEach(cell => cell.addEventListener('click', () => {
      const k = cell.dataset.ql;
      if (k === this.qKey(q.start.x, q.start.y) || k === this.qKey(q.goal.x, q.goal.y)) return;
      const hadItem = q.traps.includes(k) || q.walls.includes(k);
      if (q.editTool === 'erase') {
        if (!hadItem) return;
        q.traps = q.traps.filter(t => t !== k);
        q.walls = q.walls.filter(w => w !== k);
        window.Adilou.Audio?.playPop();
        this.resetQ();
        this.render();
        return;
      }
      q.traps = q.traps.filter(t => t !== k); q.walls = q.walls.filter(w => w !== k);
      if (q.editTool === 'trap') q.traps.push(k); else if (q.editTool === 'wall') q.walls.push(k);
      this.resetQ(); this.render();
    }));
    c.querySelector('#ql-rgoal')?.addEventListener('input', (e) => { q.rGoal = Number(e.target.value); const el = c.querySelector('#ql-rgoal-val'); if (el) el.textContent = `+${q.rGoal}`; });
    c.querySelector('#ql-rtrap')?.addEventListener('input', (e) => { q.rTrap = Number(e.target.value); const el = c.querySelector('#ql-rtrap-val'); if (el) el.textContent = q.rTrap; });
    c.querySelector('#ql-eps')?.addEventListener('input', (e) => { q.eps = Number(e.target.value) / 100; const el = c.querySelector('#ql-eps-val'); if (el) el.textContent = `${Math.round(q.eps * 100)}%`; });
    c.querySelector('#ql-train-1')?.addEventListener('click', () => { this.runQEpisodes(20); this.render(); });
    c.querySelector('#ql-train-100')?.addEventListener('click', () => { this.runQEpisodes(120); this.render(); });
    c.querySelector('#ql-watch-btn')?.addEventListener('click', () => this.testQPolicy(true));
    c.querySelector('#ql-reset-btn')?.addEventListener('click', () => { this.resetQ(); this.render(); });
  }
};
