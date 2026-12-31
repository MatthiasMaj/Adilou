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
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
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

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.16, delay = 0) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  },

  playClick() {
    this.playTone(540, 0.07, 'triangle', 0.11);
  },

  playPop() {
    if (!this.soundEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  },

  playFlip() {
    this.playTone(420, 0.08, 'sine', 0.1);
  },

  playSuccess() {
    this.playTone(523.25, 0.12, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.16, 0.08);
    this.playTone(783.99, 0.22, 'triangle', 0.18, 0.16);
  },

  playError() {
    // Soft gentle boing, never harsh for kids
    this.playTone(290, 0.14, 'sine', 0.13, 0);
    this.playTone(240, 0.22, 'sine', 0.12, 0.1);
  },

  playWater() {
    this.playTone(660, 0.09, 'sine', 0.1, 0);
    this.playTone(820, 0.09, 'sine', 0.1, 0.07);
    this.playTone(980, 0.12, 'sine', 0.1, 0.14);
  },

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const delays = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
    const durs = [0.12, 0.12, 0.12, 0.16, 0.12, 0.38];
    notes.forEach((n, i) => this.playTone(n, durs[i], 'triangle', 0.18, delays[i]));
  },

  playNote(freq, duration = 0.45) {
    if (!this.soundEnabled) return;
    this.playTone(freq, duration, 'triangle', 0.22, 0);
    this.playTone(freq * 2, duration * 0.55, 'sine', 0.06, 0);
  },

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
