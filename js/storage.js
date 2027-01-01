window.Adilou = window.Adilou || {};

window.Adilou.Storage = {
  KEY: 'adilou_vacances_v1',
  data: null,

  todayISO() {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  },

  ensureMigrations(p) {
    if (!p.seenKeys || typeof p.seenKeys !== 'object') p.seenKeys = {};
    if (!Array.isArray(p.dailyChallenges)) p.dailyChallenges = [];
    if (!p.stats || typeof p.stats !== 'object') p.stats = {};
    if (!Array.isArray(p.stickers)) p.stickers = [];
    if (!Array.isArray(p.garden)) p.garden = [];
    if (!p.puzzlesDone || typeof p.puzzlesDone !== 'object') p.puzzlesDone = {};
    if (!p.voxelWorld || typeof p.voxelWorld !== 'object') {
      p.voxelWorld = { seed: 42, edits: {}, missionsDone: [], mode: 'creative', monsters: false, bag: null, home: null };
    }
    if (!p.voxelWorld.edits || typeof p.voxelWorld.edits !== 'object') p.voxelWorld.edits = {};
    if (!Array.isArray(p.voxelWorld.missionsDone)) p.voxelWorld.missionsDone = [];
    if (p.voxelWorld.mode !== 'adventure') p.voxelWorld.mode = 'creative';
    if (typeof p.voxelWorld.monsters !== 'boolean') p.voxelWorld.monsters = false;
    if (p.voxelWorld.bag !== null && typeof p.voxelWorld.bag !== 'object') p.voxelWorld.bag = null;
    if (p.voxelWorld.home !== null && typeof p.voxelWorld.home !== 'object') p.voxelWorld.home = null;
    if (!p.kingdom || typeof p.kingdom !== 'object') {
      p.kingdom = {
        buildings: { chateau: 1 },
        timeMode: 'day',
        style: 'plaines',
        unlockedStyles: ['plaines'],
        season: 'printemps',
        harvestAt: {},
        claimedQuests: []
      };
      if (Array.isArray(p.garden) && p.garden.length > 0 && !p.kingdom.migratedFromGarden) {
        p.coins = (p.coins || 0) + p.garden.length * 15;
        p.kingdom.migratedFromGarden = true;
      }
    }
    if (!p.kingdom.buildings || typeof p.kingdom.buildings !== 'object') {
      p.kingdom.buildings = { chateau: 1 };
    }
    if (!p.kingdom.buildings.chateau || p.kingdom.buildings.chateau < 1) {
      p.kingdom.buildings.chateau = 1;
    }
    if (!['day', 'sunset', 'night'].includes(p.kingdom.timeMode)) {
      p.kingdom.timeMode = 'day';
    }
    if (!Array.isArray(p.kingdom.unlockedStyles) || p.kingdom.unlockedStyles.length === 0) {
      p.kingdom.unlockedStyles = ['plaines'];
    }
    if (!p.kingdom.unlockedStyles.includes('plaines')) p.kingdom.unlockedStyles.unshift('plaines');
    if (!p.kingdom.style || !p.kingdom.unlockedStyles.includes(p.kingdom.style)) {
      p.kingdom.style = 'plaines';
    }
    if (!['printemps', 'ete', 'automne', 'hiver'].includes(p.kingdom.season)) {
      p.kingdom.season = 'printemps';
    }
    if (!p.kingdom.harvestAt || typeof p.kingdom.harvestAt !== 'object') {
      p.kingdom.harvestAt = {};
    }
    if (!Array.isArray(p.kingdom.claimedQuests)) {
      p.kingdom.claimedQuests = [];
    }
    if (!p.lab || typeof p.lab !== 'object') {
      p.lab = { completed: [], tier: null };
    }
    if (!Array.isArray(p.lab.completed)) {
      p.lab.completed = [];
    }
    if (p.lab.tier !== null && !['gs_cp', 'ce1_ce2', 'cm1_cm2', '6e_5e', '4e_3e'].includes(p.lab.tier)) {
      p.lab.tier = null;
    }
    if (!p.college || typeof p.college !== 'object') {
      p.college = { level: '6e', subjectId: 'maths', xp: 0, chapters: {} };
    }
    if (!['6e', '5e', '4e', '3e'].includes(p.college.level)) p.college.level = '6e';
    if (typeof p.college.subjectId !== 'string' || !p.college.subjectId) p.college.subjectId = 'maths';
    if (typeof p.college.xp !== 'number' || p.college.xp < 0) p.college.xp = 0;
    if (!p.college.chapters || typeof p.college.chapters !== 'object') p.college.chapters = {};
    if (p.track !== 'college') p.track = 'primaire';
    return p;
  },

  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        this.data = JSON.parse(raw);
      }
    } catch (_) {
      this.data = null;
    }
    if (!this.data || !Array.isArray(this.data.profiles)) {
      this.data = { activeProfileId: null, profiles: [] };
    }
    this.data.profiles.forEach(p => this.ensureMigrations(p));
    return this.data;
  },

  save() {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(this.data));
    } catch (_) {
      // ignore quota errors
    }
  },

  getProfiles() {
    if (!this.data) this.load();
    return this.data.profiles;
  },

  getActiveProfile() {
    if (!this.data) this.load();
    if (!this.data.activeProfileId) return null;
    return this.data.profiles.find(p => p.id === this.data.activeProfileId) || null;
  },

  createProfile({ name, level, avatar, track, collegeLevel }) {
    if (!this.data) this.load();
    const chosenTrack = track === 'college' ? 'college' : 'primaire';
    const chosenCollegeLevel = ['6e', '5e', '4e', '3e'].includes(collegeLevel) ? collegeLevel : '6e';
    const profile = {
      id: 'p_' + Date.now() + '_' + Math.floor(Math.random() * 10000),
      name: (name || 'Explorateur').trim().slice(0, 18),
      track: chosenTrack,
      level: level || 'CP',
      avatar: avatar || 'explorateur',
      stars: 0,
      coins: 25,
      tokens: 3,
      garden: [], // { slotType: 'plot'|'decor', slotIndex: number, itemId: string, stage: 0..2 }
      stickers: [],
      stats: {}, // key: `${level}_${subject}` -> { sessions, bestStars, totalCorrect }
      seenKeys: {}, // anti-repetition per `${level}_${subject}`
      dailyChallenges: [], // completed daily keys `${YYYY-MM-DD}_${level}`
      totalSessions: 0,
      puzzlesDone: {},
      voxelWorld: { seed: 42, edits: {}, missionsDone: [], mode: 'creative', monsters: false, bag: null, home: null },
      lab: { completed: [], tier: null },
      college: { level: chosenCollegeLevel, subjectId: 'maths', xp: 0, chapters: {}, seen: {}, wrong: [] },
      kingdom: {
        buildings: { chateau: 1 },
        timeMode: 'day',
        style: 'plaines',
        unlockedStyles: ['plaines'],
        season: 'printemps',
        harvestAt: {},
        claimedQuests: []
      },
      highScores: { balloons: 0 },
      createdAt: Date.now(),
      lastPlayed: Date.now()
    };
    this.data.profiles.push(profile);
    this.data.activeProfileId = profile.id;
    this.save();
    return profile;
  },

  selectProfile(id) {
    if (!this.data) this.load();
    const p = this.data.profiles.find(item => item.id === id);
    if (!p) return null;
    this.data.activeProfileId = id;
    p.lastPlayed = Date.now();
    this.save();
    return p;
  },

  deleteProfile(id) {
    if (!this.data) this.load();
    this.data.profiles = this.data.profiles.filter(p => p.id !== id);
    if (this.data.activeProfileId === id) {
      this.data.activeProfileId = this.data.profiles[0]?.id || null;
    }
    this.save();
  },

  updateActive(updater) {
    const p = this.getActiveProfile();
    if (!p) return null;
    updater(p);
    p.lastPlayed = Date.now();
    this.save();
    return p;
  },

  setLevel(levelId) {
    return this.updateActive(p => {
      p.level = levelId;
    });
  },

  getSeenKeys(level, subject) {
    const p = this.getActiveProfile();
    if (!p) return [];
    this.ensureMigrations(p);
    return p.seenKeys[`${level}_${subject}`] || [];
  },

  markQuestionSeen(level, subject, key) {
    if (!key) return;
    this.updateActive(p => {
      this.ensureMigrations(p);
      const bucket = `${level}_${subject}`;
      if (!Array.isArray(p.seenKeys[bucket])) p.seenKeys[bucket] = [];
      if (!p.seenKeys[bucket].includes(key)) {
        p.seenKeys[bucket].push(key);
      }
    });
  },

  resetSeenKeys(level, subject) {
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.seenKeys[`${level}_${subject}`] = [];
    });
  },

  isDailyCompletedToday(level) {
    const p = this.getActiveProfile();
    if (!p) return false;
    this.ensureMigrations(p);
    return p.dailyChallenges.includes(`${this.todayISO()}_${level}`);
  },

  getDailyCompletedCount() {
    const p = this.getActiveProfile();
    if (!p) return 0;
    this.ensureMigrations(p);
    return p.dailyChallenges.length;
  },

  unlockSticker(stickerId) {
    const p = this.getActiveProfile();
    if (!p) return false;
    if (p.stickers.includes(stickerId)) return false;
    p.stickers.push(stickerId);
    if (p.stickers.length >= 15 && !p.stickers.includes('collectionneur')) {
      p.stickers.push('collectionneur');
    }
    this.save();
    return true;
  },

  recordSession({ level, subject, stars, coins, tokens, firstTryCount }) {
    const newlyUnlocked = [];

    this.updateActive(p => {
      this.ensureMigrations(p);
      p.stars += stars;
      p.coins += coins;
      p.tokens += tokens;
      p.totalSessions = (p.totalSessions || 0) + 1;

      const key = `${level}_${subject}`;
      if (!p.stats[key]) {
        p.stats[key] = { sessions: 0, bestStars: 0, totalCorrect: 0 };
      }
      p.stats[key].sessions += 1;
      p.stats[key].bestStars = Math.max(p.stats[key].bestStars, stars);
      p.stats[key].totalCorrect += firstTryCount;

      const tryUnlock = id => {
        if (!p.stickers.includes(id)) {
          p.stickers.push(id);
          newlyUnlocked.push(id);
        }
      };

      tryUnlock('premier_pas');
      if (subject === 'francais') tryUnlock('amateur_mots');
      if (subject === 'maths') tryUnlock('as_nombres');
      if (subject === 'decouverte') tryUnlock('curieux_nature');
      if (subject === 'logique') tryUnlock('genie_malice');
      if (stars === 3) tryUnlock('score_parfait');
      if (p.totalSessions >= 3) tryUnlock('trois_aventures');
      if (p.totalSessions >= 5) tryUnlock('cinq_aventures');
      if (p.totalSessions >= 10) tryUnlock('dix_aventures');
      if (p.totalSessions >= 20) tryUnlock('vingt_aventures');
      if (p.stars >= 10) tryUnlock('collection_etoiles_10');
      if (p.stars >= 25) tryUnlock('collection_etoiles_25');
      if (p.stars >= 50) tryUnlock('etoiles_50');
      if (p.stars >= 100) tryUnlock('etoiles_100');
      if (p.coins >= 100) tryUnlock('collection_soleils_100');
      const totalKingdomLevels = Object.values((p.kingdom && p.kingdom.buildings) || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
      if (totalKingdomLevels >= 10) tryUnlock('grand_jardinier');

      const subjTotal = (sId) => Object.entries(p.stats)
        .filter(([k]) => k.endsWith(`_${sId}`))
        .reduce((acc, [, v]) => acc + (v.sessions || 0), 0);
      if (subjTotal('francais') >= 5) tryUnlock('super_lecteur');
      if (subjTotal('maths') >= 5) tryUnlock('roi_calcul');
      if (subjTotal('decouverte') >= 5) tryUnlock('savant_monde');
      if (subjTotal('logique') >= 5) tryUnlock('maitre_memory');

      const cycle = window.Adilou.Config.getLevel(level).cycle;
      if (cycle === 'maternelle') tryUnlock('maternelle_star');
      if (cycle === 'cycle2') tryUnlock('cycle2_star');
      if (cycle === 'cycle3') tryUnlock('cycle3_star');

      const playedSubjects = new Set(Object.keys(p.stats).map(k => k.split('_')[1]));
      if (playedSubjects.size >= 4) tryUnlock('multi_monde');
      if (p.stickers.length >= 15) tryUnlock('collectionneur');
    });
    return { newlyUnlocked };
  },

  recordDailyChallenge({ level, stars, firstTryCount }) {
    const newlyUnlocked = [];
    let isFirstTime = false;
    let earnedStars = 0;
    let coins = 0;
    let tokens = 0;

    this.updateActive(p => {
      this.ensureMigrations(p);
      const dailyKey = `${this.todayISO()}_${level}`;
      isFirstTime = !p.dailyChallenges.includes(dailyKey);
      if (!isFirstTime) return;

      earnedStars = stars;
      coins = 25;
      tokens = 2;

      p.dailyChallenges.push(dailyKey);
      p.stars += earnedStars;
      p.coins += coins;
      p.tokens += tokens;
      p.totalSessions = (p.totalSessions || 0) + 1;

      const tryUnlock = id => {
        if (!p.stickers.includes(id)) {
          p.stickers.push(id);
          newlyUnlocked.push(id);
        }
      };

      tryUnlock('premier_pas');
      if (stars === 3) tryUnlock('score_parfait');
      if (p.dailyChallenges.length >= 3) tryUnlock('vacances_3j');
      if (p.dailyChallenges.length >= 7) tryUnlock('vacances_7j');
      if (p.dailyChallenges.length >= 14) tryUnlock('vacances_14j');
      if (p.totalSessions >= 3) tryUnlock('trois_aventures');
      if (p.totalSessions >= 5) tryUnlock('cinq_aventures');
      if (p.totalSessions >= 10) tryUnlock('dix_aventures');
      if (p.totalSessions >= 20) tryUnlock('vingt_aventures');
      if (p.stars >= 10) tryUnlock('collection_etoiles_10');
      if (p.stars >= 25) tryUnlock('collection_etoiles_25');
      if (p.stars >= 50) tryUnlock('etoiles_50');
      if (p.stars >= 100) tryUnlock('etoiles_100');
      if (p.coins >= 100) tryUnlock('collection_soleils_100');
      const totalKingdomLevels = Object.values((p.kingdom && p.kingdom.buildings) || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
      if (totalKingdomLevels >= 10) tryUnlock('grand_jardinier');

      const cycle = window.Adilou.Config.getLevel(level).cycle;
      if (cycle === 'maternelle') tryUnlock('maternelle_star');
      if (cycle === 'cycle2') tryUnlock('cycle2_star');
      if (cycle === 'cycle3') tryUnlock('cycle3_star');

      if (p.stickers.length >= 15) tryUnlock('collectionneur');
    });
    return { newlyUnlocked, isFirstTime, earnedStars, coins, tokens };
  },

  getKingdom() {
    const p = this.getActiveProfile();
    if (!p) return { buildings: { chateau: 1 }, timeMode: 'day', style: 'plaines', unlockedStyles: ['plaines'], season: 'printemps', harvestAt: {}, claimedQuests: [] };
    this.ensureMigrations(p);
    return p.kingdom;
  },

  unlockAndSelectKingdomStyle(styleId, cost) {
    let unlockedNow = false;
    this.updateActive(p => {
      this.ensureMigrations(p);
      if (!p.kingdom.unlockedStyles.includes(styleId)) {
        if ((p.coins || 0) < cost) return;
        p.coins -= cost;
        p.kingdom.unlockedStyles.push(styleId);
        unlockedNow = true;
      }
      p.kingdom.style = styleId;
    });
    return { unlockedNow };
  },

  setKingdomSeason(seasonId) {
    if (!['printemps', 'ete', 'automne', 'hiver'].includes(seasonId)) return;
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.kingdom.season = seasonId;
    });
  },

  collectKingdomHarvest(plotId, amount) {
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.coins = (p.coins || 0) + amount;
      p.kingdom.harvestAt[plotId] = Date.now();
      if (p.coins >= 100 && !p.stickers.includes('collection_soleils_100')) {
        p.stickers.push('collection_soleils_100');
      }
      if (p.stickers.length >= 15 && !p.stickers.includes('collectionneur')) {
        p.stickers.push('collectionneur');
      }
    });
  },

  claimKingdomQuest(questId, reward) {
    let claimed = false;
    this.updateActive(p => {
      this.ensureMigrations(p);
      if (!p.kingdom.claimedQuests.includes(questId)) {
        p.kingdom.claimedQuests.push(questId);
        p.coins = (p.coins || 0) + reward;
        claimed = true;
      }
      if (p.coins >= 100 && !p.stickers.includes('collection_soleils_100')) {
        p.stickers.push('collection_soleils_100');
      }
    });
    return claimed;
  },

  setKingdomTimeMode(mode) {
    if (!['day', 'sunset', 'night'].includes(mode)) return;
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.kingdom.timeMode = mode;
    });
  },

  upgradeKingdomBuilding(plotId, cost, nextLevel, npcCount) {
    const newlyUnlocked = [];
    let builtCount = 0;
    let totalLevels = 0;

    this.updateActive(p => {
      this.ensureMigrations(p);
      p.coins = Math.max(0, (p.coins || 0) - cost);
      p.kingdom.buildings[plotId] = nextLevel;

      const vals = Object.values(p.kingdom.buildings).map(v => Number(v) || 0);
      builtCount = vals.filter(v => v >= 1).length;
      totalLevels = vals.reduce((acc, v) => acc + v, 0);

      const tryUnlock = id => {
        if (!p.stickers.includes(id)) {
          p.stickers.push(id);
          newlyUnlocked.push(id);
        }
      };

      tryUnlock('graine_plantee');
      if (nextLevel >= 4) tryUnlock('fleur_eclot');
      if (npcCount >= 5) tryUnlock('compagnon_jardin');
      if (builtCount >= 3) tryUnlock('decor_jardin');
      if (totalLevels >= 10) tryUnlock('grand_jardinier');
      if (p.stickers.length >= 15) tryUnlock('collectionneur');
    });

    return { newlyUnlocked, builtCount, totalLevels };
  },

  recordPuzzleComplete(puzzleId, diffId, rewardCoins) {
    const newlyUnlocked = [];
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.puzzlesDone[`${puzzleId}_${diffId}`] = true;
      p.coins += rewardCoins;
      const tryUnlock = id => {
        if (!p.stickers.includes(id)) {
          p.stickers.push(id);
          newlyUnlocked.push(id);
        }
      };
      tryUnlock('premier_puzzle');
      const distinctPuzzles = new Set(Object.keys(p.puzzlesDone).map(k => k.replace(/_[^_]+$/, '')));
      if (distinctPuzzles.size >= 5) tryUnlock('maitre_puzzle');
      if (diffId === '10x7' || diffId === '10x10') tryUnlock('champion_puzzle');
      if (p.coins >= 100) tryUnlock('collection_soleils_100');
      if (p.stickers.length >= 15) tryUnlock('collectionneur');
    });
    return newlyUnlocked;
  },

  saveVoxelEdit(x, y, z, blockId) {
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.voxelWorld.edits[`${x},${y},${z}`] = blockId;
    });
  },

  saveVoxelState(patch) {
    this.updateActive(p => {
      this.ensureMigrations(p);
      if (patch && typeof patch === 'object') {
        Object.assign(p.voxelWorld, patch);
      }
    });
  },

  resetVoxelWorld(newSeed) {
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.voxelWorld.seed = newSeed;
      p.voxelWorld.edits = {};
      p.voxelWorld.home = null;
      p.voxelWorld.bag = null;
    });
  },

  completeVoxelMission(missionId, rewardCoins) {
    this.updateActive(p => {
      this.ensureMigrations(p);
      if (!p.voxelWorld.missionsDone.includes(missionId)) {
        p.voxelWorld.missionsDone.push(missionId);
        p.coins += rewardCoins;
      }
      if (p.voxelWorld.missionsDone.length >= 3 && !p.stickers.includes('architecte_3d')) {
        p.stickers.push('architecte_3d');
      }
      if (p.coins >= 100 && !p.stickers.includes('collection_soleils_100')) {
        p.stickers.push('collection_soleils_100');
      }
      if (p.stickers.length >= 15 && !p.stickers.includes('collectionneur')) {
        p.stickers.push('collectionneur');
      }
    });
  },

  getLab() {
    const p = this.getActiveProfile();
    if (!p) return { completed: [], tier: null };
    this.ensureMigrations(p);
    return p.lab;
  },

  setLabTier(tierId) {
    if (!['gs_cp', 'ce1_ce2', 'cm1_cm2', '6e_5e', '4e_3e'].includes(tierId)) return;
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.lab.tier = tierId;
    });
  },

  completeLabMission(missionId, category, rewardCoins = 20, rewardStars = 1) {
    let isFirstTime = false;
    const newlyUnlocked = [];
    let coins = 0;
    let stars = 0;

    this.updateActive(p => {
      this.ensureMigrations(p);
      if (p.lab.completed.includes(missionId)) {
        isFirstTime = false;
        return;
      }
      isFirstTime = true;
      coins = rewardCoins;
      stars = rewardStars;
      p.lab.completed.push(missionId);
      p.coins = (p.coins || 0) + coins;
      p.stars = (p.stars || 0) + stars;

      const tryUnlock = id => {
        if (!p.stickers.includes(id)) {
          p.stickers.push(id);
          newlyUnlocked.push(id);
        }
      };

      const catMap = {
        factory: 'lab_usine',
        electronics: 'lab_elec',
        ai: 'lab_ia',
        rover: 'lab_rover',
        cyber: 'lab_cyber'
      };
      if (catMap[category]) tryUnlock(catMap[category]);
      if (p.lab.completed.length >= 10) tryUnlock('lab_master');
      if (p.stars >= 10) tryUnlock('collection_etoiles_10');
      if (p.stars >= 25) tryUnlock('collection_etoiles_25');
      if (p.stars >= 50) tryUnlock('etoiles_50');
      if (p.stars >= 100) tryUnlock('etoiles_100');
      if (p.coins >= 100) tryUnlock('collection_soleils_100');
      if (p.stickers.length >= 15) tryUnlock('collectionneur');
    });

    return { isFirstTime, newlyUnlocked, coins, stars };
  }
};
