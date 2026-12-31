window.Adilou = window.Adilou || {};

window.Adilou.Lab = {
  MISSIONS_PER_TIER: 30,
  TIERS: ['gs_cp', 'ce1_ce2', 'cm1_cm2', '6e_5e', '4e_3e'],
  TOTAL_MISSIONS: 150,       // 5 stations × 30 missions in current tier
  GRAND_TOTAL_MISSIONS: 750, // 5 stations × 30 missions × 5 tiers
  activeStation: null,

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
    const lab = window.Adilou.Storage.getLab();
    if (lab && lab.tier) return lab.tier;
    const p = window.Adilou.Storage.getActiveProfile();
    return window.Adilou.Config.getDefaultLabTier(p ? p.level : 'CP');
  },

  setTier(tierId) {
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
          <button type="button" class="btn btn-cream" id="lab-back-village">⬅️ Retour au Village</button>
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
      window.Adilou.Village.open();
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
    const container = document.getElementById('screen-lab');
    if (!container) return;
    const stInfo = this.STATIONS.find(s => s.id === id) || this.STATIONS[0];
    const doneTier = this.countDoneInTier(stInfo.prefixes, this.getTier());

    container.innerHTML = `
      <div class="lab-world">
        <div class="lab-header">
          <button type="button" class="btn btn-cream" id="lab-back-hub">⬅️ Retour au Labo</button>
          <div class="page-title-card">
            <span style="font-size:1.5rem;">${stInfo.icon}</span>
            <h1>${stInfo.title}</h1>
          </div>
          <div class="hud-stat stat-coins" id="lab-station-badge">${doneTier}/${stInfo.total} ✅</div>
        </div>
        ${this.renderTierBar()}
        <div id="lab-station-mount"></div>
      </div>
    `;

    container.querySelector('#lab-back-hub')?.addEventListener('click', () => {
      window.Adilou.Audio?.playClick();
      this.renderHub();
    });
    container.querySelectorAll('[data-tier]').forEach(b => b.addEventListener('click', () => {
      window.Adilou.Audio?.playPop();
      this.setTier(b.dataset.tier);
    }));

    const mount = container.querySelector('#lab-station-mount');
    const mod = this.getStationModule(id);
    if (mod && mount) mod.mount(mount);
  },

  updateStationBadge(id) {
    const badge = document.getElementById('lab-station-badge');
    const stInfo = this.STATIONS.find(s => s.id === id);
    if (badge && stInfo) {
      badge.textContent = `${this.countDoneInTier(stInfo.prefixes, this.getTier())}/${stInfo.total} ✅`;
    }
  }
};
