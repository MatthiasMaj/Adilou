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
  SHAPE_SYMBOL: {
    circle: '●',
    square: '■',
    star: '★'
  },

  state: null,
  rafId: null,
  lastFrameAt: 0,
  tickAccum: 0,
  animTime: 0,
  particles: [],
  popups: [],
  container: null,
  canvas: null,
  ctx: null,

  getTier() {
    return window.Adilou.Lab?.getTier() || 'gs_cp';
  },

  generateMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `fac_rand_${customSeed}` : `fac_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `fac_${tier}_rand_${customSeed % 99999}` : `fac_${tier}_${num}`;
    const colorKeys = ['red', 'blue', 'green', 'yellow'];
    const shapeKeys = ['circle', 'square', 'star'];

    const pickDifferent = (arr, excl) => rng.pick(arr.filter(x => x !== excl));

    const buildLineHint = (row, startX, endX, mods = {}) => {
      const h = [];
      for (let x = startX; x <= endX; x++) {
        if (mods[x]) h.push({ x, y: row, ...mods[x] });
        else h.push({ x, y: row, type: 'belt', dir: 0 });
      }
      return h;
    };

    const decorateWalls = (usedSet, count) => {
      const walls = [];
      let tries = 0;
      while (walls.length < count && tries < 40) {
        tries += 1;
        const x = rng.int(1, 8);
        const y = rng.int(0, 6);
        const k = `${x},${y}`;
        if (!usedSet.has(k)) {
          usedSet.add(k);
          walls.push({ x, y });
        }
      }
      return walls;
    };

    const makeUsed = (sources, sinks, trashes, hint) => {
      const s = new Set();
      sources.forEach(p => s.add(`${p.x},${p.y}`));
      sinks.forEach(p => s.add(`${p.x},${p.y}`));
      trashes.forEach(p => s.add(`${p.x},${p.y}`));
      hint.forEach(p => s.add(`${p.x},${p.y}`));
      return s;
    };

    const numLbl = customSeed !== null ? '🎲 Défi aléatoire' : `Mission ${num}/30`;

    if (tier === 'gs_cp') {
      const row = rng.int(2, 4);
      const srcCol = rng.pick(colorKeys);
      const srcShape = rng.pick(['circle', 'square']);
      const usePainter = (num % 2 === 0);
      const targetCol = usePainter ? pickDifferent(colorKeys, srcCol) : srcCol;
      const paintX = rng.int(3, 6);
      const goalCount = rng.int(4, 6);
      const mods = usePainter ? { [paintX]: { type: 'painter', dir: 0, paintColor: targetCol } } : {};
      const hint = buildLineHint(row, 1, 8, mods);
      const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: srcShape, color: srcCol, quality: 'ok' }] }];
      const sinks = [{
        x: 9, y: row,
        label: `${this.SHAPE_SYMBOL[srcShape]} ${this.COLORS[targetCol].label}`,
        accept: p => p.color === targetCol && p.quality === 'ok'
      }];
      const walls = decorateWalls(makeUsed(sources, sinks, [], hint), rng.int(1, 3));
      return {
        id, tier, num, title: `${numLbl} · ${usePainter ? 'Atelier Peinture' : 'Premier Tapis'}`,
        desc: usePainter
          ? `Peins ${goalCount} ${this.SHAPES[srcShape].toLowerCase()}s en ${this.COLORS[targetCol].label} avec 🎨 avant la sortie !`
          : `Relie la source à la sortie avec des ➡️ Tapis pour livrer ${goalCount} ${this.SHAPES[srcShape].toLowerCase()}s ${this.COLORS[targetCol].label.toLowerCase()}s !`,
        story: usePainter
          ? `Les pièces sortent en ${this.COLORS[srcCol].label.toLowerCase()}, mais le client en veut ${goalCount} en ${this.COLORS[targetCol].label.toLowerCase()} !`
          : `L’usine doit livrer ${goalCount} ${this.SHAPES[srcShape].toLowerCase()}s ${this.COLORS[targetCol].label.toLowerCase()}s jusqu’à la sortie jaune !`,
        steps: usePainter
          ? ['Pose des ➡️ Tapis jusqu’à la sortie', `Ajoute 1 🎨 Peintre (${this.COLORS[targetCol].label}) sur le chemin`, 'Clique ▶️ Lancer pour livrer !']
          : ['Clique sur ➡️ Tapis', 'Trace une ligne de SRC jusqu’à la sortie', 'Clique ▶️ Lancer pour vérifier !'],
        hints: [
          usePainter
            ? `Pense à choisir la couleur ${this.COLORS[targetCol].label} dans la liste déroulante à côté de 🎨 Peintre.`
            : `Clique sur les cases entre la case verte SRC et la case jaune à droite (flèche →).`,
          usePainter
            ? `Active 👻 Guide pour voir l’emplacement conseillé, ou clique 💡 Pré-construire pour observer l’exemple !`
            : `Active 👻 Guide pour afficher les pointillés, puis appuie sur ▶️ Lancer !`
        ],
        goalCount, maxTicks: 80, sources, sinks, trashes: [], walls,
        defaultRules: [], defaultElse: 'tout_droit', defaultCode: `return 'tout_droit';`,
        hint
      };
    }

    if (tier === 'ce1_ce2') {
      const variant = num % 3;
      if (variant === 0) {
        // Transform + Paint chain
        const row = rng.int(2, 4);
        const srcCol = rng.pick(colorKeys);
        const targetCol = pickDifferent(colorKeys, srcCol);
        const steps = rng.int(1, 2); // 1: square, 2: star
        const targetShape = steps === 1 ? 'square' : 'star';
        const px = rng.int(2, 3);
        const mods = { [px]: { type: 'painter', dir: 0, paintColor: targetCol } };
        if (steps >= 1) mods[5] = { type: 'shaper', dir: 0 };
        if (steps === 2) mods[7] = { type: 'shaper', dir: 0 };
        const hint = buildLineHint(row, 1, 8, mods);
        const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: 'circle', color: srcCol, quality: 'ok' }] }];
        const sinks = [{
          x: 9, y: row,
          label: `${this.SHAPE_SYMBOL[targetShape]} ${this.COLORS[targetCol].label}`,
          accept: p => p.shape === targetShape && p.color === targetCol && p.quality === 'ok'
        }];
        const goalCount = rng.int(5, 7);
        const walls = decorateWalls(makeUsed(sources, sinks, [], hint), rng.int(1, 3));
        return {
          id, tier, num, title: `${numLbl} · Chaîne Peintre + Forme`,
          desc: `Peins en ${this.COLORS[targetCol].label} puis transforme en ${this.SHAPES[targetShape]} (${steps}× ✂️) pour livrer ${goalCount} pièces.`,
          story: `Fabrique ${goalCount} ${this.SHAPES[targetShape]}s ${this.COLORS[targetCol].label.toLowerCase()}s sur une même chaîne de montage !`,
          steps: [`Pose 1 🎨 Peintre (${this.COLORS[targetCol].label})`, `Ajoute ${steps}× ✂️ Forme (Rond→Carré→Étoile)`, 'Relie avec ➡️ Tapis et clique ▶️ Lancer'],
          hints: [
            `Chaque machine ✂️ Forme transforme d’un cran : Rond → Carré → Étoile. Il en faut donc ${steps}.`,
            `Place le 🎨 Peintre (${this.COLORS[targetCol].label}) puis ${steps}× ✂️ Forme sur la ligne ${row + 1}, ou clique 💡 Pré-construire.`
          ],
          goalCount, maxTicks: 100, sources, sinks, trashes: [], walls,
          defaultRules: [], defaultElse: 'tout_droit', defaultCode: `return 'tout_droit';`,
          hint
        };
      }
      // Color or shape sorting
      const sortByColor = variant === 1;
      const sx = rng.int(3, 5);
      const goUp = rng.next() > 0.5;
      const row = 3;
      const cA = rng.pick(colorKeys);
      const cB = pickDifferent(colorKeys, cA);
      const sA = rng.pick(['circle', 'square']);
      const sB = pickDifferent(['circle', 'square'], sA);
      const hint = buildLineHint(row, 1, 8, { [sx]: { type: 'sorter', dir: 0 } });
      if (goUp) {
        for (let y = 1; y <= row - 1; y++) hint.push({ x: sx, y, type: 'belt', dir: 3 });
      } else {
        for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 });
      }
      const action = goUp ? 'gauche' : 'droite';
      const sinkY = goUp ? 0 : 6;
      const sources = [{
        x: 0, y: row, dir: 0,
        seq: sortByColor
          ? [{ shape: 'circle', color: cA, quality: 'ok' }, { shape: 'circle', color: cB, quality: 'ok' }]
          : [{ shape: sA, color: cA, quality: 'ok' }, { shape: sB, color: cA, quality: 'ok' }]
      }];
      const sinks = sortByColor ? [
        { x: sx, y: sinkY, label: `${this.COLORS[cA].label}`, accept: p => p.color === cA },
        { x: 9, y: row, label: `${this.COLORS[cB].label}`, accept: p => p.color === cB }
      ] : [
        { x: sx, y: sinkY, label: `${this.SHAPE_SYMBOL[sA]} ${this.SHAPES[sA]}`, accept: p => p.shape === sA },
        { x: 9, y: row, label: `${this.SHAPE_SYMBOL[sB]} ${this.SHAPES[sB]}`, accept: p => p.shape === sB }
      ];
      const rules = sortByColor
        ? [{ prop: 'couleur', op: '==', val: cA, action }]
        : [{ prop: 'forme', op: '==', val: sA, action }];
      const jsCode = sortByColor
        ? `if (piece.couleur === '${cA}') return '${action}';\nreturn 'tout_droit';`
        : `if (piece.forme === '${sA}') return '${action}';\nreturn 'tout_droit';`;
      const goalCount = rng.int(6, 8);
      const walls = decorateWalls(makeUsed(sources, sinks, [], hint), rng.int(1, 2));
      return {
        id, tier, num, title: `${numLbl} · Tri ${sortByColor ? 'Couleurs' : 'Formes'}`,
        desc: sortByColor
          ? `Trie les ${this.COLORS[cA].label}s vers ${goUp ? 'le haut (gauche)' : 'le bas (droite)'} et les ${this.COLORS[cB].label}s tout droit (${goalCount} pièces).`
          : `Trie les ${this.SHAPES[sA]}s vers ${goUp ? 'le haut (gauche)' : 'le bas (droite)'} et les ${this.SHAPES[sB]}s tout droit (${goalCount} pièces).`,
        story: `Deux commandes différentes arrivent sur le même tapis : aide le robot trieur à envoyer chaque pièce vers la bonne sortie !`,
        steps: ['Place 1 🚦 Trieur au croisement', `Relie les 2 sorties (${goUp ? 'haut' : 'bas'} et droite)`, 'Vérifie la règle SI dans le panneau et lance ▶️'],
        hints: [
          `Quand le Trieur va vers →, tourner à "${action}" envoie la pièce vers ${goUp ? 'le haut (↑)' : 'le bas (↓)'}.`,
          sortByColor
            ? `Utilise : SI couleur == ${cA} ALORS ${action}, SINON tout droit.`
            : `Utilise : SI forme == ${sA} ALORS ${action}, SINON tout droit.`
        ],
        goalCount, maxTicks: 105, sources, sinks, trashes: [], walls,
        defaultRules: rules, defaultElse: 'tout_droit', defaultCode: jsCode, hint
      };
    }

    if (tier === 'cm1_cm2') {
      const variant = num % 3;
      const sx = rng.int(3, 5);
      const row = 3;
      const goUp = rng.next() > 0.5;
      const action = goUp ? 'gauche' : 'droite';
      const sinkY = goUp ? 0 : 6;
      const hint = buildLineHint(row, 1, 8, { [sx]: { type: 'sorter', dir: 0 } });
      if (goUp) { for (let y = 1; y <= row - 1; y++) hint.push({ x: sx, y, type: 'belt', dir: 3 }); }
      else { for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 }); }

      if (variant === 0) {
        // Modulo 2 load balancing
        const c = rng.pick(colorKeys);
        const s = rng.pick(shapeKeys);
        const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: s, color: c, quality: 'ok' }] }];
        const sinks = [
          { x: sx, y: sinkY, label: 'Ligne A (≥3)', accept: () => true },
          { x: 9, y: row, label: 'Ligne B (≥3)', accept: () => true }
        ];
        const walls = decorateWalls(makeUsed(sources, sinks, [], hint), 2);
        return {
          id, tier, num, title: `${numLbl} · Équilibrage (% 2)`,
          desc: `Répartis les pièces 1 sur 2 vers la Ligne A (${goUp ? 'haut' : 'bas'}) et 1 sur 2 vers la Ligne B (tout droit) !`,
          story: `Pour éviter les embouteillages, partage la production entre les deux sorties : une pièce sur deux de chaque côté !`,
          steps: ['Place 1 🚦 Trieur et relie les 2 sorties', 'Vérifie la règle "compteur pair == oui"', 'Lance ▶️ pour remplir les 2 sorties (≥ 3 chacune)'],
          hints: [
            `Le compteur compte 0, 1, 2, 3… Donc "compteur % 2 === 0" est vrai une fois sur deux !`,
            `Règle exacte : SI compteur pair == oui ALORS ${action}, SINON tout droit.`
          ],
          goalCount: 8, requireAllSinks: 3, maxTicks: 110, sources, sinks, trashes: [], walls,
          defaultRules: [{ prop: 'compteur_pair', op: '==', val: 'oui', action }],
          defaultElse: 'tout_droit',
          defaultCode: `if (compteur % 2 === 0) return '${action}';\nreturn 'tout_droit';`,
          hint
        };
      }
      // Double condition ET (shape + color)
      const tCol = rng.pick(colorKeys);
      const oCol = pickDifferent(colorKeys, tCol);
      const tSh = rng.pick(['circle', 'square']);
      const oSh = pickDifferent(['circle', 'square'], tSh);
      const sources = [{
        x: 0, y: row, dir: 0,
        seq: [
          { shape: tSh, color: tCol, quality: 'ok' },
          { shape: oSh, color: tCol, quality: 'ok' },
          { shape: tSh, color: oCol, quality: 'ok' },
          { shape: oSh, color: oCol, quality: 'ok' }
        ]
      }];
      const sinks = [
        { x: sx, y: sinkY, label: `${this.SHAPE_SYMBOL[tSh]} ${this.COLORS[tCol].label}`, accept: p => p.shape === tSh && p.color === tCol },
        { x: 9, y: row, label: 'Autres', accept: p => !(p.shape === tSh && p.color === tCol) }
      ];
      const walls = decorateWalls(makeUsed(sources, sinks, [], hint), 2);
      return {
        id, tier, num, title: `${numLbl} · Condition Double (ET)`,
        desc: `Envoie uniquement ${this.SHAPES[tSh]} ET ${this.COLORS[tCol].label} vers ${goUp ? 'le haut' : 'le bas'}. Tous les autres vont tout droit !`,
        story: `Attention au piège : cette fois il faut vérifier DEUX critères en même temps (la forme ET la couleur) !`,
        steps: ['Place 1 🚦 Trieur vers les 2 sorties', 'Active la double condition ET dans le bloc SI', 'Lance ▶️ et vérifie 0 erreur'],
        hints: [
          `Utilise le bouton +ET dans le panneau de droite pour tester la forme et la couleur ensemble.`,
          `Règle exacte : SI forme == ${tSh} ET couleur == ${tCol} ALORS ${action}, SINON tout droit.`
        ],
        goalCount: 8, maxTicks: 120, sources, sinks, trashes: [], walls,
        defaultRules: [{ prop: 'forme', op: '==', val: tSh, prop2: 'couleur', val2: tCol, action }],
        defaultElse: 'tout_droit',
        defaultCode: `if (piece.forme === '${tSh}' && piece.couleur === '${tCol}') return '${action}';\nreturn 'tout_droit';`,
        hint
      };
    }

    if (tier === '6e_5e') {
      // Quality control + Paint/Transform
      const row = 2;
      const sx = rng.int(3, 5);
      const paintX = sx + 2;
      const targetCol = rng.pick(['green', 'blue', 'red']);
      const needShape = (num % 2 === 0);
      const mods = {
        [sx]: { type: 'sorter', dir: 0 },
        [paintX]: { type: 'painter', dir: 0, paintColor: targetCol }
      };
      if (needShape && paintX + 1 < 9) mods[paintX + 1] = { type: 'shaper', dir: 0 };
      const hint = buildLineHint(row, 1, 8, mods);
      for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 });
      const sources = [{
        x: 0, y: row, dir: 0,
        seq: [
          { shape: 'circle', color: 'yellow', quality: 'ok' },
          { shape: 'circle', color: 'yellow', quality: 'defect' },
          { shape: 'circle', color: 'yellow', quality: 'ok' }
        ]
      }];
      const targetShape = needShape ? 'square' : 'circle';
      const sinks = [{
        x: 9, y: row,
        label: `OK ${this.SHAPE_SYMBOL[targetShape]} ${this.COLORS[targetCol].label}`,
        accept: p => p.quality === 'ok' && p.color === targetCol && (!needShape || p.shape === targetShape)
      }];
      const trashes = [{ x: sx, y: 6, label: 'Rebut' }];
      const walls = decorateWalls(makeUsed(sources, sinks, trashes, hint), 3);
      return {
        id, tier, num, title: `${numLbl} · Contrôle Qualité`,
        desc: `Éjecte les pièces ⚡ défaut vers le Rebut en bas, peins les bonnes en ${this.COLORS[targetCol].label}${needShape ? ' et transforme en Carré' : ''} !`,
        story: `Des pièces cassées (⚡) se cachent dans le lot ! Envoie-les au Rebut 🗑️ et finis la fabrication des bonnes pièces.`,
        steps: ['Place 1 🚦 Trieur pour dévier ⚡ vers 🗑️', `Peins les bonnes pièces en ${this.COLORS[targetCol].label}${needShape ? ' + 1× ✂️ Forme' : ''}`, 'Lance ▶️ sans aucune erreur !'],
        hints: [
          `Commence par filtrer les pièces cassées avec la propriété "qualité == défaut" vers la droite (bas).`,
          `Après le Trieur, ajoute 🎨 Peintre (${this.COLORS[targetCol].label})${needShape ? ' puis ✂️ Forme' : ''} avant la sortie.`
        ],
        goalCount: rng.int(6, 8), maxTicks: 130, sources, sinks, trashes, walls,
        defaultRules: [{ prop: 'qualite', op: '==', val: 'defect', action: 'droite' }],
        defaultElse: 'tout_droit',
        defaultCode: `if (piece.qualite === 'defect') return 'droite';\nreturn 'tout_droit';`,
        hint
      };
    }

    // 4e_3e: Throughput optimization OR modulo 3 JS automaton
    if (num % 2 === 0) {
      const targetCol = rng.pick(['blue', 'green', 'red']);
      const hint = [
        { x: 1, y: 2, type: 'painter', dir: 0, paintColor: targetCol },
        { x: 2, y: 2, type: 'shaper', dir: 0 },
        { x: 3, y: 2, type: 'belt', dir: 0 }, { x: 4, y: 2, type: 'belt', dir: 0 },
        { x: 5, y: 2, type: 'belt', dir: 0 }, { x: 6, y: 2, type: 'belt', dir: 0 },
        { x: 7, y: 2, type: 'belt', dir: 0 }, { x: 8, y: 2, type: 'belt', dir: 0 },
        { x: 1, y: 4, type: 'painter', dir: 0, paintColor: targetCol },
        { x: 2, y: 4, type: 'shaper', dir: 0 },
        { x: 3, y: 4, type: 'belt', dir: 0 }, { x: 4, y: 4, type: 'belt', dir: 0 },
        { x: 5, y: 4, type: 'belt', dir: 0 }, { x: 6, y: 4, type: 'belt', dir: 0 },
        { x: 7, y: 4, type: 'belt', dir: 0 }, { x: 8, y: 4, type: 'belt', dir: 0 }
      ];
      const goalCount = rng.int(10, 12);
      const maxTicks = rng.int(40, 52);
      const sources = [
        { x: 0, y: 2, dir: 0, seq: [{ shape: 'square', color: 'yellow', quality: 'ok' }] },
        { x: 0, y: 4, dir: 0, seq: [{ shape: 'square', color: 'yellow', quality: 'ok' }] }
      ];
      const sinks = [
        { x: 9, y: 2, label: `★ ${this.COLORS[targetCol].label}`, accept: p => p.shape === 'star' && p.color === targetCol },
        { x: 9, y: 4, label: `★ ${this.COLORS[targetCol].label}`, accept: p => p.shape === 'star' && p.color === targetCol }
      ];
      return {
        id, tier, num, title: `${numLbl} · Double Ligne Turbo`,
        desc: `Défi ingénieur : livre ${goalCount} ★ ${this.COLORS[targetCol].label}s en moins de ${maxTicks} cycles grâce aux 2 lignes parallèles !`,
        story: `Le temps presse ! Fais tourner deux chaînes en parallèle pour doubler le débit de l’usine.`,
        steps: [`Équipe les 2 lignes (lignes 3 et 5)`, `Sur chaque ligne : 🎨 ${this.COLORS[targetCol].label} + ✂️ Forme`, 'Lance ▶️ en vitesse ⚡×2 !'],
        hints: [
          `Un seul tapis ne suffit pas dans le chrono de ${maxTicks} cycles : utilise bien les deux sources SRC !`,
          `Pose 🎨 Peintre (${this.COLORS[targetCol].label}) + ✂️ Forme dès les premières cases des deux lignes.`
        ],
        goalCount, maxTicks, sources, sinks, trashes: [], walls: [],
        defaultRules: [], defaultElse: 'tout_droit', defaultCode: `return 'tout_droit';`, hint
      };
    }

    // Modulo 3 automaton
    const sx = rng.int(3, 5);
    const goUp = rng.next() > 0.5;
    const action = goUp ? 'gauche' : 'droite';
    const sinkY = goUp ? 0 : 6;
    const row = 3;
    const hint = buildLineHint(row, 1, 8, { [sx]: { type: 'sorter', dir: 0 } });
    if (goUp) { for (let y = 1; y <= row - 1; y++) hint.push({ x: sx, y, type: 'belt', dir: 3 }); }
    else { for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 }); }
    const col = rng.pick(colorKeys);
    const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: 'star', color: col, quality: 'ok' }] }];
    const sinks = [
      { x: sx, y: sinkY, label: 'Sortie A (2/3)', accept: () => true },
      { x: 9, y: row, label: 'Sortie B (1/3)', accept: () => true }
    ];
    return {
      id, tier, num, title: `${numLbl} · Automate JS (% 3)`,
      desc: `Cycle : envoie 2 pièces vers la Sortie A (${goUp ? 'haut' : 'bas'}), puis 1 pièce tout droit (compteur % 3) !`,
      story: `Programme un automate cyclique de 3 temps : 2 pièces pour la Sortie A, puis 1 pièce pour la Sortie B, en boucle !`,
      steps: ['Place 1 🚦 Trieur et relie les 2 sorties', 'Écris le test compteur % 3 === 0', 'Lance ▶️ et vérifie les 2 compteurs (≥ 3)'],
      hints: [
        `Le modulo "compteur % 3" donne 0, 1, 2, 0, 1, 2… Idéal pour un cycle de 3 !`,
        `Code exact : if (compteur % 3 === 0) return 'tout_droit'; return '${action}';`
      ],
      goalCount: 9, requireAllSinks: 3, maxTicks: 105, sources, sinks, trashes: [], walls: [],
      defaultRules: [{ prop: 'compteur_mod3', op: '!=', val: '0', action }],
      defaultElse: 'tout_droit',
      defaultCode: `// Cycle 2 vers A, 1 vers B\nif (compteur % 3 === 0) return 'tout_droit';\nreturn '${action}';`,
      hint
    };
  },

  createState(missionNum = 1, tier = null, customSeed = null) {
    const t = tier || this.getTier();
    const mission = this.generateMission(t, missionNum, customSeed);
    return {
      tier: t,
      missionNum,
      customSeed,
      mission,
      grid: {},
      tool: 'belt',
      dir: 0,
      paintColor: 'red',
      codeMode: t === '4e_3e' ? 'js' : 'blocks',
      rules: JSON.parse(JSON.stringify(mission.defaultRules || [])),
      elseAction: mission.defaultElse || 'tout_droit',
      jsCode: mission.defaultCode || "return 'tout_droit';",
      jsError: '',
      running: false,
      speed: 1, // 0.5 | 1 | 2
      showGhost: t === 'gs_cp',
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

  onTierChange(tierId) {
    this.stop();
    this.state = this.createState(1, tierId);
  },

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.state) this.state.running = false;
  },

  startLoop() {
    if (this.rafId) return;
    this.lastFrameAt = performance.now();
    const loop = (now) => {
      if (!this.container || !document.getElementById('fac-canvas')) {
        this.rafId = null;
        return;
      }
      const dt = Math.max(0, Math.min(0.08, (now - this.lastFrameAt) / 1000));
      this.lastFrameAt = now;
      this.animTime += dt * (this.state?.speed || 1);

      // Update particles & floating popups
      this.particles = this.particles.filter(p => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 120 * dt;
        p.life -= dt;
        return p.life > 0;
      });
      this.popups = this.popups.filter(pp => {
        pp.y -= 28 * dt;
        pp.life -= dt;
        return pp.life > 0;
      });

      const tickDur = 0.42 / (this.state?.speed || 1);
      if (this.state?.running && !this.state.won) {
        this.tickAccum += dt;
        if (this.tickAccum >= tickDur) {
          this.tickAccum -= tickDur;
          this.stepTick();
        }
      }

      const frac = this.state?.running ? Math.min(1, this.tickAccum / tickDur) : 1;
      this.drawCanvas(frac);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  },

  spawnBurst(cx, cy, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 85;
      this.particles.push({
        x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 35,
        r: 2.5 + Math.random() * 3, color, life: 0.45 + Math.random() * 0.25
      });
    }
  },

  spawnPopup(cx, cy, text, color = '#fde047') {
    this.popups.push({ x: cx, y: cy, text, color, life: 0.9 });
  },

  mount(container) {
    this.stop();
    this.container = container;
    const t = this.getTier();
    if (!this.state || this.state.tier !== t) {
      this.state = this.createState(1, t);
    }
    this.render();
    this.startLoop();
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
      if (r.prop2 && r.val2) expr += ` && ${condExpr(r.prop2, '==', r.val2)}`;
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

  decideSorter(item) {
    const st = this.state;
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
        else st.jsError = `Retour invalide: "${String(res)}"`;
      } catch (err) {
        st.jsError = err.message || 'Erreur JS';
      }
    } else {
      for (let i = 0; i < st.rules.length; i++) {
        const r = st.rules[i];
        const ok1 = this.evalRuleCondition(r.prop, r.op, r.val, item, idx);
        const ok2 = r.prop2 && r.val2 ? this.evalRuleCondition(r.prop2, '==', r.val2, item, idx) : true;
        if (ok1 && ok2) { action = r.action; st.activeRuleIndex = i; break; }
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
    const st = this.state;
    st.running = false;
    this.tickAccum = 0;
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
    this.particles = [];
    this.popups = [];
    st.statusMsg = 'Simulation réinitialisée.';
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
    st.statusMsg = '💡 Exemple pré-construit ! Lance ▶️ pour voir l’animation fluide.';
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
  },

  stepTick() {
    const st = this.state;
    if (st.won) return;
    st.tick += 1;
    const cw = this.canvas ? this.canvas.width / this.COLS : 60;
    const ch = this.canvas ? this.canvas.height / this.ROWS : 60;

    const nextItems = [];
    for (const item of st.items) {
      item.prevX = item.x;
      item.prevY = item.y;
      item.fx = '';
      let outDir = item.dir;
      const cell = st.grid[`${item.x},${item.y}`];
      const src = st.mission.sources.find(s => s.x === item.x && s.y === item.y);

      if (src) {
        outDir = src.dir;
      } else if (cell) {
        if (cell.type === 'belt') outDir = cell.dir;
        else if (cell.type === 'painter') {
          const newCol = cell.paintColor || 'red';
          if (item.color !== newCol) {
            item.color = newCol;
            this.spawnBurst(item.x * cw + cw / 2, item.y * ch + ch / 2, this.COLORS[newCol]?.hex || '#fff', 7);
          }
          item.fx = 'paint';
          outDir = cell.dir;
        } else if (cell.type === 'shaper') {
          item.shape = item.shape === 'circle' ? 'square' : item.shape === 'square' ? 'star' : 'star';
          item.fx = 'shape';
          this.spawnBurst(item.x * cw + cw / 2, item.y * ch + ch / 2, '#c084fc', 8);
          outDir = cell.dir;
        } else if (cell.type === 'sorter') {
          const decision = this.decideSorter(item);
          if (decision === 'gauche') outDir = (cell.dir + 3) % 4;
          else if (decision === 'droite') outDir = (cell.dir + 1) % 4;
          else outDir = cell.dir;
          item.fx = 'scan';
        }
      }

      const d = this.DIRS[outDir];
      const nx = item.x + d.dx;
      const ny = item.y + d.dy;

      const sinkIdx = st.mission.sinks.findIndex(s => s.x === nx && s.y === ny);
      if (sinkIdx >= 0) {
        const sink = st.mission.sinks[sinkIdx];
        const sx = nx * cw + cw / 2, sy = ny * ch + ch / 2;
        if (sink.accept(item)) {
          st.delivered += 1;
          st.sinkCounts[sinkIdx] = (st.sinkCounts[sinkIdx] || 0) + 1;
          this.spawnBurst(sx, sy, '#fde047', 12);
          this.spawnPopup(sx, sy - 8, '+1 ✨', '#86efac');
          window.Adilou.Audio?.playPop();
        } else {
          st.errors += 1;
          this.spawnBurst(sx, sy, '#ef4444', 10);
          this.spawnPopup(sx, sy - 8, '❌', '#fca5a5');
          st.statusMsg = `❌ Refusé par « ${sink.label} » : ${this.SHAPES[item.shape]} ${this.COLORS[item.color]?.label}.`;
        }
        continue;
      }

      if (st.mission.trashes.some(t => t.x === nx && t.y === ny)) {
        const tx = nx * cw + cw / 2, ty = ny * ch + ch / 2;
        if (item.quality === 'defect') {
          st.trashed += 1;
          this.spawnPopup(tx, ty - 6, '🗑️ OK', '#fde047');
        } else {
          st.errors += 1;
          this.spawnPopup(tx, ty - 6, '❌ BONNE!', '#fca5a5');
          st.statusMsg = '❌ Une bonne pièce est partie au rebut !';
        }
        continue;
      }

      if (nx < 0 || nx >= this.COLS || ny < 0 || ny >= this.ROWS) continue;
      if (st.mission.walls.some(w => w.x === nx && w.y === ny)) continue;
      if (!st.grid[`${nx},${ny}`]) {
        nextItems.push(item);
        continue;
      }
      item.x = nx;
      item.y = ny;
      item.dir = outDir;
      nextItems.push(item);
    }
    st.items = nextItems;

    if (st.tick % 2 === 1) {
      st.mission.sources.forEach((src, sIdx) => {
        const occupied = st.items.some(it => it.x === src.x && it.y === src.y);
        if (!occupied) {
          const tpl = src.seq[(st.spawnCounter + sIdx) % src.seq.length];
          st.items.push({
            id: `${st.tick}_${sIdx}`,
            x: src.x, y: src.y, prevX: src.x, prevY: src.y,
            dir: src.dir, shape: tpl.shape, color: tpl.color,
            quality: tpl.quality || 'ok', fx: ''
          });
        }
      });
      st.spawnCounter += 1;
    }

    const sinksOk = !st.mission.requireAllSinks || st.mission.sinks.every((_, i) => (st.sinkCounts[i] || 0) >= st.mission.requireAllSinks);
    if (st.delivered >= st.mission.goalCount && sinksOk && st.errors === 0) {
      st.won = true;
      st.running = false;
      const res = window.Adilou.Storage.completeLabMission(st.mission.id, 'factory', 20, 1);
      window.Adilou.Audio?.playFanfare();
      window.Adilou.App?.launchConfetti();
      window.Adilou.App?.updateHUD(true);
      window.Adilou.Lab?.updateStationBadge('factory');
      st.statusMsg = res.isFirstTime
        ? `🎉 Mission réussie en ${st.tick} cycles ! +${res.stars} ⭐ +${res.coins} ☀️`
        : `✅ Mission réussie en ${st.tick} cycles ! (Entraînement)`;
    } else if (st.tick >= st.mission.maxTicks) {
      st.running = false;
      st.statusMsg = `⏱️ Limite de ${st.mission.maxTicks} cycles atteinte (${st.delivered}/${st.mission.goalCount}). Optimise !`;
    }
    this.syncUI();
  },

  toggleRun() {
    if (this.state.running) {
      this.state.running = false;
      this.syncUI();
      return;
    }
    if (this.state.won || this.state.tick >= this.state.mission.maxTicks) this.resetSim();
    this.state.running = true;
    this.tickAccum = 0;
    this.state.statusMsg = '⚙️ Usine en marche…';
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

  drawCanvas(frac = 1) {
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

    // Grid
    for (let y = 0; y < this.ROWS; y++) {
      for (let x = 0; x < this.COLS; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#1e293b' : '#182235';
        ctx.fillRect(x * cw + 1, y * ch + 1, cw - 2, ch - 2);
      }
    }

    // Ghost guide overlay
    if (st.showGhost && st.mission.hint) {
      ctx.save();
      ctx.setLineDash([4, 4]);
      st.mission.hint.forEach(h => {
        if (!st.grid[`${h.x},${h.y}`]) {
          ctx.strokeStyle = h.type === 'belt' ? 'rgba(56,189,248,0.4)' : h.type === 'painter' ? 'rgba(250,204,21,0.55)' : 'rgba(192,132,252,0.55)';
          ctx.lineWidth = 2;
          ctx.strokeRect(h.x * cw + 8, h.y * ch + 8, cw - 16, ch - 16);
        }
      });
      ctx.restore();
    }

    // Walls
    st.mission.walls.forEach(w => {
      ctx.fillStyle = '#475569';
      ctx.fillRect(w.x * cw + 3, w.y * ch + 3, cw - 6, ch - 6);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(w.x * cw + 6, w.y * ch + 6, cw - 12, ch - 12);
    });

    // Placeable cells with animated conveyor chevrons & machine halos
    const scroll = (this.animTime * 28) % 18;
    Object.entries(st.grid).forEach(([key, cell]) => {
      const [x, y] = key.split(',').map(Number);
      const px = x * cw, py = y * ch;
      const cx = px + cw / 2, cy = py + ch / 2;

      if (cell.type === 'belt') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(px + 4, py + 4, cw - 8, ch - 8);
      } else if (cell.type === 'painter') {
        ctx.fillStyle = this.COLORS[cell.paintColor || 'red']?.hex || '#ef4444';
        ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
        ctx.fillStyle = 'rgba(15,23,42,0.4)';
        ctx.fillRect(px + 9, py + 9, cw - 18, ch - 18);
      } else if (cell.type === 'shaper') {
        ctx.fillStyle = '#6d28d9';
        ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      } else if (cell.type === 'sorter') {
        ctx.fillStyle = '#0369a1';
        ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
        const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 6);
        ctx.strokeStyle = `rgba(125, 211, 252, ${0.4 + 0.5 * pulse})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 5, py + 5, cw - 10, ch - 10);
      }

      // Animated scrolling chevrons
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(cell.dir * Math.PI / 2);
      ctx.beginPath();
      ctx.rect(-cw / 2 + 6, -ch / 2 + 6, cw - 12, ch - 12);
      ctx.clip();
      ctx.strokeStyle = cell.type === 'belt' ? '#64748b' : 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 3;
      for (let off = -36; off <= 36; off += 18) {
        const ox = off + (st.running ? scroll : 0);
        ctx.beginPath();
        ctx.moveTo(ox - 5, -9);
        ctx.lineTo(ox + 4, 0);
        ctx.lineTo(ox - 5, 9);
        ctx.stroke();
      }
      ctx.restore();

      if (cell.type !== 'belt') {
        ctx.font = 'bold 12px sans-serif';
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

    // Sinks with progress bars
    st.mission.sinks.forEach((s, i) => {
      const px = s.x * cw, py = s.y * ch;
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 9.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(s.label, px + cw / 2, py + 16);
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(`${st.sinkCounts[i] || 0}`, px + cw / 2, py + ch - 16);
      // Mini progress bar
      const pct = Math.min(1, st.delivered / st.mission.goalCount);
      ctx.fillStyle = 'rgba(15,23,42,0.45)';
      ctx.fillRect(px + 8, py + ch - 10, cw - 16, 5);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(px + 8, py + ch - 10, (cw - 16) * pct, 5);
    });

    // Trashes
    st.mission.trashes.forEach(t => {
      const px = t.x * cw, py = t.y * ch;
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🗑️', px + cw / 2, py + ch / 2 + 5);
    });

    // Smoothly interpolated items
    st.items.forEach(item => {
      const ix = item.prevX + (item.x - item.prevX) * frac;
      const iy = item.prevY + (item.y - item.prevY) * frac;
      const cx = ix * cw + cw / 2;
      const cy = iy * ch + ch / 2;
      const pop = (item.fx === 'shape' || item.fx === 'paint') ? (1 + 0.18 * Math.sin(frac * Math.PI)) : 1;
      const r = Math.min(cw, ch) * 0.28 * pop;
      const col = this.COLORS[item.color] || this.COLORS.red;

      ctx.save();
      ctx.translate(cx, cy);
      if (item.fx === 'scan') {
        ctx.strokeStyle = 'rgba(56,189,248,0.8)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = col.hex;
      ctx.strokeStyle = item.quality === 'defect' ? '#fef08a' : '#fff';
      ctx.lineWidth = item.quality === 'defect' ? 3 : 2;
      ctx.beginPath();
      if (item.shape === 'circle') ctx.arc(0, 0, r, 0, Math.PI * 2);
      else if (item.shape === 'square') ctx.rect(-r, -r, r * 2, r * 2);
      else {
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
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡', 0, 4);
      }
      ctx.restore();
    });

    // Particles
    this.particles.forEach(p => {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Floating popups
    this.popups.forEach(pp => {
      ctx.globalAlpha = Math.max(0, Math.min(1, pp.life * 1.5));
      ctx.fillStyle = pp.color;
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pp.text, pp.x, pp.y);
    });
    ctx.globalAlpha = 1;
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

  render() {
    const c = this.container;
    if (!c) return;
    const st = this.state;
    const completed = window.Adilou.Storage.getLab().completed || [];

    const missionOpts = Array.from({ length: 30 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`fac_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Mission ${n}/30</option>`;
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
        <select class="fac-select" data-rf="val">${this.valueOptionsFor(r.prop, r.val)}</select>
        ${r.prop2 ? `
          <span>ET</span>
          <select class="fac-select" data-rf="prop2">
            <option value="couleur" ${r.prop2 === 'couleur' ? 'selected' : ''}>couleur</option>
            <option value="forme" ${r.prop2 === 'forme' ? 'selected' : ''}>forme</option>
            <option value="qualite" ${r.prop2 === 'qualite' ? 'selected' : ''}>qualité</option>
          </select>
          <span>==</span>
          <select class="fac-select" data-rf="val2">${this.valueOptionsFor(r.prop2, r.val2)}</select>
        ` : `<button type="button" class="lab-mini-btn" data-add-and="${i}">+ET</button>`}
        <span>ALORS</span>
        <select class="fac-select" data-rf="action">
          <option value="tout_droit" ${r.action === 'tout_droit' ? 'selected' : ''}>tout droit</option>
          <option value="gauche" ${r.action === 'gauche' ? 'selected' : ''}>gauche</option>
          <option value="droite" ${r.action === 'droite' ? 'selected' : ''}>droite</option>
        </select>
        <button type="button" class="lab-mini-btn danger" data-del-rule="${i}">✕</button>
      </div>
    `).join('');

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div>
            <h3>🏭 L’Usine d’Adilou</h3>
          </div>
          <div class="lab-mission-controls">
            <select id="fac-mission-select" class="lab-select">${missionOpts}</select>
            <button type="button" class="lab-rand-btn" id="fac-rand-btn">🎲 Aléatoire</button>
          </div>
        </div>

        ${window.Adilou.Lab.renderMissionCard({
          missionId: st.mission.id,
          emoji: '🏭',
          title: st.mission.title,
          story: st.mission.story || st.mission.desc,
          steps: st.mission.steps || [],
          hints: st.mission.hints || [],
          done: completed.includes(st.mission.id),
          rewardCoins: 20,
          rewardStars: 1
        })}

        <div class="lab-split">
          <div class="lab-canvas-col">
            <div class="lab-toolbar">
              <button type="button" class="lab-tool-btn ${st.tool === 'belt' ? 'active' : ''}" data-tool="belt">➡️ Tapis</button>
              <button type="button" class="lab-tool-btn ${st.tool === 'painter' ? 'active' : ''}" data-tool="painter">🎨 Peintre</button>
              <button type="button" class="lab-tool-btn ${st.tool === 'shaper' ? 'active' : ''}" data-tool="shaper">✂️ Forme</button>
              <button type="button" class="lab-tool-btn ${st.tool === 'sorter' ? 'active' : ''}" data-tool="sorter">🚦 Trieur</button>
              <button type="button" class="lab-tool-btn ${st.tool === 'erase' ? 'active' : ''}" data-tool="erase">🗑️ Gomme</button>
              <button type="button" class="lab-tool-btn" id="fac-rotate-btn">🔄 ${this.DIRS[st.dir].name}</button>
              <button type="button" class="lab-tool-btn ${st.showGhost ? 'active' : ''}" id="fac-ghost-btn" title="Guide fantôme">👻</button>
              ${st.tool === 'painter' ? `
                <select id="fac-paint-color" class="lab-select-sm">
                  <option value="red" ${st.paintColor === 'red' ? 'selected' : ''}>🔴 Rouge</option>
                  <option value="blue" ${st.paintColor === 'blue' ? 'selected' : ''}>🔵 Bleu</option>
                  <option value="green" ${st.paintColor === 'green' ? 'selected' : ''}>🟢 Vert</option>
                  <option value="yellow" ${st.paintColor === 'yellow' ? 'selected' : ''}>🟡 Jaune</option>
                </select>` : ''}
            </div>

            <div class="lab-canvas-wrap">
              <canvas id="fac-canvas" width="600" height="420" class="lab-canvas"></canvas>
            </div>

            <div class="lab-controls-row">
              <button type="button" class="btn btn-green" id="fac-run-btn">${st.running ? '⏸️ Pause' : '▶️ Lancer'}</button>
              <button type="button" class="btn btn-blue" id="fac-step-btn">⏭️ Pas</button>
              <button type="button" class="btn btn-cream" id="fac-reset-btn">🔄 Réinit</button>
              <button type="button" class="btn btn-orange" id="fac-hint-btn">💡 Pré-construire</button>
              <button type="button" class="btn btn-cream" id="fac-clear-btn">🧹 Vider</button>
              <div class="lab-speed-pills">
                ${[[0.5, '🐢'], [1, '×1'], [2, '⚡×2']].map(([sp, lbl]) =>
                  `<button type="button" class="lab-speed-btn ${st.speed === sp ? 'active' : ''}" data-spd="${sp}">${lbl}</button>`
                ).join('')}
              </div>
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
                ${st.jsError ? `<div class="lab-error-box">⚠️ ${st.jsError}</div>` : ''}
              </div>
            `}

            <div class="lab-inspector-box">
              <div class="lab-panel-label">🔍 Inspecteur Pas-à-Pas</div>
              <div id="fac-inspector" class="lab-muted">En attente d’une pièce dans un Trieur…</div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.canvas = c.querySelector('#fac-canvas');
    this.ctx = this.canvas?.getContext('2d') || null;
    this.drawCanvas(1);
    this.bindEvents();
    this.startLoop();
  },

  bindEvents() {
    const c = this.container;
    const st = this.state;

    window.Adilou.Lab.bindMissionCard(c, {
      missionId: st.mission.id,
      story: st.mission.story || st.mission.desc,
      hints: st.mission.hints || []
    });

    c.querySelector('#fac-mission-select')?.addEventListener('change', (e) => {
      this.state = this.createState(Number(e.target.value), st.tier, null);
      this.render();
    });
    c.querySelector('#fac-rand-btn')?.addEventListener('click', () => {
      this.state = this.createState(1, st.tier, Date.now() & 0xffffff);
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
    c.querySelector('#fac-ghost-btn')?.addEventListener('click', () => {
      st.showGhost = !st.showGhost;
      this.render();
    });
    c.querySelector('#fac-paint-color')?.addEventListener('change', (e) => { st.paintColor = e.target.value; });
    c.querySelectorAll('[data-spd]').forEach(b => b.addEventListener('click', () => {
      st.speed = Number(b.dataset.spd);
      this.render();
    }));

    this.canvas?.addEventListener('pointerdown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = (e.clientX - rect.left) / rect.width * this.canvas.width;
      const sy = (e.clientY - rect.top) / rect.height * this.canvas.height;
      const gx = Math.floor(sx / (this.canvas.width / this.COLS));
      const gy = Math.floor(sy / (this.canvas.height / this.ROWS));
      this.handleCellClick(gx, gy);
    });

    c.querySelector('#fac-run-btn')?.addEventListener('click', () => this.toggleRun());
    c.querySelector('#fac-step-btn')?.addEventListener('click', () => { st.running = false; this.tickAccum = 0; this.stepTick(); });
    c.querySelector('#fac-reset-btn')?.addEventListener('click', () => this.resetSim());
    c.querySelector('#fac-hint-btn')?.addEventListener('click', () => this.applyHint());
    c.querySelector('#fac-clear-btn')?.addEventListener('click', () => { this.resetSim(); st.grid = {}; });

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
    c.querySelector('#fac-else-select')?.addEventListener('change', (e) => { st.elseAction = e.target.value; this.syncUI(); });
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
    c.querySelector('#fac-js-editor')?.addEventListener('input', (e) => { st.jsCode = e.target.value; });
  }
};
