window.Adilou = window.Adilou || {};

window.Adilou.LabRover = {
  W: 640,
  H: 380,
  BIOMES: [
    { id: 'mars', name: 'Mars Ocre', emoji: '🔴', bg: '#7c2d12', grid: 'rgba(255,255,255,0.06)', crater: '#451a03', rim: '#c2410c', dust: '#fdba74' },
    { id: 'moon', name: 'Lune Sélène', emoji: '🌕', bg: '#334155', grid: 'rgba(255,255,255,0.05)', crater: '#1e293b', rim: '#64748b', dust: '#cbd5e1' },
    { id: 'europa', name: 'Europe Glacée', emoji: '🧊', bg: '#0c4a6e', grid: 'rgba(186,230,253,0.09)', crater: '#082f49', rim: '#38bdf8', dust: '#bae6fd' },
    { id: 'titan', name: 'Titan Émeraude', emoji: '🪐', bg: '#14532d', grid: 'rgba(187,247,208,0.07)', crater: '#052e16', rim: '#22c55e', dust: '#86efac' }
  ],

  state: null,
  rafId: null,
  lastFrameAt: 0,
  animTime: 0,
  particles: [],
  container: null,
  canvas: null,
  ctx: null,

  getTier() { return window.Adilou.Lab?.getTier() || 'gs_cp'; },

  buildCandidate(tier, num, seedStr, id, numLbl) {
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const biome = rng.pick(this.BIOMES);
    const start = { x: 70, y: rng.int(120, 260), angle: 0, battery: 100 };
    const goal = { x: 560, y: rng.int(110, 270), r: 27 };
    const obstacles = [];
    const solar = [];
    let line = null;
    let maxTime = 22;
    let defaultRules = [];
    let defaultCode = `return { vitesse: 0.9, virage: Math.max(-0.6, Math.min(0.6, c.angleBut / 45)) };`;
    let subtitle = 'Cap sur la Balise';

    if (tier === 'gs_cp') {
      goal.y = start.y;
      if (num % 2 === 0) {
        subtitle = 'Évite le cratère';
        obstacles.push({ x: rng.int(250, 380), y: start.y, r: 28 });
        defaultRules = [{ sensor: 'distDevant', op: '<', val: 75, action: 'tourner_gauche' }];
        defaultCode = `if (c.distDevant < 78) return { vitesse: 0.65, virage: -0.9 };\nreturn { vitesse: 0.9, virage: Math.max(-0.7, Math.min(0.7, c.angleBut / 40)) };`;
      } else {
        defaultRules = [{ sensor: 'distDevant', op: '>', val: 0, action: 'avancer' }];
        defaultCode = `return { vitesse: 0.95, virage: 0 };`;
      }
    } else if (tier === 'ce1_ce2') {
      subtitle = 'Slalom des cratères';
      const count = rng.int(2, 3);
      for (let i = 0; i < count; i++) {
        obstacles.push({ x: 205 + i * 115, y: rng.int(105, 275), r: rng.int(24, 30) });
      }
      defaultRules = [
        { sensor: 'distDevant', op: '<', val: 72, action: 'tourner_gauche' },
        { sensor: 'distGauche', op: '<', val: 48, action: 'tourner_droite' }
      ];
      defaultCode = `if (c.distDevant < 75) return { vitesse: 0.6, virage: -0.95 };\nif (c.distDroite < 48) return { vitesse: 0.7, virage: -0.7 };\nif (c.distGauche < 48) return { vitesse: 0.7, virage: 0.7 };\nreturn { vitesse: 0.9, virage: Math.max(-0.6, Math.min(0.6, c.angleBut / 42)) };`;
      maxTime = 24;
    } else if (tier === 'cm1_cm2' && num % 2 === 0) {
      subtitle = 'Suiveur de ligne dorée';
      line = [
        { x: start.x, y: start.y },
        { x: 200, y: rng.int(100, 150) },
        { x: 330, y: rng.int(220, 280) },
        { x: 455, y: rng.int(100, 160) },
        { x: goal.x, y: goal.y }
      ];
      defaultRules = [
        { sensor: 'surLigne', op: '==', val: -1, action: 'tourner_gauche' },
        { sensor: 'surLigne', op: '==', val: 1, action: 'tourner_droite' }
      ];
      defaultCode = `if (c.surLigne === -1) return { vitesse: 0.75, virage: -0.75 };\nif (c.surLigne === 1) return { vitesse: 0.75, virage: 0.75 };\nreturn { vitesse: 0.9, virage: Math.max(-0.45, Math.min(0.45, c.angleBut / 50)) };`;
      maxTime = 26;
    } else {
      // 6e_5e / 4e_3e: craters + optional solar recharge + PID speed
      const hasSolar = (num % 2 === 1);
      if (hasSolar) {
        start.battery = rng.int(36, 48);
        solar.push({ x: rng.int(180, 260), y: start.y, r: 46 });
        subtitle = 'Mission Solaire & Obstacles';
      } else {
        subtitle = tier === '4e_3e' ? 'Slalom PID Express' : 'Canyon Planétaire';
      }
      const cCount = tier === '4e_3e' ? 3 : 2;
      for (let i = 0; i < cCount; i++) {
        const ox = (hasSolar ? 320 : 210) + i * 95;
        let oy = rng.int(90, 290);
        if (Math.hypot(ox - goal.x, oy - goal.y) < 75) oy = oy > 190 ? 105 : 275;
        obstacles.push({ x: ox, y: oy, r: rng.int(24, 30) });
      }
      maxTime = tier === '4e_3e' ? 18 : 26;
      defaultRules = [
        ...(hasSolar ? [{ sensor: 'batterie', op: '<', val: 78, action: 'recharger' }] : []),
        { sensor: 'distDevant', op: '<', val: 76, action: 'tourner_gauche' }
      ];
      defaultCode = `${hasSolar ? "if (c.dansSoleil && c.batterie < 78) return { vitesse: 0, virage: 0 };\n" : ''}if (c.distDevant < 78) return { vitesse: 0.65, virage: -1 };\nif (c.distDroite < 48) return { vitesse: 0.8, virage: -0.7 };\nif (c.distGauche < 48) return { vitesse: 0.8, virage: 0.7 };\nreturn { vitesse: 0.98, virage: Math.max(-1, Math.min(1, c.angleBut / 35)) };`;
    }

    const story = solar.length
      ? `Sur ${biome.name}, la batterie du rover est faible (${start.battery}%) ! Passe par la zone solaire ☀️ pour recharger puis rejoins le drapeau 🏁.`
      : line
        ? `Sur ${biome.name}, suis la piste dorée avec le capteur de ligne pour guider ton rover jusqu’au drapeau 🏁 !`
        : obstacles.length > 0
          ? `Sur ${biome.name}, évite les ${obstacles.length} cratère(s) grâce aux capteurs laser et rejoins la balise 🏁 en moins de ${maxTime}s !`
          : `Sur ${biome.name}, fais rouler ton rover tout droit jusqu’à la balise verte 🏁 !`;
    const steps = solar.length
      ? ['Avance vers la zone solaire ☀️', 'Arrête-toi tant que batterie < 78%', 'Repars jusqu’à la balise 🏁 !']
      : line
        ? ['Observe le capteur c.surLigne (-1 / 0 / +1)', 'Tourne selon la ligne dorée', 'Clique ▶️ Lancer pour vérifier !']
        : obstacles.length > 0
          ? ['Regarde les 3 rayons laser du rover', 'Fais tourner le rover si distDevant < 75', 'Clique ▶️ Lancer jusqu’à 🏁 !']
          : ['Garde le cap tout droit (vitesse 0.9)', 'Clique ▶️ Lancer pour démarrer', 'Atteins la balise verte 🏁 !'];
    const hints = [
      solar.length
        ? 'Teste "if (c.dansSoleil && c.batterie < 78) return { vitesse: 0, virage: 0 };" pour recharger.'
        : line
          ? 'Quand c.surLigne vaut -1 la piste est à gauche (virage négatif) ; quand il vaut +1 elle est à droite.'
          : 'Utilise c.distDevant pour éviter les cratères devant le rover, et c.angleBut pour revenir vers la balise.',
      `Clique sur le bouton orange 💡 Exemple pour charger un pilotage fonctionnel et observer son comportement !`
    ];

    return {
      id, tier, num, biome, title: `${numLbl} · ${biome.emoji} ${subtitle}`,
      desc: `${biome.name} : guide le rover jusqu’à la balise 🏁${solar.length ? ' (recharge sur ☀️ si batterie faible !)' : ''}${line ? ' en suivant la ligne dorée' : ''}.`,
      story, steps, hints,
      start, goal, obstacles, solar, line, maxTime, defaultRules, defaultCode
    };
  },

  headlessTest(mission) {
    let x = mission.start.x, y = mission.start.y, angle = mission.start.angle, battery = mission.start.battery;
    const fn = new Function('c', mission.defaultCode);
    const ray = (ang) => {
      for (let d = 8; d <= 180; d += 8) {
        const rx = x + Math.cos(ang) * d, ry = y + Math.sin(ang) * d;
        if (rx <= 6 || rx >= this.W - 6 || ry <= 6 || ry >= this.H - 6) return d;
        for (const o of mission.obstacles) if (Math.hypot(rx - o.x, ry - o.y) <= o.r) return d;
      }
      return 180;
    };
    const dt = 0.1;
    for (let t = 0; t < mission.maxTime; t += dt) {
      const targetAng = Math.atan2(mission.goal.y - y, mission.goal.x - x);
      let rel = (targetAng - angle) * (180 / Math.PI);
      while (rel > 180) rel -= 360; while (rel < -180) rel += 360;
      const dansSoleil = mission.solar.some(z => Math.hypot(x - z.x, y - z.y) <= z.r);
      let surLigne = null;
      if (mission.line) {
        const fx = x + Math.cos(angle) * 26, fy = y + Math.sin(angle) * 26;
        const dl = this.distToLine(fx - Math.sin(angle) * 14, fy + Math.cos(angle) * 14, mission.line);
        const dr = this.distToLine(fx + Math.sin(angle) * 14, fy - Math.cos(angle) * 14, mission.line);
        surLigne = Math.min(dl, dr) > 45 ? null : dl + 2 < dr ? 1 : dr + 2 < dl ? -1 : 0;
      }
      const ctrl = fn({ distDevant: ray(angle), distGauche: ray(angle - 0.55), distDroite: ray(angle + 0.55), surLigne, angleBut: rel, batterie: battery, dansSoleil });
      const v = Math.max(0, Math.min(1, Number(ctrl.vitesse) || 0));
      const w = Math.max(-1, Math.min(1, Number(ctrl.virage) || 0));
      if (dansSoleil && v < 0.1) battery = Math.min(100, battery + dt * 28);
      else if (battery > 0) {
        angle += w * 2.6 * dt;
        const nx = x + Math.cos(angle) * v * 115 * dt;
        const ny = y + Math.sin(angle) * v * 115 * dt;
        let hit = nx < 14 || nx > this.W - 14 || ny < 14 || ny > this.H - 14;
        for (const o of mission.obstacles) if (Math.hypot(nx - o.x, ny - o.y) <= o.r + 12) hit = true;
        if (!hit) { x = nx; y = ny; }
        battery = Math.max(0, battery - (v * 5.2 + 0.5) * dt);
      } else return false;
      if (Math.hypot(x - mission.goal.x, y - mission.goal.y) <= mission.goal.r + 10) return true;
    }
    return false;
  },

  generateMission(tier, num, customSeed = null) {
    const id = customSeed !== null ? `rov_${tier}_rand_${customSeed % 99999}` : `rov_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Défi aléatoire' : `Mission ${num}/30`;
    for (let attempt = 0; attempt < 8; attempt++) {
      const seedStr = customSeed !== null ? `rov_r_${customSeed}_${attempt}` : `rov_${tier}_${num}_${attempt}`;
      const m = this.buildCandidate(tier, num, seedStr, id, numLbl);
      if (this.headlessTest(m)) return m;
    }
    // Safe guaranteed fallback
    const safe = this.buildCandidate('gs_cp', 1, `rov_safe_${num}`, id, numLbl);
    safe.tier = tier;
    return safe;
  },

  createState(missionNum = 1, tier = null, customSeed = null) {
    const t = tier || this.getTier();
    const m = this.generateMission(t, missionNum, customSeed);
    return {
      tier: t, missionNum, customSeed, mission: m,
      mode: (t === 'gs_cp' || t === 'ce1_ce2') ? 'blocks' : 'js',
      rules: JSON.parse(JSON.stringify(m.defaultRules || [])),
      jsCode: m.defaultCode, jsError: '',
      x: m.start.x, y: m.start.y, angle: m.start.angle, battery: m.start.battery,
      time: 0, running: false, won: false,
      trail: [{ x: m.start.x, y: m.start.y }],
      sensors: { distDevant: 180, distGauche: 180, distDroite: 180, surLigne: null, angleBut: 0, batterie: m.start.battery, dansSoleil: false },
      statusMsg: 'Clique ▶️ Lancer pour démarrer le Rover !'
    };
  },

  onTierChange(tierId) { this.stop(); this.state = this.createState(1, tierId); },

  stop() {
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this.state) this.state.running = false;
  },

  startLoop() {
    if (this.rafId) return;
    this.lastFrameAt = performance.now();
    const loop = (now) => {
      if (!this.container || !document.getElementById('rov-canvas')) { this.rafId = null; return; }
      const dt = Math.max(0, Math.min(0.06, (now - this.lastFrameAt) / 1000));
      this.lastFrameAt = now;
      this.animTime += dt;
      this.particles = this.particles.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; return p.life > 0; });
      if (this.state?.running && !this.state.won) this.stepPhysics(dt);
      this.drawCanvas();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  },

  mount(container) {
    this.stop();
    this.container = container;
    const t = this.getTier();
    if (!this.state || this.state.tier !== t) this.state = this.createState(1, t);
    this.computeSensors();
    this.render();
    this.startLoop();
  },

  raycast(x, y, ang, maxDist = 180) {
    const m = this.state.mission;
    for (let d = 8; d <= maxDist; d += 4) {
      const rx = x + Math.cos(ang) * d, ry = y + Math.sin(ang) * d;
      if (rx <= 6 || rx >= this.W - 6 || ry <= 6 || ry >= this.H - 6) return d;
      for (const o of m.obstacles) if (Math.hypot(rx - o.x, ry - o.y) <= o.r) return d;
    }
    return maxDist;
  },

  distToLine(px, py, pts) {
    let best = Infinity;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dy = b.y - a.y, len2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / len2));
      best = Math.min(best, Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy)));
    }
    return best;
  },

  computeSensors() {
    const st = this.state, m = st.mission;
    const targetAng = Math.atan2(m.goal.y - st.y, m.goal.x - st.x);
    let rel = (targetAng - st.angle) * (180 / Math.PI);
    while (rel > 180) rel -= 360; while (rel < -180) rel += 360;
    let surLigne = null;
    if (m.line) {
      const fx = st.x + Math.cos(st.angle) * 26, fy = st.y + Math.sin(st.angle) * 26;
      const dl = this.distToLine(fx - Math.sin(st.angle) * 14, fy + Math.cos(st.angle) * 14, m.line);
      const dr = this.distToLine(fx + Math.sin(st.angle) * 14, fy - Math.cos(st.angle) * 14, m.line);
      surLigne = Math.min(dl, dr) > 45 ? null : dl + 2 < dr ? 1 : dr + 2 < dl ? -1 : 0;
    }
    st.sensors = {
      distDevant: Math.round(this.raycast(st.x, st.y, st.angle)),
      distGauche: Math.round(this.raycast(st.x, st.y, st.angle - 0.55)),
      distDroite: Math.round(this.raycast(st.x, st.y, st.angle + 0.55)),
      surLigne, angleBut: Math.round(rel), batterie: Math.round(st.battery),
      dansSoleil: m.solar.some(z => Math.hypot(st.x - z.x, st.y - z.y) <= z.r)
    };
  },

  evalControl() {
    const st = this.state, c = st.sensors;
    if (st.mode === 'blocks') {
      for (const r of st.rules) {
        const v = c[r.sensor], t = Number(r.val);
        const match = r.op === '<' ? v < t : r.op === '>' ? v > t : v == t;
        if (match) {
          if (r.action === 'avancer') return { vitesse: 0.92, virage: 0 };
          if (r.action === 'tourner_gauche') return { vitesse: 0.62, virage: -0.95 };
          if (r.action === 'tourner_droite') return { vitesse: 0.62, virage: 0.95 };
          if (r.action === 'recharger') return c.dansSoleil ? { vitesse: 0, virage: 0 } : { vitesse: 0.85, virage: Math.max(-0.5, Math.min(0.5, c.angleBut / 45)) };
          if (r.action === 'suivre_but') return { vitesse: 0.95, virage: Math.max(-1, Math.min(1, c.angleBut / 38)) };
        }
      }
      return { vitesse: 0.9, virage: Math.max(-0.7, Math.min(0.7, c.angleBut / 45)) };
    }
    try {
      const out = (new Function('c', st.jsCode))(c) || {};
      st.jsError = '';
      return { vitesse: Math.max(0, Math.min(1, Number(out.vitesse) || 0)), virage: Math.max(-1, Math.min(1, Number(out.virage) || 0)) };
    } catch (err) {
      st.jsError = err.message || 'Erreur JS';
      return { vitesse: 0, virage: 0 };
    }
  },

  stepPhysics(dt = 0.05) {
    const st = this.state; if (st.won) return;
    this.computeSensors();
    const ctrl = this.evalControl();

    if (st.sensors.dansSoleil && ctrl.vitesse < 0.1) {
      st.battery = Math.min(100, st.battery + dt * 28);
      if (Math.random() < 0.35) this.particles.push({ x: st.x + (Math.random() - 0.5) * 20, y: st.y + (Math.random() - 0.5) * 20, vx: 0, vy: -35, r: 3, color: '#4ade80', life: 0.5 });
    } else if (st.battery > 0) {
      st.angle += ctrl.virage * 2.6 * dt;
      const nx = st.x + Math.cos(st.angle) * ctrl.vitesse * 115 * dt;
      const ny = st.y + Math.sin(st.angle) * ctrl.vitesse * 115 * dt;
      let hit = nx < 14 || nx > this.W - 14 || ny < 14 || ny > this.H - 14;
      for (const o of st.mission.obstacles) if (Math.hypot(nx - o.x, ny - o.y) <= o.r + 12) hit = true;
      if (!hit) {
        st.x = nx; st.y = ny;
        st.trail.push({ x: st.x, y: st.y });
        if (st.trail.length > 220) st.trail.shift();
        if (ctrl.vitesse > 0.2 && Math.random() < 0.45) {
          this.particles.push({ x: st.x - Math.cos(st.angle) * 14, y: st.y - Math.sin(st.angle) * 14, vx: (Math.random() - 0.5) * 16, vy: (Math.random() - 0.5) * 16, r: 2.5 + Math.random() * 2.5, color: st.mission.biome.dust, life: 0.45 });
        }
      } else {
        this.particles.push({ x: nx, y: ny, vx: (Math.random() - 0.5) * 60, vy: (Math.random() - 0.5) * 60, r: 3, color: '#ef4444', life: 0.35 });
        st.statusMsg = '💥 Choc contre un obstacle ! Ajustez les capteurs.';
      }
      st.battery = Math.max(0, st.battery - (ctrl.vitesse * 5.2 + 0.5) * dt);
    } else {
      st.running = false;
      st.statusMsg = '🪫 Batterie vide ! Arrête-toi sur la zone ☀️ pour recharger.';
    }

    st.time += dt;
    if (Math.hypot(st.x - st.mission.goal.x, st.y - st.mission.goal.y) <= st.mission.goal.r + 10) {
      st.won = true; st.running = false;
      for (let i = 0; i < 20; i++) {
        const a = Math.random() * Math.PI * 2;
        this.particles.push({ x: st.x, y: st.y, vx: Math.cos(a) * 90, vy: Math.sin(a) * 90, r: 3.5, color: '#fde047', life: 0.8 });
      }
      const res = window.Adilou.Storage.completeLabMission(st.mission.id, 'rover', 25, 1);
      window.Adilou.Audio?.playFanfare();
      window.Adilou.App?.launchConfetti();
      window.Adilou.App?.updateHUD(true);
      window.Adilou.Lab?.updateStationBadge('rover');
      st.statusMsg = res.isFirstTime ? `🎉 Balise atteinte en ${st.time.toFixed(1)}s ! +${res.stars} ⭐ +${res.coins} ☀️` : `✅ Balise atteinte en ${st.time.toFixed(1)}s ! (Entraînement)`;
    } else if (st.time >= st.mission.maxTime) {
      st.running = false;
      st.statusMsg = `⏱️ Temps écoulé (${st.mission.maxTime}s). Optimise !`;
    }
    this.computeSensors();
    this.syncUI();
  },

  resetRun() {
    const st = this.state, m = st.mission;
    st.running = false; st.x = m.start.x; st.y = m.start.y; st.angle = m.start.angle;
    st.battery = m.start.battery; st.time = 0; st.won = false;
    st.trail = [{ x: st.x, y: st.y }]; this.particles = [];
    st.statusMsg = 'Prêt au départ.';
    this.computeSensors(); this.syncUI();
  },

  syncUI() {
    const c = this.container; if (!c) return;
    const st = this.state, s = st.sensors;
    const elRun = c.querySelector('#rov-run-btn'); if (elRun) elRun.textContent = st.running ? '⏸️ Pause' : '▶️ Lancer';
    const elSt = c.querySelector('#rov-status'); if (elSt) elSt.textContent = st.statusMsg;
    const elTel = c.querySelector('#rov-telemetry');
    if (elTel) elTel.innerHTML = `<span>📏 <strong>${s.distDevant}</strong></span><span>↖️ <strong>${s.distGauche}</strong></span><span>↗️ <strong>${s.distDroite}</strong></span><span>🧭 <strong>${s.angleBut}°</strong></span><span>🔋 <strong>${s.batterie}%</strong></span><span>⏱️ <strong>${st.time.toFixed(1)}s</strong></span>`;
  },

  drawCanvas() {
    if (!this.canvas || !this.ctx) return;
    const ctx = this.ctx, st = this.state, m = st.mission, b = m.biome;
    ctx.fillStyle = b.bg; ctx.fillRect(0, 0, this.W, this.H);
    ctx.strokeStyle = b.grid; ctx.lineWidth = 1;
    for (let x = 0; x < this.W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, this.H); ctx.stroke(); }
    for (let y = 0; y < this.H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(this.W, y); ctx.stroke(); }

    // Solar zones
    m.solar.forEach(z => {
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4);
      ctx.beginPath(); ctx.arc(z.x, z.y, z.r + pulse * 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(250,204,21,0.22)'; ctx.fill();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('☀️', z.x, z.y + 8);
    });

    // Golden track
    if (m.line) {
      ctx.beginPath(); m.line.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    }

    // Tire tracks
    if (st.trail.length > 1) {
      ctx.beginPath(); st.trail.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.strokeStyle = 'rgba(255,255,255,0.24)'; ctx.lineWidth = 9; ctx.setLineDash([4, 6]); ctx.stroke(); ctx.setLineDash([]);
    }

    // Craters with shaded rim
    m.obstacles.forEach(o => {
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fillStyle = b.crater; ctx.fill();
      ctx.strokeStyle = b.rim; ctx.lineWidth = 4; ctx.stroke();
      ctx.beginPath(); ctx.arc(o.x - o.r * 0.2, o.y - o.r * 0.2, o.r * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
    });

    // Beacon with pulsing radar rings
    const rPulse = (this.animTime * 28) % 24;
    ctx.beginPath(); ctx.arc(m.goal.x, m.goal.y, m.goal.r + rPulse, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(74,222,128,${1 - rPulse / 24})`; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(m.goal.x, m.goal.y, m.goal.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(34,197,94,0.32)'; ctx.fill(); ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 3; ctx.stroke();
    ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🏁', m.goal.x, m.goal.y + 7);

    // Laser rays
    [[0, st.sensors.distDevant], [-0.55, st.sensors.distGauche], [0.55, st.sensors.distDroite]].forEach(([off, dist]) => {
      ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(st.x + Math.cos(st.angle + off) * dist, st.y + Math.sin(st.angle + off) * dist);
      ctx.strokeStyle = dist < 75 ? '#f87171' : 'rgba(125,211,252,0.55)'; ctx.lineWidth = 2; ctx.stroke();
    });

    // Particles
    this.particles.forEach(p => {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2));
      ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Detailed 6-wheel rover
    ctx.save(); ctx.translate(st.x, st.y); ctx.rotate(st.angle);
    // Headlight cone
    ctx.fillStyle = 'rgba(254,240,138,0.14)';
    ctx.beginPath(); ctx.moveTo(14, -5); ctx.lineTo(68, -22); ctx.lineTo(68, 22); ctx.lineTo(14, 5); ctx.closePath(); ctx.fill();
    // Wheels
    ctx.fillStyle = '#0f172a';
    [-12, -2, 8].forEach(wx => { ctx.fillRect(wx, -14, 7, 5); ctx.fillRect(wx, 9, 7, 5); });
    // Chassis + solar panel
    ctx.fillStyle = '#0ea5e9'; ctx.fillRect(-14, -10, 28, 20);
    ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 2; ctx.strokeRect(-14, -10, 28, 20);
    ctx.fillStyle = st.sensors.dansSoleil ? '#4ade80' : '#1d4ed8'; ctx.fillRect(-10, -6, 12, 12);
    ctx.fillStyle = '#facc15'; ctx.fillRect(7, -5, 7, 10);
    // Rotating radar dish
    ctx.save(); ctx.rotate(this.animTime * 4); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(6, 0); ctx.stroke(); ctx.restore();
    ctx.restore();
  },

  render() {
    const c = this.container; if (!c) return;
    const st = this.state;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const opts = Array.from({ length: 30 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`rov_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Mission ${n}/30</option>`;
    }).join('');

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div><h3>🤖 Mission Rover Autonome</h3></div>
          <div class="lab-mission-controls">
            <select id="rov-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="rov-rand-btn">🎲 Aléatoire</button>
          </div>
        </div>
        ${window.Adilou.Lab.renderMissionCard({
          missionId: st.mission.id,
          emoji: st.mission.biome.emoji,
          title: st.mission.title,
          story: st.mission.story || st.mission.desc,
          steps: st.mission.steps || [],
          hints: st.mission.hints || [],
          done: completed.includes(st.mission.id),
          rewardCoins: 25,
          rewardStars: 1
        })}
        <div class="lab-split">
          <div class="lab-canvas-col">
            <canvas id="rov-canvas" width="640" height="380" class="lab-canvas"></canvas>
            <div class="lab-controls-row">
              <button type="button" class="btn btn-green" id="rov-run-btn">${st.running ? '⏸️ Pause' : '▶️ Lancer'}</button>
              <button type="button" class="btn btn-blue" id="rov-step-btn">⏭️ Pas</button>
              <button type="button" class="btn btn-cream" id="rov-reset-btn">🔄 Départ</button>
              <button type="button" class="btn btn-orange" id="rov-hint-btn">💡 Exemple</button>
            </div>
            <div id="rov-telemetry" class="lab-stats-bar"></div>
            <div id="rov-status" class="lab-status-bar">${st.statusMsg}</div>
          </div>
          <div class="lab-side-col">
            <div class="lab-subtabs">
              <button type="button" class="lab-subtab ${st.mode === 'blocks' ? 'active' : ''}" data-rmode="blocks">🧩 Règles</button>
              <button type="button" class="lab-subtab ${st.mode === 'js' ? 'active' : ''}" data-rmode="js">💻 Code JS / PID</button>
            </div>
            ${st.mode === 'blocks' ? `
              <div class="lab-code-panel">
                ${st.rules.map((r, i) => `
                  <div class="fac-rule-row">
                    <span>SI</span>
                    <select class="fac-select" data-rr="${i}" data-rf="sensor">
                      ${['distDevant', 'distGauche', 'distDroite', 'surLigne', 'batterie'].map(s => `<option value="${s}" ${r.sensor === s ? 'selected' : ''}>${s}</option>`).join('')}
                    </select>
                    <select class="fac-select" data-rr="${i}" data-rf="op">${['<', '>', '=='].map(o => `<option value="${o}" ${r.op === o ? 'selected' : ''}>${o}</option>`).join('')}</select>
                    <input type="number" class="fac-num" data-rr="${i}" data-rf="val" value="${r.val}">
                    <span>→</span>
                    <select class="fac-select" data-rr="${i}" data-rf="action">
                      ${['avancer', 'tourner_gauche', 'tourner_droite', 'recharger', 'suivre_but'].map(a => `<option value="${a}" ${r.action === a ? 'selected' : ''}>${a}</option>`).join('')}
                    </select>
                  </div>`).join('')}
                <div class="lab-panel-label" style="margin-top:8px;">Miroir Code JS :</div>
                <pre class="lab-code-mirror">${st.jsCode}</pre>
              </div>
            ` : `
              <div class="lab-code-panel">
                <div class="lab-panel-label">function pilotage(c)</div>
                <textarea id="rov-code" class="lab-code-editor" rows="9" spellcheck="false">${st.jsCode}</textarea>
                ${st.jsError ? `<div class="lab-error-box">⚠️ ${st.jsError}</div>` : ''}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
    this.canvas = c.querySelector('#rov-canvas');
    this.ctx = this.canvas?.getContext('2d') || null;
    this.drawCanvas(); this.syncUI(); this.startLoop();

    window.Adilou.Lab.bindMissionCard(c, {
      missionId: st.mission.id,
      story: st.mission.story || st.mission.desc,
      hints: st.mission.hints || []
    });

    c.querySelector('#rov-mission-sel')?.addEventListener('change', (e) => { this.state = this.createState(Number(e.target.value), st.tier, null); this.computeSensors(); this.render(); });
    c.querySelector('#rov-rand-btn')?.addEventListener('click', () => { this.state = this.createState(1, st.tier, Date.now() & 0xffffff); this.computeSensors(); this.render(); });
    c.querySelector('#rov-run-btn')?.addEventListener('click', () => { if (st.running) st.running = false; else { if (st.won || st.time >= st.mission.maxTime) this.resetRun(); st.running = true; st.statusMsg = '🤖 En mission…'; } this.syncUI(); });
    c.querySelector('#rov-step-btn')?.addEventListener('click', () => { st.running = false; this.stepPhysics(0.12); });
    c.querySelector('#rov-reset-btn')?.addEventListener('click', () => this.resetRun());
    c.querySelector('#rov-hint-btn')?.addEventListener('click', () => { st.jsCode = st.mission.defaultCode; st.rules = JSON.parse(JSON.stringify(st.mission.defaultRules)); this.render(); });
    c.querySelectorAll('[data-rmode]').forEach(b => b.addEventListener('click', () => { st.mode = b.dataset.rmode; this.render(); }));
    c.querySelector('#rov-code')?.addEventListener('input', (e) => { st.jsCode = e.target.value; });
    c.querySelectorAll('[data-rr]').forEach(el => el.addEventListener('change', (e) => {
      const i = Number(el.dataset.rr); st.rules[i][el.dataset.rf] = el.dataset.rf === 'val' ? Number(e.target.value) : e.target.value;
    }));
  }
};
