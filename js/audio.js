window.Adilou = window.Adilou || {};

window.Adilou.Audio = {
  ctx: null,
  soundEnabled: true,
  voiceEnabled: true,
  frVoice: null,

  pickFrenchVoice() {
    try {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      this.frVoice =
        voices.find(v => /^fr[-_]?FR/i.test(v.lang) && v.localService) ||
        voices.find(v => /^fr/i.test(v.lang) && v.localService) ||
        voices.find(v => /^fr[-_]?FR/i.test(v.lang)) ||
        voices.find(v => /^fr/i.test(v.lang)) ||
        null;
      return this.frVoice;
    } catch (_) {
      return null;
    }
  },

  init() {
    try {
      const prefs = JSON.parse(localStorage.getItem('adilou_prefs_v1') || '{}');
      if (typeof prefs.soundEnabled === 'boolean') this.soundEnabled = prefs.soundEnabled;
      if (typeof prefs.voiceEnabled === 'boolean') this.voiceEnabled = prefs.voiceEnabled;
    } catch (_) {
      // ignore
    }
    if ('speechSynthesis' in window) {
      this.pickFrenchVoice();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', () => this.pickFrenchVoice());
      } else {
        window.speechSynthesis.onvoiceschanged = () => this.pickFrenchVoice();
      }
    }
    const unlock = () => {
      this.ensureCtx();
      try {
        if ('speechSynthesis' in window) {
          this.pickFrenchVoice();
          window.speechSynthesis.resume?.();
        }
      } catch (_) {}
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('touchstart', unlock, true);
    };
    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('touchstart', unlock, true);
  },

  savePrefs() {
    try {
      localStorage.setItem('adilou_prefs_v1', JSON.stringify({
        soundEnabled: this.soundEnabled,
        voiceEnabled: this.voiceEnabled
      }));
    } catch (_) {
      // ignore
    }
  },

  ensureCtx() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch (_) {}
    return null;
  },

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    this.savePrefs();
    if (this.soundEnabled) this.playClick();
    return this.soundEnabled;
  },

  toggleVoice() {
    this.voiceEnabled = !this.voiceEnabled;
    this.savePrefs();
    if (!this.voiceEnabled) this.stopSpeech();
    return this.voiceEnabled;
  },

  playTone() {},
  playClick() {},
  playPop() {},
  playFlip() {},
  playSuccess() {},
  playError() {},
  playWater() {},
  playFanfare() {},
  playNote() {},

  speak(text, force = false) {
    if (!text) return;
    if (!this.voiceEnabled && !force) return;
    try {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        if (force) window.Adilou.App?.toast('La lecture vocale n’est pas disponible sur ce navigateur.');
        return;
      }
      const ss = window.speechSynthesis;
      const clean = String(text)
        .replace(/<[^>]+>/g, ' ')
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (!clean) return;

      // Cancel only when actively speaking (avoid dropping first tap on iOS WebKit)
      if (ss.speaking) {
        try { ss.cancel(); } catch (_) {}
      }
      if (typeof ss.resume === 'function') {
        try { ss.resume(); } catch (_) {}
      }

      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'fr-FR';
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent || '');
      // On iOS WebKit (Safari & Brave), omitting utter.voice avoids the silent-voice bug!
      if (!isIOS) {
        const v = this.frVoice || this.pickFrenchVoice();
        if (v) utter.voice = v;
      }
      utter.rate = 0.96;
      utter.pitch = 1.04;
      utter.volume = 1;

      let started = false;
      utter.onstart = () => { started = true; };
      utter.onerror = (ev) => {
        started = true;
        if (force && ev && ev.error !== 'canceled' && ev.error !== 'interrupted') {
          window.Adilou.App?.toast(`Voix bloquée (${ev.error || 'inconnue'}).`);
        }
      };
      // Prevent Chrome Android / Safari GC from cutting off speech mid-sentence
      window._adilouLastUtter = utter;
      utter.onend = () => { if (window._adilouLastUtter === utter) window._adilouLastUtter = null; };
      ss.speak(utter);

      if (force) {
        setTimeout(() => {
          if (!started && !ss.speaking) {
            const count = (ss.getVoices ? ss.getVoices() : []).length;
            const frCount = (ss.getVoices ? ss.getVoices() : []).filter(x => /^fr/i.test(x.lang)).length;
            window.Adilou.App?.toast(
              isIOS
                ? 'Sur iPhone : désactive le mode Silencieux (bouton latéral) et monte le volume !'
                : (frCount === 0
                  ? `Aucune voix française installée sur ce téléphone (${count} voix).`
                  : `La voix ne démarre pas — vérifie le volume multimédia ou essaie Chrome/Safari.`)
            );
          }
        }, 900);
      }
    } catch (_) {
      if (force) window.Adilou.App?.toast('Voix indisponible sur ce téléphone.');
    }
  },

  stopSpeech() {
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (_) {
      // ignore
    }
  }
};
