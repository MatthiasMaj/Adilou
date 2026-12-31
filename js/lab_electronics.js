window.Adilou = window.Adilou || {};

window.Adilou.LabElectronics = {
  tab: 'breadboard', // 'breadboard' | 'logic' | 'mcu'
  container: null,
  mcuTimer: null,
  rafId: null,
  animTime: 0,
  lastFrameAt: 0,

  BB_COLS: 8,
  BB_ROWS: 5,
  BB_PLUS: { x: 0, y: 1 },
  BB_MINUS: { x: 0, y: 3 },

  MCU_ICONS: {
    blank: '0000000000000000000000000',
    ok:    '0000000001000100101000100',
    alert: '0010000100001000000000100',
    heart: '0101011111111110111000100',
    arrow: '0010001110101010010000100',
    hot:   '1010101010101010101010101',
    cold:  '0010010101011101010100100'
  },

  bbState: { tier: null, missionNum: 1, customSeed: null, mission: null, tool: 'wire', light: 50, grid: {} },
  logicState: { tier: null, missionNum: 1, customSeed: null, mission: null, inputs: { A: 0, B: 0, C: 0 }, gates: { G1: 'AND', G2: 'AND', G3: 'AND' }, binA: 5, binB: 4, binTarget: 9 },
  mcuState: {
    tier: null, missionNum: 1, customSeed: null, mission: null, mode: 'blocks',
    code: '', dist: 45, temp: 22, btnA: false, btnB: false,
    pins: { D1: 0, D2: 0, D3: 0 }, servo: 0, matrix: '0000000000000000000000000', tick: 0, error: ''
  },

  getTier() { return window.Adilou.Lab?.getTier() || 'gs_cp'; },

  evalGate(type, a, b) {
    a = a ? 1 : 0; b = b ? 1 : 0;
    if (type === 'AND') return a & b;
    if (type === 'OR') return a | b;
    if (type === 'XOR') return a ^ b;
    if (type === 'NAND') return (a & b) ? 0 : 1;
    if (type === 'NOR') return (a | b) ? 0 : 1;
    return a ? 0 : 1;
  },

  // ---------------- PROCEDURAL GENERATORS ----------------
  generateBreadboardMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `elec_bb_r_${customSeed}` : `elec_bb_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `elec_bb_${tier}_rand_${customSeed % 99999}` : `elec_bb_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `Platine ${num}/10`;
    const voltage = rng.pick(tier === 'gs_cp' ? [4.5, 6, 9] : [6, 9, 12]);
    const wantParallel = (tier !== 'gs_cp' && (num % 3 === 0));
    const wantSwitch = (num % 2 === 0);
    const wantBuzzer = (tier !== 'gs_cp' && num % 4 === 1);
    const wantLdr = (['cm1_cm2', '6e_5e', '4e_3e'].includes(tier) && num % 3 === 2);

    const ex = {
      '1,1': wantSwitch ? { type: 'switch', closed: true } : { type: 'wire' },
      '2,1': wantLdr ? { type: 'ldr' } : { type: 'resistor' },
      '3,1': { type: 'resistor' },
      '4,1': { type: 'led' },
      '4,2': wantBuzzer ? { type: 'buzzer' } : { type: 'wire' },
      '4,3': { type: 'wire' }, '3,3': { type: 'wire' }, '2,3': { type: 'wire' }, '1,3': { type: 'wire' }
    };
    if (wantParallel) {
      ex['5,1'] = { type: 'resistor' };
      ex['6,1'] = { type: 'led' };
      ex['6,2'] = { type: 'wire' };
      ex['6,3'] = { type: 'wire' };
      ex['5,3'] = { type: 'wire' };
    }

    const reqs = [];
    if (wantParallel) reqs.push('2 LEDs en dérivation');
    else reqs.push('1 LED protégée (330Ω)');
    if (wantSwitch) reqs.push('1 interrupteur ON');
    if (wantBuzzer) reqs.push('1 buzzer');
    if (wantLdr) reqs.push('1 photorésistance LDR');

    return {
      id, tier, num, voltage,
      title: `${numLbl} (${voltage}V)`,
      desc: `Construis un circuit fermé protégé contenant : ${reqs.join(' + ')} !`,
      story: `Fais circuler les électrons de la borne +${voltage}V jusqu’à la borne − GND sans court-circuit !`,
      steps: ['Place une Résistance 330Ω pour protéger la LED', `Ajoute : ${reqs.join(' + ')}`, 'Clique ✅ Vérifier le défi !'],
      hints: [
        `Une LED seule brûle ! Place toujours une 〰️ Résistance 330Ω sur la même boucle que la LED.`,
        `Clique sur le bouton orange 💡 Câbler exemple si tu veux voir un montage valide (${reqs.join(', ')}).`
      ],
      example: ex,
      check: (sim, grid) => {
        if (sim.shortCircuit || sim.unprotectedLed) return false;
        if (sim.ledsOn < (wantParallel ? 2 : 1)) return false;
        if (wantSwitch && !Object.values(grid).some(c => c.type === 'switch')) return false;
        if (wantBuzzer && sim.buzzersOn < 1) return false;
        if (wantLdr && !Object.values(grid).some(c => c.type === 'ldr')) return false;
        return true;
      }
    };
  },

  generateLogicMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `elec_lg_r_${customSeed}` : `elec_lg_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `elec_lg_${tier}_rand_${customSeed % 99999}` : `elec_lg_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `Logique ${num}/10`;
    const binTarget = rng.int(tier === 'gs_cp' ? 2 : 5, tier === 'gs_cp' ? 9 : 15);
    const evalG = (t, a, b) => window.Adilou.LabElectronics.evalGate(t, a, b);

    if (tier === 'gs_cp' || tier === 'ce1_ce2') {
      const targetGate = rng.pick(tier === 'gs_cp' ? ['AND', 'OR'] : ['AND', 'OR', 'XOR', 'NAND']);
      const descMap = {
        AND: 'S = 1 seulement quand A ET B valent 1.',
        OR: 'S = 1 quand A OU B (ou les deux) valent 1.',
        XOR: 'S = 1 quand A et B sont différents.',
        NAND: 'S = 0 seulement quand A ET B valent 1.'
      };
      return {
        id, tier, num, binTarget, title: `${numLbl} · Porte ${targetGate}`,
        desc: `Choisis la bonne porte logique pour obtenir : ${descMap[targetGate]}`,
        story: `Configure le cerveau logique du circuit pour que la lampe S s’allume exactement selon la règle !`,
        steps: ['Teste les interrupteurs A et B', 'Choisis la bonne porte dans G1', 'Clique ✅ Valider la table !'],
        hints: [
          `Compare la colonne "Attendu" et "Ton circuit" dans la table de vérité : toutes les lignes doivent avoir ✅.`,
          `La porte recherchée est : ${targetGate} (${descMap[targetGate]})`
        ],
        inputs: ['A', 'B'],
        slots: [{ id: 'G1', label: 'Porte G1 (A, B)', opts: ['AND', 'OR', 'XOR', 'NAND'], inA: 'A', inB: 'B' }],
        outLabel: `S = ${targetGate}(A, B)`,
        expected: (i) => ({ S: evalG(targetGate, i.A, i.B) }),
        evalOut: (g, i) => ({ S: evalG(g.G1, i.A, i.B) }),
        example: { G1: targetGate }
      };
    }

    if (tier === 'cm1_cm2') {
      if (num % 2 === 0) {
        return {
          id, tier, num, binTarget, title: `${numLbl} · NON avec une NAND`,
          desc: 'Réalise S = NON(A) en choisissant la porte qui inverse A quand ses deux entrées reçoivent A.',
          story: `Avec une seule porte universelle, fabrique un inverseur : si A=0 alors S=1, et si A=1 alors S=0 !`,
          steps: ['Observe la colonne Attendu (A=0→1, A=1→0)', 'Choisis la porte pour G1', 'Clique ✅ Valider la table !'],
          hints: [
            `Teste NAND(0, 0) = 1 et NAND(1, 1) = 0 : c’est exactement l’inverseur !`,
            `Sélectionne NAND dans la liste G1.`
          ],
          inputs: ['A'],
          slots: [{ id: 'G1', label: 'G1 (A, A)', opts: ['NAND', 'AND', 'OR', 'XOR'], inA: 'A', inB: 'A' }],
          outLabel: 'S = NON A',
          expected: (i) => ({ S: i.A ? 0 : 1 }),
          evalOut: (g, i) => ({ S: evalG(g.G1, i.A, i.A) }),
          example: { G1: 'NAND' }
        };
      }
      return {
        id, tier, num, binTarget, title: `${numLbl} · Porte ET avec 2 NAND`,
        desc: 'Combine deux portes NAND : G1(A,B) puis G2(G1,G1) pour obtenir A ET B !',
        story: `Les vrais processeurs fabriquent tout avec des portes NAND ! Assemble deux portes pour obtenir un ET.`,
        steps: ['G1 combine A et B', 'G2 inverse le résultat de G1', 'Clique ✅ Valider la table !'],
        hints: [
          `Un ET est l’inverse d’un NAND : il faut inverser la sortie de la première NAND avec une deuxième NAND !`,
          `Sélectionne G1 = NAND et G2 = NAND.`
        ],
        inputs: ['A', 'B'],
        slots: [
          { id: 'G1', label: 'G1 (A, B)', opts: ['NAND', 'OR', 'XOR', 'AND'], inA: 'A', inB: 'B' },
          { id: 'G2', label: 'G2 (G1, G1)', opts: ['NAND', 'OR', 'XOR', 'AND'], inA: 'G1', inB: 'G1' }
        ],
        outLabel: 'S = A ET B',
        expected: (i) => ({ S: (i.A && i.B) ? 1 : 0 }),
        evalOut: (g, i) => {
          const g1 = evalG(g.G1, i.A, i.B);
          return { S: evalG(g.G2, g1, g1) };
        },
        example: { G1: 'NAND', G2: 'NAND' }
      };
    }

    // 6e_5e / 4e_3e: Half-adder OR 3-input alarm combo
    if (num % 2 === 1) {
      const g1t = rng.pick(['XOR', 'OR', 'AND']);
      const g2t = rng.pick(['AND', 'NAND', 'NOR']);
      return {
        id, tier, num, binTarget, title: `${numLbl} · Double Sortie (${g1t} / ${g2t})`,
        desc: g1t === 'XOR' && g2t === 'AND'
          ? 'Demi-additionneur binaire : Somme S = A XOR B, Retenue R = A ET B !'
          : `Assemble deux sorties : S = A ${g1t} B et R = A ${g2t} B.`,
        story: `Construis un petit bloc de calcul binaire avec deux sorties indépendantes S et R !`,
        steps: ['Choisis la porte pour Sortie S', 'Choisis la porte pour Sortie R', 'Vérifie que toutes les lignes sont ✅ puis valide !'],
        hints: [
          `Regarde chaque sortie séparément : S doit valoir A ${g1t} B et R doit valoir A ${g2t} B.`,
          `Solution exacte : Sortie S = ${g1t}, Sortie R = ${g2t}.`
        ],
        inputs: ['A', 'B'],
        slots: [
          { id: 'G1', label: 'Sortie S', opts: ['AND', 'OR', 'XOR', 'NAND'], inA: 'A', inB: 'B' },
          { id: 'G2', label: 'Sortie R', opts: ['AND', 'OR', 'XOR', 'NAND', 'NOR'], inA: 'A', inB: 'B' }
        ],
        outLabel: 'S et R',
        expected: (i) => ({ S: evalG(g1t, i.A, i.B), R: evalG(g2t, i.A, i.B) }),
        evalOut: (g, i) => ({ S: evalG(g.G1, i.A, i.B), R: evalG(g.G2, i.A, i.B) }),
        example: { G1: g1t, G2: g2t }
      };
    }

    const op1 = rng.pick(['OR', 'XOR', 'AND']);
    const op3 = rng.pick(['AND', 'OR']);
    return {
      id, tier, num, binTarget, title: `${numLbl} · Alarme 3 entrées`,
      desc: `Réalise S = (A ${op1} B) ${op3} (NON C) avec 3 portes !`,
      story: `Programme une alarme intelligente à 3 capteurs : porte A, fenêtre B et clé de désactivation C !`,
      steps: [`G1 combine A et B (${op1})`, 'G2 inverse le capteur C (NON C)', `G3 combine G1 et G2 (${op3})`],
      hints: [
        `Pour inverser C avec une porte à 2 entrées, utilise NAND(C, C).`,
        `Solution exacte : G1 = ${op1}, G2 = NAND, G3 = ${op3}.`
      ],
      inputs: ['A', 'B', 'C'],
      slots: [
        { id: 'G1', label: 'G1 (A, B)', opts: ['OR', 'AND', 'XOR', 'NAND'], inA: 'A', inB: 'B' },
        { id: 'G2', label: 'G2 (C, C)', opts: ['NAND', 'OR', 'AND', 'XOR'], inA: 'C', inB: 'C' },
        { id: 'G3', label: 'G3 (G1, G2)', opts: ['AND', 'OR', 'XOR', 'NAND'], inA: 'G1', inB: 'G2' }
      ],
      outLabel: `S = (A ${op1} B) ${op3} (NON C)`,
      expected: (i) => ({ S: evalG(op3, evalG(op1, i.A, i.B), i.C ? 0 : 1) }),
      evalOut: (g, i) => ({ S: evalG(g.G3, evalG(g.G1, i.A, i.B), evalG(g.G2, i.C, i.C)) }),
      example: { G1: op1, G2: 'NAND', G3: op3 }
    };
  },

  generateMcuMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `elec_mc_r_${customSeed}` : `elec_mc_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `elec_mc_${tier}_rand_${customSeed % 99999}` : `elec_mc_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `Micro ${num}/10`;
    const kind = num % 3;

    if (kind === 1) {
      const thresh = rng.int(18, 45);
      const code = `if (api.distance() < ${thresh}) {\n  api.led('D1', 1); api.led('D2', 0); api.led('D3', 0);\n  api.matrix('alert'); api.beep(660);\n} else {\n  api.led('D1', 0); api.led('D2', 0); api.led('D3', 1);\n  api.matrix('ok');\n}`;
      return {
        id, tier, num, kind: 'radar', thresh, title: `${numLbl} · Radar < ${thresh} cm`,
        desc: `Si la voiture approche à moins de ${thresh} cm → LED D1 (Rouge) ON + 'alert'. Sinon D3 (Vert) ON + 'ok' !`,
        story: `Transforme ta carte Micro en radar de recul : quand la voiture est trop proche (< ${thresh} cm), déclenche l’alerte rouge !`,
        steps: ['Glisse le curseur Ultrason pour tester la voiture', 'Vérifie D1 Rouge (<) et D3 Vert (≥)', 'Clique ✅ Tester & Valider !'],
        hints: [
          `Compare api.distance() avec ${thresh} dans une condition if (api.distance() < ${thresh}).`,
          `Dans le if allume D1 (Rouge) ; dans le else allume D3 (Vert). Ou clique 💡 Charger exemple !`
        ],
        code,
        validate: (run) => {
          const near = run({ dist: thresh - 8, temp: 22, a: false, b: false });
          const far = run({ dist: thresh + 15, temp: 22, a: false, b: false });
          return near.pins.D1 === 1 && near.pins.D3 === 0 && far.pins.D3 === 1 && far.pins.D1 === 0;
        }
      };
    }

    if (kind === 2) {
      const thresh = rng.int(22, 48);
      const openAng = rng.pick([90, 110, 120]);
      const code = `if (api.distance() < ${thresh} || api.btnA()) {\n  api.servo(${openAng});\n  api.led('D3', 1); api.led('D1', 0);\n  api.matrix('arrow');\n} else {\n  api.servo(0);\n  api.led('D3', 0); api.led('D1', 1);\n  api.matrix('ok');\n}`;
      return {
        id, tier, num, kind: 'barrier', thresh, openAng, title: `${numLbl} · Barrière Servo (${openAng}°)`,
        desc: `Ouvre la barrière à ${openAng}° quand distance < ${thresh} cm OU bouton A appuyé, sinon ferme à 0°.`,
        story: `Automatise la barrière du parking : elle doit se lever à ${openAng}° quand une voiture arrive (< ${thresh} cm) OU si tu appuies sur le bouton A !`,
        steps: ['Teste la voiture avec le curseur Ultrason', 'Teste aussi le bouton A sur la carte', 'Clique ✅ Tester & Valider !'],
        hints: [
          `Utilise l’opérateur OU (||) : if (api.distance() < ${thresh} || api.btnA()).`,
          `Quand la condition est vraie : api.servo(${openAng}). Sinon : api.servo(0).`
        ],
        code,
        validate: (run) => {
          const openD = run({ dist: thresh - 8, temp: 22, a: false, b: false });
          const openA = run({ dist: 85, temp: 22, a: true, b: false });
          const closed = run({ dist: 85, temp: 22, a: false, b: false });
          return openD.servo >= openAng - 10 && openA.servo >= openAng - 10 && closed.servo <= 15;
        }
      };
    }

    const tHot = rng.int(26, 34);
    const tLow = rng.int(16, 22);
    const code = `const t = api.temp();\nif (t >= ${tHot}) {\n  api.led('D1', 1); api.led('D2', 0); api.led('D3', 0);\n  api.servo(150); api.matrix('hot');\n} else if (t >= ${tLow}) {\n  api.led('D1', 0); api.led('D2', 1); api.led('D3', 0);\n  api.servo(90); api.matrix('ok');\n} else {\n  api.led('D1', 0); api.led('D2', 0); api.led('D3', 1);\n  api.servo(20); api.matrix('cold');\n}`;
    return {
      id, tier, num, kind: 'thermo', tHot, tLow, title: `${numLbl} · Thermostat (${tLow}/${tHot}°C)`,
      desc: `t ≥ ${tHot}°C → D1 Rouge + servo 150° ; ${tLow}–${tHot - 1}°C → D2 Jaune + 90° ; < ${tLow}°C → D3 Vert + 20°.`,
      story: `Règle automatiquement la ventilation selon la température : froid (vert), agréable (jaune) ou trop chaud (rouge) !`,
      steps: ['Fais bouger le curseur Température', 'Vérifie les 3 zones (froid / moyen / chaud)', 'Clique ✅ Tester & Valider !'],
      hints: [
        `Utilise if (t >= ${tHot}) ... else if (t >= ${tLow}) ... else ... pour gérer les 3 zones.`,
        `Rouge = D1 + servo(150), Jaune = D2 + servo(90), Vert = D3 + servo(20).`
      ],
      code,
      validate: (run) => {
        const hot = run({ dist: 50, temp: tHot + 3, a: false, b: false });
        const mid = run({ dist: 50, temp: Math.round((tHot + tLow) / 2), a: false, b: false });
        const cold = run({ dist: 50, temp: tLow - 5, a: false, b: false });
        return hot.pins.D1 === 1 && hot.servo >= 130 && mid.pins.D2 === 1 && cold.pins.D3 === 1 && cold.servo <= 30;
      }
    };
  },

  ensureTierInitialized(tier = null) {
    const t = tier || this.getTier();
    if (this.bbState.tier !== t || !this.bbState.mission) {
      this.bbState.tier = t; this.bbState.missionNum = 1; this.bbState.customSeed = null;
      this.bbState.mission = this.generateBreadboardMission(t, 1);
      this.bbState.grid = JSON.parse(JSON.stringify(this.bbState.mission.example));
    }
    if (this.logicState.tier !== t || !this.logicState.mission) {
      this.logicState.tier = t; this.logicState.missionNum = 1; this.logicState.customSeed = null;
      this.logicState.mission = this.generateLogicMission(t, 1);
      this.logicState.binTarget = this.logicState.mission.binTarget;
      this.logicState.gates = { G1: 'AND', G2: 'AND', G3: 'AND' };
    }
    if (this.mcuState.tier !== t || !this.mcuState.mission) {
      this.mcuState.tier = t; this.mcuState.missionNum = 1; this.mcuState.customSeed = null;
      this.mcuState.mission = this.generateMcuMission(t, 1);
      this.mcuState.code = this.mcuState.mission.code;
      this.mcuState.mode = (t === 'gs_cp' || t === 'ce1_ce2') ? 'blocks' : 'js';
    }
  },

  onTierChange(tierId) {
    this.stop();
    this.ensureTierInitialized(tierId);
  },

  stop() {
    if (this.mcuTimer) { clearInterval(this.mcuTimer); this.mcuTimer = null; }
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
  },

  mount(container) {
    this.stop();
    this.container = container;
    this.ensureTierInitialized(this.getTier());
    this.render();
  },

  // Real graph-based Ohm solver
  solveBreadboard(grid, lightPct = 50, voltage = 9.0) {
    const rLdr = Math.round(100 + (lightPct / 100) * 4900);
    const compR = (cell) => {
      if (!cell) return null;
      if (cell.type === 'switch') return cell.closed ? 0.5 : null;
      if (cell.type === 'wire') return 0.5;
      if (cell.type === 'resistor') return 330;
      if (cell.type === 'led') return 60;
      if (cell.type === 'buzzer') return 180;
      if (cell.type === 'ldr') return rLdr;
      return null;
    };
    const key = (x, y) => `${x},${y}`;
    const startKey = key(this.BB_PLUS.x, this.BB_PLUS.y);
    const endKey = key(this.BB_MINUS.x, this.BB_MINUS.y);
    const paths = [];
    const activeNodes = new Set();
    const litLeds = new Set();
    const litBuzzers = new Set();

    const dfs = (x, y, visited, totalR, hasLed, hasBuzzer, ledKeys, buzKeys, coords) => {
      if (paths.length > 24) return;
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dx, dy] of dirs) {
        const nx = x + dx, ny = y + dy;
        const nk = key(nx, ny);
        if (nk === endKey) {
          paths.push({ R: totalR, hasLed, hasBuzzer, nodes: Array.from(visited), ledKeys, buzKeys, coords: coords.concat([[nx, ny]]) });
          continue;
        }
        if (nx < 0 || nx >= this.BB_COLS || ny < 0 || ny >= this.BB_ROWS || visited.has(nk)) continue;
        const cell = grid[nk];
        const r = compR(cell);
        if (r === null) continue;
        visited.add(nk);
        dfs(
          nx, ny, visited, totalR + r,
          hasLed || cell.type === 'led',
          hasBuzzer || cell.type === 'buzzer',
          cell.type === 'led' ? ledKeys.concat([nk]) : ledKeys,
          cell.type === 'buzzer' ? buzKeys.concat([nk]) : buzKeys,
          coords.concat([[nx, ny]])
        );
        visited.delete(nk);
      }
    };
    dfs(this.BB_PLUS.x, this.BB_PLUS.y, new Set([startKey]), 0, false, false, [], [], [[this.BB_PLUS.x, this.BB_PLUS.y]]);

    let shortCircuit = false, unprotectedLed = false, invSum = 0;
    paths.forEach(p => {
      if (p.R < 20) shortCircuit = true;
      if (p.hasLed && p.R < 150) unprotectedLed = true;
      if (p.R > 0) invSum += 1 / p.R;
      p.nodes.forEach(n => activeNodes.add(n));
      p.ledKeys.forEach(k => litLeds.add(k));
      p.buzKeys.forEach(k => litBuzzers.add(k));
    });

    const closed = paths.length > 0;
    const eqR = closed && invSum > 0 ? Math.round(1 / invSum) : Infinity;
    const currentMa = closed && !shortCircuit ? Math.round((voltage / eqR) * 1000) : (shortCircuit ? 999 : 0);

    return { closed, eqR, currentMa, shortCircuit, unprotectedLed, ledsOn: litLeds.size, buzzersOn: litBuzzers.size, activeNodes, litLeds, litBuzzers, rLdr, pathCount: paths.length, paths };
  },

  startBreadboardAnim() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.lastFrameAt = performance.now();
    const loop = (now) => {
      const canvas = this.container?.querySelector('#bb-electron-canvas');
      if (!canvas || this.tab !== 'breadboard') { this.rafId = null; return; }
      const dt = Math.max(0, Math.min(0.08, (now - this.lastFrameAt) / 1000));
      this.lastFrameAt = now;
      this.animTime += dt;
      this.drawBreadboardCanvas(canvas);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  },

  drawBreadboardCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const cw = W / this.BB_COLS, ch = H / this.BB_ROWS;
    const st = this.bbState;
    const sim = this.solveBreadboard(st.grid, st.light, st.mission.voltage);
    ctx.clearRect(0, 0, W, H);

    // Animated electrons flowing along each active path
    if (sim.closed) {
      const spd = sim.shortCircuit ? 4.2 : Math.min(3.2, Math.max(0.6, sim.currentMa / 15));
      sim.paths.forEach(p => {
        const pts = p.coords;
        if (pts.length < 2) return;
        const segs = pts.length - 1;
        const dotCount = Math.max(3, Math.floor(segs * 1.1));
        for (let i = 0; i < dotCount; i++) {
          const u = (((i / dotCount) + this.animTime * spd / segs) % 1 + 1) % 1;
          const pos = u * segs;
          const idx = Math.max(0, Math.min(segs - 1, Math.floor(pos)));
          const frac = pos - idx;
          if (!pts[idx] || !pts[idx + 1]) continue;
          const x = (pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * frac + 0.5) * cw;
          const y = (pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * frac + 0.5) * ch;
          ctx.beginPath();
          ctx.arc(x, y, sim.shortCircuit ? 5 : 4, 0, Math.PI * 2);
          ctx.fillStyle = sim.shortCircuit ? '#ef4444' : '#38bdf8';
          ctx.shadowColor = sim.shortCircuit ? '#ef4444' : '#7dd3fc';
          ctx.shadowBlur = 8;
          ctx.fill();
        }
      });
      ctx.shadowBlur = 0;
    }

    // Sparks if short-circuit or unprotected LED
    if (sim.shortCircuit || sim.unprotectedLed) {
      for (let s = 0; s < 5; s++) {
        const x = (1 + ((Math.sin(this.animTime * 11 + s * 2) * 0.5 + 0.5) * 4)) * cw;
        const y = (1 + ((Math.cos(this.animTime * 13 + s * 3) * 0.5 + 0.5) * 2.2)) * ch;
        ctx.fillStyle = s % 2 ? '#fde047' : '#ef4444';
        ctx.beginPath();
        ctx.arc(x, y, 2.5 + (s % 2) * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },

  checkTruthTable(mission, gates) {
    const vars = mission.inputs;
    const rows = [];
    let allOk = true;
    const count = 1 << vars.length;
    for (let m = 0; m < count; m++) {
      const inp = {};
      vars.forEach((v, i) => { inp[v] = (m >> (vars.length - 1 - i)) & 1; });
      const exp = mission.expected(inp);
      const got = mission.evalOut(gates, inp);
      const ok = Object.keys(exp).every(k => exp[k] === got[k]);
      if (!ok) allOk = false;
      rows.push({ inp, exp, got, ok });
    }
    return { rows, allOk };
  },

  render7SegSVG(val) {
    const map = {
      0: [1,1,1,1,1,1,0], 1: [0,1,1,0,0,0,0], 2: [1,1,0,1,1,0,1], 3: [1,1,1,1,0,0,1],
      4: [0,1,1,0,0,1,1], 5: [1,0,1,1,0,1,1], 6: [1,0,1,1,1,1,1], 7: [1,1,1,0,0,0,0],
      8: [1,1,1,1,1,1,1], 9: [1,1,1,1,0,1,1], 10: [1,1,1,0,1,1,1], 11: [0,0,1,1,1,1,1],
      12: [1,0,0,1,1,1,0], 13: [0,1,1,1,1,0,1], 14: [1,0,0,1,1,1,1], 15: [1,0,0,0,1,1,1]
    };
    const s = map[val % 16] || map[0];
    const col = (on) => on ? '#ef4444' : '#334155';
    return `
      <svg viewBox="0 0 80 124" class="lab-7seg" aria-label="Afficheur 7 segments ${val}">
        <rect x="0" y="0" width="80" height="124" rx="10" fill="#0f172a"/>
        <rect x="16" y="8" width="48" height="10" rx="5" fill="${col(s[0])}"/>
        <rect x="64" y="18" width="10" height="40" rx="5" fill="${col(s[1])}"/>
        <rect x="64" y="66" width="10" height="40" rx="5" fill="${col(s[2])}"/>
        <rect x="16" y="106" width="48" height="10" rx="5" fill="${col(s[3])}"/>
        <rect x="6" y="66" width="10" height="40" rx="5" fill="${col(s[4])}"/>
        <rect x="6" y="18" width="10" height="40" rx="5" fill="${col(s[5])}"/>
        <rect x="16" y="57" width="48" height="10" rx="5" fill="${col(s[6])}"/>
      </svg>
    `;
  },

  runMcuOnce(overrides = null) {
    const st = this.mcuState;
    const stateOut = { pins: { D1: 0, D2: 0, D3: 0 }, servo: 0, matrix: this.MCU_ICONS.blank, beepFreq: 0 };
    const env = overrides || { dist: st.dist, temp: st.temp, a: st.btnA, b: st.btnB };
    const api = {
      distance: () => env.dist,
      temp: () => env.temp,
      btnA: () => env.a,
      btnB: () => env.b,
      tick: st.tick,
      led: (pin, val) => { if (['D1', 'D2', 'D3'].includes(pin)) stateOut.pins[pin] = val ? 1 : 0; },
      servo: (ang) => { stateOut.servo = Math.max(0, Math.min(180, Number(ang) || 0)); },
      matrix: (pat) => {
        if (this.MCU_ICONS[pat]) stateOut.matrix = this.MCU_ICONS[pat];
        else if (typeof pat === 'string' && pat.length >= 25) stateOut.matrix = pat.slice(0, 25);
      },
      beep: (freq = 520) => { stateOut.beepFreq = freq; }
    };
    const fn = new Function('api', st.code);
    fn(api);
    return stateOut;
  },

  startMcuLoop() {
    if (this.mcuTimer) clearInterval(this.mcuTimer);
    const tick = () => {
      try {
        const out = this.runMcuOnce();
        this.mcuState.pins = out.pins;
        this.mcuState.servo = out.servo;
        this.mcuState.matrix = out.matrix;
        this.mcuState.error = '';
        this.mcuState.tick += 1;
        this.syncMcuVisuals();
      } catch (err) {
        this.mcuState.error = err.message || 'Erreur JS';
        const errEl = this.container?.querySelector('#mcu-error');
        if (errEl) { errEl.textContent = `⚠️ ${this.mcuState.error}`; errEl.classList.remove('hidden'); }
      }
    };
    tick();
    this.mcuTimer = setInterval(tick, 260);
  },

  syncMcuVisuals() {
    const c = this.container;
    if (!c) return;
    const st = this.mcuState;
    ['D1', 'D2', 'D3'].forEach(p => {
      c.querySelector(`#mcu-led-${p}`)?.classList.toggle('on', st.pins[p] === 1);
      const lbl = c.querySelector(`#mcu-pin-${p}`);
      if (lbl) lbl.textContent = `${p}: ${st.pins[p] ? 'HIGH (1)' : 'LOW (0)'}`;
    });
    const arm = c.querySelector('#mcu-servo-arm');
    if (arm) arm.setAttribute('transform', `rotate(${st.servo - 90} 50 50)`);
    const sLbl = c.querySelector('#mcu-servo-val');
    if (sLbl) sLbl.textContent = `${st.servo}°`;
    c.querySelectorAll('.mcu-dot').forEach((dot, i) => dot.classList.toggle('on', st.matrix[i] === '1'));

    // Live car / barrier / thermometer mini-scene
    const car = c.querySelector('#mcu-scene-car');
    if (car) car.setAttribute('transform', `translate(${Math.min(200, Math.max(18, st.dist * 1.9))} 0)`);
    const bar = c.querySelector('#mcu-scene-bar');
    if (bar) bar.setAttribute('transform', `rotate(${-Math.min(90, st.servo)} 42 54)`);
    const merc = c.querySelector('#mcu-scene-merc');
    if (merc) {
      const h = Math.max(6, Math.min(48, (st.temp / 45) * 48));
      merc.setAttribute('y', String(54 - h));
      merc.setAttribute('height', String(h));
      merc.setAttribute('fill', st.temp >= 28 ? '#ef4444' : st.temp >= 20 ? '#facc15' : '#38bdf8');
    }
  },

  award(missionId, msg, coins = 20) {
    const res = window.Adilou.Storage.completeLabMission(missionId, 'electronics', coins, 1);
    window.Adilou.Audio?.playFanfare();
    window.Adilou.App?.launchConfetti();
    window.Adilou.App?.updateHUD(true);
    window.Adilou.Lab?.updateStationBadge('electronics');
    window.Adilou.App?.toast(res.isFirstTime ? `${msg} +${res.stars} ⭐ +${res.coins} ☀️` : `${msg} (entraînement)`);
  },

  render() {
    this.stop();
    const c = this.container;
    if (!c) return;
    let body = '';
    if (this.tab === 'breadboard') body = this.renderBreadboardHtml();
    else if (this.tab === 'logic') body = this.renderLogicHtml();
    else body = this.renderMcuHtml();

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div>
            <h3>🔌 Labo Électronique &amp; Microcontrôleur</h3>
            <p class="lab-station-desc">30 défis par palier (10 Platine + 10 Logique/Binaire + 10 Micro) avec électrons animés &amp; scène interactive !</p>
          </div>
          <div class="lab-subtabs">
            <button type="button" class="lab-subtab ${this.tab === 'breadboard' ? 'active' : ''}" data-etab="breadboard">⚡ Platine (10)</button>
            <button type="button" class="lab-subtab ${this.tab === 'logic' ? 'active' : ''}" data-etab="logic">🧩 Portes &amp; Binaire (10)</button>
            <button type="button" class="lab-subtab ${this.tab === 'mcu' ? 'active' : ''}" data-etab="mcu">🎛️ Carte Micro (10)</button>
          </div>
        </div>
        ${body}
      </div>
    `;
    c.querySelectorAll('[data-etab]').forEach(b => b.addEventListener('click', () => {
      this.tab = b.dataset.etab;
      this.render();
    }));

    if (this.tab === 'breadboard') this.bindBreadboard();
    else if (this.tab === 'logic') this.bindLogic();
    else this.bindMcu();
  },

  renderBreadboardHtml() {
    const st = this.bbState;
    const m = st.mission;
    const sim = this.solveBreadboard(st.grid, st.light, m.voltage);
    const completed = window.Adilou.Storage.getLab().completed || [];
    const compIcon = { wire: '➖', resistor: '〰️', led: '💡', switch: '🔘', buzzer: '🔊', ldr: '☀️' };

    let cellsHtml = '';
    for (let y = 0; y < this.BB_ROWS; y++) {
      for (let x = 0; x < this.BB_COLS; x++) {
        const k = `${x},${y}`;
        if (x === this.BB_PLUS.x && y === this.BB_PLUS.y) {
          cellsHtml += `<div class="bb-cell bb-bat-plus">🔋 +${m.voltage}V</div>`;
        } else if (x === this.BB_PLUS.x && y === 2) {
          cellsHtml += `<div class="bb-cell bb-bat-mid">Pile</div>`;
        } else if (x === this.BB_MINUS.x && y === this.BB_MINUS.y) {
          cellsHtml += `<div class="bb-cell bb-bat-minus">− GND</div>`;
        } else {
          const item = st.grid[k];
          const isLit = sim.litLeds.has(k) || sim.litBuzzers.has(k);
          const isFlow = sim.activeNodes.has(k);
          const extra = item?.type === 'switch' ? (item.closed ? 'ON' : 'OFF') : item?.type === 'resistor' ? '330Ω' : item?.type === 'ldr' ? `${sim.rLdr}Ω` : '';
          cellsHtml += `
            <button type="button" class="bb-cell ${item ? 'has-part' : ''} ${isFlow ? 'bb-flow' : ''} ${isLit ? 'bb-lit' : ''} ${sim.shortCircuit && isFlow ? 'bb-short' : ''}" data-bb="${k}">
              <span>${item ? compIcon[item.type] : '·'}</span>
              ${extra ? `<small>${extra}</small>` : ''}
            </button>`;
        }
      }
    }

    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`elec_bb_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Platine ${n}/10</option>`;
    }).join('');

    const msg = sim.shortCircuit
      ? '🔥 COURT-CIRCUIT détecté ! Ajoute une résistance 330Ω.'
      : sim.unprotectedLed
        ? '⚠️ LED non protégée ! Ajoute une résistance 330Ω.'
        : sim.closed
          ? `✅ Circuit fermé ! ${sim.ledsOn} LED(s) allumée(s), courant ${sim.currentMa} mA.`
          : 'Circuit ouvert : relie la borne + à la borne −.';

    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: m.id, emoji: '⚡', title: m.title,
        story: m.story || m.desc, steps: m.steps || [], hints: m.hints || [],
        done: completed.includes(m.id), rewardCoins: 20, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="bb-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="bb-rand-btn">🎲 Aléatoire</button>
          </div>
          <div class="lab-toolbar">
            ${[['wire', '➖ Fil'], ['resistor', '〰️ 330Ω'], ['led', '💡 LED'], ['switch', '🔘 Interr.'], ['ldr', '☀️ LDR'], ['buzzer', '🔊 Buzzer'], ['erase', '🗑️ Gomme']].map(([id, lbl]) =>
              `<button type="button" class="lab-tool-btn ${st.tool === id ? 'active' : ''}" data-bb-tool="${id}">${lbl}</button>`
            ).join('')}
          </div>
          <div class="bb-stage">
            <div class="bb-grid">${cellsHtml}</div>
            <canvas id="bb-electron-canvas" class="bb-electron-canvas" width="560" height="300"></canvas>
          </div>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-green" id="bb-verify-btn">✅ Vérifier le défi</button>
            <button type="button" class="btn btn-orange" id="bb-example-btn">💡 Câbler exemple</button>
            <button type="button" class="btn btn-cream" id="bb-clear-btn">🧹 Vider</button>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">📟 Multimètre en direct</div>
            <div class="elec-meter-grid">
              <div class="elec-meter"><span>Tension</span><strong>${m.voltage.toFixed(1)} V</strong></div>
              <div class="elec-meter"><span>Résistance</span><strong>${sim.eqR === Infinity ? '∞ Ω' : sim.eqR + ' Ω'}</strong></div>
              <div class="elec-meter"><span>Courant</span><strong>${sim.currentMa} mA</strong></div>
              <div class="elec-meter"><span>Branches</span><strong>${sim.pathCount}</strong></div>
            </div>
            <div class="lab-status-bar ${sim.shortCircuit || sim.unprotectedLed ? 'err' : sim.closed ? 'ok' : ''}" style="margin-top:10px;">${msg}</div>
          </div>
          <div class="lab-code-panel">
            <label class="lab-panel-label" for="bb-light">☀️ Luminosité ambiante (LDR : ${st.light}%)</label>
            <input type="range" id="bb-light" min="0" max="100" value="${st.light}" style="width:100%;">
            <div class="lab-muted">R_ldr = <strong>${sim.rLdr} Ω</strong> — regarde les électrons accélérer quand le courant augmente !</div>
          </div>
        </div>
      </div>
    `;
  },

  bindBreadboard() {
    const c = this.container;
    const st = this.bbState;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.desc, hints: st.mission.hints || [] });
    c.querySelector('#bb-mission-sel')?.addEventListener('change', (e) => {
      st.missionNum = Number(e.target.value); st.customSeed = null;
      st.mission = this.generateBreadboardMission(st.tier, st.missionNum);
      this.render();
    });
    c.querySelector('#bb-rand-btn')?.addEventListener('click', () => {
      st.customSeed = Date.now() & 0xffffff;
      st.mission = this.generateBreadboardMission(st.tier, 1, st.customSeed);
      this.render();
    });
    c.querySelectorAll('[data-bb-tool]').forEach(b => b.addEventListener('click', () => { st.tool = b.dataset.bbTool; this.render(); }));
    c.querySelectorAll('[data-bb]').forEach(cell => cell.addEventListener('click', () => {
      const k = cell.dataset.bb;
      const cur = st.grid[k];
      if (cur && cur.type === 'switch' && st.tool !== 'erase') cur.closed = !cur.closed;
      else if (st.tool === 'erase') delete st.grid[k];
      else st.grid[k] = { type: st.tool, closed: true };
      window.Adilou.Audio?.playPop();
      this.render();
    }));
    c.querySelector('#bb-light')?.addEventListener('input', (e) => { st.light = Number(e.target.value); this.render(); });
    c.querySelector('#bb-example-btn')?.addEventListener('click', () => { st.grid = JSON.parse(JSON.stringify(st.mission.example)); this.render(); });
    c.querySelector('#bb-clear-btn')?.addEventListener('click', () => { st.grid = {}; this.render(); });
    c.querySelector('#bb-verify-btn')?.addEventListener('click', () => {
      const sim = this.solveBreadboard(st.grid, st.light, st.mission.voltage);
      if (st.mission.check(sim, st.grid)) {
        this.award(st.mission.id, '🎉 Circuit validé !', 20);
        this.render();
      } else {
        window.Adilou.Audio?.playError();
        window.Adilou.App?.toast('Pas encore bon ! Vérifie la consigne et le multimètre.');
      }
    });
    this.startBreadboardAnim();
  },

  renderLogicHtml() {
    const st = this.logicState;
    const m = st.mission;
    const check = this.checkTruthTable(m, st.gates);
    const completed = window.Adilou.Storage.getLab().completed || [];
    const sum = (st.binA + st.binB) % 16;
    const bin4 = (n) => n.toString(2).padStart(4, '0');
    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`elec_lg_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Logique ${n}/10</option>`;
    }).join('');
    const outVals = m.evalOut(st.gates, st.inputs);
    const sigCol = (v) => v ? '#22c55e' : '#475569';

    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: m.id, emoji: '🧩', title: m.title,
        story: m.story || m.desc, steps: m.steps || [], hints: m.hints || [],
        done: completed.includes(m.id), rewardCoins: 20, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="lg-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="lg-rand-btn">🎲 Aléatoire</button>
          </div>

          <svg viewBox="0 0 420 110" class="logic-wire-svg">
            ${m.inputs.map((v, i) => {
              const y = 24 + i * 32;
              return `<line x1="55" y1="${y}" x2="210" y2="55" stroke="${sigCol(st.inputs[v])}" stroke-width="${st.inputs[v] ? 5 : 3}"/>
                <circle cx="38" cy="${y}" r="14" fill="${sigCol(st.inputs[v])}"/>
                <text x="38" y="${y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">${v}:${st.inputs[v]}</text>`;
            }).join('')}
            <rect x="170" y="30" width="84" height="50" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <text x="212" y="59" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="bold">${st.gates.G1 || 'GATE'}</text>
            ${Object.entries(outVals).map(([k, v], i) => {
              const y = 38 + i * 34;
              return `<line x1="254" y1="55" x2="365" y2="${y}" stroke="${sigCol(v)}" stroke-width="${v ? 5 : 3}"/>
                <circle cx="380" cy="${y}" r="16" fill="${v ? '#facc15' : '#334155'}"/>
                <text x="380" y="${y + 4}" text-anchor="middle" fill="${v ? '#0f172a' : '#fff'}" font-size="11" font-weight="bold">${k}:${v}</text>`;
            }).join('')}
          </svg>

          <div class="logic-bench">
            <div class="logic-inputs">
              ${m.inputs.map(v => `<button type="button" class="logic-toggle ${st.inputs[v] ? 'on' : ''}" data-lg-in="${v}">${v} = <strong>${st.inputs[v]}</strong></button>`).join('')}
            </div>
            <div class="logic-gates-col">
              ${m.slots.map(s => `
                <div class="logic-gate-slot">
                  <span>${s.label}</span>
                  <select class="fac-select" data-lg-gate="${s.id}">
                    ${s.opts.map(o => `<option value="${o}" ${st.gates[s.id] === o ? 'selected' : ''}>${o}</option>`).join('')}
                  </select>
                </div>`).join('')}
            </div>
            <div class="logic-output">
              ${Object.entries(outVals).map(([k, v]) => `<div class="logic-lamp ${v ? 'on' : ''}">${k} = ${v}</div>`).join('')}
            </div>
          </div>

          <table class="lab-table">
            <thead><tr>${m.inputs.map(v => `<th>${v}</th>`).join('')}<th>Attendu</th><th>Circuit</th><th>OK</th></tr></thead>
            <tbody>
              ${check.rows.map(r => `<tr class="${r.ok ? 'row-ok' : 'row-bad'}">${m.inputs.map(v => `<td>${r.inp[v]}</td>`).join('')}<td>${Object.entries(r.exp).map(([k, v]) => `${k}:${v}`).join(' ')}</td><td>${Object.entries(r.got).map(([k, v]) => `${k}:${v}`).join(' ')}</td><td>${r.ok ? '✅' : '❌'}</td></tr>`).join('')}
            </tbody>
          </table>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-green" id="lg-verify-btn">✅ Valider la table</button>
            <button type="button" class="btn btn-orange" id="lg-example-btn">💡 Exemple</button>
          </div>
        </div>

        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">🧮 Additionneur Binaire 4 bits + 7 Segments</div>
            <p class="lab-muted">Cible : forme <strong>A + B = ${st.binTarget}</strong></p>
            <div class="bin-row"><span>A = <strong>${st.binA}</strong></span>${[8, 4, 2, 1].map(b => `<button type="button" class="bit-btn ${(st.binA & b) ? 'on' : ''}" data-bit-a="${b}">${(st.binA & b) ? 1 : 0}</button>`).join('')}</div>
            <div class="bin-row"><span>B = <strong>${st.binB}</strong></span>${[8, 4, 2, 1].map(b => `<button type="button" class="bit-btn ${(st.binB & b) ? 'on' : ''}" data-bit-b="${b}">${(st.binB & b) ? 1 : 0}</button>`).join('')}</div>
            <div class="bin-result-row">
              ${this.render7SegSVG(sum)}
              <div>
                <div class="lab-panel-label">Somme = ${st.binA + st.binB}</div>
                <div class="lab-muted">Binaire : <code>${bin4(sum)}</code> • Hex : <code>0x${sum.toString(16).toUpperCase()}</code></div>
                <button type="button" class="btn btn-green" id="bin-check-btn" style="margin-top:8px;">Vérifier ${st.binTarget}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  bindLogic() {
    const c = this.container;
    const st = this.logicState;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.desc, hints: st.mission.hints || [] });
    c.querySelector('#lg-mission-sel')?.addEventListener('change', (e) => {
      st.missionNum = Number(e.target.value); st.customSeed = null;
      st.mission = this.generateLogicMission(st.tier, st.missionNum);
      st.binTarget = st.mission.binTarget;
      this.render();
    });
    c.querySelector('#lg-rand-btn')?.addEventListener('click', () => {
      st.customSeed = Date.now() & 0xffffff;
      st.mission = this.generateLogicMission(st.tier, 1, st.customSeed);
      st.binTarget = st.mission.binTarget;
      this.render();
    });
    c.querySelectorAll('[data-lg-in]').forEach(b => b.addEventListener('click', () => { st.inputs[b.dataset.lgIn] ^= 1; this.render(); }));
    c.querySelectorAll('[data-lg-gate]').forEach(s => s.addEventListener('change', (e) => { st.gates[s.dataset.lgGate] = e.target.value; this.render(); }));
    c.querySelector('#lg-example-btn')?.addEventListener('click', () => { Object.assign(st.gates, st.mission.example); this.render(); });
    c.querySelector('#lg-verify-btn')?.addEventListener('click', () => {
      const check = this.checkTruthTable(st.mission, st.gates);
      if (check.allOk) { this.award(st.mission.id, '🎉 Table logique validée !', 20); this.render(); }
      else { window.Adilou.Audio?.playError(); window.Adilou.App?.toast('Regarde les lignes ❌ dans la table de vérité !'); }
    });
    c.querySelectorAll('[data-bit-a]').forEach(b => b.addEventListener('click', () => { st.binA ^= Number(b.dataset.bitA); this.render(); }));
    c.querySelectorAll('[data-bit-b]').forEach(b => b.addEventListener('click', () => { st.binB ^= Number(b.dataset.bitB); this.render(); }));
    c.querySelector('#bin-check-btn')?.addEventListener('click', () => {
      if (st.binA + st.binB === st.binTarget) {
        st.binTarget = 1 + ((st.binTarget * 7) % 15);
        window.Adilou.Audio?.playFanfare();
        window.Adilou.App?.launchConfetti();
        window.Adilou.App?.toast('✅ Bravo binaire ! Nouvelle cible affichée.');
        this.render();
      } else {
        window.Adilou.Audio?.playError();
        window.Adilou.App?.toast(`Actuellement ${st.binA + st.binB}, vise ${st.binTarget} !`);
      }
    });
  },

  renderMcuHtml() {
    const st = this.mcuState;
    const m = st.mission;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const dots = Array.from({ length: 25 }, (_, i) => `<div class="mcu-dot ${st.matrix[i] === '1' ? 'on' : ''}"></div>`).join('');
    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`elec_mc_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Micro ${n}/10</option>`;
    }).join('');

    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: m.id, emoji: '🎛️', title: m.title,
        story: m.story || m.desc, steps: m.steps || [], hints: m.hints || [],
        done: completed.includes(m.id), rewardCoins: 25, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="mcu-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="mcu-rand-btn">🎲 Aléatoire</button>
          </div>

          <!-- Live interactive mini-scene (car + barrier + thermometer) -->
          <svg viewBox="0 0 320 74" class="mcu-scene-svg">
            <rect x="0" y="54" width="320" height="20" fill="#1e293b"/>
            <line x1="0" y1="64" x2="320" y2="64" stroke="#facc15" stroke-dasharray="10 8" stroke-width="2"/>
            <!-- Barrier linked to servo -->
            <rect x="38" y="40" width="8" height="18" fill="#475569"/>
            <g id="mcu-scene-bar" transform="rotate(${-Math.min(90, st.servo)} 42 54)">
              <rect x="40" y="50" width="54" height="6" rx="3" fill="#ef4444"/>
            </g>
            <!-- Car linked to ultrasonic distance -->
            <g id="mcu-scene-car" transform="translate(${Math.min(200, Math.max(18, st.dist * 1.9))} 0)">
              <rect x="0" y="34" width="44" height="18" rx="6" fill="#38bdf8"/>
              <rect x="8" y="24" width="24" height="12" rx="4" fill="#bae6fd"/>
              <circle cx="10" cy="54" r="6" fill="#0f172a"/>
              <circle cx="34" cy="54" r="6" fill="#0f172a"/>
            </g>
            <!-- Thermometer linked to temperature -->
            <rect x="282" y="6" width="16" height="50" rx="8" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
            <rect id="mcu-scene-merc" x="286" y="30" width="8" height="24" rx="4" fill="#facc15"/>
            <circle cx="290" cy="58" r="9" fill="#ef4444"/>
          </svg>

          <div class="mcu-board">
            <div class="mcu-matrix-wrap">
              <button type="button" class="mcu-btn ${st.btnA ? 'pressed' : ''}" id="mcu-btn-a">A</button>
              <div class="mcu-matrix">${dots}</div>
              <button type="button" class="mcu-btn ${st.btnB ? 'pressed' : ''}" id="mcu-btn-b">B</button>
            </div>
            <div class="mcu-gpio-row">
              <div class="mcu-led-box"><span id="mcu-led-D1" class="mcu-led red ${st.pins.D1 ? 'on' : ''}"></span><small id="mcu-pin-D1">D1</small></div>
              <div class="mcu-led-box"><span id="mcu-led-D2" class="mcu-led yellow ${st.pins.D2 ? 'on' : ''}"></span><small id="mcu-pin-D2">D2</small></div>
              <div class="mcu-led-box"><span id="mcu-led-D3" class="mcu-led green ${st.pins.D3 ? 'on' : ''}"></span><small id="mcu-pin-D3">D3</small></div>
              <div class="mcu-servo-box">
                <svg viewBox="0 0 100 65" width="84" height="54">
                  <rect x="30" y="42" width="40" height="18" rx="4" fill="#334155"/>
                  <g id="mcu-servo-arm" transform="rotate(${st.servo - 90} 50 50)">
                    <rect x="46" y="10" width="8" height="42" rx="4" fill="#38bdf8"/>
                    <circle cx="50" cy="50" r="7" fill="#f8fafc"/>
                  </g>
                </svg>
                <small id="mcu-servo-val">${st.servo}°</small>
              </div>
            </div>
          </div>

          <div class="lab-code-panel" style="margin-top:8px;">
            <label class="lab-panel-label">📡 Ultrason : <strong id="mcu-dist-lbl">${st.dist}</strong> cm</label>
            <input type="range" id="mcu-dist" min="5" max="100" value="${st.dist}" style="width:100%;">
            <label class="lab-panel-label">🌡️ Température : <strong id="mcu-temp-lbl">${st.temp}</strong> °C</label>
            <input type="range" id="mcu-temp" min="0" max="45" value="${st.temp}" style="width:100%;">
          </div>
        </div>

        <div class="lab-side-col">
          <div class="lab-subtabs">
            <button type="button" class="lab-subtab ${st.mode === 'blocks' ? 'active' : ''}" data-mmode="blocks">🧩 Blocs rapides</button>
            <button type="button" class="lab-subtab ${st.mode === 'js' ? 'active' : ''}" data-mmode="js">💻 Code JS</button>
          </div>
          <div class="lab-code-panel">
            ${st.mode === 'blocks' ? `
              <div class="lab-panel-label">Programme automatique actif :</div>
              <pre class="lab-code-mirror">${st.code}</pre>
              <div class="lab-muted">Fais glisser les curseurs Ultrason &amp; Température pour voir la voiture, la barrière et les LEDs réagir en direct !</div>
            ` : `
              <div class="lab-panel-label">function loop(api)</div>
              <textarea id="mcu-code" class="lab-code-editor" rows="9" spellcheck="false">${st.code}</textarea>
            `}
            <div id="mcu-error" class="lab-error-box ${st.error ? '' : 'hidden'}">${st.error}</div>
          </div>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-green" id="mcu-verify-btn">✅ Tester &amp; Valider</button>
            <button type="button" class="btn btn-orange" id="mcu-example-btn">💡 Charger exemple</button>
          </div>
        </div>
      </div>
    `;
  },

  bindMcu() {
    const c = this.container;
    const st = this.mcuState;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.desc, hints: st.mission.hints || [] });
    c.querySelector('#mcu-mission-sel')?.addEventListener('change', (e) => {
      st.missionNum = Number(e.target.value); st.customSeed = null;
      st.mission = this.generateMcuMission(st.tier, st.missionNum);
      st.code = st.mission.code;
      this.render();
    });
    c.querySelector('#mcu-rand-btn')?.addEventListener('click', () => {
      st.customSeed = Date.now() & 0xffffff;
      st.mission = this.generateMcuMission(st.tier, 1, st.customSeed);
      st.code = st.mission.code;
      this.render();
    });
    c.querySelectorAll('[data-mmode]').forEach(b => b.addEventListener('click', () => { st.mode = b.dataset.mmode; this.render(); }));
    c.querySelector('#mcu-code')?.addEventListener('input', (e) => { st.code = e.target.value; });
    c.querySelector('#mcu-dist')?.addEventListener('input', (e) => {
      st.dist = Number(e.target.value);
      const lbl = c.querySelector('#mcu-dist-lbl'); if (lbl) lbl.textContent = st.dist;
      this.syncMcuVisuals();
    });
    c.querySelector('#mcu-temp')?.addEventListener('input', (e) => {
      st.temp = Number(e.target.value);
      const lbl = c.querySelector('#mcu-temp-lbl'); if (lbl) lbl.textContent = st.temp;
      this.syncMcuVisuals();
    });
    c.querySelector('#mcu-btn-a')?.addEventListener('click', () => { st.btnA = !st.btnA; c.querySelector('#mcu-btn-a')?.classList.toggle('pressed', st.btnA); });
    c.querySelector('#mcu-btn-b')?.addEventListener('click', () => { st.btnB = !st.btnB; c.querySelector('#mcu-btn-b')?.classList.toggle('pressed', st.btnB); });
    c.querySelector('#mcu-example-btn')?.addEventListener('click', () => { st.code = st.mission.code; this.render(); });
    c.querySelector('#mcu-verify-btn')?.addEventListener('click', () => {
      try {
        if (st.mission.validate((env) => this.runMcuOnce(env))) {
          this.award(st.mission.id, '🎉 Programme embarqué validé !', 25);
          this.render();
        } else {
          window.Adilou.Audio?.playError();
          window.Adilou.App?.toast('Certains scénarios capteurs échouent encore.');
        }
      } catch (err) {
        window.Adilou.Audio?.playError();
        window.Adilou.App?.toast(`Erreur JS : ${err.message}`);
      }
    });
    this.startMcuLoop();
  }
};
