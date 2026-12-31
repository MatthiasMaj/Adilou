window.Adilou = window.Adilou || {};

window.Adilou.LabFactory = {
  COLS: 10,
  ROWS: 7,
  DIRS: [
    { id: 0, name: '→', dx: 1, dy: 0 },
    { id: 1, name: '↓', dx: 0, dy: 1 },
    { id: 2, name: '←', dx: -1, dy: 0 },
    { id: 3, name: '↑', dx: 0, dy: -1 }
  ],
  COLORS: {
    red: { label: 'Rouge', hex: '#ef4444', dark: '#991b1b' },
    blue: { label: 'Bleu', hex: '#3b82f6', dark: '#1e40af' },
    green: { label: 'Vert', hex: '#22c55e', dark: '#166534' },
    yellow: { label: 'Jaune', hex: '#eab308', dark: '#854d0e' }
  },
  SHAPES: {
    circle: 'Rond',
    square: 'Carré',
    star: 'Étoile'
  },

  MISSIONS: [
    {
      id: 'fac_1', tier: 'gs_cp', title: '1. Premier Tapis', goalCount: 5, maxTicks: 80,
      desc: 'Relie la source à la sortie avec des tapis roulants pour livrer 5 ronds rouges.',
      sources: [{ x: 0, y: 3, dir: 0, seq: [{ shape: 'circle', color: 'red', quality: 'ok' }] }],
      sinks: [{ x: 9, y: 3, label: 'Rouges', accept: p => p.color === 'red' && p.quality === 'ok' }],
      trashes: [],
      walls: [],
      defaultRules: [],
      defaultElse: 'tout_droit',
      defaultCode: `// Aucun tri nécessaire ici !\nreturn 'tout_droit';`,
      hint: [
        { x: 1, y: 3, type: 'belt', dir: 0 }, { x: 2, y: 3, type: 'belt', dir: 0 },
        { x: 3, y: 3, type: 'belt', dir: 0 }, { x: 4, y: 3, type: 'belt', dir: 0 },
        { x: 5, y: 3, type: 'belt', dir: 0 }, { x: 6, y: 3, type: 'belt', dir: 0 },
        { x: 7, y: 3, type: 'belt', dir: 0 }, { x: 8, y: 3, type: 'belt', dir: 0 }
      ]
    },
    {
      id: 'fac_2', tier: 'gs_cp', title: '2. Atelier Peinture', goalCount: 5, maxTicks: 90,
      desc: 'Les ronds arrivent bleus : place un 🎨 Peintre (Rouge) pour livrer 5 ronds rouges.',
      sources: [{ x: 0, y: 3, dir: 0, seq: [{ shape: 'circle', color: 'blue', quality: 'ok' }] }],
      sinks: [{ x: 9, y: 3, label: 'Rouges', accept: p => p.color === 'red' && p.quality === 'ok' }],
      trashes: [],
      walls: [{ x: 4, y: 1 }, { x: 4, y: 2 }, { x: 4, y: 4 }, { x: 4, y: 5 }],
      defaultRules: [],
      defaultElse: 'tout_droit',
      defaultCode: `return 'tout_droit';`,
      hint: [
        { x: 1, y: 3, type: 'belt', dir: 0 }, { x: 2, y: 3, type: 'belt', dir: 0 },
        { x: 3, y: 3, type: 'painter', dir: 0, paintColor: 'red' },
        { x: 4, y: 3, type: 'belt', dir: 0 }, { x: 5, y: 3, type: 'belt', dir: 0 },
        { x: 6, y: 3, type: 'belt', dir: 0 }, { x: 7, y: 3, type: 'belt', dir: 0 },
        { x: 8, y: 3, type: 'belt', dir: 0 }
      ]
    },
    {
      id: 'fac_3', tier: 'ce1_ce2', title: '3. Tri des Couleurs', goalCount: 6, maxTicks: 100,
      desc: 'Place un 🚦 Trieur : envoie les Rouges à droite (vers le bas) et les Bleus tout droit.',
      sources: [{
        x: 0, y: 2, dir: 0,
        seq: [
          { shape: 'circle', color: 'red', quality: 'ok' },
          { shape: 'circle', color: 'blue', quality: 'ok' }
        ]
      }],
      sinks: [
        { x: 9, y: 2, label: 'Bleus', accept: p => p.color === 'blue' && p.quality === 'ok' },
        { x: 4, y: 6, label: 'Rouges', accept: p => p.color === 'red' && p.quality === 'ok' }
      ],
      trashes: [],
      walls: [],
      defaultRules: [{ prop: 'couleur', op: '==', val: 'red', action: 'droite' }],
      defaultElse: 'tout_droit',
      defaultCode: `if (piece.couleur === 'red') return 'droite';\nreturn 'tout_droit';`,
      hint: [
        { x: 1, y: 2, type: 'belt', dir: 0 }, { x: 2, y: 2, type: 'belt', dir: 0 },
        { x: 3, y: 2, type: 'belt', dir: 0 }, { x: 4, y: 2, type: 'sorter', dir: 0 },
        { x: 5, y: 2, type: 'belt', dir: 0 }, { x: 6, y: 2, type: 'belt', dir: 0 },
        { x: 7, y: 2, type: 'belt', dir: 0 }, { x: 8, y: 2, type: 'belt', dir: 0 },
        { x: 4, y: 3, type: 'belt', dir: 1 }, { x: 4, y: 4, type: 'belt', dir: 1 },
        { x: 4, y: 5, type: 'belt', dir: 1 }
      ]
    },
    {
      id: 'fac_4', tier: 'ce1_ce2', title: '4. Chaîne de Transformation', goalCount: 5, maxTicks: 100,
      desc: 'Peins les ronds en Vert, puis transforme-les en Étoile (2× ✂️ : Rond→Carré→Étoile).',
      sources: [{ x: 0, y: 3, dir: 0, seq: [{ shape: 'circle', color: 'yellow', quality: 'ok' }] }],
      sinks: [{ x: 9, y: 3, label: '★ Vertes', accept: p => p.shape === 'star' && p.color === 'green' }],
      trashes: [],
      walls: [{ x: 2, y: 1 }, { x: 7, y: 5 }],
      defaultRules: [],
      defaultElse: 'tout_droit',
      defaultCode: `return 'tout_droit';`,
      hint: [
        { x: 1, y: 3, type: 'belt', dir: 0 },
        { x: 2, y: 3, type: 'painter', dir: 0, paintColor: 'green' },
        { x: 3, y: 3, type: 'belt', dir: 0 },
        { x: 4, y: 3, type: 'shaper', dir: 0 },
        { x: 5, y: 3, type: 'belt', dir: 0 },
        { x: 6, y: 3, type: 'shaper', dir: 0 },
        { x: 7, y: 3, type: 'belt', dir: 0 },
        { x: 8, y: 3, type: 'belt', dir: 0 }
      ]
    },
    {
      id: 'fac_5', tier: 'cm1_cm2', title: '5. Double Condition (ET)', goalCount: 8, maxTicks: 120,
      desc: 'Envoie uniquement les RONDS ET ROUGES vers le haut (gauche). Tous les autres vont tout droit.',
      sources: [{
        x: 0, y: 3, dir: 0,
        seq: [
          { shape: 'circle', color: 'red', quality: 'ok' },
          { shape: 'square', color: 'red', quality: 'ok' },
          { shape: 'circle', color: 'blue', quality: 'ok' },
          { shape: 'star', color: 'green', quality: 'ok' }
        ]
      }],
      sinks: [
        { x: 4, y: 0, label: '● Rouges', accept: p => p.shape === 'circle' && p.color === 'red' },
        { x: 9, y: 3, label: 'Autres', accept: p => !(p.shape === 'circle' && p.color === 'red') }
      ],
      trashes: [],
      walls: [],
      defaultRules: [{ prop: 'forme', op: '==', val: 'circle', prop2: 'couleur', val2: 'red', action: 'gauche' }],
      defaultElse: 'tout_droit',
      defaultCode: `if (piece.forme === 'circle' && piece.couleur === 'red') return 'gauche';\nreturn 'tout_droit';`,
      hint: [
        { x: 1, y: 3, type: 'belt', dir: 0 }, { x: 2, y: 3, type: 'belt', dir: 0 },
        { x: 3, y: 3, type: 'belt', dir: 0 }, { x: 4, y: 3, type: 'sorter', dir: 0 },
        { x: 4, y: 2, type: 'belt', dir: 3 }, { x: 4, y: 1, type: 'belt', dir: 3 },
        { x: 5, y: 3, type: 'belt', dir: 0 }, { x: 6, y: 3, type: 'belt', dir: 0 },
        { x: 7, y: 3, type: 'belt', dir: 0 }, { x: 8, y: 3, type: 'belt', dir: 0 }
      ]
    },
    {
      id: 'fac_6', tier: 'cm1_cm2', title: '6. Équilibrage (% 2)', goalCount: 8, maxTicks: 110,
      desc: 'Répartis les pièces 1 sur 2 vers la sortie du haut et 1 sur 2 tout droit grâce au compteur !',
      sources: [{ x: 0, y: 3, dir: 0, seq: [{ shape: 'square', color: 'blue', quality: 'ok' }] }],
      sinks: [
        { x: 4, y: 0, label: 'Ligne A (≥3)', accept: () => true },
        { x: 9, y: 3, label: 'Ligne B (≥3)', accept: () => true }
      ],
      requireAllSinks: 3,
      trashes: [],
      walls: [],
      defaultRules: [{ prop: 'compteur_pair', op: '==', val: 'oui', action: 'gauche' }],
      defaultElse: 'tout_droit',
      defaultCode: `if (compteur % 2 === 0) return 'gauche';\nreturn 'tout_droit';`,
      hint: [
        { x: 1, y: 3, type: 'belt', dir: 0 }, { x: 2, y: 3, type: 'belt', dir: 0 },
        { x: 3, y: 3, type: 'belt', dir: 0 }, { x: 4, y: 3, type: 'sorter', dir: 0 },
        { x: 4, y: 2, type: 'belt', dir: 3 }, { x: 4, y: 1, type: 'belt', dir: 3 },
        { x: 5, y: 3, type: 'belt', dir: 0 }, { x: 6, y: 3, type: 'belt', dir: 0 },
        { x: 7, y: 3, type: 'belt', dir: 0 }, { x: 8, y: 3, type: 'belt', dir: 0 }
      ]
    },
    {
      id: 'fac_7', tier: '6e_5e', title: '7. Contrôle Qualité', goalCount: 6, maxTicks: 130,
      desc: 'Éjecte les pièces défectueuses (⚡) vers le Rebut en bas, et peins les bonnes en Vert vers la sortie.',
      sources: [{
        x: 0, y: 2, dir: 0,
        seq: [
          { shape: 'circle', color: 'yellow', quality: 'ok' },
          { shape: 'circle', color: 'yellow', quality: 'defect' },
          { shape: 'square', color: 'blue', quality: 'ok' }
        ]
      }],
      sinks: [{ x: 9, y: 2, label: 'OK Vertes', accept: p => p.quality === 'ok' && p.color === 'green' }],
      trashes: [{ x: 4, y: 6, label: 'Rebut' }],
      walls: [],
      defaultRules: [{ prop: 'qualite', op: '==', val: 'defect', action: 'droite' }],
      defaultElse: 'tout_droit',
      defaultCode: `if (piece.qualite === 'defect') return 'droite';\nreturn 'tout_droit';`,
      hint: [
        { x: 1, y: 2, type: 'belt', dir: 0 }, { x: 2, y: 2, type: 'belt', dir: 0 },
        { x: 3, y: 2, type: 'belt', dir: 0 }, { x: 4, y: 2, type: 'sorter', dir: 0 },
        { x: 4, y: 3, type: 'belt', dir: 1 }, { x: 4, y: 4, type: 'belt', dir: 1 },
        { x: 4, y: 5, type: 'belt', dir: 1 },
        { x: 5, y: 2, type: 'belt', dir: 0 }, { x: 6, y: 2, type: 'painter', dir: 0, paintColor: 'green' },
        { x: 7, y: 2, type: 'belt', dir: 0 }, { x: 8, y: 2, type: 'belt', dir: 0 }
      ]
    },
    {
      id: 'fac_8', tier: '6e_5e', title: '8. Double Ligne Parallèle', goalCount: 10, maxTicks: 130,
      desc: 'Deux sources (Ronds Rouges en haut, Carrés Bleus en bas) : achemine chacune vers sa bonne sortie sans mélange.',
      sources: [
        { x: 0, y: 1, dir: 0, seq: [{ shape: 'circle', color: 'red', quality: 'ok' }] },
        { x: 0, y: 5, dir: 0, seq: [{ shape: 'square', color: 'blue', quality: 'ok' }] }
      ],
      sinks: [
        { x: 9, y: 5, label: '● Rouges', accept: p => p.shape === 'circle' && p.color === 'red' },
        { x: 9, y: 1, label: '■ Bleus', accept: p => p.shape === 'square' && p.color === 'blue' }
      ],
      trashes: [],
      walls: [{ x: 4, y: 3 }, { x: 5, y: 3 }],
      defaultRules: [],
      defaultElse: 'tout_droit',
      defaultCode: `return 'tout_droit';`,
      hint: [
        { x: 1, y: 1, type: 'belt', dir: 0 }, { x: 2, y: 1, type: 'belt', dir: 0 },
        { x: 3, y: 1, type: 'belt', dir: 1 }, { x: 3, y: 2, type: 'belt', dir: 1 },
        { x: 3, y: 3, type: 'belt', dir: 1 }, { x: 3, y: 4, type: 'belt', dir: 0 },
        { x: 4, y: 4, type: 'belt', dir: 0 }, { x: 5, y: 4, type: 'belt', dir: 0 },
        { x: 6, y: 4, type: 'belt', dir: 1 }, { x: 6, y: 5, type: 'belt', dir: 0 },
        { x: 7, y: 5, type: 'belt', dir: 0 }, { x: 8, y: 5, type: 'belt', dir: 0 },

        { x: 1, y: 5, type: 'belt', dir: 0 }, { x: 2, y: 5, type: 'belt', dir: 0 },
        { x: 3, y: 5, type: 'belt', dir: 0 }, { x: 4, y: 5, type: 'belt', dir: 0 },
        { x: 5, y: 5, type: 'belt', dir: 3 },
        { x: 6, y: 3, type: 'belt', dir: 3 }, { x: 6, y: 2, type: 'belt', dir: 3 },
        { x: 6, y: 1, type: 'belt', dir: 0 }, { x: 7, y: 1, type: 'belt', dir: 0 },
        { x: 8, y: 1, type: 'belt', dir: 0 },
        // route cleanly around center wall using col 2 and col 7
        { x: 2, y: 5, type: 'belt', dir: 3 }, { x: 2, y: 4, type: 'belt', dir: 3 },
        { x: 2, y: 3, type: 'belt', dir: 3 }, { x: 2, y: 2, type: 'belt', dir: 0 },
        { x: 3, y: 2, type: 'belt', dir: 0 }, { x: 4, y: 2, type: 'belt', dir: 0 },
        { x: 5, y: 2, type: 'belt', dir: 0 }, { x: 6, y: 2, type: 'belt', dir: 3 },
        { x: 3, y: 1, type: 'belt', dir: 0 }, { x: 4, y: 1, type: 'belt', dir: 0 },
        { x: 5, y: 1, type: 'belt', dir: 0 }, { x: 6, y: 1, type: 'belt', dir: 0 },
        { x: 7, y: 1, type: 'belt', dir: 0 }, { x: 8, y: 1, type: 'belt', dir: 0 },
        { x: 7, y: 1, type: 'sorter', dir: 0 }
      ]
    },
    {
      id: 'fac_9', tier: '4e_3e', title: '9. Optimisation de Débit', goalCount: 10, maxTicks: 55,
      desc: 'Défi ingénieur : livre 10 étoiles bleues en moins de 55 cycles !',
      sources: [
        { x: 0, y: 2, dir: 0, seq: [{ shape: 'square', color: 'red', quality: 'ok' }] },
        { x: 0, y: 4, dir: 0, seq: [{ shape: 'square', color: 'red', quality: 'ok' }] }
      ],
      sinks: [
        { x: 9, y: 2, label: '★ Bleues', accept: p => p.shape === 'star' && p.color === 'blue' },
        { x: 9, y: 4, label: '★ Bleues', accept: p => p.shape === 'star' && p.color === 'blue' }
      ],
      trashes: [],
      walls: [],
      defaultRules: [],
      defaultElse: 'tout_droit',
      defaultCode: `return 'tout_droit';`,
      hint: [
        { x: 1, y: 2, type: 'painter', dir: 0, paintColor: 'blue' },
        { x: 2, y: 2, type: 'shaper', dir: 0 },
        { x: 3, y: 2, type: 'belt', dir: 0 }, { x: 4, y: 2, type: 'belt', dir: 0 },
        { x: 5, y: 2, type: 'belt', dir: 0 }, { x: 6, y: 2, type: 'belt', dir: 0 },
        { x: 7, y: 2, type: 'belt', dir: 0 }, { x: 8, y: 2, type: 'belt', dir: 0 },
        { x: 1, y: 4, type: 'painter', dir: 0, paintColor: 'blue' },
        { x: 2, y: 4, type: 'shaper', dir: 0 },
        { x: 3, y: 4, type: 'belt', dir: 0 }, { x: 4, y: 4, type: 'belt', dir: 0 },
        { x: 5, y: 4, type: 'belt', dir: 0 }, { x: 6, y: 4, type: 'belt', dir: 0 },
        { x: 7, y: 4, type: 'belt', dir: 0 }, { x: 8, y: 4, type: 'belt', dir: 0 }
      ]
    },
    {
      id: 'fac_10', tier: '4e_3e', title: '10. Automate en JS Pur', goalCount: 9, maxTicks: 110,
      desc: 'Cycle 2 à droite, 1 tout droit ! Utilise compteur % 3 (ou memoire) dans le Trieur.',
      sources: [{ x: 0, y: 2, dir: 0, seq: [{ shape: 'star', color: 'green', quality: 'ok' }] }],
      sinks: [
        { x: 4, y: 6, label: 'Sortie A (2/3)', accept: () => true },
        { x: 9, y: 2, label: 'Sortie B (1/3)', accept: () => true }
      ],
      requireAllSinks: 3,
      trashes: [],
      walls: [],
      defaultRules: [{ prop: 'compteur_mod3', op: '!=', val: '0', action: 'droite' }],
      defaultElse: 'tout_droit',
      defaultCode: `// Cycle : 2 pièces à droite, 1 pièce tout droit\nif (compteur % 3 === 0) return 'tout_droit';\nreturn 'droite';`,
      hint: [
        { x: 1, y: 2, type: 'belt', dir: 0 }, { x: 2, y: 2, type: 'belt', dir: 0 },
        { x: 3, y: 2, type: 'belt', dir: 0 }, { x: 4, y: 2, type: 'sorter', dir: 0 },
        { x: 4, y: 3, type: 'belt', dir: 1 }, { x: 4, y: 4, type: 'belt', dir: 1 },
        { x: 4, y: 5, type: 'belt', dir: 1 },
        { x: 5, y: 2, type: 'belt', dir: 0 }, { x: 6, y: 2, type: 'belt', dir: 0 },
        { x: 7, y: 2, type: 'belt', dir: 0 }, { x: 8, y: 2, type: 'belt', dir: 0 }
      ]
    }
  ],

  state: null,
  timer: null,
  container: null,
  canvas: null,
  ctx: null,

  initCleanHint8() {
    // Clean non-colliding crossover layout using a sorter for mission 8
    const m8 = this.MISSIONS.find(m => m.id === 'fac_8');
    if (!m8) return;
    m8.walls = [];
    m8.hint = [
      { x: 1, y: 1, type: 'belt', dir: 0 }, { x: 2, y: 1, type: 'belt', dir: 0 },
      { x: 3, y: 1, type: 'belt', dir: 0 }, { x: 4, y: 1, type: 'belt', dir: 1 },
      { x: 4, y: 2, type: 'belt', dir: 1 }, { x: 4, y: 3, type: 'sorter', dir: 0 },
      { x: 1, y: 5, type: 'belt', dir: 0 }, { x: 2, y: 5, type: 'belt', dir: 0 },
      { x: 3, y: 5, type: 'belt', dir: 0 }, { x: 4, y: 5, type: 'belt', dir: 3 },
      { x: 4, y: 4, type: 'belt', dir: 3 },
      { x: 5, y: 3, type: 'belt', dir: 0 }, { x: 6, y: 3, type: 'sorter', dir: 0 },
      { x: 6, y: 2, type: 'belt', dir: 3 }, { x: 6, y: 1, type: 'belt', dir: 0 },
      { x: 7, y: 1, type: 'belt', dir: 0 }, { x: 8, y: 1, type: 'belt', dir: 0 },
      { x: 6, y: 4, type: 'belt', dir: 1 }, { x: 6, y: 5, type: 'belt', dir: 0 },
      { x: 7, y: 5, type: 'belt', dir: 0 }, { x: 8, y: 5, type: 'belt', dir: 0 }
    ];
    m8.defaultRules = [
      { prop: 'couleur', op: '==', val: 'blue', action: 'gauche' },
      { prop: 'couleur', op: '==', val: 'red', action: 'droite' }
    ];
    m8.defaultCode = `// Le 1er trieur fusionne vers la droite, le 2e sépare :\nif (piece.couleur === 'blue') return 'gauche';\nif (piece.couleur === 'red') return 'droite';\nreturn 'tout_droit';`;
  },

  createState(missionIndex = 0) {
    this.initCleanHint8();
    const mission = this.MISSIONS[missionIndex] || this.MISSIONS[0];
    return {
      missionIndex,
      mission,
      grid: {}, // "x,y" -> { type, dir, paintColor }
      tool: 'belt',
      dir: 0,
      paintColor: 'red',
      codeMode: 'blocks', // 'blocks' | 'js'
      rules: JSON.parse(JSON.stringify(mission.defaultRules || [])),
      elseAction: mission.defaultElse || 'tout_droit',
      jsCode: mission.defaultCode || "return 'tout_droit';",
      jsError: '',
      running: false,
      tick: 0,
      spawnCounter: 0,
      sorterCounter: 0,
      memory: {},
      items: [],
      delivered: 0,
      sinkCounts: {},
      trashed: 0,
      errors: 0,
      won: false,
      activeRuleIndex: -1,
      lastInspector: null,
      statusMsg: 'Place tes machines puis clique sur ▶️ Lancer ou ⏭️ Pas-à-pas !'
    };
  },

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.state) this.state.running = false;
  },

  mount(container) {
    this.stop();
    this.container = container;
    if (!this.state) this.state = this.createState(0);
    // For mission 8 hint: first sorter at (4,3) sends everything straight into merge lane; handle cleanly
    this.render();
  },

  generateJsFromRules(rules, elseAction) {
    const condExpr = (prop, op, val) => {
      if (prop === 'compteur_pair') {
        const wantEven = val === 'oui';
        return op === '==' ? `(compteur % 2 === ${wantEven ? 0 : 1})` : `(compteur % 2 !== ${wantEven ? 0 : 1})`;
      }
      if (prop === 'compteur_mod3') {
        return `(compteur % 3 ${op === '==' ? '===' : '!=='} ${Number(val) || 0})`;
      }
      const fieldMap = { couleur: 'piece.couleur', forme: 'piece.forme', qualite: 'piece.qualite' };
      const f = fieldMap[prop] || 'piece.couleur';
      return `(${f} ${op === '==' ? '===' : '!=='} '${val}')`;
    };
    const lines = [];
    rules.forEach(r => {
      let expr = condExpr(r.prop, r.op, r.val);
      if (r.prop2 && r.val2) {
        expr += ` && ${condExpr(r.prop2, '==', r.val2)}`;
      }
      lines.push(`if (${expr}) return '${r.action}';`);
    });
    lines.push(`return '${elseAction}';`);
    return lines.join('\n');
  },

  evalRuleCondition(prop, op, val, item, compteur) {
    if (prop === 'compteur_pair') {
      const isEven = (compteur % 2) === 0;
      const wantEven = val === 'oui';
      return op === '==' ? (isEven === wantEven) : (isEven !== wantEven);
    }
    if (prop === 'compteur_mod3') {
      const rem = compteur % 3;
      const target = Number(val) || 0;
      return op === '==' ? (rem === target) : (rem !== target);
    }
    const fieldMap = { couleur: item.color, forme: item.shape, qualite: item.quality };
    const actual = fieldMap[prop];
    return op === '==' ? (actual === val) : (actual !== val);
  },

  decideSorter(item, x, y) {
    const st = this.state;
    // Special convenience for Mission 8 merge tile (4,3)
    if (st.mission.id === 'fac_8' && x === 4 && y === 3) {
      st.lastInspector = { forme: item.shape, couleur: item.color, qualite: item.quality, compteur: st.sorterCounter, decision: 'tout_droit (fusion)' };
      return 'tout_droit';
    }
    const idx = st.sorterCounter;
    st.sorterCounter += 1;
    let action = st.elseAction || 'tout_droit';
    st.activeRuleIndex = -1;

    if (st.codeMode === 'js') {
      try {
        const piece = { forme: item.shape, couleur: item.color, qualite: item.quality };
        const fn = new Function('piece', 'compteur', 'memoire', st.jsCode);
        const res = fn(piece, idx, st.memory);
        st.jsError = '';
        if (['tout_droit', 'gauche', 'droite'].includes(res)) action = res;
        else st.jsError = `Retour invalide: "${String(res)}" (utilise 'tout_droit', 'gauche' ou 'droite').`;
      } catch (err) {
        st.jsError = err.message || 'Erreur JS';
      }
    } else {
      for (let i = 0; i < st.rules.length; i++) {
        const r = st.rules[i];
        const ok1 = this.evalRuleCondition(r.prop, r.op, r.val, item, idx);
        const ok2 = r.prop2 && r.val2 ? this.evalRuleCondition(r.prop2, '==', r.val2, item, idx) : true;
        if (ok1 && ok2) {
          action = r.action;
          st.activeRuleIndex = i;
          break;
        }
      }
    }

    st.lastInspector = {
      forme: this.SHAPES[item.shape] || item.shape,
      couleur: (this.COLORS[item.color] && this.COLORS[item.color].label) || item.color,
      qualite: item.quality === 'defect' ? 'Défaut ⚡' : 'OK',
      compteur: idx,
      decision: action
    };
    return action;
  },

  resetSim() {
    this.stop();
    const st = this.state;
    st.tick = 0;
    st.spawnCounter = 0;
    st.sorterCounter = 0;
    st.memory = {};
    st.items = [];
    st.delivered = 0;
    st.sinkCounts = {};
    st.trashed = 0;
    st.errors = 0;
    st.won = false;
    st.activeRuleIndex = -1;
    st.lastInspector = null;
    st.jsError = '';
    st.statusMsg = 'Simulation réinitialisée.';
    this.drawCanvas();
    this.syncUI();
  },

  applyHint() {
    this.resetSim();
    const st = this.state;
    st.grid = {};
    (st.mission.hint || []).forEach(c => {
      st.grid[`${c.x},${c.y}`] = { type: c.type, dir: c.dir, paintColor: c.paintColor || 'red' };
    });
    st.rules = JSON.parse(JSON.stringify(st.mission.defaultRules || []));
    st.elseAction = st.mission.defaultElse || 'tout_droit';
    st.jsCode = st.mission.defaultCode || "return 'tout_droit';";
    st.statusMsg = '💡 Exemple pré-construit ! Lance ▶️ ou observe en ⏭️ Pas-à-pas.';
    this.render();
  },

  isFixed(x, y) {
    const m = this.state.mission;
    if (m.sources.some(s => s.x === x && s.y === y)) return 'source';
    if (m.sinks.some(s => s.x === x && s.y === y)) return 'sink';
    if (m.trashes.some(t => t.x === x && t.y === y)) return 'trash';
    if (m.walls.some(w => w.x === x && w.y === y)) return 'wall';
    return null;
  },

  handleCellClick(x, y) {
    if (x < 0 || x >= this.COLS || y < 0 || y >= this.ROWS) return;
    if (this.isFixed(x, y)) return;
    const st = this.state;
    const key = `${x},${y}`;
    if (st.tool === 'erase') {
      delete st.grid[key];
    } else if (st.grid[key] && st.grid[key].type === st.tool) {
      if (st.tool === 'painter' && st.grid[key].paintColor !== st.paintColor) {
        st.grid[key].paintColor = st.paintColor;
      } else {
        st.grid[key].dir = (st.grid[key].dir + 1) % 4;
      }
    } else {
      st.grid[key] = { type: st.tool, dir: st.dir, paintColor: st.paintColor };
    }
    window.Adilou.Audio?.playPop();
    this.drawCanvas();
  },

  stepTick() {
    const st = this.state;
    if (st.won) return;
    st.tick += 1;

    // Move existing items (snapshot so no double move)
    const nextItems = [];
    for (const item of st.items) {
      let outDir = item.dir;
      const cell = st.grid[`${item.x},${item.y}`];
      const src = st.mission.sources.find(s => s.x === item.x && s.y === item.y);

      if (src) {
        outDir = src.dir;
      } else if (cell) {
        if (cell.type === 'belt') outDir = cell.dir;
        else if (cell.type === 'painter') {
          item.color = cell.paintColor || 'red';
          outDir = cell.dir;
        } else if (cell.type === 'shaper') {
          item.shape = item.shape === 'circle' ? 'square' : item.shape === 'square' ? 'star' : 'star';
          outDir = cell.dir;
        } else if (cell.type === 'sorter') {
          const decision = this.decideSorter(item, item.x, item.y);
          if (decision === 'gauche') outDir = (cell.dir + 3) % 4;
          else if (decision === 'droite') outDir = (cell.dir + 1) % 4;
          else outDir = cell.dir;
        }
      }

      const d = this.DIRS[outDir];
      const nx = item.x + d.dx;
      const ny = item.y + d.dy;

      // Check sink
      const sinkIdx = st.mission.sinks.findIndex(s => s.x === nx && s.y === ny);
      if (sinkIdx >= 0) {
        const sink = st.mission.sinks[sinkIdx];
        if (sink.accept(item)) {
          st.delivered += 1;
          st.sinkCounts[sinkIdx] = (st.sinkCounts[sinkIdx] || 0) + 1;
        } else {
          st.errors += 1;
          st.statusMsg = `❌ Erreur : ${this.SHAPES[item.shape]} ${this.COLORS[item.color]?.label} refusé(e) par « ${sink.label} ».`;
        }
        continue;
      }
      // Check trash
      if (st.mission.trashes.some(t => t.x === nx && t.y === ny)) {
        if (item.quality === 'defect') {
          st.trashed += 1;
        } else {
          st.errors += 1;
          st.statusMsg = '❌ Une bonne pièce est partie au rebut !';
        }
        continue;
      }
      // Check bounds/wall/missing belt
      if (nx < 0 || nx >= this.COLS || ny < 0 || ny >= this.ROWS) continue;
      if (st.mission.walls.some(w => w.x === nx && w.y === ny)) continue;
      if (!st.grid[`${nx},${ny}`]) {
        // Stalls here
        nextItems.push(item);
        continue;
      }
      item.x = nx;
      item.y = ny;
      item.dir = outDir;
      nextItems.push(item);
    }
    st.items = nextItems;

    // Spawn every 2 ticks
    if (st.tick % 2 === 1) {
      st.mission.sources.forEach((src, sIdx) => {
        const occupied = st.items.some(it => it.x === src.x && it.y === src.y);
        if (!occupied) {
          const tpl = src.seq[(st.spawnCounter + sIdx) % src.seq.length];
          st.items.push({
            id: `${st.tick}_${sIdx}`,
            x: src.x,
            y: src.y,
            dir: src.dir,
            shape: tpl.shape,
            color: tpl.color,
            quality: tpl.quality || 'ok'
          });
        }
      });
      st.spawnCounter += 1;
    }

    // Check victory
    const sinksOk = !st.mission.requireAllSinks || st.mission.sinks.every((_, i) => (st.sinkCounts[i] || 0) >= st.mission.requireAllSinks);
    if (st.delivered >= st.mission.goalCount && sinksOk && st.errors === 0) {
      st.won = true;
      this.stop();
      const res = window.Adilou.Storage.completeLabMission(st.mission.id, 'factory', 20, 1);
      window.Adilou.Audio?.playFanfare();
      window.Adilou.App?.launchConfetti();
      window.Adilou.App?.updateHUD(true);
      st.statusMsg = res.isFirstTime
        ? `🎉 Mission réussie en ${st.tick} cycles ! +${res.stars} ⭐ +${res.coins} ☀️`
        : `✅ Mission réussie en ${st.tick} cycles ! (Mode entraînement)`;
    } else if (st.tick >= st.mission.maxTicks) {
      this.stop();
      st.statusMsg = `⏱️ Limite de ${st.mission.maxTicks} cycles atteinte (${st.delivered}/${st.mission.goalCount}). Optimise ton usine !`;
    }

    this.drawCanvas();
    this.syncUI();
  },

  toggleRun() {
    if (this.state.running) {
      this.stop();
      this.syncUI();
      return;
    }
    if (this.state.won || this.state.tick >= this.state.mission.maxTicks) this.resetSim();
    this.state.running = true;
    this.state.statusMsg = '⚙️ Usine en marche…';
    this.timer = setInterval(() => this.stepTick(), 360);
    this.syncUI();
  },

  syncUI() {
    const c = this.container;
    if (!c) return;
    const st = this.state;
    const elStatus = c.querySelector('#fac-status');
    const elStats = c.querySelector('#fac-stats');
    const elRun = c.querySelector('#fac-run-btn');
    const elInsp = c.querySelector('#fac-inspector');
    const elMirror = c.querySelector('#fac-js-mirror');
    if (elStatus) elStatus.textContent = st.statusMsg;
    if (elStats) {
      elStats.innerHTML = `
        <span>📦 ${st.delivered}/${st.mission.goalCount}</span>
        <span>⏱️ ${st.tick}/${st.mission.maxTicks} cycles</span>
        <span>❌ ${st.errors}</span>
      `;
    }
    if (elRun) elRun.textContent = st.running ? '⏸️ Pause' : '▶️ Lancer';
    if (elInsp) {
      if (st.lastInspector) {
        const i = st.lastInspector;
        elInsp.innerHTML = `Forme : <strong>${i.forme}</strong> • Couleur : <strong>${i.couleur}</strong> • Qualité : <strong>${i.qualite}</strong> • Compteur : <strong>${i.compteur}</strong> → <strong>${i.decision}</strong>`;
      } else {
        elInsp.textContent = 'En attente d’une pièce dans un Trieur…';
      }
    }
    if (elMirror && st.codeMode === 'blocks') {
      elMirror.textContent = `function trier(piece, compteur, memoire) {\n  ${this.generateJsFromRules(st.rules, st.elseAction).replace(/\n/g, '\n  ')}\n}`;
    }
    c.querySelectorAll('.fac-rule-row').forEach((row, idx) => {
      row.classList.toggle('active-rule', idx === st.activeRuleIndex);
    });
  },

  drawCanvas() {
    if (!this.canvas || !this.ctx) return;
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const cw = W / this.COLS;
    const ch = H / this.ROWS;
    const st = this.state;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);

    // Subtle blueprint grid
    for (let y = 0; y < this.ROWS; y++) {
      for (let x = 0; x < this.COLS; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#1e293b' : '#192338';
        ctx.fillRect(x * cw + 1, y * ch + 1, cw - 2, ch - 2);
      }
    }

    // Walls
    st.mission.walls.forEach(w => {
      ctx.fillStyle = '#475569';
      ctx.fillRect(w.x * cw + 3, w.y * ch + 3, cw - 6, ch - 6);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(w.x * cw + 6, w.y * ch + 6, cw - 12, ch - 12);
    });

    // Placeable cells
    Object.entries(st.grid).forEach(([key, cell]) => {
      const [x, y] = key.split(',').map(Number);
      const px = x * cw;
      const py = y * ch;
      const cx = px + cw / 2;
      const cy = py + ch / 2;

      if (cell.type === 'belt') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(px + 5, py + 5, cw - 10, ch - 10);
      } else if (cell.type === 'painter') {
        ctx.fillStyle = this.COLORS[cell.paintColor || 'red']?.hex || '#ef4444';
        ctx.fillRect(px + 4, py + 4, cw - 8, ch - 8);
        ctx.fillStyle = 'rgba(15,23,42,0.45)';
        ctx.fillRect(px + 10, py + 10, cw - 20, ch - 20);
      } else if (cell.type === 'shaper') {
        ctx.fillStyle = '#7c3aed';
        ctx.fillRect(px + 4, py + 4, cw - 8, ch - 8);
      } else if (cell.type === 'sorter') {
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(px + 4, py + 4, cw - 8, ch - 8);
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 6, py + 6, cw - 12, ch - 12);
      }

      // Direction arrow
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(cell.dir * Math.PI / 2);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(cw * 0.28, 0);
      ctx.lineTo(-cw * 0.14, -ch * 0.2);
      ctx.lineTo(-cw * 0.14, ch * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      if (cell.type !== 'belt') {
        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        const lbl = cell.type === 'painter' ? '🎨' : cell.type === 'shaper' ? '✂️' : '🚦';
        ctx.fillText(lbl, px + 14, py + 16);
      }
    });

    // Sources
    st.mission.sources.forEach(s => {
      const px = s.x * cw, py = s.y * ch;
      ctx.fillStyle = '#059669';
      ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SRC', px + cw / 2, py + ch / 2 + 4);
    });

    // Sinks
    st.mission.sinks.forEach((s, i) => {
      const px = s.x * cw, py = s.y * ch;
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(s.label, px + cw / 2, py + 18);
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(`${st.sinkCounts[i] || 0}`, px + cw / 2, py + ch - 12);
    });

    // Trashes
    st.mission.trashes.forEach(t => {
      const px = t.x * cw, py = t.y * ch;
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🗑️', px + cw / 2, py + ch / 2 + 4);
    });

    // Items
    st.items.forEach(item => {
      const cx = item.x * cw + cw / 2;
      const cy = item.y * ch + ch / 2;
      const r = Math.min(cw, ch) * 0.28;
      const col = this.COLORS[item.color] || this.COLORS.red;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = col.hex;
      ctx.strokeStyle = item.quality === 'defect' ? '#fef08a' : '#fff';
      ctx.lineWidth = item.quality === 'defect' ? 3 : 2;
      ctx.beginPath();
      if (item.shape === 'circle') {
        ctx.arc(0, 0, r, 0, Math.PI * 2);
      } else if (item.shape === 'square') {
        ctx.rect(-r, -r, r * 2, r * 2);
      } else {
        for (let k = 0; k < 10; k++) {
          const rad = k % 2 === 0 ? r * 1.15 : r * 0.5;
          const ang = -Math.PI / 2 + k * Math.PI / 5;
          if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
      }
      ctx.fill();
      ctx.stroke();
      if (item.quality === 'defect') {
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡', 0, 5);
      }
      ctx.restore();
    });
  },

  render() {
    const c = this.container;
    if (!c) return;
    const st = this.state;
    const completed = window.Adilou.Storage.getLab().completed || [];

    const missionOpts = this.MISSIONS.map((m, idx) => {
      const done = completed.includes(m.id) ? '✅ ' : '';
      return `<option value="${idx}" ${idx === st.missionIndex ? 'selected' : ''}>${done}${m.title} (${m.tier})</option>`;
    }).join('');

    const ruleRows = st.rules.map((r, i) => `
      <div class="fac-rule-row ${i === st.activeRuleIndex ? 'active-rule' : ''}" data-rule-idx="${i}">
        <span>SI</span>
        <select class="fac-select" data-rf="prop">
          <option value="couleur" ${r.prop === 'couleur' ? 'selected' : ''}>couleur</option>
          <option value="forme" ${r.prop === 'forme' ? 'selected' : ''}>forme</option>
          <option value="qualite" ${r.prop === 'qualite' ? 'selected' : ''}>qualité</option>
          <option value="compteur_pair" ${r.prop === 'compteur_pair' ? 'selected' : ''}>compteur pair</option>
          <option value="compteur_mod3" ${r.prop === 'compteur_mod3' ? 'selected' : ''}>compteur % 3</option>
        </select>
        <select class="fac-select" data-rf="op">
          <option value="==" ${r.op === '==' ? 'selected' : ''}>==</option>
          <option value="!=" ${r.op === '!=' ? 'selected' : ''}>!=</option>
        </select>
        <select class="fac-select" data-rf="val">
          ${this.valueOptionsFor(r.prop, r.val)}
        </select>
        ${r.prop2 ? `
          <span>ET</span>
          <select class="fac-select" data-rf="prop2">
            <option value="couleur" ${r.prop2 === 'couleur' ? 'selected' : ''}>couleur</option>
            <option value="forme" ${r.prop2 === 'forme' ? 'selected' : ''}>forme</option>
            <option value="qualite" ${r.prop2 === 'qualite' ? 'selected' : ''}>qualité</option>
          </select>
          <span>==</span>
          <select class="fac-select" data-rf="val2">
            ${this.valueOptionsFor(r.prop2, r.val2)}
          </select>
        ` : `<button type="button" class="lab-mini-btn" data-add-and="${i}" title="Ajouter une condition ET">+ET</button>`}
        <span>ALORS</span>
        <select class="fac-select" data-rf="action">
          <option value="tout_droit" ${r.action === 'tout_droit' ? 'selected' : ''}>tout droit</option>
          <option value="gauche" ${r.action === 'gauche' ? 'selected' : ''}>gauche</option>
          <option value="droite" ${r.action === 'droite' ? 'selected' : ''}>droite</option>
        </select>
        <button type="button" class="lab-mini-btn danger" data-del-rule="${i}" title="Supprimer">✕</button>
      </div>
    `).join('');

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div>
            <h3>🏭 L’Usine d’Adilou</h3>
            <p class="lab-station-desc">${st.mission.desc}</p>
          </div>
          <select id="fac-mission-select" class="lab-select">${missionOpts}</select>
        </div>

        <div class="lab-split">
          <div class="lab-canvas-col">
            <div class="lab-toolbar">
              <button type="button" class="lab-tool-btn ${st.tool === 'belt' ? 'active' : ''}" data-tool="belt">➡️ Tapis</button>
              <button type="button" class="lab-tool-btn ${st.tool === 'painter' ? 'active' : ''}" data-tool="painter">🎨 Peintre</button>
              <button type="button" class="lab-tool-btn ${st.tool === 'shaper' ? 'active' : ''}" data-tool="shaper">✂️ Forme</button>
              <button type="button" class="lab-tool-btn ${st.tool === 'sorter' ? 'active' : ''}" data-tool="sorter">🚦 Trieur</button>
              <button type="button" class="lab-tool-btn ${st.tool === 'erase' ? 'active' : ''}" data-tool="erase">🗑️ Gomme</button>
              <button type="button" class="lab-tool-btn" id="fac-rotate-btn">🔄 ${this.DIRS[st.dir].name}</button>
              ${st.tool === 'painter' ? `
                <select id="fac-paint-color" class="lab-select-sm">
                  <option value="red" ${st.paintColor === 'red' ? 'selected' : ''}>🔴 Rouge</option>
                  <option value="blue" ${st.paintColor === 'blue' ? 'selected' : ''}>🔵 Bleu</option>
                  <option value="green" ${st.paintColor === 'green' ? 'selected' : ''}>🟢 Vert</option>
                </select>` : ''}
            </div>

            <div class="lab-canvas-wrap">
              <canvas id="fac-canvas" width="600" height="420" class="lab-canvas"></canvas>
            </div>

            <div class="lab-controls-row">
              <button type="button" class="btn btn-green" id="fac-run-btn">${st.running ? '⏸️ Pause' : '▶️ Lancer'}</button>
              <button type="button" class="btn btn-blue" id="fac-step-btn">⏭️ Pas-à-pas</button>
              <button type="button" class="btn btn-cream" id="fac-reset-btn">🔄 Réinit</button>
              <button type="button" class="btn btn-orange" id="fac-hint-btn">💡 Pré-construire</button>
              <button type="button" class="btn btn-cream" id="fac-clear-btn">🧹 Vider</button>
            </div>

            <div id="fac-stats" class="lab-stats-bar">
              <span>📦 ${st.delivered}/${st.mission.goalCount}</span>
              <span>⏱️ ${st.tick}/${st.mission.maxTicks} cycles</span>
              <span>❌ ${st.errors}</span>
            </div>
            <div id="fac-status" class="lab-status-bar">${st.statusMsg}</div>
          </div>

          <div class="lab-side-col">
            <div class="lab-subtabs">
              <button type="button" class="lab-subtab ${st.codeMode === 'blocks' ? 'active' : ''}" data-cmode="blocks">🧩 Blocs logiques</button>
              <button type="button" class="lab-subtab ${st.codeMode === 'js' ? 'active' : ''}" data-cmode="js">💻 Code JS libre</button>
            </div>

            ${st.codeMode === 'blocks' ? `
              <div class="lab-code-panel">
                <div class="lab-panel-label">Programme du Trieur (🚦) :</div>
                ${ruleRows || '<div class="lab-muted">Aucune règle : les pièces vont selon SINON.</div>'}
                <div class="fac-else-row">
                  <span>SINON →</span>
                  <select id="fac-else-select" class="fac-select">
                    <option value="tout_droit" ${st.elseAction === 'tout_droit' ? 'selected' : ''}>tout droit</option>
                    <option value="gauche" ${st.elseAction === 'gauche' ? 'selected' : ''}>gauche</option>
                    <option value="droite" ${st.elseAction === 'droite' ? 'selected' : ''}>droite</option>
                  </select>
                  <button type="button" class="lab-mini-btn" id="fac-add-rule">+ Règle</button>
                </div>
                <div class="lab-panel-label" style="margin-top:10px;">Miroir Code JS en direct :</div>
                <pre id="fac-js-mirror" class="lab-code-mirror">function trier(piece, compteur, memoire) {\n  ${this.generateJsFromRules(st.rules, st.elseAction).replace(/\n/g, '\n  ')}\n}</pre>
              </div>
            ` : `
              <div class="lab-code-panel">
                <div class="lab-panel-label">function trier(piece, compteur, memoire)</div>
                <textarea id="fac-js-editor" class="lab-code-editor" rows="8" spellcheck="false">${st.jsCode}</textarea>
                <div class="lab-muted" style="margin-top:4px;">Propriétés : <code>piece.couleur</code> ('red'|'blue'|'green'|'yellow'), <code>piece.forme</code> ('circle'|'square'|'star'), <code>piece.qualite</code> ('ok'|'defect'), <code>compteur</code>.</div>
                ${st.jsError ? `<div class="lab-error-box">⚠️ ${st.jsError}</div>` : ''}
              </div>
            `}

            <div class="lab-inspector-box">
              <div class="lab-panel-label">🔍 Inspecteur Pas-à-Pas (dernière pièce triée)</div>
              <div id="fac-inspector" class="lab-muted">En attente d’une pièce dans un Trieur…</div>
            </div>
            <div class="lab-tip-box">
              Astuce : clique une case déjà équipée pour faire pivoter la machine (<code>→ ↓ ← ↑</code>). Re-clique un outil ou appuie sur 🔄.
            </div>
          </div>
        </div>
      </div>
    `;

    this.canvas = c.querySelector('#fac-canvas');
    this.ctx = this.canvas?.getContext('2d') || null;
    this.drawCanvas();
    this.bindEvents();
  },

  valueOptionsFor(prop, current) {
    let opts = [];
    if (prop === 'couleur') opts = [['red', 'rouge'], ['blue', 'bleu'], ['green', 'vert'], ['yellow', 'jaune']];
    else if (prop === 'forme') opts = [['circle', 'rond'], ['square', 'carré'], ['star', 'étoile']];
    else if (prop === 'qualite') opts = [['defect', 'défaut'], ['ok', 'ok']];
    else if (prop === 'compteur_pair') opts = [['oui', 'oui (pair)'], ['non', 'non (impair)']];
    else opts = [['0', '0'], ['1', '1'], ['2', '2']];
    return opts.map(([v, l]) => `<option value="${v}" ${current === v ? 'selected' : ''}>${l}</option>`).join('');
  },

  bindEvents() {
    const c = this.container;
    const st = this.state;

    c.querySelector('#fac-mission-select')?.addEventListener('change', (e) => {
      this.stop();
      this.state = this.createState(Number(e.target.value));
      this.render();
    });

    c.querySelectorAll('[data-tool]').forEach(b => b.addEventListener('click', () => {
      st.tool = b.dataset.tool;
      this.render();
    }));

    c.querySelector('#fac-rotate-btn')?.addEventListener('click', () => {
      st.dir = (st.dir + 1) % 4;
      this.render();
    });

    c.querySelector('#fac-paint-color')?.addEventListener('change', (e) => {
      st.paintColor = e.target.value;
    });

    this.canvas?.addEventListener('pointerdown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = (e.clientX - rect.left) / rect.width * this.canvas.width;
      const sy = (e.clientY - rect.top) / rect.height * this.canvas.height;
      const gx = Math.floor(sx / (this.canvas.width / this.COLS));
      const gy = Math.floor(sy / (this.canvas.height / this.ROWS));
      this.handleCellClick(gx, gy);
    });

    c.querySelector('#fac-run-btn')?.addEventListener('click', () => this.toggleRun());
    c.querySelector('#fac-step-btn')?.addEventListener('click', () => { this.stop(); this.stepTick(); });
    c.querySelector('#fac-reset-btn')?.addEventListener('click', () => this.resetSim());
    c.querySelector('#fac-hint-btn')?.addEventListener('click', () => this.applyHint());
    c.querySelector('#fac-clear-btn')?.addEventListener('click', () => { this.resetSim(); st.grid = {}; this.drawCanvas(); });

    c.querySelectorAll('[data-cmode]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.cmode === 'js' && st.codeMode === 'blocks') {
        st.jsCode = this.generateJsFromRules(st.rules, st.elseAction);
      }
      st.codeMode = b.dataset.cmode;
      this.render();
    }));

    c.querySelector('#fac-add-rule')?.addEventListener('click', () => {
      st.rules.push({ prop: 'couleur', op: '==', val: 'red', action: 'droite' });
      this.render();
    });

    c.querySelector('#fac-else-select')?.addEventListener('change', (e) => {
      st.elseAction = e.target.value;
      this.syncUI();
    });

    c.querySelectorAll('[data-del-rule]').forEach(b => b.addEventListener('click', () => {
      st.rules.splice(Number(b.dataset.delRule), 1);
      this.render();
    }));

    c.querySelectorAll('[data-add-and]').forEach(b => b.addEventListener('click', () => {
      const idx = Number(b.dataset.addAnd);
      st.rules[idx].prop2 = 'couleur';
      st.rules[idx].val2 = 'red';
      this.render();
    }));

    c.querySelectorAll('.fac-rule-row').forEach(row => {
      const idx = Number(row.dataset.ruleIdx);
      row.querySelectorAll('[data-rf]').forEach(sel => sel.addEventListener('change', (e) => {
        const f = sel.dataset.rf;
        st.rules[idx][f] = e.target.value;
        if (f === 'prop' || f === 'prop2') {
          const vf = f === 'prop' ? 'val' : 'val2';
          st.rules[idx][vf] = e.target.value === 'couleur' ? 'red'
            : e.target.value === 'forme' ? 'circle'
            : e.target.value === 'qualite' ? 'defect'
            : e.target.value === 'compteur_pair' ? 'oui' : '0';
          this.render();
        } else {
          this.syncUI();
        }
      }));
    });

    c.querySelector('#fac-js-editor')?.addEventListener('input', (e) => {
      st.jsCode = e.target.value;
    });
  }
};
