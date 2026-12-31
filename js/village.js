window.Adilou = window.Adilou || {};

window.Adilou.Village = {
  open() {
    window.Adilou.App.showScreen('village');
    this.render();
  },

  render() {
    const container = document.getElementById('screen-village');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!container || !profile) return;

    const level = window.Adilou.Config.getLevel(profile.level);
    const avatar = window.Adilou.Config.getAvatar(profile.avatar);
    const lines = window.Adilou.Config.MASCOT_LINES.welcome;
    const greeting = lines[Math.floor(Math.random() * lines.length)]
      .replace('{name}', profile.name)
      .replace('{levelName}', level.name);

    const kingdom = window.Adilou.Storage.getKingdom();
    const kTotals = window.Adilou.Kingdom.getTotals(kingdom.buildings);
    const kNpcs = window.Adilou.Kingdom.getUnlockedNpcCount(kingdom.buildings);
    const labCompleted = (window.Adilou.Storage.getLab().completed || []).length;
    const labTierTotal = window.Adilou.Lab ? window.Adilou.Lab.TOTAL_MISSIONS : 150;
    const labGrandTotal = window.Adilou.Lab ? window.Adilou.Lab.GRAND_TOTAL_MISSIONS : 750;
    const subjectCards = window.Adilou.Config.SUBJECTS.map(subj => {
      const stat = profile.stats[`${level.id}_${subj.id}`];
      const sessions = stat ? stat.sessions : 0;
      const bestStars = stat ? stat.bestStars : 0;
      return `
        <button type="button" class="village-building b-${subj.id}" data-subject="${subj.id}">
          ${sessions > 0 ? `<span class="building-badge" style="background:${subj.color};">✓ ${sessions}×</span>` : ''}
          <div class="building-art" style="background:${subj.bg};">${subj.icon}</div>
          <h2 class="building-title">${subj.name}</h2>
          <p class="building-sub">${subj.subtitles[level.cycle]}</p>
          <div class="building-rewards">
            <span class="br-chip br-star">+1–3 ⭐</span>
            <span class="br-chip br-coin">+18–30 ☀️</span>
            <span class="br-chip br-token">+1 🎟️</span>
          </div>
          <span class="building-cta" style="background:${subj.color};">C’est parti !</span>
          <div class="building-stars">${bestStars > 0 ? '⭐'.repeat(bestStars) + '☆'.repeat(3 - bestStars) : 'Nouveau défi !'}</div>
        </button>`;
    }).join('');

    const dailySpec = window.Adilou.Exercises.getDailySpec(level.id);
    const dailyDone = window.Adilou.Storage.isDailyCompletedToday(level.id);
    const dailyEmoji = dailyDone ? '🏆' : '⚡';
    const dailySub = dailyDone ? 'Réussi aujourd’hui !' : `${dailySpec.total} exercices variés`;
    const dailyPill = dailyDone ? '✅ Fait • Rejouer (entraînement)' : '🚀 +1–3 ⭐ • +25 ☀️ • +2 🎟️';

    container.innerHTML = `
      <div class="village-world">
        <div class="sky-sun" aria-hidden="true"></div>
        <div class="cloud cloud-1" aria-hidden="true"></div>
        <div class="cloud cloud-2" aria-hidden="true"></div>
        <div class="cloud cloud-3" aria-hidden="true"></div>

        <!-- Soft cartoon hills background -->
        <svg class="village-hills" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 320 Q280 230 620 310 T1440 280 L1440 700 L0 700 Z" fill="#8ee35e"/>
          <path d="M0 400 Q420 310 860 390 T1440 360 L1440 700 L0 700 Z" fill="#63c73e"/>
          <path d="M520 700 Q620 500 720 430 Q800 380 860 700 Z" fill="#f7e3a8" opacity="0.5"/>
          <circle cx="110" cy="480" r="14" fill="#fde047" opacity="0.7"/>
          <circle cx="1320" cy="440" r="12" fill="#f472b6" opacity="0.7"/>
          <circle cx="1260" cy="590" r="11" fill="#fff" opacity="0.8"/>
          <circle cx="180" cy="610" r="10" fill="#fb923c" opacity="0.7"/>
        </svg>

        <div class="village-header">
          <button type="button" class="village-mascot-btn" id="village-mascot-btn" title="Parler à Adilou">
            ${window.Adilou.Mascot.render('waving', avatar.hat, 'village-mascot-svg')}
          </button>
          <div class="speech-bubble" id="village-speech" title="Clique pour écouter Adilou">
            <div class="speech-bubble-title">Adilou te dit :</div>
            <p class="speech-bubble-text" id="village-speech-text">${greeting}</p>
          </div>
        </div>

        <div class="village-level-banner">
          <div class="level-badge-pill" style="background:${level.color};">
            <span>${level.emoji}</span>
            <span>Niveau : ${level.name} (${level.age})</span>
          </div>
          <button type="button" class="holiday-banner" id="open-daily-btn" title="Lancer le Défi du Jour">
            <span class="hb-emoji">${dailyEmoji}</span>
            <span class="hb-text"><strong>Défi du Jour (${level.shortName})</strong> • ${dailySub}</span>
            <span class="hb-pill">${dailyPill}</span>
          </button>
        </div>

        <div class="village-rewards-guide" aria-label="Où gagner des étoiles et des soleils">
          <span class="vrg-item vrg-stars"><strong>⭐ Étoiles</strong> : Exercices, Défi du Jour &amp; Labo Tech</span>
          <span class="vrg-item vrg-coins"><strong>☀️ Soleils</strong> : Exercices, Puzzles, AdilouCraft, Labo Tech &amp; Ballons</span>
          <span class="vrg-item vrg-spend"><strong>🏰 Royaume</strong> : Dépense ☀️ &amp; débloque avec ⭐</span>
        </div>

        <div class="village-grid">
          ${subjectCards}

          <button type="button" class="village-building b-kingdom" id="open-kingdom-btn">
            <span class="building-badge" style="background:#f59e0b;">${kTotals.totalLevels}/${kTotals.maxLevels} • 👥 ${kNpcs}</span>
            <div class="building-art" style="background:#fef3c7;">🏰</div>
            <h2 class="building-title">Mon Royaume Voxel</h2>
            <p class="building-sub">Village Minecraft 3D, styles, saisons et habitants !</p>
            <div class="building-rewards">
              <span class="br-chip br-spend">Dépense ☀️</span>
              <span class="br-chip br-star">Débloque avec ⭐</span>
            </div>
            <span class="building-cta" style="background:#f59e0b;">Construire !</span>
            <div class="building-stars">☀️ ${profile.coins} soleils • ${kTotals.builtCount}/${kTotals.totalPlots} bâtiments</div>
          </button>

          <button type="button" class="village-building b-minigames" id="open-minigames-btn">
            <span class="building-badge" style="background:#ec4899;">${profile.tokens} 🎟️</span>
            <div class="building-art" style="background:#fce7f3;">🎪</div>
            <h2 class="building-title">La Fête Foraine</h2>
            <p class="building-sub">Ballons, Puzzles, Peinture & AdilouCraft 3D</p>
            <div class="building-rewards">
              <span class="br-chip br-coin">+10–50 ☀️ (Puzzles &amp; 3D)</span>
              <span class="br-chip br-token">Ballons : 1 🎟️</span>
            </div>
            <span class="building-cta" style="background:#ec4899;">Jouer !</span>
            <div class="building-stars">🎉 4 activités amusantes</div>
          </button>

          <button type="button" class="village-building b-lab" id="open-lab-btn">
            <span class="building-badge" style="background:#0ea5e9;">${labCompleted} réussies • ${labGrandTotal} défis</span>
            <div class="b-lab-row">
              <div class="building-art b-lab-art">🔬</div>
              <div class="b-lab-body">
                <h2 class="building-title">Le Labo des Inventeurs</h2>
                <p class="building-sub">30 missions par niveau (${labTierTotal}/palier, ${labGrandTotal} au total) + 🎲 défis aléatoires — GS à 3ᵉ+</p>
                <div class="b-lab-pills">
                  <span>🏭 Usine</span>
                  <span>🔌 Élec</span>
                  <span>🧠 IA</span>
                  <span>🤖 Rover</span>
                  <span>🔐 Cyber</span>
                </div>
              </div>
              <div class="b-lab-cta-col">
                <div class="building-rewards">
                  <span class="br-chip br-star">+1 ⭐</span>
                  <span class="br-chip br-coin">+20–25 ☀️</span>
                </div>
                <span class="building-cta" style="background:#0ea5e9;">Explorer le Labo !</span>
              </div>
            </div>
          </button>
        </div>

        <div class="village-footer-tip">
          💡 Astuce : tu peux changer de classe (de la PS au CM2) à tout moment dans la barre en haut !
        </div>
      </div>
    `;

    // Events
    container.querySelectorAll('[data-subject]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        window.Adilou.Exercises.start(btn.dataset.subject);
      });
    });

    document.getElementById('open-kingdom-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Kingdom.open();
    });

    document.getElementById('open-minigames-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.open();
    });

    document.getElementById('open-lab-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Lab?.open();
    });

    document.getElementById('open-daily-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Exercises.startDaily();
    });

    const speakGreeting = () => {
      window.Adilou.Audio.playPop();
      const tips = [
        greeting,
        `Gagne des soleils ☀️ dans les maisons pour agrandir ton Royaume Voxel 3D !`,
        `Chaque aventure terminée te donne un jeton 🎟️ pour La Fête Foraine !`,
        `Regarde ton Carnet d’Aventures 🏆 pour voir tes progrès, tes autocollants et ton diplôme !`
      ];
      const next = tips[Math.floor(Math.random() * tips.length)];
      const el = document.getElementById('village-speech-text');
      if (el) el.textContent = next;
      window.Adilou.Audio.speak(next);
    };

    document.getElementById('village-mascot-btn')?.addEventListener('click', speakGreeting);
    document.getElementById('village-speech')?.addEventListener('click', speakGreeting);
  }
};
