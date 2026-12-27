window.Adilou = window.Adilou || {};

window.Adilou.Kingdom = {
  W: 40,
  H: 24,
  D: 40,
  DAY_CYCLE_SECONDS: 120, // 2-minute continuous dawn -> day -> dusk -> night cycle

  // 16 living voxel NPCs (villagers + animals + flying companions)
  NPC_ROSTER: [
    // Starters (unlocked by chateau lv 1 — village feels alive immediately!)
    {
      id: 'adilou', name: 'Adilou', role: 'Mascotte', emoji: '🦊', kind: 'fox',
      reqPlot: 'chateau', reqLv: 1, speed: 2.35, color: '#f97316',
      lines: [
        'Coucou ! Quel beau village tu construis !',
        'Clique sur une parcelle vide pour bâtir une maison.',
        'Plus tu gagnes d’étoiles ⭐, plus tu débloques de merveilles !'
      ]
    },
    {
      id: 'lucas', name: 'Maire Lucas', role: 'Maire', emoji: '🧑‍💼', kind: 'human',
      reqPlot: 'chateau', reqLv: 1, speed: 1.45,
      skin: '#f6c8a8', hair: '#5c3a21', tunic: '#2563eb', pants: '#1e293b', hat: '#eab308',
      lines: [
        'Bienvenue dans ton Royaume Voxel !',
        'Dépense tes soleils ☀️ pour agrandir notre bourg.',
        'Chaque bâtiment amélioré attire de nouveaux amis !'
      ]
    },
    {
      id: 'zoe', name: 'Zoé', role: 'Fleuriste', emoji: '🧑‍🌾', kind: 'human',
      reqPlot: 'place', reqLv: 1, speed: 1.5,
      skin: '#f3c19d', hair: '#d97706', tunic: '#ec4899', pants: '#475569',
      lines: [
        'La place centrale est si joyeuse aujourd’hui !',
        'J’adore arroser les fleurs près du puits.'
      ]
    },
    {
      id: 'filou', name: 'Filou', role: 'Chiot', emoji: '🐶', kind: 'dog',
      reqPlot: 'place', reqLv: 2, speed: 2.5, color: '#d97706',
      lines: ['Ouaf ouaf ! Quelle belle fontaine !', 'Wouf ! On joue à cache-cache ?']
    },
    {
      id: 'maya', name: 'Maya', role: 'Exploratrice', emoji: '🧭', kind: 'human',
      reqPlot: 'maison_nord', reqLv: 1, speed: 1.6,
      skin: '#d99e75', hair: '#292524', tunic: '#16a34a', pants: '#78350f', hat: '#a16207',
      lines: [
        'Merci pour ma nouvelle maison au nord !',
        'J’ai aperçu des nuages tout blancs au-dessus de la colline.'
      ]
    },
    {
      id: 'moustache', name: 'Moustache', role: 'Chaton', emoji: '🐱', kind: 'cat',
      reqPlot: 'maison_nord', reqLv: 2, speed: 2.1, color: '#f8fafc',
      lines: ['Miaou ! Cette maison à colombages est toute douce.', 'Ronron... il fait bon au soleil !']
    },
    {
      id: 'leo', name: 'Léo', role: 'Boulanger', emoji: '🥖', kind: 'human',
      reqPlot: 'maison_sud', reqLv: 1, speed: 1.4,
      skin: '#f6c8a8', hair: '#7c2d12', tunic: '#f8fafc', pants: '#334155', hat: '#ffffff',
      lines: [
        'Mes croissants chauds sortent tout juste du four !',
        'Une odeur de pain frais flotte dans la rue.'
      ]
    },
    {
      id: 'clara', name: 'Clara', role: 'Lectrice', emoji: '📚', kind: 'human',
      reqPlot: 'bibliotheque', reqLv: 1, speed: 1.35,
      skin: '#e8b691', hair: '#451a03', tunic: '#dc2626', pants: '#1e293b',
      lines: [
        'Chaque exercice de Français remplit nos étagères !',
        'Connais-tu l’histoire du renard savant ?'
      ]
    },
    {
      id: 'hibou', name: 'Hibou Sage', role: 'Gardien', emoji: '🦉', kind: 'bird',
      reqPlot: 'bibliotheque', reqLv: 3, speed: 2.8, color: '#92400e',
      lines: ['Hou hou ! Quelle splendide Tour des Contes !', 'De là-haut, tout le village brille !']
    },
    {
      id: 'theo', name: 'Théo', role: 'Astronome', emoji: '🔭', kind: 'human',
      reqPlot: 'observatoire', reqLv: 1, speed: 1.4,
      skin: '#f5c7a9', hair: '#1e293b', tunic: '#4f46e5', pants: '#0f172a', hat: '#312e81',
      lines: [
        'Regarde le ciel ce soir : les étoiles brillent fort !',
        'Les Maths nous aident à calculer la trajectoire des planètes.'
      ]
    },
    {
      id: 'noe', name: 'Noé', role: 'Meunier', emoji: '🌾', kind: 'human',
      reqPlot: 'moulin', reqLv: 1, speed: 1.35,
      skin: '#efc09b', hair: '#ca8a04', tunic: '#b45309', pants: '#365314',
      lines: [
        'Le vent souffle bien : notre moulin tourne à merveille !',
        'Merci de faire vivre ce joli coin du village.'
      ]
    },
    {
      id: 'mouton1', name: 'Nuage', role: 'Mouton', emoji: '🐑', kind: 'sheep',
      reqPlot: 'moulin', reqLv: 1, speed: 1.05, color: '#f1f5f9',
      lines: ['Bêêê ! L’herbe est bien verte ici !', 'Bêê ! J’adore le moulin !']
    },
    {
      id: 'mouton2', name: 'Coton', role: 'Mouton', emoji: '🐑', kind: 'sheep',
      reqPlot: 'moulin', reqLv: 2, speed: 0.95, color: '#e2e8f0',
      lines: ['Bêêê ! On regarde les ailes tourner ?', 'Bêêê ! Bonjour champion !']
    },
    {
      id: 'jade', name: 'Jade', role: 'Botaniste', emoji: '🌿', kind: 'human',
      reqPlot: 'serre', reqLv: 1, speed: 1.45,
      skin: '#c68a63', hair: '#1c1917', tunic: '#10b981', pants: '#14532d',
      lines: [
        'Dans la serre, les fleurs poussent même la nuit !',
        'La nature regorge de secrets fascinants.'
      ]
    },
    {
      id: 'sam', name: 'Cap. Sam', role: 'Marin', emoji: '⛵', kind: 'human',
      reqPlot: 'port', reqLv: 1, speed: 1.5,
      skin: '#eab58e', hair: '#334155', tunic: '#0284c7', pants: '#0f172a', hat: '#f8fafc',
      lines: [
        'Ohé du port ! Mon bateau est prêt à lever l’ancre !',
        'Un phare lumineux guiderait les navires la nuit.'
      ]
    },
    {
      id: 'mouette', name: 'Éclair', role: 'Mouette', emoji: '🕊️', kind: 'bird',
      reqPlot: 'port', reqLv: 2, speed: 3.4, color: '#f8fafc',
      lines: ['Cuiii ! Quelle belle baie bleue !', 'Le vent marin est parfait pour planer !']
    },
    {
      id: 'arthur', name: 'Garde Arthur', role: 'Chevalier', emoji: '🛡️', kind: 'human',
      reqPlot: 'chateau', reqLv: 3, speed: 1.55,
      skin: '#f2c19e', hair: '#78350f', tunic: '#94a3b8', pants: '#475569', hat: '#cbd5e1',
      lines: [
        'Je veille fièrement sur le Manoir et ses habitants !',
        'Ton Royaume devient vraiment impressionnant !'
      ]
    },
    {
      id: 'ines', name: 'Inès', role: 'Vigie', emoji: '🎈', kind: 'human',
      reqPlot: 'tour_guet', reqLv: 1, speed: 1.4,
      skin: '#d2966e', hair: '#1e1b4b', tunic: '#9333ea', pants: '#1e293b',
      lines: [
        'De la colline, on voit jusqu’à la mer !',
        'Au niveau 3, une grande montgolfière s’envolera d’ici !'
      ]
    },
    {
      id: 'dragon', name: 'Ignis', role: 'Petit Dragon', emoji: '🐉', kind: 'dragon',
      reqPlot: 'tour_guet', reqLv: 4, speed: 3.2, color: '#ef4444',
      lines: ['Rôôar ! Ton Empire Légendaire est magnifique !', 'Je protège la Citadelle Céleste !']
    }
  ],

  // Clean road waypoint graph (world x, z, y). Zero overlap with any building footprint!
  ROAD_NODES: [
    // Inner cross & plaza ring
    { id: 0, x: 20, z: 16, y: 5 },  // north road center (south of chateau)
    { id: 1, x: 15, z: 16, y: 5 },  // NW junction
    { id: 2, x: 25, z: 16, y: 5 },  // NE junction
    { id: 3, x: 15, z: 20, y: 5 },  // west of place
    { id: 4, x: 25, z: 20, y: 5 },  // east of place
    { id: 5, x: 15, z: 25, y: 5 },  // SW junction
    { id: 6, x: 20, z: 25, y: 5 },  // south road center (north of maison_sud)
    { id: 7, x: 25, z: 25, y: 5 },  // SE junction
    // Side spurs to plot entrances
    { id: 8, x: 10, z: 16, y: 5 },  // south of maison_nord
    { id: 9, x: 31, z: 16, y: 5 },  // south of observatoire
    { id: 10, x: 13, z: 20, y: 5 }, // east of bibliotheque
    { id: 11, x: 26, z: 20, y: 5 }, // west of serre
    { id: 12, x: 11, z: 25, y: 5 }, // north of moulin
    { id: 13, x: 28, z: 25, y: 5 }, // north of port
    { id: 14, x: 20, z: 14.8, y: 5 } // chateau front gate
  ],

  ROAD_EDGES: {
    0: [1, 2, 14],
    1: [0, 3, 8],
    2: [0, 4, 9],
    3: [1, 5, 10],
    4: [2, 7, 11],
    5: [3, 6, 12],
    6: [5, 7],
    7: [4, 6, 13],
    8: [1],
    9: [2],
    10: [3],
    11: [4],
    12: [5],
    13: [7],
    14: [0]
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
  // VOXEL ISLAND TERRAIN + 10 HANDCRAFTED 4-LEVEL STRUCTURES
  // --------------------------------------------------------------------------
  idx(x, y, z) {
    return x + this.W * (z + this.D * y);
  },

  inBounds(x, y, z) {
    return x >= 0 && x < this.W && y >= 0 && y < this.H && z >= 0 && z < this.D;
  },

  setBlock(grid, x, y, z, id) {
    const ix = Math.round(x), iy = Math.round(y), iz = Math.round(z);
    if (!this.inBounds(ix, iy, iz)) return;
    grid[this.idx(ix, iy, iz)] = id;
  },

  fillBox(grid, x0, y0, z0, x1, y1, z1, id) {
    for (let y = y0; y <= y1; y++) {
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) {
          this.setBlock(grid, x, y, z, id);
        }
      }
    }
  },

  hollowBox(grid, x0, y0, z0, x1, y1, z1, id) {
    for (let y = y0; y <= y1; y++) {
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) {
          if (x === x0 || x === x1 || z === z0 || z === z1 || y === y1) {
            this.setBlock(grid, x, y, z, id);
          }
        }
      }
    }
  },

  isInsideAnyPlot(x, z, pad = 0) {
    for (const def of window.Adilou.Config.KINGDOM_BUILDINGS) {
      const r = def.radius + pad;
      if (Math.abs(x - def.cx) <= r && Math.abs(z - def.cz) <= r) return true;
    }
    return false;
  },

  isRoad(x, z) {
    // East-west avenues
    if (z === 16 && x >= 9 && x <= 32) return true;
    if (z === 25 && x >= 10 && x <= 30) return true;
    // North-south avenues
    if (x === 15 && z >= 15 && z <= 26) return true;
    if (x === 25 && z >= 15 && z <= 26) return true;
    // Center spurs connecting roads to buildings
    if (x >= 19 && x <= 21 && z >= 14 && z <= 17) return true;
    if (x >= 19 && x <= 21 && z >= 24 && z <= 27) return true;
    if (z >= 19 && z <= 21 && x >= 12 && x <= 17) return true;
    if (z >= 19 && z <= 21 && x >= 23 && x <= 26) return true;
    if (z === 20 && (x === 15 || x === 25)) return true;
    return false;
  },

  placeTree(grid, x, y, z, birch = false) {
    const trunk = birch ? 18 : 4;
    const h = birch ? 4 : 3;
    for (let dy = 0; dy < h; dy++) this.setBlock(grid, x, y + dy, z, trunk);
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        this.setBlock(grid, x + dx, y + h, z + dz, 9);
        if (Math.abs(dx) + Math.abs(dz) <= 1) {
          this.setBlock(grid, x + dx, y + h + 1, z + dz, 9);
        }
      }
    }
    this.setBlock(grid, x, y + h + 2, z, 9);
  },

  buildIslandGrid(buildings) {
    const W = this.W, H = this.H, D = this.D;
    const grid = new Uint8Array(W * H * D);
    const bState = buildings || { chateau: 1 };
    const cx0 = 19.5, cz0 = 19.5;

    // 1. Base ocean & island landmass
    for (let z = 0; z < D; z++) {
      for (let x = 0; x < W; x++) {
        const dx = (x - cx0) / 17.5;
        const dz = (z - cz0) / 17.5;
        const wave = Math.sin(x * 0.42) * 0.06 + Math.cos(z * 0.37) * 0.06;
        const dist = Math.sqrt(dx * dx + dz * dz) + wave;
        const inPortCove = (x >= 27 && z >= 27 && x <= 38 && z <= 38);

        if (dist > 1.04 || inPortCove) {
          // Ocean bed & water
          this.setBlock(grid, x, 0, z, 3);
          this.setBlock(grid, x, 1, z, 7);
          this.setBlock(grid, x, 2, z, 10);
          if (inPortCove) {
            this.setBlock(grid, x, 1, z, 7);
            this.setBlock(grid, x, 2, z, 10);
          }
          continue;
        }

        // Sandy shoreline rim
        const isBeach = dist > 0.90 || (x >= 25 && z >= 26 && (x >= 26 || z >= 27));
        if (isBeach) {
          this.setBlock(grid, x, 0, z, 3);
          this.setBlock(grid, x, 1, z, 3);
          this.setBlock(grid, x, 2, z, 7);
          this.setBlock(grid, x, 3, z, 7);
          continue;
        }

        // Main green plateau at y=4
        this.setBlock(grid, x, 0, z, 3);
        this.setBlock(grid, x, 1, z, 3);
        this.setBlock(grid, x, 2, z, 2);
        this.setBlock(grid, x, 3, z, 2);
        this.setBlock(grid, x, 4, z, 1);

        // North hilltop plateau around tour_guet (20, 4)
        const hDist = Math.hypot((x - 20) / 5.2, (z - 4) / 3.8);
        if (hDist <= 1.0) {
          this.setBlock(grid, x, 5, z, 2);
          this.setBlock(grid, x, 6, z, 1);
        }
      }
    }

    // 2. Smooth sandy transition + stone steps up to north hilltop
    this.fillBox(grid, 19, 5, 7, 21, 5, 7, 17);
    this.fillBox(grid, 19, 6, 7, 21, 6, 7, 0);
    this.fillBox(grid, 19, 4, 8, 21, 4, 8, 17);

    // 3. Cobblestone road network at y=4
    for (let z = 0; z < D; z++) {
      for (let x = 0; x < W; x++) {
        if (this.isRoad(x, z)) {
          this.setBlock(grid, x, 4, z, 17);
          if ((x === 15 && (z === 16 || z === 25)) || (x === 25 && (z === 16 || z === 25))) {
            this.setBlock(grid, x, 4, z, 3);
          }
        }
      }
    }
    // Small scenic road bridge/quay leading to port
    this.fillBox(grid, 26, 3, 25, 29, 3, 26, 5);
    this.fillBox(grid, 26, 4, 25, 29, 4, 26, 0);
    // Warm street lanterns at main road intersections
    const streetLamps = [[14, 15], [26, 15], [14, 26], [26, 26]];
    for (const [lx, lz] of streetLamps) {
      this.setBlock(grid, lx, 5, lz, 4);
      this.setBlock(grid, lx, 6, lz, 14);
    }

    // 4. Decorative trees & flower patches strictly OUTSIDE plots & roads
    const trees = [
      [5, 11, false], [6, 16, true], [4, 20, false], [6, 26, false], [8, 33, true],
      [14, 6, false], [11, 8, true], [26, 6, false], [29, 8, true],
      [34, 17, false], [34, 22, true], [15, 34, false], [24, 34, true],
      [5, 29, true], [14, 35, false], [33, 9, false]
    ];
    for (const [tx, tz, isBirch] of trees) {
      if (!this.isInsideAnyPlot(tx, tz, 1) && !this.isRoad(tx, tz) && grid[this.idx(tx, 4, tz)] === 1) {
        this.placeTree(grid, tx, 5, tz, isBirch);
      }
    }
    const flowers = [
      [13, 10], [27, 10], [16, 12], [24, 12], [7, 18], [13, 23],
      [27, 18], [32, 18], [7, 24], [17, 28], [23, 28], [16, 32],
      [24, 32], [18, 6], [22, 6], [17, 21], [23, 19]
    ];
    for (const [fx, fz] of flowers) {
      if (!this.isInsideAnyPlot(fx, fz, 0) && !this.isRoad(fx, fz) && grid[this.idx(fx, 4, fz)] === 1) {
        this.setBlock(grid, fx, 4, fz, 15);
      }
    }

    // 5. Build all 10 structures (or clean staked empty plots)
    for (const def of window.Adilou.Config.KINGDOM_BUILDINGS) {
      const lv = Math.max(0, Math.min(4, Number(bState[def.id]) || 0));
      this.buildStructure(grid, def, lv);
    }

    return grid;
  },

  buildStructure(grid, def, lv) {
    const cx = def.cx, cz = def.cz, y = def.baseY, r = def.radius;

    // Empty construction site clearing (level 0)
    if (lv === 0) {
      if (def.id === 'port') {
        this.fillBox(grid, cx - 2, 2, cz - 2, cx + 2, 2, cz + 2, 10);
        this.fillBox(grid, cx - r, 3, cz - r, cx - 1, 3, cz - 1, 5);
        this.setBlock(grid, cx - r, 4, cz - r, 4);
      } else {
        this.fillBox(grid, cx - r, y, cz - r, cx + r, y, cz + r, 7);
        this.fillBox(grid, cx - r + 1, y, cz - r + 1, cx + r - 1, y, cz + r - 1, 1);
        // Neat corner wooden stakes so kids clearly spot buildable plots without visual clutter
        this.setBlock(grid, cx - r, y + 1, cz - r, 4);
        this.setBlock(grid, cx + r, y + 1, cz - r, 4);
        this.setBlock(grid, cx - r, y + 1, cz + r, 4);
        this.setBlock(grid, cx + r, y + 1, cz + r, 4);
      }
      return;
    }

    switch (def.id) {
      case 'chateau': this.buildChateau(grid, cx, y, cz, lv); break;
      case 'place': this.buildPlace(grid, cx, y, cz, lv); break;
      case 'maison_nord': this.buildMaisonNord(grid, cx, y, cz, lv); break;
      case 'maison_sud': this.buildMaisonSud(grid, cx, y, cz, lv); break;
      case 'bibliotheque': this.buildBibliotheque(grid, cx, y, cz, lv); break;
      case 'observatoire': this.buildObservatoire(grid, cx, y, cz, lv); break;
      case 'moulin': this.buildMoulin(grid, cx, y, cz, lv); break;
      case 'serre': this.buildSerre(grid, cx, y, cz, lv); break;
      case 'port': this.buildPort(grid, cx, y, cz, lv); break;
      case 'tour_guet': this.buildTourGuet(grid, cx, y, cz, lv); break;
      default: break;
    }
  },

  // 1. Château Royal (7x7)
  buildChateau(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 3, y, cz - 3, cx + 3, y, cz + 3, lv >= 3 ? 17 : 1);
    if (lv === 1) {
      // Cozy starter camp: plank deck, colorful tent, campfire lamp
      this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 5);
      for (let z = cz - 2; z <= cz + 1; z++) {
        this.setBlock(g, cx - 2, y + 1, z, 6);
        this.setBlock(g, cx + 2, y + 1, z, 6);
        this.setBlock(g, cx - 1, y + 2, z, 6);
        this.setBlock(g, cx + 1, y + 2, z, 6);
        this.setBlock(g, cx, y + 3, z, 11);
      }
      this.setBlock(g, cx, y + 4, cz - 1, 14);
      this.setBlock(g, cx, y + 1, cz + 2, 14);
      this.setBlock(g, cx - 3, y, cz + 3, 15);
      this.setBlock(g, cx + 3, y, cz + 3, 15);
    } else if (lv === 2) {
      // Wooden Town Hall
      this.hollowBox(g, cx - 3, y + 1, cz - 2, cx + 3, y + 4, cz + 2, 5);
      this.fillBox(g, cx - 1, y + 1, cz + 2, cx + 1, y + 2, cz + 2, 0);
      this.setBlock(g, cx - 2, y + 2, cz + 2, 8);
      this.setBlock(g, cx + 2, y + 2, cz + 2, 8);
      this.fillBox(g, cx - 3, y + 5, cz - 2, cx + 3, y + 5, cz + 2, 6);
      this.fillBox(g, cx - 2, y + 6, cz - 1, cx + 2, y + 6, cz + 1, 6);
      this.setBlock(g, cx, y + 7, cz, 4);
      this.setBlock(g, cx, y + 8, cz, 12);
      this.setBlock(g, cx - 2, y + 1, cz + 3, 14);
      this.setBlock(g, cx + 2, y + 1, cz + 3, 14);
    } else if (lv === 3) {
      // Stone Manor Castle with twin corner turrets
      this.hollowBox(g, cx - 3, y + 1, cz - 2, cx + 3, y + 5, cz + 2, 3);
      this.fillBox(g, cx - 1, y + 1, cz + 2, cx + 1, y + 3, cz + 2, 0);
      this.setBlock(g, cx - 2, y + 3, cz + 2, 8);
      this.setBlock(g, cx + 2, y + 3, cz + 2, 8);
      this.fillBox(g, cx - 3, y + 6, cz - 3, cx - 2, y + 7, cz - 2, 17);
      this.fillBox(g, cx + 2, y + 6, cz - 3, cx + 3, y + 7, cz - 2, 17);
      this.fillBox(g, cx - 3, y + 6, cz + 2, cx - 2, y + 7, cz + 3, 17);
      this.fillBox(g, cx + 2, y + 6, cz + 2, cx + 3, y + 7, cz + 3, 17);
      this.setBlock(g, cx - 3, y + 8, cz - 3, 6);
      this.setBlock(g, cx + 3, y + 8, cz - 3, 6);
      this.setBlock(g, cx - 3, y + 8, cz + 3, 14);
      this.setBlock(g, cx + 3, y + 8, cz + 3, 14);
      this.fillBox(g, cx - 1, y + 6, cz - 1, cx + 1, y + 7, cz + 1, 6);
      this.setBlock(g, cx, y + 8, cz, 12);
    } else {
      // Grand Royal Citadel (Lv 4) with gold & diamond spires
      this.hollowBox(g, cx - 3, y + 1, cz - 3, cx + 3, y + 6, cz + 3, 3);
      this.fillBox(g, cx - 1, y + 1, cz + 3, cx + 1, y + 3, cz + 3, 0);
      this.setBlock(g, cx, y + 4, cz + 3, 12);
      this.setBlock(g, cx - 2, y + 3, cz + 3, 8);
      this.setBlock(g, cx + 2, y + 3, cz + 3, 8);
      // 4 Diamond-topped corner towers
      for (const sx of [-3, 3]) {
        for (const sz of [-3, 3]) {
          this.fillBox(g, cx + sx, y + 1, cz + sz, cx + sx, y + 8, cz + sz, 17);
          this.setBlock(g, cx + sx, y + 9, cz + sz, 13);
          this.setBlock(g, cx + sx, y + 10, cz + sz, 14);
        }
      }
      // Central golden keep
      this.hollowBox(g, cx - 1, y + 7, cz - 1, cx + 1, y + 10, cz + 1, 12);
      this.setBlock(g, cx, y + 11, cz, 13);
      this.setBlock(g, cx, y + 12, cz, 14);
      this.setBlock(g, cx, y + 13, cz, 12);
      // Royal banners
      this.setBlock(g, cx - 1, y + 5, cz + 3, 16);
      this.setBlock(g, cx + 1, y + 5, cz + 3, 16);
    }
  },

  // 2. Place Centrale (5x5)
  buildPlace(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 17);
    if (lv === 1) {
      // Cute village well
      this.hollowBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 1, cz + 1, 3);
      this.setBlock(g, cx, y + 1, cz, 10);
      this.setBlock(g, cx - 1, y + 2, cz, 4);
      this.setBlock(g, cx + 1, y + 2, cz, 4);
      this.fillBox(g, cx - 1, y + 3, cz - 1, cx + 1, y + 3, cz + 1, 5);
    } else if (lv === 2) {
      // Flowering Fountain
      this.fillBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 1, cz + 2, 17);
      this.fillBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 1, cz + 1, 10);
      this.setBlock(g, cx, y + 2, cz, 10);
      this.setBlock(g, cx, y + 3, cz, 14);
      this.setBlock(g, cx - 2, y, cz - 2, 15);
      this.setBlock(g, cx + 2, y, cz - 2, 15);
      this.setBlock(g, cx - 2, y, cz + 2, 15);
      this.setBlock(g, cx + 2, y, cz + 2, 15);
    } else if (lv === 3) {
      // Market Plaza with colorful canopies
      this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 17);
      this.setBlock(g, cx, y + 1, cz, 10);
      this.setBlock(g, cx - 2, y + 1, cz - 2, 4);
      this.setBlock(g, cx - 2, y + 2, cz - 2, 6);
      this.setBlock(g, cx - 1, y + 2, cz - 2, 11);
      this.setBlock(g, cx + 2, y + 1, cz - 2, 4);
      this.setBlock(g, cx + 2, y + 2, cz - 2, 16);
      this.setBlock(g, cx + 1, y + 2, cz - 2, 12);
      this.setBlock(g, cx - 2, y + 2, cz + 2, 14);
      this.setBlock(g, cx + 2, y + 2, cz + 2, 14);
    } else {
      // Monument of Champions (Gold & Diamond fountain)
      this.fillBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 1, cz + 2, 17);
      this.fillBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 1, cz + 1, 10);
      this.setBlock(g, cx, y + 2, cz, 12);
      this.setBlock(g, cx, y + 3, cz, 12);
      this.setBlock(g, cx, y + 4, cz, 13);
      this.setBlock(g, cx, y + 5, cz, 14);
      for (const sx of [-2, 2]) {
        for (const sz of [-2, 2]) {
          this.setBlock(g, cx + sx, y + 2, cz + sz, 12);
          this.setBlock(g, cx + sx, y + 3, cz + sz, 14);
        }
      }
    }
  },

  // 3. Maison du Nord (5x5)
  buildMaisonNord(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, lv >= 3 ? 17 : 1);
    if (lv === 1) {
      this.hollowBox(g, cx - 2, y + 1, cz - 1, cx + 2, y + 2, cz + 2, 5);
      this.setBlock(g, cx, y + 1, cz + 2, 0);
      this.fillBox(g, cx - 2, y + 3, cz - 1, cx + 2, y + 3, cz + 2, 4);
      this.fillBox(g, cx - 1, y + 4, cz, cx + 1, y + 4, cz + 1, 4);
    } else if (lv === 2) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 3, cz + 2, 18);
      for (const sx of [-2, 2]) for (const sz of [-2, 2]) this.fillBox(g, cx + sx, y + 1, cz + sz, cx + sx, y + 3, cz + sz, 4);
      this.setBlock(g, cx, y + 1, cz + 2, 0);
      this.setBlock(g, cx - 1, y + 2, cz + 2, 8);
      this.setBlock(g, cx + 1, y + 2, cz + 2, 8);
      this.fillBox(g, cx - 2, y + 4, cz - 2, cx + 2, y + 4, cz + 2, 6);
      this.fillBox(g, cx - 1, y + 5, cz - 1, cx + 1, y + 5, cz + 1, 6);
      this.setBlock(g, cx, y + 2, cz + 3, 14);
    } else if (lv === 3) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 4, cz + 2, 6);
      this.setBlock(g, cx, y + 1, cz + 2, 0);
      this.setBlock(g, cx - 1, y + 2, cz + 2, 8);
      this.setBlock(g, cx + 1, y + 2, cz + 2, 8);
      this.setBlock(g, cx, y + 3, cz + 2, 8);
      this.fillBox(g, cx - 2, y + 5, cz - 2, cx + 2, y + 5, cz + 2, 3);
      this.fillBox(g, cx - 1, y + 6, cz - 1, cx + 1, y + 6, cz + 1, 3);
      // Chimney
      this.fillBox(g, cx + 1, y + 5, cz - 1, cx + 1, y + 8, cz - 1, 17);
      this.setBlock(g, cx - 2, y, cz + 2, 15);
      this.setBlock(g, cx + 2, y, cz + 2, 15);
    } else {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 5, cz + 2, 11);
      for (const sx of [-2, 2]) for (const sz of [-2, 2]) this.fillBox(g, cx + sx, y + 1, cz + sz, cx + sx, y + 5, cz + sz, 12);
      this.fillBox(g, cx - 1, y + 2, cz + 2, cx + 1, y + 4, cz + 2, 8);
      this.setBlock(g, cx, y + 1, cz + 2, 0);
      this.fillBox(g, cx - 2, y + 6, cz - 2, cx + 2, y + 6, cz + 2, 13);
      this.setBlock(g, cx, y + 7, cz, 14);
      this.fillBox(g, cx + 1, y + 6, cz - 1, cx + 1, y + 8, cz - 1, 17);
    }
  },

  // 4. Maison du Sud / Boulangerie (5x5)
  buildMaisonSud(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 17);
    if (lv === 1) {
      this.hollowBox(g, cx - 2, y + 1, cz - 1, cx + 2, y + 2, cz + 2, 5);
      this.setBlock(g, cx, y + 1, cz - 1, 0);
      this.fillBox(g, cx - 2, y + 3, cz - 1, cx + 2, y + 3, cz + 2, 6);
    } else if (lv === 2) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 3, cz + 2, 6);
      this.setBlock(g, cx, y + 1, cz - 2, 0);
      this.setBlock(g, cx - 1, y + 2, cz - 2, 8);
      this.setBlock(g, cx + 1, y + 2, cz - 2, 8);
      this.fillBox(g, cx - 2, y + 4, cz - 2, cx + 2, y + 4, cz + 2, 5);
      this.fillBox(g, cx - 1, y + 5, cz - 1, cx + 1, y + 5, cz + 1, 5);
      this.fillBox(g, cx + 1, y + 4, cz + 1, cx + 1, y + 7, cz + 1, 3);
      this.setBlock(g, cx, y + 2, cz - 3, 14);
    } else if (lv === 3) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 5, cz + 2, 5);
      this.fillBox(g, cx - 2, y + 3, cz - 2, cx + 2, y + 3, cz + 2, 4);
      this.setBlock(g, cx, y + 1, cz - 2, 0);
      this.setBlock(g, cx - 1, y + 4, cz - 2, 14);
      this.setBlock(g, cx + 1, y + 4, cz - 2, 14);
      this.fillBox(g, cx - 2, y + 6, cz - 2, cx + 2, y + 6, cz + 2, 6);
      this.fillBox(g, cx - 1, y + 7, cz - 1, cx + 1, y + 7, cz + 1, 6);
      this.fillBox(g, cx + 1, y + 6, cz + 1, cx + 1, y + 9, cz + 1, 3);
    } else {
      // Palais des Artistes (Lv 4)
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 5, cz + 2, 16);
      this.fillBox(g, cx - 1, y + 2, cz - 2, cx + 1, y + 4, cz - 2, 8);
      this.setBlock(g, cx, y + 1, cz - 2, 0);
      this.fillBox(g, cx - 2, y + 6, cz - 2, cx + 2, y + 6, cz + 2, 12);
      this.fillBox(g, cx - 1, y + 7, cz - 1, cx + 1, y + 7, cz + 1, 13);
      this.setBlock(g, cx, y + 8, cz, 14);
      this.fillBox(g, cx + 1, y + 6, cz + 1, cx + 1, y + 9, cz + 1, 17);
    }
  },

  // 5. Bibliothèque (5x5)
  buildBibliotheque(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 17);
    if (lv === 1) {
      this.hollowBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 2, cz + 1, 20);
      this.fillBox(g, cx - 2, y + 3, cz - 2, cx + 2, y + 3, cz + 2, 5);
    } else if (lv === 2) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 3, cz + 2, 6);
      this.setBlock(g, cx + 2, y + 1, cz, 0);
      this.setBlock(g, cx + 2, y + 2, cz - 1, 20);
      this.setBlock(g, cx + 2, y + 2, cz + 1, 20);
      this.setBlock(g, cx, y + 2, cz + 2, 20);
      this.fillBox(g, cx - 2, y + 4, cz - 2, cx + 2, y + 4, cz + 2, 4);
      this.fillBox(g, cx - 1, y + 5, cz - 1, cx + 1, y + 5, cz + 1, 4);
    } else if (lv === 3) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 6, cz + 2, 20);
      for (const sx of [-2, 2]) for (const sz of [-2, 2]) this.fillBox(g, cx + sx, y + 1, cz + sz, cx + sx, y + 6, cz + sz, 6);
      this.setBlock(g, cx + 2, y + 1, cz, 0);
      this.setBlock(g, cx + 2, y + 4, cz, 8);
      this.fillBox(g, cx - 2, y + 7, cz - 2, cx + 2, y + 7, cz + 2, 13);
      this.fillBox(g, cx - 1, y + 8, cz - 1, cx + 1, y + 8, cz + 1, 13);
      this.setBlock(g, cx, y + 9, cz, 14);
    } else {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 7, cz + 2, 20);
      for (const sx of [-2, 2]) for (const sz of [-2, 2]) this.fillBox(g, cx + sx, y + 1, cz + sz, cx + sx, y + 7, cz + sz, 12);
      this.setBlock(g, cx + 2, y + 1, cz, 0);
      this.setBlock(g, cx + 2, y + 4, cz, 14);
      this.fillBox(g, cx - 2, y + 8, cz - 2, cx + 2, y + 8, cz + 2, 13);
      this.fillBox(g, cx - 1, y + 9, cz - 1, cx + 1, y + 9, cz + 1, 12);
      this.setBlock(g, cx, y + 10, cz, 13);
      this.setBlock(g, cx, y + 11, cz, 14);
    }
  },

  // 6. Observatoire (5x5)
  buildObservatoire(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 17);
    if (lv === 1) {
      this.hollowBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 4, cz + 1, 3);
      this.setBlock(g, cx, y + 1, cz + 1, 0);
      this.setBlock(g, cx, y + 5, cz, 14);
    } else if (lv === 2) {
      this.hollowBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 6, cz + 1, 3);
      this.setBlock(g, cx, y + 1, cz + 1, 0);
      this.setBlock(g, cx, y + 5, cz + 1, 12); // clock face
      this.setBlock(g, cx - 1, y + 5, cz, 12);
      this.fillBox(g, cx - 2, y + 7, cz - 2, cx + 2, y + 7, cz + 2, 17);
      this.setBlock(g, cx, y + 8, cz, 14);
    } else if (lv === 3) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 6, cz + 2, 3);
      this.setBlock(g, cx, y + 1, cz + 2, 0);
      this.fillBox(g, cx - 1, y + 7, cz - 1, cx + 1, y + 8, cz + 1, 8);
      this.setBlock(g, cx, y + 9, cz, 13);
      this.setBlock(g, cx, y + 7, cz, 14);
    } else {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 8, cz + 2, 11);
      for (const sx of [-2, 2]) for (const sz of [-2, 2]) this.fillBox(g, cx + sx, y + 1, cz + sz, cx + sx, y + 8, cz + sz, 12);
      this.setBlock(g, cx, y + 1, cz + 2, 0);
      this.fillBox(g, cx - 1, y + 9, cz - 1, cx + 1, y + 10, cz + 1, 8);
      this.setBlock(g, cx, y + 11, cz, 12);
      this.setBlock(g, cx, y + 12, cz, 13);
    }
  },

  // 7. Moulin à Vent (5x5; animated blades rendered dynamically when lv >= 2!)
  buildMoulin(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 1);
    if (lv === 1) {
      this.hollowBox(g, cx - 2, y + 1, cz - 1, cx + 2, y + 2, cz + 1, 5);
      this.fillBox(g, cx - 2, y + 3, cz - 1, cx + 2, y + 3, cz + 1, 12);
    } else if (lv === 2) {
      this.hollowBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 6, cz + 1, 5);
      this.fillBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 1, cz + 2, 17);
      this.setBlock(g, cx, y + 1, cz - 1, 0);
      this.fillBox(g, cx - 1, y + 7, cz - 1, cx + 1, y + 7, cz + 1, 6);
      this.setBlock(g, cx, y + 8, cz, 4);
    } else if (lv === 3) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 4, cz + 2, 3);
      this.hollowBox(g, cx - 1, y + 5, cz - 1, cx + 1, y + 8, cz + 1, 18);
      this.fillBox(g, cx - 1, y + 9, cz - 1, cx + 1, y + 9, cz + 1, 6);
      this.setBlock(g, cx, y + 10, cz, 14);
    } else {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 5, cz + 2, 12);
      this.hollowBox(g, cx - 1, y + 6, cz - 1, cx + 1, y + 9, cz + 1, 11);
      this.fillBox(g, cx - 1, y + 10, cz - 1, cx + 1, y + 10, cz + 1, 13);
      this.setBlock(g, cx, y + 11, cz, 14);
    }
  },

  // 8. Serre Royale (5x5)
  buildSerre(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 1);
    if (lv === 1) {
      this.placeTree(g, cx, y + 1, cz, true);
      this.setBlock(g, cx - 2, y, cz - 2, 15);
      this.setBlock(g, cx + 2, y, cz + 2, 15);
      this.setBlock(g, cx - 2, y, cz + 2, 15);
    } else if (lv === 2) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 3, cz + 2, 8);
      for (const sx of [-2, 2]) for (const sz of [-2, 2]) this.fillBox(g, cx + sx, y + 1, cz + sz, cx + sx, y + 3, cz + sz, 18);
      this.setBlock(g, cx - 2, y + 1, cz, 0);
      this.setBlock(g, cx, y + 1, cz, 15);
      this.setBlock(g, cx, y + 2, cz, 9);
      this.setBlock(g, cx, y + 4, cz, 14);
    } else if (lv === 3) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 4, cz + 2, 8);
      this.fillBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 1, cz + 1, 10);
      this.setBlock(g, cx, y + 2, cz, 10);
      this.setBlock(g, cx, y + 3, cz, 10);
      this.setBlock(g, cx - 1, y + 2, cz - 1, 9);
      this.setBlock(g, cx + 1, y + 2, cz + 1, 9);
      this.setBlock(g, cx - 2, y + 1, cz, 0);
      this.fillBox(g, cx - 1, y + 5, cz - 1, cx + 1, y + 5, cz + 1, 8);
      this.setBlock(g, cx, y + 5, cz, 14);
    } else {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 5, cz + 2, 8);
      for (const sx of [-2, 2]) for (const sz of [-2, 2]) this.fillBox(g, cx + sx, y + 1, cz + sz, cx + sx, y + 5, cz + sz, 13);
      this.fillBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 1, cz + 1, 10);
      this.setBlock(g, cx, y + 2, cz, 13);
      this.setBlock(g, cx, y + 3, cz, 14);
      this.setBlock(g, cx - 2, y + 1, cz, 0);
      this.fillBox(g, cx - 1, y + 6, cz - 1, cx + 1, y + 6, cz + 1, 19);
      this.setBlock(g, cx, y + 7, cz, 14);
    }
  },

  // 9. Port & Phare (7x7 over water cove)
  buildPort(g, cx, y, cz, lv) {
    // Ensure water underneath
    this.fillBox(g, cx - 3, 2, cz - 3, cx + 3, 2, cz + 3, 10);
    // Wooden pier
    this.fillBox(g, cx - 3, 3, cz - 3, cx + 1, 3, cz - 2, 5);
    this.setBlock(g, cx - 3, 4, cz - 3, 4);
    this.setBlock(g, cx + 1, 4, cz - 3, 4);
    if (lv >= 2) {
      this.fillBox(g, cx - 3, 3, cz - 3, cx - 2, 3, cz + 2, 5);
      this.setBlock(g, cx - 3, 4, cz + 2, 14);
    }
    if (lv >= 3) {
      // Iconic red/white striped lighthouse tower on pier corner!
      const lx = cx - 2, lz = cz - 2;
      this.fillBox(g, lx - 1, 3, lz - 1, lx + 1, 3, lz + 1, 17);
      const topH = lv >= 4 ? 12 : 10;
      for (let h = 4; h < topH; h++) {
        this.setBlock(g, lx, h, lz, h % 2 === 0 ? 6 : 11);
        this.setBlock(g, lx + 1, h, lz, h % 2 === 0 ? 6 : 11);
      }
      this.fillBox(g, lx - 1, topH, lz - 1, lx + 1, topH, lz + 1, 17);
      this.setBlock(g, lx, topH + 1, lz, 14);
      this.setBlock(g, lx, topH + 2, lz, lv >= 4 ? 12 : 6);
    }
    if (lv >= 4) {
      // Gold pier trim & extra docks
      this.fillBox(g, cx - 3, 3, cz - 3, cx + 2, 3, cz - 3, 12);
      this.setBlock(g, cx + 2, 4, cz - 3, 14);
    }
  },

  // 10. Belvédère Colline / Montgolfière (5x5 at y=6 hilltop!)
  buildTourGuet(g, cx, y, cz, lv) {
    this.fillBox(g, cx - 2, y, cz - 2, cx + 2, y, cz + 2, 17);
    if (lv === 1) {
      this.hollowBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 3, cz + 1, 4);
      this.fillBox(g, cx - 1, y + 4, cz - 1, cx + 1, y + 4, cz + 1, 5);
      this.setBlock(g, cx, y + 5, cz, 14);
    } else if (lv === 2) {
      this.hollowBox(g, cx - 1, y + 1, cz - 1, cx + 1, y + 5, cz + 1, 3);
      this.fillBox(g, cx - 2, y + 6, cz - 2, cx + 2, y + 6, cz + 2, 17);
      this.setBlock(g, cx - 2, y + 7, cz - 2, 14);
      this.setBlock(g, cx + 2, y + 7, cz - 2, 14);
      this.setBlock(g, cx - 2, y + 7, cz + 2, 14);
      this.setBlock(g, cx + 2, y + 7, cz + 2, 14);
    } else if (lv === 3) {
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 5, cz + 2, 17);
      this.fillBox(g, cx - 2, y + 6, cz - 2, cx + 2, y + 6, cz + 2, 5);
      this.setBlock(g, cx - 2, y + 7, cz + 2, 14);
      this.setBlock(g, cx + 2, y + 7, cz + 2, 14);
    } else {
      // Celestial Citadel (Lv 4)
      this.hollowBox(g, cx - 2, y + 1, cz - 2, cx + 2, y + 6, cz + 2, 12);
      this.fillBox(g, cx - 1, y + 7, cz - 1, cx + 1, y + 8, cz + 1, 13);
      this.setBlock(g, cx, y + 9, cz, 14);
      this.setBlock(g, cx - 2, y + 7, cz - 2, 14);
      this.setBlock(g, cx + 2, y + 7, cz - 2, 14);
      this.setBlock(g, cx - 2, y + 7, cz + 2, 14);
      this.setBlock(g, cx + 2, y + 7, cz + 2, 14);
    }
  },

  // --------------------------------------------------------------------------
  // MESHING (culled voxel faces with fake AO & directional shading)
  // --------------------------------------------------------------------------
  buildMeshData(grid) {
    const W = this.W, H = this.H, D = this.D;
    const opaque = [];
    const trans = [];
    const getB = (x, y, z) => this.inBounds(x, y, z) ? grid[this.idx(x, y, z)] : 0;
    const isSolid = (x, y, z) => {
      const id = getB(x, y, z);
      if (!id) return false;
      const def = window.Adilou.Voxel.getBlock(id);
      return def && !def.trans;
    };

    // Faces: [nx, ny, nz, shade, tileKey, v0, v1, v2, v3]
    const FACES = [
      [0, 1, 0, 1.00, 'top', [0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]],
      [0, -1, 0, 0.58, 'bot', [0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]],
      [0, 0, 1, 0.86, 'side', [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]],
      [0, 0, -1, 0.78, 'side', [1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]],
      [1, 0, 0, 0.76, 'side', [1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]],
      [-1, 0, 0, 0.72, 'side', [0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]
    ];
    const UVS = [[0, 1], [1, 1], [1, 0], [0, 0]];
    const TILE_STEP = 1 / 16;
    const PAD = 0.002;

    const pushVert = (arr, x, y, z, u, v, shade, glow) => {
      arr.push(x, y, z, u, v, shade, glow);
    };

    for (let y = 0; y < H; y++) {
      for (let z = 0; z < D; z++) {
        for (let x = 0; x < W; x++) {
          const id = grid[this.idx(x, y, z)];
          if (!id) continue;
          const def = window.Adilou.Voxel.getBlock(id);
          if (!def) continue;
          const arr = def.trans ? trans : opaque;
          const glow = def.glow ? 1.0 : 0.0;
          const topDrop = id === 10 ? 0.14 : 0.0;

          for (const [nx, ny, nz, baseShade, tKey, v0, v1, v2, v3] of FACES) {
            const nid = getB(x + nx, y + ny, z + nz);
            if (nid) {
              const ndef = window.Adilou.Voxel.getBlock(nid);
              if (ndef && (!ndef.trans || (def.trans && nid === id))) continue;
            }
            const tIdx = def[tKey];
            const tx = (tIdx % 16) * TILE_STEP;
            const ty = Math.floor(tIdx / 16) * TILE_STEP;
            const verts = [v0, v1, v2, v3];

            // Tiny ambient occlusion tint on side bottoms / top corners
            const shades = verts.map(vv => {
              let s = baseShade;
              if (ny === 1 && !def.trans) {
                const occ = (isSolid(x + (vv[0] ? 1 : -1), y + 1, z) ? 1 : 0) +
                  (isSolid(x, y + 1, z + (vv[2] ? 1 : -1)) ? 1 : 0);
                s *= 1.0 - occ * 0.08;
              } else if (ny === 0 && vv[1] === 0 && !def.trans) {
                s *= isSolid(x + nx, y - 1, z + nz) ? 0.88 : 1.0;
              }
              return s;
            });

            const order = [0, 1, 2, 0, 2, 3];
            for (const oi of order) {
              const vv = verts[oi];
              const vy = y + vv[1] - (vv[1] === 1 ? topDrop : 0);
              const u = tx + PAD + UVS[oi][0] * (TILE_STEP - 2 * PAD);
              const v = ty + PAD + UVS[oi][1] * (TILE_STEP - 2 * PAD);
              pushVert(arr, x + vv[0], vy, z + vv[2], u, v, shades[oi], glow);
            }
          }
        }
      }
    }

    return {
      opaque: new Float32Array(opaque),
      opaqueCount: opaque.length / 7,
      trans: new Float32Array(trans),
      transCount: trans.length / 7
    };
  },

  // --------------------------------------------------------------------------
  // MATRIX MATH HELPERS
  // --------------------------------------------------------------------------
  mat4Mul(a, b) {
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return out;
  },

  mat4Perspective(fov, aspect, near, far) {
    const f = 1 / Math.tan(fov / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  },

  mat4LookAt(ex, ey, ez, cx, cy, cz) {
    let fx = cx - ex, fy = cy - ey, fz = cz - ez;
    const fl = Math.hypot(fx, fy, fz) || 1;
    fx /= fl; fy /= fl; fz /= fl;
    let rx = -fz, ry = 0, rz = fx;
    const rl = Math.hypot(rx, ry, rz) || 1;
    rx /= rl; rz /= rl;
    const ux = ry * fz - rz * fy;
    const uy = rz * fx - rx * fz;
    const uz = rx * fy - ry * fx;
    return new Float32Array([
      rx, ux, -fx, 0,
      ry, uy, -fy, 0,
      rz, uz, -fz, 0,
      -(rx * ex + ry * ey + rz * ez),
      -(ux * ex + uy * ey + uz * ez),
      (fx * ex + fy * ey + fz * ez),
      1
    ]);
  },

  mat4Invert(m) {
    const out = new Float32Array(16);
    const a00 = m[0], a01 = m[1], a02 = m[2], a03 = m[3];
    const a10 = m[4], a11 = m[5], a12 = m[6], a13 = m[7];
    const a20 = m[8], a21 = m[9], a22 = m[10], a23 = m[11];
    const a30 = m[12], a31 = m[13], a32 = m[14], a33 = m[15];
    const b00 = a00 * a11 - a01 * a10;
    const b01 = a00 * a12 - a02 * a10;
    const b02 = a00 * a13 - a03 * a10;
    const b03 = a01 * a12 - a02 * a11;
    const b04 = a01 * a13 - a03 * a11;
    const b05 = a02 * a13 - a03 * a12;
    const b06 = a20 * a31 - a21 * a30;
    const b07 = a20 * a32 - a22 * a30;
    const b08 = a20 * a33 - a23 * a30;
    const b09 = a21 * a32 - a22 * a31;
    const b10 = a21 * a33 - a23 * a31;
    const b11 = a22 * a33 - a23 * a32;
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) return null;
    det = 1 / det;
    out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
    out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
    out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
    out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
    out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
    out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
    out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
    out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
    out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
    out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return out;
  },

  hexToRgb(hex) {
    const h = hex.replace('#', '');
    const n = parseInt(h, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  },

  pushBox(arr, cx, cy, cz, sx, sy, sz, rgb, yaw = 0, pitch = 0) {
    const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
    const cyw = Math.cos(yaw), syw = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const rot = (x, y, z) => {
      const y1 = y * cp - z * sp;
      const z1 = y * sp + z * cp;
      return [cx + x * cyw + z1 * syw, cy + y1, cz - x * syw + z1 * cyw];
    };
    const p = [
      rot(-hx, -hy, -hz), rot(hx, -hy, -hz), rot(hx, hy, -hz), rot(-hx, hy, -hz),
      rot(-hx, -hy, hz), rot(hx, -hy, hz), rot(hx, hy, hz), rot(-hx, hy, hz)
    ];
    const faces = [
      [3, 2, 6, 7, 1.00], // top
      [0, 4, 5, 1, 0.58], // bottom
      [4, 5, 6, 7, 0.88], // front
      [1, 0, 3, 2, 0.78], // back
      [5, 1, 2, 6, 0.80], // right
      [0, 4, 7, 3, 0.72]  // left
    ];
    const tri = [0, 1, 2, 0, 2, 3];
    for (const [a, b, c, d, sh] of faces) {
      const q = [p[a], p[b], p[c], p[d]];
      const r = rgb[0] * sh, g = rgb[1] * sh, bl = rgb[2] * sh;
      for (const ti of tri) {
        const pt = q[ti];
        arr.push(pt[0], pt[1], pt[2], r, g, bl);
      }
    }
  },

  pushLineBox(arr, x0, y0, z0, x1, y1, z1, rgb, t = 0.09) {
    const midX = (x0 + x1) * 0.5, midY = (y0 + y1) * 0.5, midZ = (z0 + z1) * 0.5;
    const lx = x1 - x0, ly = y1 - y0, lz = z1 - z0;
    // Bottom & top edges
    this.pushBox(arr, midX, y0, z0, lx + t, t, t, rgb);
    this.pushBox(arr, midX, y0, z1, lx + t, t, t, rgb);
    this.pushBox(arr, x0, y0, midZ, t, t, lz + t, rgb);
    this.pushBox(arr, x1, y0, midZ, t, t, lz + t, rgb);
    this.pushBox(arr, midX, y1, z0, lx + t, t, t, rgb);
    this.pushBox(arr, midX, y1, z1, lx + t, t, t, rgb);
    this.pushBox(arr, x0, y1, midZ, t, t, lz + t, rgb);
    this.pushBox(arr, x1, y1, midZ, t, t, lz + t, rgb);
    // Vertical pillars
    this.pushBox(arr, x0, midY, z0, t, ly, t, rgb);
    this.pushBox(arr, x1, midY, z0, t, ly, t, rgb);
    this.pushBox(arr, x0, midY, z1, t, ly, t, rgb);
    this.pushBox(arr, x1, midY, z1, t, ly, t, rgb);
  },

  // --------------------------------------------------------------------------
  // SCREEN LIFECYCLE
  // --------------------------------------------------------------------------
  open() {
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
    this.state = null;
  },

  initScene() {
    this.stop();
    const container = document.getElementById('screen-kingdom');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!container || !profile) return;

    const kingdom = window.Adilou.Storage.getKingdom();
    const timeMode = kingdom.timeMode || 'day';

    container.innerHTML = `
      <div class="kingdom-root theme-${timeMode}" id="kingdom-root">
        <canvas id="kingdom-canvas" class="kingdom-canvas" aria-label="Mon Royaume Voxel en 3D"></canvas>

        <!-- Projected 2D plot upgrade badges + active NPC speech bubble -->
        <div id="kingdom-markers" class="kingdom-markers"></div>
        <div id="kingdom-bubble" class="kingdom-speech hidden"></div>

        <!-- Top floating frosted-glass HUD -->
        <div class="kingdom-topbar">
          <button type="button" class="k-pill k-btn" id="k-back-btn">⬅️ <span>Village</span></button>
          <div class="k-pill k-rank" id="k-rank-pill"></div>
          <div class="kingdom-top-actions">
            <button type="button" class="k-pill k-btn" id="k-list-btn">📋 <span>Bâtiments</span></button>
            <button type="button" class="k-pill k-btn k-time-pill" id="k-time-btn" title="Avancer l’heure (cycle automatique)"></button>
          </div>
        </div>

        <!-- Subtle onboarding tip -->
        <div class="kingdom-hint" id="k-hint">
          Glisse pour tourner • Molette/pincer pour zoomer • Touche une parcelle ou un habitant !
        </div>

        <!-- Bottom-right camera controls -->
        <div class="kingdom-cam-controls">
          <button type="button" class="k-pill k-btn k-icon-btn" id="k-zoom-in" title="Zoomer">＋</button>
          <button type="button" class="k-pill k-btn k-icon-btn" id="k-zoom-out" title="Dézoomer">−</button>
          <button type="button" class="k-pill k-btn k-icon-btn" id="k-cam-reset" title="Recentrer la vue">↻</button>
        </div>

        <!-- Collapsible side drawer for all 10 buildings -->
        <aside class="kingdom-drawer hidden" id="k-drawer" aria-label="Liste des bâtiments"></aside>

        <!-- Floating selected-plot inspector card -->
        <div class="kingdom-inspector hidden" id="k-inspector" aria-live="polite"></div>
      </div>
    `;

    const canvas = document.getElementById('kingdom-canvas');
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false, preserveDrawingBuffer: true });
    if (!gl) {
      container.innerHTML = `
        <div class="kingdom-fallback">
          <h2>WebGL non disponible</h2>
          <p>Ton navigateur ne peut pas afficher la 3D. Essaie Chrome, Edge ou Safari récent !</p>
          <button type="button" class="btn btn-cream" id="k-err-back">⬅️ Retour au Village</button>
        </div>`;
      document.getElementById('k-err-back')?.addEventListener('click', () => window.Adilou.Village.open());
      return;
    }

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec2 aUV;
      attribute float aShade;
      attribute float aGlow;
      uniform mat4 uMVP;
      uniform vec3 uCamPos;
      varying vec2 vUV;
      varying float vShade;
      varying float vGlow;
      varying float vDist;
      void main() {
        gl_Position = uMVP * vec4(aPos, 1.0);
        vUV = aUV;
        vShade = aShade;
        vGlow = aGlow;
        vDist = length(aPos - uCamPos);
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform sampler2D uTex;
      uniform vec3 uFogColor;
      uniform vec3 uTint;
      uniform float uAmbient;
      uniform float uNightGlow;
      varying vec2 vUV;
      varying float vShade;
      varying float vGlow;
      varying float vDist;
      void main() {
        vec4 c = texture2D(uTex, vUV);
        if (c.a < 0.08) discard;
        vec3 baseLit = c.rgb * vShade * uTint * uAmbient;
        vec3 glowLit = c.rgb * mix(vec3(1.0, 0.96, 0.85), vec3(1.22, 1.06, 0.72), uNightGlow);
        vec3 lit = mix(baseLit, glowLit, vGlow * (0.65 + 0.35 * uNightGlow));
        float fog = clamp((vDist - 52.0) / 58.0, 0.0, 1.0);
        gl_FragColor = vec4(mix(lit, uFogColor, fog), c.a);
      }
    `;
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);

    const vsCol = `attribute vec3 aPos; attribute vec3 aCol; uniform mat4 uMVP; varying vec3 vCol; void main(){ gl_Position = uMVP * vec4(aPos, 1.0); vCol = aCol; }`;
    const fsCol = `precision mediump float; varying vec3 vCol; void main(){ gl_FragColor = vec4(vCol, 1.0); }`;
    const progCol = gl.createProgram();
    gl.attachShader(progCol, compile(gl.VERTEX_SHADER, vsCol));
    gl.attachShader(progCol, compile(gl.FRAGMENT_SHADER, fsCol));
    gl.linkProgram(progCol);

    const atlas = window.Adilou.Voxel.buildAtlas();
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const clouds = [];
    for (let i = 0; i < 10; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      clouds.push({
        x: Math.random() * 76 - 18,
        y: 26 + (i % 3) * 2.2,
        z: side * (28 + (i % 3) * 8) + 20,
        w: 5 + (i % 4),
        d: 3 + (i % 2),
        spd: 0.35 + (i % 3) * 0.16
      });
    }

    const stars = [];
    for (let i = 0; i < 28; i++) {
      const a = i * 2.39996;
      const rad = 36 + (i % 4) * 3.5;
      stars.push({
        x: 20 + Math.cos(a) * rad,
        y: 26 + (i % 5) * 2.4,
        z: 20 + Math.sin(a) * rad,
        sz: 0.34 + (i % 3) * 0.1,
        ph: i * 1.17
      });
    }
    const initPhaseMap = { day: 0.25, sunset: 0.50, night: 0.78 };
    const startPhase = initPhaseMap[timeMode] !== undefined ? initPhaseMap[timeMode] : 0.25;

    const state = {
      gl, canvas, prog, progCol, tex,
      loc: {
        aPos: gl.getAttribLocation(prog, 'aPos'),
        aUV: gl.getAttribLocation(prog, 'aUV'),
        aShade: gl.getAttribLocation(prog, 'aShade'),
        aGlow: gl.getAttribLocation(prog, 'aGlow'),
        uMVP: gl.getUniformLocation(prog, 'uMVP'),
        uCamPos: gl.getUniformLocation(prog, 'uCamPos'),
        uTex: gl.getUniformLocation(prog, 'uTex'),
        uFogColor: gl.getUniformLocation(prog, 'uFogColor'),
        uTint: gl.getUniformLocation(prog, 'uTint'),
        uAmbient: gl.getUniformLocation(prog, 'uAmbient'),
        uNightGlow: gl.getUniformLocation(prog, 'uNightGlow')
      },
      colLoc: {
        aPos: gl.getAttribLocation(progCol, 'aPos'),
        aCol: gl.getAttribLocation(progCol, 'aCol'),
        uMVP: gl.getUniformLocation(progCol, 'uMVP')
      },
      opaqueBuf: gl.createBuffer(),
      transBuf: gl.createBuffer(),
      dynBuf: gl.createBuffer(),
      opaqueCount: 0,
      transCount: 0,
      grid: null,
      buildings: Object.assign({}, kingdom.buildings),
      timeMode,
      dayPhase: startPhase,
      lastTheme: null,
      lastPhaseLabel: '',
      stars,
      // Orbit camera state
      yaw: 0.72,
      pitch: 0.56,
      dist: 42,
      targetX: 20,
      targetY: 5.5,
      targetZ: 20,
      goalTargetX: 20,
      goalTargetY: 5.5,
      goalTargetZ: 20,
      goalDist: 42,
      lastMVP: null,
      lastInvMVP: null,
      selectedPlotId: null,
      hoveredPlotId: null,
      drawerOpen: false,
      clouds,
      npcs: [],
      particles: [],
      smokeTimer: 0,
      bubble: null, // { npcId, text, name, emoji, until }
      t: 0,
      markerEls: new Map(),
      lastMarkersSync: 0,
      pointers: new Map(),
      pinchDist: 0,
      dragMoved: false,
      dragStartX: 0,
      dragStartY: 0,
      lastDragX: 0,
      lastDragY: 0
    };
    this.state = state;

    this.rebuildWorld();
    this.syncNpcs(true);
    this.renderUI();
    this.bindControls();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || (window.innerHeight - 68);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);
    this.cleanupFns.push(() => window.removeEventListener('resize', resize));

    let lastTime = performance.now();
    const loop = (now) => {
      if (!this.state) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      state.t += dt;

      this.updateSimulation(dt);
      this.drawFrame();
      this.updateProjectedOverlays();

      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  },

  rebuildWorld() {
    const st = this.state;
    if (!st) return;
    const grid = this.buildIslandGrid(st.buildings);
    st.grid = grid;
    const mesh = this.buildMeshData(grid);
    const gl = st.gl;

    gl.bindBuffer(gl.ARRAY_BUFFER, st.opaqueBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.opaque, gl.STATIC_DRAW);
    st.opaqueCount = mesh.opaqueCount;

    gl.bindBuffer(gl.ARRAY_BUFFER, st.transBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.trans, gl.STATIC_DRAW);
    st.transCount = mesh.transCount;
  },

  syncNpcs(isInitial = false) {
    const st = this.state;
    if (!st) return;
    const unlocked = this.getUnlockedNpcRoster(st.buildings);
    const existingIds = new Set(st.npcs.map(n => n.id));

    for (const def of unlocked) {
      if (existingIds.has(def.id)) continue;
      if (def.kind === 'bird' || def.kind === 'dragon') {
        st.npcs.push({
          ...def,
          x: 20 + Math.random() * 6 - 3,
          y: 12 + (def.kind === 'dragon' ? 3 : 0),
          z: 20 + Math.random() * 6 - 3,
          yaw: Math.random() * Math.PI * 2,
          orbitCx: def.id === 'hibou' ? 9 : (def.id === 'mouette' ? 30 : 20),
          orbitCz: def.id === 'hibou' ? 21 : (def.id === 'mouette' ? 30 : 6),
          orbitR: def.kind === 'dragon' ? 9 : 6,
          orbitA: Math.random() * Math.PI * 2,
          jumpVel: 0,
          jumpY: 0
        });
      } else {
        const startIdx = (st.npcs.length * 3) % this.ROAD_NODES.length;
        const n0 = this.ROAD_NODES[startIdx];
        const nexts = this.ROAD_EDGES[n0.id] || [0];
        const targetNode = this.ROAD_NODES[nexts[Math.floor(Math.random() * nexts.length)]];
        st.npcs.push({
          ...def,
          x: n0.x + (Math.random() - 0.5) * 0.5,
          y: n0.y,
          z: n0.z + (Math.random() - 0.5) * 0.5,
          laneOff: ((st.npcs.length % 3) - 1) * 0.28,
          yaw: 0,
          nodeId: n0.id,
          targetNodeId: targetNode.id,
          pauseTimer: isInitial ? Math.random() * 1.2 : 0.4,
          walkPhase: Math.random() * Math.PI * 2,
          jumpVel: isInitial ? 0 : 4.2,
          jumpY: 0
        });
      }
    }
  },

  spawnBurst(cx, cy, cz, colors, count = 24) {
    const st = this.state;
    if (!st) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 1.6 + Math.random() * 3.8;
      st.particles.push({
        x: cx + (Math.random() - 0.5) * 2.2,
        y: cy + Math.random() * 1.8,
        z: cz + (Math.random() - 0.5) * 2.2,
        vx: Math.cos(a) * spd,
        vy: 3.2 + Math.random() * 4.5,
        vz: Math.sin(a) * spd,
        size: 0.22 + Math.random() * 0.2,
        rgb: colors[i % colors.length],
        life: 0.8 + Math.random() * 0.6,
        maxLife: 1.4,
        gravity: 9.5
      });
    }
  },

  updateSimulation(dt) {
    const st = this.state;

    // Automatic continuous Day/Night cycle
    st.dayPhase = (st.dayPhase + dt / this.DAY_CYCLE_SECONDS) % 1.0;
    const info = this.getPhaseInfo(st.dayPhase);
    if (info.theme !== st.lastTheme || info.label !== st.lastPhaseLabel) {
      st.lastTheme = info.theme;
      st.lastPhaseLabel = info.label;
      st.timeMode = info.theme;
      const root = document.getElementById('kingdom-root');
      if (root) root.className = `kingdom-root theme-${info.theme}`;
      const timeBtn = document.getElementById('k-time-btn');
      if (timeBtn) timeBtn.innerHTML = `${info.emoji} <span>${info.label}</span>`;
    }

    // Smooth camera focus lerping
    const lerp = Math.min(1, dt * 6);
    st.targetX += (st.goalTargetX - st.targetX) * lerp;
    st.targetY += (st.goalTargetY - st.targetY) * lerp;
    st.targetZ += (st.goalTargetZ - st.targetZ) * lerp;
    st.dist += (st.goalDist - st.dist) * lerp;

    // Drifting clouds
    for (const c of st.clouds) {
      c.x += c.spd * dt;
      if (c.x > 54) c.x = -14;
    }

    // Living NPC movement
    for (const n of st.npcs) {
      if (n.jumpY > 0 || n.jumpVel > 0) {
        n.jumpY += n.jumpVel * dt;
        n.jumpVel -= 14 * dt;
        if (n.jumpY <= 0) { n.jumpY = 0; n.jumpVel = 0; }
      }

      if (n.kind === 'bird' || n.kind === 'dragon') {
        n.orbitA += (n.speed / n.orbitR) * dt;
        const nx = n.orbitCx + Math.cos(n.orbitA) * n.orbitR;
        const nz = n.orbitCz + Math.sin(n.orbitA) * n.orbitR;
        n.yaw = Math.atan2(nx - n.x, nz - n.z);
        n.x = nx;
        n.z = nz;
        n.y = (n.kind === 'dragon' ? 15.2 : 12.6) + Math.sin(st.t * 2.2 + n.orbitA) * 0.65;
      } else {
        if (n.pauseTimer > 0) {
          n.pauseTimer -= dt;
          continue;
        }
        const tn = this.ROAD_NODES[n.targetNodeId];
        if (!tn) continue;
        const tx = tn.x + n.laneOff;
        const tz = tn.z + n.laneOff;
        const dx = tx - n.x, dz = tz - n.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.16) {
          n.x = tx; n.z = tz; n.y = tn.y;
          const prevId = n.nodeId;
          n.nodeId = tn.id;
          const neighbors = this.ROAD_EDGES[tn.id] || [0];
          const choices = neighbors.length > 1 ? neighbors.filter(id => id !== prevId) : neighbors;
          n.targetNodeId = choices[Math.floor(Math.random() * choices.length)];
          if (Math.random() < 0.36) n.pauseTimer = 1.0 + Math.random() * 2.0;
        } else {
          const step = Math.min(d, n.speed * dt);
          n.x += (dx / d) * step;
          n.z += (dz / d) * step;
          n.y = tn.y;
          const targetYaw = Math.atan2(dx, dz);
          let diff = targetYaw - n.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          n.yaw += diff * Math.min(1, dt * 8);
          n.walkPhase += dt * (n.speed * 4.8);
        }
      }
    }

    // Chimney smoke cubes from houses/bakery
    st.smokeTimer += dt;
    if (st.smokeTimer >= 0.45) {
      st.smokeTimer = 0;
      const mnLv = st.buildings.maison_nord || 0;
      const msLv = st.buildings.maison_sud || 0;
      if (mnLv >= 3) {
        st.particles.push({ x: 11.5, y: mnLv >= 4 ? 13.5 : 13.2, z: 12.5, vx: 0.3, vy: 1.15, vz: -0.1, size: 0.35, rgb: [0.92, 0.94, 0.96], life: 2.2, maxLife: 2.2, gravity: -0.05 });
      }
      if (msLv >= 2) {
        st.particles.push({ x: 21.5, y: msLv >= 3 ? 13.8 : 11.8, z: 31.5, vx: 0.25, vy: 1.25, vz: 0.1, size: 0.34, rgb: [0.95, 0.95, 0.97], life: 2.1, maxLife: 2.1, gravity: -0.05 });
      }
    }

    // Update particles
    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        st.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.vy -= p.gravity * dt;
    }

    // Expire NPC speech bubble
    if (st.bubble && performance.now() > st.bubble.until) {
      st.bubble = null;
      document.getElementById('kingdom-bubble')?.classList.add('hidden');
    }
  },

  getPhaseInfo(phase) {
    const p = ((phase % 1) + 1) % 1;
    if (p < 0.12 || p >= 0.92) return { label: 'Aube', emoji: '🌅', theme: 'sunset' };
    if (p < 0.42) return { label: 'Jour', emoji: '☀️', theme: 'day' };
    if (p < 0.62) return { label: 'Soir', emoji: '🌇', theme: 'sunset' };
    return { label: 'Nuit', emoji: '🌙', theme: 'night' };
  },

  computeCycleLighting(phase) {
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    const sunAngle = phase * Math.PI * 2;
    const sunHeight = Math.sin(sunAngle);

    const dayAmt = clamp((sunHeight + 0.18) / 0.55, 0, 1);
    const twilightAmt = Math.max(0, 1 - Math.abs(sunHeight) / 0.34);
    const nightAmt = clamp((-sunHeight - 0.04) / 0.38, 0, 1);

    const daySky = [0.47, 0.78, 0.98];
    const twiSky = [0.95, 0.54, 0.34];
    const nightSky = [0.06, 0.10, 0.22];
    const sky = lerp3(lerp3(nightSky, daySky, dayAmt), twiSky, twilightAmt * 0.85);

    const dayFog = [0.58, 0.84, 0.99];
    const twiFog = [0.95, 0.58, 0.38];
    const nightFog = [0.08, 0.12, 0.26];
    const fog = lerp3(lerp3(nightFog, dayFog, dayAmt), twiFog, twilightAmt * 0.85);

    const tint = lerp3(lerp3([0.55, 0.66, 0.95], [1.0, 1.0, 0.97], dayAmt), [1.12, 0.80, 0.62], twilightAmt * 0.8);
    const ambient = 0.52 + dayAmt * 0.50 + twilightAmt * 0.04;
    const cloudCol = lerp3(lerp3([0.22, 0.27, 0.44], [0.98, 0.99, 1.0], dayAmt), [0.99, 0.78, 0.66], twilightAmt * 0.8);
    const nightGlow = clamp(nightAmt * 0.95 + twilightAmt * 0.55, 0.15, 1.0);

    return { sky, fog, tint, ambient, cloudCol, nightGlow, sunAngle, sunHeight, dayAmt, twilightAmt, nightAmt };
  },

  drawFrame() {
    const st = this.state;
    const gl = st.gl;
    const pal = this.computeCycleLighting(st.dayPhase);

    gl.clearColor(pal.sky[0], pal.sky[1], pal.sky[2], 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    const aspect = (st.canvas.width || 1) / Math.max(1, st.canvas.height || 1);
    const camX = st.targetX + Math.sin(st.yaw) * Math.cos(st.pitch) * st.dist;
    const camY = st.targetY + Math.sin(st.pitch) * st.dist;
    const camZ = st.targetZ + Math.cos(st.yaw) * Math.cos(st.pitch) * st.dist;

    const proj = this.mat4Perspective(0.76, aspect, 0.5, 160);
    const view = this.mat4LookAt(camX, camY, camZ, st.targetX, st.targetY, st.targetZ);
    const mvp = this.mat4Mul(proj, view);
    st.lastMVP = mvp;
    st.lastInvMVP = this.mat4Invert(mvp);

    // 1. Static Textured Voxel World
    gl.useProgram(st.prog);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, st.tex);
    gl.uniform1i(st.loc.uTex, 0);
    gl.uniformMatrix4fv(st.loc.uMVP, false, mvp);
    gl.uniform3f(st.loc.uCamPos, camX, camY, camZ);
    gl.uniform3f(st.loc.uFogColor, pal.fog[0], pal.fog[1], pal.fog[2]);
    gl.uniform3f(st.loc.uTint, pal.tint[0], pal.tint[1], pal.tint[2]);
    gl.uniform1f(st.loc.uAmbient, pal.ambient);
    gl.uniform1f(st.loc.uNightGlow, pal.nightGlow);

    const bindVoxelBuf = (buf) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      const stride = 7 * 4;
      gl.enableVertexAttribArray(st.loc.aPos);
      gl.vertexAttribPointer(st.loc.aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(st.loc.aUV);
      gl.vertexAttribPointer(st.loc.aUV, 2, gl.FLOAT, false, stride, 12);
      gl.enableVertexAttribArray(st.loc.aShade);
      gl.vertexAttribPointer(st.loc.aShade, 1, gl.FLOAT, false, stride, 20);
      gl.enableVertexAttribArray(st.loc.aGlow);
      gl.vertexAttribPointer(st.loc.aGlow, 1, gl.FLOAT, false, stride, 24);
    };

    gl.disable(gl.BLEND);
    if (st.opaqueCount > 0) {
      bindVoxelBuf(st.opaqueBuf);
      gl.drawArrays(gl.TRIANGLES, 0, st.opaqueCount);
    }

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    if (st.transCount > 0) {
      bindVoxelBuf(st.transBuf);
      gl.drawArrays(gl.TRIANGLES, 0, st.transCount);
    }
    gl.disable(gl.BLEND);

    // 2. Dynamic Colored 3D Geometry (NPCs, windmill blades, boat, balloon, astrolabe, clouds, particles, selection box)
    const dyn = [];
    this.appendAnimatedProps(dyn, pal);
    this.appendNpcs(dyn);
    this.appendClouds(dyn, pal);
    this.appendParticles(dyn);
    this.appendSelectionHighlights(dyn);

    if (dyn.length > 0) {
      gl.useProgram(st.progCol);
      gl.uniformMatrix4fv(st.colLoc.uMVP, false, mvp);
      gl.bindBuffer(gl.ARRAY_BUFFER, st.dynBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dyn), gl.DYNAMIC_DRAW);
      const stride = 6 * 4;
      gl.enableVertexAttribArray(st.colLoc.aPos);
      gl.vertexAttribPointer(st.colLoc.aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(st.colLoc.aCol);
      gl.vertexAttribPointer(st.colLoc.aCol, 3, gl.FLOAT, false, stride, 12);
      gl.drawArrays(gl.TRIANGLES, 0, dyn.length / 6);
    }
  },

  appendAnimatedProps(dyn, pal) {
    const st = this.state;
    const t = st.t;

    // Animated Windmill Blades (moulin >= 2)
    const mLv = st.buildings.moulin || 0;
    if (mLv >= 2) {
      const mx = 11.5, my = mLv >= 3 ? 11.6 : 9.8, mz = 27.6;
      const bladeLen = mLv >= 4 ? 3.8 : 3.0;
      const bladeCol = mLv >= 4 ? [0.98, 0.85, 0.24] : [0.97, 0.96, 0.92];
      const ang = t * 1.45;
      this.pushBox(dyn, mx, my, mz, 0.55, 0.55, 0.55, [0.46, 0.28, 0.14]);
      for (let i = 0; i < 4; i++) {
        const a = ang + i * (Math.PI * 0.5);
        const bx = mx + Math.cos(a) * (bladeLen * 0.5);
        const by = my + Math.sin(a) * (bladeLen * 0.5);
        this.pushBox(dyn, bx, by, mz - 0.15, Math.abs(Math.cos(a)) * bladeLen + 0.35, Math.abs(Math.sin(a)) * bladeLen + 0.35, 0.14, bladeCol);
        // Subtle sail tip
        const tx = mx + Math.cos(a) * bladeLen * 0.85;
        const ty = my + Math.sin(a) * bladeLen * 0.85;
        this.pushBox(dyn, tx, ty, mz - 0.25, 0.42, 0.42, 0.14, [0.92, 0.35, 0.28]);
      }
    }

    // Bobbing Boat / Sailboat at Port (port >= 1)
    const pLv = st.buildings.port || 0;
    if (pLv >= 1) {
      const bob = Math.sin(t * 2.1) * 0.14;
      const drift = Math.sin(t * 0.65) * 0.45;
      const bx = 33.4 + drift, by = 3.0 + bob, bz = 32.8;
      this.pushBox(dyn, bx, by, bz, 1.5, 0.48, 2.8, [0.58, 0.32, 0.14]);
      this.pushBox(dyn, bx, by + 0.32, bz, 1.2, 0.16, 2.2, [0.78, 0.50, 0.24]);
      if (pLv >= 2) {
        this.pushBox(dyn, bx, by + 1.55, bz, 0.18, 2.4, 0.18, [0.42, 0.24, 0.10]);
        this.pushBox(dyn, bx, by + 1.9, bz + 0.35, 1.35, 1.35, 0.12, pLv >= 4 ? [0.99, 0.85, 0.25] : [0.98, 0.98, 0.98], Math.sin(t * 1.1) * 0.15);
      }
      if (pLv >= 3) {
        // Rotating lighthouse light beam
        const topY = pLv >= 4 ? 13.5 : 11.5;
        const beamA = t * 1.6;
        const beamCol = pal.nightAmt > 0.3 ? [1.0, 0.95, 0.42] : [1.0, 0.97, 0.72];
        for (let k = 1; k <= 4; k++) {
          this.pushBox(dyn, 28.5 + Math.cos(beamA) * k * 1.6, topY, 28.5 + Math.sin(beamA) * k * 1.6, 0.45 + k * 0.1, 0.32, 0.45 + k * 0.1, beamCol, beamA);
        }
      }
    }

    // Floating Hot-Air Balloon over North Hilltop (tour_guet >= 3)
    const tgLv = st.buildings.tour_guet || 0;
    if (tgLv >= 3) {
      const floatY = 16.5 + Math.sin(t * 1.1) * 0.9;
      const fx = 23.0 + Math.cos(t * 0.45) * 1.6;
      const fz = 4.5 + Math.sin(t * 0.45) * 1.2;
      this.pushBox(dyn, fx, floatY - 2.1, fz, 0.9, 0.7, 0.9, [0.58, 0.34, 0.15]);
      this.pushBox(dyn, fx, floatY - 1.3, fz, 0.1, 1.0, 0.1, [0.35, 0.22, 0.1]);
      this.pushBox(dyn, fx, floatY + 0.5, fz, 2.5, 2.5, 2.5, [0.95, 0.32, 0.36]);
      this.pushBox(dyn, fx, floatY + 0.5, fz, 2.65, 0.85, 2.65, [0.99, 0.82, 0.20]);
      this.pushBox(dyn, fx, floatY + 1.8, fz, 1.7, 0.7, 1.7, [0.98, 0.98, 0.98]);
    }

    // Rotating Golden Astrolabe over Observatoire (observatoire >= 4)
    if ((st.buildings.observatoire || 0) >= 4) {
      const ox = 31.5, oy = 18.2 + Math.sin(t * 2) * 0.3, oz = 13.5;
      this.pushBox(dyn, ox, oy, oz, 0.9, 0.9, 0.9, [0.99, 0.86, 0.2], t * 1.8, t * 1.1);
      this.pushBox(dyn, ox, oy, oz, 1.9, 0.16, 0.16, [0.18, 0.88, 0.96], -t * 2.1);
      this.pushBox(dyn, ox, oy, oz, 0.16, 0.16, 1.9, [0.18, 0.88, 0.96], t * 1.6);
    }

    // Orbiting 3D Sun & Moon arcing smoothly across the sky
    const R = 44;
    const sunX = 20 + Math.cos(pal.sunAngle) * R;
    const sunY = 6 + Math.sin(pal.sunAngle) * 34;
    const sunZ = -8;
    if (sunY > 1) {
      this.pushBox(dyn, sunX, sunY, sunZ, 4.4, 4.4, 4.4, [1.0, 0.85, 0.24]);
      this.pushBox(dyn, sunX, sunY, sunZ + 0.35, 3.0, 3.0, 4.0, [1.0, 0.97, 0.72]);
    }
    const moonA = pal.sunAngle + Math.PI;
    const moonX = 20 + Math.cos(moonA) * R;
    const moonY = 6 + Math.sin(moonA) * 34;
    const moonZ = -8;
    if (moonY > 1) {
      this.pushBox(dyn, moonX, moonY, moonZ, 3.6, 3.6, 3.6, [0.90, 0.94, 1.0]);
      this.pushBox(dyn, moonX + 0.4, moonY + 0.4, moonZ + 0.2, 2.2, 2.2, 3.3, [0.76, 0.82, 0.96]);
    }

    // Twinkling stars fading in smoothly at dusk and out at dawn
    if (pal.nightAmt > 0.05) {
      const k = pal.nightAmt;
      const starCol = [
        pal.sky[0] + (1.0 - pal.sky[0]) * k,
        pal.sky[1] + (0.98 - pal.sky[1]) * k,
        pal.sky[2] + (0.85 - pal.sky[2]) * k
      ];
      for (const s of st.stars) {
        const szBox = s.sz + Math.sin(t * 3 + s.ph) * 0.08;
        this.pushBox(dyn, s.x, s.y, s.z, szBox, szBox, szBox, starCol);
      }
    }
  },

  appendNpcs(dyn) {
    const st = this.state;
    const t = st.t;

    for (const n of st.npcs) {
      const baseY = n.y + (n.jumpY || 0);
      const yaw = n.yaw || 0;
      const swing = (n.pauseTimer > 0) ? 0 : Math.sin(n.walkPhase || 0) * 0.38;

      if (n.kind === 'human') {
        const skin = this.hexToRgb(n.skin || '#f6c8a8');
        const hair = this.hexToRgb(n.hair || '#5c3a21');
        const tunic = this.hexToRgb(n.tunic || '#3b82f6');
        const pants = this.hexToRgb(n.pants || '#1e293b');
        // Legs
        this.pushBox(dyn, n.x - Math.cos(yaw) * 0.14, baseY + 0.32, n.z + Math.sin(yaw) * 0.14, 0.22, 0.64, 0.24, pants, yaw, swing);
        this.pushBox(dyn, n.x + Math.cos(yaw) * 0.14, baseY + 0.32, n.z - Math.sin(yaw) * 0.14, 0.22, 0.64, 0.24, pants, yaw, -swing);
        // Torso
        this.pushBox(dyn, n.x, baseY + 0.92, n.z, 0.52, 0.62, 0.30, tunic, yaw);
        // Arms
        this.pushBox(dyn, n.x - Math.cos(yaw) * 0.36, baseY + 0.92, n.z + Math.sin(yaw) * 0.36, 0.20, 0.56, 0.20, tunic, yaw, -swing);
        this.pushBox(dyn, n.x + Math.cos(yaw) * 0.36, baseY + 0.92, n.z - Math.sin(yaw) * 0.36, 0.20, 0.56, 0.20, tunic, yaw, swing);
        // Head + hair + cute pixel eyes + optional hat
        this.pushBox(dyn, n.x, baseY + 1.50, n.z, 0.48, 0.48, 0.48, skin, yaw);
        this.pushBox(dyn, n.x, baseY + 1.72, n.z, 0.51, 0.14, 0.51, hair, yaw);
        const eyeCol = [0.12, 0.12, 0.14];
        const fx = Math.sin(yaw) * 0.245, fz = Math.cos(yaw) * 0.245;
        const rx = Math.cos(yaw) * 0.11, rz = -Math.sin(yaw) * 0.11;
        this.pushBox(dyn, n.x + fx - rx, baseY + 1.52, n.z + fz - rz, 0.08, 0.09, 0.05, eyeCol, yaw);
        this.pushBox(dyn, n.x + fx + rx, baseY + 1.52, n.z + fz + rz, 0.08, 0.09, 0.05, eyeCol, yaw);
        if (n.hat) {
          this.pushBox(dyn, n.x, baseY + 1.84, n.z, 0.56, 0.16, 0.56, this.hexToRgb(n.hat), yaw);
        }
      } else if (n.kind === 'fox') {
        const orange = this.hexToRgb('#f97316');
        const white = [0.99, 0.98, 0.96];
        this.pushBox(dyn, n.x, baseY + 0.42, n.z, 0.46, 0.42, 0.78, orange, yaw);
        this.pushBox(dyn, n.x + Math.sin(yaw) * 0.42, baseY + 0.68, n.z + Math.cos(yaw) * 0.42, 0.48, 0.44, 0.48, orange, yaw);
        this.pushBox(dyn, n.x + Math.sin(yaw) * 0.66, baseY + 0.60, n.z + Math.cos(yaw) * 0.66, 0.26, 0.20, 0.22, white, yaw);
        // Cute pointed ears
        this.pushBox(dyn, n.x + Math.sin(yaw) * 0.40 - Math.cos(yaw) * 0.16, baseY + 0.96, n.z + Math.cos(yaw) * 0.40 + Math.sin(yaw) * 0.16, 0.14, 0.18, 0.12, orange, yaw);
        this.pushBox(dyn, n.x + Math.sin(yaw) * 0.40 + Math.cos(yaw) * 0.16, baseY + 0.96, n.z + Math.cos(yaw) * 0.40 - Math.sin(yaw) * 0.16, 0.14, 0.18, 0.12, orange, yaw);
        // Fluffy white-tipped tail wagging
        const wag = Math.sin(t * 7) * 0.35;
        this.pushBox(dyn, n.x - Math.sin(yaw) * 0.56, baseY + 0.52, n.z - Math.cos(yaw) * 0.56, 0.24, 0.24, 0.46, white, yaw + wag);
      } else if (n.kind === 'sheep') {
        const wool = this.hexToRgb(n.color || '#f1f5f9');
        const face = [0.28, 0.25, 0.24];
        this.pushBox(dyn, n.x, baseY + 0.56, n.z, 0.72, 0.58, 0.88, wool, yaw);
        this.pushBox(dyn, n.x + Math.sin(yaw) * 0.5, baseY + 0.64, n.z + Math.cos(yaw) * 0.5, 0.38, 0.36, 0.36, face, yaw);
        for (const sx of [-0.22, 0.22]) {
          for (const sz of [-0.26, 0.26]) {
            this.pushBox(dyn, n.x + sx, baseY + 0.16, n.z + sz, 0.16, 0.32, 0.16, face);
          }
        }
      } else if (n.kind === 'dog' || n.kind === 'cat') {
        const col = this.hexToRgb(n.color || '#d97706');
        this.pushBox(dyn, n.x, baseY + 0.32, n.z, 0.36, 0.30, 0.62, col, yaw);
        this.pushBox(dyn, n.x + Math.sin(yaw) * 0.34, baseY + 0.52, n.z + Math.cos(yaw) * 0.34, 0.36, 0.34, 0.34, col, yaw);
        this.pushBox(dyn, n.x - Math.sin(yaw) * 0.38, baseY + 0.46, n.z - Math.cos(yaw) * 0.38, 0.14, 0.28, 0.14, col, yaw + Math.sin(t * 8) * 0.3);
      } else if (n.kind === 'bird' || n.kind === 'dragon') {
        const col = this.hexToRgb(n.color || '#f8fafc');
        const flap = Math.sin(t * (n.kind === 'dragon' ? 6 : 12)) * 0.45;
        const sc = n.kind === 'dragon' ? 1.85 : 1.0;
        this.pushBox(dyn, n.x, baseY, n.z, 0.42 * sc, 0.34 * sc, 0.62 * sc, col, yaw);
        // Wings
        this.pushBox(dyn, n.x - Math.cos(yaw) * 0.58 * sc, baseY + 0.1 + flap * 0.4 * sc, n.z + Math.sin(yaw) * 0.58 * sc, 0.72 * sc, 0.12 * sc, 0.34 * sc, col, yaw);
        this.pushBox(dyn, n.x + Math.cos(yaw) * 0.58 * sc, baseY + 0.1 + flap * 0.4 * sc, n.z - Math.sin(yaw) * 0.58 * sc, 0.72 * sc, 0.12 * sc, 0.34 * sc, col, yaw);
        if (n.kind === 'dragon') {
          this.pushBox(dyn, n.x + Math.sin(yaw) * 0.78, baseY + 0.25, n.z + Math.cos(yaw) * 0.78, 0.55, 0.48, 0.6, [0.98, 0.75, 0.16], yaw);
        }
      }
    }
  },

  appendClouds(dyn, pal) {
    const st = this.state;
    const cCol = pal.cloudCol;
    for (const c of st.clouds) {
      this.pushBox(dyn, c.x, c.y, c.z, c.w, 0.9, c.d, cCol);
      this.pushBox(dyn, c.x + 0.4, c.y + 0.55, c.z, c.w * 0.6, 0.65, c.d * 0.7, cCol);
    }
  },

  appendParticles(dyn) {
    for (const p of this.state.particles) {
      const s = p.size * Math.min(1, p.life / (p.maxLife * 0.4));
      this.pushBox(dyn, p.x, p.y, p.z, s, s, s, p.rgb);
    }
  },

  appendSelectionHighlights(dyn) {
    const st = this.state;
    const pulse = 0.5 + 0.5 * Math.sin(st.t * 5);
    const drawPlotBox = (id, col) => {
      const def = window.Adilou.Config.getKingdomBuilding(id);
      if (!def) return;
      const r = def.radius + 0.58;
      this.pushLineBox(dyn, def.cx + 0.5 - r, def.baseY + 0.95, def.cz + 0.5 - r, def.cx + 0.5 + r, def.baseY + 2.1 + pulse * 0.25, def.cz + 0.5 + r, col, 0.11);
    };
    if (st.hoveredPlotId && st.hoveredPlotId !== st.selectedPlotId) {
      drawPlotBox(st.hoveredPlotId, [1.0, 0.95, 0.45]);
    }
    if (st.selectedPlotId) {
      drawPlotBox(st.selectedPlotId, [0.98, 0.68, 0.12]);
    }
  },

  // --------------------------------------------------------------------------
  // RAYCASTING (NPCs first, then plot bounding boxes)
  // --------------------------------------------------------------------------
  screenToRay(clientX, clientY) {
    const st = this.state;
    if (!st || !st.lastInvMVP) return null;
    const rect = st.canvas.getBoundingClientRect();
    const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = 1 - ((clientY - rect.top) / Math.max(1, rect.height)) * 2;
    const unproj = (z) => {
      const m = st.lastInvMVP;
      const x = m[0] * nx + m[4] * ny + m[8] * z + m[12];
      const y = m[1] * nx + m[5] * ny + m[9] * z + m[13];
      const zz = m[2] * nx + m[6] * ny + m[10] * z + m[14];
      const w = m[3] * nx + m[7] * ny + m[11] * z + m[15] || 1;
      return [x / w, y / w, zz / w];
    };
    const pNear = unproj(-1);
    const pFar = unproj(1);
    let dx = pFar[0] - pNear[0], dy = pFar[1] - pNear[1], dz = pFar[2] - pNear[2];
    const len = Math.hypot(dx, dy, dz) || 1;
    return { ox: pNear[0], oy: pNear[1], oz: pNear[2], dx: dx / len, dy: dy / len, dz: dz / len };
  },

  pickAt(clientX, clientY, allowNpc = true) {
    const st = this.state;
    const ray = this.screenToRay(clientX, clientY);
    if (!ray) return null;

    // 1. Check active NPC spheres (generous tap radius for tablets)
    if (allowNpc) {
      let bestNpc = null, bestT = Infinity;
      for (const n of st.npcs) {
        const cy = n.y + (n.jumpY || 0) + (n.kind === 'human' ? 1.0 : 0.55);
        const rad = n.kind === 'dragon' ? 1.9 : 1.35;
        const ocx = n.x - ray.ox, ocy = cy - ray.oy, ocz = n.z - ray.oz;
        const proj = ocx * ray.dx + ocy * ray.dy + ocz * ray.dz;
        if (proj < 0) continue;
        const d2 = ocx * ocx + ocy * ocy + ocz * ocz - proj * proj;
        if (d2 <= rad * rad && proj < bestT) {
          bestT = proj;
          bestNpc = n;
        }
      }
      if (bestNpc) return { type: 'npc', npc: bestNpc };
    }

    // 2. Check plot AABBs
    let bestPlot = null, bestPlotT = Infinity;
    for (const def of window.Adilou.Config.KINGDOM_BUILDINGS) {
      const lv = st.buildings[def.id] || 0;
      const r = def.radius + 0.65;
      const minX = def.cx + 0.5 - r, maxX = def.cx + 0.5 + r;
      const minY = def.baseY, maxY = def.baseY + (lv === 0 ? 2.5 : 4.2 + lv * 2.1);
      const minZ = def.cz + 0.5 - r, maxZ = def.cz + 0.5 + r;

      let tMin = 0, tMax = Infinity;
      const axes = [
        [ray.ox, ray.dx, minX, maxX],
        [ray.oy, ray.dy, minY, maxY],
        [ray.oz, ray.dz, minZ, maxZ]
      ];
      let hit = true;
      for (const [o, d, lo, hi] of axes) {
        if (Math.abs(d) < 1e-6) {
          if (o < lo || o > hi) { hit = false; break; }
        } else {
          let t1 = (lo - o) / d, t2 = (hi - o) / d;
          if (t1 > t2) [t1, t2] = [t2, t1];
          tMin = Math.max(tMin, t1);
          tMax = Math.min(tMax, t2);
          if (tMin > tMax) { hit = false; break; }
        }
      }
      if (hit && tMin < bestPlotT) {
        bestPlotT = tMin;
        bestPlot = def;
      }
    }
    if (bestPlot) return { type: 'plot', plot: bestPlot };
    return null;
  },

  projectPoint(wx, wy, wz) {
    const st = this.state;
    if (!st || !st.lastMVP) return null;
    const m = st.lastMVP;
    const x = m[0] * wx + m[4] * wy + m[8] * wz + m[12];
    const y = m[1] * wx + m[5] * wy + m[9] * wz + m[13];
    const w = m[3] * wx + m[7] * wy + m[11] * wz + m[15];
    if (w <= 0.2) return null;
    const rect = st.canvas.getBoundingClientRect();
    return {
      x: ((x / w) * 0.5 + 0.5) * rect.width,
      y: (0.5 - (y / w) * 0.5) * rect.height
    };
  },

  updateProjectedOverlays() {
    const st = this.state;
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!st || !profile) return;

    // 1. Update active NPC speech bubble position
    const bubbleEl = document.getElementById('kingdom-bubble');
    if (st.bubble && bubbleEl) {
      const npc = st.npcs.find(n => n.id === st.bubble.npcId);
      if (npc) {
        const pt = this.projectPoint(npc.x, npc.y + (npc.jumpY || 0) + (npc.kind === 'human' ? 2.45 : 1.55), npc.z);
        if (pt && pt.x > -40 && pt.x < window.innerWidth + 40 && pt.y > 0 && pt.y < window.innerHeight) {
          bubbleEl.style.left = `${pt.x}px`;
          bubbleEl.style.top = `${pt.y}px`;
          bubbleEl.classList.remove('hidden');
        } else {
          bubbleEl.classList.add('hidden');
        }
      }
    }

    // 2. Subtle floating upgrade/build badges over plots that are ready!
    const markersRoot = document.getElementById('kingdom-markers');
    if (!markersRoot) return;
    for (const def of window.Adilou.Config.KINGDOM_BUILDINGS) {
      const lv = st.buildings[def.id] || 0;
      const next = lv < 4 ? def.levels[lv] : null;
      const isReady = !!next && profile.coins >= next.cost && profile.stars >= next.minStars;
      let el = st.markerEls.get(def.id);
      if (!isReady) {
        if (el) el.style.display = 'none';
        continue;
      }
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'k-plot-badge';
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          window.Adilou.Audio.playClick();
          this.selectPlot(def.id);
        });
        markersRoot.appendChild(el);
        st.markerEls.set(def.id, el);
      }
      const label = lv === 0 ? `＋ ${next.cost}☀️` : `⬆ ${next.cost}☀️`;
      if (el.textContent !== label) el.textContent = label;
      const pt = this.projectPoint(def.cx + 0.5, def.baseY + (lv === 0 ? 2.6 : 4.6 + lv * 1.9), def.cz + 0.5);
      if (pt && pt.x > 30 && pt.x < markersRoot.clientWidth - 30 && pt.y > 62 && pt.y < markersRoot.clientHeight - 30) {
        el.style.display = 'inline-flex';
        el.style.left = `${pt.x}px`;
        el.style.top = `${pt.y}px`;
      } else {
        el.style.display = 'none';
      }
    }
  },

  // --------------------------------------------------------------------------
  // INTERACTIONS, UPGRADES & UI PANELS
  // --------------------------------------------------------------------------
  selectPlot(plotId) {
    const st = this.state;
    if (!st) return;
    st.selectedPlotId = plotId;
    const def = window.Adilou.Config.getKingdomBuilding(plotId);
    if (def) {
      st.goalTargetX = def.cx + 0.5;
      st.goalTargetY = def.baseY + 2.2;
      st.goalTargetZ = def.cz + 0.5;
      st.goalDist = Math.min(st.goalDist, 28);
    }
    this.renderInspector();
    if (st.drawerOpen) this.renderDrawer();
    document.getElementById('k-hint')?.classList.add('hidden');
  },

  interactNpc(npc) {
    const st = this.state;
    if (!st || !npc) return;
    npc.jumpVel = 5.2;
    npc.pauseTimer = Math.max(npc.pauseTimer || 0, 2.2);
    const lines = npc.lines || ['Coucou !'];
    const text = lines[Math.floor(Math.random() * lines.length)];
    st.bubble = { npcId: npc.id, name: npc.name, emoji: npc.emoji, text, until: performance.now() + 4500 };

    const bubbleEl = document.getElementById('kingdom-bubble');
    if (bubbleEl) {
      bubbleEl.innerHTML = `<span class="kb-head">${npc.emoji} ${npc.name}</span><span class="kb-text">${text}</span>`;
      bubbleEl.classList.remove('hidden');
    }
    this.spawnBurst(npc.x, npc.y + 1.5, npc.z, [[1, 0.85, 0.2], [1, 0.42, 0.65], [0.4, 0.9, 1]], 10);
    window.Adilou.Audio.playPop();
    window.Adilou.Audio.speak(text);
  },

  performUpgrade(plotId) {
    const st = this.state;
    const profile = window.Adilou.Storage.getActiveProfile();
    const def = window.Adilou.Config.getKingdomBuilding(plotId);
    if (!st || !profile || !def) return;

    const curLv = st.buildings[plotId] || 0;
    if (curLv >= 4) return;
    const nextLv = curLv + 1;
    const nextDef = def.levels[curLv];
    if (profile.coins < nextDef.cost) {
      window.Adilou.App.toast(`Il manque ${nextDef.cost - profile.coins} soleils ☀️ !`);
      return;
    }
    if (profile.stars < nextDef.minStars) {
      window.Adilou.App.toast(`Il faut ${nextDef.minStars} étoiles ⭐ pour ce niveau !`);
      return;
    }

    const previewB = Object.assign({}, st.buildings, { [plotId]: nextLv });
    const npcCountAfter = this.getUnlockedNpcCount(previewB);

    const { newlyUnlocked } = window.Adilou.Storage.upgradeKingdomBuilding(plotId, nextDef.cost, nextLv, npcCountAfter);
    st.buildings[plotId] = nextLv;

    const prevNpcs = st.npcs.length;
    this.rebuildWorld();
    this.syncNpcs(false);
    const addedNpc = st.npcs.length > prevNpcs ? st.npcs[st.npcs.length - 1] : null;

    this.spawnBurst(def.cx + 0.5, def.baseY + 2.5 + nextLv * 1.4, def.cz + 0.5, [
      [0.98, 0.84, 0.16], [0.95, 0.42, 0.25], [0.22, 0.88, 0.96], [0.30, 0.88, 0.42]
    ], 34);

    window.Adilou.Audio.playFanfare();
    window.Adilou.App.launchConfetti();
    window.Adilou.App.updateHUD(true);
    this.renderUI();

    if (addedNpc) {
      this.interactNpc(addedNpc);
      window.Adilou.App.toast(`🎉 ${nextDef.name} construit ! ${addedNpc.emoji} ${addedNpc.name} arrive !`);
    } else {
      window.Adilou.App.toast(`✨ ${nextDef.name} (Nv.${nextLv}) construit !`);
    }
    if (newlyUnlocked.length > 0) {
      const stk = window.Adilou.Config.STICKERS.find(s => s.id === newlyUnlocked[0]);
      if (stk) setTimeout(() => window.Adilou.App.toast(`🏅 Autocollant : ${stk.emoji} ${stk.name} !`), 1200);
    }
  },

  cycleTimeMode() {
    const st = this.state;
    if (!st) return;
    const stops = [0.25, 0.50, 0.78, 0.02]; // Jour -> Soir -> Nuit -> Aube
    let bestIdx = 0;
    for (let i = 0; i < stops.length; i++) {
      if (Math.abs(st.dayPhase - stops[i]) < Math.abs(st.dayPhase - stops[bestIdx])) bestIdx = i;
    }
    const nextPhase = stops[(bestIdx + 1) % stops.length];
    st.dayPhase = nextPhase;
    const info = this.getPhaseInfo(nextPhase);
    st.timeMode = info.theme;
    st.lastTheme = info.theme;
    st.lastPhaseLabel = info.label;
    window.Adilou.Storage.setKingdomTimeMode(info.theme);
    const root = document.getElementById('kingdom-root');
    if (root) root.className = `kingdom-root theme-${info.theme}`;
    const timeBtn = document.getElementById('k-time-btn');
    if (timeBtn) timeBtn.innerHTML = `${info.emoji} <span>${info.label}</span>`;
    window.Adilou.Audio.playClick();
  },

  renderUI() {
    const st = this.state;
    if (!st) return;
    const totals = this.getTotals(st.buildings);
    const rank = window.Adilou.Config.getKingdomRank(totals.totalLevels);
    const npcCount = this.getUnlockedNpcCount(st.buildings);

    const rankPill = document.getElementById('k-rank-pill');
    if (rankPill) {
      rankPill.innerHTML = `<span class="kr-emoji">${rank.emoji}</span> <strong>${rank.name}</strong> <span class="kr-sep">•</span> <span>${totals.totalLevels}/${totals.maxLevels}</span> <span class="kr-sep">•</span> <span>👥 ${npcCount}</span>`;
    }
    const timeBtn = document.getElementById('k-time-btn');
    if (timeBtn) {
      const info = this.getPhaseInfo(st.dayPhase);
      st.lastTheme = info.theme;
      st.lastPhaseLabel = info.label;
      timeBtn.innerHTML = `${info.emoji} <span>${info.label}</span>`;
    }
    this.renderInspector();
    this.renderDrawer();
  },

  renderInspector() {
    const st = this.state;
    const el = document.getElementById('k-inspector');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!st || !el || !profile) return;

    if (!st.selectedPlotId) {
      el.classList.add('hidden');
      return;
    }
    const def = window.Adilou.Config.getKingdomBuilding(st.selectedPlotId);
    if (!def) { el.classList.add('hidden'); return; }

    const curLv = st.buildings[def.id] || 0;
    const next = curLv < 4 ? def.levels[curLv] : null;
    const curTitle = curLv > 0 ? def.levels[curLv - 1].name : 'Parcelle libre';
    const pips = [1, 2, 3, 4].map(i => `<span class="ki-pip ${i <= curLv ? 'on' : ''}"></span>`).join('');

    let actionHtml = '';
    if (!next) {
      actionHtml = `<div class="ki-max-badge">🏆 Niveau Maximum atteint !</div>`;
    } else {
      const hasCoins = profile.coins >= next.cost;
      const hasStars = profile.stars >= next.minStars;
      const canBuild = hasCoins && hasStars;
      const reqParts = [`<span class="ki-req ${hasCoins ? 'ok' : 'no'}">${next.cost} ☀️</span>`];
      if (next.minStars > 0) {
        reqParts.push(`<span class="ki-req ${hasStars ? 'ok' : 'no'}">${next.minStars} ⭐</span>`);
      }
      const btnLabel = curLv === 0 ? `🔨 Construire` : `⬆️ Améliorer Nv.${curLv + 1}`;
      actionHtml = `
        <div class="ki-next">
          <div class="ki-next-title">${curLv === 0 ? 'Prochaine construction' : 'Amélioration'} : <strong>${next.name}</strong></div>
          <div class="ki-next-perk">✨ Débloque : ${next.unlocksNpc}</div>
          <div class="ki-reqs">${reqParts.join('')}</div>
          <button type="button" class="btn ${canBuild ? 'btn-green' : 'btn-cream'} ki-upgrade-btn" id="ki-upgrade-btn" ${canBuild ? '' : 'disabled'}>
            ${btnLabel} (${next.cost} ☀️)
          </button>
          ${!hasStars ? `<div class="ki-lock-msg">Gagne encore ${next.minStars - profile.stars} ⭐ dans les exercices pour débloquer !</div>` : ''}
        </div>`;
    }

    el.innerHTML = `
      <button type="button" class="ki-close" id="ki-close-btn" aria-label="Fermer">✕</button>
      <div class="ki-head">
        <span class="ki-emoji">${def.emoji}</span>
        <div>
          <div class="ki-cat">${def.category}</div>
          <h3 class="ki-name">${def.name}</h3>
          <div class="ki-sub">${curTitle} • Nv.${curLv}/4</div>
        </div>
      </div>
      <div class="ki-pips">${pips}</div>
      <p class="ki-desc">${def.desc}</p>
      ${actionHtml}
    `;
    el.classList.remove('hidden');

    document.getElementById('ki-close-btn')?.addEventListener('click', () => {
      st.selectedPlotId = null;
      st.goalTargetX = 20;
      st.goalTargetY = 5.5;
      st.goalTargetZ = 20;
      el.classList.add('hidden');
      if (st.drawerOpen) this.renderDrawer();
    });
    document.getElementById('ki-upgrade-btn')?.addEventListener('click', () => {
      this.performUpgrade(def.id);
    });
  },

  renderDrawer() {
    const st = this.state;
    const el = document.getElementById('k-drawer');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!st || !el || !profile) return;
    el.classList.toggle('hidden', !st.drawerOpen);
    if (!st.drawerOpen) return;

    const rows = window.Adilou.Config.KINGDOM_BUILDINGS.map(def => {
      const lv = st.buildings[def.id] || 0;
      const next = lv < 4 ? def.levels[lv] : null;
      const ready = !!next && profile.coins >= next.cost && profile.stars >= next.minStars;
      const status = !next ? 'MAX' : `${next.cost}☀️${next.minStars > 0 ? ` ${next.minStars}⭐` : ''}`;
      return `
        <button type="button" class="kd-row ${st.selectedPlotId === def.id ? 'sel' : ''} ${ready ? 'ready' : ''}" data-kd-plot="${def.id}">
          <span class="kd-emoji">${def.emoji}</span>
          <span class="kd-info">
            <span class="kd-title">${def.name}</span>
            <span class="kd-lv">Nv.${lv}/4 ${lv > 0 ? def.levels[lv - 1].name : 'Libre'}</span>
          </span>
          <span class="kd-cost ${ready ? 'ok' : ''}">${status}</span>
        </button>`;
    }).join('');

    el.innerHTML = `
      <div class="kd-head">
        <strong>🏗️ Mes 10 bâtiments</strong>
        <button type="button" class="ki-close" id="kd-close-btn" aria-label="Fermer">✕</button>
      </div>
      <div class="kd-list">${rows}</div>
    `;

    document.getElementById('kd-close-btn')?.addEventListener('click', () => {
      st.drawerOpen = false;
      this.renderDrawer();
    });
    el.querySelectorAll('[data-kd-plot]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        this.selectPlot(btn.dataset.kdPlot);
        if (window.innerWidth <= 840) {
          st.drawerOpen = false;
          this.renderDrawer();
        }
      });
    });
  },

  bindControls() {
    const st = this.state;
    const canvas = st.canvas;

    document.getElementById('k-back-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Village.open();
    });
    document.getElementById('k-time-btn')?.addEventListener('click', () => this.cycleTimeMode());
    document.getElementById('k-list-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      st.drawerOpen = !st.drawerOpen;
      this.renderDrawer();
    });
    document.getElementById('k-zoom-in')?.addEventListener('click', () => {
      st.goalDist = Math.max(18, st.goalDist - 6);
    });
    document.getElementById('k-zoom-out')?.addEventListener('click', () => {
      st.goalDist = Math.min(54, st.goalDist + 6);
    });
    document.getElementById('k-cam-reset')?.addEventListener('click', () => {
      st.yaw = 0.72;
      st.pitch = 0.56;
      st.goalDist = 42;
      st.goalTargetX = 20;
      st.goalTargetY = 5.5;
      st.goalTargetZ = 20;
      st.selectedPlotId = null;
      this.renderInspector();
    });

    // Pointer orbit, pinch-zoom & click/tap picking
    const onDown = (e) => {
      canvas.setPointerCapture?.(e.pointerId);
      st.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (st.pointers.size === 1) {
        st.dragMoved = false;
        st.dragStartX = e.clientX;
        st.dragStartY = e.clientY;
        st.lastDragX = e.clientX;
        st.lastDragY = e.clientY;
      } else if (st.pointers.size === 2) {
        const pts = Array.from(st.pointers.values());
        st.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        st.dragMoved = true;
      }
    };

    const onMove = (e) => {
      if (st.pointers.has(e.pointerId)) {
        st.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (st.pointers.size === 2) {
          const pts = Array.from(st.pointers.values());
          const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (st.pinchDist > 0) {
            st.goalDist = Math.max(18, Math.min(54, st.goalDist - (d - st.pinchDist) * 0.08));
          }
          st.pinchDist = d;
          return;
        }
        const dx = e.clientX - st.lastDragX;
        const dy = e.clientY - st.lastDragY;
        st.lastDragX = e.clientX;
        st.lastDragY = e.clientY;
        if (Math.hypot(e.clientX - st.dragStartX, e.clientY - st.dragStartY) > 6) {
          st.dragMoved = true;
        }
        st.yaw -= dx * 0.0075;
        st.pitch = Math.max(0.32, Math.min(1.22, st.pitch + dy * 0.0065));
      } else if (e.pointerType === 'mouse') {
        const hit = this.pickAt(e.clientX, e.clientY, true);
        st.hoveredPlotId = hit && hit.type === 'plot' ? hit.plot.id : null;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
      }
    };

    const onUp = (e) => {
      const wasSingleClick = st.pointers.size === 1 && !st.dragMoved;
      st.pointers.delete(e.pointerId);
      if (st.pointers.size < 2) st.pinchDist = 0;
      if (wasSingleClick) {
        const hit = this.pickAt(e.clientX, e.clientY, true);
        if (hit && hit.type === 'npc') {
          this.interactNpc(hit.npc);
        } else if (hit && hit.type === 'plot') {
          window.Adilou.Audio.playClick();
          this.selectPlot(hit.plot.id);
        } else if (st.selectedPlotId) {
          st.selectedPlotId = null;
          this.renderInspector();
        }
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      st.goalDist = Math.max(18, Math.min(54, st.goalDist + e.deltaY * 0.025));
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    this.cleanupFns.push(() => {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('wheel', onWheel);
    });
  }
};

// Backwards-compatible alias for any external caller
window.Adilou.Garden = window.Adilou.Kingdom;
