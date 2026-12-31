window.Adilou = window.Adilou || {};

window.Adilou.Kingdom = {
  HALF: 38,
  DAY_CYCLE_SECONDS: 120, // 2-minute continuous Aube -> Jour -> Soir -> Nuit cycle
  HARVEST_COOLDOWN_MS: 180000, // 3 min between harvests per building
  HARVEST_AMOUNT: 3,

  // 24 living articulated voxel NPCs & animals unlocked as the village grows
  NPC_ROSTER: [
    // Starters (village alive right away!)
    { id: 'adilou', name: 'Adilou', role: 'Mascotte', emoji: '🦊', kind: 'fox', reqPlot: 'chateau', reqLv: 1, speed: 2.8, lines: [
      'Quel joli village Minecraft tu bâtis !',
      'Clique sur une parcelle vide pour construire.',
      'Essaie les 4 saisons et les styles dans « Styles » !'
    ]},
    { id: 'lucas', name: 'Maire Lucas', role: 'Maire', emoji: '🧑‍💼', kind: 'human', reqPlot: 'chateau', reqLv: 1, speed: 1.7,
      skin: '#f2c19e', hair: '#5c3a21', tunic: '#2563eb', pants: '#1e293b', hat: '#eab308',
      lines: [
        'Bienvenue dans ton village ! Chaque maison accueille un nouvel ami.',
        'Récolte les bulles dorées ☀️ +3 au-dessus des ateliers !',
        'Tes étoiles ⭐ ouvrent les agrandissements du bourg.'
      ]},
    { id: 'zoe', name: 'Zoé', role: 'Fleuriste', emoji: '🧑‍🌾', kind: 'human', reqPlot: 'place', reqLv: 1, speed: 1.75,
      skin: '#f3c19d', hair: '#d97706', tunic: '#ec4899', pants: '#475569',
      lines: ['La cloche de la place rythme toute la journée !', 'J’adore fleurir les bords du puits.']},
    { id: 'filou', name: 'Filou', role: 'Chiot', emoji: '🐶', kind: 'dog', reqPlot: 'place', reqLv: 2, speed: 3.1, color: '#c27b38',
      lines: ['Ouaf ! Tu veux traverser le pont avec moi ?', 'Wouf ! Quel beau village !']},
    { id: 'maya', name: 'Maya', role: 'Exploratrice', emoji: '🧭', kind: 'human', reqPlot: 'maison_nord', reqLv: 1, speed: 1.8,
      skin: '#d99e75', hair: '#292524', tunic: '#15803d', pants: '#5c3a21', hat: '#a16207',
      lines: ['Ma chaumière à colombages est tellement cosy !', 'As-tu vu le ruisseau qui coule sous les ponts ?']},
    { id: 'moustache', name: 'Moustache', role: 'Chaton', emoji: '🐱', kind: 'cat', reqPlot: 'maison_nord', reqLv: 2, speed: 2.3, color: '#e2e8f0',
      lines: ['Miaou ! Les toits en escalier sont parfaits pour la sieste.', 'Ronron... il fait bon près des fenêtres allumées !']},
    { id: 'leo', name: 'Léo', role: 'Boulanger', emoji: '🥖', kind: 'human', reqPlot: 'maison_sud', reqLv: 1, speed: 1.65,
      skin: '#f6c8a8', hair: '#7c2d12', tunic: '#f8fafc', pants: '#334155', hat: '#ffffff',
      lines: ['Mon four en briques ne s’éteint jamais !', 'Le moulin nous fournit une farine dorée.']},
    { id: 'clara', name: 'Clara', role: 'Bibliothécaire', emoji: '📚', kind: 'human', reqPlot: 'bibliotheque', reqLv: 1, speed: 1.55,
      skin: '#e8b691', hair: '#451a03', tunic: '#dc2626', pants: '#1e293b',
      lines: ['Chaque exercice de Français ajoute un livre ici !', 'Passe sur le pont en pierre pour venir lire.']},
    { id: 'hibou', name: 'Hibou Sage', role: 'Gardien', emoji: '🦉', kind: 'bird', reqPlot: 'bibliotheque', reqLv: 3, speed: 3.0, color: '#78350f',
      lines: ['Hou hou ! Le village s’illumine merveilleusement la nuit !', 'La sagesse se bâtit brique par brique.']},
    { id: 'theo', name: 'Théo', role: 'Astronome', emoji: '🔭', kind: 'human', reqPlot: 'observatoire', reqLv: 1, speed: 1.6,
      skin: '#f5c7a9', hair: '#1e293b', tunic: '#4338ca', pants: '#0f172a', hat: '#312e81',
      lines: ['De la tour, je compte les étoiles et les planètes !', 'Les Maths expliquent l’équilibre des ponts.']},
    { id: 'noe', name: 'Noé', role: 'Meunier', emoji: '🌾', kind: 'human', reqPlot: 'moulin', reqLv: 1, speed: 1.6,
      skin: '#efc09b', hair: '#b45309', tunic: '#d97706', pants: '#365314',
      lines: ['La brise fait tourner nos grandes ailes de bois !', 'La farine part tout droit à la boulangerie.']},
    { id: 'mouton1', name: 'Nuage', role: 'Mouton', emoji: '🐑', kind: 'sheep', reqPlot: 'moulin', reqLv: 1, speed: 1.15, color: '#f1f5f9',
      lines: ['Bêêê ! L’herbe de la vallée est délicieuse !']},
    { id: 'mouton2', name: 'Coton', role: 'Mouton', emoji: '🐑', kind: 'sheep', reqPlot: 'moulin', reqLv: 2, speed: 1.05, color: '#e2e8f0',
      lines: ['Bêêê ! On adore quand la neige tombe en hiver !']},
    { id: 'jade', name: 'Jade', role: 'Botaniste', emoji: '🌿', kind: 'human', reqPlot: 'serre', reqLv: 1, speed: 1.65,
      skin: '#c68a63', hair: '#1c1917', tunic: '#059669', pants: '#14532d',
      lines: ['Dans la serre vitrée, nos plantes poussent en toute saison !', 'Découverte est la plus belle des aventures.']},
    { id: 'sam', name: 'Cap. Sam', role: 'Marin', emoji: '⛵', kind: 'human', reqPlot: 'port', reqLv: 1, speed: 1.7,
      skin: '#eab58e', hair: '#334155', tunic: '#0284c7', pants: '#0f172a', hat: '#f8fafc',
      lines: ['Ohé ! La baie est calme et notre voilier est paré !', 'En hiver, l’eau gèle autour du ponton !']},
    { id: 'mouette', name: 'Éclair', role: 'Mouette', emoji: '🕊️', kind: 'bird', reqPlot: 'port', reqLv: 2, speed: 3.6, color: '#f8fafc',
      lines: ['Cuiii ! Quelle splendide vallée vue du ciel !']},
    { id: 'arthur', name: 'Arthur', role: 'Garde Royal', emoji: '🛡️', kind: 'human', reqPlot: 'chateau', reqLv: 3, speed: 1.75,
      skin: '#f2c19e', hair: '#78350f', tunic: '#64748b', pants: '#334155', hat: '#cbd5e1',
      lines: ['Je veille sur l’Hôtel de Ville et ses habitants !']},
    { id: 'ines', name: 'Inès', role: 'Vigie', emoji: '🎈', kind: 'human', reqPlot: 'tour_guet', reqLv: 1, speed: 1.6,
      skin: '#d2966e', hair: '#1e1b4b', tunic: '#7e22ce', pants: '#1e293b',
      lines: ['Depuis la colline, je vois toute la rivière et la baie !']},
    { id: 'dragon', name: 'Ignis', role: 'Petit Dragon', emoji: '🐉', kind: 'dragon', reqPlot: 'tour_guet', reqLv: 4, speed: 3.4, color: '#dc2626',
      lines: ['Rôôar ! Ton Royaume est une vraie légende !']},
    { id: 'hector', name: 'Hector', role: 'Forgeron', emoji: '⚒️', kind: 'human', reqPlot: 'forge', reqLv: 1, speed: 1.5,
      skin: '#e0ab86', hair: '#292524', tunic: '#44403c', pants: '#1c1917',
      lines: ['Clang ! Je forge des outils solides pour tout le bourg !', 'La lueur du foyer réchauffe toute la rue en hiver.']},
    { id: 'bastien', name: 'Bastien', role: 'Fermier', emoji: '🌻', kind: 'human', reqPlot: 'ferme', reqLv: 1, speed: 1.65,
      skin: '#f0bc96', hair: '#92400e', tunic: '#65a30d', pants: '#713f12', hat: '#eab308',
      lines: ['Mes rangées de blé sont bien irriguées !', 'Cocotte pond des œufs tout frais !']},
    { id: 'cocotte', name: 'Cocotte', role: 'Poule', emoji: '🐔', kind: 'chicken', reqPlot: 'ferme', reqLv: 1, speed: 1.4, color: '#fef9c3',
      lines: ['Cot cot cot ! Tu as du blé pour moi ?']},
    { id: 'lina', name: 'Lina', role: 'Aubergiste', emoji: '🏠', kind: 'human', reqPlot: 'auberge', reqLv: 1, speed: 1.6,
      skin: '#f5c7a9', hair: '#7c2d12', tunic: '#b91c1c', pants: '#334155',
      lines: ['Bienvenue à l’Auberge du Pont !', 'Les voyageurs s’arrêtent tous admirer la vallée.']},
    { id: 'sacha', name: 'Sacha', role: 'Jardinier', emoji: '🍎', kind: 'human', reqPlot: 'maison_est', reqLv: 1, speed: 1.6,
      skin: '#dfb08c', hair: '#3f2e21', tunic: '#0d9488', pants: '#3f3f46',
      lines: ['Le verger fleurit au printemps et se couvre d’or en automne !']}
  ],

  // Procedural grid expansion constants (exact 76x76 edge-to-edge match with initial valley!)
  PARCEL_STEP: 76,
  PARCEL_MAX_R: 2, // 5x5 max grid (capped safely for tablet/iPhone memory!)

  isMobileDevice() {
    return /Mobi|iPad|iPhone|iPod|Android/i.test(navigator.userAgent || '') || (window.innerWidth || 1024) <= 900;
  },

  getMaxParcels() {
    return this.isMobileDevice() ? 8 : 16;
  },

  parcelKey(gx, gz) { return `${gx},${gz}`; },

  parcelHash(gx, gz) {
    let h = ((gx * 374761393) ^ (gz * 668265263)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return (h ^ (h >>> 16)) >>> 0;
  },

  makeParcelRng(gx, gz) {
    let s = this.parcelHash(gx, gz) || 1;
    return () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },

  pickParcelTheme(gx, gz, rng) {
    const dist = Math.abs(gx) + Math.abs(gz);
    if (dist === 1) {
      if (gz < 0) return 'citadel';
      if (gx > 0) return 'port';
      if (gz > 0) return 'farm';
      return 'grove';
    }
    const pool = ['village', 'farm', 'grove', 'port', 'citadel'];
    return pool[Math.floor(rng() * pool.length)];
  },

  getNextParcelCost(count) {
    return 60 + count * 20;
  },

  PARCEL_PLOT_META: {
    house:   { name: 'Maison du Quartier', emoji: '🏠', category: 'Habitation', desc: 'Une maison cosy à agrandir jusqu’au Nv.4.' },
    farm:    { name: 'Ferme & Blé',        emoji: '🌾', category: 'Agriculture', desc: 'Une ferme fertile et sa grange.' },
    windmill:{ name: 'Moulin à Vent',      emoji: '🌬️', category: 'Énergie', desc: 'Un grand moulin qui veille sur le quartier.' },
    inn:     { name: 'Auberge',            emoji: '🏨', category: 'Rencontres', desc: 'Un lieu chaleureux pour les voyageurs.' },
    forge:   { name: 'Forge',              emoji: '⚒️', category: 'Artisanat', desc: 'L’atelier du forgeron et sa cheminée.' },
    library: { name: 'Bibliothèque',       emoji: '📚', category: 'Savoir', desc: 'Une grande tour de livres et de science.' }
  },

  generateParcelLayout(gx, gz) {
    const rng = this.makeParcelRng(gx, gz);
    const S = this.PARCEL_STEP;
    const cx0 = gx * S, cz0 = gz * S;
    const dist = Math.abs(gx) + Math.abs(gz);
    const theme = this.pickParcelTheme(gx, gz, rng);

    // Slight organic hub offset (keeps roads straight at parcel edges, curves inside!)
    const hubOx = Math.round((rng() - 0.5) * 10);
    const hubOz = Math.round((rng() - 0.5) * 10);
    const hasCulDeSac = rng() > 0.35;
    const culDir = Math.floor(rng() * 4); // 0:N 1:E 2:S 3:W

    // Jigsaw candidate sockets snapped along roads with door facing the road!
    const candidates = [
      { id: 'n1', ox: -14 + Math.round((rng() - 0.5) * 4), oz: -17, facing: 'z+', w: 9, d: 8 },
      { id: 'n2', ox:  14 + Math.round((rng() - 0.5) * 4), oz: -16, facing: 'z+', w: 10, d: 8 },
      { id: 's1', ox: -15 + Math.round((rng() - 0.5) * 4), oz:  16, facing: 'z-', w: 10, d: 8 },
      { id: 's2', ox:  15 + Math.round((rng() - 0.5) * 4), oz:  16, facing: 'z-', w: 9, d: 8 },
      { id: 'e1', ox:  19, oz: -11 + Math.round((rng() - 0.5) * 4), facing: 'x-', w: 9, d: 9 },
      { id: 'w1', ox: -19, oz:  11 + Math.round((rng() - 0.5) * 4), facing: 'x+', w: 9, d: 9 }
    ];

    // Pick 3 to 5 non-overlapping sockets (no more identical 4-corner grid!)
    const wantCount = dist === 1 ? 4 : (3 + Math.floor(rng() * 3));
    const shuffled = candidates.slice().sort(() => rng() - 0.5);
    const chosen = [];
    for (const c of shuffled) {
      if (chosen.length >= wantCount) break;
      const overlaps = chosen.some(o =>
        Math.abs(c.ox - o.ox) < (c.w + o.w) * 0.55 + 2.5 &&
        Math.abs(c.oz - o.oz) < (c.d + o.d) * 0.55 + 2.5
      );
      if (!overlaps) chosen.push(c);
    }

    // Minecraft-style zoning: farms/windmills prefer outer parcels, inns/libraries inner
    const innerPool = ['house', 'house', 'inn', 'forge', 'library'];
    const outerPool = ['farm', 'farm', 'windmill', 'house', 'house'];
    const themeBoost = {
      farm: ['farm', 'windmill', 'house', 'farm', 'house'],
      port: ['inn', 'house', 'forge', 'house', 'inn'],
      citadel: ['library', 'inn', 'house', 'house', 'forge'],
      grove: ['house', 'library', 'house', 'inn', 'house'],
      village: dist >= 2 ? outerPool : innerPool
    };
    const pool = themeBoost[theme] || innerPool;

    const plots = chosen.map((sl, idx) => {
      const kind = pool[(idx + Math.floor(rng() * pool.length)) % pool.length];
      const meta = this.PARCEL_PLOT_META[kind] || this.PARCEL_PLOT_META.house;
      return {
        id: `p_${gx}_${gz}_${sl.id}`,
        isParcelPlot: true,
        kind,
        facing: sl.facing,
        name: meta.name,
        emoji: meta.emoji,
        category: meta.category,
        desc: meta.desc,
        cx: cx0 + sl.ox,
        cz: cz0 + sl.oz,
        ox: sl.ox,
        oz: sl.oz,
        baseY: 3.0,
        w: sl.w,
        d: sl.d,
        radius: 5,
        levels: [
          { name: `${meta.name} (Base)`,    cost: 25, minStars: 0, unlocksNpc: 'Nouvelle construction' },
          { name: `${meta.name} Améliorée`, cost: 40, minStars: 0, unlocksNpc: 'Toiture & détails' },
          { name: `Grande ${meta.name}`,    cost: 65, minStars: 0, unlocksNpc: 'Étage supplémentaire' },
          { name: `${meta.name} Royale`,    cost: 95, minStars: 0, unlocksNpc: 'Prestige maximum' }
        ]
      };
    });

    return { gx, gz, cx0, cz0, hubOx, hubOz, hasCulDeSac, culDir, theme, plots };
  },

  getParcelPlotDefs(parcels) {
    const out = [];
    for (const p of (parcels || [])) {
      const layout = this.generateParcelLayout(p.gx, p.gz);
      for (const pl of layout.plots) out.push(pl);
    }
    return out;
  },

  getAllPlotDefs() {
    const base = window.Adilou.Config.KINGDOM_BUILDINGS || [];
    const extra = this.state ? this.getParcelPlotDefs(this.state.parcels || []) : [];
    return base.concat(extra);
  },

  findPlotDef(plotId) {
    return window.Adilou.Config.getKingdomBuilding(plotId) ||
      (this.state ? this.getParcelPlotDefs(this.state.parcels || []).find(d => d.id === plotId) : null) ||
      null;
  },

  getFrontierCoords(parcels) {
    const occ = new Set(['0,0']);
    for (const p of parcels) occ.add(this.parcelKey(p.gx, p.gz));
    const frontier = new Map();
    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const checkFrom = (ox, oz) => {
      for (const [dx, dz] of dirs) {
        const nx = ox + dx, nz = oz + dz;
        if (Math.abs(nx) > this.PARCEL_MAX_R || Math.abs(nz) > this.PARCEL_MAX_R) continue;
        const k = this.parcelKey(nx, nz);
        if (!occ.has(k) && !frontier.has(k)) frontier.set(k, { gx: nx, gz: nz, key: k });
      }
    };
    checkFrom(0, 0);
    for (const p of parcels) checkFrom(p.gx, p.gz);
    return Array.from(frontier.values());
  },

  // Friendly progressive villager quests rewarding bonus coins
  QUESTS: [
    { id: 'q_place', emoji: '⛲', text: 'Zoé aimerait un puits sur la Place Centrale', check: (b) => (b.place || 0) >= 1, reward: 12, plotId: 'place' },
    { id: 'q_bakery', emoji: '🥖', text: 'Léo veut ouvrir la Boulangerie du village', check: (b) => (b.maison_sud || 0) >= 1, reward: 12, plotId: 'maison_sud' },
    { id: 'q_farm', emoji: '🌾', text: 'Bastien cherche une Ferme pour le blé', check: (b) => (b.ferme || 0) >= 1, reward: 15, plotId: 'ferme' },
    { id: 'q_forge', emoji: '⚒️', text: 'Hector veut allumer la Forge du Village', check: (b) => (b.forge || 0) >= 1, reward: 15, plotId: 'forge' },
    { id: 'q_mill', emoji: '🌬️', text: 'Construis le Moulin à Vent (Nv. 2) !', check: (b) => (b.moulin || 0) >= 2, reward: 20, plotId: 'moulin' },
    { id: 'q_townhall', emoji: '🏛️', text: 'Agrandis l’Hôtel de Ville au Nv. 2', check: (b) => (b.chateau || 0) >= 2, reward: 20, plotId: 'chateau' },
    { id: 'q_biblio', emoji: '📚', text: 'Ouvre la Bibliothèque de l’autre côté du pont', check: (b) => (b.bibliotheque || 0) >= 1, reward: 18, plotId: 'bibliotheque' },
    { id: 'q_port', emoji: '⛵', text: 'Bâtis le Port & Phare sur la baie', check: (b) => (b.port || 0) >= 1, reward: 25, plotId: 'port' }
  ],

  // Coherent dirt/stone road network & arched bridges (world x, z, y)
  ROAD_NODES: [
    { id: 0, x: 0, z: 6, y: 3.5 },    // south of place
    { id: 1, x: 0, z: -6, y: 3.5 },   // north of place
    { id: 2, x: 0, z: -11.5, y: 4.5 },// chateau stairs base
    { id: 3, x: -7, z: 0, y: 3.5 },   // west crossroads
    { id: 4, x: -14, z: 0, y: 3.5 },  // between ferme & moulin
    { id: 5, x: -14, z: -8, y: 3.5 }, // south of maison_nord
    { id: 6, x: -7, z: 12, y: 3.5 },  // bakery/forge road
    { id: 7, x: -14, z: 13, y: 3.5 }, // north of forge
    { id: 8, x: 6, z: 0, y: 3.5 },    // west end of central bridge
    { id: 9, x: 11.5, z: 0, y: 3.5 }, // east end of central bridge (to biblio)
    { id: 10, x: 11.5, z: -10, y: 3.5 }, // north east lane
    { id: 11, x: 6, z: -17, y: 5.5 }, // west end of north bridge
    { id: 12, x: 11.5, z: -17, y: 5.5 }, // east end of north bridge (to obs)
    { id: 13, x: 11.5, z: 10, y: 3.5 }, // west of serre
    { id: 14, x: 22, z: -4, y: 3.5 }, // east lane to maison_est
    { id: 15, x: 2, z: 12, y: 3.5 },  // near bakery
    { id: 16, x: 9, z: 16, y: 3.5 }   // south bridge approach to auberge
  ],
  ROAD_EDGES: {
    0: [3, 6, 15],
    1: [2, 3, 8],
    2: [1, 11],
    3: [0, 1, 4, 5],
    4: [3, 5, 7],
    5: [3, 4],
    6: [0, 7],
    7: [4, 6],
    8: [1, 9],
    9: [8, 10, 13],
    10: [9, 12, 14],
    11: [2, 12],
    12: [10, 11],
    13: [9, 16],
    14: [10],
    15: [0, 16],
    16: [13, 15]
  },

  state: null,
  rafId: null,
  cleanupFns: [],

  getUnlockedNpcRoster(buildings) {
    const b = buildings || { chateau: 1 };
    return this.NPC_ROSTER.filter(n => (Number(b[n.reqPlot]) || 0) >= n.reqLv);
  },

  getUnlockedNpcCount(buildings) {
    return this.getUnlockedNpcRoster(buildings).length;
  },

  getTotals(buildings) {
    const b = buildings || { chateau: 1 };
    let totalLevels = 0;
    let builtCount = 0;
    for (const def of window.Adilou.Config.KINGDOM_BUILDINGS) {
      const lv = Math.max(0, Math.min(4, Number(b[def.id]) || 0));
      totalLevels += lv;
      if (lv >= 1) builtCount += 1;
    }
    return {
      totalLevels,
      maxLevels: window.Adilou.Config.KINGDOM_BUILDINGS.length * 4,
      builtCount,
      totalPlots: window.Adilou.Config.KINGDOM_BUILDINGS.length
    };
  },

  // --------------------------------------------------------------------------
  // COHERENT MINECRAFT STYLE & SEASON PALETTES
  // --------------------------------------------------------------------------
  getBiomeColors(styleId, seasonId) {
    const styles = {
      plaines: {
        grass: '#5fa33e', grassAlt: '#529334',
        wall: '#e6d8be', wallAlt: '#d8c8a8',
        log: '#6b4c2d', planks: '#a87d4a',
        roof: '#a64d32', roofAlt: '#8f3f27',
        stone: '#7c8287', cobble: '#6f7478',
        path: '#c4ab7e', sand: '#e6d39c',
        leaves: '#44822e', leavesAlt: '#56983b',
        clothA: '#c9473a', clothB: '#e8c151',
        water: '#2f82c4', treeType: 'oak'
      },
      taiga: {
        grass: '#4c7a49', grassAlt: '#416c3f',
        wall: '#c7b89c', wallAlt: '#b5a486',
        log: '#3e2918', planks: '#6d4c2f',
        roof: '#4b5563', roofAlt: '#3b424e',
        stone: '#626b62', cobble: '#576157',
        path: '#998261', sand: '#cbb88d',
        leaves: '#2c5439', leavesAlt: '#356344',
        clothA: '#991b1b', clothB: '#d97706',
        water: '#2c6c9c', treeType: 'spruce'
      },
      neige: {
        grass: '#e7eef4', grassAlt: '#d8e3ec',
        wall: '#cfc3ae', wallAlt: '#bfb29c',
        log: '#3c291b', planks: '#6b4d35',
        roof: '#e4ecf2', roofAlt: '#cdd8e2',
        stone: '#6c7582', cobble: '#5c6673',
        path: '#9c9284', sand: '#ced6de',
        leaves: '#36584f', leavesAlt: '#dde7ef',
        clothA: '#b91c1c', clothB: '#1d4ed8',
        water: '#9ed2f2', treeType: 'snow_spruce', snowCap: true
      },
      desert: {
        grass: '#dfca92', grassAlt: '#d4bd82',
        wall: '#e6d0a1', wallAlt: '#d6bc88',
        log: '#8f6c43', planks: '#c5a066',
        roof: '#c9a66b', roofAlt: '#b59056',
        stone: '#bfa273', cobble: '#ae8e5c',
        path: '#ceb382', sand: '#ebd8a7',
        leaves: '#5c8c38', leavesAlt: '#6ea345',
        clothA: '#ea580c', clothB: '#0284c7',
        water: '#2899b5', treeType: 'palm', flatRoof: true
      },
      cerisiers: {
        grass: '#68ab54', grassAlt: '#5b9c47',
        wall: '#f2ece6', wallAlt: '#e4dbd2',
        log: '#4c3230', planks: '#c98e96',
        roof: '#3a3b4c', roofAlt: '#2e2f3d',
        stone: '#80828a', cobble: '#6e717a',
        path: '#ccb9a8', sand: '#e6d6bc',
        leaves: '#f2a2bc', leavesAlt: '#f7c1d3',
        clothA: '#e11d48', clothB: '#fdf2f8',
        water: '#3a8cc9', treeType: 'sakura', curvedRoof: true
      }
    };
    const p = Object.assign({}, styles[styleId] || styles.plaines);

    // Season overrides (coherent visual feel!)
    if (seasonId === 'ete') {
      if (styleId !== 'neige' && styleId !== 'desert') {
        p.grass = '#6eb03c'; p.grassAlt = '#609f32';
        p.water = '#2795d1';
      }
    } else if (seasonId === 'automne') {
      if (styleId !== 'desert') {
        p.grass = '#a48f44'; p.grassAlt = '#927f3a';
        p.leaves = styleId === 'cerisiers' ? '#e07a3b' : '#c96228';
        p.leavesAlt = '#d99b26';
        p.path = '#b59268';
      }
    } else if (seasonId === 'hiver') {
      p.grass = '#eaf1f6'; p.grassAlt = '#dbe5ee';
      p.leaves = styleId === 'cerisiers' ? '#e8cbd6' : '#58706e';
      p.leavesAlt = '#eef4f8';
      p.roof = '#e7eff5'; p.roofAlt = '#d0dce6';
      p.water = '#a8d5f0';
      p.snowCap = true;
      p.frozenWater = true;
    }
    return p;
  },

  makePixelTex(baseHex, altHex, mode = 'noise', seed = 1) {
    const c = document.createElement('canvas');
    c.width = 16; c.height = 16;
    const ctx = c.getContext('2d');
    let s = seed * 997 + 13;
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 16, 16);

    const mixCol = (hex, f) => {
      const n = parseInt(hex.replace('#', ''), 16);
      const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * f)));
      const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * f)));
      const b = Math.max(0, Math.min(255, Math.round((n & 255) * f)));
      return `rgb(${r},${g},${b})`;
    };

    if (mode === 'noise') {
      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          const r = rnd();
          if (r < 0.25) { ctx.fillStyle = altHex; ctx.fillRect(x, y, 1, 1); }
          else if (r < 0.42) { ctx.fillStyle = mixCol(baseHex, 1.07); ctx.fillRect(x, y, 1, 1); }
          else if (r < 0.54) { ctx.fillStyle = mixCol(baseHex, 0.93); ctx.fillRect(x, y, 1, 1); }
        }
      }
    } else if (mode === 'planks') {
      for (let y = 0; y < 16; y++) {
        const line = y % 4 === 0;
        for (let x = 0; x < 16; x++) {
          ctx.fillStyle = line ? mixCol(baseHex, 0.72) : (rnd() < 0.35 ? altHex : baseHex);
          ctx.fillRect(x, y, 1, 1);
        }
      }
      ctx.fillStyle = mixCol(baseHex, 0.68);
      ctx.fillRect(7, 0, 1, 4); ctx.fillRect(12, 4, 1, 4); ctx.fillRect(3, 8, 1, 4); ctx.fillRect(10, 12, 1, 4);
    } else if (mode === 'cobble') {
      ctx.fillStyle = mixCol(baseHex, 0.65); ctx.fillRect(0, 0, 16, 16);
      const stones = [[1,1,6,4],[8,1,7,4],[1,6,4,4],[6,6,5,4],[12,6,3,4],[1,11,7,4],[9,11,6,4]];
      for (const [x,y,w,h] of stones) {
        ctx.fillStyle = rnd() < 0.5 ? baseHex : altHex;
        ctx.fillRect(x, y, w, h);
        ctx.fillStyle = mixCol(baseHex, 1.12);
        ctx.fillRect(x, y, w, 1);
      }
    } else if (mode === 'brick' || mode === 'roof') {
      ctx.fillStyle = mixCol(baseHex, 0.70); ctx.fillRect(0, 0, 16, 16);
      for (let r = 0; r < 4; r++) {
        const off = (r % 2) * 4;
        for (let bx = -4; bx < 16; bx += 8) {
          ctx.fillStyle = rnd() < 0.45 ? altHex : baseHex;
          ctx.fillRect(bx + off + 1, r * 4 + 1, 7, 3);
        }
      }
    } else if (mode === 'log') {
      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          ctx.fillStyle = (x % 3 === 0) ? mixCol(baseHex, 0.80) : (rnd() < 0.3 ? altHex : baseHex);
          ctx.fillRect(x, y, 1, 1);
        }
      }
    } else if (mode === 'wheat') {
      ctx.fillStyle = '#5c4124'; ctx.fillRect(0, 0, 16, 16);
      for (let x = 1; x < 16; x += 2) {
        const h = 11 + Math.floor(rnd() * 4);
        ctx.fillStyle = rnd() < 0.5 ? '#eab308' : '#ca8a04';
        ctx.fillRect(x, 16 - h, 1, h);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(x, 16 - h, 1, 2);
      }
    } else if (mode === 'water') {
      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          ctx.fillStyle = rnd() < 0.32 ? altHex : baseHex;
          ctx.fillRect(x, y, 1, 1);
        }
      }
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.fillRect(2, 4, 5, 1); ctx.fillRect(9, 11, 5, 1);
    } else if (mode === 'window') {
      ctx.fillStyle = '#4f3a25'; ctx.fillRect(0, 0, 16, 16);
      ctx.fillStyle = baseHex; ctx.fillRect(2, 2, 12, 12);
      ctx.fillStyle = '#4f3a25'; ctx.fillRect(7, 1, 2, 14); ctx.fillRect(1, 7, 14, 2);
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(3, 3, 2, 2);
    } else if (mode === 'lantern') {
      ctx.fillStyle = '#3f3021'; ctx.fillRect(0, 0, 16, 16);
      ctx.fillStyle = '#fde68a'; ctx.fillRect(2, 2, 12, 12);
      ctx.fillStyle = '#fffbeb'; ctx.fillRect(4, 4, 8, 8);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  },

  buildMaterialSet(styleId, seasonId) {
    const bc = this.getBiomeColors(styleId, seasonId);
    const std = (tex, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({
      map: tex, roughness: 0.90, metalness: 0.02
    }, extra));

    const waterTex = this.makePixelTex(bc.water, bc.frozenWater ? '#e6f5ff' : '#4fa3e3', 'water', 9);
    const winTex = this.makePixelTex('#8ec5e8', '#b8dcf2', 'window', 14);
    const lanTex = this.makePixelTex('#fde047', '#fef08a', 'lantern', 15);

    const mats = {
      grass: std(this.makePixelTex(bc.grass, bc.grassAlt, 'noise', 1)),
      dirt: std(this.makePixelTex('#7d5938', '#6a4a2d', 'noise', 2)),
      path: std(this.makePixelTex(bc.path, '#a88f64', 'noise', 3)),
      cobble: std(this.makePixelTex(bc.cobble, bc.stone, 'cobble', 4)),
      stone: std(this.makePixelTex(bc.stone, '#91979e', 'brick', 5)),
      log: std(this.makePixelTex(bc.log, '#4f3720', 'log', 6)),
      planks: std(this.makePixelTex(bc.planks, bc.log, 'planks', 7)),
      wall: std(this.makePixelTex(bc.wall, bc.wallAlt, 'noise', 8)),
      roof: std(this.makePixelTex(bc.roof, bc.roofAlt, 'roof', 10)),
      brick: std(this.makePixelTex('#a3483b', '#87382d', 'brick', 11)),
      leaves: std(this.makePixelTex(bc.leaves, bc.leavesAlt, 'noise', 12)),
      sand: std(this.makePixelTex(bc.sand, '#d6be83', 'noise', 13)),
      wheat: std(this.makePixelTex('#d4aa2e', '#b58d1f', 'wheat', 16)),
      hay: std(this.makePixelTex('#d9b63c', '#b89424', 'planks', 17)),
      door: std(this.makePixelTex('#6c4524', '#523319', 'planks', 18)),
      clothA: std(this.makePixelTex(bc.clothA, bc.clothA, 'noise', 19)),
      clothB: std(this.makePixelTex(bc.clothB, bc.clothB, 'noise', 20)),
      white: std(this.makePixelTex('#f1f5f9', '#e2e8f0', 'noise', 21)),
      iron: std(this.makePixelTex('#475569', '#334155', 'noise', 22), { roughness: 0.45, metalness: 0.55 }),
      gold: std(this.makePixelTex('#e8b82e', '#c79a1e', 'noise', 23), { roughness: 0.38, metalness: 0.55 }),
      glass: std(this.makePixelTex('#c7e6f7', '#e6f5fd', 'noise', 24), { transparent: true, opacity: 0.62, roughness: 0.18 }),
      snow: std(this.makePixelTex('#eff5fa', '#dbe7f2', 'noise', 25), { roughness: 0.85 }),
      water: new THREE.MeshStandardMaterial({
        map: waterTex,
        transparent: !bc.frozenWater,
        opacity: bc.frozenWater ? 0.94 : 0.80,
        roughness: bc.frozenWater ? 0.18 : 0.22,
        metalness: bc.frozenWater ? 0.12 : 0.08
      }),
      window: new THREE.MeshStandardMaterial({
        map: winTex,
        roughness: 0.22,
        emissive: new THREE.Color('#ffbe55'),
        emissiveIntensity: 0.0
      }),
      lantern: new THREE.MeshStandardMaterial({
        map: lanTex,
        roughness: 0.35,
        emissive: new THREE.Color('#ffae33'),
        emissiveIntensity: 0.85
      }),
      ember: new THREE.MeshStandardMaterial({
        color: '#f97316',
        emissive: new THREE.Color('#ef4444'),
        emissiveIntensity: 1.4
      }),
      flowerR: std(this.makePixelTex('#d9466a', '#f472b6', 'noise', 26)),
      flowerY: std(this.makePixelTex('#eab308', '#fde047', 'noise', 27))
    };
    return { mats, bc };
  },

  // --------------------------------------------------------------------------
  // FAST MERGED PER-MATERIAL VOXEL BATCHER
  // --------------------------------------------------------------------------
  createBatch(mats) {
    const buckets = {};
    const addBox = (key, x, y, z, sx, sy, sz, rotY = 0) => {
      if (!mats[key]) return;
      if (!buckets[key]) buckets[key] = { pos: [], norm: [], uv: [] };
      const b = buckets[key];
      const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
      const c = rotY ? Math.cos(rotY) : 1;
      const s = rotY ? Math.sin(rotY) : 0;
      const tf = (vx, vy, vz) => [x + vx * c + vz * s, y + vy, z - vx * s + vz * c];
      const tn = (nx, ny, nz) => [nx * c + nz * s, ny, -nx * s + nz * c];

      const faces = [
        { n: [0, 1, 0], v: [[-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz]], su: sx, sv: sz },
        { n: [0, -1, 0], v: [[-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz]], su: sx, sv: sz },
        { n: [0, 0, 1], v: [[-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]], su: sx, sv: sy },
        { n: [0, 0, -1], v: [[hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz]], su: sx, sv: sy },
        { n: [1, 0, 0], v: [[hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz]], su: sz, sv: sy },
        { n: [-1, 0, 0], v: [[-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz]], su: sz, sv: sy }
      ];
      const tri = [0, 1, 2, 0, 2, 3];
      for (const f of faces) {
        const rn = tn(f.n[0], f.n[1], f.n[2]);
        const uScale = Math.max(1, f.su) * 0.5;
        const vScale = Math.max(1, f.sv) * 0.5;
        const uvs = [[0, 0], [uScale, 0], [uScale, vScale], [0, vScale]];
        for (const i of tri) {
          const p = tf(f.v[i][0], f.v[i][1], f.v[i][2]);
          b.pos.push(p[0], p[1], p[2]);
          b.norm.push(rn[0], rn[1], rn[2]);
          b.uv.push(uvs[i][0], uvs[i][1]);
        }
      }
    };

    const buildGroup = () => {
      const group = new THREE.Group();
      for (const [key, data] of Object.entries(buckets)) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(data.pos, 3));
        geo.setAttribute('normal', new THREE.Float32BufferAttribute(data.norm, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(data.uv, 2));
        const mesh = new THREE.Mesh(geo, mats[key]);
        const isWater = key === 'water';
        mesh.castShadow = !isWater && key !== 'glass';
        mesh.receiveShadow = true;
        group.add(mesh);
      }
      return group;
    };

    return { addBox, buildGroup };
  },

  // --------------------------------------------------------------------------
  // COHERENT MINECRAFT VILLAGE ARCHITECTURE HELPERS
  // --------------------------------------------------------------------------
  riverCenterX(z) {
    // Winding river from North (x≈8.5) flowing gracefully south-east into harbor bay
    if (z <= 6) return 8.5 + Math.sin(z * 0.14) * 1.1;
    if (z <= 18) return 8.5 + (z - 6) * 0.85;
    return 18.7;
  },

  isWaterCell(x, z) {
    // SE coastal harbor bay
    if (x >= 16 && z >= 16) {
      const dist = Math.hypot((x - 32) / 18, (z - 32) / 18);
      if (dist < 1.08 || (x >= 19 && z >= 18)) return true;
    }
    // Winding river (width ~3.6 blocks)
    if (z < 20 && z > -38) {
      const rx = this.riverCenterX(z);
      if (Math.abs(x - rx) <= 1.85) return true;
    }
    // Valley edge pond border
    const edge = Math.max(Math.abs(x), Math.abs(z));
    if (edge >= 35) return true;
    return false;
  },

  addGabledRoof(batch, cx, baseY, cz, w, d, bc, layersOverride = null, ridgeAlongZ = false) {
    const layers = layersOverride || Math.max(2, Math.ceil((ridgeAlongZ ? w : d) / 2) + 1);
    if (bc.flatRoof) {
      // Desert oasis flat roof with parapet & shade canopy
      batch.addBox('roof', cx, baseY + 0.35, cz, w + 0.6, 0.7, d + 0.6);
      batch.addBox('wall', cx, baseY + 0.9, cz - d / 2, w + 0.2, 0.5, 0.45);
      batch.addBox('wall', cx, baseY + 0.9, cz + d / 2, w + 0.2, 0.5, 0.45);
      batch.addBox('wall', cx - w / 2, baseY + 0.9, cz, 0.45, 0.5, d + 0.2);
      batch.addBox('wall', cx + w / 2, baseY + 0.9, cz, 0.45, 0.5, d + 0.2);
      // Small woven awning stripe on top
      batch.addBox('log', cx - w * 0.28, baseY + 1.5, cz - d * 0.25, 0.28, 1.5, 0.28);
      batch.addBox('log', cx + w * 0.28, baseY + 1.5, cz - d * 0.25, 0.28, 1.5, 0.28);
      batch.addBox('clothA', cx, baseY + 2.3, cz - d * 0.15, w * 0.64, 0.16, d * 0.48);
      return baseY + 1.2;
    }

    const rMat = bc.snowCap ? 'snow' : 'roof';
    for (let i = 0; i < layers; i++) {
      const y = baseY + i * 0.62 + 0.31;
      if (ridgeAlongZ) {
        const curW = Math.max(0.9, w + 1.4 - i * 1.45);
        batch.addBox(rMat, cx, y, cz, curW, 0.64, d + 1.4);
        if (i < layers - 1 && curW > 2.2) {
          batch.addBox('wall', cx, y, cz - d / 2 + 0.25, curW - 1.2, 0.64, 0.45);
          batch.addBox('wall', cx, y, cz + d / 2 - 0.25, curW - 1.2, 0.64, 0.45);
        }
      } else {
        const curD = Math.max(0.9, d + 1.4 - i * 1.45);
        batch.addBox(rMat, cx, y, cz, w + 1.4, 0.64, curD);
        if (i < layers - 1 && curD > 2.2) {
          batch.addBox('wall', cx - w / 2 + 0.25, y, cz, 0.45, 0.64, curD - 1.2);
          batch.addBox('wall', cx + w / 2 - 0.25, y, cz, 0.45, 0.64, curD - 1.2);
        }
      }
    }
    const peakY = baseY + layers * 0.62;
    // Timber ridge beam & sakura upturned eaves
    if (ridgeAlongZ) {
      batch.addBox('log', cx, peakY + 0.15, cz, 0.48, 0.42, d + 1.8);
    } else {
      batch.addBox('log', cx, peakY + 0.15, cz, w + 1.8, 0.42, 0.48);
    }
    if (bc.curvedRoof) {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          batch.addBox('roof', cx + sx * (w / 2 + 0.9), baseY + 0.65, cz + sz * (d / 2 + 0.9), 0.9, 0.42, 0.9);
        }
      }
    }
    return peakY;
  },

  addHouseShell(batch, cx, baseY, cz, w, d, wallH, bc) {
    // Cobblestone foundation plinth
    batch.addBox('cobble', cx, baseY + 0.4, cz, w + 0.35, 0.8, d + 0.35);
    // Main plaster/sandstone wall volume
    batch.addBox('wall', cx, baseY + 0.8 + wallH * 0.5, cz, w, wallH, d);
    // Corner log timber beams (classic Minecraft village look!)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        batch.addBox('log', cx + sx * (w * 0.5 - 0.05), baseY + 0.8 + wallH * 0.5, cz + sz * (d * 0.5 - 0.05), 0.68, wallH + 0.1, 0.68);
      }
    }
    // Horizontal timber belt trim
    batch.addBox('log', cx, baseY + 0.8 + wallH, cz, w + 0.25, 0.35, d + 0.25);
    return baseY + 0.8 + wallH;
  },

  addFrontDoor(batch, x, baseY, z, facing = 'z+') {
    const off = 0.08;
    if (facing === 'z+') {
      batch.addBox('cobble', x, baseY + 0.22, z + 0.55, 1.8, 0.44, 1.1);
      batch.addBox('door', x, baseY + 1.55, z + off, 1.15, 1.9, 0.24);
      batch.addBox('log', x - 0.68, baseY + 1.6, z + 0.18, 0.22, 2.0, 0.26);
      batch.addBox('log', x + 0.68, baseY + 1.6, z + 0.18, 0.22, 2.0, 0.26);
      batch.addBox('lantern', x + 0.92, baseY + 2.35, z + 0.38, 0.34, 0.46, 0.34);
    } else if (facing === 'z-') {
      batch.addBox('cobble', x, baseY + 0.22, z - 0.55, 1.8, 0.44, 1.1);
      batch.addBox('door', x, baseY + 1.55, z - off, 1.15, 1.9, 0.24);
      batch.addBox('lantern', x - 0.92, baseY + 2.35, z - 0.38, 0.34, 0.46, 0.34);
    } else if (facing === 'x-') {
      batch.addBox('cobble', x - 0.55, baseY + 0.22, z, 1.1, 0.44, 1.8);
      batch.addBox('door', x - off, baseY + 1.55, z, 0.24, 1.9, 1.15);
      batch.addBox('lantern', x - 0.38, baseY + 2.35, z + 0.92, 0.34, 0.46, 0.34);
    } else {
      batch.addBox('cobble', x + 0.55, baseY + 0.22, z, 1.1, 0.44, 1.8);
      batch.addBox('door', x + off, baseY + 1.55, z, 0.24, 1.9, 1.15);
      batch.addBox('lantern', x + 0.38, baseY + 2.35, z + 0.92, 0.34, 0.46, 0.34);
    }
  },

  addWindow(batch, x, y, z, axis = 'z', flowerBox = true) {
    if (axis === 'z') {
      batch.addBox('window', x, y, z, 1.15, 1.15, 0.2);
      if (flowerBox) {
        batch.addBox('log', x, y - 0.72, z + (z >= 0 ? 0.22 : -0.22), 1.32, 0.26, 0.38);
        batch.addBox('leaves', x, y - 0.52, z + (z >= 0 ? 0.22 : -0.22), 1.1, 0.22, 0.26);
      }
    } else {
      batch.addBox('window', x, y, z, 0.2, 1.15, 1.15);
    }
  },

  addFenceRect(batch, cx, baseY, cz, w, d, skipFront = true) {
    const hw = w * 0.5, hd = d * 0.5;
    for (let x = -hw; x <= hw; x += 2) {
      batch.addBox('planks', cx + x, baseY + 0.55, cz - hd, 0.28, 1.1, 0.28);
      if (!skipFront || Math.abs(x) > 1.2) {
        batch.addBox('planks', cx + x, baseY + 0.55, cz + hd, 0.28, 1.1, 0.28);
      }
    }
    for (let z = -hd; z <= hd; z += 2) {
      batch.addBox('planks', cx - hw, baseY + 0.55, cz + z, 0.28, 1.1, 0.28);
      batch.addBox('planks', cx + hw, baseY + 0.55, cz + z, 0.28, 1.1, 0.28);
    }
    batch.addBox('planks', cx, baseY + 0.75, cz - hd, w, 0.18, 0.16);
    batch.addBox('planks', cx - hw, baseY + 0.75, cz, 0.16, 0.18, d);
    batch.addBox('planks', cx + hw, baseY + 0.75, cz, 0.16, 0.18, d);
    if (!skipFront) batch.addBox('planks', cx, baseY + 0.75, cz + hd, w, 0.18, 0.16);
  },

  addChimney(batch, x, roofTopY, z) {
    batch.addBox('brick', x, roofTopY + 0.9, z, 1.1, 2.8, 1.1);
    batch.addBox('stone', x, roofTopY + 2.38, z, 1.32, 0.26, 1.32);
  },

  addTree(batch, x, baseY, z, type = 'oak', seed = 1) {
    const h = 3.2 + (seed % 3) * 0.7;
    if (type === 'spruce' || type === 'snow_spruce') {
      batch.addBox('log', x, baseY + 2.1, z, 0.78, 4.2, 0.78);
      const tiers = [
        [3.8, 2.6, 1.2], [2.9, 4.0, 1.2], [2.0, 5.2, 1.15], [1.1, 6.2, 1.0]
      ];
      for (const [sz, ty, th] of tiers) {
        batch.addBox('leaves', x, baseY + ty, z, sz, th, sz);
        if (type === 'snow_spruce') {
          batch.addBox('snow', x, baseY + ty + th * 0.52, z, sz + 0.08, 0.24, sz + 0.08);
        }
      }
      return;
    }
    if (type === 'palm') {
      for (let i = 0; i < 4; i++) {
        batch.addBox('log', x + i * 0.16, baseY + 0.7 + i * 1.15, z, 0.65, 1.2, 0.65);
      }
      const tx = x + 0.6, ty = baseY + 5.2;
      batch.addBox('leaves', tx + 1.4, ty, z, 2.4, 0.35, 0.9);
      batch.addBox('leaves', tx - 1.4, ty, z, 2.4, 0.35, 0.9);
      batch.addBox('leaves', tx, ty, z + 1.4, 0.9, 0.35, 2.4);
      batch.addBox('leaves', tx, ty, z - 1.4, 0.9, 0.35, 2.4);
      batch.addBox('leaves', tx, ty + 0.35, z, 1.4, 0.45, 1.4);
      return;
    }
    // Oak or Sakura
    batch.addBox('log', x, baseY + h * 0.5, z, 0.78, h, 0.78);
    if (type === 'sakura') {
      batch.addBox('leaves', x + 0.4, baseY + h + 0.8, z, 4.4, 1.6, 4.2);
      batch.addBox('leaves', x - 0.3, baseY + h + 1.9, z + 0.3, 3.0, 1.2, 3.0);
    } else {
      batch.addBox('leaves', x, baseY + h + 0.9, z, 3.8, 1.8, 3.8);
      batch.addBox('leaves', x, baseY + h + 2.2, z, 2.3, 1.2, 2.3);
    }
  },

  addLampPost(batch, x, baseY, z) {
    batch.addBox('cobble', x, baseY + 0.25, z, 0.55, 0.5, 0.55);
    batch.addBox('iron', x, baseY + 1.75, z, 0.22, 2.6, 0.22);
    batch.addBox('iron', x + 0.32, baseY + 3.0, z, 0.78, 0.18, 0.18);
    batch.addBox('lantern', x + 0.58, baseY + 2.62, z, 0.42, 0.52, 0.42);
  },

  // --------------------------------------------------------------------------
  // BUILD ENTIRE 80x80 RIVER VALLEY + ALL 14 COHERENT STRUCTURES
  // --------------------------------------------------------------------------
  buildVillageScene(buildings, styleId, seasonId) {
    const { mats, bc } = this.buildMaterialSet(styleId, seasonId);
    const batch = this.createBatch(mats);
    const bState = buildings || { chateau: 1 };

    // 1. Valley base slab & water surface
    batch.addBox('dirt', 0, 0.5, 0, 76, 1.2, 76);
    batch.addBox('sand', 0, 1.4, 0, 76, 0.8, 76);
    batch.addBox('water', 0, 2.05, 0, 76, 0.35, 76);

    // 2. Sculpted organic terrain terraces (skip river & SE harbor bay!)
    const STEP = 2;
    for (let z = -34; z <= 34; z += STEP) {
      for (let x = -34; x <= 34; x += STEP) {
        if (this.isWaterCell(x, z)) continue;

        let topY = 3;
        // Elevated northern terrace for Hôtel de Ville & Observatoire
        if (z <= -13 && x >= -7 && x <= 22) topY = 5;
        // NW scenic hilltop for Belvédère des Collines
        if (Math.hypot((x + 16) / 8.5, (z + 26) / 7.5) <= 1.0) topY = 6;
        // Sandy shoreline around harbor cove
        const nearBay = (x >= 13 && z >= 13) && Math.hypot(x - 19, z - 19) < 8;
        const nearRiver = z < 20 && Math.abs(x - this.riverCenterX(z)) < 3.4;

        let topMat = (nearBay && topY === 3) ? 'sand' : 'grass';
        if (this.isPathCell(x, z)) topMat = 'path';

        if (topY > 3) {
          batch.addBox('dirt', x, 1.6 + (topY - 2) * 0.5, z, STEP, topY - 1.2, STEP);
        } else {
          batch.addBox('dirt', x, 2.05, z, STEP, 1.2, STEP);
        }
        batch.addBox(topMat, x, topY - 0.1, z, STEP, 0.55, STEP);
        if (nearRiver && !this.isPathCell(x, z) && (Math.abs(x + z) % 4 === 0)) {
          batch.addBox('cobble', x, topY + 0.15, z, 0.85, 0.35, 0.85);
        }
      }
    }

    // 3. Stone staircase leading up from Central Square (0, -7) to Hôtel de Ville terrace (0, -12)
    for (let s = 0; s < 4; s++) {
      batch.addBox('cobble', 0, 3.25 + s * 0.5, -7.6 - s * 1.1, 4.6, 0.52, 1.3);
      batch.addBox('stone', -2.6, 3.7 + s * 0.5, -7.6 - s * 1.1, 0.55, 0.75, 1.3);
      batch.addBox('stone', 2.6, 3.7 + s * 0.5, -7.6 - s * 1.1, 0.55, 0.75, 1.3);
    }

    // 4. Three arched Minecraft bridges across the winding river!
    const buildBridge = (bx, bz, by, rotY = 0, len = 7.4) => {
      batch.addBox('cobble', bx, by + 0.25, bz, len, 0.55, 3.6, rotY);
      batch.addBox('planks', bx, by + 0.56, bz, len - 0.4, 0.22, 2.8, rotY);
      // Arch stone piers & railings
      const c = Math.cos(rotY), s = Math.sin(rotY);
      for (const sd of [-1.6, 1.6]) {
        batch.addBox('log', bx - sd * s, by + 1.12, bz + sd * c, len - 0.2, 0.24, 0.28, rotY);
        for (const px of [-3.0, -1.0, 1.0, 3.0]) {
          batch.addBox('stone', bx + px * c - sd * s, by + 0.88, bz - px * s + sd * c, 0.46, 0.9, 0.46, rotY);
        }
      }
      batch.addBox('lantern', bx - 3.0 * c - 1.6 * s, by + 1.75, bz + 3.0 * s + 1.6 * c, 0.4, 0.52, 0.4);
      batch.addBox('lantern', bx + 3.0 * c + 1.6 * s, by + 1.75, bz - 3.0 * s - 1.6 * c, 0.4, 0.52, 0.4);
    };
    buildBridge(this.riverCenterX(-17), -17, 5.0, 0, 7.6);
    buildBridge(this.riverCenterX(0), 0, 3.0, 0, 7.6);
    buildBridge(11.8, 12.2, 3.0, Math.PI * 0.5, 7.0);

    // 5. Street lamp posts at cozy intersections
    const lamps = [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [-14, -4], [-14, 12], [11.5, -8], [11.5, 7], [2, 11.5]];
    for (const [lx, lz] of lamps) this.addLampPost(batch, lx, 3.15, lz);

    // 6. Biome-coherent trees & flowers outside plots and paths
    const trees = [
      [-28, -24, 6], [-24, -29, 6], [-8, -28, 5], [26, -24, 5], [30, -18, 3],
      [-31, -14, 3], [-31, 4, 3], [-30, 14, 3], [-27, 24, 3], [-19, 27, 3],
      [-7, 28, 3], [2, 26, 3], [29, -2, 3], [31, 6, 3], [24, -2, 3],
      [-6, -22, 5], [10, -28, 5], [22, -26, 5], [-11, 2, 3], [-12, -21, 3]
    ];
    trees.forEach(([tx, tz, ty], i) => {
      if (!this.isInsideAnyPlot(tx, tz, 1.5) && !this.isWaterCell(tx, tz) && !this.isPathCell(tx, tz)) {
        this.addTree(batch, tx, ty, tz, bc.treeType, i + 1);
      }
    });
    const flowers = [[-7, -6], [3, 6], [-10, 7], [-17, -1], [13, -10], [21, 2], [-8, 19], [-20, 14]];
    flowers.forEach(([fx, fz], i) => {
      if (!this.isInsideAnyPlot(fx, fz, 0.5) && !this.isWaterCell(fx, fz)) {
        batch.addBox(i % 2 === 0 ? 'flowerR' : 'flowerY', fx, 3.35, fz, 0.45, 0.35, 0.45);
        batch.addBox('leaves', fx, 3.18, fz, 0.55, 0.16, 0.55);
      }
    });

    // 7. Build all 14 Minecraft-village structures (or clean staked plots)
    for (const def of window.Adilou.Config.KINGDOM_BUILDINGS) {
      const lv = Math.max(0, Math.min(4, Number(bState[def.id]) || 0));
      this.buildStructure(batch, def, lv, bc);
    }

    const group = batch.buildGroup();
    return { group, mats, bc };
  },

  isPathCell(x, z) {
    if (Math.abs(x) <= 2 && z >= -12 && z <= 13) return true;
    if (Math.abs(z) <= 1.8 && x >= -16 && x <= 14) return true;
    if (Math.abs(x + 14) <= 1.6 && z >= -10 && z <= 14) return true;
    if (Math.abs(z - 12) <= 1.6 && x >= -15 && x <= 4) return true;
    if (Math.abs(x - 11.5) <= 1.6 && z >= -18 && z <= 11) return true;
    if (Math.abs(z + 17) <= 1.6 && x >= -1 && x <= 14) return true;
    return false;
  },

  isInsideAnyPlot(x, z, pad = 0) {
    for (const def of window.Adilou.Config.KINGDOM_BUILDINGS) {
      if (Math.abs(x - def.cx) <= def.w * 0.5 + pad && Math.abs(z - def.cz) <= def.d * 0.5 + pad) return true;
    }
    return false;
  },

  buildStructure(batch, def, lv, bc) {
    const cx = def.cx, y = def.baseY, cz = def.cz, w = def.w, d = def.d;

    if (lv === 0) {
      if (def.id === 'port') {
        batch.addBox('planks', cx - 3.2, 2.35, cz - 3.2, 3.6, 0.35, 2.6);
        batch.addBox('log', cx - 4.6, 2.75, cz - 4.1, 0.45, 1.3, 0.45);
        batch.addBox('log', cx - 1.8, 2.75, cz - 4.1, 0.45, 1.3, 0.45);
        return;
      }
      // Clean Minecraft staked building lot (easy to read, zero visual clutter)
      batch.addBox('path', cx, y + 0.08, cz, w - 0.4, 0.2, d - 0.4);
      const hw = w * 0.5 - 0.3, hd = d * 0.5 - 0.3;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          batch.addBox('log', cx + sx * hw, y + 0.55, cz + sz * hd, 0.42, 1.1, 0.42);
        }
      }
      return;
    }

    switch (def.id) {
      case 'chateau': this.bChateau(batch, cx, y, cz, lv, bc); break;
      case 'place': this.bPlace(batch, cx, y, cz, lv, bc); break;
      case 'maison_nord': this.bHouse(batch, cx, y, cz, lv, bc, 'z+'); break;
      case 'maison_est': this.bHouse(batch, cx, y, cz, lv, bc, 'x-'); break;
      case 'maison_sud': this.bBakery(batch, cx, y, cz, lv, bc); break;
      case 'bibliotheque': this.bLibrary(batch, cx, y, cz, lv, bc); break;
      case 'observatoire': this.bObservatory(batch, cx, y, cz, lv, bc); break;
      case 'moulin': this.bWindmill(batch, cx, y, cz, lv, bc); break;
      case 'serre': this.bGreenhouse(batch, cx, y, cz, lv, bc); break;
      case 'port': this.bPort(batch, cx, y, cz, lv, bc); break;
      case 'tour_guet': this.bWatchtower(batch, cx, y, cz, lv, bc); break;
      case 'forge': this.bForge(batch, cx, y, cz, lv, bc); break;
      case 'ferme': this.bFarm(batch, cx, y, cz, lv, bc); break;
      case 'auberge': this.bInn(batch, cx, y, cz, lv, bc); break;
      default: break;
    }
  },

  // 1. Hôtel de Ville (realistic Minecraft town hall / manor)
  bChateau(b, cx, y, cz, lv, bc) {
    if (lv === 1) {
      // Cozy starter camp with plank platform, cloth tent & campfire lantern
      b.addBox('planks', cx, y + 0.25, cz, 8.2, 0.5, 6.2);
      b.addBox('clothA', cx - 1.6, y + 1.5, cz - 0.6, 4.2, 2.2, 3.8);
      b.addBox('clothB', cx - 1.6, y + 2.8, cz - 0.6, 2.6, 1.0, 3.9);
      b.addBox('log', cx - 1.6, y + 3.45, cz - 0.6, 0.35, 0.35, 4.4);
      b.addBox('stone', cx + 2.1, y + 0.72, cz + 0.7, 1.5, 0.45, 1.5);
      b.addBox('ember', cx + 2.1, y + 1.05, cz + 0.7, 0.85, 0.55, 0.85);
      b.addBox('log', cx + 2.9, y + 0.75, cz + 2.0, 1.8, 0.45, 0.6);
      b.addBox('lantern', cx - 3.6, y + 1.45, cz + 2.4, 0.4, 0.55, 0.4);
      return;
    }
    const wh = lv === 2 ? 3.2 : (lv === 3 ? 4.4 : 5.4);
    const w = lv >= 4 ? 10.2 : 8.6;
    const d = lv >= 3 ? 7.2 : 6.4;
    const top = this.addHouseShell(b, cx, y, cz, w, d, wh, bc);
    this.addFrontDoor(b, cx, y + 0.8, cz + d * 0.5, 'z+');
    this.addWindow(b, cx - 2.6, y + 2.4, cz + d * 0.5 + 0.06, 'z');
    this.addWindow(b, cx + 2.6, y + 2.4, cz + d * 0.5 + 0.06, 'z');
    if (lv >= 3) {
      this.addWindow(b, cx - 2.6, y + 4.3, cz + d * 0.5 + 0.06, 'z', false);
      this.addWindow(b, cx + 2.6, y + 4.3, cz + d * 0.5 + 0.06, 'z', false);
      b.addBox('clothA', cx - 1.4, y + 3.8, cz + d * 0.5 + 0.25, 0.65, 2.0, 0.14);
      b.addBox('clothA', cx + 1.4, y + 3.8, cz + d * 0.5 + 0.25, 0.65, 2.0, 0.14);
    }
    const peak = this.addGabledRoof(b, cx, top, cz, w, d, bc);
    if (lv >= 3) {
      // Bell/clock tower spire!
      b.addBox('stone', cx, peak + 1.4, cz, 2.8, 3.0, 2.8);
      b.addBox('gold', cx, peak + 1.8, cz + 1.44, 1.25, 1.25, 0.14);
      b.addBox(bc.snowCap ? 'snow' : 'roof', cx, peak + 3.3, cz, 3.4, 0.85, 3.4);
      b.addBox('iron', cx, peak + 4.4, cz, 0.25, 1.5, 0.25);
      b.addBox('clothA', cx + 0.65, peak + 4.8, cz, 1.1, 0.65, 0.12);
    }
    this.addChimney(b, cx + w * 0.32, top + 0.8, cz - d * 0.25);
  },

  // 2. Place Centrale (Puits, Cloche & Marché)
  bPlace(b, cx, y, cz, lv, bc) {
    b.addBox('cobble', cx, y + 0.15, cz, 8.6, 0.32, 8.6);
    if (lv === 1) {
      b.addBox('cobble', cx, y + 0.75, cz, 3.2, 1.0, 3.2);
      b.addBox('water', cx, y + 1.05, cz, 2.0, 0.45, 2.0);
      for (const sx of [-1.2, 1.2]) for (const sz of [-1.2, 1.2]) b.addBox('log', cx + sx, y + 2.1, cz + sz, 0.38, 2.0, 0.38);
      b.addBox(bc.snowCap ? 'snow' : 'roof', cx, y + 3.25, cz, 3.8, 0.55, 3.8);
    } else if (lv >= 2) {
      // Grand stone fountain
      b.addBox('stone', cx, y + 0.65, cz, 4.4, 0.8, 4.4);
      b.addBox('water', cx, y + 0.88, cz, 3.4, 0.42, 3.4);
      b.addBox('stone', cx, y + 1.8, cz, 1.0, 2.1, 1.0);
      b.addBox('water', cx, y + 2.7, cz, 1.5, 0.35, 1.5);
      // Village bell arch!
      b.addBox('log', cx - 2.6, y + 2.1, cz - 2.6, 0.45, 3.8, 0.45);
      b.addBox('log', cx - 0.6, y + 2.1, cz - 2.6, 0.45, 3.8, 0.45);
      b.addBox('log', cx - 1.6, y + 3.85, cz - 2.6, 2.8, 0.42, 0.5);
      b.addBox('gold', cx - 1.6, y + 3.25, cz - 2.6, 0.8, 0.85, 0.8);
    }
    if (lv >= 3) {
      // Market stalls with striped fabric awnings
      for (const [sx, sz, col] of [[3.0, -2.5, 'clothA'], [-3.0, 2.6, 'clothB']]) {
        b.addBox('planks', cx + sx, y + 0.85, cz + sz, 2.2, 1.1, 1.6);
        b.addBox('log', cx + sx - 0.9, y + 1.75, cz + sz, 0.22, 2.0, 0.22);
        b.addBox('log', cx + sx + 0.9, y + 1.75, cz + sz, 0.22, 2.0, 0.22);
        b.addBox(col, cx + sx, y + 2.65, cz + sz, 2.6, 0.25, 2.2);
      }
      this.addLampPost(b, cx + 3.6, y + 0.25, cz + 3.6);
      this.addLampPost(b, cx - 3.6, y + 0.25, cz - 3.6);
    }
    if (lv >= 4) {
      b.addBox('gold', cx, y + 3.4, cz, 0.9, 1.3, 0.9);
      b.addBox('lantern', cx, y + 4.3, cz, 0.55, 0.7, 0.55);
    }
  },

  // 3 & 14. Standard Realistic Minecraft Cottage / Villa
  bHouse(b, cx, y, cz, lv, bc, facing) {
    const wh = lv === 1 ? 2.4 : (lv === 2 ? 3.2 : (lv === 3 ? 3.6 : 5.0));
    const w = lv === 1 ? 5.6 : 7.0;
    const d = lv === 1 ? 4.8 : 5.6;
    const top = this.addHouseShell(b, cx, y, cz, w, d, wh, bc);
    this.addFrontDoor(b, cx, y + 0.8, facing === 'x-' ? cz : cz + d * 0.5, facing);
    if (facing === 'z+') {
      this.addWindow(b, cx - 2.0, y + 2.2, cz + d * 0.5 + 0.06, 'z');
      this.addWindow(b, cx + 2.0, y + 2.2, cz + d * 0.5 + 0.06, 'z');
      if (lv >= 4) this.addWindow(b, cx, y + 4.3, cz + d * 0.5 + 0.06, 'z', false);
    } else {
      this.addWindow(b, cx - w * 0.5 - 0.06, y + 2.2, cz - 1.6, 'x', false);
      this.addWindow(b, cx - w * 0.5 - 0.06, y + 2.2, cz + 1.6, 'x', false);
    }
    this.addGabledRoof(b, cx, top, cz, w, d, bc);
    if (lv >= 3) {
      this.addFenceRect(b, cx, y, cz, w + 1.8, d + 1.8, true);
      this.addChimney(b, cx + w * 0.3, top + 0.9, cz - d * 0.25);
    }
  },

  // 4. Boulangerie
  bBakery(b, cx, y, cz, lv, bc) {
    const wh = lv === 1 ? 2.6 : (lv <= 2 ? 3.4 : 4.8);
    const top = this.addHouseShell(b, cx, y, cz, 7.2, 5.4, wh, bc);
    this.addFrontDoor(b, cx - 1.1, y + 0.8, cz - 2.7, 'z-');
    this.addWindow(b, cx + 1.7, y + 2.3, cz - 2.76, 'z');
    this.addGabledRoof(b, cx, top, cz, 7.2, 5.4, bc);
    // Brick oven chimney with warm ember hearth
    b.addBox('brick', cx + 2.5, y + 2.4, cz + 1.2, 1.9, 4.4, 1.9);
    b.addBox('ember', cx + 2.5, y + 1.2, cz + 2.15, 0.95, 0.85, 0.18);
    this.addChimney(b, cx + 2.5, top + 0.9, cz + 1.2);
    if (lv >= 2) {
      // Striped bakery awning
      b.addBox('clothA', cx + 0.5, y + 3.05, cz - 3.35, 4.6, 0.22, 1.4);
      b.addBox('clothB', cx + 0.5, y + 3.12, cz - 3.35, 1.6, 0.22, 1.45);
    }
    if (lv >= 4) b.addBox('hay', cx - 3.8, y + 0.55, cz + 2.0, 1.1, 1.1, 1.1);
  },

  // 5. Grande Bibliothèque
  bLibrary(b, cx, y, cz, lv, bc) {
    const wh = lv === 1 ? 2.8 : (lv === 2 ? 3.8 : 5.4);
    const top = this.addHouseShell(b, cx, y, cz, 7.6, 6.8, wh, bc);
    this.addFrontDoor(b, cx, y + 0.8, cz - 3.4, 'z-');
    this.addWindow(b, cx - 2.4, y + 2.5, cz - 3.46, 'z');
    this.addWindow(b, cx + 2.4, y + 2.5, cz - 3.46, 'z');
    this.addWindow(b, cx - 3.86, y + 2.5, cz, 'x', false);
    this.addWindow(b, cx + 3.86, y + 2.5, cz, 'x', false);
    const peak = this.addGabledRoof(b, cx, top, cz, 7.6, 6.8, bc, null, true);
    if (lv >= 3) {
      b.addBox('glass', cx, peak + 0.9, cz, 2.8, 1.8, 2.8);
      b.addBox(bc.snowCap ? 'snow' : 'roof', cx, peak + 2.05, cz, 3.2, 0.55, 3.2);
      b.addBox('lantern', cx, peak + 0.9, cz, 0.65, 0.9, 0.65);
    }
  },

  // 6. Tour Observatoire
  bObservatory(b, cx, y, cz, lv, bc) {
    const h = 4.2 + lv * 2.1;
    b.addBox('cobble', cx, y + 0.6, cz, 5.8, 1.2, 5.8);
    b.addBox('stone', cx, y + 1.2 + h * 0.5, cz, 4.6, h, 4.6);
    for (const sx of [-2.2, 2.2]) for (const sz of [-2.2, 2.2]) b.addBox('log', cx + sx, y + 1.2 + h * 0.5, cz + sz, 0.62, h + 0.2, 0.62);
    this.addFrontDoor(b, cx, y + 1.2, cz + 2.3, 'z+');
    this.addWindow(b, cx, y + 3.8, cz + 2.36, 'z', false);
    const topY = y + 1.2 + h;
    if (lv >= 2) {
      b.addBox('cobble', cx, topY + 0.45, cz, 5.6, 0.9, 5.6);
    }
    if (lv >= 3) {
      b.addBox('gold', cx, topY - 1.3, cz + 2.38, 1.4, 1.4, 0.16);
      b.addBox('gold', cx - 2.38, topY - 1.3, cz, 0.16, 1.4, 1.4);
    }
    if (lv >= 4) {
      b.addBox('glass', cx, topY + 2.1, cz, 3.8, 2.6, 3.8);
      b.addBox('iron', cx, topY + 3.6, cz, 4.2, 0.45, 4.2);
    } else {
      b.addBox(bc.snowCap ? 'snow' : 'roof', cx, topY + 1.25, cz, 5.2, 0.9, 5.2);
      b.addBox('lantern', cx, topY + 2.1, cz, 0.55, 0.72, 0.55);
    }
  },

  // 7. Moulin à Vent (3D rotating blades rendered dynamically when lv >= 2!)
  bWindmill(b, cx, y, cz, lv, bc) {
    if (lv === 1) {
      const top = this.addHouseShell(b, cx, y, cz, 5.6, 5.2, 2.6, bc);
      this.addGabledRoof(b, cx, top, cz, 5.6, 5.2, bc);
      b.addBox('hay', cx + 3.4, y + 0.55, cz + 1.8, 1.1, 1.1, 1.1);
      return;
    }
    const h = 4.5 + lv * 1.4;
    b.addBox('cobble', cx, y + 1.5, cz, 5.4, 3.0, 5.4);
    b.addBox('wall', cx, y + 3.0 + (h - 3) * 0.5, cz, 4.2, h - 1.8, 4.2);
    this.addFrontDoor(b, cx + 2.7, y + 0.0, cz, 'x+');
    this.addWindow(b, cx, y + 4.8, cz + 2.16, 'z', false);
    const topY = y + h + 1.2;
    this.addGabledRoof(b, cx, topY, cz, 4.2, 4.2, bc, 3);
    b.addBox('hay', cx - 3.6, y + 0.55, cz + 2.5, 1.1, 1.1, 1.1);
    b.addBox('hay', cx - 3.6, y + 0.55, cz + 1.2, 1.1, 1.1, 1.1);
    b.addBox('hay', cx - 3.6, y + 1.65, cz + 1.85, 1.0, 1.0, 1.0);
  },

  // 8. Serre Vitrée & Herboriste
  bGreenhouse(b, cx, y, cz, lv, bc) {
    if (lv === 1) {
      this.addFenceRect(b, cx, y, cz, 7.2, 5.6, true);
      b.addBox('wheat', cx - 1.5, y + 0.35, cz, 2.2, 0.7, 3.4);
      b.addBox('flowerR', cx + 1.6, y + 0.35, cz - 0.8, 1.4, 0.65, 1.4);
      b.addBox('flowerY', cx + 1.6, y + 0.35, cz + 0.9, 1.4, 0.65, 1.4);
      return;
    }
    const h = 2.8 + (lv - 2) * 0.75;
    b.addBox('cobble', cx, y + 0.4, cz, 7.4, 0.8, 5.6);
    b.addBox('glass', cx, y + 0.8 + h * 0.5, cz, 6.8, h, 5.0);
    for (const sx of [-3.4, 0, 3.4]) for (const sz of [-2.5, 2.5]) b.addBox('log', cx + sx, y + 0.8 + h * 0.5, cz + sz, 0.38, h + 0.1, 0.38);
    b.addBox('leaves', cx - 1.8, y + 1.3, cz, 1.8, 1.0, 3.0);
    b.addBox('flowerR', cx + 1.8, y + 1.1, cz - 0.8, 1.4, 0.6, 1.4);
    b.addBox('flowerY', cx + 1.8, y + 1.1, cz + 0.8, 1.4, 0.6, 1.4);
    b.addBox('glass', cx, y + 0.8 + h + 0.45, cz, 7.2, 0.65, 3.8);
    b.addBox('log', cx, y + 0.8 + h + 0.9, cz, 7.5, 0.28, 0.32);
    if (bc.snowCap) b.addBox('snow', cx, y + 0.8 + h + 0.82, cz, 6.8, 0.18, 3.2);
  },

  // 9. Port & Phare
  bPort(b, cx, y, cz, lv, bc) {
    // Timber harbor dock
    b.addBox('planks', cx - 2.6, 2.35, cz - 2.8, 5.6, 0.38, 3.8);
    for (const px of [-5.0, -2.5, 0.0]) b.addBox('log', cx + px, 1.9, cz - 1.2, 0.48, 1.4, 0.48);
    if (lv >= 2) {
      b.addBox('planks', cx - 4.0, 2.35, cz + 0.4, 3.0, 0.38, 6.2);
      b.addBox('lantern', cx - 5.1, 3.2, cz + 3.1, 0.42, 0.56, 0.42);
    }
    if (lv >= 3) {
      // Classic red & white striped lighthouse
      const lx = cx - 4.0, lz = cz - 3.6;
      b.addBox('stone', lx, 3.1, lz, 3.4, 1.4, 3.4);
      const segs = lv >= 4 ? 7 : 5;
      for (let i = 0; i < segs; i++) {
        b.addBox(i % 2 === 0 ? 'white' : 'brick', lx, 4.3 + i * 1.15, lz, 2.5 - i * 0.08, 1.15, 2.5 - i * 0.08);
      }
      const topY = 4.3 + segs * 1.15;
      b.addBox('iron', lx, topY + 0.15, lz, 2.8, 0.35, 2.8);
      b.addBox('lantern', lx, topY + 0.95, lz, 1.4, 1.25, 1.4);
      b.addBox(bc.snowCap ? 'snow' : 'brick', lx, topY + 1.8, lz, 2.2, 0.6, 2.2);
    }
  },

  // 10. Belvédère des Collines (Montgolfière floats above at lv >= 3)
  bWatchtower(b, cx, y, cz, lv, bc) {
    if (lv === 1) {
      b.addBox('cobble', cx, y + 0.3, cz, 5.4, 0.6, 5.4);
      b.addBox('ember', cx, y + 0.85, cz, 1.1, 0.65, 1.1);
      b.addBox('log', cx - 1.8, y + 0.85, cz + 1.4, 2.0, 0.5, 0.55);
      return;
    }
    const h = 4.2 + lv * 1.6;
    b.addBox('stone', cx, y + 0.6, cz, 5.6, 1.2, 5.6);
    b.addBox('cobble', cx, y + 1.2 + h * 0.5, cz, 4.2, h, 4.2);
    const topY = y + 1.2 + h;
    b.addBox('planks', cx, topY + 0.4, cz, 5.6, 0.8, 5.6);
    for (const sx of [-2.4, 2.4]) for (const sz of [-2.4, 2.4]) {
      b.addBox('stone', cx + sx, topY + 1.15, cz + sz, 0.75, 0.85, 0.75);
      b.addBox('lantern', cx + sx, topY + 1.82, cz + sz, 0.4, 0.52, 0.4);
    }
    if (lv >= 4) {
      this.addGabledRoof(b, cx, topY + 0.8, cz, 4.2, 4.2, bc, 3);
    }
  },

  // 11. Forge du Village (realistic Minecraft blacksmith!)
  bForge(b, cx, y, cz, lv, bc) {
    b.addBox('cobble', cx, y + 0.3, cz, 8.2, 0.6, 6.2);
    const top = this.addHouseShell(b, cx - 1.6, y, cz, 4.6, 4.6, 3.0 + (lv >= 3 ? 1.2 : 0), bc);
    this.addFrontDoor(b, cx - 1.6, y + 0.8, cz - 2.3, 'z-');
    this.addGabledRoof(b, cx - 1.6, top, cz, 4.6, 4.6, bc);
    // Open blacksmith porch with glowing ember hearth & iron anvil!
    b.addBox('log', cx + 2.8, y + 1.6, cz - 2.0, 0.42, 3.0, 0.42);
    b.addBox('log', cx + 2.8, y + 1.6, cz + 2.0, 0.42, 3.0, 0.42);
    b.addBox(bc.snowCap ? 'snow' : 'stone', cx + 2.0, y + 3.15, cz, 3.4, 0.5, 4.8);
    b.addBox('stone', cx + 2.3, y + 1.0, cz + 1.2, 1.8, 1.2, 1.6);
    b.addBox('ember', cx + 2.3, y + 1.4, cz + 0.42, 1.1, 0.65, 0.25);
    b.addBox('iron', cx + 2.0, y + 0.95, cz - 0.9, 1.0, 0.72, 0.65);
    this.addChimney(b, cx + 2.3, top + 0.4, cz + 1.2);
  },

  // 12. Ferme & Champs de Blé irrigués
  bFarm(b, cx, y, cz, lv, bc) {
    this.addFenceRect(b, cx, y, cz, 10.2, 8.2, true);
    // Irrigated wheat plot rows with central water canal
    b.addBox('wheat', cx - 2.2, y + 0.35, cz + 0.6, 3.2, 0.55, 5.2);
    b.addBox('water', cx - 0.1, y + 0.22, cz + 0.6, 0.9, 0.35, 5.4);
    b.addBox('wheat', cx + 2.1, y + 0.35, cz + 0.6, 3.0, 0.55, 5.2);
    if (lv >= 2) {
      const top = this.addHouseShell(b, cx - 2.2, y, cz - 2.2, 4.8, 3.4, 2.5, bc);
      this.addGabledRoof(b, cx - 2.2, top, cz - 2.2, 4.8, 3.4, bc, 2);
    }
    if (lv >= 3) {
      b.addBox('hay', cx + 3.1, y + 0.6, cz - 2.4, 1.5, 1.2, 1.5);
      b.addBox('hay', cx + 3.1, y + 1.65, cz - 2.4, 1.2, 0.9, 1.2);
    }
  },

  // 13. Auberge du Pont
  bInn(b, cx, y, cz, lv, bc) {
    const wh = lv === 1 ? 2.8 : (lv <= 2 ? 3.8 : 5.0);
    const top = this.addHouseShell(b, cx, y, cz, 7.6, 5.6, wh, bc);
    this.addFrontDoor(b, cx, y + 0.8, cz - 2.8, 'z-');
    this.addWindow(b, cx - 2.3, y + 2.4, cz - 2.86, 'z');
    this.addWindow(b, cx + 2.3, y + 2.4, cz - 2.86, 'z');
    if (lv >= 3) this.addWindow(b, cx, y + 4.3, cz - 2.86, 'z', false);
    this.addGabledRoof(b, cx, top, cz, 7.6, 5.6, bc);
    if (lv >= 2) {
      b.addBox('clothA', cx, y + 3.1, cz - 3.4, 3.8, 0.2, 1.3);
      b.addBox('lantern', cx - 2.2, y + 2.4, cz - 3.4, 0.36, 0.48, 0.36);
    }
    this.addChimney(b, cx - 2.4, top + 0.8, cz + 1.4);
  },

  // --------------------------------------------------------------------------
  // LIFECYCLE & THREE.JS SCENE INIT
  // --------------------------------------------------------------------------
  open() {
    if (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') {
      const p = window.Adilou.Storage.getActiveProfile();
      if (p) {
        p.coins = Math.max(p.coins || 0, 99999);
        p.stars = Math.max(p.stars || 0, 999);
        p.tokens = Math.max(p.tokens || 0, 999);
        window.Adilou.Storage.save();
        window.Adilou.App.updateHUD(true);
      }
    }
    window.Adilou.App.showScreen('kingdom');
    this.initScene();
  },

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    while (this.cleanupFns.length) {
      const fn = this.cleanupFns.pop();
      try { fn(); } catch (_) {}
    }
    if (this.state && this.state.renderer) {
      try { this.state.renderer.dispose(); } catch (_) {}
    }
    this.state = null;
  },

  initScene() {
    this.stop();
    const container = document.getElementById('screen-kingdom');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!container || !profile) return;

    if (!window.THREE) {
      container.innerHTML = `<div class="kingdom-fallback"><h2>Chargement 3D indisponible</h2><p>Le module Three.js n’a pas pu se charger.</p><button type="button" class="btn btn-cream" id="k-err-back">⬅️ Village</button></div>`;
      document.getElementById('k-err-back')?.addEventListener('click', () => window.Adilou.Village.open());
      return;
    }

    const kingdom = window.Adilou.Storage.getKingdom();
    const timeMode = kingdom.timeMode || 'day';
    const initPhaseMap = { day: 0.25, sunset: 0.50, night: 0.78 };
    const startPhase = initPhaseMap[timeMode] !== undefined ? initPhaseMap[timeMode] : 0.25;

    container.innerHTML = `
      <div class="kingdom-root theme-${timeMode}" id="kingdom-root">
        <canvas id="kingdom-canvas" class="kingdom-canvas" aria-label="Mon Royaume Voxel en 3D"></canvas>
        <div id="kingdom-markers" class="kingdom-markers"></div>
        <div id="kingdom-bubble" class="kingdom-speech hidden"></div>

        <div class="kingdom-topbar">
          <button type="button" class="k-pill k-btn" id="k-back-btn">⬅️ <span>Village</span></button>
          <div class="k-pill k-rank" id="k-rank-pill"></div>
          <div class="kingdom-top-actions">
            <button type="button" class="k-pill k-btn" id="k-tags-btn" title="Afficher / masquer les noms">🏷️ <span>Noms</span></button>
            <button type="button" class="k-pill k-btn" id="k-photo-btn" title="Enregistrer une carte postale PNG">📸 <span>Photo</span></button>
            <button type="button" class="k-pill k-btn" id="k-styles-btn">🎨 <span>Styles</span></button>
          </div>
        </div>

        <div id="k-quest-banner" class="k-quest-banner hidden"></div>

        <div class="kingdom-hint" id="k-hint">
          Glisse : tourner • Clic droit / ZQSD : déplacer • Molette : zoom • Touche une parcelle ou un habitant
        </div>

        <div class="kingdom-cam-controls">
          <button type="button" class="k-pill k-btn k-icon-btn" id="k-walk-btn" title="Visite au sol à hauteur des villageois">🚶</button>
          <button type="button" class="k-pill k-btn k-icon-btn" id="k-zoom-in" title="Zoomer">＋</button>
          <button type="button" class="k-pill k-btn k-icon-btn" id="k-zoom-out" title="Dézoomer">−</button>
          <button type="button" class="k-pill k-btn k-icon-btn" id="k-cam-reset" title="Recentrer">↻</button>
        </div>

        <aside class="kingdom-drawer hidden" id="k-drawer" aria-label="Liste des bâtiments"></aside>
        <aside class="kingdom-drawer k-styles-drawer hidden" id="k-styles-drawer" aria-label="Styles et Saisons"></aside>
        <div class="kingdom-inspector hidden" id="k-inspector" aria-live="polite"></div>
      </div>
    `;

    const canvas = document.getElementById('kingdom-canvas');
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    } catch (_) {
      container.innerHTML = `<div class="kingdom-fallback"><h2>WebGL non disponible</h2><button type="button" class="btn btn-cream" id="k-err-back">⬅️ Village</button></div>`;
      document.getElementById('k-err-back')?.addEventListener('click', () => window.Adilou.Village.open());
      return;
    }

    const isMobile = this.isMobileDevice();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog('#93d5fc', 78, 190);

    const camera = new THREE.PerspectiveCamera(44, 1, 0.5, 220);

    // Three-point outdoor lighting with real soft sun shadows
    const hemi = new THREE.HemisphereLight('#c4e8ff', '#5c7c48', 0.85);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight('#fff6de', 1.15);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 140;
    const sc = 42;
    sunLight.shadow.camera.left = -sc;
    sunLight.shadow.camera.right = sc;
    sunLight.shadow.camera.top = sc;
    sunLight.shadow.camera.bottom = -sc;
    sunLight.shadow.bias = -0.0008;
    scene.add(sunLight);

    // Subtle warm night halo lights over village center & harbor
    const nightPlazaLight = new THREE.PointLight('#ffaa44', 0, 22);
    nightPlazaLight.position.set(0, 6.2, 0);
    scene.add(nightPlazaLight);
    const nightTownLight = new THREE.PointLight('#ffaa44', 0, 22);
    nightTownLight.position.set(0, 8.5, -15);
    scene.add(nightTownLight);

    // Sky sun, moon, twinkling stars, clouds & seasonal weather particles
    const sunMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 5.2, 5.2),
      new THREE.MeshBasicMaterial({ color: '#fde047' })
    );
    const moonMesh = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 4.2, 4.2),
      new THREE.MeshBasicMaterial({ color: '#e2e8f0' })
    );
    scene.add(sunMesh, moonMesh);

    const starCount = 90;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const a = i * 2.39996;
      const r = 56 + (i % 5) * 6;
      starPos[i * 3] = Math.cos(a) * r;
      starPos[i * 3 + 1] = 28 + (i % 6) * 5;
      starPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: '#fffde7', size: 1.4, transparent: true, opacity: 0 });
    const starsPts = new THREE.Points(starGeo, starMat);
    scene.add(starsPts);

    // Background puffy clouds (kept high & far so they NEVER block the camera!)
    const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 });
    const clouds = [];
    for (let i = 0; i < 10; i++) {
      const cg = new THREE.Group();
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(7 + (i % 3) * 2, 1.4, 4.5), cloudMat);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.2, 3.2), cloudMat);
      b2.position.set(0.6, 0.95, 0);
      cg.add(b1, b2);
      const side = i % 2 === 0 ? -1 : 1;
      cg.position.set(-48 + i * 11, 27 + (i % 3) * 2.5, side * (42 + (i % 3) * 8));
      scene.add(cg);
      clouds.push({ g: cg, spd: 0.65 + (i % 3) * 0.28 });
    }

    // Seasonal weather particle cloud
    const wCount = 120;
    const wPos = new Float32Array(wCount * 3);
    const wData = [];
    for (let i = 0; i < wCount; i++) {
      wPos[i * 3] = Math.random() * 68 - 34;
      wPos[i * 3 + 1] = 3 + Math.random() * 20;
      wPos[i * 3 + 2] = Math.random() * 68 - 34;
      wData.push({ spd: 0.8 + Math.random() * 1.4, drift: Math.random() * Math.PI * 2 });
    }
    const wGeo = new THREE.BufferGeometry();
    wGeo.setAttribute('position', new THREE.BufferAttribute(wPos, 3));
    const wMat = new THREE.PointsMaterial({ color: '#fbcfe8', size: 0.72, transparent: true, opacity: 0.9 });
    const weatherPts = new THREE.Points(wGeo, wMat);
    scene.add(weatherPts);

    // Plot highlight wireframe box
    const hlBox = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
      new THREE.LineBasicMaterial({ color: '#facc15' })
    );
    hlBox.visible = false;
    scene.add(hlBox);

    const state = {
      renderer, scene, camera, hemi, sunLight, nightPlazaLight, nightTownLight,
      sunMesh, moonMesh, starMat, cloudMat, clouds, weatherPts, wGeo, wMat, wData, hlBox,
      villageGroup: null,
      mats: null,
      bc: null,
      windmillBlades: null,
      boatGroup: null,
      beaconMesh: null,
      balloonGroup: null,
      buildings: Object.assign({}, kingdom.buildings),
      style: kingdom.style || 'plaines',
      unlockedStyles: (kingdom.unlockedStyles || ['plaines']).slice(),
      season: kingdom.season || 'printemps',
      timeMode,
      dayPhase: startPhase,
      lastTheme: null,
      lastPhaseLabel: '',
      // Orbit + Pan camera
      yaw: 0.68,
      pitch: 0.54,
      dist: 48,
      goalDist: 48,
      parcels: Array.isArray(kingdom.parcels) ? kingdom.parcels.slice() : [],
      plusEls: new Map(),
      targetX: 0,
      targetY: 3.5,
      targetZ: -2,
      goalTargetX: 0,
      goalTargetY: 3.5,
      goalTargetZ: -2,
      selectedPlotId: null,
      hoveredPlotId: null,
      drawerMode: null, // null | 'buildings' | 'styles'
      npcs: [],
      npcGroup: new THREE.Group(),
      npcTagEls: new Map(),
      showNpcTags: true,
      walkMode: false,
      buildBounce: 0,
      constructions: [],
      buildBarEls: new Map(),
      fireworksQueue: 0,
      fireworkTimer: 0,
      particles: [],
      smokeTimer: 0,
      bubble: null,
      t: 0,
      markerEls: new Map(),
      harvestEls: new Map(),
      pointers: new Map(),
      pinchDist: 0,
      dragMoved: false,
      isPanDrag: false,
      dragStartX: 0,
      dragStartY: 0,
      lastDragX: 0,
      lastDragY: 0,
      keys: new Set(),
      raycaster: new THREE.Raycaster()
    };
    scene.add(state.npcGroup);

    // Night lantern light patrolling with guard / villagers
    const patrolLight = new THREE.PointLight('#fde047', 0, 14);
    patrolLight.position.set(0, 5, 0);
    scene.add(patrolLight);
    state.patrolLight = patrolLight;

    // Summer/night glowing fireflies
    const ffCount = 46;
    const ffPos = new Float32Array(ffCount * 3);
    const ffSeeds = [];
    for (let i = 0; i < ffCount; i++) {
      ffPos[i * 3] = (Math.random() - 0.5) * 44;
      ffPos[i * 3 + 1] = 3.2 + Math.random() * 5.5;
      ffPos[i * 3 + 2] = (Math.random() - 0.5) * 42;
      ffSeeds.push(Math.random() * Math.PI * 2);
    }
    const ffGeo = new THREE.BufferGeometry();
    ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
    const ffMat = new THREE.PointsMaterial({ color: '#fde047', size: 0.55, transparent: true, opacity: 0.0 });
    const fireflies = new THREE.Points(ffGeo, ffMat);
    scene.add(fireflies);
    state.fireflies = fireflies;
    state.ffGeo = ffGeo;
    state.ffSeeds = ffSeeds;

    // 4 fluttering village square banners
    state.banners = [];
    const bCols = ['#ef4444', '#38bdf8', '#facc15', '#22c55e'];
    [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach(([bx, bz], i) => {
      const bg = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.BoxGeometry(0.24, 5.2, 0.24), new THREE.MeshLambertMaterial({ color: '#78350f' }));
      pole.position.y = 2.6;
      const flag = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.9, 0.12), new THREE.MeshLambertMaterial({ color: bCols[i] }));
      flag.position.set(0.8, 4.4, 0);
      bg.add(pole); bg.add(flag);
      bg.position.set(bx, 3.0, bz);
      scene.add(bg);
      state.banners.push({ flag, phase: i * 1.4 });
    });

    this.state = state;

    this.rebuildVillage();
    this.syncNpcs(true);
    this.applySeasonWeatherVisuals();
    this.renderUI();
    this.bindControls();

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || (window.innerHeight - 68);
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);
    this.cleanupFns.push(() => window.removeEventListener('resize', resize));

    let last = performance.now();
    const loop = (now) => {
      if (!this.state) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      state.t += dt;
      this.updateSimulation(dt);
      renderer.render(scene, camera);
      this.updateProjectedOverlays();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  },

  disposeGroup(grp) {
    if (!grp) return;
    grp.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const ms = Array.isArray(obj.material) ? obj.material : [obj.material];
        ms.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
      }
    });
  },

  rebuildVillage() {
    const st = this.state;
    if (!st) return;
    if (st.villageGroup) {
      st.scene.remove(st.villageGroup);
      this.disposeGroup(st.villageGroup);
    }
    const { group, mats, bc } = this.buildVillageScene(st.buildings, st.style, st.season);
    const extGrp = this.buildProceduralParcelsGroup(st.parcels || [], mats, bc);
    group.add(extGrp);
    st.parcelGroups = extGrp.children || [];
    st.villageGroup = group;
    st.mats = mats;
    st.bc = bc;
    st.scene.add(group);
    this.rebuildAnimatedProps();
  },

  buildProceduralParcelsGroup(parcels, mats, bc) {
    const grp = new THREE.Group();
    if (!parcels || !parcels.length) return grp;

    const occ = new Set(['0,0']);
    for (const p of parcels) occ.add(this.parcelKey(p.gx, p.gz));

    const S = this.PARCEL_STEP; // 76 — exact match to initial 76x76 valley slab!
    const half = S * 0.5;       // 38
    const baseY = 3.0;          // Exact grass terrace height (top surface ≈ 3.175)

    for (const p of parcels) {
      // One THREE.Group per parcel so distant parcels can be culled cleanly on mobile/tablet!
      const batch = this.createBatch(mats);
      const layout = this.generateParcelLayout(p.gx, p.gz);
      const cx = layout.cx0, cz = layout.cz0;
      const rng = this.makeParcelRng(p.gx, p.gz);
      const { hubOx, hubOz, hasCulDeSac, culDir, theme } = layout;

      // 1. Exact same layered pixel-art voxel base slab as the initial valley (zero seam!)
      batch.addBox('dirt', cx, 0.5, cz, S, 1.2, S);
      batch.addBox('sand', cx, 1.4, cz, S, 0.8, S);
      batch.addBox('water', cx, 2.05, cz, S, 0.35, S);

      // Organic stepped grass terrace matching initial valley 2x2 voxel blocks
      const STEP = 2;
      const hasN = occ.has(this.parcelKey(p.gx, p.gz - 1));
      const hasS = occ.has(this.parcelKey(p.gx, p.gz + 1));
      const hasE = occ.has(this.parcelKey(p.gx + 1, p.gz));
      const hasW = occ.has(this.parcelKey(p.gx - 1, p.gz));

      const isOnBranch = (dx, dz) => {
        // Curved road from edge center (0) smoothly bending toward offset hub (hubOx, hubOz)
        if (Math.hypot(dx - hubOx, dz - hubOz) <= 5.2) return true;
        if (hasN && dz <= hubOz) {
          const t = Math.max(0, Math.min(1, (dz + half) / Math.max(1, hubOz + half)));
          if (Math.abs(dx - hubOx * t) <= 2.3) return true;
        }
        if (hasS && dz >= hubOz) {
          const t = Math.max(0, Math.min(1, (half - dz) / Math.max(1, half - hubOz)));
          if (Math.abs(dx - hubOx * t) <= 2.3) return true;
        }
        if (hasE && dx >= hubOx) {
          const t = Math.max(0, Math.min(1, (half - dx) / Math.max(1, half - hubOx)));
          if (Math.abs(dz - hubOz * t) <= 2.3) return true;
        }
        if (hasW && dx <= hubOx) {
          const t = Math.max(0, Math.min(1, (dx + half) / Math.max(1, hubOx + half)));
          if (Math.abs(dz - hubOz * t) <= 2.3) return true;
        }
        // Optional short organic cul-de-sac branch on an open side!
        if (hasCulDeSac) {
          if (culDir === 0 && !hasN && dz < hubOz && dz > hubOz - 16 && Math.abs(dx - hubOx) <= 2.0) return true;
          if (culDir === 1 && !hasE && dx > hubOx && dx < hubOx + 16 && Math.abs(dz - hubOz) <= 2.0) return true;
          if (culDir === 2 && !hasS && dz > hubOz && dz < hubOz + 16 && Math.abs(dx - hubOx) <= 2.0) return true;
          if (culDir === 3 && !hasW && dx < hubOx && dx > hubOx - 16 && Math.abs(dz - hubOz) <= 2.0) return true;
        }
        return false;
      };

      for (let dz = -half + 1; dz <= half - 1; dz += STEP) {
        for (let dx = -half + 1; dx <= half - 1; dx += STEP) {
          // Organic notched coastline ONLY on edges without a neighboring parcel
          const openN = !hasN && dz < -half + 5 + Math.sin(dx * 0.21 + p.gx) * 2.2;
          const openS = !hasS && dz >  half - 5 - Math.cos(dx * 0.19 + p.gz) * 2.2;
          const openE = !hasE && dx >  half - 5 - Math.sin(dz * 0.23 + p.gz) * 2.2;
          const openW = !hasW && dx < -half + 5 + Math.cos(dz * 0.17 + p.gx) * 2.2;
          if (openN || openS || openE || openW) continue;

          const onPath = isOnBranch(dx, dz);
          batch.addBox('dirt', cx + dx, 2.05, cz + dz, STEP, 1.2, STEP);
          batch.addBox(onPath ? 'path' : 'grass', cx + dx, baseY - 0.1, cz + dz, STEP, 0.55, STEP);
        }
      }

      // If adjacent to the initial (0,0) village, bridge straight over its outer water rim!
      if (p.gx === 0 && p.gz === -1) {
        batch.addBox('cobble', 0, 2.85, -36, 5.2, 0.55, 8);
        batch.addBox('path', 0, 3.05, -26, 4.4, 0.35, 22);
      } else if (p.gx === 0 && p.gz === 1) {
        batch.addBox('cobble', 0, 2.85, 36, 5.2, 0.55, 8);
        batch.addBox('path', 0, 3.05, 25, 4.4, 0.35, 24);
      } else if (p.gx === 1 && p.gz === 0) {
        batch.addBox('cobble', 36, 2.85, 0, 8, 0.55, 5.2);
        batch.addBox('path', 25, 3.05, 0, 24, 0.35, 4.4);
      } else if (p.gx === -1 && p.gz === 0) {
        batch.addBox('cobble', -36, 2.85, 0, 8, 0.55, 5.2);
        batch.addBox('path', -25, 3.05, 0, 24, 0.35, 4.4);
      }

      // 2. Organic offset village square fountain + corner lamp posts
      const hx = cx + hubOx, hz = cz + hubOz;
      batch.addBox('cobble', hx, baseY + 0.08, hz, 8.5, 0.22, 8.5);
      batch.addBox('stone', hx, baseY + 0.32, hz, 2.8, 0.45, 2.8);
      batch.addBox('water', hx, baseY + 0.58, hz, 1.9, 0.14, 1.9);
      this.addLampPost(batch, hx - 4.8, baseY, hz - 4.8);
      this.addLampPost(batch, hx + 4.8, baseY, hz + 4.8);

      // 3. Interactive Jigsaw plots snapped facing the road (Nv.0 staked -> Nv.1..4 building!)
      const pDefs = layout.plots;
      for (const pd of pDefs) {
        const plv = Math.max(0, Math.min(4, Number(this.state?.buildings[pd.id]) || 0));
        if (plv === 0) {
          batch.addBox('cobble', pd.cx, baseY + 0.08, pd.cz, pd.w, 0.16, pd.d);
          const hw = pd.w * 0.5 - 0.4, hd = pd.d * 0.5 - 0.4;
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
            batch.addBox('log', pd.cx + sx * hw, baseY + 0.75, pd.cz + sz * hd, 0.42, 1.4, 0.42);
            batch.addBox('lantern', pd.cx + sx * hw, baseY + 1.55, pd.cz + sz * hd, 0.36, 0.36, 0.36);
          });
        } else if (pd.kind === 'farm') {
          this.bFarm(batch, pd.cx, baseY, pd.cz, plv, bc);
        } else if (pd.kind === 'windmill') {
          this.bWindmill(batch, pd.cx, baseY, pd.cz, plv, bc);
        } else if (pd.kind === 'inn') {
          this.bInn(batch, pd.cx, baseY, pd.cz, plv, bc);
        } else if (pd.kind === 'forge') {
          this.bForge(batch, pd.cx, baseY, pd.cz, plv, bc);
        } else if (pd.kind === 'library') {
          this.bLibrary(batch, pd.cx, baseY, pd.cz, plv, bc);
        } else {
          this.bHouse(batch, pd.cx, baseY, pd.cz, plv, bc, pd.facing || 'z+');
        }
      }

      // 4. Cozy Minecraft micro-props between buildings (hay bales, market stalls, flower beds)
      for (let m = 0; m < 4; m++) {
        const mx = cx + (rng() - 0.5) * 42;
        const mz = cz + (rng() - 0.5) * 42;
        if (Math.hypot(mx - hx, mz - hz) < 8 || isOnBranch(mx - cx, mz - cz)) continue;
        if (pDefs.some(pl => Math.hypot(mx - pl.cx, mz - pl.cz) < 8)) continue;
        if (m % 2 === 0 && (theme === 'farm' || rng() > 0.5)) {
          batch.addBox('hay', mx, baseY + 0.45, mz, 1.2, 0.9, 1.2);
          batch.addBox('hay', mx + 1.1, baseY + 0.45, mz + 0.2, 1.0, 0.9, 1.0);
        } else {
          batch.addBox('planks', mx, baseY + 0.55, mz, 2.2, 0.25, 1.4);
          batch.addBox('log', mx - 0.9, baseY + 0.3, mz - 0.5, 0.24, 0.6, 0.24);
          batch.addBox('log', mx + 0.9, baseY + 0.3, mz - 0.5, 0.24, 0.6, 0.24);
        }
      }

      // 5. Natural perimeter trees & flower tufts (never blocking roads!)
      for (let i = 0; i < 10; i++) {
        const tx = cx + (rng() - 0.5) * 56;
        const tz = cz + (rng() - 0.5) * 56;
        if (Math.hypot(tx - hx, tz - hz) < 9 || isOnBranch(tx - cx, tz - cz)) continue;
        if (pDefs.some(pl => Math.hypot(tx - pl.cx, tz - pl.cz) < 8.5)) continue;
        this.addTree(batch, tx, baseY, tz, bc.treeType, p.gx * 7 + p.gz * 13 + i);
      }
      for (let i = 0; i < 14; i++) {
        const fx = cx + (rng() - 0.5) * 52;
        const fz = cz + (rng() - 0.5) * 52;
        if (Math.hypot(fx - hx, fz - hz) < 7 || isOnBranch(fx - cx, fz - cz)) continue;
        batch.addBox(i % 2 === 0 ? 'flowerR' : 'flowerY', fx, baseY + 0.18, fz, 0.55, 0.36, 0.55);
      }
      const pGrp = batch.buildGroup();
      pGrp.userData = { cx, cz };
      grp.add(pGrp);
    }

    return grp;
  },

  expandAt(gx, gz) {
    const st = this.state;
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!st || !profile) return;
    const key = this.parcelKey(gx, gz);
    if ((gx === 0 && gz === 0) || st.parcels.some(p => this.parcelKey(p.gx, p.gz) === key)) return;

    const maxP = this.getMaxParcels();
    if (st.parcels.length >= maxP) {
      return window.Adilou.App.toast(`🏡 Ton royaume a atteint sa taille maximale (${maxP} parcelles) pour rester fluide !`);
    }
    const cost = this.getNextParcelCost(st.parcels.length);
    if (profile.coins < cost) return window.Adilou.App.toast(`Il manque ${cost - profile.coins} ☀️ pour agrandir !`);

    const rng = this.makeParcelRng(gx, gz);
    const theme = this.pickParcelTheme(gx, gz, rng);
    const labels = { farm: '🌾 Ferme', port: '⚓ Port', citadel: '🏰 Citadelle', grove: '🌸 Bosquet', village: '🏘️ Quartier' };

    profile.coins -= cost;
    const k = window.Adilou.Storage.getKingdom();
    if (!Array.isArray(k.parcels)) k.parcels = [];
    k.parcels.push({ gx, gz, theme });
    window.Adilou.Storage.save();

    st.parcels.push({ gx, gz, theme });
    // Start NW plot at Nv.1 so the new parcel feels alive immediately, leaving 3 empty lots to build!
    const starterPlotId = `p_${gx}_${gz}_nw`;
    if (!st.buildings[starterPlotId]) {
      st.buildings[starterPlotId] = 1;
      if (k.buildings) k.buildings[starterPlotId] = 1;
      else k.buildings = { [starterPlotId]: 1 };
      window.Adilou.Storage.save();
    }
    this.rebuildVillage();
    st.buildBounce = 1.0;
    st.fireworksQueue += 3;
    st.fireworkTimer = 0.05;
    const wx = gx * this.PARCEL_STEP, wz = gz * this.PARCEL_STEP;
    st.goalTargetX = wx * 0.65;
    st.goalTargetZ = wz * 0.65;
    st.goalDist = Math.max(st.goalDist, 76);
    this.spawnBurst(wx, 6, wz, ['#fde047', '#38bdf8', '#4ade80', '#f472b6'], 32);
    window.Adilou.App.launchConfetti();
    window.Adilou.App.updateHUD(true);
    window.Adilou.App.toast(`➕ Nouvelle parcelle : ${labels[theme] || theme} ! (−${cost} ☀️)`);
    this.renderUI();
  },

  rebuildAnimatedProps() {
    const st = this.state;
    if (!st) return;
    const oldProps = [st.windmillBlades, st.boatGroup, st.balloonGroup];
    oldProps.forEach(p => { if (p) { st.scene.remove(p); this.disposeGroup(p); } });
    st.windmillBlades = null; st.boatGroup = null; st.balloonGroup = null; st.beaconMesh = null;

    // 1. Rotating Windmill Blades (moulin >= 2)
    const mLv = st.buildings.moulin || 0;
    if (mLv >= 2) {
      const wg = new THREE.Group();
      const hub = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), st.mats.log);
      wg.add(hub);
      for (let i = 0; i < 4; i++) {
        const arm = new THREE.Group();
        arm.rotation.z = i * Math.PI * 0.5;
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.6, 0.24), st.mats.log);
        beam.position.y = 2.3;
        const sail = new THREE.Mesh(new THREE.BoxGeometry(1.15, 3.6, 0.12), st.mats.clothB);
        sail.position.set(0.65, 2.7, 0.08);
        arm.add(beam, sail);
        wg.add(arm);
      }
      wg.position.set(-20, 3 + 5.2 + mLv * 1.1, 6 + 2.45);
      st.scene.add(wg);
      st.windmillBlades = wg;
    }

    // 2. Bobbing Sailboat + Lighthouse Beam (port >= 1)
    const pLv = st.buildings.port || 0;
    if (pLv >= 1) {
      const bg = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 4.2), st.mats.planks);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.2, 3.4), st.mats.log);
      deck.position.y = 0.4;
      bg.add(hull, deck);
      if (pLv >= 2) {
        const mast = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.8, 0.24), st.mats.log);
        mast.position.y = 2.1;
        const sail = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.2, 0.16), st.mats.white);
        sail.position.set(0, 2.5, 0.3);
        const flag = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.1), st.mats.clothA);
        flag.position.set(0.55, 3.7, 0);
        bg.add(mast, sail, flag);
      }
      if (pLv >= 3) {
        const beam = new THREE.Mesh(
          new THREE.ConeGeometry(1.6, 12, 8, 1, true),
          new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.22, side: THREE.DoubleSide })
        );
        beam.rotation.z = Math.PI * 0.5;
        beam.position.set(6, 0, 0);
        const bWrap = new THREE.Group();
        bWrap.add(beam);
        bWrap.position.set(19, 4.3 + (pLv >= 4 ? 7 : 5) * 1.15 + 0.95, 19.4);
        st.scene.add(bWrap);
        st.beaconMesh = bWrap;
      }
      bg.position.set(27.5, 2.25, 24.5);
      st.scene.add(bg);
      st.boatGroup = bg;
    }

    // 3. Floating Hot-Air Balloon (tour_guet >= 3)
    if ((st.buildings.tour_guet || 0) >= 3) {
      const hg = new THREE.Group();
      const basket = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 1.3), st.mats.planks);
      basket.position.y = -2.8;
      const env = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.6, 3.4), st.mats.clothA);
      const band = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.1, 3.6), st.mats.clothB);
      hg.add(basket, env, band);
      hg.position.set(-12, 18.5, -24);
      st.scene.add(hg);
      st.balloonGroup = hg;
    }
  },

  applySeasonWeatherVisuals() {
    const st = this.state;
    if (!st) return;
    if (st.season === 'printemps') {
      st.wMat.color.set('#fbcfe8'); st.wMat.size = 0.72; st.wMat.opacity = 0.85;
    } else if (st.season === 'ete') {
      st.wMat.color.set('#fef08a'); st.wMat.size = 0.55; st.wMat.opacity = 0.65;
    } else if (st.season === 'automne') {
      st.wMat.color.set('#ea580c'); st.wMat.size = 0.80; st.wMat.opacity = 0.88;
    } else {
      st.wMat.color.set('#f8fafc'); st.wMat.size = 0.85; st.wMat.opacity = 0.92;
    }
  },

  // --------------------------------------------------------------------------
  // ARTICULATED 3D VOXEL NPC MESHES
  // --------------------------------------------------------------------------
  buildNpcMesh(def) {
    const g = new THREE.Group();
    const box = (w, h, d, col, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 }));
      m.position.set(x, y, z);
      m.castShadow = true;
      return m;
    };

    if (def.kind === 'human') {
      const legL = box(0.32, 0.78, 0.32, def.pants, -0.18, 0.39, 0);
      const legR = box(0.32, 0.78, 0.32, def.pants, 0.18, 0.39, 0);
      const body = box(0.68, 0.82, 0.42, def.tunic, 0, 1.15, 0);
      const armL = box(0.26, 0.72, 0.28, def.tunic, -0.48, 1.14, 0);
      const armR = box(0.26, 0.72, 0.28, def.tunic, 0.48, 1.14, 0);
      const head = box(0.62, 0.62, 0.62, def.skin, 0, 1.88, 0);
      const hair = box(0.66, 0.22, 0.66, def.hair, 0, 2.16, 0);
      const eyeL = box(0.1, 0.12, 0.06, '#1e293b', -0.14, 1.9, 0.32);
      const eyeR = box(0.1, 0.12, 0.06, '#1e293b', 0.14, 1.9, 0.32);
      g.add(legL, legR, body, armL, armR, head, hair, eyeL, eyeR);
      if (def.hat) g.add(box(0.76, 0.2, 0.76, def.hat, 0, 2.32, 0));
      g.userData = { legL, legR, armL, armR };
    } else if (def.kind === 'fox') {
      g.add(box(0.58, 0.52, 1.0, '#f97316', 0, 0.48, 0));
      g.add(box(0.62, 0.54, 0.6, '#f97316', 0, 0.82, 0.56));
      g.add(box(0.32, 0.24, 0.28, '#f8fafc', 0, 0.72, 0.88));
      g.add(box(0.18, 0.22, 0.14, '#ea580c', -0.2, 1.18, 0.56));
      g.add(box(0.18, 0.22, 0.14, '#ea580c', 0.2, 1.18, 0.56));
      g.add(box(0.28, 0.28, 0.65, '#f8fafc', 0, 0.58, -0.78));
    } else if (def.kind === 'sheep' || def.kind === 'dog' || def.kind === 'cat') {
      const sz = def.kind === 'sheep' ? 1.0 : 0.72;
      g.add(box(0.86 * sz, 0.68 * sz, 1.08 * sz, def.color || '#f1f5f9', 0, 0.6 * sz, 0));
      g.add(box(0.5 * sz, 0.46 * sz, 0.46 * sz, def.kind === 'sheep' ? '#44403c' : (def.color || '#d97706'), 0, 0.74 * sz, 0.65 * sz));
      for (const sx of [-0.26, 0.26]) for (const szp of [-0.32, 0.32]) g.add(box(0.18 * sz, 0.34 * sz, 0.18 * sz, '#44403c', sx * sz, 0.17 * sz, szp * sz));
    } else if (def.kind === 'chicken') {
      g.add(box(0.45, 0.45, 0.55, '#fef9c3', 0, 0.42, 0));
      g.add(box(0.32, 0.32, 0.32, '#fef9c3', 0, 0.78, 0.25));
      g.add(box(0.18, 0.12, 0.22, '#f97316', 0, 0.76, 0.45));
      g.add(box(0.1, 0.16, 0.18, '#dc2626', 0, 0.98, 0.25));
    } else {
      // Bird or Dragon
      const sc = def.kind === 'dragon' ? 2.1 : 1.0;
      g.add(box(0.52 * sc, 0.42 * sc, 0.76 * sc, def.color || '#f8fafc', 0, 0, 0));
      const wingL = box(0.9 * sc, 0.14 * sc, 0.4 * sc, def.color || '#f8fafc', -0.68 * sc, 0.12 * sc, 0);
      const wingR = box(0.9 * sc, 0.14 * sc, 0.4 * sc, def.color || '#f8fafc', 0.68 * sc, 0.12 * sc, 0);
      g.add(wingL, wingR);
      if (def.kind === 'dragon') g.add(box(0.6, 0.55, 0.65, '#f59e0b', 0, 0.25, 0.9));
      g.userData = { wingL, wingR };
    }
    return g;
  },

  syncNpcs(isInitial = false) {
    const st = this.state;
    if (!st) return;
    const unlocked = this.getUnlockedNpcRoster(st.buildings);
    const existing = new Set(st.npcs.map(n => n.id));
    for (const def of unlocked) {
      if (existing.has(def.id)) continue;
      const mesh = this.buildNpcMesh(def);
      st.npcGroup.add(mesh);
      if (def.kind === 'bird' || def.kind === 'dragon') {
        const npc = {
          ...def, mesh,
          orbitCx: def.id === 'hibou' ? 16 : (def.id === 'mouette' ? 24 : -14),
          orbitCz: def.id === 'hibou' ? -4 : (def.id === 'mouette' ? 24 : -24),
          orbitR: def.kind === 'dragon' ? 11 : 7,
          orbitA: Math.random() * Math.PI * 2,
          x: 0, y: 15, z: 0, jumpVel: 0, jumpY: 0
        };
        st.npcs.push(npc);
      } else {
        const n0 = this.ROAD_NODES[(st.npcs.length * 3) % this.ROAD_NODES.length];
        const nexts = this.ROAD_EDGES[n0.id] || [0];
        const target = this.ROAD_NODES[nexts[Math.floor(Math.random() * nexts.length)]];
        st.npcs.push({
          ...def, mesh,
          x: n0.x, y: n0.y, z: n0.z,
          laneOff: ((st.npcs.length % 3) - 1) * 0.45,
          nodeId: n0.id,
          targetNodeId: target.id,
          yaw: 0, walkPhase: Math.random() * 6,
          pauseTimer: isInitial ? Math.random() * 1.4 : 0.3,
          jumpVel: isInitial ? 0 : 5.0, jumpY: 0
        });
      }
    }
  },

  spawnBurst(cx, cy, cz, colors, count = 20) {
    const st = this.state;
    if (!st) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2.0 + Math.random() * 4.5;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.32, 0.32),
        new THREE.MeshBasicMaterial({ color: colors[i % colors.length] })
      );
      mesh.position.set(cx, cy, cz);
      st.scene.add(mesh);
      st.particles.push({
        mesh, vx: Math.cos(a) * spd, vy: 4 + Math.random() * 4.5, vz: Math.sin(a) * spd,
        life: 0.9 + Math.random() * 0.5, gravity: 10.5
      });
    }
  },

  // --------------------------------------------------------------------------
  // SIMULATION, DAY/NIGHT CYCLE & CAMERA
  // --------------------------------------------------------------------------
  getPhaseInfo(phase) {
    const p = ((phase % 1) + 1) % 1;
    if (p < 0.12 || p >= 0.92) return { label: 'Aube', emoji: '🌅', theme: 'sunset' };
    if (p < 0.42) return { label: 'Jour', emoji: '☀️', theme: 'day' };
    if (p < 0.62) return { label: 'Soir', emoji: '🌇', theme: 'sunset' };
    return { label: 'Nuit', emoji: '🌙', theme: 'night' };
  },

  updateSimulation(dt) {
    const st = this.state;

    // 1. Continuous Day/Night Cycle
    st.dayPhase = (st.dayPhase + dt / this.DAY_CYCLE_SECONDS) % 1.0;
    const info = this.getPhaseInfo(st.dayPhase);
    if (info.theme !== st.lastTheme || info.label !== st.lastPhaseLabel) {
      st.lastTheme = info.theme;
      st.lastPhaseLabel = info.label;
      st.timeMode = info.theme;
      const root = document.getElementById('kingdom-root');
      if (root) root.className = `kingdom-root theme-${info.theme}`;
      const tb = document.getElementById('k-time-btn');
      if (tb) tb.innerHTML = `${info.emoji} <span>${info.label}</span>`;
    }

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const ang = st.dayPhase * Math.PI * 2;
    const sh = Math.sin(ang);
    const dayAmt = clamp((sh + 0.18) / 0.55, 0, 1);
    const twiAmt = Math.max(0, 1 - Math.abs(sh) / 0.34);
    const nightAmt = clamp((-sh - 0.04) / 0.38, 0, 1);

    const skyCol = new THREE.Color('#0f1a38')
      .lerp(new THREE.Color('#78c7fa'), dayAmt)
      .lerp(new THREE.Color('#f28a57'), twiAmt * 0.85);
    st.scene.background = skyCol;
    st.scene.fog.color.copy(skyCol);

    st.sunLight.position.set(Math.cos(ang) * 55, Math.max(8, sh * 55), 18);
    st.sunLight.intensity = 0.25 + dayAmt * 0.95 + twiAmt * 0.25;
    st.sunLight.color.set('#fff6de').lerp(new THREE.Color('#ff9f68'), twiAmt * 0.75).lerp(new THREE.Color('#9db4e6'), nightAmt);
    st.hemi.intensity = 0.32 + dayAmt * 0.58;
    st.cloudMat.color.set('#334155').lerp(new THREE.Color('#ffffff'), dayAmt).lerp(new THREE.Color('#f7bfa3'), twiAmt * 0.7);
    st.starMat.opacity = nightAmt;

    // Glowing windows & warm lanterns turn on smoothly at dusk & night!
    const winGlow = clamp(nightAmt * 1.15 + twiAmt * 0.55, 0, 1.25);
    if (st.mats) {
      st.mats.window.emissiveIntensity = winGlow;
      st.mats.lantern.emissiveIntensity = 0.7 + nightAmt * 0.9;
    }
    st.nightPlazaLight.intensity = winGlow * 1.3;
    st.nightTownLight.intensity = winGlow * 1.2;

    // 3D orbiting Sun & Moon
    st.sunMesh.position.set(Math.cos(ang) * 58, 4 + sh * 42, -26);
    st.sunMesh.visible = sh > -0.15;
    st.moonMesh.position.set(-Math.cos(ang) * 58, 4 - sh * 42, -26);
    st.moonMesh.visible = sh < 0.15;

    // 2. Clouds, animated windmill, boat, beacon & balloon
    for (const c of st.clouds) {
      c.g.position.x += c.spd * dt;
      if (c.g.position.x > 62) c.g.position.x = -62;
    }
    if (st.windmillBlades) st.windmillBlades.rotation.z -= dt * 1.3;
    if (st.boatGroup) {
      st.boatGroup.position.y = 2.25 + Math.sin(st.t * 2.0) * 0.14;
      st.boatGroup.rotation.z = Math.sin(st.t * 1.5) * 0.04;
    }
    if (st.beaconMesh) {
      st.beaconMesh.rotation.y += dt * 1.2;
      st.beaconMesh.visible = true;
    }
    if (st.balloonGroup) {
      st.balloonGroup.position.y = 18.5 + Math.sin(st.t * 1.1) * 1.1;
      st.balloonGroup.rotation.y += dt * 0.18;
    }

    // 2b. Townscaper elastic bounce after building upgrade
    if (st.buildBounce > 0 && st.villageGroup) {
      st.buildBounce = Math.max(0, st.buildBounce - dt * 1.6);
      const bScale = 1 + Math.sin(st.buildBounce * Math.PI * 3) * 0.045 * st.buildBounce;
      st.villageGroup.scale.set(1, bScale, 1);
      if (st.buildBounce === 0) st.villageGroup.scale.set(1, 1, 1);
    }

    // 2c. Rainbow (daytime spring/summer) / Aurora shimmer (night winter/snow)
    if (st.rainbowGroup) {
      const showRb = (dayAmt > 0.25 && (st.season === 'printemps' || st.season === 'ete'));
      const showAu = (nightAmt > 0.25 && (st.season === 'hiver' || st.style === 'neige'));
      st.rainbowGroup.visible = showRb || showAu;
      st.rainbowGroup.position.y = showAu ? 14 + Math.sin(st.t * 0.8) * 1.4 : 6;
      st.rainbowGroup.children.forEach((m, idx) => {
        if (m.material) m.material.opacity = showAu ? (0.28 + 0.16 * Math.sin(st.t * 1.6 + idx)) : 0.32;
      });
    }

    // 2d. Fluttering banners
    if (st.banners) {
      for (const bn of st.banners) {
        bn.flag.rotation.y = Math.sin(st.t * 3.1 + bn.phase) * 0.22;
      }
    }

    // 2e. Night lantern glow & fireflies
    if (st.patrolLight && st.npcs.length > 0) {
      const lead = st.npcs.find(n => n.kind === 'human') || st.npcs[0];
      st.patrolLight.position.set(lead.x, lead.y + 3.2, lead.z);
      st.patrolLight.intensity = nightAmt * 2.2;
    }
    if (st.fireflies && st.ffGeo) {
      st.fireflies.material.opacity = Math.max(0, (nightAmt + twiAmt * 0.5) * 0.9);
      const fp = st.ffGeo.attributes.position.array;
      for (let i = 0; i < st.ffSeeds.length; i++) {
        const s = st.ffSeeds[i];
        fp[i * 3] += Math.sin(st.t * 1.1 + s) * dt * 0.6;
        fp[i * 3 + 1] = 3.2 + ((s * 2) % 4) + Math.sin(st.t * 2.0 + s) * 0.7;
      }
      st.ffGeo.attributes.position.needsUpdate = true;
    }

    // 2f. Scheduled fireworks cascade
    if (st.fireworksQueue > 0) {
      st.fireworkTimer -= dt;
      if (st.fireworkTimer <= 0) {
        st.fireworksQueue -= 1;
        st.fireworkTimer = 0.48;
        const fx = (Math.random() - 0.5) * 28;
        const fz = -8 + (Math.random() - 0.5) * 20;
        const fy = 15 + Math.random() * 8;
        this.spawnBurst(fx, fy, fz, ['#fde047', '#fb7185', '#38bdf8', '#4ade80', '#a855f7'], 28);
      }
    }

    // 2g. Active construction sites (3 voxel builders + scaffolding + dust + progress bar!)
    if (st.constructions && st.constructions.length > 0) {
      for (let i = st.constructions.length - 1; i >= 0; i--) {
        const job = st.constructions[i];
        job.elapsed += dt;
        job.dustTimer -= dt;
        const pct = Math.min(1, job.elapsed / job.duration);

        // Animate scaffolding rising gently & the 3 little builders hammering!
        if (job.scaffold) {
          job.scaffold.scale.y = 0.35 + pct * 0.65;
        }
        job.workers.forEach((w, wi) => {
          const ang = job.baseAngles[wi] + st.t * (1.2 + wi * 0.15);
          const wx = job.def.cx + Math.cos(ang) * job.radius;
          const wz = job.def.cz + Math.sin(ang) * job.radius;
          w.group.position.set(wx, job.def.baseY + 0.1 + Math.abs(Math.sin(st.t * 8 + wi)) * 0.35, wz);
          w.group.rotation.y = Math.atan2(job.def.cx - wx, job.def.cz - wz);
          if (w.hammerArm) w.hammerArm.rotation.x = -0.6 + Math.sin(st.t * 14 + wi * 2.1) * 1.15;
        });

        // Little puffs of sawdust / sparks while working
        if (job.dustTimer <= 0) {
          job.dustTimer = 0.38;
          this.spawnBurst(
            job.def.cx + (Math.random() - 0.5) * job.def.w * 0.7,
            job.def.baseY + 1.5 + pct * 3.5,
            job.def.cz + (Math.random() - 0.5) * job.def.d * 0.7,
            ['#e2e8f0', '#fde047', '#d6a56b'],
            5
          );
        }

        // Complete construction!
        if (job.elapsed >= job.duration) {
          st.scene.remove(job.group);
          this.disposeGroup(job.group);
          const barEl = st.buildBarEls.get(job.plotId);
          if (barEl) { barEl.remove(); st.buildBarEls.delete(job.plotId); }
          st.constructions.splice(i, 1);

          st.buildings[job.plotId] = job.nextLv;
          const prevNpcs = st.npcs.length;
          this.rebuildVillage();
          this.syncNpcs(false);
          st.buildBounce = 1.0;
          const added = st.npcs.length > prevNpcs ? st.npcs[st.npcs.length - 1] : null;
          this.spawnBurst(job.def.cx, job.def.baseY + 3 + job.nextLv * 1.2, job.def.cz, ['#fde047', '#fb923c', '#22d3ee', '#4ade80'], 32);
          window.Adilou.App.launchConfetti();
          this.renderUI();
          if (added) {
            this.interactNpc(added);
            window.Adilou.App.toast(`🎉 ${job.nextName} terminé par les ouvriers ! ${added.emoji} ${added.name} arrive !`);
          } else {
            window.Adilou.App.toast(`✨ ${job.nextName} (Nv.${job.nextLv}) terminé !`);
          }
          if (job.newlyUnlocked && job.newlyUnlocked.length > 0) {
            const stk = window.Adilou.Config.STICKERS.find(s => s.id === job.newlyUnlocked[0]);
            if (stk) setTimeout(() => window.Adilou.App.toast(`🏅 Autocollant : ${stk.emoji} ${stk.name} !`), 1200);
          }
        }
      }
    }

    // Distance culling for far parcels (smooth FPS on iPhone/iPad!)
    if (st.parcelGroups && st.parcelGroups.length > 0) {
      const maxCull = this.isMobileDevice() ? 150 : 230;
      for (const pg of st.parcelGroups) {
        const d = Math.hypot((pg.userData.cx || 0) - st.targetX, (pg.userData.cz || 0) - st.targetZ);
        pg.visible = d <= maxCull;
      }
    }

    // 3. Seasonal weather particles
    const wp = st.wGeo.attributes.position.array;
    const fallSpd = st.season === 'hiver' ? 2.4 : (st.season === 'automne' ? 1.5 : (st.season === 'printemps' ? 1.0 : -0.25));
    for (let i = 0; i < st.wData.length; i++) {
      const d = st.wData[i];
      wp[i * 3] += Math.sin(st.t * 0.9 + d.drift) * dt * (st.season === 'ete' ? 1.6 : 0.7);
      wp[i * 3 + 1] -= fallSpd * d.spd * dt;
      wp[i * 3 + 2] += Math.cos(st.t * 0.7 + d.drift) * dt * 0.5;
      if (wp[i * 3 + 1] < 2.2) wp[i * 3 + 1] = 22;
      if (wp[i * 3 + 1] > 23) wp[i * 3 + 1] = 3.5;
    }
    st.wGeo.attributes.position.needsUpdate = true;

    // 4. Keyboard camera pan (ZQSD / WASD / Arrows)
    const panSpd = 18 * dt;
    const fx = -Math.sin(st.yaw), fz = -Math.cos(st.yaw);
    const rx = Math.cos(st.yaw), rz = -Math.sin(st.yaw);
    if (st.keys.has('KeyW') || st.keys.has('KeyZ') || st.keys.has('ArrowUp')) { st.goalTargetX += fx * panSpd; st.goalTargetZ += fz * panSpd; }
    if (st.keys.has('KeyS') || st.keys.has('ArrowDown')) { st.goalTargetX -= fx * panSpd; st.goalTargetZ -= fz * panSpd; }
    if (st.keys.has('KeyA') || st.keys.has('KeyQ') || st.keys.has('ArrowLeft')) { st.goalTargetX -= rx * panSpd; st.goalTargetZ -= rz * panSpd; }
    if (st.keys.has('KeyD') || st.keys.has('ArrowRight')) { st.goalTargetX += rx * panSpd; st.goalTargetZ += rz * panSpd; }
    st.goalTargetX = clamp(st.goalTargetX, -82, 82);
    st.goalTargetZ = clamp(st.goalTargetZ, -82, 82);

    const kLerp = Math.min(1, dt * 6);
    st.targetX += (st.goalTargetX - st.targetX) * kLerp;
    st.targetY += (st.goalTargetY - st.targetY) * kLerp;
    st.targetZ += (st.goalTargetZ - st.targetZ) * kLerp;
    st.dist += (st.goalDist - st.dist) * kLerp;

    st.camera.position.set(
      st.targetX + Math.sin(st.yaw) * Math.cos(st.pitch) * st.dist,
      st.targetY + Math.sin(st.pitch) * st.dist,
      st.targetZ + Math.cos(st.yaw) * Math.cos(st.pitch) * st.dist
    );
    st.camera.lookAt(st.targetX, st.targetY, st.targetZ);

    // 5. Living NPCs walking roads & gathering gently
    for (const n of st.npcs) {
      if (n.jumpY > 0 || n.jumpVel > 0) {
        n.jumpY += n.jumpVel * dt;
        n.jumpVel -= 15 * dt;
        if (n.jumpY <= 0) { n.jumpY = 0; n.jumpVel = 0; }
      }
      if (n.kind === 'bird' || n.kind === 'dragon') {
        n.orbitA += (n.speed / n.orbitR) * dt;
        const nx = n.orbitCx + Math.cos(n.orbitA) * n.orbitR;
        const nz = n.orbitCz + Math.sin(n.orbitA) * n.orbitR;
        n.mesh.rotation.y = Math.atan2(nx - n.x, nz - n.z);
        n.x = nx; n.z = nz;
        n.y = (n.kind === 'dragon' ? 19.5 : 15) + Math.sin(st.t * 2 + n.orbitA) * 0.9;
        n.mesh.position.set(n.x, n.y + n.jumpY, n.z);
        if (n.mesh.userData.wingL) {
          const fl = Math.sin(st.t * (n.kind === 'dragon' ? 5 : 11)) * 0.45;
          n.mesh.userData.wingL.rotation.z = fl;
          n.mesh.userData.wingR.rotation.z = -fl;
        }
      } else {
        if (n.pauseTimer > 0) {
          n.pauseTimer -= dt;
        } else {
          const tn = this.ROAD_NODES[n.targetNodeId];
          if (tn) {
            const tx = tn.x + n.laneOff, tz = tn.z + n.laneOff;
            const dx = tx - n.x, dz = tz - n.z;
            const dist = Math.hypot(dx, dz);
            if (dist < 0.25) {
              n.x = tx; n.z = tz; n.y = tn.y;
              const prev = n.nodeId;
              n.nodeId = tn.id;
              const ns = this.ROAD_EDGES[tn.id] || [0];
              const opts = ns.length > 1 ? ns.filter(id => id !== prev) : ns;
              n.targetNodeId = opts[Math.floor(Math.random() * opts.length)];
              if (Math.random() < 0.32) n.pauseTimer = 1.0 + Math.random() * 2.2;
            } else {
              const step = Math.min(dist, n.speed * dt);
              n.x += (dx / dist) * step;
              n.z += (dz / dist) * step;
              n.y += (tn.y - n.y) * Math.min(1, dt * 6);
              n.yaw = Math.atan2(dx, dz);
              n.walkPhase += dt * n.speed * 5.2;
            }
          }
        }
        n.mesh.position.set(n.x, n.y - 0.3 + n.jumpY, n.z);
        n.mesh.rotation.y = n.yaw;
        if (n.mesh.userData.legL) {
          const sw = n.pauseTimer > 0 ? 0 : Math.sin(n.walkPhase) * 0.45;
          n.mesh.userData.legL.rotation.x = sw;
          n.mesh.userData.legR.rotation.x = -sw;
          n.mesh.userData.armL.rotation.x = -sw;
          n.mesh.userData.armR.rotation.x = sw;
        }
      }
    }

    // 5b. Smooth NPC-vs-NPC separation & NPC-vs-building/well collision push-out
    const groundNpcs = st.npcs.filter(n => n.kind !== 'bird' && n.kind !== 'dragon');
    const minSep = 1.65;
    for (let i = 0; i < groundNpcs.length; i++) {
      for (let j = i + 1; j < groundNpcs.length; j++) {
        const a = groundNpcs[i], b = groundNpcs[j];
        let dx = b.x - a.x, dz = b.z - a.z;
        let d = Math.hypot(dx, dz);
        if (d < 0.001) { dx = 0.01; dz = 0; d = 0.01; }
        if (d < minSep) {
          const push = (minSep - d) * 0.5 * Math.min(1, dt * 8);
          const nx = dx / d, nz = dz / d;
          a.x -= nx * push; a.z -= nz * push;
          b.x += nx * push; b.z += nz * push;
        }
      }
    }
    const solidPlots = this.getAllPlotDefs().filter(d => (st.buildings[d.id] || 0) >= 1 && d.id !== 'place');
    for (const n of groundNpcs) {
      // Keep out of the central village well
      const wd = Math.hypot(n.x, n.z);
      if (wd < 2.2) {
        const wx = wd > 0.01 ? n.x / wd : 1, wz = wd > 0.01 ? n.z / wd : 0;
        n.x = wx * 2.2; n.z = wz * 2.2;
      }
      // Push smoothly outside any built house/building AABB
      for (const pl of solidPlots) {
        const hw = pl.w * 0.5 + 0.65, hd = pl.d * 0.5 + 0.65;
        const dx = n.x - pl.cx, dz = n.z - pl.cz;
        if (Math.abs(dx) < hw && Math.abs(dz) < hd) {
          const ox = hw - Math.abs(dx), oz = hd - Math.abs(dz);
          if (ox < oz) n.x += dx >= 0 ? ox : -ox;
          else n.z += dz >= 0 ? oz : -oz;
        }
      }
      n.mesh.position.set(n.x, n.y - 0.3 + n.jumpY, n.z);
    }

    // 6. Chimney smoke & burst particles
    st.smokeTimer += dt;
    if (st.smokeTimer >= 0.55) {
      st.smokeTimer = 0;
      const emit = (x, y, z) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), new THREE.MeshBasicMaterial({ color: '#e2e8f0', transparent: true, opacity: 0.72 }));
        m.position.set(x, y, z);
        st.scene.add(m);
        st.particles.push({ mesh: m, vx: 0.35, vy: 1.5, vz: 0.1, life: 2.0, gravity: -0.05 });
      };
      if ((st.buildings.maison_sud || 0) >= 1) emit(0.5, 9.8, 17.2);
      if ((st.buildings.forge || 0) >= 1) emit(-11.7, 9.2, 19.2);
      if ((st.buildings.chateau || 0) >= 2) emit(2.8, 11.5, -18.5);
    }
    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        st.scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        st.particles.splice(i, 1);
        continue;
      }
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.vy -= p.gravity * dt;
    }

    // 7. Highlight wireframe box
    const hlId = st.selectedPlotId || st.hoveredPlotId;
    const hlDef = hlId ? window.Adilou.Config.getKingdomBuilding(hlId) : null;
    if (hlDef) {
      const lv = st.buildings[hlDef.id] || 0;
      const hh = lv === 0 ? 1.8 : 4.5 + lv * 1.8;
      st.hlBox.visible = true;
      st.hlBox.position.set(hlDef.cx, hlDef.baseY + hh * 0.5, hlDef.cz);
      st.hlBox.scale.set(hlDef.w + 0.6, hh, hlDef.d + 0.6);
      st.hlBox.material.color.set(hlId === st.selectedPlotId ? '#f59e0b' : '#fde047');
    } else {
      st.hlBox.visible = false;
    }

    if (st.bubble && performance.now() > st.bubble.until) {
      st.bubble = null;
      document.getElementById('kingdom-bubble')?.classList.add('hidden');
    }
  },

  // --------------------------------------------------------------------------
  // RAYCASTING, OVERLAYS, HARVESTS & QUESTS
  // --------------------------------------------------------------------------
  projectPoint(wx, wy, wz) {
    const st = this.state;
    const v = new THREE.Vector3(wx, wy, wz).project(st.camera);
    if (v.z < -1 || v.z > 1) return null;
    const rect = st.renderer.domElement.getBoundingClientRect();
    return { x: (v.x * 0.5 + 0.5) * rect.width, y: (-v.y * 0.5 + 0.5) * rect.height };
  },

  pickAt(clientX, clientY) {
    const st = this.state;
    const rect = st.renderer.domElement.getBoundingClientRect();
    const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    st.raycaster.setFromCamera(new THREE.Vector2(nx, ny), st.camera);
    const ray = st.raycaster.ray;

    // 1. Check NPCs first (generous tap radius)
    let bestNpc = null, bestD = Infinity;
    for (const n of st.npcs) {
      const center = new THREE.Vector3(n.x, n.y + (n.kind === 'human' ? 1.1 : 0.6) + n.jumpY, n.z);
      const rad = n.kind === 'dragon' ? 2.4 : 1.7;
      const distSq = ray.distanceSqToPoint(center);
      const t = ray.origin.distanceTo(center);
      if (distSq <= rad * rad && t < bestD) { bestD = t; bestNpc = n; }
    }
    if (bestNpc) return { type: 'npc', npc: bestNpc };

    // 2. Check plot boxes (initial village + all procedural parcel plots!)
    let bestPlot = null, bestT = Infinity;
    for (const def of this.getAllPlotDefs()) {
      const lv = st.buildings[def.id] || 0;
      const hh = lv === 0 ? 2.4 : 4.5 + lv * 2.0;
      const box = new THREE.Box3(
        new THREE.Vector3(def.cx - def.w * 0.5 - 0.5, def.baseY, def.cz - def.d * 0.5 - 0.5),
        new THREE.Vector3(def.cx + def.w * 0.5 + 0.5, def.baseY + hh, def.cz + def.d * 0.5 + 0.5)
      );
      const hitPt = new THREE.Vector3();
      if (ray.intersectBox(box, hitPt)) {
        const t = ray.origin.distanceTo(hitPt);
        if (t < bestT) { bestT = t; bestPlot = def; }
      }
    }
    if (bestPlot) return { type: 'plot', plot: bestPlot };
    return null;
  },

  isHarvestReady(plotId) {
    const def = window.Adilou.Config.getKingdomBuilding(plotId);
    if (!def || !def.producesCoins) return false;
    const lv = this.state?.buildings[plotId] || 0;
    if (lv < 1) return false;
    const k = window.Adilou.Storage.getKingdom();
    const last = (k.harvestAt && k.harvestAt[plotId]) || 0;
    return Date.now() - last >= this.HARVEST_COOLDOWN_MS;
  },

  updateProjectedOverlays() {
    const st = this.state;
    const profile = window.Adilou.Storage.getActiveProfile();
    const root = document.getElementById('kingdom-markers');
    if (!st || !profile || !root) return;

    const bubbleEl = document.getElementById('kingdom-bubble');
    if (st.bubble && bubbleEl) {
      const npc = st.npcs.find(n => n.id === st.bubble.npcId);
      if (npc) {
        const pt = this.projectPoint(npc.x, npc.y + (npc.kind === 'human' ? 2.8 : 1.8) + npc.jumpY, npc.z);
        if (pt && pt.x > -40 && pt.x < root.clientWidth + 40 && pt.y > 0 && pt.y < root.clientHeight) {
          bubbleEl.style.left = `${pt.x}px`; bubbleEl.style.top = `${pt.y}px`;
          bubbleEl.classList.remove('hidden');
        } else bubbleEl.classList.add('hidden');
      }
    }

    // Floating villager / companion name & job badges (inspired by Villager Names)
    for (const n of st.npcs) {
      let tag = st.npcTagEls.get(n.id);
      if (!st.showNpcTags) {
        if (tag) tag.style.display = 'none';
        continue;
      }
      if (!tag) {
        tag = document.createElement('button');
        tag.type = 'button';
        tag.className = 'k-npc-tag';
        tag.innerHTML = `${n.emoji} <span>${n.name}</span>`;
        tag.addEventListener('click', (e) => {
          e.stopPropagation();
          this.interactNpc(n);
        });
        root.appendChild(tag);
        st.npcTagEls.set(n.id, tag);
      }
      const pt = this.projectPoint(n.x, n.y + (n.kind === 'human' ? 2.5 : 1.5) + n.jumpY, n.z);
      if (pt && pt.x > 30 && pt.x < root.clientWidth - 30 && pt.y > 56 && pt.y < root.clientHeight - 28 && st.dist <= 62) {
        tag.style.display = 'inline-flex';
        tag.style.left = `${pt.x}px`;
        tag.style.top = `${pt.y}px`;
      } else {
        tag.style.display = 'none';
      }
    }

    // Direct circular "+" buttons at every unoccupied edge of the village (NO menu needed!)
    const maxParcels = this.getMaxParcels();
    const frontier = (st.parcels || []).length >= maxParcels ? [] : this.getFrontierCoords(st.parcels || []);
    const badgeCull = this.isMobileDevice() ? 115 : 175;
    const activeKeys = new Set(frontier.map(f => f.key));
    const nextCost = this.getNextParcelCost((st.parcels || []).length);

    for (const [key, el] of st.plusEls.entries()) {
      if (!activeKeys.has(key)) el.style.display = 'none';
    }
    for (const f of frontier) {
      let el = st.plusEls.get(f.key);
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'k-plus-btn';
        el.title = `Agrandir le village ici (${nextCost} ☀️)`;
        el.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); });
        el.addEventListener('click', (ev) => {
          ev.stopPropagation();
          this.expandAt(f.gx, f.gz);
        });
        root.appendChild(el);
        st.plusEls.set(f.key, el);
      }
      if (el.dataset.cost !== String(nextCost)) {
        el.dataset.cost = String(nextCost);
        el.title = `Agrandir le village ici (${nextCost} ☀️)`;
        el.innerHTML = `<span class="k-plus-icon">＋</span><small>${nextCost}☀️</small>`;
      }
      const wx = f.gx * this.PARCEL_STEP, wz = f.gz * this.PARCEL_STEP;
      const pt = this.projectPoint(wx, 5.2, wz);
      if (pt && pt.x > 34 && pt.x < root.clientWidth - 34 && pt.y > 68 && pt.y < root.clientHeight - 36) {
        el.style.display = 'inline-flex';
        const rx = `${Math.round(pt.x)}px`, ry = `${Math.round(pt.y)}px`;
        if (el.style.left !== rx) el.style.left = rx;
        if (el.style.top !== ry) el.style.top = ry;
      } else {
        el.style.display = 'none';
      }
    }

    // Floating construction progress bars above active builder sites
    for (const job of (st.constructions || [])) {
      let bEl = st.buildBarEls.get(job.plotId);
      if (!bEl) {
        bEl = document.createElement('div');
        bEl.className = 'k-build-progress';
        bEl.innerHTML = `<span class="kbp-lbl">👷 Construction…</span><div class="kbp-track"><div class="kbp-fill"></div></div>`;
        root.appendChild(bEl);
        st.buildBarEls.set(job.plotId, bEl);
      }
      const pct = Math.min(100, Math.round((job.elapsed / job.duration) * 100));
      const fill = bEl.querySelector('.kbp-fill');
      const lbl = bEl.querySelector('.kbp-lbl');
      if (fill) fill.style.width = `${pct}%`;
      if (lbl) lbl.textContent = `👷 ${pct}%`;
      const pt = this.projectPoint(job.def.cx, job.def.baseY + 6.5, job.def.cz);
      if (pt && pt.x > 30 && pt.x < root.clientWidth - 30 && pt.y > 60 && pt.y < root.clientHeight - 30) {
        bEl.style.display = 'flex';
        bEl.style.left = `${Math.round(pt.x)}px`;
        bEl.style.top = `${Math.round(pt.y)}px`;
      } else {
        bEl.style.display = 'none';
      }
    }

    for (const def of this.getAllPlotDefs()) {
      const lv = st.buildings[def.id] || 0;
      const harvest = !def.isParcelPlot && this.isHarvestReady(def.id);
      const next = lv < 4 ? def.levels[lv] : null;
      const ready = !!next && profile.coins >= next.cost && profile.stars >= next.minStars;

      // Harvestable gold coin bubble (+3 ☀️)
      let hEl = st.harvestEls.get(def.id);
      if (harvest) {
        if (!hEl) {
          hEl = document.createElement('button');
          hEl.type = 'button';
          hEl.className = 'k-harvest-badge';
          hEl.textContent = `☀️ +${this.HARVEST_AMOUNT}`;
          hEl.addEventListener('pointerdown', (e) => e.stopPropagation());
          hEl.addEventListener('click', (e) => {
            e.stopPropagation();
            window.Adilou.Storage.collectKingdomHarvest(def.id, this.HARVEST_AMOUNT);
            this.spawnBurst(def.cx, def.baseY + 5, def.cz, ['#fde047', '#fb923c', '#ffffff'], 16);
            window.Adilou.Audio.playSuccess();
            window.Adilou.App.updateHUD(true);
            window.Adilou.App.toast(`+${this.HARVEST_AMOUNT} ☀️ récoltés à ${def.name} !`);
            this.renderUI();
          });
          root.appendChild(hEl);
          st.harvestEls.set(def.id, hEl);
        }
        const pt = this.projectPoint(def.cx, def.baseY + 4.8 + lv * 1.4, def.cz);
        if (pt && pt.x > 24 && pt.x < root.clientWidth - 24 && pt.y > 60 && pt.y < root.clientHeight - 24) {
          hEl.style.display = 'inline-flex';
          const rx = `${Math.round(pt.x)}px`, ry = `${Math.round(pt.y)}px`;
          if (hEl.style.left !== rx) hEl.style.left = rx;
          if (hEl.style.top !== ry) hEl.style.top = ry;
        } else hEl.style.display = 'none';
      } else if (hEl) {
        hEl.style.display = 'none';
      }

      // Build/Upgrade pill badge (hide while workers are actively constructing this plot)
      const isBuilding = (st.constructions || []).some(j => j.plotId === def.id);
      let el = st.markerEls.get(def.id);
      if (!ready || harvest || isBuilding) {
        if (el) el.style.display = 'none';
        continue;
      }
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'k-plot-badge';
        el.addEventListener('pointerdown', (e) => e.stopPropagation());
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          this.performUpgrade(def.id);
        });
        root.appendChild(el);
        st.markerEls.set(def.id, el);
      }
      const txt = lv === 0 ? `＋ ${next.cost}☀️` : `⬆ ${next.cost}☀️`;
      if (el.textContent !== txt) el.textContent = txt;
      const pt = this.projectPoint(def.cx, def.baseY + (lv === 0 ? 2.4 : 4.5 + lv * 1.5), def.cz);
      const nearCam = Math.hypot(def.cx - st.targetX, def.cz - st.targetZ) <= badgeCull;
      if (nearCam && pt && pt.x > 28 && pt.x < root.clientWidth - 28 && pt.y > 60 && pt.y < root.clientHeight - 28) {
        el.style.display = 'inline-flex';
        const rx = `${Math.round(pt.x)}px`, ry = `${Math.round(pt.y)}px`;
        if (el.style.left !== rx) el.style.left = rx;
        if (el.style.top !== ry) el.style.top = ry;
      } else el.style.display = 'none';
    }
  },

  // --------------------------------------------------------------------------
  // UI ACTIONS: SELECT, UPGRADE, STYLES, SEASONS, QUESTS
  // --------------------------------------------------------------------------
  selectPlot(plotId) {
    const st = this.state;
    const def = this.findPlotDef(plotId);
    if (!st || !def) return;
    st.selectedPlotId = plotId;
    st.goalTargetX = def.cx;
    st.goalTargetY = def.baseY + 2.0;
    st.goalTargetZ = def.cz;
    st.goalDist = Math.min(st.goalDist, 32);
    this.renderInspector();
    if (st.drawerMode) this.renderDrawers();
    document.getElementById('k-hint')?.classList.add('hidden');
  },

  interactNpc(npc) {
    const st = this.state;
    if (!st || !npc) return;
    npc.jumpVel = 5.6;
    npc.pauseTimer = Math.max(npc.pauseTimer || 0, 2.2);
    const text = (npc.lines || ['Coucou !'])[Math.floor(Math.random() * (npc.lines || ['']).length)];
    st.bubble = { npcId: npc.id, name: npc.name, emoji: npc.emoji, text, until: performance.now() + 4500 };
    const el = document.getElementById('kingdom-bubble');
    if (el) {
      el.innerHTML = `<span class="kb-head">${npc.emoji} ${npc.name}</span><span class="kb-text">${text}</span>`;
      el.classList.remove('hidden');
    }
    this.spawnBurst(npc.x, npc.y + 1.8, npc.z, ['#fb7185', '#f472b6', '#fde047', '#ffffff'], 14);
    window.Adilou.Audio.playPop();
    window.Adilou.Audio.speak(text);
  },

  performUpgrade(plotId) {
    const st = this.state;
    const profile = window.Adilou.Storage.getActiveProfile();
    const def = this.findPlotDef(plotId);
    if (!st || !profile || !def) return;
    const curLv = st.buildings[plotId] || 0;
    if (curLv >= 4) return;
    const next = def.levels[curLv];
    if (profile.coins < next.cost) return window.Adilou.App.toast(`Il manque ${next.cost - profile.coins} ☀️ !`);
    if (profile.stars < next.minStars) return window.Adilou.App.toast(`Il faut ${next.minStars} ⭐ !`);

    const activeJob = (st.constructions || []).some(j => j.plotId === plotId);
    if (activeJob) return window.Adilou.App.toast('👷 Les ouvriers travaillent déjà ici !');

    const nextLv = curLv + 1;
    const npcCountAfter = this.getUnlockedNpcCount(Object.assign({}, st.buildings, { [plotId]: nextLv }));
    const { newlyUnlocked } = window.Adilou.Storage.upgradeKingdomBuilding(plotId, next.cost, nextLv, npcCountAfter);
    window.Adilou.App.updateHUD(true);

    // Spawn wooden scaffolding + 3 adorable voxel workers (hard hats + hammers!)
    const jobGroup = new THREE.Group();
    const scaffold = new THREE.Group();
    const woodMat = new THREE.MeshLambertMaterial({ color: '#a16207' });
    const plankMat = new THREE.MeshLambertMaterial({ color: '#d97706' });
    const hw = def.w * 0.52, hd = def.d * 0.52;
    const sh = 4.2 + nextLv * 1.4;
    [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd]].forEach(([ox, oz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.45, sh, 0.45), woodMat);
      post.position.set(def.cx + ox, def.baseY + sh / 2, def.cz + oz);
      scaffold.add(post);
    });
    for (let h = 2.0; h <= sh; h += 2.2) {
      const beamN = new THREE.Mesh(new THREE.BoxGeometry(def.w * 1.06, 0.28, 0.3), plankMat);
      beamN.position.set(def.cx, def.baseY + h, def.cz - hd);
      const beamS = beamN.clone(); beamS.position.z = def.cz + hd;
      const beamW = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.28, def.d * 1.06), plankMat);
      beamW.position.set(def.cx - hw, def.baseY + h, def.cz);
      const beamE = beamW.clone(); beamE.position.x = def.cx + hw;
      scaffold.add(beamN, beamS, beamW, beamE);
    }
    jobGroup.add(scaffold);

    const tunicCols = ['#0284c7', '#ea580c', '#16a34a'];
    const workers = [];
    for (let wi = 0; wi < 3; wi++) {
      const wg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.48), new THREE.MeshLambertMaterial({ color: tunicCols[wi] }));
      body.position.y = 1.05;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), new THREE.MeshLambertMaterial({ color: '#f5c7a9' }));
      head.position.y = 1.82;
      const hat = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.26, 0.74), new THREE.MeshLambertMaterial({ color: '#facc15' }));
      hat.position.y = 2.2;
      const legs = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.6, 0.42), new THREE.MeshLambertMaterial({ color: '#1e293b' }));
      legs.position.y = 0.3;
      const armPivot = new THREE.Group();
      armPivot.position.set(0.5, 1.35, 0);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.65, 0.24), new THREE.MeshLambertMaterial({ color: tunicCols[wi] }));
      arm.position.y = -0.25;
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 0.14), woodMat);
      handle.position.set(0, -0.5, 0.32); handle.rotation.x = Math.PI / 2;
      const headH = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.26, 0.26), new THREE.MeshLambertMaterial({ color: '#94a3b8' }));
      headH.position.set(0, -0.5, 0.72);
      armPivot.add(arm, handle, headH);
      wg.add(body, head, hat, legs, armPivot);
      jobGroup.add(wg);
      workers.push({ group: wg, hammerArm: armPivot });
    }
    st.scene.add(jobGroup);

    st.constructions.push({
      plotId, def, nextLv, nextName: next.name, newlyUnlocked,
      group: jobGroup, scaffold, workers,
      baseAngles: [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3],
      radius: Math.max(def.w, def.d) * 0.56 + 1.2,
      elapsed: 0, duration: 4.5, dustTimer: 0.1
    });
    st.selectedPlotId = null;
    this.renderInspector();
    window.Adilou.App.toast(`👷 Les ouvriers construisent « ${next.name} »…`);
  },

  cycleTimeMode() {
    const st = this.state;
    if (!st) return;
    const stops = [0.25, 0.50, 0.78, 0.02];
    let best = 0;
    for (let i = 0; i < stops.length; i++) {
      if (Math.abs(st.dayPhase - stops[i]) < Math.abs(st.dayPhase - stops[best])) best = i;
    }
    st.dayPhase = stops[(best + 1) % stops.length];
    const info = this.getPhaseInfo(st.dayPhase);
    st.timeMode = info.theme; st.lastTheme = info.theme; st.lastPhaseLabel = info.label;
    window.Adilou.Storage.setKingdomTimeMode(info.theme);
    const root = document.getElementById('kingdom-root');
    if (root) root.className = `kingdom-root theme-${info.theme}`;
    const tb = document.getElementById('k-time-btn');
    if (tb) tb.innerHTML = `${info.emoji} <span>${info.label}</span>`;
    window.Adilou.Audio.playClick();
  },

  selectStyle(styleId) {
    const st = this.state;
    const def = window.Adilou.Config.getKingdomStyle(styleId);
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!st || !def || !profile) return;
    const owned = st.unlockedStyles.includes(styleId);
    if (!owned && profile.coins < def.price) {
      window.Adilou.App.toast(`Il manque ${def.price - profile.coins} ☀️ pour débloquer ${def.name} !`);
      return;
    }
    const { unlockedNow } = window.Adilou.Storage.unlockAndSelectKingdomStyle(styleId, def.price);
    st.style = styleId;
    if (!st.unlockedStyles.includes(styleId)) st.unlockedStyles.push(styleId);
    this.rebuildVillage();
    window.Adilou.App.updateHUD(unlockedNow);
    if (unlockedNow) {
      window.Adilou.Audio.playFanfare();
      window.Adilou.App.launchConfetti();
      window.Adilou.App.toast(`🎨 Nouveau style débloqué : ${def.emoji} ${def.name} !`);
    } else {
      window.Adilou.Audio.playPop();
      window.Adilou.App.toast(`Style appliqué : ${def.emoji} ${def.name}`);
    }
    this.renderUI();
  },

  selectSeason(seasonId) {
    const st = this.state;
    if (!st) return;
    st.season = seasonId;
    window.Adilou.Storage.setKingdomSeason(seasonId);
    this.rebuildVillage();
    this.applySeasonWeatherVisuals();
    window.Adilou.Audio.playPop();
    const sDef = window.Adilou.Config.getKingdomSeason(seasonId);
    window.Adilou.App.toast(`${sDef.emoji} Saison : ${sDef.name} !`);
    this.renderDrawers();
  },

  renderQuestBanner() {
    const st = this.state;
    const el = document.getElementById('k-quest-banner');
    if (!st || !el) return;
    const claimed = window.Adilou.Storage.getKingdom().claimedQuests || [];
    const active = this.QUESTS.find(q => !claimed.includes(q.id));
    if (!active) { el.classList.add('hidden'); return; }
    const done = active.check(st.buildings);
    el.className = `k-quest-banner ${done ? 'done' : ''}`;
    el.innerHTML = `<span>${active.emoji}</span> <span>${active.text}</span> <span class="kq-pill">${done ? `🎁 Réclamer +${active.reward}☀️` : `+${active.reward}☀️`}</span>`;
    el.onclick = () => {
      if (done) {
        if (window.Adilou.Storage.claimKingdomQuest(active.id, active.reward)) {
          window.Adilou.Audio.playFanfare();
          window.Adilou.App.launchConfetti();
          window.Adilou.App.updateHUD(true);
          window.Adilou.App.toast(`🎉 Mission réussie : +${active.reward} ☀️ !`);
          this.renderUI();
        }
      } else {
        this.selectPlot(active.plotId);
      }
    };
  },

  renderUI() {
    const st = this.state;
    if (!st) return;
    const totals = this.getTotals(st.buildings);
    const rank = window.Adilou.Config.getKingdomRank(totals.totalLevels);
    const npcCount = this.getUnlockedNpcCount(st.buildings);
    const rp = document.getElementById('k-rank-pill');
    if (rp) rp.innerHTML = `<span>${rank.emoji}</span> <strong>${rank.name}</strong> <span class="kr-sep">•</span> <span>${totals.totalLevels}/${totals.maxLevels}</span> <span class="kr-sep">•</span> <span>👥 ${npcCount}</span>`;
    const tb = document.getElementById('k-time-btn');
    if (tb) {
      const info = this.getPhaseInfo(st.dayPhase);
      st.lastTheme = info.theme; st.lastPhaseLabel = info.label;
      tb.innerHTML = `${info.emoji} <span>${info.label}</span>`;
    }
    this.renderQuestBanner();
    this.renderInspector();
    this.renderDrawers();
  },

  renderInspector() {
    const st = this.state;
    const el = document.getElementById('k-inspector');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!st || !el || !profile) return;
    if (!st.selectedPlotId) { el.classList.add('hidden'); return; }
    const def = this.findPlotDef(st.selectedPlotId);
    if (!def) { el.classList.add('hidden'); return; }
    const curLv = st.buildings[def.id] || 0;
    const next = curLv < 4 ? def.levels[curLv] : null;
    const curTitle = curLv > 0 ? def.levels[curLv - 1].name : 'Parcelle libre';
    const pips = [1, 2, 3, 4].map(i => `<span class="ki-pip ${i <= curLv ? 'on' : ''}"></span>`).join('');
    let actHtml = `<div class="ki-max-badge">🏆 Niveau Maximum atteint !</div>`;
    if (next) {
      const hasCoins = profile.coins >= next.cost, hasStars = profile.stars >= next.minStars;
      const can = hasCoins && hasStars;
      const reqs = [`<span class="ki-req ${hasCoins ? 'ok' : 'no'}">${next.cost} ☀️</span>`];
      if (next.minStars > 0) reqs.push(`<span class="ki-req ${hasStars ? 'ok' : 'no'}">${next.minStars} ⭐</span>`);
      actHtml = `
        <div class="ki-next">
          <div class="ki-next-title">${curLv === 0 ? 'Construire' : 'Améliorer'} : <strong>${next.name}</strong></div>
          <div class="ki-next-perk">✨ Débloque : ${next.unlocksNpc}</div>
          <div class="ki-reqs">${reqs.join('')}</div>
          <button type="button" class="btn ${can ? 'btn-green' : 'btn-cream'} ki-upgrade-btn" id="ki-upgrade-btn" ${can ? '' : 'disabled'}>
            ${curLv === 0 ? '🔨 Construire' : `⬆️ Améliorer Nv.${curLv + 1}`} (${next.cost} ☀️)
          </button>
          ${!hasStars ? `<div class="ki-lock-msg">Gagne encore ${next.minStars - profile.stars} ⭐ dans les exercices !</div>` : ''}
        </div>`;
    }
    el.innerHTML = `
      <button type="button" class="ki-close" id="ki-close-btn" aria-label="Fermer">✕</button>
      <div class="ki-head"><span class="ki-emoji">${def.emoji}</span><div><div class="ki-cat">${def.category}</div><h3 class="ki-name">${def.name}</h3><div class="ki-sub">${curTitle} • Nv.${curLv}/4</div></div></div>
      <div class="ki-pips">${pips}</div>
      <p class="ki-desc">${def.desc}</p>${actHtml}`;
    el.classList.remove('hidden');
    document.getElementById('ki-close-btn')?.addEventListener('click', () => { st.selectedPlotId = null; el.classList.add('hidden'); this.renderDrawers(); });
    document.getElementById('ki-upgrade-btn')?.addEventListener('click', () => this.performUpgrade(def.id));
  },

  renderDrawers() {
    const st = this.state;
    const profile = window.Adilou.Storage.getActiveProfile();
    const bEl = document.getElementById('k-drawer');
    const sEl = document.getElementById('k-styles-drawer');
    if (!st || !profile || !bEl || !sEl) return;

    bEl.classList.toggle('hidden', st.drawerMode !== 'buildings');
    sEl.classList.toggle('hidden', st.drawerMode !== 'styles');

    if (st.drawerMode === 'buildings') {
      bEl.innerHTML = `
        <div class="kd-head"><strong>🏗️ Mes 14 bâtiments</strong><button type="button" class="ki-close" id="kd-close-btn">✕</button></div>
        <div class="kd-list">${window.Adilou.Config.KINGDOM_BUILDINGS.map(def => {
          const lv = st.buildings[def.id] || 0;
          const next = lv < 4 ? def.levels[lv] : null;
          const ready = !!next && profile.coins >= next.cost && profile.stars >= next.minStars;
          const status = !next ? 'MAX' : `${next.cost}☀️${next.minStars > 0 ? ` ${next.minStars}⭐` : ''}`;
          return `<button type="button" class="kd-row ${st.selectedPlotId === def.id ? 'sel' : ''} ${ready ? 'ready' : ''}" data-kd-plot="${def.id}">
            <span class="kd-emoji">${def.emoji}</span>
            <span class="kd-info"><span class="kd-title">${def.name}</span><span class="kd-lv">Nv.${lv}/4 ${lv > 0 ? def.levels[lv - 1].name : 'Libre'}</span></span>
            <span class="kd-cost ${ready ? 'ok' : ''}">${status}</span></button>`;
        }).join('')}</div>`;
      document.getElementById('kd-close-btn')?.addEventListener('click', () => { st.drawerMode = null; this.renderDrawers(); });
      bEl.querySelectorAll('[data-kd-plot]').forEach(btn => btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        this.selectPlot(btn.dataset.kdPlot);
        if (window.innerWidth <= 840) { st.drawerMode = null; this.renderDrawers(); }
      }));
    }

    if (st.drawerMode === 'styles') {
      sEl.innerHTML = `
        <div class="kd-head"><strong>🎨 Styles &amp; Saisons</strong><button type="button" class="ki-close" id="ks-close-btn">✕</button></div>
        <div class="kd-list">
          <div class="ks-section-title">🌤️ Saison du village</div>
          <div class="k-season-grid">${window.Adilou.Config.KINGDOM_SEASONS.map(s => `
            <button type="button" class="k-season-btn ${st.season === s.id ? 'active' : ''}" data-ks-season="${s.id}">
              <span>${s.emoji}</span><strong>${s.name}</strong>
            </button>`).join('')}</div>
          <div class="ks-section-title" style="margin-top:8px;">🏘️ Style de village Minecraft</div>
          ${window.Adilou.Config.KINGDOM_STYLES.map(sy => {
            const owned = st.unlockedStyles.includes(sy.id);
            const active = st.style === sy.id;
            const canBuy = owned || profile.coins >= sy.price;
            return `<button type="button" class="kd-row k-style-card ${active ? 'sel' : ''} ${!owned && canBuy ? 'ready' : ''}" data-ks-style="${sy.id}">
              <span class="kd-emoji">${sy.emoji}</span>
              <span class="kd-info"><span class="kd-title">${sy.name}</span><span class="kd-lv">${sy.desc}</span></span>
              <span class="kd-cost ${active ? 'ok' : (owned ? '' : (canBuy ? 'ok' : ''))}">${active ? 'Actif' : (owned ? 'Mettre' : `${sy.price}☀️`)}</span>
            </button>`;
          }).join('')}
        </div>`;
      document.getElementById('ks-close-btn')?.addEventListener('click', () => { st.drawerMode = null; this.renderDrawers(); });
      sEl.querySelectorAll('[data-ks-season]').forEach(btn => btn.addEventListener('click', () => this.selectSeason(btn.dataset.ksSeason)));
      sEl.querySelectorAll('[data-ks-style]').forEach(btn => btn.addEventListener('click', () => this.selectStyle(btn.dataset.ksStyle)));
    }
  },

  bindControls() {
    const st = this.state;
    const canvas = st.renderer.domElement;

    document.getElementById('k-back-btn')?.addEventListener('click', () => { window.Adilou.Audio.playClick(); window.Adilou.Village.open(); });
    document.getElementById('k-time-btn')?.addEventListener('click', () => this.cycleTimeMode());
    document.getElementById('k-fireworks-btn')?.addEventListener('click', () => {
      const profile = window.Adilou.Storage.getActiveProfile();
      if (!profile) return;
      if ((profile.tokens || 0) < 1) {
        window.Adilou.App.toast('Gagne des 🎟️ Jetons dans les exercices pour lancer un feu d’artifice !');
        return;
      }
      profile.tokens -= 1;
      window.Adilou.Storage.save();
      window.Adilou.App.updateHUD(true);
      st.fireworksQueue += 6;
      st.fireworkTimer = 0.05;
      window.Adilou.App.toast('🎆 Feu d’artifice lancé ! (−1 🎟️)');
    });
    document.getElementById('k-tags-btn')?.addEventListener('click', () => {
      st.showNpcTags = !st.showNpcTags;
      window.Adilou.App.toast(st.showNpcTags ? '🏷️ Noms des villageois affichés' : '🏷️ Noms masqués');
    });
    document.getElementById('k-photo-btn')?.addEventListener('click', () => {
      try {
        const url = st.renderer.domElement.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = url;
        link.download = 'mon_royaume_adilou.png';
        link.click();
        window.Adilou.App.toast('📸 Carte postale enregistrée !');
      } catch (_) {
        window.Adilou.App.toast('Capture photo indisponible sur ce navigateur.');
      }
    });
    document.getElementById('k-walk-btn')?.addEventListener('click', () => {
      st.walkMode = !st.walkMode;
      const btn = document.getElementById('k-walk-btn');
      if (btn) btn.classList.toggle('active', st.walkMode);
      if (st.walkMode) {
        st.pitch = 0.22; st.goalDist = 14; st.goalTargetY = 2.6;
        window.Adilou.App.toast('🚶 Visite au sol ! Utilise ZQSD / flèches ou glisse pour explorer.');
      } else {
        st.pitch = 0.54; st.goalDist = 48; st.goalTargetY = 3.5;
      }
    });
    document.getElementById('k-list-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      st.drawerMode = st.drawerMode === 'buildings' ? null : 'buildings';
      this.renderDrawers();
    });
    document.getElementById('k-styles-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      st.drawerMode = st.drawerMode === 'styles' ? null : 'styles';
      this.renderDrawers();
    });
    document.getElementById('k-zoom-in')?.addEventListener('click', () => { st.goalDist = Math.max(12, st.goalDist - 8); });
    document.getElementById('k-zoom-out')?.addEventListener('click', () => { st.goalDist = Math.min(155, st.goalDist + 10); });
    document.getElementById('k-cam-reset')?.addEventListener('click', () => {
      st.walkMode = false;
      document.getElementById('k-walk-btn')?.classList.remove('active');
      st.yaw = 0.68; st.pitch = 0.54; st.goalDist = 48;
      st.goalTargetX = 0; st.goalTargetY = 3.5; st.goalTargetZ = -2;
      st.selectedPlotId = null; this.renderInspector();
    });

    const panBy = (dx, dy, scaleMult = 0.002) => {
      const sc = st.dist * scaleMult;
      const rx = Math.cos(st.yaw), rz = -Math.sin(st.yaw);
      const fx = -Math.sin(st.yaw), fz = -Math.cos(st.yaw);
      st.goalTargetX -= (rx * dx - fx * dy) * sc;
      st.goalTargetZ -= (rz * dx - fz * dy) * sc;
    };

    const onDown = (e) => {
      canvas.setPointerCapture?.(e.pointerId);
      st.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (st.pointers.size === 1) {
        st.dragMoved = false;
        st.isPanDrag = (e.button === 2 || e.shiftKey || st.walkMode);
        st.dragStartX = e.clientX; st.dragStartY = e.clientY;
        st.lastDragX = e.clientX; st.lastDragY = e.clientY;
      } else if (st.pointers.size === 2) {
        const pts = Array.from(st.pointers.values());
        st.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        st.pinchCx = (pts[0].x + pts[1].x) * 0.5;
        st.pinchCy = (pts[0].y + pts[1].y) * 0.5;
        st.dragMoved = true;
      }
    };
    const onMove = (e) => {
      if (st.pointers.has(e.pointerId)) {
        st.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (st.pointers.size === 2) {
          const pts = Array.from(st.pointers.values());
          const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          const cx = (pts[0].x + pts[1].x) * 0.5;
          const cy = (pts[0].y + pts[1].y) * 0.5;
          if (st.pinchDist > 0) {
            st.goalDist = Math.max(12, Math.min(155, st.goalDist - (d - st.pinchDist) * 0.14));
          }
          if (st.pinchCx || st.pinchCy) {
            panBy(cx - st.pinchCx, cy - st.pinchCy, 0.0022);
          }
          st.pinchDist = d;
          st.pinchCx = cx;
          st.pinchCy = cy;
          return;
        }
        const dx = e.clientX - st.lastDragX, dy = e.clientY - st.lastDragY;
        st.lastDragX = e.clientX; st.lastDragY = e.clientY;
        if (Math.hypot(e.clientX - st.dragStartX, e.clientY - st.dragStartY) > 6) st.dragMoved = true;
        if (st.isPanDrag) {
          panBy(dx, dy, 0.002);
        } else {
          st.yaw -= dx * 0.007;
          st.pitch = Math.max(0.22, Math.min(1.24, st.pitch + dy * 0.006));
        }
      } else if (e.pointerType === 'mouse') {
        const hit = this.pickAt(e.clientX, e.clientY);
        st.hoveredPlotId = hit && hit.type === 'plot' ? hit.plot.id : null;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
      }
    };
    const onUp = (e) => {
      const click = st.pointers.size === 1 && !st.dragMoved && e.button !== 2;
      st.pointers.delete(e.pointerId);
      if (st.pointers.size < 2) { st.pinchDist = 0; st.pinchCx = 0; st.pinchCy = 0; }
      if (st.pointers.size === 1) {
        const rem = Array.from(st.pointers.values())[0];
        st.lastDragX = rem.x; st.lastDragY = rem.y;
      }
      if (click) {
        const hit = this.pickAt(e.clientX, e.clientY);
        if (hit && hit.type === 'npc') this.interactNpc(hit.npc);
        else if (hit && hit.type === 'plot') { window.Adilou.Audio.playClick(); this.selectPlot(hit.plot.id); }
        else if (st.selectedPlotId) { st.selectedPlotId = null; this.renderInspector(); }
      }
    };
    const preventTouchZoom = (e) => { if (e.touches && e.touches.length >= 2) e.preventDefault(); };
    canvas.addEventListener('touchstart', preventTouchZoom, { passive: false });
    canvas.addEventListener('touchmove', preventTouchZoom, { passive: false });
    this.cleanupFns.push(() => {
      canvas.removeEventListener('touchstart', preventTouchZoom);
      canvas.removeEventListener('touchmove', preventTouchZoom);
    });
    const onWheel = (e) => { e.preventDefault(); st.goalDist = Math.max(18, Math.min(72, st.goalDist + e.deltaY * 0.032)); };
    const onCtx = (e) => e.preventDefault();
    const onKeyDown = (e) => st.keys.add(e.code);
    const onKeyUp = (e) => st.keys.delete(e.code);

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('contextmenu', onCtx);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    this.cleanupFns.push(() => {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('contextmenu', onCtx);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    });
  }
};

window.Adilou.Garden = window.Adilou.Kingdom;
