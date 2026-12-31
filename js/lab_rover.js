window.Adilou = window.Adilou || {};

window.Adilou.LabRover = {
  W: 640,
  H: 380,
  MISSIONS: [
    {
      id: 'rov_1', tier: 'gs_cp', title: '1. Cap sur la Balise',
      desc: 'Fais avancer le rover tout droit jusqu’à la balise verte.',
      start: { x: 80, y: 190, angle: 0, battery: 100 },
      goal: { x: 550, y: 190, r: 26 },
      obstacles: [],
      solar: [],
      line: null,
      maxTime: 18,
      defaultRules: [{ sensor: 'distDevant', op: '>', val: 0, action: 'avancer' }],
      defaultCode: `return { vitesse: 0.9, virage: 0 };`
    },
    {
      id: 'rov_2', tier: 'ce1_ce2', title: '2. Éviteur de Cratères',
      desc: 'Contourne les 3 cratères ! Si un obstacle est proche (< 70 px), tourne à droite ou à gauche.',
      start: { x: 70, y: 190, angle: 0, battery: 100 },
      goal: { x: 560, y: 190, r: 26 },
      obstacles: [
        { x: 220, y: 190, r: 34 },
        { x: 360, y: 125, r: 32 },
        { x: 390, y: 265, r: 34 }
      ],
      solar: [],
      line: null,
      maxTime: 22,
      defaultRules: [
        { sensor: 'distDevant', op: '<', val: 72, action: 'tourner_gauche' },
        { sensor: 'distGauche', op: '<', val: 48, action: 'tourner_droite' }
      ],
      defaultCode: `if (c.distDevant < 72) return { vitesse: 0.45, virage: -0.9 };\nif (c.distDroite < 48) return { vitesse: 0.55, virage: -0.7 };\nif (c.distGauche < 48) return { vitesse: 0.55, virage: 0.7 };\nreturn { vitesse: 0.85, virage: Math.max(-0.5, Math.min(0.5, c.angleBut / 50)) };`
    },
    {
      id: 'rov_3', tier: 'cm1_cm2', title: '3. Suiveur de Ligne Solaire',
      desc: 'Suis la piste dorée avec le capteur c.surLigne (-1 gauche, 0 centre, +1 droite).',
      start: { x: 70, y: 250, angle: -0.35, battery: 100 },
      goal: { x: 565, y: 150, r: 28 },
      obstacles: [],
      solar: [],
      line: [
        { x: 70, y: 250 }, { x: 180, y: 130 }, { x: 310, y: 120 },
        { x: 430, y: 260 }, { x: 565, y: 150 }
      ],
      maxTime: 25,
      defaultRules: [
        { sensor: 'surLigne', op: '==', val: -1, action: 'tourner_gauche' },
        { sensor: 'surLigne', op: '==', val: 1, action: 'tourner_droite' }
      ],
      defaultCode: `if (c.surLigne === -1) return { vitesse: 0.7, virage: -0.75 };\nif (c.surLigne === 1) return { vitesse: 0.7, virage: 0.75 };\nreturn { vitesse: 0.85, virage: Math.max(-0.4, Math.min(0.4, c.angleBut / 60)) };`
    },
    {
      id: 'rov_4', tier: '6e_5e', title: '4. Canyon Martien',
      desc: 'Sors du couloir en U grâce aux capteurs laser devant/gauche/droite !',
      start: { x: 90, y: 190, angle: 0, battery: 100 },
      goal: { x: 550, y: 190, r: 28 },
      obstacles: [
        { x: 260, y: 190, r: 42 },
        { x: 240, y: 115, r: 30 },
        { x: 240, y: 265, r: 30 },
        { x: 430, y: 95, r: 32 }
      ],
      solar: [],
      line: null,
      maxTime: 28,
      defaultRules: [
        { sensor: 'distDevant', op: '<', val: 85, action: 'tourner_gauche' }
      ],
      defaultCode: `// Contourne le canyon par le haut ou le bas :\nif (c.distDevant < 95 || c.distDroite < 60) {\n  return { vitesse: 0.75, virage: -1 };\n}\nif (c.distGauche < 55) {\n  return { vitesse: 0.75, virage: 0.8 };\n}\nreturn { vitesse: 0.9, virage: Math.max(-0.7, Math.min(0.7, c.angleBut / 45)) };`
    },
    {
      id: 'rov_5', tier: '4e_3e', title: '5. Gestion d’Énergie Solaire',
      desc: 'Tu pars avec seulement 38% de batterie ! Recharge sur la zone ☀️ avant de foncer à la balise.',
      start: { x: 75, y: 200, angle: 0, battery: 38 },
      goal: { x: 560, y: 190, r: 26 },
      obstacles: [{ x: 390, y: 120, r: 30 }],
      solar: [{ x: 240, y: 200, r: 46 }],
      line: null,
      maxTime: 28,
      defaultRules: [
        { sensor: 'batterie', op: '<', val: 80, action: 'recharger' }
      ],
      defaultCode: `if (c.dansSoleil && c.batterie < 80) {\n  return { vitesse: 0, virage: 0 };\n}\nif (c.distDevant < 65) return { vitesse: 0.5, virage: 0.9 };\nreturn { vitesse: 0.9, virage: Math.max(-0.8, Math.min(0.8, c.angleBut / 40)) };`
    },
    {
      id: 'rov_6', tier: '4e_3e', title: '6. Slalom PID Express (< 14s)',
      desc: 'Utilise un virage proportionnel doux (c.angleBut / 40) pour atteindre la balise en moins de 14s !',
      start: { x: 65, y: 310, angle: -0.7, battery: 100 },
      goal: { x: 575, y: 75, r: 28 },
      obstacles: [
        { x: 210, y: 230, r: 30 },
        { x: 350, y: 165, r: 30 },
        { x: 465, y: 220, r: 28 }
      ],
      solar: [],
      line: null,
      maxTime: 14,
      defaultRules: [
        { sensor: 'distDevant', op: '<', val: 65, action: 'tourner_gauche' }
      ],
      defaultCode: `// Commande proportionnelle douce (esprit PID)\nif (c.distDevant < 78) {\n  return { vitesse: 0.72, virage: -1 };\n}\nif (c.distDroite < 48) return { vitesse: 0.85, virage: -0.65 };\nif (c.distGauche < 48) return { vitesse: 0.85, virage: 0.65 };\nconst virage = Math.max(-1, Math.min(1, c.angleBut / 35));\nreturn { vitesse: 1.0, virage };`
    }
  ],

  state: null,
  timer: null,
  container: null,
  canvas: null,
  ctx: null,

  createState(idx = 0) {
    const m = this.MISSIONS[idx] || this.MISSIONS[0];
    return {
      missionIndex: idx,
      mission: m,
      mode: 'js', // 'blocks' | 'js'
      rules: JSON.parse(JSON.stringify(m.defaultRules || [])),
      jsCode: m.defaultCode,
      jsError: '',
      x: m.start.x,
      y: m.start.y,
      angle: m.start.angle,
      battery: m.start.battery,
      time: 0,
      running: false,
      won: false,
      trail: [{ x: m.start.x, y: m.start.y }],
      sensors: { distDevant: 180, distGauche: 180, distDroite: 180, surLigne: null, angleBut: 0, batterie: m.start.battery, dansSoleil: false },
      statusMsg: 'Clique ▶️ Lancer pour démarrer le Rover !'
    };
  },

  stop() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.state) this.state.running = false;
  },

  mount(container) {
    this.stop();
    this.container = container;
    if (!this.state) this.state = this.createState(0);
    this.computeSensors();
    this.render();
  },

  raycast(x, y, ang, maxDist = 180) {
    const m = this.state.mission;
    for (let d = 8; d <= maxDist; d += 4) {
      const rx = x + Math.cos(ang) * d;
      const ry = y + Math.sin(ang) * d;
      if (rx <= 6 || rx >= this.W - 6 || ry <= 6 || ry >= this.H - 6) return d;
      for (const o of m.obstacles) {
        if (Math.hypot(rx - o.x, ry - o.y) <= o.r) return d;
      }
    }
    return maxDist;
  },

  distToLine(px, py, pts) {
    let best = Infinity;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dy = b.y - a.y;
      const len2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / len2));
      const d = Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
      if (d < best) best = d;
    }
    return best;
  },

  computeSensors() {
    const st = this.state;
    const m = st.mission;
    const dF = this.raycast(st.x, st.y, st.angle);
    const dL = this.raycast(st.x, st.y, st.angle - 0.55);
    const dR = this.raycast(st.x, st.y, st.angle + 0.55);
    const targetAng = Math.atan2(m.goal.y - st.y, m.goal.x - st.x);
    let rel = (targetAng - st.angle) * (180 / Math.PI);
    while (rel > 180) rel -= 360;
    while (rel < -180) rel += 360;

    let surLigne = null;
    if (m.line) {
      const fx = st.x + Math.cos(st.angle) * 26;
      const fy = st.y + Math.sin(st.angle) * 26;
      const dl = this.distToLine(fx - Math.sin(st.angle) * 14, fy + Math.cos(st.angle) * 14, m.line);
      const dr = this.distToLine(fx + Math.sin(st.angle) * 14, fy - Math.cos(st.angle) * 14, m.line);
      if (Math.min(dl, dr) > 45) surLigne = null;
      else if (dl + 2 < dr) surLigne = 1;
      else if (dr + 2 < dl) surLigne = -1;
      else surLigne = 0;
    }
    const dansSoleil = m.solar.some(z => Math.hypot(st.x - z.x, st.y - z.y) <= z.r);
    st.sensors = {
      distDevant: Math.round(dF),
      distGauche: Math.round(dL),
      distDroite: Math.round(dR),
      surLigne,
      angleBut: Math.round(rel),
      batterie: Math.round(st.battery),
      dansSoleil
    };
  },

  evalControl() {
    const st = this.state;
    const c = st.sensors;
    if (st.mode === 'blocks') {
      for (const r of st.rules) {
        const v = c[r.sensor];
        const t = Number(r.val);
        const match = r.op === '<' ? v < t : r.op === '>' ? v > t : v == t;
        if (match) {
          if (r.action === 'avancer') return { vitesse: 0.9, virage: 0 };
          if (r.action === 'tourner_gauche') return { vitesse: 0.5, virage: -0.9 };
          if (r.action === 'tourner_droite') return { vitesse: 0.5, virage: 0.9 };
          if (r.action === 'recharger') return c.dansSoleil ? { vitesse: 0, virage: 0 } : { vitesse: 0.8, virage: Math.max(-0.5, Math.min(0.5, c.angleBut / 50)) };
          if (r.action === 'suivre_but') return { vitesse: 0.9, virage: Math.max(-1, Math.min(1, c.angleBut / 40)) };
        }
      }
      return { vitesse: 0.85, virage: Math.max(-0.6, Math.min(0.6, c.angleBut / 55)) };
    }
    try {
      const fn = new Function('c', st.jsCode);
      const out = fn(c) || {};
      st.jsError = '';
      return {
        vitesse: Math.max(0, Math.min(1, Number(out.vitesse) || 0)),
        virage: Math.max(-1, Math.min(1, Number(out.virage) || 0))
      };
    } catch (err) {
      st.jsError = err.message || 'Erreur JS';
      return { vitesse: 0, virage: 0 };
    }
  },

  stepPhysics(dt = 0.08) {
    const st = this.state;
    if (st.won) return;
    this.computeSensors();
    const ctrl = this.evalControl();

    if (st.sensors.dansSoleil && ctrl.vitesse < 0.1) {
      st.battery = Math.min(100, st.battery + dt * 28);
    } else if (st.battery > 0) {
      st.angle += ctrl.virage * 2.6 * dt;
      const speed = ctrl.vitesse * 115;
      const nx = st.x + Math.cos(st.angle) * speed * dt;
      const ny = st.y + Math.sin(st.angle) * speed * dt;
      let hit = nx < 14 || nx > this.W - 14 || ny < 14 || ny > this.H - 14;
      for (const o of st.mission.obstacles) {
        if (Math.hypot(nx - o.x, ny - o.y) <= o.r + 12) hit = true;
      }
      if (!hit) {
        st.x = nx; st.y = ny;
        st.trail.push({ x: st.x, y: st.y });
        if (st.trail.length > 160) st.trail.shift();
      } else {
        st.statusMsg = '💥 Choc contre un obstacle ! Ajustez les capteurs.';
      }
      st.battery = Math.max(0, st.battery - (ctrl.vitesse * 5.2 + 0.5) * dt);
    } else {
      this.stop();
      st.statusMsg = '🪫 Batterie vide ! Arrête-toi dans une zone solaire ☀️ pour recharger.';
    }

    st.time += dt;
    if (Math.hypot(st.x - st.mission.goal.x, st.y - st.mission.goal.y) <= st.mission.goal.r + 10) {
      st.won = true;
      this.stop();
      const res = window.Adilou.Storage.completeLabMission(st.mission.id, 'rover', 25, 1);
      window.Adilou.Audio?.playFanfare();
      window.Adilou.App?.launchConfetti();
      window.Adilou.App?.updateHUD(true);
      st.statusMsg = res.isFirstTime
        ? `🎉 Balise atteinte en ${st.time.toFixed(1)}s ! +${res.stars} ⭐ +${res.coins} ☀️`
        : `✅ Balise atteinte en ${st.time.toFixed(1)}s ! (Entraînement)`;
    } else if (st.time >= st.mission.maxTime) {
      this.stop();
      st.statusMsg = `⏱️ Temps écoulé (${st.mission.maxTime}s). Optimise la vitesse / virage !`;
    }
    this.computeSensors();
    this.drawCanvas();
    this.syncUI();
  },

  resetRun() {
    this.stop();
    const st = this.state;
    const m = st.mission;
    st.x = m.start.x; st.y = m.start.y; st.angle = m.start.angle;
    st.battery = m.start.battery; st.time = 0; st.won = false;
    st.trail = [{ x: st.x, y: st.y }];
    st.statusMsg = 'Prêt au départ.';
    this.computeSensors();
    this.drawCanvas();
    this.syncUI();
  },

  toggleRun() {
    if (this.state.running) { this.stop(); this.syncUI(); return; }
    if (this.state.won || this.state.time >= this.state.mission.maxTime) this.resetRun();
    this.state.running = true;
    this.state.statusMsg = '🤖 Rover autonome en mission…';
    this.timer = setInterval(() => this.stepPhysics(0.08), 55);
    this.syncUI();
  },

  syncUI() {
    const c = this.container;
    if (!c) return;
    const st = this.state;
    const s = st.sensors;
    const elRun = c.querySelector('#rov-run-btn');
    const elSt = c.querySelector('#rov-status');
    const elTel = c.querySelector('#rov-telemetry');
    if (elRun) elRun.textContent = st.running ? '⏸️ Pause' : '▶️ Lancer';
    if (elSt) elSt.textContent = st.statusMsg;
    if (elTel) {
      elTel.innerHTML = `
        <span>📏 Devant: <strong>${s.distDevant}</strong></span>
        <span>↖️ G: <strong>${s.distGauche}</strong></span>
        <span>↗️ D: <strong>${s.distDroite}</strong></span>
        <span>🧭 Angle: <strong>${s.angleBut}°</strong></span>
        <span>🔋 <strong>${s.batterie}%</strong></span>
        <span>⏱️ <strong>${st.time.toFixed(1)}s</strong></span>
      `;
    }
  },

  drawCanvas() {
    if (!this.canvas || !this.ctx) return;
    const ctx = this.ctx;
    const st = this.state;
    const m = st.mission;

    // Mars terrain
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(0, 0, this.W, this.H);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < this.W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, this.H); ctx.stroke(); }
    for (let y = 0; y < this.H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(this.W, y); ctx.stroke(); }

    // Solar recharge zones
    m.solar.forEach(z => {
      ctx.beginPath();
      ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
      ctx.fill();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('☀️', z.x, z.y + 7);
    });

    // Golden track line
    if (m.line) {
      ctx.beginPath();
      m.line.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    // Obstacles (craters)
    m.obstacles.forEach(o => {
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.fillStyle = '#451a03';
      ctx.fill();
      ctx.strokeStyle = '#9a3412';
      ctx.lineWidth = 4;
      ctx.stroke();
    });

    // Trail
    if (st.trail.length > 1) {
      ctx.beginPath();
      st.trail.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Goal beacon
    ctx.beginPath();
    ctx.arc(m.goal.x, m.goal.y, m.goal.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(34, 197, 94, 0.35)';
    ctx.fill();
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = '20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏁', m.goal.x, m.goal.y + 7);

    // Laser sensors
    [[0, st.sensors.distDevant], [-0.55, st.sensors.distGauche], [0.55, st.sensors.distDroite]].forEach(([off, dist]) => {
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x + Math.cos(st.angle + off) * dist, st.y + Math.sin(st.angle + off) * dist);
      ctx.strokeStyle = dist < 70 ? '#f87171' : 'rgba(125, 211, 252, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Rover body
    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate(st.angle);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(-14, -10, 28, 20);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.strokeRect(-14, -10, 28, 20);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(8, -5, 7, 10);
    ctx.restore();
  },

  render() {
    const c = this.container;
    if (!c) return;
    const st = this.state;
    const completed = window.Adilou.Storage.getLab().completed || [];

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div>
            <h3>🤖 Mission Rover Autonome</h3>
            <p class="lab-station-desc">${st.mission.desc}</p>
          </div>
          <select id="rov-mission-sel" class="lab-select">
            ${this.MISSIONS.map((m, i) => `<option value="${i}" ${i === st.missionIndex ? 'selected' : ''}>${completed.includes(m.id) ? '✅ ' : ''}${m.title} (${m.tier})</option>`).join('')}
          </select>
        </div>
        <div class="lab-split">
          <div class="lab-canvas-col">
            <canvas id="rov-canvas" width="640" height="380" class="lab-canvas"></canvas>
            <div class="lab-controls-row">
              <button type="button" class="btn btn-green" id="rov-run-btn">${st.running ? '⏸️ Pause' : '▶️ Lancer'}</button>
              <button type="button" class="btn btn-blue" id="rov-step-btn">⏭️ Pas</button>
              <button type="button" class="btn btn-cream" id="rov-reset-btn">🔄 Départ</button>
            </div>
            <div id="rov-telemetry" class="lab-stats-bar"></div>
            <div id="rov-status" class="lab-status-bar">${st.statusMsg}</div>
          </div>
          <div class="lab-side-col">
            <div class="lab-subtabs">
              <button type="button" class="lab-subtab ${st.mode === 'blocks' ? 'active' : ''}" data-rmode="blocks">🧩 Règles simples</button>
              <button type="button" class="lab-subtab ${st.mode === 'js' ? 'active' : ''}" data-rmode="js">💻 Code JS / PID</button>
            </div>
            ${st.mode === 'blocks' ? `
              <div class="lab-code-panel">
                ${st.rules.map((r, i) => `
                  <div class="fac-rule-row">
                    <span>SI</span>
                    <select class="fac-select" data-rr="${i}" data-rf="sensor">
                      <option value="distDevant" ${r.sensor === 'distDevant' ? 'selected' : ''}>distDevant</option>
                      <option value="distGauche" ${r.sensor === 'distGauche' ? 'selected' : ''}>distGauche</option>
                      <option value="distDroite" ${r.sensor === 'distDroite' ? 'selected' : ''}>distDroite</option>
                      <option value="surLigne" ${r.sensor === 'surLigne' ? 'selected' : ''}>surLigne</option>
                      <option value="batterie" ${r.sensor === 'batterie' ? 'selected' : ''}>batterie</option>
                    </select>
                    <select class="fac-select" data-rr="${i}" data-rf="op">
                      <option value="<" ${r.op === '<' ? 'selected' : ''}>&lt;</option>
                      <option value=">" ${r.op === '>' ? 'selected' : ''}>&gt;</option>
                      <option value="==" ${r.op === '==' ? 'selected' : ''}>==</option>
                    </select>
                    <input type="number" class="fac-num" data-rr="${i}" data-rf="val" value="${r.val}">
                    <span>→</span>
                    <select class="fac-select" data-rr="${i}" data-rf="action">
                      <option value="avancer" ${r.action === 'avancer' ? 'selected' : ''}>avancer</option>
                      <option value="tourner_gauche" ${r.action === 'tourner_gauche' ? 'selected' : ''}>gauche</option>
                      <option value="tourner_droite" ${r.action === 'tourner_droite' ? 'selected' : ''}>droite</option>
                      <option value="recharger" ${r.action === 'recharger' ? 'selected' : ''}>recharger</option>
                      <option value="suivre_but" ${r.action === 'suivre_but' ? 'selected' : ''}>suivre but</option>
                    </select>
                  </div>`).join('')}
              </div>
            ` : `
              <div class="lab-code-panel">
                <div class="lab-panel-label">function pilotage(c)</div>
                <textarea id="rov-code" class="lab-code-editor" rows="9" spellcheck="false">${st.jsCode}</textarea>
                <div class="lab-muted">Capteurs : <code>c.distDevant</code>, <code>c.distGauche</code>, <code>c.distDroite</code>, <code>c.surLigne</code> (-1|0|1|null), <code>c.angleBut</code> (°), <code>c.batterie</code> (%), <code>c.dansSoleil</code>.</div>
                ${st.jsError ? `<div class="lab-error-box">⚠️ ${st.jsError}</div>` : ''}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
    this.canvas = c.querySelector('#rov-canvas');
    this.ctx = this.canvas?.getContext('2d') || null;
    this.drawCanvas();
    this.syncUI();

    c.querySelector('#rov-mission-sel')?.addEventListener('change', (e) => {
      this.stop();
      this.state = this.createState(Number(e.target.value));
      this.computeSensors();
      this.render();
    });
    c.querySelector('#rov-run-btn')?.addEventListener('click', () => this.toggleRun());
    c.querySelector('#rov-step-btn')?.addEventListener('click', () => { this.stop(); this.stepPhysics(0.12); });
    c.querySelector('#rov-reset-btn')?.addEventListener('click', () => this.resetRun());
    c.querySelectorAll('[data-rmode]').forEach(b => b.addEventListener('click', () => {
      st.mode = b.dataset.rmode;
      this.render();
    }));
    c.querySelector('#rov-code')?.addEventListener('input', (e) => { st.jsCode = e.target.value; });
    c.querySelectorAll('[data-rr]').forEach(el => el.addEventListener('change', (e) => {
      const i = Number(el.dataset.rr);
      st.rules[i][el.dataset.rf] = el.dataset.rf === 'val' ? Number(e.target.value) : e.target.value;
    }));
  }
};
