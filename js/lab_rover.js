window.Adilou = window.Adilou || {};

window.Adilou.LabRover = {
  W: 640,
  H: 380,
  STEP_PX: 60,
  MAX_WAYPOINTS: 6,
  BIOMES: [
    { id: 'mars', name: 'Mars Ocre', emoji: '🔴', bg: '#7c2d12', grid: 'rgba(255,255,255,0.06)', crater: '#451a03', rim: '#c2410c', dust: '#fdba74' },
    { id: 'moon', name: 'Lune Sélène', emoji: '🌕', bg: '#334155', grid: 'rgba(255,255,255,0.05)', crater: '#1e293b', rim: '#64748b', dust: '#cbd5e1' },
    { id: 'europa', name: 'Europe Glacée', emoji: '🧊', bg: '#0c4a6e', grid: 'rgba(186,230,253,0.09)', crater: '#082f49', rim: '#38bdf8', dust: '#bae6fd' },
    { id: 'titan', name: 'Titan Émeraude', emoji: '🪐', bg: '#14532d', grid: 'rgba(187,247,208,0.07)', crater: '#052e16', rim: '#22c55e', dust: '#86efac' }
  ],

  ACTION_DEFS: {
    forward:      { icon: '⬆️', label: 'Avancer', hasParam: 'steps' },
    left:         { icon: '↩️', label: 'Gauche', hasParam: 'deg' },
    right:        { icon: '↪️', label: 'Droite', hasParam: 'deg' },
    goto_beacons: { icon: '🧭', label: 'Suivre balises 📍→🏁' },
    recharge:     { icon: '☀️', label: 'Recharger sur ☀️' }
  },
  REFLEX_DEFS: {
    avoid_left:  { icon: '🛡️', label: 'SI cratère devant → ↩️ Gauche' },
    avoid_right: { icon: '🛡️', label: 'SI cratère devant → ↪️ Droite' },
    follow_line: { icon: '🛡️', label: 'SI piste dorée → 🟡 Suivre' },
    auto_solar:  { icon: '🛡️', label: 'SI dans ☀️ (<80%) → 🔋 Charger' }
  },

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
    const numMod = num % 5;
    let start = { x: 70, y: rng.int(120, 260), angle: 0, battery: 100 };
    let goal = { x: 560, y: rng.int(110, 270), r: 27 };
    const obstacles = [];
    const solar = [];
    const crystals = [];
    let nightMode = false;
    let line = null;
    let maxTime = 24;
    let subtitle = 'Cap sur la Balise';
    let exampleProgram = [{ type: 'goto_beacons' }];
    let exampleReflexes = [];
    let exampleWaypoints = [];
    let defaultCode = `return { vitesse: 0.9, virage: Math.max(-0.8, Math.min(0.8, c.angleBalise / 40)) };`;

    // Vary course direction in chapters 2 & 3 so missions don't always run left->right
    if (num >= 11 && numMod === 3) {
      start = { x: 565, y: rng.int(110, 260), angle: Math.PI, battery: 100 };
      goal = { x: 75, y: rng.int(110, 270), r: 27 };
    } else if (num >= 11 && numMod === 4) {
      start = { x: rng.int(80, 150), y: 315, angle: -0.5, battery: 100 };
      goal = { x: rng.int(490, 565), y: 75, r: 27 };
    }

    if (num >= 21 && num % 2 === 0) nightMode = true;

    if (tier === 'gs_cp') {
      if (numMod === 1) {
        goal.y = start.y;
        subtitle = 'Ligne droite vers 🏁';
        exampleProgram = [{ type: 'forward', steps: 8 }];
        defaultCode = `return { vitesse: 0.95, virage: 0 };`;
      } else if (numMod === 2) {
        goal.y = start.y;
        subtitle = 'Évite le cratère';
        const ox = Math.round((start.x + goal.x) / 2);
        obstacles.push({ x: ox, y: start.y, r: 28 });
        exampleWaypoints = [{ x: ox, y: Math.max(60, start.y - 78) }];
        exampleReflexes = ['avoid_left'];
        defaultCode = `if (c.distDevant < 78) return { vitesse: 0.65, virage: -0.9 };\nreturn { vitesse: 0.9, virage: Math.max(-0.7, Math.min(0.7, c.angleBalise / 40)) };`;
      } else if (numMod === 3) {
        subtitle = 'Récolte le cristal 💎';
        crystals.push({ x: rng.int(240, 390), y: rng.int(100, 270) });
      } else if (numMod === 4) {
        subtitle = 'Montée diagonale';
        obstacles.push({ x: 320, y: 195, r: 26 });
        exampleReflexes = ['avoid_left'];
      } else {
        subtitle = 'Exploration nocturne 🔦';
        nightMode = true;
        obstacles.push({ x: 310, y: 190, r: 25 });
        exampleReflexes = ['avoid_left'];
      }
    } else if (numMod === 0 && (tier === 'cm1_cm2' || tier === '6e_5e' || tier === '4e_3e')) {
      subtitle = 'Suiveur de ligne dorée';
      line = [
        { x: start.x, y: start.y },
        { x: 200, y: rng.int(100, 150) },
        { x: 330, y: rng.int(220, 280) },
        { x: 455, y: rng.int(100, 160) },
        { x: goal.x, y: goal.y }
      ];
      exampleReflexes = ['follow_line'];
      defaultCode = `if (c.surLigne === -1) return { vitesse: 0.75, virage: -0.75 };\nif (c.surLigne === 1) return { vitesse: 0.75, virage: 0.75 };\nreturn { vitesse: 0.9, virage: Math.max(-0.5, Math.min(0.5, c.angleBalise / 48)) };`;
      maxTime = 28;
    } else if (numMod === 1) {
      subtitle = 'Mission Solaire & Cratères';
      start.battery = rng.int(38, 48);
      solar.push({ x: rng.int(180, 250), y: start.y, r: 46 });
      const ox = 345;
      obstacles.push({ x: ox, y: rng.int(100, 280), r: 26 });
      obstacles.push({ x: 445, y: rng.int(100, 280), r: 24 });
      exampleProgram = [{ type: 'recharge' }, { type: 'goto_beacons' }];
      exampleReflexes = ['auto_solar', 'avoid_left'];
      maxTime = 28;
      defaultCode = `if (c.dansSoleil && c.batterie < 80) return { vitesse: 0, virage: 0 };\nif (c.distDevant < 78) return { vitesse: 0.65, virage: -1 };\nreturn { vitesse: 0.95, virage: Math.max(-1, Math.min(1, c.angleBalise / 35)) };`;
    } else if (numMod === 2) {
      subtitle = 'Expédition Cristaux 💎';
      crystals.push({ x: 240, y: rng.int(90, 175) });
      if (num >= 12) crystals.push({ x: 400, y: rng.int(205, 290) });
      obstacles.push({ x: 320, y: 190, r: 26 });
      exampleReflexes = ['avoid_left'];
      maxTime = 28;
    } else if (numMod === 3) {
      subtitle = num >= 11 ? 'Mission Retour ⬅️' : 'Slalom des cratères';
      obstacles.push({ x: 230, y: rng.int(105, 275), r: 26 });
      obstacles.push({ x: 360, y: rng.int(105, 275), r: 26 });
      exampleReflexes = ['avoid_left'];
      maxTime = 26;
    } else {
      subtitle = tier === '4e_3e' ? 'Pilotage Auto Express' : (nightMode ? 'Tempête Nocturne 🔦' : 'Canyon Planétaire');
      const cCount = tier === '4e_3e' ? 3 : 2;
      for (let i = 0; i < cCount; i++) {
        const ox = 210 + i * 95;
        let oy = rng.int(90, 290);
        if (Math.hypot(ox - goal.x, oy - goal.y) < 75) oy = oy > 190 ? 105 : 275;
        if (Math.hypot(ox - start.x, oy - start.y) < 75) oy = oy > 190 ? 105 : 275;
        obstacles.push({ x: ox, y: oy, r: rng.int(24, 30) });
      }
      exampleReflexes = ['avoid_left'];
      maxTime = tier === '4e_3e' ? 24 : 28;
      defaultCode = `if (c.distDevant < 78) return { vitesse: 0.65, virage: -1 };\nif (c.distDroite < 48) return { vitesse: 0.8, virage: -0.7 };\nif (c.distGauche < 48) return { vitesse: 0.8, virage: 0.7 };\nreturn { vitesse: 0.98, virage: Math.max(-1, Math.min(1, c.angleBalise / 35)) };`;
    }

    const story = solar.length
      ? `Sur ${biome.name}, la batterie est faible (${start.battery}%) ! Empile des blocs (☀️ Recharger + 🧭 Suivre balises) ou pose des balises 📍 sur la planète pour atteindre 🏁.`
      : line
        ? `Sur ${biome.name}, empile le réflexe 🛡️ Suivre la ligne et le bloc 🧭 Suivre balises pour guider ton rover le long de la piste dorée jusqu’à 🏁 !`
        : obstacles.length > 0
          ? `Sur ${biome.name}, contourne les ${obstacles.length} cratère(s) : clique sur la planète pour poser des balises 📍 et/ou empile des blocs (🧭 + 🛡️ Esquiver) !`
          : `Sur ${biome.name}, programme ton rover en empilant des blocs ⬆️ Avancer (ou 🧭 Suivre balises 📍→🏁) pour rejoindre le drapeau 🏁 !`;

    const steps = solar.length
      ? ['Ajoute le bloc ☀️ Recharger (ou réflexe 🔋)', 'Empile 🧭 Suivre balises 📍→🏁', 'Pose des 📍 pour éviter les cratères puis ▶️ Lancer !']
      : line
        ? ['Ajoute le réflexe 🛡️ Suivre la ligne', 'Empile 🧭 Suivre balises 📍→🏁', 'Clique ▶️ Lancer !']
        : obstacles.length > 0
          ? ['Pose des balises 📍 autour des cratères', 'Empile 🧭 Suivre balises + 🛡️ Esquiver', 'Clique ▶️ Lancer !']
          : ['Clique ⬆️ Avancer dans la palette à droite', 'Règle le nombre de pas (ou empile plusieurs blocs)', 'Clique ▶️ Lancer !'];

    const hints = [
      solar.length
        ? 'Avec une batterie faible, le rover doit passer par ☀️ et s’y arrêter (bloc ☀️ Recharger ou réflexe 🛡️ SI dans ☀️).'
        : line
          ? 'Ajoute d’abord le bloc réflexe vert "SI piste dorée → Suivre", puis le bloc action "🧭 Suivre balises 📍→🏁".'
          : obstacles.length > 0
            ? 'Tu peux cliquer directement sur le terrain pour poser des balises 📍 numérotées afin de contourner les cratères, ou ajouter le réflexe 🛡️ Esquiver gauche !'
            : 'Empile un bloc ⬆️ Avancer (8 pas) ou clique sur 🧭 Suivre balises 📍→🏁 !',
      'Clique sur le bouton orange 💡 Exemple pour charger une pile de blocs (et des balises 📍) qui fonctionne !'
    ];

    return {
      id, tier, num, biome, title: `${numLbl} · ${biome.emoji} ${subtitle}`,
      desc: `${biome.name} : programme ton rover avec des blocs et des balises 📍 pour atteindre 🏁.`,
      story, steps, hints,
      start, goal, obstacles, solar, crystals, nightMode, line, maxTime,
      exampleProgram, exampleReflexes, exampleWaypoints, defaultCode
    };
  },

  // Compute sensors relative to next unreached waypoint (or final goal)
  computeSensorsFor(sim, mission) {
    const ray = (ang) => {
      for (let d = 8; d <= 180; d += 4) {
        const rx = sim.x + Math.cos(ang) * d, ry = sim.y + Math.sin(ang) * d;
        if (rx <= 6 || rx >= this.W - 6 || ry <= 6 || ry >= this.H - 6) return d;
        for (const o of mission.obstacles) if (Math.hypot(rx - o.x, ry - o.y) <= o.r) return d;
      }
      return 180;
    };
    const nextWp = (sim.waypoints || []).find(w => !w.reached);
    const target = nextWp || mission.goal;

    const toAngle = (tx, ty) => {
      let rel = (Math.atan2(ty - sim.y, tx - sim.x) - sim.angle) * (180 / Math.PI);
      while (rel > 180) rel -= 360;
      while (rel < -180) rel += 360;
      return rel;
    };
    let surLigne = null;
    if (mission.line) {
      const fx = sim.x + Math.cos(sim.angle) * 26, fy = sim.y + Math.sin(sim.angle) * 26;
      const dl = this.distToLine(fx - Math.sin(sim.angle) * 14, fy + Math.cos(sim.angle) * 14, mission.line);
      const dr = this.distToLine(fx + Math.sin(sim.angle) * 14, fy - Math.cos(sim.angle) * 14, mission.line);
      surLigne = Math.min(dl, dr) > 45 ? null : dl + 2 < dr ? 1 : dr + 2 < dl ? -1 : 0;
    }
    return {
      distDevant: Math.round(ray(sim.angle)),
      distGauche: Math.round(ray(sim.angle - 0.55)),
      distDroite: Math.round(ray(sim.angle + 0.55)),
      surLigne,
      angleBut: Math.round(toAngle(mission.goal.x, mission.goal.y)),
      angleBalise: Math.round(toAngle(target.x, target.y)),
      distBalise: Math.round(Math.hypot(target.x - sim.x, target.y - sim.y)),
      batterie: Math.round(sim.battery),
      dansSoleil: mission.solar.some(z => Math.hypot(sim.x - z.x, sim.y - z.y) <= z.r)
    };
  },

  evalBlocksStep(sim, mission, program, reflexes, c) {
    sim.activeReflex = null;

    // 1. Sensor reflexes interrupt gently when triggered
    for (const rId of reflexes) {
      if (rId === 'auto_solar' && c.dansSoleil && c.batterie < 80) {
        sim.activeReflex = rId;
        return { vitesse: 0, virage: 0 };
      }
      if (rId === 'avoid_left' && c.distDevant < 76) {
        sim.activeReflex = rId;
        return { vitesse: 0.6, virage: -0.98 };
      }
      if (rId === 'avoid_right' && c.distDevant < 76) {
        sim.activeReflex = rId;
        return { vitesse: 0.6, virage: 0.98 };
      }
      if (rId === 'follow_line' && c.surLigne !== null && c.surLigne !== 0) {
        sim.activeReflex = rId;
        return { vitesse: 0.78, virage: c.surLigne < 0 ? -0.78 : 0.78 };
      }
    }

    // 2. Sequential action stack
    if (!program.length) return { vitesse: 0, virage: 0 };
    if (sim.execIndex >= program.length) return { vitesse: 0, virage: 0 };

    const blk = program[sim.execIndex];
    if (blk.type === 'forward') {
      const targetPx = Math.max(1, Number(blk.steps) || 2) * this.STEP_PX;
      if (sim.execProgress >= targetPx) {
        sim.execIndex += 1; sim.execProgress = 0;
        return { vitesse: 0, virage: 0 };
      }
      return { vitesse: 0.92, virage: 0, trackDist: true };
    }
    if (blk.type === 'left' || blk.type === 'right') {
      const targetDeg = Math.max(5, Number(blk.deg) || 45);
      if (sim.execProgress >= targetDeg) {
        sim.execIndex += 1; sim.execProgress = 0;
        return { vitesse: 0, virage: 0 };
      }
      return { vitesse: 0.08, virage: blk.type === 'left' ? -1 : 1, trackDeg: true };
    }
    if (blk.type === 'recharge') {
      if (c.batterie >= 82 || mission.solar.length === 0) {
        sim.execIndex += 1; sim.execProgress = 0;
        return { vitesse: 0, virage: 0 };
      }
      if (c.dansSoleil) return { vitesse: 0, virage: 0 };
      const sz = mission.solar[0];
      let rel = (Math.atan2(sz.y - sim.y, sz.x - sim.x) - sim.angle) * (180 / Math.PI);
      while (rel > 180) rel -= 360; while (rel < -180) rel += 360;
      return { vitesse: 0.85, virage: Math.max(-0.9, Math.min(0.9, rel / 38)) };
    }
    // goto_beacons: steer reliably toward active waypoint (or final goal)
    const speedTurn = Math.abs(c.angleBalise) > 40 ? 0.55 : 0.95;
    if (c.distBalise > 70) {
      if (c.distDroite < 38 && Math.abs(c.angleBalise) < 55) return { vitesse: 0.72, virage: -0.78 };
      if (c.distGauche < 38 && Math.abs(c.angleBalise) < 55) return { vitesse: 0.72, virage: 0.78 };
    }
    return { vitesse: c.distBalise < 65 && Math.abs(c.angleBalise) > 35 ? 0.45 : speedTurn, virage: Math.max(-1, Math.min(1, c.angleBalise / 28)) };
  },

  headlessTestBlocks(mission) {
    const sim = {
      x: mission.start.x, y: mission.start.y, angle: mission.start.angle, battery: mission.start.battery,
      waypoints: (mission.exampleWaypoints || []).map(w => ({ x: w.x, y: w.y, reached: false })),
      execIndex: 0, execProgress: 0, activeReflex: null
    };
    const dt = 0.08;
    for (let t = 0; t < mission.maxTime; t += dt) {
      const c = this.computeSensorsFor(sim, mission);
      const ctrl = this.evalBlocksStep(sim, mission, mission.exampleProgram, mission.exampleReflexes, c);
      if (c.dansSoleil && ctrl.vitesse < 0.1) sim.battery = Math.min(100, sim.battery + dt * 28);
      else if (sim.battery > 0) {
        const dAng = ctrl.virage * 2.6 * dt;
        sim.angle += dAng;
        if (ctrl.trackDeg) sim.execProgress += Math.abs(dAng) * (180 / Math.PI);
        const step = ctrl.vitesse * 115 * dt;
        const nx = sim.x + Math.cos(sim.angle) * step;
        const ny = sim.y + Math.sin(sim.angle) * step;
        let hit = nx < 14 || nx > this.W - 14 || ny < 14 || ny > this.H - 14;
        for (const o of mission.obstacles) if (Math.hypot(nx - o.x, ny - o.y) <= o.r + 12) hit = true;
        if (!hit) {
          sim.x = nx; sim.y = ny;
          if (ctrl.trackDist) sim.execProgress += step;
        }
        sim.battery = Math.max(0, sim.battery - (ctrl.vitesse * 5.2 + 0.5) * dt);
      } else return false;
      sim.waypoints.forEach(w => { if (!w.reached && Math.hypot(sim.x - w.x, sim.y - w.y) <= 28) w.reached = true; });
      if (Math.hypot(sim.x - mission.goal.x, sim.y - mission.goal.y) <= mission.goal.r + 10) return true;
    }
    return false;
  },

  headlessTest(mission) {
    return this.headlessTestBlocks(mission);
  },

  generateMission(tier, num, customSeed = null) {
    const id = customSeed !== null ? `rov_${tier}_rand_${customSeed % 99999}` : `rov_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Défi aléatoire' : `Mission ${num}/30`;
    for (let attempt = 0; attempt < 8; attempt++) {
      const seedStr = customSeed !== null ? `rov_r_${customSeed}_${attempt}` : `rov_${tier}_${num}_${attempt}`;
      const m = this.buildCandidate(tier, num, seedStr, id, numLbl);
      if (this.headlessTestBlocks(m)) return m;
    }
    const safe = this.buildCandidate('gs_cp', 1, `rov_safe_${num}`, id, numLbl);
    safe.tier = tier;
    return safe;
  },

  generateJsFromBlocks(program, reflexes) {
    const lines = [];
    if (reflexes.includes('auto_solar')) lines.push(`if (c.dansSoleil && c.batterie < 80) return { vitesse: 0, virage: 0 };`);
    if (reflexes.includes('avoid_left')) lines.push(`if (c.distDevant < 76) return { vitesse: 0.6, virage: -0.98 };`);
    if (reflexes.includes('avoid_right')) lines.push(`if (c.distDevant < 76) return { vitesse: 0.6, virage: 0.98 };`);
    if (reflexes.includes('follow_line')) lines.push(`if (c.surLigne === -1) return { vitesse: 0.78, virage: -0.78 };\nif (c.surLigne === 1) return { vitesse: 0.78, virage: 0.78 };`);
    if (program.some(b => b.type === 'goto_beacons')) {
      lines.push(`// Direction vers la prochaine balise 📍 (ou 🏁)`);
      lines.push(`return { vitesse: 0.95, virage: Math.max(-1, Math.min(1, c.angleBalise / 36)) };`);
    } else if (program.some(b => b.type === 'forward')) {
      lines.push(`// Exécution séquentielle de ${program.length} bloc(s) d’action`);
      lines.push(`return { vitesse: 0.92, virage: 0 };`);
    } else {
      lines.push(`return { vitesse: 0, virage: 0 };`);
    }
    return lines.join('\n');
  },

  createState(missionNum = 1, tier = null, customSeed = null) {
    const t = tier || this.getTier();
    const m = this.generateMission(t, missionNum, customSeed);
    return {
      tier: t, missionNum, customSeed, mission: m,
      mode: 'blocks', // ALWAYS start with empty interactive blocks!
      program: [],
      reflexes: [],
      waypoints: [],
      moveMode: false,
      eraseMode: false,
      jsCode: `// Écris ton propre pilotage pour le rover !\n// Capteurs : c.distDevant, c.distGauche, c.distDroite, c.angleBalise, c.surLigne, c.batterie, c.dansSoleil\nreturn { vitesse: 0, virage: 0 };`,
      jsError: '',
      x: m.start.x, y: m.start.y, angle: m.start.angle, battery: m.start.battery,
      time: 0, running: false, won: false,
      execIndex: 0, execProgress: 0, activeReflex: null,
      hitCraterIdx: -1,
      hitFlashUntil: 0,
      trail: [{ x: m.start.x, y: m.start.y }],
      sensors: { distDevant: 180, distGauche: 180, distDroite: 180, surLigne: null, angleBut: 0, angleBalise: 0, distBalise: 490, batterie: m.start.battery, dansSoleil: false },
      statusMsg: '🧩 Empile des blocs à droite (ou pose des balises 📍 sur la planète) puis clique ▶️ Lancer !'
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
    const st = this.state;
    st.sensors = this.computeSensorsFor(st, st.mission);
  },

  evalControl() {
    const st = this.state;
    if (st.mode === 'blocks') {
      return this.evalBlocksStep(st, st.mission, st.program, st.reflexes, st.sensors);
    }
    try {
      const out = (new Function('c', st.jsCode))(st.sensors) || {};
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

    if (st.sensors.dansSoleil && ctrl.vitesse < 0.1 && (st.activeReflex === 'auto_solar' || st.program[st.execIndex]?.type === 'recharge')) {
      st.battery = Math.min(100, st.battery + dt * 28);
      if (Math.random() < 0.35) this.particles.push({ x: st.x + (Math.random() - 0.5) * 20, y: st.y + (Math.random() - 0.5) * 20, vx: 0, vy: -35, r: 3, color: '#4ade80', life: 0.5 });
    } else if (st.battery > 0) {
      const dAng = ctrl.virage * 2.6 * dt;
      st.angle += dAng;
      if (ctrl.trackDeg) st.execProgress += Math.abs(dAng) * (180 / Math.PI);
      const step = ctrl.vitesse * 115 * dt;
      const nx = st.x + Math.cos(st.angle) * step;
      const ny = st.y + Math.sin(st.angle) * step;
      let hit = nx < 14 || nx > this.W - 14 || ny < 14 || ny > this.H - 14;
      for (const o of st.mission.obstacles) if (Math.hypot(nx - o.x, ny - o.y) <= o.r + 12) hit = true;
      if (!hit) {
        st.x = nx; st.y = ny;
        if (ctrl.trackDist) st.execProgress += step;
        if (step > 0.2) {
          st.trail.push({ x: st.x, y: st.y });
          if (st.trail.length > 220) st.trail.shift();
          if (Math.random() < 0.4) {
            this.particles.push({ x: st.x - Math.cos(st.angle) * 14, y: st.y - Math.sin(st.angle) * 14, vx: (Math.random() - 0.5) * 16, vy: (Math.random() - 0.5) * 16, r: 2.5 + Math.random() * 2, color: st.mission.biome.dust, life: 0.4 });
          }
        }
      } else {
        let hitIdx = -1;
        st.mission.obstacles.forEach((o, oi) => { if (Math.hypot(nx - o.x, ny - o.y) <= o.r + 14) hitIdx = oi; });
        st.hitCraterIdx = hitIdx;
        st.hitFlashUntil = this.animTime + 1.2;
        this.particles.push({ x: nx, y: ny, vx: (Math.random() - 0.5) * 60, vy: (Math.random() - 0.5) * 60, r: 3, color: '#ef4444', life: 0.35 });
        st.statusMsg = '💥 Choc contre un cratère ! Pose une balise 📍 pour le contourner ou ajoute 🛡️ Esquive G.';
      }
      st.battery = Math.max(0, st.battery - (ctrl.vitesse * 5.2 + 0.5) * dt);
    } else {
      st.running = false;
      st.statusMsg = '🪫 Batterie vide ! Passe par la zone ☀️ avec le bloc ☀️ Recharger.';
    }

    // Check waypoints reached
    st.waypoints.forEach((w, idx) => {
      if (!w.reached && Math.hypot(st.x - w.x, st.y - w.y) <= 32) {
        w.reached = true;
        window.Adilou.Audio?.playPop();
        for (let i = 0; i < 10; i++) {
          const a = Math.random() * Math.PI * 2;
          this.particles.push({ x: w.x, y: w.y, vx: Math.cos(a) * 60, vy: Math.sin(a) * 60, r: 3, color: '#4ade80', life: 0.5 });
        }
        st.statusMsg = `📍 Balise ${idx + 1} atteinte ! En route vers la suivante…`;
      }
    });

    st.time += dt;
    if (Math.hypot(st.x - st.mission.goal.x, st.y - st.mission.goal.y) <= st.mission.goal.r + 10) {
      st.won = true; st.running = false;
      for (let i = 0; i < 20; i++) {
        const a = Math.random() * Math.PI * 2;
        this.particles.push({ x: st.x, y: st.y, vx: Math.cos(a) * 90, vy: Math.sin(a) * 90, r: 3.5, color: '#fde047', life: 0.8 });
      }
      const res = window.Adilou.Lab.award(st.mission.id, 'rover', 25, 1);
      st.lastRewardText = res.isFirstTime ? `+${res.stars} ⭐ • +${res.coins} ☀️` : 'Mode entraînement';
      st.statusMsg = res.isFirstTime ? `🎉 Bravo ! Balise 🏁 atteinte en ${st.time.toFixed(1)}s ! +${res.stars} ⭐ +${res.coins} ☀️` : `✅ Balise 🏁 atteinte en ${st.time.toFixed(1)}s ! (Entraînement)`;
      this.render();
      return;
    } else if (st.time >= st.mission.maxTime) {
      st.running = false;
      st.statusMsg = `⏱️ Temps écoulé (${st.mission.maxTime}s). Ajuste tes blocs ou tes balises 📍 !`;
    } else if (st.mode === 'blocks' && st.program.length > 0 && st.execIndex >= st.program.length && !st.activeReflex) {
      st.running = false;
      st.statusMsg = '⏹️ Fin des blocs ! Ajoute d’autres blocs (ou 🧭 Suivre balises 📍→🏁) pour atteindre 🏁.';
    }
    this.computeSensors();
    this.syncUI();
  },

  resetRun() {
    const st = this.state, m = st.mission;
    st.running = false; st.x = m.start.x; st.y = m.start.y; st.angle = m.start.angle;
    st.battery = m.start.battery; st.time = 0; st.won = false;
    st.execIndex = 0; st.execProgress = 0; st.activeReflex = null;
    st.waypoints.forEach(w => { w.reached = false; });
    st.trail = [{ x: st.x, y: st.y }]; this.particles = [];
    st.statusMsg = 'Prêt au départ !';
    this.computeSensors(); this.syncUI();
  },

  toggleWaypointAt(px, py) {
    const st = this.state;
    const hitIdx = st.waypoints.findIndex(w => Math.hypot(w.x - px, w.y - py) <= 24);
    if (hitIdx >= 0) {
      st.waypoints.splice(hitIdx, 1);
      window.Adilou.Audio?.playPop();
      st.statusMsg = `Balise retirée (${st.waypoints.length}/${this.MAX_WAYPOINTS}).`;
      this.syncUI();
      return;
    }
    if (st.waypoints.length >= this.MAX_WAYPOINTS) {
      window.Adilou.App?.toast(`Maximum ${this.MAX_WAYPOINTS} balises sur le terrain ! Clique une balise pour l’enlever.`);
      return;
    }
    const inCrater = st.mission.obstacles.some(o => Math.hypot(o.x - px, o.y - py) <= o.r + 10);
    if (inCrater) {
      window.Adilou.App?.toast('Impossible de poser une balise dans un cratère !');
      return;
    }
    st.waypoints.push({ x: Math.round(px), y: Math.round(py), reached: false });
    let autoMsg = '';
    if (st.mode === 'blocks' && !st.program.some(b => b.type === 'goto_beacons')) {
      st.program.push({ type: 'goto_beacons' });
      autoMsg = ' Bloc 🧭 Suivre 📍→🏁 ajouté automatiquement !';
    }
    window.Adilou.Audio?.playPop();
    st.statusMsg = `📍 Balise ${st.waypoints.length} posée !${autoMsg}`;
    this.render();
  },

  syncUI() {
    const c = this.container; if (!c) return;
    const st = this.state, s = st.sensors;
    const elRun = c.querySelector('#rov-run-btn'); if (elRun) elRun.textContent = st.running ? '⏸️ Pause' : '▶️ Lancer';
    const elSt = c.querySelector('#rov-status'); if (elSt) elSt.textContent = st.statusMsg;
    const elTel = c.querySelector('#rov-telemetry');
    if (elTel) elTel.innerHTML = `<span>📏 Devant : <strong>${s.distDevant}</strong></span><span>↖️ Gauche : <strong>${s.distGauche}</strong></span><span>↗️ Droite : <strong>${s.distDroite}</strong></span><span>📍 Balises : <strong>${st.waypoints.filter(w => !w.reached).length}</strong></span><span>🔋 Batterie : <strong>${s.batterie}%</strong></span><span>⏱️ Temps : <strong>${st.time.toFixed(1)}s</strong></span>`;
    c.querySelectorAll('.rov-block.action').forEach((el, idx) => {
      el.classList.toggle('active', st.running && st.mode === 'blocks' && idx === st.execIndex);
    });
    c.querySelectorAll('.rov-block.reflex').forEach((el) => {
      el.classList.toggle('active', st.running && el.dataset.reflexId === st.activeReflex);
    });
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
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 8; ctx.setLineDash([4, 6]); ctx.stroke(); ctx.setLineDash([]);
    }

    // Craters (highlight colliding crater in bright red)
    m.obstacles.forEach((o, oi) => {
      const hitFlash = oi === st.hitCraterIdx && this.animTime < st.hitFlashUntil;
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fillStyle = hitFlash ? '#991b1b' : b.crater; ctx.fill();
      ctx.strokeStyle = hitFlash ? '#fde047' : b.rim; ctx.lineWidth = hitFlash ? 5 : 4; ctx.stroke();
      ctx.beginPath(); ctx.arc(o.x - o.r * 0.2, o.y - o.r * 0.2, o.r * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
    });

    // Predicted sequential block trajectory (dashed amber) before running
    if (!st.running && st.mode === 'blocks' && st.program.length > 0 && !st.program.some(bl => bl.type === 'goto_beacons')) {
      let px = st.x, py = st.y, pa = st.angle;
      ctx.beginPath(); ctx.moveTo(px, py);
      st.program.forEach(bl => {
        if (bl.type === 'forward') {
          const d = Math.max(1, Number(bl.steps) || 2) * this.STEP_PX;
          px += Math.cos(pa) * d; py += Math.sin(pa) * d;
          ctx.lineTo(px, py);
        } else if (bl.type === 'left') pa -= (Number(bl.deg) || 45) * (Math.PI / 180);
        else if (bl.type === 'right') pa += (Number(bl.deg) || 45) * (Math.PI / 180);
      });
      ctx.strokeStyle = 'rgba(250,204,21,0.72)'; ctx.lineWidth = 3; ctx.setLineDash([7, 6]); ctx.stroke(); ctx.setLineDash([]);
    }

    // Planned beacon path (dashed cyan)
    const pendingWps = st.waypoints.filter(w => !w.reached);
    if (pendingWps.length > 0) {
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      pendingWps.forEach(w => ctx.lineTo(w.x, w.y));
      ctx.lineTo(m.goal.x, m.goal.y);
      ctx.strokeStyle = 'rgba(56,189,248,0.65)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw waypoints
    st.waypoints.forEach((w, idx) => {
      ctx.beginPath();
      ctx.arc(w.x, w.y, 15, 0, Math.PI * 2);
      ctx.fillStyle = w.reached ? 'rgba(34,197,94,0.85)' : 'rgba(14,165,233,0.9)';
      ctx.fill();
      ctx.strokeStyle = w.reached ? '#bbf7d0' : '#bae6fd';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(w.reached ? '✓' : String(idx + 1), w.x, w.y + 4);
      if (st.eraseMode) {
        const bx = w.x + 13, by = w.y - 13;
        ctx.beginPath(); ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
        ctx.fillStyle = '#dc2626'; ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 9.5px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('✕', bx, by + 3.5);
      }
    });

    // Collectible crystals
    (m.crystals || []).forEach(cr => {
      const pulse = 1 + Math.sin(this.animTime * 5) * 0.12;
      ctx.save(); ctx.translate(cr.x, cr.y); ctx.scale(pulse, pulse);
      ctx.font = '20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('💎', 0, 7);
      ctx.restore();
    });

    // Night/storm headlamp overlay
    if (m.nightMode) {
      ctx.save();
      ctx.fillStyle = 'rgba(2,6,23,0.46)';
      ctx.fillRect(0, 0, this.W, this.H);
      const rg = ctx.createRadialGradient(st.x, st.y, 18, st.x, st.y, 150);
      rg.addColorStop(0, 'rgba(254,240,138,0.38)');
      rg.addColorStop(1, 'rgba(254,240,138,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(st.x, st.y, 150, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Goal beacon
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

    // 6-wheel rover
    ctx.save(); ctx.translate(st.x, st.y); ctx.rotate(st.angle);
    ctx.fillStyle = 'rgba(254,240,138,0.14)';
    ctx.beginPath(); ctx.moveTo(14, -5); ctx.lineTo(68, -22); ctx.lineTo(68, 22); ctx.lineTo(14, 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0f172a';
    [-12, -2, 8].forEach(wx => { ctx.fillRect(wx, -14, 7, 5); ctx.fillRect(wx, 9, 7, 5); });
    ctx.fillStyle = '#0ea5e9'; ctx.fillRect(-14, -10, 28, 20);
    ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 2; ctx.strokeRect(-14, -10, 28, 20);
    ctx.fillStyle = st.sensors.dansSoleil ? '#4ade80' : '#1d4ed8'; ctx.fillRect(-10, -6, 12, 12);
    ctx.fillStyle = '#facc15'; ctx.fillRect(7, -5, 7, 10);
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

    const actionStackHtml = st.program.length === 0
      ? '<div class="rov-empty-stack">Clique un bloc ci-dessus pour construire ton programme !</div>'
      : st.program.map((blk, i) => {
          const def = this.ACTION_DEFS[blk.type] || { icon: '•', label: blk.type };
          let paramHtml = '';
          if (def.hasParam === 'steps') {
            paramHtml = `<select class="fac-select" data-p-idx="${i}" data-p-field="steps">${[1,2,3,4,5,6,7,8].map(v => `<option value="${v}" ${(blk.steps || 2) === v ? 'selected' : ''}>${v} pas</option>`).join('')}</select>`;
          } else if (def.hasParam === 'deg') {
            paramHtml = `<select class="fac-select" data-p-idx="${i}" data-p-field="deg">${[15,30,45,60,90].map(v => `<option value="${v}" ${(blk.deg || 45) === v ? 'selected' : ''}>${v}°</option>`).join('')}</select>`;
          }
          return `
            <div class="rov-block action ${st.running && i === st.execIndex ? 'active' : ''}">
              <span>${def.icon} ${def.label}</span>
              ${paramHtml}
              <div class="rov-block-btns">
                <button type="button" class="lab-mini-btn" data-p-up="${i}" title="Monter">▲</button>
                <button type="button" class="lab-mini-btn" data-p-dn="${i}" title="Descendre">▼</button>
                <button type="button" class="lab-mini-btn danger" data-p-del="${i}" title="Supprimer">✕</button>
              </div>
            </div>`;
        }).join('');

    const reflexStackHtml = st.reflexes.length === 0
      ? '<div class="rov-empty-stack">Aucun réflexe capteur ajouté (optionnel).</div>'
      : st.reflexes.map((rId, i) => {
          const def = this.REFLEX_DEFS[rId] || { icon: '🛡️', label: rId };
          return `
            <div class="rov-block reflex ${st.running && st.activeReflex === rId ? 'active' : ''}" data-reflex-id="${rId}">
              <span>${def.icon} ${def.label}</span>
              <button type="button" class="lab-mini-btn danger" data-r-del="${i}" title="Supprimer">✕</button>
            </div>`;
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
          chapter: window.Adilou.Lab.getChapterLabel(st.missionNum),
          realLife: window.Adilou.Lab.REAL_LIFE.rover,
          story: st.mission.story || st.mission.desc,
          steps: st.mission.steps || [],
          hints: st.mission.hints || [],
          done: completed.includes(st.mission.id),
          rewardCoins: 25,
          rewardStars: 1
        })}
        ${st.won ? window.Adilou.Lab.renderVictoryCard({
          rewardText: st.lastRewardText || '',
          lesson: st.waypoints.length ? 'Les balises 📍 guident ton rover étape par étape : c’est un trajet par points de passage (waypoints).' : (st.reflexes.length ? 'Les réflexes capteur permettent au rover de réagir tout seul aux obstacles !' : 'Un programme exécute chaque bloc dans l’ordre exact de la pile.'),
          hasNext: st.missionNum < 30
        }) : ''}
        <div class="lab-split">
          <div class="lab-canvas-col">
            <div class="rov-wp-hint">📍 Clique la planète pour poser jusqu’à ${this.MAX_WAYPOINTS} balises, glisse une balise pour la déplacer, ou active 🗑️ Gomme pour supprimer une seule balise !</div>
            <div class="lab-toolbar">
              <button type="button" class="lab-tool-btn bb-move-btn ${st.moveMode ? 'active' : ''}" id="rov-move-btn">${st.moveMode ? '✋ Déplacer ON' : '✋ Déplacer'}</button>
              <button type="button" class="lab-tool-btn fac-erase-btn ${st.eraseMode ? 'active' : ''}" id="rov-erase-btn">${st.eraseMode ? '🗑️ Gomme ON' : '🗑️ Gomme'}</button>
              <button type="button" class="btn btn-cream" id="rov-clear-wp-btn" style="min-height:38px;padding:4px 12px;">🧹 Tout vider (${st.waypoints.length})</button>
            </div>
            <canvas id="rov-canvas" width="640" height="380" class="lab-canvas" style="cursor:${st.eraseMode ? 'not-allowed' : st.moveMode ? 'grab' : 'crosshair'};touch-action:none;"></canvas>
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
              <button type="button" class="lab-subtab ${st.mode === 'blocks' ? 'active' : ''}" data-rmode="blocks">🧩 Blocs à empiler</button>
              <button type="button" class="lab-subtab ${st.mode === 'js' ? 'active' : ''}" data-rmode="js">💻 Pilotage Auto (JS)</button>
            </div>
            ${st.mode === 'blocks' ? `
              <div class="lab-code-panel">
                <div class="lab-panel-label">➕ Ajouter un bloc d’action :</div>
                <div class="rov-palette">
                  <button type="button" class="rov-pal-btn action" data-add-act="forward">⬆️ Avancer</button>
                  <button type="button" class="rov-pal-btn action" data-add-act="left">↩️ Gauche</button>
                  <button type="button" class="rov-pal-btn action" data-add-act="right">↪️ Droite</button>
                  <button type="button" class="rov-pal-btn action" data-add-act="goto_beacons">🧭 Suivre 📍→🏁</button>
                  <button type="button" class="rov-pal-btn action" data-add-act="recharge">☀️ Recharger</button>
                </div>
                <div class="lab-panel-label" style="margin-top:8px;">📋 Mon programme (exécuté dans l’ordre) :</div>
                <div class="rov-stack">${actionStackHtml}</div>

                <div class="lab-panel-label" style="margin-top:10px;">🛡️ Ajouter un réflexe capteur (permanent) :</div>
                <div class="rov-palette">
                  <button type="button" class="rov-pal-btn reflex" data-add-ref="avoid_left">↩️ Esquive G</button>
                  <button type="button" class="rov-pal-btn reflex" data-add-ref="avoid_right">↪️ Esquive D</button>
                  <button type="button" class="rov-pal-btn reflex" data-add-ref="follow_line">🟡 Ligne</button>
                  <button type="button" class="rov-pal-btn reflex" data-add-ref="auto_solar">🔋 Auto-☀️ </button>
                </div>
                <div class="rov-stack">${reflexStackHtml}</div>

                <div class="lab-panel-label" style="margin-top:8px;">Miroir Code JS généré :</div>
                <pre class="lab-code-mirror">${this.generateJsFromBlocks(st.program, st.reflexes)}</pre>
              </div>
            ` : `
              <div class="lab-code-panel">
                <div class="lab-panel-label">function pilotage(c)</div>
                <textarea id="rov-code" class="lab-code-editor" rows="9" spellcheck="false">${st.jsCode}</textarea>
                <div class="lab-muted">Capteurs : <code>c.distDevant</code>, <code>c.distGauche</code>, <code>c.distDroite</code>, <code>c.angleBalise</code>, <code>c.distBalise</code>, <code>c.surLigne</code>, <code>c.batterie</code>, <code>c.dansSoleil</code>.</div>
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

    const syncWpBtn = () => {
      const wpBtn = c.querySelector('#rov-clear-wp-btn');
      if (wpBtn) wpBtn.textContent = `🧹 Tout vider (${st.waypoints.length})`;
    };
    const syncModeBtns = () => {
      const mv = c.querySelector('#rov-move-btn');
      if (mv) { mv.classList.toggle('active', st.moveMode); mv.textContent = st.moveMode ? '✋ Déplacer ON' : '✋ Déplacer'; }
      const er = c.querySelector('#rov-erase-btn');
      if (er) { er.classList.toggle('active', st.eraseMode); er.textContent = st.eraseMode ? '🗑️ Gomme ON' : '🗑️ Gomme'; }
      if (this.canvas) this.canvas.style.cursor = st.eraseMode ? 'not-allowed' : st.moveMode ? 'grab' : 'crosshair';
    };

    c.querySelector('#rov-move-btn')?.addEventListener('click', () => {
      st.moveMode = !st.moveMode;
      if (st.moveMode) st.eraseMode = false;
      window.Adilou.Audio?.playPop();
      syncModeBtns();
      st.statusMsg = st.moveMode ? '✋ Mode Déplacer ON : glisse une balise 📍 pour la repositionner.' : 'Mode Déplacer désactivé.';
      this.syncUI();
    });
    c.querySelector('#rov-erase-btn')?.addEventListener('click', () => {
      st.eraseMode = !st.eraseMode;
      if (st.eraseMode) st.moveMode = false;
      window.Adilou.Audio?.playPop();
      syncModeBtns();
      st.statusMsg = st.eraseMode ? '🗑️ Gomme ON : clique une balise 📍 pour la supprimer.' : 'Mode Gomme désactivé.';
      this.syncUI();
    });

    if (this.canvas) {
      let dragWpIdx = -1;
      const toPt = (e) => {
        const rect = this.canvas.getBoundingClientRect();
        return {
          x: Math.max(18, Math.min(this.W - 18, (e.clientX - rect.left) / rect.width * this.W)),
          y: Math.max(18, Math.min(this.H - 18, (e.clientY - rect.top) / rect.height * this.H))
        };
      };
      this.canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const pt = toPt(e);
        const hitIdx = st.waypoints.findIndex(w => Math.hypot(w.x - pt.x, w.y - pt.y) <= 22);
        if (st.eraseMode) {
          if (hitIdx >= 0) {
            st.waypoints.splice(hitIdx, 1);
            window.Adilou.Audio?.playPop();
            st.statusMsg = `🗑️ Balise supprimée (${st.waypoints.length}/${this.MAX_WAYPOINTS}). Clique Gomme pour arrêter.`;
            syncWpBtn();
            this.syncUI();
          }
          return;
        }
        if (hitIdx >= 0) {
          dragWpIdx = hitIdx;
          this.canvas.setPointerCapture(e.pointerId);
          this.canvas.style.cursor = 'grabbing';
          return;
        }
        if (!st.moveMode) {
          this.toggleWaypointAt(pt.x, pt.y);
          syncWpBtn();
        }
      });
      this.canvas.addEventListener('pointermove', (e) => {
        if (dragWpIdx < 0) return;
        const pt = toPt(e);
        const wp = st.waypoints[dragWpIdx];
        if (wp) {
          wp.x = Math.round(pt.x);
          wp.y = Math.round(pt.y);
          wp.reached = false;
        }
      });
      const endDrag = () => {
        if (dragWpIdx >= 0) {
          dragWpIdx = -1;
          syncModeBtns();
          st.statusMsg = '📍 Balise déplacée !';
          this.syncUI();
        }
      };
      this.canvas.addEventListener('pointerup', endDrag);
      this.canvas.addEventListener('pointercancel', endDrag);
    }

    c.querySelector('#rov-mission-sel')?.addEventListener('change', (e) => { this.state = this.createState(Number(e.target.value), st.tier, null); this.computeSensors(); this.render(); });
    c.querySelector('#rov-rand-btn')?.addEventListener('click', () => { this.state = this.createState(1, st.tier, Date.now() & 0xffffff); this.computeSensors(); this.render(); });
    c.querySelector('#lab-next-mission-btn')?.addEventListener('click', () => {
      this.state = this.createState(Math.min(30, st.missionNum + 1), st.tier, null);
      this.computeSensors(); this.render();
    });
    c.querySelector('#rov-run-btn')?.addEventListener('click', () => {
      if (st.running) { st.running = false; this.syncUI(); return; }
      if (st.mode === 'blocks' && st.program.length === 0 && st.waypoints.length > 0) {
        st.program.push({ type: 'goto_beacons' });
        st.statusMsg = '🧭 Bloc Suivre balises 📍→🏁 ajouté automatiquement !';
        this.render();
      }
      if (st.mode === 'blocks' && st.program.length === 0 && st.reflexes.length === 0) {
        window.Adilou.Audio?.playError();
        st.statusMsg = '🧩 Empile au moins un bloc (ou pose une balise 📍 sur la planète) avant de lancer !';
        this.syncUI();
        return;
      }
      if (st.won || st.time >= st.mission.maxTime || st.execIndex >= Math.max(1, st.program.length)) this.resetRun();
      st.running = true; st.statusMsg = '🤖 Rover en mission…'; this.syncUI();
    });
    c.querySelector('#rov-step-btn')?.addEventListener('click', () => { st.running = false; this.stepPhysics(0.14); });
    c.querySelector('#rov-reset-btn')?.addEventListener('click', () => this.resetRun());
    c.querySelector('#rov-clear-wp-btn')?.addEventListener('click', () => { st.waypoints = []; window.Adilou.Audio?.playPop(); this.render(); });
    c.querySelector('#rov-hint-btn')?.addEventListener('click', () => {
      st.program = JSON.parse(JSON.stringify(st.mission.exampleProgram || []));
      st.reflexes = (st.mission.exampleReflexes || []).slice();
      st.waypoints = (st.mission.exampleWaypoints || []).map(w => ({ x: w.x, y: w.y, reached: false }));
      st.jsCode = st.mission.defaultCode;
      this.resetRun();
      st.statusMsg = '💡 Exemple chargé (blocs + balises 📍) ! Clique ▶️ Lancer pour observer.';
      this.render();
    });

    c.querySelectorAll('[data-rmode]').forEach(b => b.addEventListener('click', () => { st.mode = b.dataset.rmode; this.render(); }));
    c.querySelector('#rov-code')?.addEventListener('input', (e) => { st.jsCode = e.target.value; });

    // Block palette actions
    c.querySelectorAll('[data-add-act]').forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.addAct;
      st.program.push(t === 'forward' ? { type: 'forward', steps: 2 } : (t === 'left' || t === 'right') ? { type: t, deg: 45 } : { type: t });
      window.Adilou.Audio?.playPop();
      this.render();
    }));
    c.querySelectorAll('[data-add-ref]').forEach(b => b.addEventListener('click', () => {
      const rId = b.dataset.addRef;
      if (!st.reflexes.includes(rId)) st.reflexes.push(rId);
      window.Adilou.Audio?.playPop();
      this.render();
    }));

    // Stack controls
    c.querySelectorAll('[data-p-idx]').forEach(sel => sel.addEventListener('change', (e) => {
      st.program[Number(sel.dataset.pIdx)][sel.dataset.pField] = Number(e.target.value);
    }));
    c.querySelectorAll('[data-p-up]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.pUp);
      if (i > 0) { [st.program[i - 1], st.program[i]] = [st.program[i], st.program[i - 1]]; this.render(); }
    }));
    c.querySelectorAll('[data-p-dn]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.pDn);
      if (i < st.program.length - 1) { [st.program[i], st.program[i + 1]] = [st.program[i + 1], st.program[i]]; this.render(); }
    }));
    c.querySelectorAll('[data-p-del]').forEach(b => b.addEventListener('click', () => {
      st.program.splice(Number(b.dataset.pDel), 1); this.render();
    }));
    c.querySelectorAll('[data-r-del]').forEach(b => b.addEventListener('click', () => {
      st.reflexes.splice(Number(b.dataset.rDel), 1); this.render();
    }));
  }
};
