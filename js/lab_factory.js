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
  SHAPES: { circle: 'Rond', square: 'Carré', star: 'Étoile' },
  SHAPE_SYMBOL: { circle: '●', square: '■', star: '★' },
  MACHINE_META: {
    belt:     { icon: '➡️', name: 'Tapis', desc: 'Déplace les pièces (Normal ou Express).' },
    painter:  { icon: '🎨', name: 'Peintre', desc: 'Colore les pièces (avec filtre de forme).' },
    shaper:   { icon: '✂️', name: 'Forme', desc: 'Transforme la forme (Suivante ou forcée).' },
    sorter:   { icon: '🚦', name: 'Trieur', desc: 'Aiguille selon ses règles SI / ET / JS.' },
    splitter: { icon: '🔀', name: 'Diviseur', desc: 'Répartit les pièces entre 2 sorties (1:1, 2:1).' },
    repairer: { icon: '🔧', name: 'Réparateur', desc: 'Répare (⚡→OK) ou élimine les défauts.' }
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
  dragCleanup: null,

  getTier() { return window.Adilou.Lab?.getTier() || 'gs_cp'; },

  makeCell(type, dir = 0, extra = {}) {
    const st = this.state;
    const base = {
      type, dir,
      beltSpeed: 'normal',
      paintColor: st?.paintColor || 'red',
      paintFilter: 'all',
      shapeMode: 'next',
      splitMode: 'alt_left',
      splitCount: 0,
      repairMode: 'fix',
      sorterCounter: 0
    };
    if (type === 'sorter') {
      base.codeMode = st?.codeMode || 'blocks';
      base.rules = JSON.parse(JSON.stringify(extra.rules || st?.rules || []));
      base.elseAction = extra.elseAction || st?.elseAction || 'tout_droit';
      base.jsCode = extra.jsCode || st?.jsCode || "return 'tout_droit';";
    }
    return Object.assign(base, extra);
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
      const walls = []; let tries = 0;
      while (walls.length < count && tries < 40) {
        tries += 1; const x = rng.int(1, 8), y = rng.int(0, 6), k = `${x},${y}`;
        if (!usedSet.has(k)) { usedSet.add(k); walls.push({ x, y }); }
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
      const sinks = [{ x: 9, y: row, label: `${this.SHAPE_SYMBOL[srcShape]} ${this.COLORS[targetCol].label}`, accept: p => p.color === targetCol && p.quality === 'ok' }];
      const walls = decorateWalls(makeUsed(sources, sinks, [], hint), rng.int(1, 3));
      return {
        id, tier, num, title: `${numLbl} · ${usePainter ? 'Atelier Peinture' : 'Premier Tapis'}`,
        desc: usePainter ? `Peins ${goalCount} ${this.SHAPES[srcShape].toLowerCase()}s en ${this.COLORS[targetCol].label} avec 🎨 avant la sortie !` : `Relie la source à la sortie avec des ➡️ Tapis pour livrer ${goalCount} pièces !`,
        story: usePainter ? `Glisse un 🎨 Peintre sur la chaîne et configure-le en ${this.COLORS[targetCol].label} pour livrer ${goalCount} pièces !` : `Glisse des ➡️ Tapis entre SRC et la sortie jaune pour livrer ${goalCount} pièces !`,
        steps: usePainter ? ['Glisse ➡️ Tapis et 🎨 Peintre sur la grille', `Clique sur 🎨 pour choisir ${this.COLORS[targetCol].label}`, 'Clique ▶️ Lancer !'] : ['Glisse des ➡️ Tapis sur le chemin (ou tire une ligne)', 'Clique une case pour pivoter si besoin', 'Clique ▶️ Lancer !'],
        hints: [usePainter ? `Clique sur le bloc 🎨 posé pour ouvrir son panneau ⚙️ Configuration et choisir ${this.COLORS[targetCol].label}.` : `Glisse des ➡️ Tapis de la case verte SRC jusqu’à la case jaune à droite.`, `Active 👻 Guide ou clique 💡 Pré-construire pour voir l’exemple complet !`],
        goalCount, maxTicks: 80, sources, sinks, trashes: [], walls,
        defaultRules: [], defaultElse: 'tout_droit', defaultCode: `return 'tout_droit';`, hint
      };
    }

    if (tier === 'ce1_ce2') {
      const variant = num % 3;
      if (variant === 0) {
        const row = rng.int(2, 4);
        const srcCol = rng.pick(colorKeys);
        const targetCol = pickDifferent(colorKeys, srcCol);
        const steps = rng.int(1, 2);
        const targetShape = steps === 1 ? 'square' : 'star';
        const px = rng.int(2, 3);
        const mods = { [px]: { type: 'painter', dir: 0, paintColor: targetCol } };
        if (steps >= 1) mods[5] = { type: 'shaper', dir: 0, shapeMode: targetShape };
        const hint = buildLineHint(row, 1, 8, mods);
        const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: 'circle', color: srcCol, quality: 'ok' }] }];
        const sinks = [{ x: 9, y: row, label: `${this.SHAPE_SYMBOL[targetShape]} ${this.COLORS[targetCol].label}`, accept: p => p.shape === targetShape && p.color === targetCol && p.quality === 'ok' }];
        const goalCount = rng.int(5, 7);
        const walls = decorateWalls(makeUsed(sources, sinks, [], hint), rng.int(1, 3));
        return {
          id, tier, num, title: `${numLbl} · Chaîne Peintre + Forme`,
          desc: `Peins en ${this.COLORS[targetCol].label} et transforme en ${this.SHAPES[targetShape]} (${goalCount} pièces).`,
          story: `Glisse un 🎨 Peintre et un ✂️ Forme, puis configure leurs options pour fabriquer ${goalCount} ${this.SHAPES[targetShape]}s ${this.COLORS[targetCol].label.toLowerCase()}s !`,
          steps: ['Glisse 🎨 Peintre et ✂️ Forme sur la ligne', `Configure 🎨=${this.COLORS[targetCol].label} et ✂️=${this.SHAPES[targetShape]}`, 'Clique ▶️ Lancer !'],
          hints: [`Tu peux configurer le bloc ✂️ Forme directement en mode "${this.SHAPES[targetShape]}" en cliquant dessus !`, `Relie le reste avec des ➡️ Tapis, ou clique 💡 Pré-construire.`],
          goalCount, maxTicks: 100, sources, sinks, trashes: [], walls,
          defaultRules: [], defaultElse: 'tout_droit', defaultCode: `return 'tout_droit';`, hint
        };
      }
      const sortByColor = variant === 1;
      const sx = rng.int(3, 5), row = 3, goUp = rng.next() > 0.5;
      const cA = rng.pick(colorKeys), cB = pickDifferent(colorKeys, cA);
      const sA = rng.pick(['circle', 'square']), sB = pickDifferent(['circle', 'square'], sA);
      const action = goUp ? 'gauche' : 'droite', sinkY = goUp ? 0 : 6;
      const rules = sortByColor ? [{ prop: 'couleur', op: '==', val: cA, action }] : [{ prop: 'forme', op: '==', val: sA, action }];
      const jsCode = sortByColor ? `if (piece.couleur === '${cA}') return '${action}';\nreturn 'tout_droit';` : `if (piece.forme === '${sA}') return '${action}';\nreturn 'tout_droit';`;
      const hint = buildLineHint(row, 1, 8, { [sx]: { type: 'sorter', dir: 0, rules, elseAction: 'tout_droit', jsCode } });
      if (goUp) for (let y = 1; y <= row - 1; y++) hint.push({ x: sx, y, type: 'belt', dir: 3 });
      else for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 });
      const sources = [{ x: 0, y: row, dir: 0, seq: sortByColor ? [{ shape: 'circle', color: cA, quality: 'ok' }, { shape: 'circle', color: cB, quality: 'ok' }] : [{ shape: sA, color: cA, quality: 'ok' }, { shape: sB, color: cA, quality: 'ok' }] }];
      const sinks = sortByColor
        ? [{ x: sx, y: sinkY, label: `${this.COLORS[cA].label}`, accept: p => p.color === cA }, { x: 9, y: row, label: `${this.COLORS[cB].label}`, accept: p => p.color === cB }]
        : [{ x: sx, y: sinkY, label: `${this.SHAPE_SYMBOL[sA]} ${this.SHAPES[sA]}`, accept: p => p.shape === sA }, { x: 9, y: row, label: `${this.SHAPE_SYMBOL[sB]} ${this.SHAPES[sB]}`, accept: p => p.shape === sB }];
      const goalCount = rng.int(6, 8);
      const walls = decorateWalls(makeUsed(sources, sinks, [], hint), rng.int(1, 2));
      return {
        id, tier, num, title: `${numLbl} · Tri ${sortByColor ? 'Couleurs' : 'Formes'}`,
        desc: sortByColor ? `Trie les ${this.COLORS[cA].label}s vers ${goUp ? 'le haut' : 'le bas'} et les ${this.COLORS[cB].label}s tout droit.` : `Trie les ${this.SHAPES[sA]}s vers ${goUp ? 'le haut' : 'le bas'} et les ${this.SHAPES[sB]}s tout droit.`,
        story: `Glisse un 🚦 Trieur au croisement, clique dessus et configure sa règle pour envoyer chaque pièce dans la bonne sortie !`,
        steps: ['Glisse 1 🚦 Trieur au croisement', `Relie les 2 sorties (${goUp ? 'haut' : 'bas'} et droite)`, 'Clique 🚦 et règle SI → ALORS'],
        hints: [`En cliquant sur le bloc 🚦 posé, tu édites ses propres règles (SI / ET / ALORS / SINON) !`, sortByColor ? `Règle : SI couleur == ${cA} ALORS ${action}, SINON tout droit.` : `Règle : SI forme == ${sA} ALORS ${action}, SINON tout droit.`],
        goalCount, maxTicks: 105, sources, sinks, trashes: [], walls,
        defaultRules: rules, defaultElse: 'tout_droit', defaultCode: jsCode, hint
      };
    }

    if (tier === 'cm1_cm2') {
      const variant = num % 3, sx = rng.int(3, 5), row = 3, goUp = rng.next() > 0.5;
      const action = goUp ? 'gauche' : 'droite', sinkY = goUp ? 0 : 6;
      if (variant === 0) {
        const c = rng.pick(colorKeys), s = rng.pick(shapeKeys);
        const hint = buildLineHint(row, 1, 8, { [sx]: { type: 'splitter', dir: 0, splitMode: goUp ? 'alt_left' : 'alt_right' } });
        if (goUp) for (let y = 1; y <= row - 1; y++) hint.push({ x: sx, y, type: 'belt', dir: 3 });
        else for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 });
        const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: s, color: c, quality: 'ok' }] }];
        const sinks = [{ x: sx, y: sinkY, label: 'Ligne A (≥3)', accept: () => true }, { x: 9, y: row, label: 'Ligne B (≥3)', accept: () => true }];
        const walls = decorateWalls(makeUsed(sources, sinks, [], hint), 2);
        return {
          id, tier, num, title: `${numLbl} · Équilibrage (🔀 Diviseur)`,
          desc: `Répartis les pièces 1 sur 2 vers la Ligne A (${goUp ? 'haut' : 'bas'}) et 1 sur 2 vers la Ligne B !`,
          story: `Utilise le nouveau bloc 🔀 Diviseur (ou un 🚦 Trieur avec compteur pair) pour partager la charge entre les 2 sorties !`,
          steps: ['Glisse un 🔀 Diviseur (ou 🚦 Trieur)', `Configure le mode "1/1 ${goUp ? 'Gauche' : 'Droite'}"`, 'Relie les 2 sorties et ▶️ Lancer !'],
          hints: [`Clique sur 🔀 Diviseur pour choisir "1/1 Tout droit ↔ ${goUp ? 'Gauche' : 'Droite'}" !`, `Astuce : tu peux aussi résoudre avec 🚦 Trieur : SI compteur pair == oui ALORS ${action}.`],
          goalCount: 8, requireAllSinks: 3, maxTicks: 110, sources, sinks, trashes: [], walls,
          defaultRules: [{ prop: 'compteur_pair', op: '==', val: 'oui', action }], defaultElse: 'tout_droit',
          defaultCode: `if (compteur % 2 === 0) return '${action}';\nreturn 'tout_droit';`, hint
        };
      }
      const tCol = rng.pick(colorKeys), oCol = pickDifferent(colorKeys, tCol);
      const tSh = rng.pick(['circle', 'square']), oSh = pickDifferent(['circle', 'square'], tSh);
      const rules = [{ prop: 'forme', op: '==', val: tSh, prop2: 'couleur', val2: tCol, action }];
      const jsCode = `if (piece.forme === '${tSh}' && piece.couleur === '${tCol}') return '${action}';\nreturn 'tout_droit';`;
      const hint = buildLineHint(row, 1, 8, { [sx]: { type: 'sorter', dir: 0, rules, elseAction: 'tout_droit', jsCode } });
      if (goUp) for (let y = 1; y <= row - 1; y++) hint.push({ x: sx, y, type: 'belt', dir: 3 });
      else for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 });
      const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: tSh, color: tCol, quality: 'ok' }, { shape: oSh, color: tCol, quality: 'ok' }, { shape: tSh, color: oCol, quality: 'ok' }, { shape: oSh, color: oCol, quality: 'ok' }] }];
      const sinks = [{ x: sx, y: sinkY, label: `${this.SHAPE_SYMBOL[tSh]} ${this.COLORS[tCol].label}`, accept: p => p.shape === tSh && p.color === tCol }, { x: 9, y: row, label: 'Autres', accept: p => !(p.shape === tSh && p.color === tCol) }];
      const walls = decorateWalls(makeUsed(sources, sinks, [], hint), 2);
      return {
        id, tier, num, title: `${numLbl} · Condition Double (ET)`,
        desc: `Envoie uniquement ${this.SHAPES[tSh]} ET ${this.COLORS[tCol].label} vers ${goUp ? 'le haut' : 'le bas'}.`,
        story: `Glisse un 🚦 Trieur, clique dessus et ajoute une double condition ET pour isoler la pièce exacte !`,
        steps: ['Glisse 1 🚦 Trieur vers les 2 sorties', 'Clique dessus puis "+ET" dans la règle', 'Vérifie 0 erreur avec ▶️ Lancer'],
        hints: [`Le panneau ⚙️ Configuration du 🚦 Trieur te permet d’ajouter "+ET".`, `Règle exacte : SI forme == ${tSh} ET couleur == ${tCol} ALORS ${action}, SINON tout droit.`],
        goalCount: 8, maxTicks: 120, sources, sinks, trashes: [], walls,
        defaultRules: rules, defaultElse: 'tout_droit', defaultCode: jsCode, hint
      };
    }

    if (tier === '6e_5e') {
      const row = 2, sx = rng.int(3, 5), paintX = sx + 2;
      const targetCol = rng.pick(['green', 'blue', 'red']);
      const needShape = (num % 2 === 0);
      const useRepairer = (num % 3 === 0);
      const rules = [{ prop: 'qualite', op: '==', val: 'defect', action: 'droite' }];
      const jsCode = `if (piece.qualite === 'defect') return 'droite';\nreturn 'tout_droit';`;
      const mods = useRepairer
        ? { [sx]: { type: 'repairer', dir: 0, repairMode: 'fix' }, [paintX]: { type: 'painter', dir: 0, paintColor: targetCol } }
        : { [sx]: { type: 'sorter', dir: 0, rules, elseAction: 'tout_droit', jsCode }, [paintX]: { type: 'painter', dir: 0, paintColor: targetCol } };
      if (needShape && paintX + 1 < 9) mods[paintX + 1] = { type: 'shaper', dir: 0, shapeMode: 'square' };
      const hint = buildLineHint(row, 1, 8, mods);
      if (!useRepairer) for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 });
      const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: 'circle', color: 'yellow', quality: 'ok' }, { shape: 'circle', color: 'yellow', quality: 'defect' }, { shape: 'circle', color: 'yellow', quality: 'ok' }] }];
      const targetShape = needShape ? 'square' : 'circle';
      const sinks = [{ x: 9, y: row, label: `OK ${this.SHAPE_SYMBOL[targetShape]} ${this.COLORS[targetCol].label}`, accept: p => p.quality === 'ok' && p.color === targetCol && (!needShape || p.shape === targetShape) }];
      const trashes = [{ x: sx, y: 6, label: 'Rebut' }];
      const walls = decorateWalls(makeUsed(sources, sinks, trashes, hint), 3);
      const fac65Themes = [
        'Contrôle Qualité', 'Atelier Réparation (🔧)', 'Tri des Pièces Fragiles',
        'Chaîne de Peinture', 'Inspection & Rebut', 'Ligne de Formage',
        'Recyclage Automatique', 'Sortie Express', 'Contrôle & Finition', 'Chaîne Multi-Étapes'
      ];
      const fac65Title = fac65Themes[(num - 1) % fac65Themes.length];
      return {
        id, tier, num, title: `${numLbl} · ${fac65Title}`,
        desc: useRepairer ? `Répare les pièces ⚡ avec 🔧 Réparateur (mode Réparer) et peins en ${this.COLORS[targetCol].label} !` : `Éjecte les pièces ⚡ défaut vers le Rebut (ou répare-les avec 🔧), peins en ${this.COLORS[targetCol].label} !`,
        story: `Des pièces défectueuses (⚡) arrivent ! Tu peux soit les trier vers le Rebut 🗑️, soit les réparer directement avec 🔧 Réparateur.`,
        steps: [useRepairer ? 'Glisse 🔧 Réparateur (mode Réparer)' : 'Glisse 🚦 Trieur (défaut → droite) ou 🔧 Réparateur', `Ajoute 🎨 (${this.COLORS[targetCol].label})${needShape ? ' + ✂️ (Carré)' : ''}`, 'Clique ▶️ Lancer !'],
        hints: [`Clique sur 🔧 Réparateur pour choisir entre "Réparer (⚡→OK)" et "Détruire les défauts".`, `Puis ajoute 🎨 Peintre (${this.COLORS[targetCol].label})${needShape ? ' et ✂️ Forme (Carré)' : ''} sur la ligne.`],
        goalCount: rng.int(6, 8), maxTicks: 130, sources, sinks, trashes, walls,
        defaultRules: rules, defaultElse: 'tout_droit', defaultCode: jsCode, hint
      };
    }

    // 4e_3e
    if (num % 2 === 0) {
      const targetCol = rng.pick(['blue', 'green', 'red']);
      const hint = [
        { x: 1, y: 2, type: 'painter', dir: 0, paintColor: targetCol }, { x: 2, y: 2, type: 'shaper', dir: 0, shapeMode: 'star' },
        { x: 3, y: 2, type: 'belt', dir: 0, beltSpeed: 'express' }, { x: 4, y: 2, type: 'belt', dir: 0, beltSpeed: 'express' },
        { x: 5, y: 2, type: 'belt', dir: 0, beltSpeed: 'express' }, { x: 6, y: 2, type: 'belt', dir: 0, beltSpeed: 'express' },
        { x: 7, y: 2, type: 'belt', dir: 0, beltSpeed: 'express' }, { x: 8, y: 2, type: 'belt', dir: 0, beltSpeed: 'express' },
        { x: 1, y: 4, type: 'painter', dir: 0, paintColor: targetCol }, { x: 2, y: 4, type: 'shaper', dir: 0, shapeMode: 'star' },
        { x: 3, y: 4, type: 'belt', dir: 0, beltSpeed: 'express' }, { x: 4, y: 4, type: 'belt', dir: 0, beltSpeed: 'express' },
        { x: 5, y: 4, type: 'belt', dir: 0, beltSpeed: 'express' }, { x: 6, y: 4, type: 'belt', dir: 0, beltSpeed: 'express' },
        { x: 7, y: 4, type: 'belt', dir: 0, beltSpeed: 'express' }, { x: 8, y: 4, type: 'belt', dir: 0, beltSpeed: 'express' }
      ];
      const goalCount = rng.int(10, 12), maxTicks = rng.int(40, 52);
      const sources = [{ x: 0, y: 2, dir: 0, seq: [{ shape: 'square', color: 'yellow', quality: 'ok' }] }, { x: 0, y: 4, dir: 0, seq: [{ shape: 'square', color: 'yellow', quality: 'ok' }] }];
      const sinks = [{ x: 9, y: 2, label: `★ ${this.COLORS[targetCol].label}`, accept: p => p.shape === 'star' && p.color === targetCol }, { x: 9, y: 4, label: `★ ${this.COLORS[targetCol].label}`, accept: p => p.shape === 'star' && p.color === targetCol }];
      const fac43EvenThemes = [
        'Double Ligne Turbo', 'Cadence Industrielle ×2', 'Usine Express Parallèle',
        'Production Synchronisée', 'Ligne Twin-Flux'
      ];
      const fac43EvenTitle = fac43EvenThemes[Math.floor((num - 1) / 2) % fac43EvenThemes.length];
      return {
        id, tier, num, title: `${numLbl} · ${fac43EvenTitle}`,
        desc: `Livre ${goalCount} ★ ${this.COLORS[targetCol].label}s en moins de ${maxTicks} cycles !`,
        story: `Fais tourner les 2 lignes en parallèle avec 🎨 (${this.COLORS[targetCol].label}) + ✂️ (Étoile) !`,
        steps: [`Équipe les lignes 3 et 5`, `Configure 🎨=${this.COLORS[targetCol].label} et ✂️=Étoile`, 'Lance ▶️ en ⚡×2 !'],
        hints: [`Une seule ligne ne suffit pas : utilise les deux sources SRC !`, `Pose 🎨 + ✂️ (mode Étoile) sur les deux lignes.`],
        goalCount, maxTicks, sources, sinks, trashes: [], walls: [],
        defaultRules: [], defaultElse: 'tout_droit', defaultCode: `return 'tout_droit';`, hint
      };
    }

    const sx = rng.int(3, 5), goUp = rng.next() > 0.5, action = goUp ? 'gauche' : 'droite', sinkY = goUp ? 0 : 6, row = 3;
    const jsCode = `// Cycle 2 vers A, 1 vers B\nif (compteur % 3 === 0) return 'tout_droit';\nreturn '${action}';`;
    const rules = [{ prop: 'compteur_mod3', op: '!=', val: '0', action }];
    const hint = buildLineHint(row, 1, 8, { [sx]: { type: 'splitter', dir: 0, splitMode: goUp ? 'ratio2_left' : 'ratio2_right' } });
    if (goUp) for (let y = 1; y <= row - 1; y++) hint.push({ x: sx, y, type: 'belt', dir: 3 });
    else for (let y = row + 1; y <= 5; y++) hint.push({ x: sx, y, type: 'belt', dir: 1 });
    const col = rng.pick(colorKeys);
    const sources = [{ x: 0, y: row, dir: 0, seq: [{ shape: 'star', color: col, quality: 'ok' }] }];
    const sinks = [{ x: sx, y: sinkY, label: 'Sortie A (2/3)', accept: () => true }, { x: 9, y: row, label: 'Sortie B (1/3)', accept: () => true }];
    const fac43OddThemes = [
      'Cycle 2:1 (🔀 / JS % 3)', 'Répartition Modulo 3', 'Aiguillage Proportionnel',
      'Equilibrage de Flux 2/3', 'Distribution Rythmée'
    ];
    const fac43OddTitle = fac43OddThemes[Math.floor((num - 1) / 2) % fac43OddThemes.length];
    return {
      id, tier, num, title: `${numLbl} · ${fac43OddTitle}`,
      desc: `Cycle : envoie 2 pièces vers la Sortie A (${goUp ? 'haut' : 'bas'}), puis 1 pièce tout droit !`,
      story: `Programme un cycle 2 pour 1 avec le bloc 🔀 Diviseur (mode 2:1) ou un 🚦 Trieur en JS (compteur % 3) !`,
      steps: ['Glisse 🔀 Diviseur (ou 🚦 Trieur)', `Configure mode "2:1 ${goUp ? 'Gauche' : 'Droite'}"`, 'Lance ▶️ et vérifie les 2 sorties'],
      hints: [`Clique sur 🔀 Diviseur et sélectionne "2× ${goUp ? 'Gauche' : 'Droite'} / 1× Tout droit".`, `En JS sur 🚦 : if (compteur % 3 === 0) return 'tout_droit'; return '${action}';`],
      goalCount: 9, requireAllSinks: 3, maxTicks: 105, sources, sinks, trashes: [], walls: [],
      defaultRules: rules, defaultElse: 'tout_droit', defaultCode: jsCode, hint
    };
  },

  createState(missionNum = 1, tier = null, customSeed = null) {
    const t = tier || this.getTier();
    const mission = this.generateMission(t, missionNum, customSeed);
    return {
      tier: t, missionNum, customSeed, mission,
      grid: {},
      selectedKey: null,
      hoverCell: null,
      tool: 'belt',
      eraseMode: false,
      moveMode: false,
      dir: 0,
      paintColor: 'red',
      codeMode: t === '4e_3e' ? 'js' : 'blocks',
      rules: JSON.parse(JSON.stringify(mission.defaultRules || [])),
      elseAction: mission.defaultElse || 'tout_droit',
      jsCode: mission.defaultCode || "return 'tout_droit';",
      jsError: '',
      running: false,
      speed: 1,
      showGhost: t === 'gs_cp',
      tick: 0, spawnCounter: 0, sorterCounter: 0, memory: {},
      items: [], delivered: 0, sinkCounts: {}, trashed: 0, errors: 0, won: false,
      activeRuleIndex: -1, lastInspector: null, lastErrorDetail: '', lastRewardText: '',
      statusMsg: '🧩 Glisse des machines sur la grille, puis clique dessus pour régler leurs options !'
    };
  },

  onTierChange(tierId) { this.stop(); this.state = this.createState(1, tierId); },

  stop() {
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this.dragCleanup) { this.dragCleanup(); this.dragCleanup = null; }
    if (this.state) this.state.running = false;
  },

  startLoop() {
    if (this.rafId) return;
    this.lastFrameAt = performance.now();
    const loop = (now) => {
      if (!this.container || !document.getElementById('fac-canvas')) { this.rafId = null; return; }
      const dt = Math.max(0, Math.min(0.08, (now - this.lastFrameAt) / 1000));
      this.lastFrameAt = now;
      this.animTime += dt * (this.state?.speed || 1);
      this.particles = this.particles.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; p.life -= dt; return p.life > 0; });
      this.popups = this.popups.filter(pp => { pp.y -= 28 * dt; pp.life -= dt; return pp.life > 0; });
      const tickDur = 0.42 / (this.state?.speed || 1);
      if (this.state?.running && !this.state.won) {
        this.tickAccum += dt;
        if (this.tickAccum >= tickDur) { this.tickAccum -= tickDur; this.stepTick(); }
      }
      this.drawCanvas(this.state?.running ? Math.min(1, this.tickAccum / tickDur) : 1);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  },

  spawnBurst(cx, cy, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, spd = 45 + Math.random() * 85;
      this.particles.push({ x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 35, r: 2.5 + Math.random() * 3, color, life: 0.45 + Math.random() * 0.25 });
    }
  },
  spawnPopup(cx, cy, text, color = '#fde047') { this.popups.push({ x: cx, y: cy, text, color, life: 0.9 }); },

  mount(container) {
    this.stop();
    this.container = container;
    const t = this.getTier();
    if (!this.state || this.state.tier !== t) this.state = this.createState(1, t);
    this.render();
    this.startLoop();
  },

  generateJsFromRules(rules, elseAction) {
    const condExpr = (prop, op, val) => {
      if (prop === 'compteur_pair') { const wantEven = val === 'oui'; return op === '==' ? `(compteur % 2 === ${wantEven ? 0 : 1})` : `(compteur % 2 !== ${wantEven ? 0 : 1})`; }
      if (prop === 'compteur_mod3') return `(compteur % 3 ${op === '==' ? '===' : '!=='} ${Number(val) || 0})`;
      const f = { couleur: 'piece.couleur', forme: 'piece.forme', qualite: 'piece.qualite' }[prop] || 'piece.couleur';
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
    if (prop === 'compteur_pair') { const isEven = (compteur % 2) === 0; const wantEven = val === 'oui'; return op === '==' ? (isEven === wantEven) : (isEven !== wantEven); }
    if (prop === 'compteur_mod3') { const rem = compteur % 3; const target = Number(val) || 0; return op === '==' ? (rem === target) : (rem !== target); }
    const actual = { couleur: item.color, forme: item.shape, qualite: item.quality }[prop];
    return op === '==' ? (actual === val) : (actual !== val);
  },

  decideSorter(item, cell = null) {
    const st = this.state;
    const useCell = cell && (cell.rules !== undefined || cell.jsCode !== undefined);
    const rules = useCell ? (cell.rules || []) : st.rules;
    const elseAction = useCell ? (cell.elseAction || 'tout_droit') : st.elseAction;
    const codeMode = useCell ? (cell.codeMode || st.codeMode) : st.codeMode;
    const jsCode = useCell ? (cell.jsCode || st.jsCode) : st.jsCode;

    const idx = useCell ? (cell.sorterCounter || 0) : st.sorterCounter;
    if (useCell) cell.sorterCounter = idx + 1;
    else st.sorterCounter += 1;

    let action = elseAction || 'tout_droit';
    st.activeRuleIndex = -1;

    if (codeMode === 'js') {
      try {
        const piece = { forme: item.shape, couleur: item.color, qualite: item.quality };
        const res = (new Function('piece', 'compteur', 'memoire', jsCode))(piece, idx, st.memory);
        st.jsError = '';
        if (['tout_droit', 'gauche', 'droite'].includes(res)) action = res;
        else st.jsError = `Retour invalide: "${String(res)}"`;
      } catch (err) { st.jsError = err.message || 'Erreur JS'; }
    } else {
      for (let i = 0; i < rules.length; i++) {
        const r = rules[i];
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
    st.running = false; this.tickAccum = 0; st.tick = 0;
    st.spawnCounter = 0; st.sorterCounter = 0; st.memory = {};
    st.items = []; st.delivered = 0; st.sinkCounts = {}; st.trashed = 0; st.errors = 0;
    st.won = false; st.activeRuleIndex = -1; st.lastInspector = null; st.lastErrorDetail = ''; st.lastRewardText = ''; st.jsError = '';
    Object.values(st.grid).forEach(cell => { cell.splitCount = 0; cell.sorterCounter = 0; });
    this.particles = []; this.popups = [];
    st.statusMsg = 'Simulation réinitialisée.';
    this.syncUI();
  },

  applyHint() {
    this.resetSim();
    const st = this.state;
    st.grid = {};
    (st.mission.hint || []).forEach(c => {
      st.grid[`${c.x},${c.y}`] = this.makeCell(c.type, c.dir, c);
    });
    st.rules = JSON.parse(JSON.stringify(st.mission.defaultRules || []));
    st.elseAction = st.mission.defaultElse || 'tout_droit';
    st.jsCode = st.mission.defaultCode || "return 'tout_droit';";
    const firstCfg = Object.keys(st.grid).find(k => st.grid[k].type !== 'belt');
    st.selectedKey = firstCfg || Object.keys(st.grid)[0] || null;
    st.statusMsg = '💡 Exemple pré-construit ! Clique une machine pour voir sa config, puis ▶️ Lancer.';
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

  placeToolAt(x, y, toolType, dir = null) {
    if (x < 0 || x >= this.COLS || y < 0 || y >= this.ROWS || this.isFixed(x, y)) return false;
    const st = this.state, key = `${x},${y}`;
    if (toolType === 'erase') {
      delete st.grid[key];
      if (st.selectedKey === key) st.selectedKey = null;
      return true;
    }
    st.grid[key] = this.makeCell(toolType, dir !== null ? dir : st.dir);
    st.selectedKey = key;
    return true;
  },

  stepTick() {
    const st = this.state; if (st.won) return;
    st.tick += 1;
    const cw = this.canvas ? this.canvas.width / this.COLS : 60;
    const ch = this.canvas ? this.canvas.height / this.ROWS : 60;
    const nextItems = [];

    for (const item of st.items) {
      item.prevX = item.x; item.prevY = item.y; item.fx = '';
      let outDir = item.dir;
      let removed = false;
      const cell = st.grid[`${item.x},${item.y}`];
      const src = st.mission.sources.find(s => s.x === item.x && s.y === item.y);

      if (src) {
        outDir = src.dir;
      } else if (cell) {
        outDir = cell.dir;
        if (cell.type === 'painter') {
          const filter = cell.paintFilter || 'all';
          if (filter === 'all' || item.shape === filter) {
            const newCol = cell.paintColor || 'red';
            if (item.color !== newCol) {
              item.color = newCol;
              this.spawnBurst(item.x * cw + cw / 2, item.y * ch + ch / 2, this.COLORS[newCol]?.hex || '#fff', 7);
            }
            item.fx = 'paint';
          }
        } else if (cell.type === 'shaper') {
          const sm = cell.shapeMode || 'next';
          item.shape = sm === 'next' ? (item.shape === 'circle' ? 'square' : item.shape === 'square' ? 'star' : 'star') : sm;
          item.fx = 'shape';
          this.spawnBurst(item.x * cw + cw / 2, item.y * ch + ch / 2, '#c084fc', 7);
        } else if (cell.type === 'sorter') {
          const decision = this.decideSorter(item, cell);
          outDir = decision === 'gauche' ? (cell.dir + 3) % 4 : decision === 'droite' ? (cell.dir + 1) % 4 : cell.dir;
          item.fx = 'scan';
        } else if (cell.type === 'splitter') {
          const sc = cell.splitCount || 0;
          cell.splitCount = sc + 1;
          const mode = cell.splitMode || 'alt_left';
          if (mode === 'alt_left') outDir = (sc % 2 === 0) ? (cell.dir + 3) % 4 : cell.dir;
          else if (mode === 'alt_right') outDir = (sc % 2 === 0) ? (cell.dir + 1) % 4 : cell.dir;
          else if (mode === 'alt_sides') outDir = (sc % 2 === 0) ? (cell.dir + 3) % 4 : (cell.dir + 1) % 4;
          else if (mode === 'ratio2_left') outDir = (sc % 3 === 0) ? cell.dir : (cell.dir + 3) % 4;
          else if (mode === 'ratio2_right') outDir = (sc % 3 === 0) ? cell.dir : (cell.dir + 1) % 4;
          item.fx = 'scan';
        } else if (cell.type === 'repairer') {
          if (item.quality === 'defect') {
            if ((cell.repairMode || 'fix') === 'destroy') {
              st.trashed += 1;
              this.spawnPopup(item.x * cw + cw / 2, item.y * ch + ch / 2 - 6, '🗑️ OK', '#fde047');
              removed = true;
            } else {
              item.quality = 'ok';
              this.spawnBurst(item.x * cw + cw / 2, item.y * ch + ch / 2, '#4ade80', 8);
              this.spawnPopup(item.x * cw + cw / 2, item.y * ch + ch / 2 - 6, '🔧 OK', '#86efac');
            }
          }
        }
      }
      if (removed) continue;

      const d = this.DIRS[outDir];
      const nx = item.x + d.dx, ny = item.y + d.dy;
      const sinkIdx = st.mission.sinks.findIndex(s => s.x === nx && s.y === ny);
      if (sinkIdx >= 0) {
        const sink = st.mission.sinks[sinkIdx], sx = nx * cw + cw / 2, sy = ny * ch + ch / 2;
        if (sink.accept(item)) {
          st.delivered += 1; st.sinkCounts[sinkIdx] = (st.sinkCounts[sinkIdx] || 0) + 1;
          this.spawnBurst(sx, sy, '#fde047', 12); this.spawnPopup(sx, sy - 8, '+1 ✨', '#86efac');
          window.Adilou.Audio?.playPop();
        } else {
          st.errors += 1; this.spawnBurst(sx, sy, '#ef4444', 10); this.spawnPopup(sx, sy - 8, '❌', '#fca5a5');
          const gotDesc = `${this.SHAPE_SYMBOL[item.shape] || ''} ${this.COLORS[item.color]?.label || item.color}${item.quality === 'defect' ? ' ⚡' : ''}`;
          st.lastErrorDetail = `Reçu : ${gotDesc}  ≠  Attendu : ${sink.label}`;
          st.statusMsg = `❌ Refusé par « ${sink.label} » : ${this.SHAPES[item.shape]} ${this.COLORS[item.color]?.label}.`;
        }
        continue;
      }
      if (st.mission.trashes.some(t => t.x === nx && t.y === ny)) {
        const tx = nx * cw + cw / 2, ty = ny * ch + ch / 2;
        if (item.quality === 'defect') { st.trashed += 1; this.spawnPopup(tx, ty - 6, '🗑️ OK', '#fde047'); }
        else { st.errors += 1; this.spawnPopup(tx, ty - 6, '❌ BONNE!', '#fca5a5'); st.statusMsg = '❌ Une bonne pièce est partie au rebut !'; }
        continue;
      }
      if (nx < 0 || nx >= this.COLS || ny < 0 || ny >= this.ROWS) continue;
      if (st.mission.walls.some(w => w.x === nx && w.y === ny)) continue;
      if (!st.grid[`${nx},${ny}`]) { nextItems.push(item); continue; }
      item.x = nx; item.y = ny; item.dir = outDir;
      // Real express belt speed: hop one extra belt cell when both are express belts
      if (cell?.type === 'belt' && cell.beltSpeed === 'express') {
        const nextCell = st.grid[`${nx},${ny}`];
        if (nextCell?.type === 'belt' && nextCell.dir === outDir) {
          const d2 = this.DIRS[outDir];
          const nx2 = nx + d2.dx, ny2 = ny + d2.dy;
          if (st.grid[`${nx2},${ny2}`] && !st.mission.walls.some(w => w.x === nx2 && w.y === ny2) && !st.items.some(it => it !== item && it.x === nx2 && it.y === ny2)) {
            item.x = nx2; item.y = ny2;
          }
        }
      }
      nextItems.push(item);
    }
    st.items = nextItems;

    if (st.tick % 2 === 1) {
      st.mission.sources.forEach((src, sIdx) => {
        if (!st.items.some(it => it.x === src.x && it.y === src.y)) {
          const tpl = src.seq[(st.spawnCounter + sIdx) % src.seq.length];
          st.items.push({ id: `${st.tick}_${sIdx}`, x: src.x, y: src.y, prevX: src.x, prevY: src.y, dir: src.dir, shape: tpl.shape, color: tpl.color, quality: tpl.quality || 'ok', fx: '' });
        }
      });
      st.spawnCounter += 1;
    }

    const sinksOk = !st.mission.requireAllSinks || st.mission.sinks.every((_, i) => (st.sinkCounts[i] || 0) >= st.mission.requireAllSinks);
    if (st.delivered >= st.mission.goalCount && sinksOk && st.errors === 0) {
      st.won = true; st.running = false;
      const res = window.Adilou.Lab.award(st.mission.id, 'factory', 20, 1);
      st.lastRewardText = res.isFirstTime ? `+${res.stars} ⭐ • +${res.coins} ☀️` : 'Mode entraînement';
      st.statusMsg = res.isFirstTime ? `🎉 Mission réussie en ${st.tick} cycles ! +${res.stars} ⭐ +${res.coins} ☀️` : `✅ Mission réussie en ${st.tick} cycles ! (Entraînement)`;
      this.render();
      return;
    } else if (st.tick >= st.mission.maxTicks) {
      st.running = false;
      st.statusMsg = `⏱️ Limite de ${st.mission.maxTicks} cycles atteinte (${st.delivered}/${st.mission.goalCount}). Optimise !`;
    }
    this.syncUI();
  },

  toggleRun() {
    if (this.state.running) { this.state.running = false; this.syncUI(); return; }
    if (this.state.won || this.state.tick >= this.state.mission.maxTicks) this.resetSim();
    this.state.running = true; this.tickAccum = 0;
    this.state.statusMsg = '⚙️ Usine en marche…';
    this.syncUI();
  },

  syncUI() {
    const c = this.container; if (!c) return;
    const st = this.state;
    const elStatus = c.querySelector('#fac-status'); if (elStatus) elStatus.textContent = st.statusMsg;
    const elMis = c.querySelector('#fac-mismatch-wrap');
    if (elMis) {
      elMis.innerHTML = st.lastErrorDetail ? `<div class="fac-mismatch-box">⚠️ ${st.lastErrorDetail}</div>` : '';
    }
    const elStats = c.querySelector('#fac-stats');
    if (elStats) elStats.innerHTML = `<span>🎯 <strong>${st.mission.goalCount}</strong> pièces</span><span>📦 ${st.delivered}/${st.mission.goalCount}</span><span>⏱️ ${st.tick}/${st.mission.maxTicks} cycles</span><span>❌ ${st.errors}</span>`;
    const elRun = c.querySelector('#fac-run-btn'); if (elRun) elRun.textContent = st.running ? '⏸️ Pause' : '▶️ Lancer';
    const elInsp = c.querySelector('#fac-inspector');
    if (elInsp) {
      elInsp.innerHTML = st.lastInspector
        ? `Forme : <strong>${st.lastInspector.forme}</strong> • Couleur : <strong>${st.lastInspector.couleur}</strong> • Qualité : <strong>${st.lastInspector.qualite}</strong> • #${st.lastInspector.compteur} → <strong>${st.lastInspector.decision}</strong>`
        : 'En attente d’une pièce dans un Trieur…';
    }
    const selCell = st.selectedKey ? st.grid[st.selectedKey] : null;
    const elMirror = c.querySelector('#fac-js-mirror');
    if (elMirror && (selCell?.type === 'sorter' ? (selCell.codeMode || 'blocks') : st.codeMode) === 'blocks') {
      const rList = selCell?.type === 'sorter' ? (selCell.rules || []) : st.rules;
      const eAct = selCell?.type === 'sorter' ? (selCell.elseAction || 'tout_droit') : st.elseAction;
      elMirror.textContent = `function trier(piece, compteur, memoire) {\n  ${this.generateJsFromRules(rList, eAct).replace(/\n/g, '\n  ')}\n}`;
    }
    c.querySelectorAll('.fac-rule-row').forEach((row, idx) => row.classList.toggle('active-rule', idx === st.activeRuleIndex));
  },

  drawCanvas(frac = 1) {
    if (!this.canvas || !this.ctx) return;
    const ctx = this.ctx, W = this.canvas.width, H = this.canvas.height;
    const cw = W / this.COLS, ch = H / this.ROWS, st = this.state;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
    for (let y = 0; y < this.ROWS; y++) for (let x = 0; x < this.COLS; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? '#1e293b' : '#182235';
      ctx.fillRect(x * cw + 1, y * ch + 1, cw - 2, ch - 2);
    }

    if (st.showGhost && st.mission.hint) {
      ctx.save(); ctx.setLineDash([4, 4]);
      st.mission.hint.forEach(h => {
        if (!st.grid[`${h.x},${h.y}`]) {
          ctx.strokeStyle = h.type === 'belt' ? 'rgba(56,189,248,0.4)' : 'rgba(250,204,21,0.6)';
          ctx.lineWidth = 2; ctx.strokeRect(h.x * cw + 8, h.y * ch + 8, cw - 16, ch - 16);
        }
      });
      ctx.restore();
    }

    st.mission.walls.forEach(w => {
      ctx.fillStyle = '#475569'; ctx.fillRect(w.x * cw + 3, w.y * ch + 3, cw - 6, ch - 6);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.strokeRect(w.x * cw + 6, w.y * ch + 6, cw - 12, ch - 12);
    });

    const scroll = (this.animTime * 28) % 18;
    Object.entries(st.grid).forEach(([key, cell]) => {
      const [x, y] = key.split(',').map(Number);
      const px = x * cw, py = y * ch, cx = px + cw / 2, cy = py + ch / 2;

      if (cell.type === 'belt') ctx.fillStyle = cell.beltSpeed === 'express' ? '#1e3a5f' : '#334155';
      else if (cell.type === 'painter') ctx.fillStyle = this.COLORS[cell.paintColor || 'red']?.hex || '#ef4444';
      else if (cell.type === 'shaper') ctx.fillStyle = '#6d28d9';
      else if (cell.type === 'sorter') ctx.fillStyle = '#0369a1';
      else if (cell.type === 'splitter') ctx.fillStyle = '#0d9488';
      else if (cell.type === 'repairer') ctx.fillStyle = '#15803d';
      ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);

      if (cell.type === 'painter') { ctx.fillStyle = 'rgba(15,23,42,0.4)'; ctx.fillRect(px + 9, py + 9, cw - 18, ch - 18); }

      ctx.save(); ctx.translate(cx, cy); ctx.rotate(cell.dir * Math.PI / 2);
      ctx.beginPath(); ctx.rect(-cw / 2 + 6, -ch / 2 + 6, cw - 12, ch - 12); ctx.clip();
      ctx.strokeStyle = cell.type === 'belt' ? (cell.beltSpeed === 'express' ? '#38bdf8' : '#64748b') : 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 3;
      for (let off = -36; off <= 36; off += 18) {
        const ox = off + (st.running ? scroll : 0);
        ctx.beginPath(); ctx.moveTo(ox - 5, -9); ctx.lineTo(ox + 4, 0); ctx.lineTo(ox - 5, 9); ctx.stroke();
      }
      ctx.restore();

      const meta = this.MACHINE_META[cell.type];
      if (cell.type !== 'belt' && meta) {
        ctx.font = 'bold 12px sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
        ctx.fillText(meta.icon, px + 14, py + 16);
      }
      // Mini config badge
      let badge = '';
      if (cell.type === 'painter' && cell.paintFilter && cell.paintFilter !== 'all') badge = this.SHAPE_SYMBOL[cell.paintFilter];
      else if (cell.type === 'shaper') badge = cell.shapeMode && cell.shapeMode !== 'next' ? this.SHAPE_SYMBOL[cell.shapeMode] : '+1';
      else if (cell.type === 'splitter') badge = (cell.splitMode || '').startsWith('ratio2') ? '2:1' : '1:1';
      else if (cell.type === 'repairer') badge = (cell.repairMode === 'destroy') ? '✕' : '✓';
      else if (cell.type === 'belt' && cell.beltSpeed === 'express') badge = '⚡';
      if (badge) {
        ctx.fillStyle = 'rgba(15,23,42,0.85)'; ctx.fillRect(px + cw - 24, py + 4, 20, 14);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 9.5px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(badge, px + cw - 14, py + 14);
      }

      if (key === st.selectedKey) {
        const pulse = 0.6 + 0.4 * Math.sin(this.animTime * 6);
        ctx.strokeStyle = `rgba(250,204,21,${pulse})`; ctx.lineWidth = 3.5;
        ctx.strokeRect(px + 2, py + 2, cw - 4, ch - 4);
      }

      if (st.eraseMode) {
        const bx = px + cw - 11, by = py + 11;
        ctx.beginPath(); ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
        ctx.fillStyle = '#dc2626'; ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 9.5px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('✕', bx, by + 3.5);
      }
    });

    // Hover drop highlight during drag
    if (st.hoverCell && !this.isFixed(st.hoverCell.x, st.hoverCell.y)) {
      const px = st.hoverCell.x * cw, py = st.hoverCell.y * ch;
      ctx.fillStyle = 'rgba(56,189,248,0.28)'; ctx.fillRect(px + 2, py + 2, cw - 4, ch - 4);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.strokeRect(px + 2, py + 2, cw - 4, ch - 4);
    }

    st.mission.sources.forEach(s => {
      const px = s.x * cw, py = s.y * ch;
      ctx.fillStyle = '#059669'; ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 9.5px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('DÉPART', px + cw / 2, py + ch / 2 + 4);
    });
    st.mission.sinks.forEach((s, i) => {
      const px = s.x * cw, py = s.y * ch;
      ctx.fillStyle = '#f59e0b'; ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 9.5px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(s.label, px + cw / 2, py + 16);
      ctx.font = 'bold 14px sans-serif'; ctx.fillText(`${st.sinkCounts[i] || 0}`, px + cw / 2, py + ch - 16);
      const pct = Math.min(1, st.delivered / st.mission.goalCount);
      ctx.fillStyle = 'rgba(15,23,42,0.45)'; ctx.fillRect(px + 8, py + ch - 10, cw - 16, 5);
      ctx.fillStyle = '#22c55e'; ctx.fillRect(px + 8, py + ch - 10, (cw - 16) * pct, 5);
    });
    st.mission.trashes.forEach(t => {
      const px = t.x * cw, py = t.y * ch;
      ctx.fillStyle = '#dc2626'; ctx.fillRect(px + 3, py + 3, cw - 6, ch - 6);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('🗑️', px + cw / 2, py + ch / 2 + 5);
    });

    st.items.forEach(item => {
      const ix = item.prevX + (item.x - item.prevX) * frac;
      const iy = item.prevY + (item.y - item.prevY) * frac;
      const cx = ix * cw + cw / 2, cy = iy * ch + ch / 2;
      const pop = (item.fx === 'shape' || item.fx === 'paint') ? (1 + 0.18 * Math.sin(frac * Math.PI)) : 1;
      const r = Math.min(cw, ch) * 0.28 * pop;
      const col = this.COLORS[item.color] || this.COLORS.red;
      ctx.save(); ctx.translate(cx, cy);
      if (item.fx === 'scan') { ctx.strokeStyle = 'rgba(56,189,248,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = col.hex;
      ctx.strokeStyle = item.quality === 'defect' ? '#182230' : '#ffffff';
      ctx.lineWidth = item.quality === 'defect' ? 3 : 2.5;
      ctx.beginPath();
      if (item.shape === 'circle') ctx.arc(0, 0, r, 0, Math.PI * 2);
      else if (item.shape === 'square') ctx.rect(-r, -r, r * 2, r * 2);
      else {
        for (let k = 0; k < 10; k++) {
          const rad = k % 2 === 0 ? r * 1.15 : r * 0.5, ang = -Math.PI / 2 + k * Math.PI / 5;
          if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad); else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
      }
      ctx.fill(); ctx.stroke();
      if (item.quality === 'defect') {
        // High-contrast hazard ring + dark badge with crisp white "!" (readable on ALL colors: yellow, red, blue, green!)
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(0, 0, r + 4.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#182230';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fb7185';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✕', 0, 0.5);
        ctx.restore();
      }
      ctx.restore();
    });

    this.particles.forEach(p => { ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2)); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); });
    ctx.globalAlpha = 1;
    this.popups.forEach(pp => { ctx.globalAlpha = Math.max(0, Math.min(1, pp.life * 1.5)); ctx.fillStyle = pp.color; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(pp.text, pp.x, pp.y); });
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

  renderSorterEditorHtml(target) {
    const mode = target.codeMode || 'blocks';
    const rules = target.rules || [];
    const elseAction = target.elseAction || 'tout_droit';
    const jsCode = target.jsCode || "return 'tout_droit';";
    const ruleRows = rules.map((r, i) => `
      <div class="fac-rule-row ${i === this.state.activeRuleIndex ? 'active-rule' : ''}" data-rule-idx="${i}">
        <span>SI</span>
        <select class="fac-select" data-rf="prop">
          <option value="couleur" ${r.prop === 'couleur' ? 'selected' : ''}>couleur</option>
          <option value="forme" ${r.prop === 'forme' ? 'selected' : ''}>forme</option>
          <option value="qualite" ${r.prop === 'qualite' ? 'selected' : ''}>qualité</option>
          <option value="compteur_pair" ${r.prop === 'compteur_pair' ? 'selected' : ''}>1 pièce sur 2</option>
          <option value="compteur_mod3" ${r.prop === 'compteur_mod3' ? 'selected' : ''}>toutes les 3 pièces</option>
        </select>
        <select class="fac-select" data-rf="op"><option value="==" ${r.op === '==' ? 'selected' : ''}>est</option><option value="!=" ${r.op === '!=' ? 'selected' : ''}>n’est pas</option></select>
        <select class="fac-select" data-rf="val">${this.valueOptionsFor(r.prop, r.val)}</select>
        ${r.prop2 ? `<span>ET</span><select class="fac-select" data-rf="prop2"><option value="couleur" ${r.prop2 === 'couleur' ? 'selected' : ''}>couleur</option><option value="forme" ${r.prop2 === 'forme' ? 'selected' : ''}>forme</option><option value="qualite" ${r.prop2 === 'qualite' ? 'selected' : ''}>qualité</option></select><span>==</span><select class="fac-select" data-rf="val2">${this.valueOptionsFor(r.prop2, r.val2)}</select>` : `<button type="button" class="lab-mini-btn" data-add-and="${i}">+ET</button>`}
        <span>→</span>
        <select class="fac-select" data-rf="action"><option value="tout_droit" ${r.action === 'tout_droit' ? 'selected' : ''}>tout droit</option><option value="gauche" ${r.action === 'gauche' ? 'selected' : ''}>gauche</option><option value="droite" ${r.action === 'droite' ? 'selected' : ''}>droite</option></select>
        <button type="button" class="lab-mini-btn danger" data-del-rule="${i}">✕</button>
      </div>`).join('');

    return `
      <div class="lab-subtabs" style="margin-top:6px;">
        <button type="button" class="lab-subtab ${mode === 'blocks' ? 'active' : ''}" data-cmode="blocks">🧩 Blocs</button>
        <button type="button" class="lab-subtab ${mode === 'js' ? 'active' : ''}" data-cmode="js">💻 Code JS</button>
      </div>
      ${mode === 'blocks' ? `
        ${ruleRows || '<div class="lab-muted">Aucune règle : les pièces suivent SINON.</div>'}
        <div class="fac-else-row">
          <span>SINON →</span>
          <select id="fac-else-select" class="fac-select"><option value="tout_droit" ${elseAction === 'tout_droit' ? 'selected' : ''}>tout droit</option><option value="gauche" ${elseAction === 'gauche' ? 'selected' : ''}>gauche</option><option value="droite" ${elseAction === 'droite' ? 'selected' : ''}>droite</option></select>
          <button type="button" class="lab-mini-btn" id="fac-add-rule">+ Règle</button>
        </div>
        <pre id="fac-js-mirror" class="lab-code-mirror">function trier(piece, compteur, memoire) {\n  ${this.generateJsFromRules(rules, elseAction).replace(/\n/g, '\n  ')}\n}</pre>
      ` : `
        <textarea id="fac-js-editor" class="lab-code-editor" rows="6" spellcheck="false">${jsCode}</textarea>
        ${this.state.jsError ? `<div class="lab-error-box">⚠️ ${this.state.jsError}</div>` : ''}
      `}
    `;
  },

  renderConfigPanelHtml() {
    const st = this.state;
    const cell = st.selectedKey ? st.grid[st.selectedKey] : null;
    if (!cell) {
      return `
        <div class="fac-config-card">
          <div class="lab-panel-label">⚙️ Configuration du bloc</div>
          <p class="lab-muted">Glisse une machine depuis la palette sur la grille, ou <strong>clique une machine posée</strong> pour ouvrir ses options (couleur, filtre, forme, division, réparation ou code SI/ET/JS) !</p>
        </div>`;
    }
    const [cx, cy] = st.selectedKey.split(',').map(Number);
    const meta = this.MACHINE_META[cell.type] || { icon: '📦', name: cell.type, desc: '' };
    const dirBtns = [[2, '←'], [3, '↑'], [1, '↓'], [0, '→']].map(([d, s]) =>
      `<button type="button" class="lab-mini-btn ${cell.dir === d ? 'fac-dir-active' : ''}" data-cfg-dir="${d}">${s}</button>`
    ).join('');

    let specHtml = '';
    if (cell.type === 'belt') {
      specHtml = `
        <label class="lab-muted">Vitesse du tapis :</label>
        <select id="cfg-belt-speed" class="fac-select">
          <option value="normal" ${(cell.beltSpeed || 'normal') === 'normal' ? 'selected' : ''}>Normal</option>
          <option value="express" ${cell.beltSpeed === 'express' ? 'selected' : ''}>⚡ Express (visuel)</option>
        </select>`;
    } else if (cell.type === 'painter') {
      specHtml = `
        <div class="lab-muted">Couleur à peindre :</div>
        <div class="fac-color-dots">
          ${Object.entries(this.COLORS).map(([k, v]) => `<button type="button" class="fac-color-dot ${cell.paintColor === k ? 'active' : ''}" data-cfg-col="${k}" style="background:${v.hex};" title="${v.label}"></button>`).join('')}
        </div>
        <label class="lab-muted">Filtre de forme :</label>
        <select id="cfg-paint-filter" class="fac-select">
          <option value="all" ${(cell.paintFilter || 'all') === 'all' ? 'selected' : ''}>Toutes les formes</option>
          <option value="circle" ${cell.paintFilter === 'circle' ? 'selected' : ''}>● Ronds uniquement</option>
          <option value="square" ${cell.paintFilter === 'square' ? 'selected' : ''}>■ Carrés uniquement</option>
          <option value="star" ${cell.paintFilter === 'star' ? 'selected' : ''}>★ Étoiles uniquement</option>
        </select>`;
    } else if (cell.type === 'shaper') {
      specHtml = `
        <label class="lab-muted">Forme de sortie :</label>
        <select id="cfg-shape-mode" class="fac-select">
          <option value="next" ${(cell.shapeMode || 'next') === 'next' ? 'selected' : ''}>Suivante (● → ■ → ★)</option>
          <option value="circle" ${cell.shapeMode === 'circle' ? 'selected' : ''}>● Rond</option>
          <option value="square" ${cell.shapeMode === 'square' ? 'selected' : ''}>■ Carré</option>
          <option value="star" ${cell.shapeMode === 'star' ? 'selected' : ''}>★ Étoile</option>
        </select>`;
    } else if (cell.type === 'splitter') {
      specHtml = `
        <label class="lab-muted">Répartition des pièces :</label>
        <select id="cfg-split-mode" class="fac-select">
          <option value="alt_left" ${(cell.splitMode || 'alt_left') === 'alt_left' ? 'selected' : ''}>1:1 Gauche ↔ Tout droit</option>
          <option value="alt_right" ${cell.splitMode === 'alt_right' ? 'selected' : ''}>1:1 Droite ↔ Tout droit</option>
          <option value="alt_sides" ${cell.splitMode === 'alt_sides' ? 'selected' : ''}>1:1 Gauche ↔ Droite</option>
          <option value="ratio2_left" ${cell.splitMode === 'ratio2_left' ? 'selected' : ''}>2:1 (2× Gauche / 1× Droit)</option>
          <option value="ratio2_right" ${cell.splitMode === 'ratio2_right' ? 'selected' : ''}>2:1 (2× Droite / 1× Droit)</option>
        </select>`;
    } else if (cell.type === 'repairer') {
      specHtml = `
        <label class="lab-muted">Action sur pièces ⚡ défaut :</label>
        <select id="cfg-repair-mode" class="fac-select">
          <option value="fix" ${(cell.repairMode || 'fix') === 'fix' ? 'selected' : ''}>🔧 Réparer (⚡ → OK)</option>
          <option value="destroy" ${cell.repairMode === 'destroy' ? 'selected' : ''}>🗑️ Éliminer sur la ligne</option>
        </select>`;
    } else if (cell.type === 'sorter') {
      specHtml = this.renderSorterEditorHtml(cell);
    }

    return `
      <div class="fac-config-card">
        <div class="fac-config-head">
          <strong>⚙️ ${meta.icon} ${meta.name} <small>(${cx + 1}, ${cy + 1})</small></strong>
          <button type="button" class="lab-mini-btn danger" id="cfg-delete-btn" title="Supprimer ce bloc">🗑️ Suppr.</button>
        </div>
        <div class="lab-muted" style="margin-bottom:6px;">${meta.desc}</div>
        <div class="fac-dir-row"><span>Direction :</span>${dirBtns}</div>
        ${cell.type === 'sorter' ? `<div class="lab-muted" style="margin-bottom:6px;">💡 <strong>Gauche / droite</strong> sont vus dans le sens de la flèche du trieur !</div>` : ''}
        <div class="fac-spec-fields">${specHtml}</div>
      </div>`;
  },

  render() {
    const c = this.container; if (!c) return;
    const st = this.state;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const missionOpts = Array.from({ length: 30 }, (_, i) => {
      const n = i + 1;
      const done = completed.includes(`fac_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Mission ${n}/30</option>`;
    }).join('');

    const palItems = [
      ['belt', '➡️', 'Tapis'], ['painter', '🎨', 'Peintre'], ['shaper', '✂️', 'Forme'],
      ['sorter', '🚦', 'Trieur'], ['splitter', '🔀', 'Diviseur'], ['repairer', '🔧', 'Réparateur']
    ];

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div><h3>🏭 L’Usine d’Adilou</h3></div>
          <div class="lab-mission-controls">
            <select id="fac-mission-select" class="lab-select">${missionOpts}</select>
            <button type="button" class="lab-rand-btn" id="fac-rand-btn">🎲 Aléatoire</button>
          </div>
        </div>

        <div class="fac-sticky-goal">
          ${window.Adilou.Lab.renderMissionCard({
            missionId: st.mission.id, emoji: '🏭', title: st.mission.title,
            chapter: window.Adilou.Lab.getChapterLabel(st.missionNum),
            realLife: window.Adilou.Lab.REAL_LIFE.factory,
            story: st.mission.story || st.mission.desc, steps: st.mission.steps || [], hints: st.mission.hints || [],
            done: completed.includes(st.mission.id), rewardCoins: 20, rewardStars: 1
          })}
          ${st.won ? window.Adilou.Lab.renderVictoryCard({
            rewardText: st.lastRewardText || '',
            lesson: `Ta chaîne transforme et trie chaque pièce automatiquement grâce à des machines reliées et des règles logiques (${st.tick} cycles).`,
            hasNext: st.missionNum < 30
          }) : ''}
        </div>

        <div class="lab-split">
          <div class="lab-canvas-col">
            <div class="lab-toolbar" aria-label="Outils de la grille">
              <button type="button" class="lab-tool-btn bb-move-btn ${st.moveMode ? 'active' : ''}" id="fac-move-btn" draggable="false" title="Mode Déplacer : glisse n’importe quel bloc posé">${st.moveMode ? '✋ Déplacer ON' : '✋ Déplacer'}</button>
              <button type="button" class="lab-tool-btn fac-erase-btn ${st.eraseMode ? 'active' : ''}" id="fac-erase-btn" draggable="false" title="Mode Gomme (clic uniquement) : clique chaque bloc à effacer">${st.eraseMode ? '🗑️ Gomme ON' : '🗑️ Gomme'}</button>
              <button type="button" class="lab-tool-btn" id="fac-rotate-btn" draggable="false" title="Pivoter direction par défaut">🔄 ${this.DIRS[st.dir].name}</button>
              <button type="button" class="lab-tool-btn ${st.showGhost ? 'active' : ''}" id="fac-ghost-btn" draggable="false" title="Guide fantôme">👻 Guide</button>
            </div>
            <div class="fac-palette" aria-label="Palette de machines à glisser-déposer">
              ${palItems.map(([id, icon, lbl]) => `
                <button type="button" class="fac-pal-item ${!st.eraseMode && !st.moveMode && st.tool === id ? 'active' : ''}" data-pal-tool="${id}" title="Glisse sur la grille ou clique">
                  <span>${icon}</span><small>${lbl}</small>
                </button>`).join('')}
            </div>

            <div class="lab-canvas-wrap">
              <canvas id="fac-canvas" width="600" height="420" class="lab-canvas" style="touch-action:none;"></canvas>
            </div>

            <div class="lab-controls-row">
              <button type="button" class="btn btn-green" id="fac-run-btn">${st.running ? '⏸️ Pause' : '▶️ Lancer'}</button>
              <button type="button" class="btn btn-blue" id="fac-step-btn">⏭️ Pas</button>
              <button type="button" class="btn btn-cream" id="fac-reset-btn">🔄 Réinit</button>
              <button type="button" class="btn btn-orange" id="fac-hint-btn">💡 Pré-construire</button>
              <button type="button" class="btn btn-cream" id="fac-clear-btn">🧹 Vider</button>
              <div class="lab-speed-pills">
                ${[[0.25, '×0.25'], [0.5, '🐢'], [1, '×1'], [2, '⚡×2']].map(([sp, lbl]) => `<button type="button" class="lab-speed-btn ${st.speed === sp ? 'active' : ''}" data-spd="${sp}">${lbl}</button>`).join('')}
              </div>
            </div>

            <div id="fac-stats" class="lab-stats-bar"><span>🎯 <strong>${st.mission.goalCount}</strong> pièces</span><span>📦 ${st.delivered}/${st.mission.goalCount}</span><span>⏱️ ${st.tick}/${st.mission.maxTicks} cycles</span><span>❌ ${st.errors}</span></div>
            <div id="fac-status" class="lab-status-bar">${st.statusMsg}</div>
            <div id="fac-mismatch-wrap">${st.lastErrorDetail ? `<div class="fac-mismatch-box">⚠️ ${st.lastErrorDetail}</div>` : ''}</div>
          </div>

          <div class="lab-side-col">
            <div id="fac-config-wrap">${this.renderConfigPanelHtml()}</div>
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

  canvasCellAt(clientX, clientY) {
    if (!this.canvas) return null;
    const rect = this.canvas.getBoundingClientRect();
    if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
    const gx = Math.floor(((clientX - rect.left) / rect.width) * this.COLS);
    const gy = Math.floor(((clientY - rect.top) / rect.height) * this.ROWS);
    if (gx < 0 || gx >= this.COLS || gy < 0 || gy >= this.ROWS) return null;
    return { x: gx, y: gy };
  },

  startPaletteDrag(toolId, startEvent) {
    const st = this.state;
    const meta = this.MACHINE_META[toolId];
    if (!meta) return;
    let moved = false;
    const ghost = document.createElement('div');
    ghost.className = 'fac-drag-ghost';
    ghost.textContent = `${meta.icon} ${meta.name}`;
    ghost.style.left = `${startEvent.clientX}px`;
    ghost.style.top = `${startEvent.clientY}px`;
    document.body.appendChild(ghost);

    const onMove = (e) => {
      if (Math.hypot(e.clientX - startEvent.clientX, e.clientY - startEvent.clientY) > 6) moved = true;
      ghost.style.left = `${e.clientX}px`;
      ghost.style.top = `${e.clientY}px`;
      st.hoverCell = this.canvasCellAt(e.clientX, e.clientY);
    };
    const cleanup = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', cleanup);
      ghost.remove();
      st.hoverCell = null;
      this.dragCleanup = null;
    };
    const onUp = (e) => {
      const target = this.canvasCellAt(e.clientX, e.clientY);
      cleanup();
      st.eraseMode = false;
      st.moveMode = false;
      if (moved && target) {
        if (this.placeToolAt(target.x, target.y, toolId)) {
          window.Adilou.Audio?.playPop();
          st.statusMsg = `${meta.icon} ${meta.name} posé ! Configure ses options à droite ⚙️.`;
          this.syncPaletteButtons();
          this.renderConfigPanelOnly();
          this.syncUI();
        }
      } else {
        st.tool = toolId;
        this.syncPaletteButtons();
        st.statusMsg = `Outil sélectionné : ${meta.icon} ${meta.name}. Glisse-le ou clique une case vide !`;
        this.syncUI();
      }
    };
    this.dragCleanup = cleanup;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', cleanup);
  },

  syncPaletteButtons() {
    const c = this.container, st = this.state;
    if (!c) return;
    c.querySelectorAll('[data-pal-tool]').forEach(b => {
      b.classList.toggle('active', !st.eraseMode && !st.moveMode && b.dataset.palTool === st.tool);
    });
    const mv = c.querySelector('#fac-move-btn');
    if (mv) {
      mv.classList.toggle('active', st.moveMode);
      mv.textContent = st.moveMode ? '✋ Déplacer ON' : '✋ Déplacer';
    }
    const er = c.querySelector('#fac-erase-btn');
    if (er) {
      er.classList.toggle('active', st.eraseMode);
      er.textContent = st.eraseMode ? '🗑️ Gomme ON' : '🗑️ Gomme';
    }
    if (this.canvas) {
      this.canvas.style.cursor = st.eraseMode ? 'not-allowed' : st.moveMode ? 'grab' : 'crosshair';
    }
  },

  renderConfigPanelOnly() {
    const wrap = this.container?.querySelector('#fac-config-wrap');
    if (!wrap) return;
    wrap.innerHTML = this.renderConfigPanelHtml();
    this.bindConfigPanelEvents();
  },

  bindConfigPanelEvents() {
    const c = this.container, st = this.state;
    const selCell = st.selectedKey ? st.grid[st.selectedKey] : null;
    if (!selCell) return;
    c.querySelector('#cfg-delete-btn')?.addEventListener('click', () => {
      delete st.grid[st.selectedKey]; st.selectedKey = null;
      this.renderConfigPanelOnly(); this.syncUI();
    });
    c.querySelectorAll('[data-cfg-dir]').forEach(b => b.addEventListener('click', () => {
      selCell.dir = Number(b.dataset.cfgDir); window.Adilou.Audio?.playPop();
      this.renderConfigPanelOnly();
    }));
    c.querySelector('#cfg-belt-speed')?.addEventListener('change', (e) => { selCell.beltSpeed = e.target.value; });
    c.querySelectorAll('[data-cfg-col]').forEach(b => b.addEventListener('click', () => {
      selCell.paintColor = b.dataset.cfgCol; this.renderConfigPanelOnly();
    }));
    c.querySelector('#cfg-paint-filter')?.addEventListener('change', (e) => { selCell.paintFilter = e.target.value; });
    c.querySelector('#cfg-shape-mode')?.addEventListener('change', (e) => { selCell.shapeMode = e.target.value; });
    c.querySelector('#cfg-split-mode')?.addEventListener('change', (e) => { selCell.splitMode = e.target.value; });
    c.querySelector('#cfg-repair-mode')?.addEventListener('change', (e) => { selCell.repairMode = e.target.value; });

    if (selCell.type === 'sorter') {
      selCell.rules = selCell.rules || [];
      c.querySelectorAll('[data-cmode]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.cmode === 'js' && (selCell.codeMode || 'blocks') === 'blocks') {
          selCell.jsCode = this.generateJsFromRules(selCell.rules, selCell.elseAction || 'tout_droit');
        }
        selCell.codeMode = b.dataset.cmode; this.renderConfigPanelOnly();
      }));
      c.querySelector('#fac-add-rule')?.addEventListener('click', () => {
        selCell.rules.push({ prop: 'couleur', op: '==', val: 'red', action: 'droite' });
        this.renderConfigPanelOnly();
      });
      c.querySelector('#fac-else-select')?.addEventListener('change', (e) => { selCell.elseAction = e.target.value; this.syncUI(); });
      c.querySelectorAll('[data-del-rule]').forEach(b => b.addEventListener('click', () => {
        selCell.rules.splice(Number(b.dataset.delRule), 1); this.renderConfigPanelOnly();
      }));
      c.querySelectorAll('[data-add-and]').forEach(b => b.addEventListener('click', () => {
        const r = selCell.rules[Number(b.dataset.addAnd)]; r.prop2 = 'couleur'; r.val2 = 'red'; this.renderConfigPanelOnly();
      }));
      c.querySelectorAll('.fac-rule-row').forEach(row => {
        const idx = Number(row.dataset.ruleIdx);
        row.querySelectorAll('[data-rf]').forEach(sel => sel.addEventListener('change', (e) => {
          const f = sel.dataset.rf; selCell.rules[idx][f] = e.target.value;
          if (f === 'prop' || f === 'prop2') {
            const vf = f === 'prop' ? 'val' : 'val2';
            selCell.rules[idx][vf] = e.target.value === 'couleur' ? 'red' : e.target.value === 'forme' ? 'circle' : e.target.value === 'qualite' ? 'defect' : e.target.value === 'compteur_pair' ? 'oui' : '0';
            this.renderConfigPanelOnly();
          } else this.syncUI();
        }));
      });
      c.querySelector('#fac-js-editor')?.addEventListener('input', (e) => { selCell.jsCode = e.target.value; });
    }
  },

  bindEvents() {
    const c = this.container, st = this.state;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.desc, hints: st.mission.hints || [] });

    c.querySelector('#lab-next-mission-btn')?.addEventListener('click', () => {
      this.state = this.createState(Math.min(30, st.missionNum + 1), st.tier, null);
      this.render();
    });
    c.querySelector('#fac-mission-select')?.addEventListener('change', (e) => { this.state = this.createState(Number(e.target.value), st.tier, null); this.render(); });
    c.querySelector('#fac-rand-btn')?.addEventListener('click', () => { this.state = this.createState(1, st.tier, Date.now() & 0xffffff); this.render(); });

    c.querySelectorAll('[data-pal-tool]').forEach(b => {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.startPaletteDrag(b.dataset.palTool, e);
      });
    });

    c.querySelector('#fac-move-btn')?.addEventListener('dragstart', (e) => e.preventDefault());
    c.querySelector('#fac-erase-btn')?.addEventListener('dragstart', (e) => e.preventDefault());

    c.querySelector('#fac-move-btn')?.addEventListener('click', () => {
      st.moveMode = !st.moveMode;
      if (st.moveMode) st.eraseMode = false;
      window.Adilou.Audio?.playPop();
      this.syncPaletteButtons();
      st.statusMsg = st.moveMode
        ? '✋ Mode Déplacer ACTIF : glisse n’importe quel bloc (tapis compris) vers une case libre.'
        : 'Mode Déplacer désactivé.';
      this.syncUI();
    });

    c.querySelector('#fac-erase-btn')?.addEventListener('click', () => {
      st.eraseMode = !st.eraseMode;
      if (st.eraseMode) st.moveMode = false;
      window.Adilou.Audio?.playPop();
      this.syncPaletteButtons();
      st.statusMsg = st.eraseMode
        ? '🗑️ Mode Gomme ACTIF : clique sur chaque bloc à supprimer (re-clique Gomme ou un bloc pour arrêter).'
        : 'Mode Gomme désactivé.';
      this.syncUI();
    });

    c.querySelector('#fac-rotate-btn')?.addEventListener('click', () => {
      st.dir = (st.dir + 1) % 4;
      const btn = c.querySelector('#fac-rotate-btn');
      if (btn) btn.textContent = `🔄 ${this.DIRS[st.dir].name}`;
    });
    c.querySelector('#fac-ghost-btn')?.addEventListener('click', () => {
      st.showGhost = !st.showGhost;
      c.querySelector('#fac-ghost-btn')?.classList.toggle('active', st.showGhost);
    });
    c.querySelectorAll('[data-spd]').forEach(b => b.addEventListener('click', () => {
      st.speed = Number(b.dataset.spd);
      c.querySelectorAll('[data-spd]').forEach(x => x.classList.toggle('active', Number(x.dataset.spd) === st.speed));
    }));

    this.canvas?.addEventListener('pointerdown', (e) => {
      const startCell = this.canvasCellAt(e.clientX, e.clientY);
      if (!startCell || this.isFixed(startCell.x, startCell.y)) return;
      e.preventDefault();
      const startKey = `${startCell.x},${startCell.y}`;
      const existing = st.grid[startKey];
      let lastCell = startCell;
      let dragged = false;

      // Persistent Eraser Mode: delete clicked block and stay in eraseMode!
      if (st.eraseMode) {
        if (existing) {
          this.placeToolAt(startCell.x, startCell.y, 'erase');
          window.Adilou.Audio?.playPop();
          st.statusMsg = '🗑️ Bloc effacé ! Clique un autre bloc pour continuer, ou clique Gomme / un outil pour arrêter.';
          this.renderConfigPanelOnly();
          this.syncUI();
        }
        return;
      }

      const onMove = (me) => {
        const cur = this.canvasCellAt(me.clientX, me.clientY);
        if (!cur || (cur.x === lastCell.x && cur.y === lastCell.y)) return;
        dragged = true;
        if (st.moveMode) {
          if (existing) st.hoverCell = cur;
        } else if (existing && st.tool !== 'belt') {
          st.hoverCell = cur;
        } else if (st.tool === 'belt') {
          const dx = cur.x - lastCell.x, dy = cur.y - lastCell.y;
          const dir = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 0 : 2) : (dy > 0 ? 1 : 3);
          if (!this.isFixed(lastCell.x, lastCell.y) && (!st.grid[`${lastCell.x},${lastCell.y}`] || st.grid[`${lastCell.x},${lastCell.y}`].type === 'belt')) {
            st.grid[`${lastCell.x},${lastCell.y}`] = this.makeCell('belt', dir);
          }
          if (!this.isFixed(cur.x, cur.y) && !st.grid[`${cur.x},${cur.y}`]) {
            st.grid[`${cur.x},${cur.y}`] = this.makeCell('belt', dir);
          }
          lastCell = cur;
        }
      };
      const cleanup = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', cleanup);
        st.hoverCell = null;
        this.dragCleanup = null;
      };
      const onUp = (ue) => {
        const endCell = this.canvasCellAt(ue.clientX, ue.clientY);
        cleanup();
        if (st.moveMode) {
          if (dragged && existing && endCell && !this.isFixed(endCell.x, endCell.y)) {
            const endKey = `${endCell.x},${endCell.y}`;
            if (endKey !== startKey && !st.grid[endKey]) {
              st.grid[endKey] = existing;
              delete st.grid[startKey];
              st.selectedKey = endKey;
              window.Adilou.Audio?.playPop();
              st.statusMsg = '✋ Bloc déplacé avec toute sa configuration !';
            }
            this.renderConfigPanelOnly();
            this.syncUI();
          } else if (!dragged && existing) {
            st.selectedKey = startKey;
            this.renderConfigPanelOnly();
            this.syncUI();
          }
          return;
        }
        if (dragged && existing && st.tool !== 'belt' && endCell && !this.isFixed(endCell.x, endCell.y)) {
          const endKey = `${endCell.x},${endCell.y}`;
          if (endKey !== startKey && !st.grid[endKey]) {
            st.grid[endKey] = existing;
            delete st.grid[startKey];
            st.selectedKey = endKey;
            window.Adilou.Audio?.playPop();
          }
          this.renderConfigPanelOnly();
          this.syncUI();
          return;
        }
        if (!dragged) {
          if (existing) {
            st.selectedKey = startKey;
            window.Adilou.Audio?.playPop();
          } else {
            this.placeToolAt(startCell.x, startCell.y, st.tool);
            window.Adilou.Audio?.playPop();
          }
          this.renderConfigPanelOnly();
          this.syncUI();
        }
      };
      this.dragCleanup = cleanup;
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', cleanup);
    });

    c.querySelector('#fac-run-btn')?.addEventListener('click', () => this.toggleRun());
    c.querySelector('#fac-step-btn')?.addEventListener('click', () => { st.running = false; this.tickAccum = 0; this.stepTick(); });
    c.querySelector('#fac-reset-btn')?.addEventListener('click', () => this.resetSim());
    c.querySelector('#fac-hint-btn')?.addEventListener('click', () => this.applyHint());
    c.querySelector('#fac-clear-btn')?.addEventListener('click', () => {
      this.resetSim(); st.grid = {}; st.selectedKey = null;
      this.renderConfigPanelOnly(); this.syncUI();
    });

    this.bindConfigPanelEvents();
    this.syncPaletteButtons();
  }
};
