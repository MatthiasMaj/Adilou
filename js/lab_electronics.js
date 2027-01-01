window.Adilou = window.Adilou || {};

window.Adilou.LabElectronics = {
  tab: 'breadboard', // 'breadboard' | 'logic' | 'mcu'
  container: null,
  mcuTimer: null,
  rafId: null,
  animTime: 0,
  lastFrameAt: 0,

  BB_W: 640,
  BB_H: 360,
  WIRE_COLORS: ['#f97316', '#38bdf8', '#22c55e', '#facc15', '#a855f7', '#fb7185'],
  COMP_META: {
    resistor: { icon: '〰️', label: '330Ω' },
    led:      { icon: '💡', label: 'LED' },
    switch:   { icon: '🔘', label: 'Interr.' },
    buzzer:   { icon: '🔊', label: 'Buzzer' },
    ldr:      { icon: '☀️', label: 'Lumière' }
  },

  MCU_ICONS: {
    blank: '0000000000000000000000000',
    ok:    '0000000001000100101000100',
    alert: '0010000100001000000000100',
    heart: '0101011111111110111000100',
    arrow: '0010001110101010010000100',
    hot:   '1010101010101010101010101',
    cold:  '0010010101011101010100100'
  },

  bbState: {
    tier: null, missionNum: 1, customSeed: null, mission: null,
    light: 50, parts: [], wires: [], nextId: 1,
    selectedTerm: null, dragWire: null, dragPart: null, hoverTerm: null,
    eraseMode: false, moveMode: false,
    statusMsg: 'Tire un fil d’une borne ● à une autre — ou déplace librement les blocs !'
  },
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

    const parts = [{ id: 'bat', type: 'battery', x: 78, y: 180 }];
    const wires = [];
    let wid = 1;
    const addW = (from, to, color) => wires.push({ id: `w${wid++}`, from, to, color });

    const topY = wantParallel ? 115 : 135;
    const seriesList = [];
    if (wantSwitch) seriesList.push({ id: 'sw1', type: 'switch', closed: true });
    if (wantLdr) seriesList.push({ id: 'ldr1', type: 'ldr' });
    seriesList.push({ id: 'r1', type: 'resistor' });
    seriesList.push({ id: 'led1', type: 'led' });
    if (wantBuzzer) seriesList.push({ id: 'buz1', type: 'buzzer' });

    const startX = 215;
    const spacing = seriesList.length >= 4 ? 112 : 132;
    let prevTerm = 'bat:a';
    seriesList.forEach((comp, i) => {
      parts.push({ ...comp, x: startX + i * spacing, y: topY });
      addW(prevTerm, `${comp.id}:a`, this.WIRE_COLORS[i % this.WIRE_COLORS.length]);
      prevTerm = `${comp.id}:b`;
    });
    addW(prevTerm, 'bat:b', '#38bdf8');

    if (wantParallel) {
      parts.push({ id: 'r2', type: 'resistor', x: 280, y: 245 });
      parts.push({ id: 'led2', type: 'led', x: 450, y: 245 });
      addW('bat:a', 'r2:a', '#facc15');
      addW('r2:b', 'led2:a', '#a855f7');
      addW('led2:b', 'bat:b', '#22c55e');
    }

    const reqs = [];
    if (wantParallel) reqs.push('2 LEDs en dérivation');
    else reqs.push('1 LED protégée (330Ω)');
    if (wantSwitch) reqs.push('1 interrupteur ON');
    if (wantBuzzer) reqs.push('1 buzzer');
    if (wantLdr) reqs.push('1 photorésistance LDR');

    // In GS/CP, place components ready on the bench (no wires) so kids just plug the wires!
    const starterParts = tier === 'gs_cp'
      ? parts.map(p => p.type === 'switch' ? { ...p, closed: true } : { ...p })
      : [{ id: 'bat', type: 'battery', x: 78, y: 180 }];

    // Tailored "Pourquoi & Comment" for EVERY mission (why each component is needed & how it works)
    const whyHow = [
      '🛡️ <strong>Pourquoi une résistance 330 Ω ?</strong> Sans elle, le courant de la pile serait trop fort et grillerait instantanément la LED. Elle freine le courant pour rester dans une zone sûre (~10–25 mA).'
    ];
    if (wantSwitch) {
      whyHow.push('🔘 <strong>Pourquoi un interrupteur ?</strong> Il permet d’ouvrir ou fermer la boucle électrique à volonté : ouvert = courant coupé, fermé = courant qui circule.');
    }
    if (wantParallel) {
      whyHow.push('🔀 <strong>Pourquoi 2 LED en dérivation (parallèle) ?</strong> Chaque LED possède sa propre boucle reliée au + et au − : si une LED s’éteint ou grille, l’autre continue de briller avec la même force !');
    }
    if (wantBuzzer) {
      whyHow.push('🔊 <strong>Pourquoi un buzzer ?</strong> Il transforme l’énergie électrique en vibration sonore (alerte) dès qu’il est traversé par un courant.');
    }
    if (wantLdr) {
      whyHow.push('☀️ <strong>Pourquoi une photorésistance (LDR) ?</strong> Sa résistance baisse quand la luminosité augmente : plus il fait clair, plus le courant (et la vitesse des électrons !) augmente.');
    }

    return {
      id, tier, num, voltage,
      title: `${numLbl} (${voltage}V)`,
      desc: `Raccorde les fils entre la pile et les composants : ${reqs.join(' + ')} !`,
      story: `Raccorde des fils souples de la borne +${voltage}V jusqu’à la borne − GND pour alimenter : ${reqs.join(' + ')} !`,
      whyHow,
      hasLdr: wantLdr,
      steps: [
        tier === 'gs_cp' ? 'Les composants sont déjà posés sur la table' : `Ajoute : ${reqs.join(' + ')}`,
        'Tire un fil d’une borne ● à une autre (ou clique ● puis ●)',
        'Clique ✅ Vérifier le défi !'
      ],
      hints: [
        `Une LED sans résistance 330Ω sur sa branche brûle ! Relie toujours la pile + → 330Ω → LED → pile −.`,
        `Clique 💡 Câbler exemple pour voir tous les fils raccordés proprement (${reqs.join(', ')}).`
      ],
      example: { parts, wires },
      starterParts,
      check: (sim, placedParts) => {
        if (sim.shortCircuit || sim.unprotectedLed) return false;
        if (sim.ledsOn < (wantParallel ? 2 : 1)) return false;
        if (wantSwitch && !(placedParts || []).some(c => c.type === 'switch')) return false;
        if (wantBuzzer && sim.buzzersOn < 1) return false;
        if (wantLdr && !(placedParts || []).some(c => c.type === 'ldr')) return false;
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
      this.loadBreadboardStarter();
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

  loadBreadboardStarter() {
    const st = this.bbState;
    st.parts = JSON.parse(JSON.stringify(st.mission.starterParts || [{ id: 'bat', type: 'battery', x: 78, y: 180 }]));
    st.wires = [];
    st.selectedTerm = null;
    st.dragWire = null;
    st.dragPart = null;
    st.eraseMode = false;
    st.moveMode = false;
    st.statusMsg = 'Tire un fil d’une borne ● à une autre — ou déplace librement les blocs !';
  },

  getTerminalCoords(part) {
    if (part.type === 'battery') {
      return { a: { x: part.x, y: part.y - 58 }, b: { x: part.x, y: part.y + 58 } };
    }
    return { a: { x: part.x - 46, y: part.y }, b: { x: part.x + 46, y: part.y } };
  },

  getTerminalPos(termKey) {
    const [pid, side] = String(termKey).split(':');
    const p = this.bbState.parts.find(x => x.id === pid);
    if (!p) return null;
    return this.getTerminalCoords(p)[side] || null;
  },

  wireControlPoint(p1, p2, idx = 0) {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const sag = 24 + (idx % 3) * 14;
    return { x: mx, y: Math.min(this.BB_H - 18, my + (p1.y > 200 ? -sag * 0.45 : sag)) };
  },

  // Real graph-based Ohm solver over connected wire terminals
  solveBreadboard(parts, wires, lightPct = 50, voltage = 9.0) {
    // Real photoresistor (LDR) physics: dark (0%) = 5000 Ω (blocks current), bright (100%) = 100 Ω (lets current flow!)
    const rLdr = Math.round(5000 - (lightPct / 100) * 4900);
    const adj = {};
    const addEdge = (u, v, edge) => {
      if (!adj[u]) adj[u] = [];
      if (!adj[v]) adj[v] = [];
      adj[u].push({ to: v, ...edge });
      adj[v].push({ to: u, ...edge, rev: true });
    };

    (wires || []).forEach(w => {
      addEdge(w.from, w.to, { kind: 'wire', wireId: w.id, R: 0.5 });
    });

    (parts || []).forEach(p => {
      if (p.type === 'battery') return;
      if (p.type === 'switch') {
        if (p.closed) addEdge(`${p.id}:a`, `${p.id}:b`, { kind: 'part', partId: p.id, partType: 'switch', R: 0.5 });
        return;
      }
      const R = p.type === 'resistor' ? 330 : p.type === 'led' ? 60 : p.type === 'buzzer' ? 180 : p.type === 'ldr' ? rLdr : 1;
      addEdge(`${p.id}:a`, `${p.id}:b`, { kind: 'part', partId: p.id, partType: p.type, R });
    });

    const paths = [];
    const litLeds = new Set();
    const litBuzzers = new Set();
    const activeWires = {}; // wireId -> rev(boolean)

    const dfs = (u, visited, totalR, hasLed, hasBuzzer, ledIds, buzIds, wireTrail) => {
      if (paths.length > 32) return;
      if (u === 'bat:b') {
        paths.push({ R: totalR, hasLed, hasBuzzer, ledIds, buzIds, wireTrail });
        return;
      }
      const edges = adj[u] || [];
      for (const e of edges) {
        if (visited.has(e.to)) continue;
        visited.add(e.to);
        dfs(
          e.to, visited, totalR + e.R,
          hasLed || e.partType === 'led',
          hasBuzzer || e.partType === 'buzzer',
          e.partType === 'led' ? ledIds.concat([e.partId]) : ledIds,
          e.partType === 'buzzer' ? buzIds.concat([e.partId]) : buzIds,
          e.kind === 'wire' ? wireTrail.concat([{ id: e.wireId, rev: !!e.rev }]) : wireTrail
        );
        visited.delete(e.to);
      }
    };
    dfs('bat:a', new Set(['bat:a']), 0, false, false, [], [], []);

    let shortCircuit = false, unprotectedLed = false, invSum = 0;
    paths.forEach(p => {
      if (p.R < 20) shortCircuit = true;
      if (p.hasLed && p.R < 150) unprotectedLed = true;
      if (p.R > 0) invSum += 1 / p.R;
      p.ledIds.forEach(id => litLeds.add(id));
      p.buzIds.forEach(id => litBuzzers.add(id));
      p.wireTrail.forEach(w => { activeWires[w.id] = w.rev; });
    });

    const closed = paths.length > 0;
    const eqR = closed && invSum > 0 ? Math.round(1 / invSum) : Infinity;
    const currentMa = closed && !shortCircuit ? Math.round((voltage / eqR) * 1000) : (shortCircuit ? 999 : 0);

    return { closed, eqR, currentMa, shortCircuit, unprotectedLed, ledsOn: litLeds.size, buzzersOn: litBuzzers.size, litLeds, litBuzzers, activeWires, rLdr, pathCount: paths.length };
  },

  startBreadboardAnim() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (typeof this.electronPhase !== 'number') this.electronPhase = 0;
    this.lastFrameAt = performance.now();
    const loop = (now) => {
      const canvas = this.container?.querySelector('#bb-wire-canvas');
      if (!canvas || this.tab !== 'breadboard') { this.rafId = null; return; }
      const dt = Math.max(0, Math.min(0.08, (now - this.lastFrameAt) / 1000));
      this.lastFrameAt = now;
      this.animTime += dt;
      const st = this.bbState;
      const sim = this.solveBreadboard(st.parts, st.wires, st.light, st.mission.voltage);
      // Integrate electron phase smoothly using instantaneous current (physically faithful: 0% dark = slow, 100% bright = fast when LDR is wired!)
      const hasLdr = st.parts.some(p => p.type === 'ldr');
      const eSpd = sim.shortCircuit
        ? 2.6
        : sim.closed
          ? (hasLdr
              ? Math.min(2.4, Math.max(0.06, (sim.currentMa / 12) * (0.4 + (st.light / 100) * 1.4)))
              : Math.min(2.0, Math.max(0.18, sim.currentMa / 18)))
          : 0;
      this.electronPhase = (this.electronPhase + dt * eSpd) % 1;
      this.drawWorkbench(canvas);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  },

  drawWorkbench(canvas) {
    const ctx = canvas.getContext('2d');
    const W = this.BB_W, H = this.BB_H;
    const st = this.bbState;
    const sim = this.solveBreadboard(st.parts, st.wires, st.light, st.mission.voltage);
    const hasLdrPlaced = st.parts.some(p => p.type === 'ldr');

    // Lab workbench surface (subtle ambient brightness cue when slider moves)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);
    if (st.light > 0) {
      ctx.fillStyle = `rgba(250, 204, 21, ${(st.light / 100) * 0.08})`;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.strokeStyle = 'rgba(148,163,184,0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // 1. Draw flexible Bézier wires + glowing animated electrons
    const eRadius = sim.shortCircuit ? 5.2 : Math.min(5.0, Math.max(3.0, 2.8 + (sim.currentMa / 18)));
    const phase = typeof this.electronPhase === 'number' ? this.electronPhase : 0;
    st.wires.forEach((w, idx) => {
      const p1 = this.getTerminalPos(w.from);
      const p2 = this.getTerminalPos(w.to);
      if (!p1 || !p2) return;
      const cp = this.wireControlPoint(p1, p2, idx);
      const active = sim.activeWires.hasOwnProperty(w.id);

      // Wire shadow
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(cp.x, cp.y, p2.x, p2.y);
      ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.stroke();
      // Wire jacket
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(cp.x, cp.y, p2.x, p2.y);
      ctx.strokeStyle = (sim.shortCircuit && active) ? '#ef4444' : w.color;
      ctx.lineWidth = active ? 5.5 : 4.5;
      ctx.stroke();

      // Animated electrons following the curve smoothly (speed & glow follow current + brightness)
      if (active) {
        const rev = sim.activeWires[w.id];
        const count = 4;
        for (let i = 0; i < count; i++) {
          let t = (((i / count) + phase) % 1 + 1) % 1;
          if (rev) t = 1 - t;
          const u = 1 - t;
          const ex = u * u * p1.x + 2 * u * t * cp.x + t * t * p2.x;
          const ey = u * u * p1.y + 2 * u * t * cp.y + t * t * p2.y;
          ctx.beginPath(); ctx.arc(ex, ey, eRadius, 0, Math.PI * 2);
          ctx.fillStyle = sim.shortCircuit ? '#fde047' : '#e0f2fe';
          ctx.shadowColor = sim.shortCircuit ? '#ef4444' : '#38bdf8';
          ctx.shadowBlur = hasLdrPlaced ? (4 + (st.light / 100) * 12) : 10;
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }

      // Eraser indicator in erase mode
      if (st.eraseMode) {
        const mx = 0.25 * p1.x + 0.5 * cp.x + 0.25 * p2.x;
        const my = 0.25 * p1.y + 0.5 * cp.y + 0.25 * p2.y;
        ctx.beginPath(); ctx.arc(mx, my, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#dc2626'; ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('✕', mx, my + 3.5);
      }
    });

    // 2. Active rubber-band wire while dragging or selecting
    if (st.dragWire) {
      const p1 = this.getTerminalPos(st.dragWire.from);
      if (p1) {
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(st.dragWire.x, st.dragWire.y);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
      }
    }

    // 3. Draw realistic components
    st.parts.forEach(p => {
      const tc = this.getTerminalCoords(p);
      // Metal leads
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(tc.a.x, tc.a.y); ctx.lineTo(tc.b.x, tc.b.y); ctx.stroke();

      if (p.type === 'battery') {
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(p.x - 28, p.y - 44, 56, 88, 10) : ctx.rect(p.x - 28, p.y - 44, 56, 88);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#dc2626'; ctx.fillRect(p.x - 26, p.y - 42, 52, 24);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('+', p.x, p.y - 25);
        ctx.fillStyle = '#facc15'; ctx.font = 'bold 13px sans-serif';
        ctx.fillText(`${st.mission.voltage}V`, p.x, p.y + 5);
        ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 16px sans-serif';
        ctx.fillText('−', p.x, p.y + 34);
      } else if (p.type === 'resistor') {
        ctx.fillStyle = '#e7d5b2'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
        ctx.fillRect(p.x - 26, p.y - 12, 52, 24); ctx.strokeRect(p.x - 26, p.y - 12, 52, 24);
        // Color bands: orange, orange, brown, gold (330 ohm)
        ['#f97316', '#f97316', '#78350f', '#eab308'].forEach((col, i) => {
          ctx.fillStyle = col; ctx.fillRect(p.x - 18 + i * 10, p.y - 11, 5, 22);
        });
        ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('330Ω', p.x, p.y + 26);
      } else if (p.type === 'led') {
        const lit = sim.litLeds.has(p.id);
        if (lit) {
          const pulse = 24 + Math.sin(this.animTime * 8) * 5;
          const gr = ctx.createRadialGradient(p.x, p.y - 4, 4, p.x, p.y - 4, pulse);
          gr.addColorStop(0, sim.unprotectedLed ? 'rgba(239,68,68,0.95)' : 'rgba(250,204,21,0.92)');
          gr.addColorStop(1, 'rgba(250,204,21,0)');
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y - 4, pulse, 0, Math.PI * 2); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, 17, 0, Math.PI * 2);
        ctx.fillStyle = lit ? (sim.unprotectedLed ? '#ef4444' : '#fde047') : '#334155';
        ctx.fill(); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = lit ? '#0f172a' : '#fff'; ctx.font = '15px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('💡', p.x, p.y + 5);
        ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText('LED', p.x, p.y + 30);
      } else if (p.type === 'switch') {
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = p.closed ? '#22c55e' : '#f97316'; ctx.lineWidth = 2;
        ctx.fillRect(p.x - 28, p.y - 14, 56, 28); ctx.strokeRect(p.x - 28, p.y - 14, 56, 28);
        ctx.strokeStyle = p.closed ? '#4ade80' : '#fb923c'; ctx.lineWidth = 4; ctx.beginPath();
        ctx.moveTo(p.x - 18, p.y + 2);
        ctx.lineTo(p.x + 18, p.closed ? p.y + 2 : p.y - 16);
        ctx.stroke();
        ctx.fillStyle = p.closed ? '#86efac' : '#fdba74'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(p.closed ? 'ON (cliquer)' : 'OFF (cliquer)', p.x, p.y + 27);
      } else if (p.type === 'buzzer') {
        const lit = sim.litBuzzers.has(p.id);
        if (lit) {
          const rr = 18 + (this.animTime * 34) % 20;
          ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56,189,248,${1 - (rr - 18) / 20})`; ctx.lineWidth = 2; ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, 18, 0, Math.PI * 2);
        ctx.fillStyle = lit ? '#0284c7' : '#334155'; ctx.fill();
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🔊', p.x, p.y + 5);
        ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('Buzzer', p.x, p.y + 30);
      } else if (p.type === 'ldr') {
        ctx.beginPath(); ctx.arc(p.x, p.y, 18, 0, Math.PI * 2);
        ctx.fillStyle = '#78350f'; ctx.fill();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('☀️', p.x, p.y + 5);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px sans-serif'; ctx.fillText(`${sim.rLdr}Ω`, p.x, p.y + 30);
      }

      // Draw big clickable/draggable terminal posts (a & b)
      ['a', 'b'].forEach(side => {
        const key = `${p.id}:${side}`;
        const pt = tc[side];
        const isSel = st.selectedTerm === key || st.dragWire?.from === key;
        const isHov = st.hoverTerm === key;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, isSel || isHov ? 11 : 8.5, 0, Math.PI * 2);
        ctx.fillStyle = p.type === 'battery' ? (side === 'a' ? '#ef4444' : '#3b82f6') : (isSel ? '#facc15' : '#cbd5e1');
        ctx.fill();
        ctx.strokeStyle = isSel || isHov ? '#fde047' : '#0f172a';
        ctx.lineWidth = isSel || isHov ? 3 : 2;
        ctx.stroke();
      });

      // Red single-item delete badge on every non-battery component in Gomme mode
      if (st.eraseMode && p.type !== 'battery') {
        const bx = p.x + 28, by = p.y - 22;
        ctx.beginPath(); ctx.arc(bx, by, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#dc2626'; ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('✕', bx, by + 3.5);
      }
    });

    // Sparks on short-circuit / unprotected LED
    if (sim.shortCircuit || sim.unprotectedLed) {
      for (let s = 0; s < 6; s++) {
        const sx = 120 + ((Math.sin(this.animTime * 11 + s * 2) * 0.5 + 0.5) * 320);
        const sy = 90 + ((Math.cos(this.animTime * 13 + s * 3) * 0.5 + 0.5) * 160);
        ctx.fillStyle = s % 2 ? '#fde047' : '#ef4444';
        ctx.beginPath(); ctx.arc(sx, sy, 3 + (s % 2) * 2, 0, Math.PI * 2); ctx.fill();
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
    const rPill = c.querySelector('#mcu-rule-pill');
    if (rPill) rPill.textContent = `📡 ${st.dist} cm • 🌡️ ${st.temp}°C → LEDs D1=${st.pins.D1} D2=${st.pins.D2} D3=${st.pins.D3} • Servo ${st.servo}°`;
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
    const sim = this.solveBreadboard(st.parts, st.wires, st.light, m.voltage);
    const completed = window.Adilou.Storage.getLab().completed || [];

    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`elec_bb_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Platine ${n}/10</option>`;
    }).join('');

    const msg = sim.shortCircuit
      ? '🔥 COURT-CIRCUIT détecté ! Coupe le fil rouge direct et ajoute une résistance 330Ω.'
      : sim.unprotectedLed
        ? '⚠️ LED non protégée ! Ajoute une résistance 330Ω sur la même branche.'
        : sim.closed
          ? `✅ Circuit fermé ! ${sim.ledsOn} LED(s) allumée(s), courant ${sim.currentMa} mA.`
          : st.statusMsg || 'Tire un fil d’une borne ● à une autre (ou clique ● puis ●).';

    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: m.id, emoji: '⚡', title: m.title,
        realLife: window.Adilou.Lab.REAL_LIFE.electronics,
        story: m.story || m.desc, steps: m.steps || [], hints: m.hints || [],
        done: completed.includes(m.id), rewardCoins: 20, rewardStars: 1
      })}
      ${Array.isArray(m.whyHow) && m.whyHow.length ? `
        <div class="lab-analogy-box" style="margin:0 0 12px;background:#fffbeb;border:2px solid #182230;border-left:5px solid #2563eb;color:#1e293b;">
          <div style="font-weight:800;margin-bottom:4px;">🧠 Pourquoi & Comment réussir cette mission ?</div>
          ${m.whyHow.map(line => `<div style="margin:3px 0;font-size:0.88rem;">${line}</div>`).join('')}
        </div>
      ` : ''}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="bb-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="bb-rand-btn">🎲 Aléatoire</button>
            <button type="button" class="lab-tool-btn bb-move-btn ${st.moveMode ? 'active' : ''}" id="bb-move-btn">${st.moveMode ? '✋ Déplacer ON' : '✋ Déplacer'}</button>
            <button type="button" class="lab-tool-btn fac-erase-btn ${st.eraseMode ? 'active' : ''}" id="bb-erase-btn">${st.eraseMode ? '🗑️ Gomme ON' : '🗑️ Gomme'}</button>
          </div>
          <div class="bb-add-bar">
            <span class="lab-muted">Ajouter :</span>
            ${Object.entries(this.COMP_META).map(([type, meta]) =>
              `<button type="button" class="lab-tool-btn" data-bb-add="${type}">+ ${meta.icon} ${meta.label}</button>`
            ).join('')}
          </div>
          <div class="bb-wire-tip">🔌 <strong>Raccorder un fil :</strong> tire d’une borne <code>●</code> vers une autre (ou clique <code>●</code> puis <code>●</code>). Déplace un composant par son corps, clique un interrupteur pour ON/OFF !</div>
          <div class="lab-canvas-wrap">
            <canvas id="bb-wire-canvas" class="bb-wire-canvas" width="${this.BB_W}" height="${this.BB_H}"></canvas>
          </div>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-green" id="bb-verify-btn">✅ Vérifier le défi</button>
            <button type="button" class="btn btn-orange" id="bb-example-btn">💡 Câbler exemple</button>
            <button type="button" class="btn btn-cream" id="bb-clear-wires-btn">✂️ Enlever fils</button>
            <button type="button" class="btn btn-cream" id="bb-clear-btn">🧹 Réinit</button>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">📟 Multimètre en direct</div>
            <div class="elec-meter-grid">
              <div class="elec-meter"><span>Tension</span><strong>${m.voltage.toFixed(1)} V</strong></div>
              <div class="elec-meter"><span>Résistance</span><strong id="bb-meter-r">${sim.eqR === Infinity ? '∞ Ω' : sim.eqR + ' Ω'}</strong></div>
              <div class="elec-meter"><span>Courant</span><strong id="bb-meter-i">${sim.currentMa} mA</strong></div>
              <div class="elec-meter"><span>Fils posés</span><strong id="bb-meter-wires">${st.wires.length}</strong></div>
            </div>
            <div class="lab-status-bar ${sim.shortCircuit || sim.unprotectedLed ? 'err' : sim.closed ? 'ok' : ''}" id="bb-status-bar" style="margin-top:10px;">${msg}</div>
          </div>
          <div class="lab-code-panel">
            <label class="lab-panel-label" for="bb-light">☀️ Luminosité ambiante (Capteur lumière : <span id="bb-light-val">${st.light}</span>%)</label>
            <input type="range" id="bb-light" min="0" max="100" value="${st.light}" style="width:100%;">
            <div class="lab-muted">
              Frein lumière = <strong id="bb-ldr-val">${sim.rLdr} Ω</strong> —
              ${st.parts.some(p => p.type === 'ldr')
                ? 'regarde les électrons accélérer quand la luminosité monte !'
                : '<strong>ajoute une photorésistance (LDR)</strong> dans le circuit pour voir la luminosité faire varier la vitesse des électrons !'}
            </div>
            <div class="lab-analogy-box">
              💧 <strong>Analogie eau :</strong> Pile (<strong>${m.voltage.toFixed(1)}V</strong>) = pression • Résistance (<strong>330Ω</strong>) = rétrécissement qui protège la LED • Courant (<strong>mA</strong>) = débit.<br>
              📐 <strong>Loi d’Ohm :</strong> <code>I = U ÷ R</code> → plus R est grand, moins le courant passe !
            </div>
          </div>
        </div>
      </div>
    `;
  },

  syncBreadboardReadouts() {
    const c = this.container, st = this.bbState;
    if (!c || !st.mission) return;
    const sim = this.solveBreadboard(st.parts, st.wires, st.light, st.mission.voltage);
    const elLight = c.querySelector('#bb-light-val'); if (elLight) elLight.textContent = st.light;
    const elLdr = c.querySelector('#bb-ldr-val'); if (elLdr) elLdr.textContent = `${sim.rLdr} Ω`;
    const elR = c.querySelector('#bb-meter-r'); if (elR) elR.textContent = sim.eqR === Infinity ? '∞ Ω' : `${sim.eqR} Ω`;
    const elI = c.querySelector('#bb-meter-i'); if (elI) elI.textContent = `${sim.currentMa} mA`;
    const elW = c.querySelector('#bb-meter-wires'); if (elW) elW.textContent = st.wires.length;
    const sb = c.querySelector('#bb-status-bar');
    if (sb) {
      sb.classList.toggle('err', sim.shortCircuit || sim.unprotectedLed);
      sb.classList.toggle('ok', !sim.shortCircuit && !sim.unprotectedLed && sim.closed);
      sb.textContent = sim.shortCircuit
        ? '🔥 COURT-CIRCUIT détecté ! Coupe le fil rouge direct et ajoute une résistance 330Ω.'
        : sim.unprotectedLed
          ? '⚠️ LED non protégée ! Ajoute une résistance 330Ω sur la même branche.'
          : sim.closed
            ? `✅ Circuit fermé ! ${sim.ledsOn} LED(s) allumée(s), courant ${sim.currentMa} mA.`
            : (st.statusMsg || 'Tire un fil d’une borne ● à une autre (ou clique ● puis ●).');
    }
  },

  findTerminalAt(x, y, maxR = 15) {
    for (const p of this.bbState.parts) {
      const tc = this.getTerminalCoords(p);
      for (const side of ['a', 'b']) {
        if (Math.hypot(tc[side].x - x, tc[side].y - y) <= maxR) return `${p.id}:${side}`;
      }
    }
    return null;
  },

  findPartBodyAt(x, y) {
    for (let i = this.bbState.parts.length - 1; i >= 0; i--) {
      const p = this.bbState.parts[i];
      if (p.type === 'battery') {
        if (Math.abs(p.x - x) <= 32 && Math.abs(p.y - y) <= 44) return p;
      } else {
        if (Math.abs(p.x - x) <= 34 && Math.abs(p.y - y) <= 26) return p;
      }
    }
    return null;
  },

  findWireAt(x, y) {
    const st = this.bbState;
    for (let i = st.wires.length - 1; i >= 0; i--) {
      const w = st.wires[i];
      const p1 = this.getTerminalPos(w.from), p2 = this.getTerminalPos(w.to);
      if (!p1 || !p2) continue;
      const cp = this.wireControlPoint(p1, p2, i);
      for (let t = 0.08; t <= 0.92; t += 0.06) {
        const u = 1 - t;
        const wx = u * u * p1.x + 2 * u * t * cp.x + t * t * p2.x;
        const wy = u * u * p1.y + 2 * u * t * cp.y + t * t * p2.y;
        if (Math.hypot(wx - x, wy - y) <= 13) return i;
      }
    }
    return -1;
  },

  connectWire(from, to) {
    if (!from || !to || from === to) return false;
    const st = this.bbState;
    const exists = st.wires.some(w => (w.from === from && w.to === to) || (w.from === to && w.to === from));
    if (exists) return false;
    const color = this.WIRE_COLORS[st.wires.length % this.WIRE_COLORS.length];
    st.wires.push({ id: `w_${st.nextId++}`, from, to, color });
    window.Adilou.Audio?.playPop();
    return true;
  },

  bindBreadboard() {
    const c = this.container;
    const st = this.bbState;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.desc, hints: st.mission.hints || [] });
    c.querySelector('#bb-mission-sel')?.addEventListener('change', (e) => {
      st.missionNum = Number(e.target.value); st.customSeed = null;
      st.mission = this.generateBreadboardMission(st.tier, st.missionNum);
      this.loadBreadboardStarter(); this.render();
    });
    c.querySelector('#bb-rand-btn')?.addEventListener('click', () => {
      st.customSeed = Date.now() & 0xffffff;
      st.mission = this.generateBreadboardMission(st.tier, 1, st.customSeed);
      this.loadBreadboardStarter(); this.render();
    });
    c.querySelector('#bb-move-btn')?.addEventListener('click', () => {
      st.moveMode = !st.moveMode;
      if (st.moveMode) st.eraseMode = false;
      st.selectedTerm = null;
      this.render();
    });
    c.querySelector('#bb-erase-btn')?.addEventListener('click', () => {
      st.eraseMode = !st.eraseMode;
      if (st.eraseMode) st.moveMode = false;
      st.selectedTerm = null;
      st.statusMsg = st.eraseMode
        ? '🗑️ Gomme ON : clique un fil ou un composant ajouté pour le supprimer (la pile est protégée).'
        : 'Tire un fil d’une borne ● à une autre — ou déplace librement les blocs !';
      this.render();
    });
    c.querySelectorAll('[data-bb-add]').forEach(b => b.addEventListener('click', () => {
      const type = b.dataset.bbAdd;
      const idx = st.parts.length;
      const x = Math.min(this.BB_W - 80, 220 + ((idx * 95) % 340));
      const y = 100 + ((idx * 65) % 190);
      st.parts.push({ id: `${type}_${st.nextId++}`, type, x, y, closed: true });
      st.eraseMode = false;
      st.moveMode = false;
      window.Adilou.Audio?.playPop();
      this.render();
    }));

    const canvas = c.querySelector('#bb-wire-canvas');
    if (canvas) {
      const pos = (e) => {
        const r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) / r.width * this.BB_W, y: (e.clientY - r.top) / r.height * this.BB_H };
      };
      let downPos = null;
      let moved = false;

      canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        canvas.setPointerCapture(e.pointerId);
        const pt = pos(e); downPos = pt; moved = false;

        // Persistent Eraser Mode: delete 1 non-battery component (+ attached wires) OR 1 wire!
        if (st.eraseMode) {
          const badgePart = st.parts.slice().reverse().find(p => p.type !== 'battery' && Math.hypot((p.x + 28) - pt.x, (p.y - 22) - pt.y) <= 13);
          const bodyPart = badgePart || this.findPartBodyAt(pt.x, pt.y);
          if (bodyPart && bodyPart.type !== 'battery') {
            const pid = bodyPart.id;
            st.parts = st.parts.filter(x => x.id !== pid);
            st.wires = st.wires.filter(w => !w.from.startsWith(`${pid}:`) && !w.to.startsWith(`${pid}:`));
            st.selectedTerm = null;
            st.statusMsg = '🗑️ Composant supprimé (et ses fils). Clique Gomme pour arrêter.';
            window.Adilou.Audio?.playPop();
            this.render();
            return;
          }
          const wIdx = this.findWireAt(pt.x, pt.y);
          if (wIdx >= 0) {
            st.wires.splice(wIdx, 1);
            st.statusMsg = '🗑️ Fil supprimé ! Clique Gomme pour arrêter.';
            window.Adilou.Audio?.playPop();
            this.render();
            return;
          }
          if (bodyPart && bodyPart.type === 'battery') {
            window.Adilou.Audio?.playError();
            window.Adilou.App?.toast('La pile est protégée et ne peut pas être supprimée !');
          }
          return;
        }

        // Move mode: grab ANY component anywhere (including near terminals & battery!)
        if (st.moveMode) {
          const body = this.findPartBodyAt(pt.x, pt.y) || (() => {
            const t = this.findTerminalAt(pt.x, pt.y, 18);
            return t ? st.parts.find(x => x.id === t.split(':')[0]) : null;
          })();
          if (body) {
            st.dragPart = { id: body.id, ox: pt.x - body.x, oy: pt.y - body.y };
            canvas.style.cursor = 'grabbing';
          }
          return;
        }

        // Normal mode: terminal post starts a wire, body drags ANY component (including battery!)
        const term = this.findTerminalAt(pt.x, pt.y, 15);
        if (term) {
          st.dragWire = { from: term, x: pt.x, y: pt.y };
          return;
        }
        const body = this.findPartBodyAt(pt.x, pt.y);
        if (body) {
          st.dragPart = { id: body.id, ox: pt.x - body.x, oy: pt.y - body.y };
          canvas.style.cursor = 'grabbing';
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        const pt = pos(e);
        if (downPos && Math.hypot(pt.x - downPos.x, pt.y - downPos.y) > 7) moved = true;
        st.hoverTerm = st.moveMode ? null : this.findTerminalAt(pt.x, pt.y, 15);
        if (st.dragWire) {
          st.dragWire.x = pt.x; st.dragWire.y = pt.y;
          canvas.style.cursor = 'crosshair';
        } else if (st.dragPart) {
          const p = st.parts.find(x => x.id === st.dragPart.id);
          if (p) {
            p.x = Math.max(52, Math.min(this.BB_W - 52, pt.x - st.dragPart.ox));
            p.y = Math.max(66, Math.min(this.BB_H - 66, pt.y - st.dragPart.oy));
          }
          canvas.style.cursor = 'grabbing';
        } else if (st.eraseMode) {
          canvas.style.cursor = 'not-allowed';
        } else if (st.hoverTerm) {
          canvas.style.cursor = 'crosshair';
        } else if (this.findPartBodyAt(pt.x, pt.y)) {
          canvas.style.cursor = 'grab';
        } else {
          canvas.style.cursor = st.moveMode ? 'grab' : 'default';
        }
      });

      const endPtr = (e) => {
        const pt = pos(e);
        if (st.dragWire) {
          const from = st.dragWire.from;
          const target = this.findTerminalAt(pt.x, pt.y, 20);
          st.dragWire = null;
          if (target && target !== from) {
            this.connectWire(from, target);
            st.selectedTerm = null;
            this.render();
          } else if (!moved) {
            if (st.selectedTerm && st.selectedTerm !== from) {
              this.connectWire(st.selectedTerm, from);
              st.selectedTerm = null;
              this.render();
            } else {
              st.selectedTerm = st.selectedTerm === from ? null : from;
              st.statusMsg = st.selectedTerm ? `Borne sélectionnée — clique une autre borne ● pour tirer le fil !` : 'Annulé.';
              const sb = c.querySelector('#bb-status-bar'); if (sb) sb.textContent = st.statusMsg;
            }
          }
        } else if (st.dragPart) {
          const pid = st.dragPart.id;
          st.dragPart = null;
          canvas.style.cursor = 'grab';
          if (!moved) {
            const p = st.parts.find(x => x.id === pid);
            if (p && p.type === 'switch') {
              p.closed = !p.closed;
              window.Adilou.Audio?.playPop();
              this.render();
            }
          }
        }
        downPos = null;
      };
      canvas.addEventListener('pointerup', endPtr);
      canvas.addEventListener('pointercancel', endPtr);
    }

    c.querySelector('#bb-light')?.addEventListener('input', (e) => {
      st.light = Number(e.target.value);
      this.syncBreadboardReadouts();
      const cv = c.querySelector('#bb-wire-canvas');
      if (cv) this.drawWorkbench(cv);
    });
    c.querySelector('#bb-example-btn')?.addEventListener('click', () => {
      st.parts = JSON.parse(JSON.stringify(st.mission.example.parts));
      st.wires = JSON.parse(JSON.stringify(st.mission.example.wires));
      st.selectedTerm = null; st.eraseMode = false; st.moveMode = false;
      this.render();
    });
    c.querySelector('#bb-clear-wires-btn')?.addEventListener('click', () => { st.wires = []; st.selectedTerm = null; this.render(); });
    c.querySelector('#bb-clear-btn')?.addEventListener('click', () => { this.loadBreadboardStarter(); this.render(); });
    c.querySelector('#bb-verify-btn')?.addEventListener('click', () => {
      const sim = this.solveBreadboard(st.parts, st.wires, st.light, st.mission.voltage);
      if (st.mission.check(sim, st.parts)) {
        this.award(st.mission.id, '🎉 Circuit câblé & validé !', 20);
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

    const slotCount = m.slots.length;
    const gateNodesSvg = m.slots.map((s, idx) => {
      const gx = slotCount === 1 ? 170 : slotCount === 2 ? (idx === 0 ? 130 : 230) : (idx === 0 ? 110 : idx === 1 ? 195 : 275);
      const gy = slotCount === 3 && idx === 1 ? 56 : slotCount === 2 ? (idx === 0 ? 18 : 60) : 30;
      const gh = slotCount >= 2 ? 36 : 48;
      const gw = slotCount === 3 ? 68 : 80;
      return `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
        <text x="${gx + gw / 2}" y="${gy + gh / 2 + 4}" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="bold">${s.id}: ${st.gates[s.id] || 'AND'}</text>`;
    }).join('');
    const linkSvg = slotCount === 3
      ? `<line x1="178" y1="48" x2="275" y2="48" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 3"/>
         <line x1="263" y1="74" x2="275" y2="54" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 3"/>`
      : '';

    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: m.id, emoji: '🧩', title: m.title,
        realLife: window.Adilou.Lab.REAL_LIFE.electronics,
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
              return `<line x1="55" y1="${y}" x2="${slotCount >= 2 ? 120 : 170}" y2="52" stroke="${sigCol(st.inputs[v])}" stroke-width="${st.inputs[v] ? 5 : 3}"/>
                <circle cx="38" cy="${y}" r="14" fill="${sigCol(st.inputs[v])}"/>
                <text x="38" y="${y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">${v}:${st.inputs[v]}</text>`;
            }).join('')}
            ${linkSvg}${gateNodesSvg}
            ${Object.entries(outVals).map(([k, v], i) => {
              const y = 38 + i * 34;
              return `<line x1="${slotCount === 3 ? 343 : slotCount === 2 ? 310 : 250}" y1="${slotCount === 2 ? (i === 0 ? 36 : 76) : 52}" x2="365" y2="${y}" stroke="${sigCol(v)}" stroke-width="${v ? 5 : 3}"/>
                <circle cx="380" cy="${y}" r="16" fill="${v ? '#facc15' : '#334155'}"/>
                <text x="380" y="${y + 4}" text-anchor="middle" fill="${v ? '#0f172a' : '#fff'}" font-size="11" font-weight="bold">${k}:${v}</text>`;
            }).join('')}
          </svg>

          <div class="logic-bench">
            <div class="logic-inputs">
              ${m.inputs.map(v => `<button type="button" class="logic-toggle ${st.inputs[v] ? 'on' : ''}" data-lg-in="${v}">${v} = <strong>${st.inputs[v]}</strong></button>`).join('')}
            </div>
            <div class="logic-gates-col">
              ${(() => {
                const gl = { AND: 'ET (AND)', OR: 'OU (OR)', XOR: 'UN SEUL (XOR)', NAND: 'PAS ET (NAND)', NOR: 'PAS OU (NOR)' };
                return m.slots.map(s => `
                  <div class="logic-gate-slot">
                    <span>${s.label}</span>
                    <select class="fac-select" data-lg-gate="${s.id}">
                      ${s.opts.map(o => `<option value="${o}" ${st.gates[s.id] === o ? 'selected' : ''}>${gl[o] || o}</option>`).join('')}
                    </select>
                  </div>`).join('');
              })()}
            </div>
            <div class="logic-output">
              ${Object.entries(outVals).map(([k, v]) => `<div class="logic-lamp ${v ? 'on' : ''}">${k} = ${v}</div>`).join('')}
            </div>
          </div>

          <table class="lab-table">
            <thead><tr>${m.inputs.map(v => `<th>${v}</th>`).join('')}<th>Attendu</th><th>Circuit</th><th>OK</th></tr></thead>
            <tbody>
              ${check.rows.map(r => `<tr class="${r.ok ? 'row-ok' : 'row-bad'}">${m.inputs.map(v => `<td>${r.inp[v] ? '● 1' : '○ 0'}</td>`).join('')}<td>${Object.entries(r.exp).map(([k, v]) => `${k}:${v ? '●' : '○'}`).join(' ')}</td><td>${Object.entries(r.got).map(([k, v]) => `${k}:${v ? '●' : '○'}`).join(' ')}</td><td>${r.ok ? '✅' : '❌'}</td></tr>`).join('')}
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
                <div class="lab-muted">Binaire : <code>${bin4(sum)}</code>${['gs_cp', 'ce1_ce2'].includes(st.tier) ? '' : ` • Base 16 : <code>0x${sum.toString(16).toUpperCase()}</code>`}</div>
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
            <div class="mcu-rule-pill" id="mcu-rule-pill">📡 ${st.dist} cm • 🌡️ ${st.temp}°C → LEDs D1=${st.pins.D1} D2=${st.pins.D2} D3=${st.pins.D3} • Servo ${st.servo}°</div>
          </div>
        </div>

        <div class="lab-side-col">
          <div class="lab-subtabs">
            <button type="button" class="lab-subtab ${st.mode === 'blocks' ? 'active' : ''}" data-mmode="blocks">🧩 Blocs rapides</button>
            <button type="button" class="lab-subtab ${st.mode === 'js' ? 'active' : ''}" data-mmode="js">💻 Code JS</button>
          </div>
          <div class="lab-code-panel">
            ${st.mode === 'blocks' ? `
              <div class="lab-panel-label">🧩 Règle automatique (en français simple) :</div>
              <div class="lab-analogy-box" style="margin-top:0;margin-bottom:8px;">
                ${m.kind === 'radar'
                  ? `<strong>SI</strong> voiture à moins de <strong>${m.thresh} cm</strong> → 🔴 Rouge ON + alerte<br><strong>SINON</strong> → 🟢 Vert ON`
                  : m.kind === 'barrier'
                    ? `<strong>SI</strong> voiture &lt; <strong>${m.thresh} cm</strong> <strong>OU</strong> bouton A → Barrière à <strong>${m.openAng}°</strong><br><strong>SINON</strong> → Barrière fermée (0°)`
                    : `<strong>SI</strong> température ≥ <strong>${m.tHot}°C</strong> → 🔴 Rouge + 150°<br><strong>SINON SI</strong> ≥ <strong>${m.tLow}°C</strong> → 🟡 Jaune + 90°<br><strong>SINON</strong> → 🟢 Vert + 20°`}
              </div>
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
      try { const out = this.runMcuOnce(); st.pins = out.pins; st.servo = out.servo; st.matrix = out.matrix; } catch (_) {}
      this.syncMcuVisuals();
    });
    c.querySelector('#mcu-temp')?.addEventListener('input', (e) => {
      st.temp = Number(e.target.value);
      const lbl = c.querySelector('#mcu-temp-lbl'); if (lbl) lbl.textContent = st.temp;
      try { const out = this.runMcuOnce(); st.pins = out.pins; st.servo = out.servo; st.matrix = out.matrix; } catch (_) {}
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
