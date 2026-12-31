window.Adilou = window.Adilou || {};

window.Adilou.LabElectronics = {
  tab: 'breadboard', // 'breadboard' | 'logic' | 'mcu'
  container: null,
  mcuTimer: null,

  // ---------------- TAB A: BREADBOARD ----------------
  BB_COLS: 8,
  BB_ROWS: 5,
  BB_PLUS: { x: 0, y: 1 },
  BB_MINUS: { x: 0, y: 3 },
  BB_MISSIONS: [
    {
      id: 'elec_p1', tier: 'ce1_ce2', title: '1. Allumer une LED protégée',
      desc: 'Relie + à − en série avec une Résistance (330Ω) et une LED pour éviter le court-circuit !',
      example: {
        '1,1': { type: 'wire' }, '2,1': { type: 'resistor' }, '3,1': { type: 'wire' }, '4,1': { type: 'led' },
        '4,2': { type: 'wire' }, '4,3': { type: 'wire' }, '3,3': { type: 'wire' }, '2,3': { type: 'wire' }, '1,3': { type: 'wire' }
      },
      check: (sim) => sim.ledsOn >= 1 && !sim.shortCircuit && !sim.unprotectedLed
    },
    {
      id: 'elec_p2', tier: 'ce1_ce2', title: '2. Lampe à Interrupteur',
      desc: 'Ajoute un Interrupteur fermé (ON) dans ton circuit protégé avec une LED.',
      example: {
        '1,1': { type: 'switch', closed: true }, '2,1': { type: 'resistor' }, '3,1': { type: 'led' },
        '3,2': { type: 'wire' }, '3,3': { type: 'wire' }, '2,3': { type: 'wire' }, '1,3': { type: 'wire' }
      },
      check: (sim, grid) => sim.ledsOn >= 1 && !sim.shortCircuit && !sim.unprotectedLed && Object.values(grid).some(c => c.type === 'switch')
    },
    {
      id: 'elec_p3', tier: 'cm1_cm2', title: '3. Circuit en Dérivation (2 LEDs)',
      desc: 'Crée deux branches parallèles pour allumer 2 LEDs protégées en même temps !',
      example: {
        '1,1': { type: 'wire' }, '2,1': { type: 'resistor' }, '3,1': { type: 'led' },
        '3,2': { type: 'wire' }, '3,3': { type: 'wire' }, '2,3': { type: 'wire' }, '1,3': { type: 'wire' },
        '4,1': { type: 'wire' }, '5,1': { type: 'resistor' }, '6,1': { type: 'led' },
        '6,2': { type: 'wire' }, '6,3': { type: 'wire' }, '5,3': { type: 'wire' }, '4,3': { type: 'wire' }
      },
      check: (sim) => sim.ledsOn >= 2 && !sim.shortCircuit && !sim.unprotectedLed
    },
    {
      id: 'elec_p4', tier: '6e_5e', title: '4. Veilleuse Automatique (LDR)',
      desc: 'Place une Photorésistance (☀️ LDR) en série avec une LED : le courant change avec la lumière !',
      example: {
        '1,1': { type: 'ldr' }, '2,1': { type: 'resistor' }, '3,1': { type: 'led' },
        '3,2': { type: 'wire' }, '3,3': { type: 'wire' }, '2,3': { type: 'wire' }, '1,3': { type: 'wire' }
      },
      check: (sim, grid) => sim.ledsOn >= 1 && !sim.shortCircuit && Object.values(grid).some(c => c.type === 'ldr')
    }
  ],
  bbState: {
    missionIndex: 0,
    tool: 'wire',
    light: 65,
    grid: {
      '1,1': { type: 'wire' }, '2,1': { type: 'resistor' }, '3,1': { type: 'wire' }, '4,1': { type: 'led' },
      '4,2': { type: 'wire' }, '4,3': { type: 'wire' }, '3,3': { type: 'wire' }, '2,3': { type: 'wire' }, '1,3': { type: 'wire' }
    }
  },

  // ---------------- TAB B: LOGIC & 7-SEGMENT ----------------
  LOGIC_MISSIONS: [
    {
      id: 'elec_l1', tier: 'cm1_cm2', title: '1. Porte NON avec une NAND',
      desc: 'Réalise S = NON(A) en choisissant la bonne porte logique (astuce : NAND(A, A) = NON A).',
      inputs: ['A'],
      slots: [{ id: 'G1', label: 'Porte G1', opts: ['NAND', 'AND', 'OR', 'XOR'], inA: 'A', inB: 'A' }],
      outLabel: 'S = NON A',
      expected: (i) => ({ S: i.A ? 0 : 1 }),
      evalOut: (g, i) => ({ S: window.Adilou.LabElectronics.evalGate(g.G1, i.A, i.A) }),
      example: { G1: 'NAND' }
    },
    {
      id: 'elec_l2', tier: '6e_5e', title: '2. Porte ET avec 2 NAND',
      desc: 'Combine deux portes NAND : G1 = NAND(A, B), puis G2 inverse G1 pour fabriquer un ET !',
      inputs: ['A', 'B'],
      slots: [
        { id: 'G1', label: 'G1 (A, B)', opts: ['NAND', 'OR', 'XOR', 'AND'], inA: 'A', inB: 'B' },
        { id: 'G2', label: 'G2 (G1, G1)', opts: ['NAND', 'OR', 'XOR', 'AND'], inA: 'G1', inB: 'G1' }
      ],
      outLabel: 'S = A ET B',
      expected: (i) => ({ S: (i.A && i.B) ? 1 : 0 }),
      evalOut: (g, i) => {
        const g1 = window.Adilou.LabElectronics.evalGate(g.G1, i.A, i.B);
        return { S: window.Adilou.LabElectronics.evalGate(g.G2, g1, g1) };
      },
      example: { G1: 'NAND', G2: 'NAND' }
    },
    {
      id: 'elec_l3', tier: '6e_5e', title: '3. Demi-Additionneur Binaire',
      desc: 'Cœur d’un processeur : calcule Somme (A ⊕ B) et Retenue (A · B) en binaire !',
      inputs: ['A', 'B'],
      slots: [
        { id: 'G1', label: 'Somme S', opts: ['AND', 'OR', 'XOR', 'NAND'], inA: 'A', inB: 'B' },
        { id: 'G2', label: 'Retenue R', opts: ['AND', 'OR', 'XOR', 'NAND'], inA: 'A', inB: 'B' }
      ],
      outLabel: 'S (somme), R (retenue)',
      expected: (i) => ({ S: i.A ^ i.B, R: (i.A & i.B) }),
      evalOut: (g, i) => ({
        S: window.Adilou.LabElectronics.evalGate(g.G1, i.A, i.B),
        R: window.Adilou.LabElectronics.evalGate(g.G2, i.A, i.B)
      }),
      example: { G1: 'XOR', G2: 'AND' }
    },
    {
      id: 'elec_l4', tier: '4e_3e', title: '4. Alarme (A OU B) ET (NON C)',
      desc: 'L’alarme sonne si la porte A OU la fenêtre B s’ouvre, ET si l’alarme n’est PAS désactivée (C=0).',
      inputs: ['A', 'B', 'C'],
      slots: [
        { id: 'G1', label: 'G1 (A, B)', opts: ['OR', 'AND', 'XOR', 'NAND'], inA: 'A', inB: 'B' },
        { id: 'G2', label: 'G2 (C, C)', opts: ['NAND', 'OR', 'AND', 'XOR'], inA: 'C', inB: 'C' },
        { id: 'G3', label: 'G3 (G1, G2)', opts: ['AND', 'OR', 'XOR', 'NAND'], inA: 'G1', inB: 'G2' }
      ],
      outLabel: 'Alarme S',
      expected: (i) => ({ S: ((i.A || i.B) && !i.C) ? 1 : 0 }),
      evalOut: (g, i) => {
        const g1 = window.Adilou.LabElectronics.evalGate(g.G1, i.A, i.B);
        const g2 = window.Adilou.LabElectronics.evalGate(g.G2, i.C, i.C);
        return { S: window.Adilou.LabElectronics.evalGate(g.G3, g1, g2) };
      },
      example: { G1: 'OR', G2: 'NAND', G3: 'AND' }
    }
  ],
  logicState: {
    missionIndex: 0,
    inputs: { A: 0, B: 0, C: 0 },
    gates: { G1: 'AND', G2: 'OR', G3: 'OR' },
    binA: 5,
    binB: 4,
    binTargetIndex: 0
  },
  BIN_TARGETS: [
    { val: 9, label: 'Affiche 9 en binaire (A + B = 9)' },
    { val: 13, label: 'Affiche 13 (D en hexa) : A + B = 13' },
    { val: 15, label: 'Affiche 15 (1111 = F) : A + B = 15' }
  ],

  // ---------------- TAB C: MICROCONTROLLER ----------------
  MCU_ICONS: {
    blank: '0000000000000000000000000',
    ok:    '0000000001000100101000100',
    alert: '0010000100001000000000100',
    heart: '0101011111111110111000100',
    arrow: '0010001110101010010000100',
    hot:   '1010101010101010101010101',
    cold:  '0010010101011101010100100'
  },
  MCU_MISSIONS: [
    {
      id: 'elec_m1', tier: 'cm1_cm2', title: '1. Radar de Recul Ultrason',
      desc: 'Si la distance < 25 cm → LED D1 (Rouge) ON, D3 (Vert) OFF, icône "alert". Sinon D3 ON et "ok" !',
      code: `if (api.distance() < 25) {\n  api.led('D1', 1); api.led('D2', 0); api.led('D3', 0);\n  api.matrix('alert'); api.beep(660);\n} else {\n  api.led('D1', 0); api.led('D2', 0); api.led('D3', 1);\n  api.matrix('ok');\n}`,
      validate: (run) => {
        const near = run({ dist: 15, temp: 22, a: false, b: false });
        const far = run({ dist: 60, temp: 22, a: false, b: false });
        return near.pins.D1 === 1 && near.pins.D3 === 0 && far.pins.D3 === 1 && far.pins.D1 === 0;
      }
    },
    {
      id: 'elec_m2', tier: '6e_5e', title: '2. Barrière Automatique (Servo)',
      desc: 'Ouvre le servo à 90° quand distance < 30 cm OU bouton A appuyé, sinon ferme-le à 0°.',
      code: `if (api.distance() < 30 || api.btnA()) {\n  api.servo(90);\n  api.led('D3', 1); api.led('D1', 0);\n  api.matrix('arrow');\n} else {\n  api.servo(0);\n  api.led('D3', 0); api.led('D1', 1);\n  api.matrix('ok');\n}`,
      validate: (run) => {
        const openD = run({ dist: 18, temp: 22, a: false, b: false });
        const openA = run({ dist: 80, temp: 22, a: true, b: false });
        const closed = run({ dist: 80, temp: 22, a: false, b: false });
        return openD.servo >= 80 && openA.servo >= 80 && closed.servo <= 15;
      }
    },
    {
      id: 'elec_m3', tier: '4e_3e', title: '3. Thermostat Intelligent',
      desc: 'temp ≥ 28°C → D1 Rouge + servo 150° ; 20..27°C → D2 Jaune + servo 90° ; < 20°C → D3 Vert + servo 20°.',
      code: `const t = api.temp();\nif (t >= 28) {\n  api.led('D1', 1); api.led('D2', 0); api.led('D3', 0);\n  api.servo(150); api.matrix('hot');\n} else if (t >= 20) {\n  api.led('D1', 0); api.led('D2', 1); api.led('D3', 0);\n  api.servo(90); api.matrix('ok');\n} else {\n  api.led('D1', 0); api.led('D2', 0); api.led('D3', 1);\n  api.servo(20); api.matrix('cold');\n}`,
      validate: (run) => {
        const hot = run({ dist: 50, temp: 32, a: false, b: false });
        const mid = run({ dist: 50, temp: 24, a: false, b: false });
        const cold = run({ dist: 50, temp: 12, a: false, b: false });
        return hot.pins.D1 === 1 && hot.servo >= 130 && mid.pins.D2 === 1 && cold.pins.D3 === 1 && cold.servo <= 30;
      }
    }
  ],
  mcuState: {
    missionIndex: 0,
    code: '',
    dist: 45,
    temp: 22,
    btnA: false,
    btnB: false,
    pins: { D1: 0, D2: 0, D3: 0 },
    servo: 0,
    matrix: '0000000000000000000000000',
    tick: 0,
    lastBeepAt: 0,
    error: ''
  },

  evalGate(type, a, b) {
    a = a ? 1 : 0; b = b ? 1 : 0;
    if (type === 'AND') return a & b;
    if (type === 'OR') return a | b;
    if (type === 'XOR') return a ^ b;
    if (type === 'NAND') return (a & b) ? 0 : 1;
    if (type === 'NOR') return (a | b) ? 0 : 1;
    return a ? 0 : 1;
  },

  stop() {
    if (this.mcuTimer) {
      clearInterval(this.mcuTimer);
      this.mcuTimer = null;
    }
  },

  mount(container) {
    this.stop();
    this.container = container;
    if (!this.mcuState.code) this.mcuState.code = this.MCU_MISSIONS[0].code;
    this.render();
  },

  // Real graph-based breadboard Ohm solver
  solveBreadboard(grid, lightPct = 65) {
    const rLdr = Math.round(100 + (lightPct / 100) * 4900); // brighter => higher R in nightlight model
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

    const dfs = (x, y, visited, totalR, hasLed, hasBuzzer, ledKeys, buzKeys) => {
      if (paths.length > 24) return;
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dx, dy] of dirs) {
        const nx = x + dx, ny = y + dy;
        const nk = key(nx, ny);
        if (nk === endKey) {
          paths.push({ R: totalR, hasLed, hasBuzzer, nodes: Array.from(visited), ledKeys, buzKeys });
          continue;
        }
        if (nx < 0 || nx >= this.BB_COLS || ny < 0 || ny >= this.BB_ROWS) continue;
        if (visited.has(nk)) continue;
        const cell = grid[nk];
        const r = compR(cell);
        if (r === null) continue;
        visited.add(nk);
        dfs(
          nx, ny, visited, totalR + r,
          hasLed || cell.type === 'led',
          hasBuzzer || cell.type === 'buzzer',
          cell.type === 'led' ? ledKeys.concat([nk]) : ledKeys,
          cell.type === 'buzzer' ? buzKeys.concat([nk]) : buzKeys
        );
        visited.delete(nk);
      }
    };
    dfs(this.BB_PLUS.x, this.BB_PLUS.y, new Set([startKey]), 0, false, false, [], []);

    let shortCircuit = false;
    let unprotectedLed = false;
    let invSum = 0;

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
    const currentMa = closed && !shortCircuit ? Math.round((9.0 / eqR) * 1000) : (shortCircuit ? 999 : 0);

    return {
      closed, eqR, currentMa, shortCircuit, unprotectedLed,
      ledsOn: litLeds.size, buzzersOn: litBuzzers.size,
      activeNodes, litLeds, litBuzzers, rLdr, pathCount: paths.length
    };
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
    this.stop();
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
    this.mcuTimer = setInterval(tick, 300);
  },

  syncMcuVisuals() {
    const c = this.container;
    if (!c) return;
    const st = this.mcuState;
    ['D1', 'D2', 'D3'].forEach(p => {
      const led = c.querySelector(`#mcu-led-${p}`);
      if (led) led.classList.toggle('on', st.pins[p] === 1);
      const lbl = c.querySelector(`#mcu-pin-${p}`);
      if (lbl) lbl.textContent = `${p}: ${st.pins[p] ? 'HIGH (1)' : 'LOW (0)'}`;
    });
    const arm = c.querySelector('#mcu-servo-arm');
    if (arm) arm.setAttribute('transform', `rotate(${st.servo - 90} 50 50)`);
    const sLbl = c.querySelector('#mcu-servo-val');
    if (sLbl) sLbl.textContent = `${st.servo}°`;
    const cells = c.querySelectorAll('.mcu-dot');
    cells.forEach((dot, i) => dot.classList.toggle('on', st.matrix[i] === '1'));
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
            <p class="lab-station-desc">Du courant électrique réel jusqu’aux portes logiques, au binaire 7 segments et à la carte Arduino/Micro:bit virtuelle.</p>
          </div>
          <div class="lab-subtabs">
            <button type="button" class="lab-subtab ${this.tab === 'breadboard' ? 'active' : ''}" data-etab="breadboard">⚡ Platine</button>
            <button type="button" class="lab-subtab ${this.tab === 'logic' ? 'active' : ''}" data-etab="logic">🧩 Portes &amp; Binaire</button>
            <button type="button" class="lab-subtab ${this.tab === 'mcu' ? 'active' : ''}" data-etab="mcu">🎛️ Carte Micro</button>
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
    const m = this.BB_MISSIONS[st.missionIndex];
    const sim = this.solveBreadboard(st.grid, st.light);
    const completed = window.Adilou.Storage.getLab().completed || [];
    const compIcon = { wire: '➖', resistor: '〰️', led: '💡', switch: '🔘', buzzer: '🔊', ldr: '☀️' };

    let cellsHtml = '';
    for (let y = 0; y < this.BB_ROWS; y++) {
      for (let x = 0; x < this.BB_COLS; x++) {
        const k = `${x},${y}`;
        if (x === this.BB_PLUS.x && y === this.BB_PLUS.y) {
          cellsHtml += `<div class="bb-cell bb-bat-plus">🔋 +9V</div>`;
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

    const msg = sim.shortCircuit
      ? '🔥 COURT-CIRCUIT détecté ! Ajoute une résistance 330Ω.'
      : sim.unprotectedLed
        ? '⚠️ LED non protégée (courant trop fort) ! Ajoute une résistance 330Ω.'
        : sim.closed
          ? `✅ Circuit fermé ! ${sim.ledsOn} LED(s) allumée(s), courant ${sim.currentMa} mA.`
          : 'Circuit ouvert : relie la borne + à la borne −.';

    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="bb-mission-sel" class="lab-select">
              ${this.BB_MISSIONS.map((mm, i) => `<option value="${i}" ${i === st.missionIndex ? 'selected' : ''}>${completed.includes(mm.id) ? '✅ ' : ''}${mm.title}</option>`).join('')}
            </select>
          </div>
          <p class="lab-muted" style="margin:6px 0;">${m.desc}</p>
          <div class="lab-toolbar">
            ${[['wire', '➖ Fil'], ['resistor', '〰️ 330Ω'], ['led', '💡 LED'], ['switch', '🔘 Interr.'], ['ldr', '☀️ LDR'], ['buzzer', '🔊 Buzzer'], ['erase', '🗑️ Gomme']].map(([id, lbl]) =>
              `<button type="button" class="lab-tool-btn ${st.tool === id ? 'active' : ''}" data-bb-tool="${id}">${lbl}</button>`
            ).join('')}
          </div>
          <div class="bb-grid">${cellsHtml}</div>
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
              <div class="elec-meter"><span>Tension</span><strong>9.0 V</strong></div>
              <div class="elec-meter"><span>Résistance</span><strong>${sim.eqR === Infinity ? '∞ Ω' : sim.eqR + ' Ω'}</strong></div>
              <div class="elec-meter"><span>Courant</span><strong>${sim.currentMa} mA</strong></div>
              <div class="elec-meter"><span>Branches</span><strong>${sim.pathCount}</strong></div>
            </div>
            <div class="lab-status-bar ${sim.shortCircuit || sim.unprotectedLed ? 'err' : sim.closed ? 'ok' : ''}" style="margin-top:10px;">${msg}</div>
          </div>
          <div class="lab-code-panel">
            <label class="lab-panel-label" for="bb-light">☀️ Luminosité ambiante (Photorésistance LDR : ${st.light}%)</label>
            <input type="range" id="bb-light" min="0" max="100" value="${st.light}" style="width:100%;">
            <div class="lab-muted">R_ldr = <strong>${sim.rLdr} Ω</strong> — dans le noir, la résistance baisse et laisse passer plus de courant (veilleuse !).</div>
          </div>
          <div class="lab-tip-box">Clique sur un 🔘 Interrupteur déjà posé pour l’ouvrir ou le fermer en direct !</div>
        </div>
      </div>
    `;
  },

  bindBreadboard() {
    const c = this.container;
    const st = this.bbState;
    c.querySelector('#bb-mission-sel')?.addEventListener('change', (e) => {
      st.missionIndex = Number(e.target.value);
      this.render();
    });
    c.querySelectorAll('[data-bb-tool]').forEach(b => b.addEventListener('click', () => {
      st.tool = b.dataset.bbTool;
      this.render();
    }));
    c.querySelectorAll('[data-bb]').forEach(cell => cell.addEventListener('click', () => {
      const k = cell.dataset.bb;
      const cur = st.grid[k];
      if (cur && cur.type === 'switch' && st.tool !== 'erase') {
        cur.closed = !cur.closed;
      } else if (st.tool === 'erase') {
        delete st.grid[k];
      } else {
        st.grid[k] = { type: st.tool, closed: true };
      }
      window.Adilou.Audio?.playPop();
      this.render();
    }));
    c.querySelector('#bb-light')?.addEventListener('input', (e) => {
      st.light = Number(e.target.value);
      this.render();
    });
    c.querySelector('#bb-example-btn')?.addEventListener('click', () => {
      st.grid = JSON.parse(JSON.stringify(this.BB_MISSIONS[st.missionIndex].example));
      this.render();
    });
    c.querySelector('#bb-clear-btn')?.addEventListener('click', () => {
      st.grid = {};
      this.render();
    });
    c.querySelector('#bb-verify-btn')?.addEventListener('click', () => {
      const m = this.BB_MISSIONS[st.missionIndex];
      const sim = this.solveBreadboard(st.grid, st.light);
      if (m.check(sim, st.grid)) {
        const res = window.Adilou.Storage.completeLabMission(m.id, 'electronics', 20, 1);
        window.Adilou.Audio?.playFanfare();
        window.Adilou.App?.launchConfetti();
        window.Adilou.App?.updateHUD(true);
        window.Adilou.App?.toast(res.isFirstTime ? `🎉 Défi réussi ! +${res.stars} ⭐ +${res.coins} ☀️` : '✅ Défi réussi (entraînement) !');
        this.render();
      } else {
        window.Adilou.Audio?.playError();
        window.Adilou.App?.toast('Pas encore bon ! Vérifie la consigne et le multimètre.');
      }
    });
  },

  renderLogicHtml() {
    const st = this.logicState;
    const m = this.LOGIC_MISSIONS[st.missionIndex];
    const check = this.checkTruthTable(m, st.gates);
    const completed = window.Adilou.Storage.getLab().completed || [];
    const target = this.BIN_TARGETS[st.binTargetIndex];
    const sum = (st.binA + st.binB) % 16;
    const bin4 = (n) => n.toString(2).padStart(4, '0');

    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="lg-mission-sel" class="lab-select">
              ${this.LOGIC_MISSIONS.map((mm, i) => `<option value="${i}" ${i === st.missionIndex ? 'selected' : ''}>${completed.includes(mm.id) ? '✅ ' : ''}${mm.title}</option>`).join('')}
            </select>
          </div>
          <p class="lab-muted" style="margin:6px 0;">${m.desc}</p>

          <div class="logic-bench">
            <div class="logic-inputs">
              ${m.inputs.map(v => `
                <button type="button" class="logic-toggle ${st.inputs[v] ? 'on' : ''}" data-lg-in="${v}">
                  ${v} = <strong>${st.inputs[v]}</strong>
                </button>`).join('')}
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
              ${Object.entries(m.evalOut(st.gates, st.inputs)).map(([k, v]) => `
                <div class="logic-lamp ${v ? 'on' : ''}">${k} = ${v}</div>`).join('')}
            </div>
          </div>

          <div class="lab-panel-label" style="margin-top:8px;">Table de vérité en direct (${m.outLabel}) :</div>
          <table class="lab-table">
            <thead><tr>${m.inputs.map(v => `<th>${v}</th>`).join('')}<th>Attendu</th><th>Ton circuit</th><th>OK</th></tr></thead>
            <tbody>
              ${check.rows.map(r => `
                <tr class="${r.ok ? 'row-ok' : 'row-bad'}">
                  ${m.inputs.map(v => `<td>${r.inp[v]}</td>`).join('')}
                  <td>${Object.entries(r.exp).map(([k, v]) => `${k}:${v}`).join(' ')}</td>
                  <td>${Object.entries(r.got).map(([k, v]) => `${k}:${v}`).join(' ')}</td>
                  <td>${r.ok ? '✅' : '❌'}</td>
                </tr>`).join('')}
            </tbody>
          </table>

          <div class="lab-controls-row">
            <button type="button" class="btn btn-green" id="lg-verify-btn">✅ Valider la table</button>
            <button type="button" class="btn btn-orange" id="lg-example-btn">💡 Exemple</button>
          </div>
        </div>

        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">🧮 Additionneur Binaire 4 bits + 7 Segments (${completed.includes('elec_l5') ? '✅' : 'Défi'})</div>
            <p class="lab-muted">${target.label}</p>
            <div class="bin-row">
              <span>A = <strong>${st.binA}</strong></span>
              ${[8, 4, 2, 1].map(b => `<button type="button" class="bit-btn ${(st.binA & b) ? 'on' : ''}" data-bit-a="${b}">${(st.binA & b) ? 1 : 0}</button>`).join('')}
            </div>
            <div class="bin-row">
              <span>B = <strong>${st.binB}</strong></span>
              ${[8, 4, 2, 1].map(b => `<button type="button" class="bit-btn ${(st.binB & b) ? 'on' : ''}" data-bit-b="${b}">${(st.binB & b) ? 1 : 0}</button>`).join('')}
            </div>
            <div class="bin-result-row">
              ${this.render7SegSVG(sum)}
              <div>
                <div class="lab-panel-label">Somme = ${st.binA + st.binB}</div>
                <div class="lab-muted">Binaire 4 bits : <code>${bin4(sum)}</code></div>
                <div class="lab-muted">Hexa : <code>0x${sum.toString(16).toUpperCase()}</code></div>
                ${st.binA + st.binB > 15 ? '<div class="lab-error-box">⚠️ Overflow (retenue sortante = 1) !</div>' : ''}
                <button type="button" class="btn btn-green" id="bin-check-btn" style="margin-top:8px;">Vérifier ${target.val}</button>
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
    c.querySelector('#lg-mission-sel')?.addEventListener('change', (e) => {
      st.missionIndex = Number(e.target.value);
      this.render();
    });
    c.querySelectorAll('[data-lg-in]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.lgIn;
      st.inputs[k] = st.inputs[k] ? 0 : 1;
      this.render();
    }));
    c.querySelectorAll('[data-lg-gate]').forEach(s => s.addEventListener('change', (e) => {
      st.gates[s.dataset.lgGate] = e.target.value;
      this.render();
    }));
    c.querySelector('#lg-example-btn')?.addEventListener('click', () => {
      Object.assign(st.gates, this.LOGIC_MISSIONS[st.missionIndex].example);
      this.render();
    });
    c.querySelector('#lg-verify-btn')?.addEventListener('click', () => {
      const m = this.LOGIC_MISSIONS[st.missionIndex];
      const check = this.checkTruthTable(m, st.gates);
      if (check.allOk) {
        const res = window.Adilou.Storage.completeLabMission(m.id, 'electronics', 20, 1);
        window.Adilou.Audio?.playFanfare();
        window.Adilou.App?.launchConfetti();
        window.Adilou.App?.updateHUD(true);
        window.Adilou.App?.toast(res.isFirstTime ? `🎉 Porte logique validée ! +${res.stars} ⭐ +${res.coins} ☀️` : '✅ Table validée (entraînement) !');
        this.render();
      } else {
        window.Adilou.Audio?.playError();
        window.Adilou.App?.toast('Regarde les lignes ❌ dans la table de vérité !');
      }
    });
    c.querySelectorAll('[data-bit-a]').forEach(b => b.addEventListener('click', () => {
      st.binA ^= Number(b.dataset.bitA);
      this.render();
    }));
    c.querySelectorAll('[data-bit-b]').forEach(b => b.addEventListener('click', () => {
      st.binB ^= Number(b.dataset.bitB);
      this.render();
    }));
    c.querySelector('#bin-check-btn')?.addEventListener('click', () => {
      const t = this.BIN_TARGETS[st.binTargetIndex];
      if (st.binA + st.binB === t.val) {
        st.binTargetIndex = (st.binTargetIndex + 1) % this.BIN_TARGETS.length;
        const res = window.Adilou.Storage.completeLabMission('elec_l5', 'electronics', 20, 1);
        window.Adilou.Audio?.playFanfare();
        window.Adilou.App?.launchConfetti();
        window.Adilou.App?.updateHUD(true);
        window.Adilou.App?.toast(res.isFirstTime ? `🎉 Bravo binaire ! +${res.stars} ⭐ +${res.coins} ☀️` : '✅ Cible binaire atteinte !');
        this.render();
      } else {
        window.Adilou.Audio?.playError();
        window.Adilou.App?.toast(`Actuellement ${st.binA + st.binB}, vise ${t.val} !`);
      }
    });
  },

  renderMcuHtml() {
    const st = this.mcuState;
    const m = this.MCU_MISSIONS[st.missionIndex];
    const completed = window.Adilou.Storage.getLab().completed || [];
    const dots = Array.from({ length: 25 }, (_, i) => `<div class="mcu-dot ${st.matrix[i] === '1' ? 'on' : ''}"></div>`).join('');

    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="mcu-mission-sel" class="lab-select">
              ${this.MCU_MISSIONS.map((mm, i) => `<option value="${i}" ${i === st.missionIndex ? 'selected' : ''}>${completed.includes(mm.id) ? '✅ ' : ''}${mm.title}</option>`).join('')}
            </select>
          </div>
          <p class="lab-muted" style="margin:6px 0;">${m.desc}</p>

          <div class="mcu-board">
            <div class="mcu-matrix-wrap">
              <button type="button" class="mcu-btn ${st.btnA ? 'pressed' : ''}" id="mcu-btn-a">A</button>
              <div class="mcu-matrix">${dots}</div>
              <button type="button" class="mcu-btn ${st.btnB ? 'pressed' : ''}" id="mcu-btn-b">B</button>
            </div>
            <div class="mcu-gpio-row">
              <div class="mcu-led-box"><span id="mcu-led-D1" class="mcu-led red ${st.pins.D1 ? 'on' : ''}"></span><small id="mcu-pin-D1">D1: ${st.pins.D1 ? 'HIGH' : 'LOW'}</small></div>
              <div class="mcu-led-box"><span id="mcu-led-D2" class="mcu-led yellow ${st.pins.D2 ? 'on' : ''}"></span><small id="mcu-pin-D2">D2: ${st.pins.D2 ? 'HIGH' : 'LOW'}</small></div>
              <div class="mcu-led-box"><span id="mcu-led-D3" class="mcu-led green ${st.pins.D3 ? 'on' : ''}"></span><small id="mcu-pin-D3">D3: ${st.pins.D3 ? 'HIGH' : 'LOW'}</small></div>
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
          <div class="lab-code-panel">
            <div class="lab-panel-label">function loop(api) — Micro:bit / Arduino JS</div>
            <textarea id="mcu-code" class="lab-code-editor" rows="9" spellcheck="false">${st.code}</textarea>
            <div class="lab-muted">API : <code>api.distance()</code>, <code>api.temp()</code>, <code>api.btnA()</code>, <code>api.led('D1'|'D2'|'D3', 0|1)</code>, <code>api.servo(0..180)</code>, <code>api.matrix('ok'|'alert'|'arrow'|'hot'|'cold')</code></div>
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
    c.querySelector('#mcu-mission-sel')?.addEventListener('change', (e) => {
      st.missionIndex = Number(e.target.value);
      st.code = this.MCU_MISSIONS[st.missionIndex].code;
      this.render();
    });
    c.querySelector('#mcu-code')?.addEventListener('input', (e) => {
      st.code = e.target.value;
    });
    c.querySelector('#mcu-dist')?.addEventListener('input', (e) => {
      st.dist = Number(e.target.value);
      const lbl = c.querySelector('#mcu-dist-lbl');
      if (lbl) lbl.textContent = st.dist;
    });
    c.querySelector('#mcu-temp')?.addEventListener('input', (e) => {
      st.temp = Number(e.target.value);
      const lbl = c.querySelector('#mcu-temp-lbl');
      if (lbl) lbl.textContent = st.temp;
    });
    c.querySelector('#mcu-btn-a')?.addEventListener('click', () => {
      st.btnA = !st.btnA;
      c.querySelector('#mcu-btn-a')?.classList.toggle('pressed', st.btnA);
    });
    c.querySelector('#mcu-btn-b')?.addEventListener('click', () => {
      st.btnB = !st.btnB;
      c.querySelector('#mcu-btn-b')?.classList.toggle('pressed', st.btnB);
    });
    c.querySelector('#mcu-example-btn')?.addEventListener('click', () => {
      st.code = this.MCU_MISSIONS[st.missionIndex].code;
      this.render();
    });
    c.querySelector('#mcu-verify-btn')?.addEventListener('click', () => {
      const m = this.MCU_MISSIONS[st.missionIndex];
      try {
        const ok = m.validate((env) => this.runMcuOnce(env));
        if (ok) {
          const res = window.Adilou.Storage.completeLabMission(m.id, 'electronics', 25, 1);
          window.Adilou.Audio?.playFanfare();
          window.Adilou.App?.launchConfetti();
          window.Adilou.App?.updateHUD(true);
          window.Adilou.App?.toast(res.isFirstTime ? `🎉 Programme embarqué validé ! +${res.stars} ⭐ +${res.coins} ☀️` : '✅ Validé (entraînement) !');
          this.render();
        } else {
          window.Adilou.Audio?.playError();
          window.Adilou.App?.toast('Certains scénarios capteurs échouent encore. Relis la consigne !');
        }
      } catch (err) {
        window.Adilou.Audio?.playError();
        window.Adilou.App?.toast(`Erreur JS : ${err.message}`);
      }
    });
    this.startMcuLoop();
  }
};
