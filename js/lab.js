window.Adilou = window.Adilou || {};

window.Adilou.Lab = {
  MISSIONS_PER_TIER: 30,
  TIERS: ['gs_cp', 'ce1_ce2', 'cm1_cm2', '6e_5e', '4e_3e'],
  TOTAL_MISSIONS: 150,       // 5 stations × 30 missions in current tier
  GRAND_TOTAL_MISSIONS: 750, // 5 stations × 30 missions × 5 tiers
  activeStation: null,
  hintLevels: {}, // missionId -> 0 | 1 | 2

  // Shared deterministic PRNG utilities for procedural missions
  hashSeed(str) {
    const s = String(str || 'adilou');
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  },

  makeRng(seed) {
    let a = (typeof seed === 'string' ? this.hashSeed(seed) : (seed >>> 0)) || 1;
    const next = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
      next,
      int: (min, max) => min + Math.floor(next() * (max - min + 1)),
      float: (min, max) => min + next() * (max - min),
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      shuffle: (arr) => {
        const out = arr.slice();
        for (let i = out.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [out[i], out[j]] = [out[j], out[i]];
        }
        return out;
      }
    };
  },

  getTierIndex(tierId) {
    const idx = this.TIERS.indexOf(tierId);
    return idx >= 0 ? idx : 0;
  },

  STATIONS: [
    {
      id: 'factory', icon: '🏭', color: '#0ea5e9', bg: '#e0f2fe',
      title: 'L’Usine d’Adilou',
      tag: 'Automatisation & Code',
      desc: 'Tapis animés, jets de peinture, scanners laser et trieurs Blocs ↔ JS. 30 missions/palier + défis aléatoires !',
      total: 30,
      prefixes: ['fac_']
    },
    {
      id: 'electronics', icon: '🔌', color: '#f59e0b', bg: '#fef3c7',
      title: 'Labo Électronique & Micro',
      tag: 'Courant, Binaire & Arduino',
      desc: 'Électrons en mouvement, portes logiques câblées, 7 segments et carte Micro:bit avec scène voiture/barrière !',
      total: 30,
      prefixes: ['elec_']
    },
    {
      id: 'ai', icon: '🧠', color: '#8b5cf6', bg: '#ede9fe',
      title: 'L’Atelier IA & Données',
      tag: 'Machine Learning & RL',
      desc: 'Robot-IA expressif (k-NN), réseau de neurones pulsant avec courbe Loss, et robot coureur Q-Learning !',
      total: 30,
      prefixes: ['ai_']
    },
    {
      id: 'rover', icon: '🤖', color: '#10b981', bg: '#d1fae5',
      title: 'Mission Rover Autonome',
      tag: 'Robotique & Capteurs',
      desc: '4 planètes (Mars, Lune, Europe, Titan), poussière, radar, batterie solaire et régulation type PID !',
      total: 30,
      prefixes: ['rov_']
    },
    {
      id: 'cyber', icon: '🔐', color: '#ef4444', bg: '#fee2e2',
      title: 'Chasse aux Bugs & Cyber',
      tag: 'Débogage, Crypto & Réseau',
      desc: 'Fusée/coffre animés, vraie roue de César rotative SVG et paquets TCP animés sous tunnel TLS !',
      total: 30,
      prefixes: ['cyb_']
    }
  ],

  stopLoops() {
    window.Adilou.LabFactory?.stop();
    window.Adilou.LabElectronics?.stop();
    window.Adilou.LabAI?.stop();
    window.Adilou.LabRover?.stop();
    window.Adilou.LabCyber?.stop();
  },

  getTier() {
    if (this.fromCollege && this.tierOverride) return this.tierOverride;
    const lab = window.Adilou.Storage.getLab();
    if (lab && lab.tier) return lab.tier;
    const p = window.Adilou.Storage.getActiveProfile();
    return window.Adilou.Config.getDefaultLabTier(p ? p.level : 'CP');
  },

  setTier(tierId) {
    if (this.fromCollege) this.tierOverride = tierId;
    window.Adilou.Storage.setLabTier(tierId);
    if (this.activeStation) {
      const mod = this.getStationModule(this.activeStation);
      if (mod && typeof mod.onTierChange === 'function') mod.onTierChange(tierId);
      this.openStation(this.activeStation);
    } else {
      this.renderHub();
    }
  },

  getStationModule(id) {
    if (id === 'factory') return window.Adilou.LabFactory;
    if (id === 'electronics') return window.Adilou.LabElectronics;
    if (id === 'ai') return window.Adilou.LabAI;
    if (id === 'rover') return window.Adilou.LabRover;
    if (id === 'cyber') return window.Adilou.LabCyber;
    return null;
  },

  onProfileLevelChange() {
    if (!this.activeStation) this.renderHub();
  },

  countDoneInTier(prefixes, tier) {
    const done = window.Adilou.Storage.getLab().completed || [];
    const t = tier || this.getTier();
    return done.filter(id => {
      const matchPref = !prefixes || prefixes.some(p => id.startsWith(p));
      return matchPref && id.includes(`_${t}_`);
    }).length;
  },

  countDoneTotal(prefixes) {
    const done = window.Adilou.Storage.getLab().completed || [];
    if (!prefixes) return done.length;
    return done.filter(id => prefixes.some(p => id.startsWith(p))).length;
  },

  open(stationId = null) {
    this.stopLoops();
    this.activeStation = stationId;
    document.body.classList.add('college-lab-active');
    window.Adilou.App.showScreen('lab');
    if (stationId) this.openStation(stationId);
    else this.renderHub();
  },

  renderTierBar() {
    const cur = this.getTier();
    return `
      <div class="lab-tier-bar" role="group" aria-label="Palier de difficulté">
        <span class="lab-tier-label">Palier :</span>
        ${window.Adilou.Config.LAB_TIERS.map(t => `
          <button type="button" class="lab-tier-btn ${cur === t.id ? 'active' : ''}" data-tier="${t.id}" title="${t.desc}">
            ${t.emoji} ${t.label}
          </button>
        `).join('')}
      </div>
    `;
  },

  renderHub() {
    this.stopLoops();
    this.activeStation = null;
    const container = document.getElementById('screen-lab');
    if (!container) return;
    const curTier = this.getTier();
    const totalDoneTier = this.countDoneInTier(null, curTier);
    const totalDoneAll = this.countDoneTotal(null);

    const cards = this.STATIONS.map(s => {
      const doneTier = this.countDoneInTier(s.prefixes, curTier);
      const doneAll = this.countDoneTotal(s.prefixes);
      return `
        <button type="button" class="lab-hub-card" data-station="${s.id}">
          <span class="lab-hub-badge" style="background:${s.color};">${doneTier}/${s.total}</span>
          <div class="lab-hub-icon" style="background:${s.bg};">${s.icon}</div>
          <h2>${s.title}</h2>
          <span class="lab-hub-tag" style="color:${s.color};">${s.tag}</span>
          <p>${s.desc}</p>
          <span class="lab-hub-meta">🎲 30 missions/palier • ${doneAll} réussies</span>
          <span class="btn" style="background:${s.color};color:#fff;">Ouvrir l’atelier →</span>
        </button>
      `;
    }).join('');

    container.innerHTML = `
      <div class="lab-world">
        <div class="lab-header">
          <button type="button" class="btn btn-cream" id="lab-back-village">${this.fromCollege ? '← Techno / Collège' : '⬅️ Retour au Village'}</button>
          <div class="page-title-card">
            <span style="font-size:1.7rem;">🔬</span>
            <h1>Le Labo des Inventeurs</h1>
          </div>
          <div class="hud-stat stat-stars">🚀 ${totalDoneTier}/${this.TOTAL_MISSIONS} • ${totalDoneAll}/${this.GRAND_TOTAL_MISSIONS}</div>
        </div>

        ${this.renderTierBar()}

        <div class="lab-hub-grid">${cards}</div>

        <div class="lab-footer-note">
          💡 Chaque palier propose <strong>30 missions uniques générées</strong> + un bouton <strong>🎲 Défi aléatoire</strong> ! Chaque mission rapporte <strong>+1 ⭐</strong> et <strong>+20–25 ☀️</strong>.
        </div>
      </div>
    `;

    container.querySelector('#lab-back-village')?.addEventListener('click', () => {
      window.Adilou.Audio?.playClick();
      if (this.fromCollege && window.Adilou.College) {
        window.Adilou.College.open(window.Adilou.College.state.level, 'techno');
      } else {
        window.Adilou.Village.open();
      }
    });
    container.querySelectorAll('[data-tier]').forEach(b => b.addEventListener('click', () => {
      window.Adilou.Audio?.playPop();
      this.setTier(b.dataset.tier);
    }));
    container.querySelectorAll('[data-station]').forEach(b => b.addEventListener('click', () => {
      window.Adilou.Audio?.playClick();
      this.openStation(b.dataset.station);
    }));
  },

  openStation(id) {
    this.stopLoops();
    this.activeStation = id;
    if (!this.stationTab) this.stationTab = 'play';
    const container = document.getElementById('screen-lab');
    if (!container) return;
    const stInfo = this.STATIONS.find(s => s.id === id) || this.STATIONS[0];
    const doneTier = this.countDoneInTier(stInfo.prefixes, this.getTier());
    const lessonKey = id === 'electronics' ? 'elec_bb_1' : (stInfo.prefixes[0] || 'fac_') + '1';
    const lessonBlock = window.Adilou.LabLessons
      ? window.Adilou.LabLessons.renderBlock(lessonKey)
          .replace('<details class="lab-lesson-details">', '<div class="lab-lesson-unified-body">')
          .replace('</details>', '</div>')
          .replace(/<summary>[^<]*<\/summary>/, '')
      : '';

    container.innerHTML = `
      <div class="lab-world">
        <div class="lab-header">
          <button type="button" class="btn btn-cream" id="lab-back-hub">${this.fromCollege ? '← Techno / Collège' : '⬅️ Retour au Labo'}</button>
          <div class="page-title-card">
            <span style="font-size:1.5rem;">${stInfo.icon}</span>
            <h1>${stInfo.title}</h1>
          </div>
          <div class="hud-stat stat-coins" id="lab-station-badge">${doneTier}/${stInfo.total} ✅</div>
        </div>
        ${this.renderTierBar()}
        <div class="lab-unified-tabs" role="tablist">
          <button type="button" class="lab-unified-tab ${this.stationTab === 'lesson' ? 'active' : ''}" id="lab-tab-lesson">📄 L’essentiel (Leçon & Schéma)</button>
          <button type="button" class="lab-unified-tab ${this.stationTab === 'play' ? 'active' : ''}" id="lab-tab-play">🎮 Atelier pratique</button>
        </div>
        <div id="lab-lesson-view" class="lab-unified-sheet" style="${this.stationTab === 'lesson' ? '' : 'display:none;'}">
          ${lessonBlock}
          <div style="margin-top:14px;display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-green" id="lab-go-play-btn">🎮 Passer à l’atelier pratique →</button>
          </div>
        </div>
        <div id="lab-station-mount" style="${this.stationTab === 'play' ? '' : 'display:none;'}"></div>
      </div>
    `;

    container.querySelector('#lab-back-hub')?.addEventListener('click', () => {
      window.Adilou.Audio?.playClick();
      if (this.fromCollege && window.Adilou.College) {
        window.Adilou.College.open(window.Adilou.College.state.level, 'techno');
      } else {
        this.renderHub();
      }
    });
    container.querySelector('#lab-tab-lesson')?.addEventListener('click', () => {
      this.stationTab = 'lesson';
      this.openStation(id);
    });
    container.querySelector('#lab-tab-play')?.addEventListener('click', () => {
      this.stationTab = 'play';
      this.openStation(id);
    });
    container.querySelector('#lab-go-play-btn')?.addEventListener('click', () => {
      this.stationTab = 'play';
      this.openStation(id);
    });
    container.querySelectorAll('[data-tier]').forEach(b => b.addEventListener('click', () => {
      window.Adilou.Audio?.playPop();
      this.setTier(b.dataset.tier);
    }));

    if (this.stationTab === 'play') {
      const mount = container.querySelector('#lab-station-mount');
      const mod = this.getStationModule(id);
      if (mod && mount) mod.mount(mount);
    }
  },

  updateStationBadge(id) {
    const badge = document.getElementById('lab-station-badge');
    const stInfo = this.STATIONS.find(s => s.id === id);
    if (badge && stInfo) {
      badge.textContent = `${this.countDoneInTier(stInfo.prefixes, this.getTier())}/${stInfo.total} ✅`;
    }
  },

  escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },

  renderHintInner(level, hints) {
    if (!level || !Array.isArray(hints) || hints.length === 0) return '';
    const h1 = hints[0] || '';
    const h2 = hints[1] || '';
    let html = `<div class="lab-hint-item"><strong>🦊 Indice 1 :</strong> ${h1}</div>`;
    if (level >= 2 && h2) {
      html += `<div class="lab-hint-item lab-hint-item-2"><strong>✨ Coup de pouce :</strong> ${h2}</div>`;
    }
    return html;
  },

  hintButtonLabel(level) {
    if (level === 1) return '💡 Plus d’aide (2/2)';
    if (level >= 2) return '💡 Masquer l’indice';
    return '💡 Indice (1/2)';
  },

  REAL_LIFE: {
    factory: 'Comme les robots d’une vraie usine (voitures, LEGO, tri postal) qui suivent des règles SI / ALORS.',
    electronics: 'Comme dans les phares automatiques, les alarmes de maison ou les cartes Arduino.',
    ai: 'Comme la reconnaissance d’images, les recommandations ou les robots qui apprennent en jouant.',
    rover: 'Comme les vrais rovers Perseverance sur Mars qui évitent les rochers tout seuls.',
    cyber: 'Comme le cadenas HTTPS de ton navigateur qui protège tes messages sur Internet.'
  },

  getChapterLabel(num) {
    const n = Number(num) || 1;
    if (n <= 10) return '🟢 Découverte';
    if (n <= 20) return '🟡 Combinaison';
    return '🔴 Maîtrise';
  },

  renderVictoryCard({ lesson = '', rewardText = '', hasNext = true }) {
    return `
      <div class="lab-victory-card" role="status">
        <div class="lab-victory-body">
          <strong>🎉 Bravo ! Mission réussie !</strong>
          ${rewardText ? `<span class="lab-victory-reward">${rewardText}</span>` : ''}
          ${lesson ? `<div class="lab-victory-lesson">💡 <strong>Ce que tu viens de comprendre :</strong> ${lesson}</div>` : ''}
        </div>
        ${hasNext ? `<button type="button" class="btn btn-green" id="lab-next-mission-btn">Mission suivante →</button>` : ''}
      </div>
    `;
  },

  award(missionId, stationId, coins = 20, stars = 1) {
    const res = window.Adilou.Storage.completeLabMission(missionId, stationId, coins, stars);
    window.Adilou.Audio?.playFanfare();
    window.Adilou.App?.launchConfetti();
    window.Adilou.App?.updateHUD(true);
    this.updateStationBadge(stationId);
    return res;
  },

  renderMissionCard({ missionId, emoji = '🎯', title = '', story = '', steps = [], hints = [], done = false, rewardCoins = 20, rewardStars = 1, chapter = '', realLife = '' }) {
    const level = this.hintLevels[missionId] || 0;
    const numIcons = ['1️⃣', '2️⃣', '3️⃣', '4️⃣'];
    const stepsHtml = (steps || []).map((st, i) => `
      <span class="lab-step-chip"><span>${numIcons[i] || '•'}</span> ${st}</span>
    `).join('');

    return `
      <div class="lab-mission-card" data-mission-id="${this.escapeHtml(missionId)}">
        <div class="lab-mission-head">
          <div class="lab-mission-title-wrap">
            <span class="lab-mission-badge">${emoji} TA MISSION</span>
            ${chapter ? `<span class="lab-chapter-pill">${chapter}</span>` : ''}
            <strong class="lab-mission-title">${this.escapeHtml(title)}</strong>
            <span class="lab-mission-reward ${done ? 'done' : ''}">
              ${done ? '✅ Déjà réussie (entraînement)' : `🎁 +${rewardStars} ⭐ • +${rewardCoins} ☀️`}
            </span>
          </div>
          <div class="lab-mission-actions">
            <button type="button" class="lab-speak-btn" id="lab-speak-btn" title="Écouter la consigne">🔊 Écouter</button>
            <button type="button" class="lab-hint-btn ${level > 0 ? 'open' : ''}" id="lab-hint-btn">${this.hintButtonLabel(level)}</button>
          </div>
        </div>
        <p class="lab-mission-story">${story}</p>
        ${realLife ? `<div class="lab-reallife-line">🌍 <strong>Dans la vraie vie :</strong> ${realLife}</div>` : ''}
        ${stepsHtml ? `<div class="lab-mission-steps">${stepsHtml}</div>` : ''}
        <div id="lab-hint-box" class="lab-hint-box ${level > 0 ? '' : 'hidden'}">
          ${this.renderHintInner(level, hints)}
        </div>
      </div>
    `;
  },

  bindMissionCard(container, { missionId, story = '', hints = [] }) {
    if (!container) return;
    const stripTags = (s) => String(s || '').replace(/<[^>]+>/g, '');
    container.querySelector('#lab-speak-btn')?.addEventListener('click', () => {
      window.Adilou.Audio?.playPop();
      window.Adilou.Audio?.speak(stripTags(story), true);
    });
    container.querySelector('#lab-hint-btn')?.addEventListener('click', () => {
      const prev = this.hintLevels[missionId] || 0;
      const next = prev >= 2 ? 0 : prev + 1;
      this.hintLevels[missionId] = next;
      window.Adilou.Audio?.playPop();
      const box = container.querySelector('#lab-hint-box');
      const btn = container.querySelector('#lab-hint-btn');
      if (btn) {
        btn.textContent = this.hintButtonLabel(next);
        btn.classList.toggle('open', next > 0);
      }
      if (box) {
        if (next === 0) {
          box.classList.add('hidden');
          box.innerHTML = '';
        } else {
          box.innerHTML = this.renderHintInner(next, hints);
          box.classList.remove('hidden');
          if (window.Adilou.Audio?.voiceEnabled && hints[next - 1]) {
            window.Adilou.Audio.speak(stripTags(hints[next - 1]));
          }
        }
      }
    });
  }
};
