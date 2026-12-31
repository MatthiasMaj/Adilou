window.Adilou = window.Adilou || {};

window.Adilou.App = {
  currentScreen: 'profiles',
  profileView: 'list', // 'list' | 'create'
  draftAvatar: 'explorateur',
  draftLevel: 'CP',
  toastTimer: null,
  confettiRaf: null,

  init() {
    window.Adilou.Audio.init();
    window.Adilou.Storage.load();

    // Populate HUD level selector
    const sel = document.getElementById('hud-level-select');
    if (sel) {
      sel.innerHTML = window.Adilou.Config.LEVELS.map(l =>
        `<option value="${l.id}">${l.emoji} ${l.shortName} (${l.age})</option>`
      ).join('');
      sel.addEventListener('change', (e) => {
        window.Adilou.Audio.playClick();
        window.Adilou.Storage.setLevel(e.target.value);
        this.updateHUD(false);
        const lv = window.Adilou.Config.getLevel(e.target.value);
        this.toast(`Niveau changé : ${lv.name} !`);
        if (this.currentScreen === 'village') window.Adilou.Village.render();
        else if (this.currentScreen === 'exercise') {
          if (window.Adilou.Exercises.state?.isDaily) window.Adilou.Exercises.startDaily();
          else window.Adilou.Exercises.start(window.Adilou.Exercises.state.subject);
        }
        else if (this.currentScreen === 'notebook') window.Adilou.Notebook.render();
        else if (this.currentScreen === 'lab') window.Adilou.Lab?.onProfileLevelChange();
      });
    }

    document.getElementById('hud-home-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.stopLoops();
      window.Adilou.Lab?.stopLoops();
      window.Adilou.Village.open();
    });

    document.getElementById('hud-notebook-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.stopLoops();
      window.Adilou.Lab?.stopLoops();
      window.Adilou.Notebook.open('progress');
    });

    document.getElementById('hud-voice-btn')?.addEventListener('click', () => {
      const enabled = window.Adilou.Audio.toggleVoice();
      this.syncAudioButtons();
      this.toast(enabled ? 'Voix d’Adilou activée' : 'Voix d’Adilou coupée');
    });

    document.getElementById('hud-sound-btn')?.addEventListener('click', () => {
      const enabled = window.Adilou.Audio.toggleSound();
      this.syncAudioButtons();
      this.toast(enabled ? 'Sons activés' : 'Sons coupés');
    });

    // Universal instant touch highlight feedback for smartphone/tablet taps
    document.addEventListener('pointerdown', (e) => {
      const btn = e.target?.closest?.('button, .choice-btn, .arcade-card, .sticker-card, .village-building, .lab-hub-card, .profile-card');
      if (!btn || btn.disabled) return;
      btn.classList.add('touch-flash');
      clearTimeout(btn._touchFlashTimer);
      btn._touchFlashTimer = setTimeout(() => btn.classList.remove('touch-flash'), 190);
    }, { passive: true, capture: true });

    const root = document.documentElement;
    const getFsEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
    const reqFs = () => (root.requestFullscreen ? root.requestFullscreen() : root.webkitRequestFullscreen ? Promise.resolve(root.webkitRequestFullscreen()) : Promise.reject(new Error('unsupported')));
    const exitFs = () => (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen ? Promise.resolve(document.webkitExitFullscreen()) : Promise.resolve());
    const syncFsIcon = () => {
      const icon = document.getElementById('hud-fullscreen-icon');
      const active = !!(getFsEl() || document.body.classList.contains('mobile-zen-fs'));
      if (icon) icon.textContent = active ? '🗗' : '⛶';
      document.querySelectorAll('[data-fs-toggle]').forEach(el => {
        el.textContent = active ? '🗗 Quitter' : '⛶ Plein écran';
      });
    };

    // Floating exit button for internal fullscreen (iOS / fallback)
    let zenExit = document.getElementById('zen-fs-exit');
    if (!zenExit) {
      zenExit = document.createElement('button');
      zenExit.id = 'zen-fs-exit';
      zenExit.type = 'button';
      zenExit.className = 'zen-fs-exit';
      zenExit.setAttribute('aria-label', 'Quitter le plein écran');
      zenExit.textContent = '🗗 Quitter';
      zenExit.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        document.body.classList.remove('mobile-zen-fs');
        if (getFsEl()) exitFs().catch(() => {});
        syncFsIcon();
        window.dispatchEvent(new Event('resize'));
      });
      document.body.appendChild(zenExit);
    }

    const toggleZenFallback = () => {
      const nowOn = document.body.classList.toggle('mobile-zen-fs');
      syncFsIcon();
      window.dispatchEvent(new Event('resize'));
      if (nowOn) {
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.matchMedia('(display-mode: standalone)').matches && !window.matchMedia('(display-mode: fullscreen)').matches;
        this.toast(isIOS
          ? 'Plein écran actif ! Astuce iPhone/iPad : Partager → Sur l’écran d’accueil.'
          : 'Mode plein écran actif ! Touche 🗗 Quitter en haut à droite.');
      }
    };

    this.toggleFullscreen = () => {
      window.Adilou.Audio.playClick();
      if (getFsEl()) {
        document.body.classList.remove('mobile-zen-fs');
        exitFs().catch(() => {});
        syncFsIcon();
        setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
      } else if (document.body.classList.contains('mobile-zen-fs')) {
        document.body.classList.remove('mobile-zen-fs');
        syncFsIcon();
        setTimeout(() => window.dispatchEvent(new Event('resize')), 60);
      } else {
        reqFs().then(() => {
          setTimeout(() => {
            if (!getFsEl()) {
              toggleZenFallback();
            } else {
              syncFsIcon();
              window.dispatchEvent(new Event('resize'));
            }
          }, 120);
        }).catch(() => toggleZenFallback());
      }
    };

    const fsBtn = document.getElementById('hud-fullscreen-btn');
    if (fsBtn) {
      fsBtn.classList.remove('hidden');
      fsBtn.addEventListener('click', () => this.toggleFullscreen());
      document.addEventListener('fullscreenchange', syncFsIcon);
      document.addEventListener('webkitfullscreenchange', syncFsIcon);
    }

    document.getElementById('hud-switch-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.stopLoops();
      window.Adilou.Lab?.stopLoops();
      this.profileView = 'list';
      this.showScreen('profiles');
      this.renderProfiles();
    });

    document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-overlay') this.closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (this.currentScreen === 'exercise') window.Adilou.Exercises.handleKeyboard(e);
      if (this.currentScreen === 'minigames') window.Adilou.Minigames.handleKeyboard(e);
    });

    this.syncAudioButtons();

    const profiles = window.Adilou.Storage.getProfiles();
    this.profileView = profiles.length > 0 ? 'list' : 'create';
    this.showScreen('profiles');
    this.renderProfiles();
  },

  syncAudioButtons() {
    const vBtn = document.getElementById('hud-voice-btn');
    const sBtn = document.getElementById('hud-sound-btn');
    const sIcon = document.getElementById('hud-sound-icon');
    if (vBtn) vBtn.classList.toggle('muted', !window.Adilou.Audio.voiceEnabled);
    if (sBtn) sBtn.classList.toggle('muted', !window.Adilou.Audio.soundEnabled);
    if (sIcon) sIcon.textContent = window.Adilou.Audio.soundEnabled ? '🔊' : '🔇';
  },

  showScreen(name) {
    this.currentScreen = name;
    document.body.classList.remove('puzzle-fullscreen');
    if (name === 'profiles') document.body.classList.remove('mobile-zen-fs');
    if (name !== 'kingdom') window.Adilou.Kingdom?.stop();
    if (name !== 'lab') window.Adilou.Lab?.stopLoops();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(`screen-${name}`)?.classList.add('active');

    const hud = document.getElementById('hud');
    const main = document.getElementById('app-main');
    if (name === 'profiles') {
      hud?.classList.add('hidden');
      main?.classList.remove('with-hud');
    } else {
      hud?.classList.remove('hidden');
      main?.classList.add('with-hud');
      this.updateHUD(false);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
  },

  updateHUD(bump = false) {
    const p = window.Adilou.Storage.getActiveProfile();
    if (!p) return;
    const avatar = window.Adilou.Config.getAvatar(p.avatar);
    const level = window.Adilou.Config.getLevel(p.level);

    const avEl = document.getElementById('hud-avatar');
    const nameEl = document.getElementById('hud-name');
    const selEl = document.getElementById('hud-level-select');
    const starsEl = document.getElementById('hud-stars');
    const coinsEl = document.getElementById('hud-coins');
    const tokensEl = document.getElementById('hud-tokens');

    if (avEl) { avEl.textContent = avatar.emoji; avEl.style.background = avatar.bg; }
    if (nameEl) nameEl.textContent = p.name;
    if (selEl) {
      selEl.value = p.level;
      selEl.style.background = level.color;
    }
    if (starsEl) starsEl.textContent = p.stars;
    if (coinsEl) coinsEl.textContent = p.coins;
    if (tokensEl) tokensEl.textContent = p.tokens;

    if (bump) {
      document.querySelectorAll('.hud-stat').forEach(el => {
        el.classList.remove('stat-bump');
        void el.offsetWidth;
        el.classList.add('stat-bump');
      });
    }
  },

  renderProfiles() {
    const container = document.getElementById('screen-profiles');
    if (!container) return;
    const profiles = window.Adilou.Storage.getProfiles();

    let panelHtml = '';
    if (this.profileView === 'list' && profiles.length > 0) {
      const cards = profiles.map(p => {
        const av = window.Adilou.Config.getAvatar(p.avatar);
        const lv = window.Adilou.Config.getLevel(p.level);
        return `
          <div class="profile-card" data-select-id="${p.id}" role="button" tabindex="0">
            <button type="button" class="profile-card-delete" data-delete-id="${p.id}" title="Supprimer ce profil" aria-label="Supprimer">✕</button>
            <div class="profile-card-avatar" style="background:${av.bg};">${av.emoji}</div>
            <div class="profile-card-name">${p.name}</div>
            <span class="profile-card-level" style="background:${lv.color};">${lv.emoji} ${lv.name}</span>
            <div class="profile-card-stats">
              <span>⭐ ${p.stars}</span>
              <span>☀️ ${p.coins}</span>
              <span>🎟️ ${p.tokens}</span>
            </div>
          </div>`;
      }).join('');

      panelHtml = `
        <h2 class="profiles-section-title">Qui joue aujourd’hui ?</h2>
        <div class="profiles-grid">${cards}</div>
        <div class="profiles-actions">
          <button type="button" class="btn btn-green btn-lg" id="btn-show-create">➕ Nouveau joueur</button>
        </div>
      `;
    } else {
      const avatarsHtml = window.Adilou.Config.AVATARS.map(a => `
        <button type="button" class="avatar-option ${this.draftAvatar === a.id ? 'selected' : ''}" data-pick-avatar="${a.id}">
          <span class="avatar-option-emoji">${a.emoji}</span>
          <span>${a.name}</span>
        </button>
      `).join('');

      const levelsHtml = window.Adilou.Config.LEVELS.map(l => `
        <button type="button" class="level-option ${this.draftLevel === l.id ? 'selected' : ''}" data-pick-level="${l.id}" style="${this.draftLevel === l.id ? `background:${l.color};` : ''}">
          <span class="level-option-short">${l.emoji} ${l.shortName}</span>
          <span class="level-option-age">${l.age}</span>
        </button>
      `).join('');

      panelHtml = `
        <h2 class="profiles-section-title">Crée ton profil d’aventurier !</h2>
        <form id="create-profile-form" class="create-form-grid">
          <div class="form-field">
            <label for="profile-name-input">1. Ton prénom :</label>
            <input id="profile-name-input" class="text-input" type="text" maxlength="18" placeholder="Ex : Léa, Lucas, Emma..." required>
          </div>
          <div class="form-field">
            <label>2. Ta classe (de la PS au CM2) :</label>
            <div class="level-picker">${levelsHtml}</div>
          </div>
          <div class="form-field">
            <label>3. Choisis ton style d’explorateur :</label>
            <div class="avatar-picker">${avatarsHtml}</div>
          </div>
          <div class="profiles-actions" style="margin-top:6px;">
            ${profiles.length > 0 ? `<button type="button" class="btn btn-cream" id="btn-cancel-create">⬅️ Retour</button>` : ''}
            <button type="submit" class="btn btn-orange btn-lg">🚀 C’est parti !</button>
          </div>
        </form>
      `;
    }

    container.innerHTML = `
      <div class="profiles-backdrop">
        <div class="sky-sun" aria-hidden="true"></div>
        <div class="cloud cloud-1" aria-hidden="true"></div>
        <div class="cloud cloud-2" aria-hidden="true"></div>
        <div class="cloud cloud-3" aria-hidden="true"></div>

        <div class="profiles-hero">
          <div class="profiles-title-row">
            ${window.Adilou.Mascot.render('waving', this.draftAvatar ? window.Adilou.Config.getAvatar(this.draftAvatar).hat : 'explorer', 'profiles-mascot')}
            <div>
              <h1 class="logo-title">Adilou</h1>
              <p class="logo-subtitle">🎒 Soutien scolaire ludique pour petits et grands, de la PS au CM2 !</p>
            </div>
          </div>
        </div>

        <div class="profiles-panel">
          ${panelHtml}
        </div>
      </div>
    `;

    // Bind list events
    container.querySelectorAll('[data-select-id]').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-delete-id]')) return;
        window.Adilou.Audio.playSuccess();
        window.Adilou.Storage.selectProfile(card.dataset.selectId);
        window.Adilou.Village.open();
      });
    });

    container.querySelectorAll('[data-delete-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.Adilou.Audio.playClick();
        const id = btn.dataset.deleteId;
        const target = window.Adilou.Storage.getProfiles().find(p => p.id === id);
        if (!target) return;
        this.openModal(`
          <div style="font-size:2.8rem;">🤔</div>
          <h2 style="margin:6px 0;font-size:1.5rem;font-weight:900;">Supprimer le profil de ${target.name} ?</h2>
          <p style="margin:0 0 18px;font-weight:700;color:#64748b;">
            Ses étoiles, son royaume et ses autocollants seront effacés.
          </p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-cream" id="confirm-del-cancel">Annuler</button>
            <button type="button" class="btn btn-red" id="confirm-del-ok">🗑️ Supprimer</button>
          </div>
        `);
        document.getElementById('confirm-del-cancel')?.addEventListener('click', () => this.closeModal());
        document.getElementById('confirm-del-ok')?.addEventListener('click', () => {
          this.closeModal();
          window.Adilou.Storage.deleteProfile(id);
          const rem = window.Adilou.Storage.getProfiles();
          if (rem.length === 0) this.profileView = 'create';
          this.renderProfiles();
        });
      });
    });

    document.getElementById('btn-show-create')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.profileView = 'create';
      this.renderProfiles();
    });

    document.getElementById('btn-cancel-create')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.profileView = 'list';
      this.renderProfiles();
    });

    // Bind create events
    const nameInput = document.getElementById('profile-name-input');
    const savedName = this._draftName || '';
    if (nameInput && savedName) nameInput.value = savedName;
    nameInput?.addEventListener('input', (e) => { this._draftName = e.target.value; });

    container.querySelectorAll('[data-pick-avatar]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playPop();
        this.draftAvatar = btn.dataset.pickAvatar;
        this.renderProfiles();
      });
    });

    container.querySelectorAll('[data-pick-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playPop();
        this.draftLevel = btn.dataset.pickLevel;
        this.renderProfiles();
      });
    });

    document.getElementById('create-profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (nameInput?.value || '').trim();
      if (!name) return;
      this._draftName = '';
      window.Adilou.Audio.playFanfare();
      window.Adilou.Storage.createProfile({
        name,
        level: this.draftLevel,
        avatar: this.draftAvatar
      });
      this.launchConfetti();
      window.Adilou.Village.open();
    });
  },

  openModal(html) {
    const overlay = document.getElementById('modal-overlay');
    const card = document.getElementById('modal-card');
    if (!overlay || !card) return;
    card.innerHTML = html;
    overlay.classList.remove('hidden');
  },

  closeModal() {
    document.getElementById('modal-overlay')?.classList.add('hidden');
  },

  toast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, 2800);
  },

  launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899'];
    const pieces = [];
    for (let i = 0; i < 85; i++) {
      pieces.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 260,
        y: canvas.height * 0.28,
        vx: (Math.random() - 0.5) * 14,
        vy: -5 - Math.random() * 9,
        g: 0.26,
        size: 7 + Math.random() * 7,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.22,
        color: colors[i % colors.length],
        life: 95 + Math.floor(Math.random() * 35)
      });
    }

    if (this.confettiRaf) cancelAnimationFrame(this.confettiRaf);
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of pieces) {
        if (p.life <= 0) continue;
        alive += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g;
        p.rot += p.vr;
        p.life -= 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, p.life / 30);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (alive > 0) {
        this.confettiRaf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    tick();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.Adilou.App.init();
});
