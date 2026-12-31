window.Adilou = window.Adilou || {};

window.Adilou.Lab = {
  TOTAL_MISSIONS: 44,
  activeStation: null, // null (hub) | 'factory' | 'electronics' | 'ai' | 'rover' | 'cyber'

  STATIONS: [
    {
      id: 'factory', icon: '🏭', color: '#0ea5e9', bg: '#e0f2fe',
      title: 'L’Usine d’Adilou',
      tag: 'Automatisation & Code',
      desc: 'Tapis roulants, peintres, transformateurs et trieurs programmables (Blocs ↔ JS + Pas-à-pas).',
      total: 10,
      prefixes: ['fac_']
    },
    {
      id: 'electronics', icon: '🔌', color: '#f59e0b', bg: '#fef3c7',
      title: 'Labo Électronique & Micro',
      tag: 'Courant, Binaire & Arduino',
      desc: 'Platine électrique réelle (Ohm), portes NAND/XOR, afficheur 7 segments et carte Micro:bit virtuelle.',
      total: 12,
      prefixes: ['elec_']
    },
    {
      id: 'ai', icon: '🧠', color: '#8b5cf6', bg: '#ede9fe',
      title: 'L’Atelier IA & Données',
      tag: 'Machine Learning & RL',
      desc: 'Dresse un robot k-NN, chasse les biais de données, entraîne un réseau de neurones et un agent Q-Learning.',
      total: 4,
      prefixes: ['ai_']
    },
    {
      id: 'rover', icon: '🤖', color: '#10b981', bg: '#d1fae5',
      title: 'Mission Rover Autonome',
      tag: 'Robotique & Capteurs',
      desc: 'Pilote un rover martien avec lasers, suivi de ligne, batterie solaire et régulation douce type PID.',
      total: 6,
      prefixes: ['rov_']
    },
    {
      id: 'cyber', icon: '🔐', color: '#ef4444', bg: '#fee2e2',
      title: 'Chasse aux Bugs & Cyber',
      tag: 'Débogage, Crypto & Réseau',
      desc: 'Débogueur pas-à-pas, binaire ASCII, César/XOR/Diffie-Hellman, routage TCP et chiffrement TLS.',
      total: 12,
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
    if (this.activeStation) this.openStation(this.activeStation);
    else this.renderHub();
  },

  onProfileLevelChange() {
    if (!this.activeStation) this.renderHub();
  },

  countDone(prefixes) {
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
    const totalDone = this.countDone(null);

    const cards = this.STATIONS.map(s => {
      const done = this.countDone(s.prefixes);
      return `
        <button type="button" class="lab-hub-card" data-station="${s.id}">
          <span class="lab-hub-badge" style="background:${s.color};">${done}/${s.total}</span>
          <div class="lab-hub-icon" style="background:${s.bg};">${s.icon}</div>
          <h2>${s.title}</h2>
          <span class="lab-hub-tag" style="color:${s.color};">${s.tag}</span>
          <p>${s.desc}</p>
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
          <div class="hud-stat stat-stars">🚀 ${totalDone}/${this.TOTAL_MISSIONS} missions</div>
        </div>

        ${this.renderTierBar()}

        <div class="lab-hub-grid">${cards}</div>

        <div class="lab-footer-note">
          💡 Chaque mission réussie rapporte <strong>+1 ⭐</strong> et <strong>+20–25 ☀️</strong> pour ton Royaume Voxel, ainsi que <strong>6 autocollants exclusifs</strong> !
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
    const done = this.countDone(stInfo.prefixes);

    container.innerHTML = `
      <div class="lab-world">
        <div class="lab-header">
          <button type="button" class="btn btn-cream" id="lab-back-hub">⬅️ Retour au Labo</button>
          <div class="page-title-card">
            <span style="font-size:1.5rem;">${stInfo.icon}</span>
            <h1>${stInfo.title}</h1>
          </div>
          <div class="hud-stat stat-coins">${done}/${stInfo.total} ✅</div>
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
    if (id === 'factory') window.Adilou.LabFactory?.mount(mount);
    else if (id === 'electronics') window.Adilou.LabElectronics?.mount(mount);
    else if (id === 'ai') window.Adilou.LabAI?.mount(mount);
    else if (id === 'rover') window.Adilou.LabRover?.mount(mount);
    else if (id === 'cyber') window.Adilou.LabCyber?.mount(mount);
  }
};
