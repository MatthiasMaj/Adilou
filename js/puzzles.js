window.Adilou = window.Adilou || {};

window.Adilou.Puzzles = {
  DIFFICULTIES: [
    { id: '2x2', cols: 2, rows: 2, label: '4 pièces', tag: '🐣 Très facile', reward: 6, levels: ['PS'], snapRatio: 0.42 },
    { id: '3x2', cols: 3, rows: 2, label: '6 pièces', tag: '🐥 Facile', reward: 9, levels: ['MS'], snapRatio: 0.38 },
    { id: '3x3', cols: 3, rows: 3, label: '9 pièces', tag: '🦋 Moyen', reward: 12, levels: ['GS', 'CP'], snapRatio: 0.34 },
    { id: '4x3', cols: 4, rows: 3, label: '12 pièces', tag: '🐬 Avancé', reward: 15, levels: ['CE1', 'CE2'], snapRatio: 0.32 },
    { id: '4x4', cols: 4, rows: 4, label: '16 pièces', tag: '🦅 Difficile', reward: 18, levels: ['CM1'], snapRatio: 0.30 },
    { id: '5x4', cols: 5, rows: 4, label: '20 pièces', tag: '🚀 Expert', reward: 22, levels: ['CM2'], snapRatio: 0.28 }
  ],

  CATALOG: [
    { id: 'plage', title: 'La Plage d’Été', emoji: '🏖️' },
    { id: 'ferme', title: 'La Ferme Joyeuse', emoji: '🚜' },
    { id: 'espace', title: 'Voyage dans l’Espace', emoji: '🚀' },
    { id: 'dinos', title: 'L’Île aux Dinosaures', emoji: '🦖' },
    { id: 'chateau', title: 'Le Château Magique', emoji: '🏰' },
    { id: 'ocean', title: 'Sous l’Océan', emoji: '🐠' },
    { id: 'savane', title: 'La Savane Africaine', emoji: '🦁' },
    { id: 'pirate', title: 'L’Île au Trésor', emoji: '🏴‍☠️' },
    { id: 'cirque', title: 'Le Grand Cirque', emoji: '🎪' },
    { id: 'village', title: 'Le Village d’Adilou', emoji: '🦊' },
    { id: 'montagne', title: 'La Montagne en Hiver', emoji: '🏔️' },
    { id: 'train', title: 'Le Train des Vacances', emoji: '🚂' },
    { id: 'jardin', title: 'Le Jardin Enchanté', emoji: '🦋' },
    { id: 'banquise', title: 'La Banquise Polaire', emoji: '🐧' },
    { id: 'paris', title: 'Balade à Paris', emoji: '🗼' },
    { id: 'piquenique', title: 'Le Grand Pique-Nique', emoji: '🍎' },
    { id: 'robots', title: 'L’Atelier des Robots', emoji: '🤖' },
    { id: 'montgolfieres', title: 'Festival des Montgolfières', emoji: '🎈' },
    { id: 'foret_nuit', title: 'La Forêt la Nuit', emoji: '🦉' },
    { id: 'arcenciel', title: 'Royaume Arc-en-Ciel', emoji: '🦄' }
  ],

  selectedDiffId: null,
  state: null,
  rafId: null,
  resizeHandler: null,
  artCache: {},

  defaultDiffForLevel(levelId) {
    const found = this.DIFFICULTIES.find(d => d.levels.includes(levelId));
    return found ? found.id : '3x3';
  },

  getDiff(diffId) {
    return this.DIFFICULTIES.find(d => d.id === diffId) || this.DIFFICULTIES[0];
  },

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
      this.resizeHandler = null;
    }
    if (this.state) {
      this.state.active = false;
    }
  },

  // --------------------------------------------------------------------------
  // ILLUSTRATION ENGINE (20 rich procedural scenes on 720×540 offscreen canvas)
  // --------------------------------------------------------------------------
  getArtwork(puzzleId) {
    if (this.artCache[puzzleId]) return this.artCache[puzzleId];
    const c = document.createElement('canvas');
    c.width = 720;
    c.height = 540;
    const ctx = c.getContext('2d');
    this.drawScene(ctx, puzzleId, 720, 540);
    this.artCache[puzzleId] = c;
    return c;
  },

  drawScene(ctx, id, w, h) {
    const grad = (y0, y1, colors) => {
      const g = ctx.createLinearGradient(0, y0, 0, y1);
      colors.forEach(([stop, col]) => g.addColorStop(stop, col));
      return g;
    };
    const fillRect = (x, y, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, rw, rh); };
    const circle = (x, y, r, col, stroke, sw) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      if (col) { ctx.fillStyle = col; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw || 3; ctx.stroke(); }
    };
    const emoji = (ch, x, y, size, flip = false) => {
      ctx.save();
      ctx.translate(x, y);
      if (flip) ctx.scale(-1, 1);
      ctx.font = `${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    };
    const cloud = (x, y, s = 1, col = 'rgba(255,255,255,0.92)') => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x, y, 24 * s, 0, Math.PI * 2);
      ctx.arc(x + 26 * s, y - 10 * s, 30 * s, 0, Math.PI * 2);
      ctx.arc(x + 56 * s, y - 2 * s, 24 * s, 0, Math.PI * 2);
      ctx.arc(x + 28 * s, y + 6 * s, 24 * s, 0, Math.PI * 2);
      ctx.fill();
    };
    const sun = (x, y, r = 46, c1 = '#fff59d', c2 = '#f59e0b') => {
      ctx.save();
      const rg = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r * 1.4);
      rg.addColorStop(0, c1);
      rg.addColorStop(0.65, '#ffd93d');
      rg.addColorStop(1, 'rgba(245,158,11,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(x, y, r * 1.4, 0, Math.PI * 2); ctx.fill();
      circle(x, y, r, c2);
      circle(x - r * 0.1, y - r * 0.1, r * 0.88, '#fde047');
      ctx.restore();
    };
    const hills = (baseY, amp, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, baseY);
      ctx.quadraticCurveTo(w * 0.25, baseY - amp, w * 0.5, baseY + amp * 0.2);
      ctx.quadraticCurveTo(w * 0.78, baseY - amp * 0.9, w, baseY - amp * 0.15);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    };
    const pine = (x, y, s = 1, col = '#15803d') => {
      fillRect(x - 8 * s, y, 16 * s, 32 * s, '#78350f');
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i === 2 ? '#22c55e' : col;
        ctx.beginPath();
        ctx.moveTo(x, y - 92 * s + i * 22 * s);
        ctx.lineTo(x - (44 - i * 6) * s, y - 16 * s + i * 18 * s);
        ctx.lineTo(x + (44 - i * 6) * s, y - 16 * s + i * 18 * s);
        ctx.closePath();
        ctx.fill();
      }
    };
    const stars = (count, seed = 1) => {
      let s = seed;
      const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
      for (let i = 0; i < count; i++) {
        const sx = rnd() * w;
        const sy = rnd() * h * 0.72;
        const sr = 1.5 + rnd() * 3.5;
        circle(sx, sy, sr, i % 5 === 0 ? '#fef08a' : '#fff');
      }
    };
    const rainbow = (cx, cy, rOuter) => {
      const cols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'];
      cols.forEach((c, i) => {
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter - i * 18, Math.PI, 0);
        ctx.strokeStyle = c;
        ctx.lineWidth = 18;
        ctx.stroke();
      });
    };

    switch (id) {
      case 'plage':
        fillRect(0, 0, w, h, grad(0, 340, [[0, '#0ea5e9'], [1, '#bae6fd']]));
        sun(610, 95, 52);
        cloud(110, 90, 1.1);
        cloud(360, 120, 0.85);
        fillRect(0, 270, w, 120, grad(270, 390, [[0, '#0284c7'], [1, '#38bdf8']]));
        for (let i = 0; i < 6; i++) {
          ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(70 + i * 120, 320 + (i % 2) * 18, 28, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
        }
        hills(380, 28, '#fde68a');
        fillRect(0, 390, w, 150, grad(390, h, [[0, '#fcd34d'], [1, '#f59e0b']]));
        emoji('⛵', 210, 280, 86);
        emoji('🌴', 110, 370, 130);
        emoji('🏖️', 385, 405, 118);
        emoji('🦀', 560, 465, 68);
        emoji('🐚', 260, 480, 56);
        emoji('⭐', 475, 485, 48);
        emoji('🕊️', 290, 110, 44);
        break;

      case 'ferme':
        fillRect(0, 0, w, h, grad(0, 320, [[0, '#38bdf8'], [1, '#e0f2fe']]));
        sun(100, 90, 46);
        cloud(300, 85, 1.0);
        cloud(560, 110, 0.9);
        hills(300, 70, '#86efac');
        hills(350, 55, '#4ade80');
        fillRect(0, 410, w, 130, '#22c55e');
        // Red barn
        fillRect(105, 250, 190, 135, '#dc2626');
        ctx.fillStyle = '#7f1d1d';
        ctx.beginPath(); ctx.moveTo(85, 255); ctx.lineTo(200, 175); ctx.lineTo(315, 255); ctx.closePath(); ctx.fill();
        fillRect(172, 310, 56, 75, '#78350f');
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.strokeRect(172, 310, 56, 75);
        // Fence
        for (let fx = 0; fx < w; fx += 44) fillRect(fx, 385, 12, 42, '#fef3c7');
        fillRect(0, 396, w, 8, '#fde68a');
        emoji('🚜', 520, 435, 112, true);
        emoji('🐮', 345, 430, 88);
        emoji('🐷', 165, 470, 74);
        emoji('🐔', 635, 475, 62);
        emoji('🌻', 75, 445, 76);
        emoji('🐑', 425, 360, 62);
        break;

      case 'espace':
        fillRect(0, 0, w, h, grad(0, h, [[0, '#0f172a'], [0.6, '#1e1b4b'], [1, '#312e81']]));
        stars(85, 42);
        // Nebula glows
        circle(160, 160, 130, 'rgba(236,72,153,0.18)');
        circle(560, 360, 150, 'rgba(56,189,248,0.18)');
        // Ringed planet
        ctx.save(); ctx.translate(545, 145); ctx.rotate(-0.28);
        ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.ellipse(0, 0, 108, 28, 0, 0, Math.PI * 2); ctx.stroke();
        circle(0, 0, 58, '#f97316');
        ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 12;
        ctx.beginPath(); ctx.ellipse(0, 0, 108, 28, 0, 0, Math.PI); ctx.stroke();
        ctx.restore();
        circle(155, 415, 78, '#22c55e');
        circle(135, 395, 22, '#3b82f6');
        circle(185, 435, 26, '#38bdf8');
        circle(605, 435, 46, '#e2e8f0');
        emoji('🚀', 345, 275, 138);
        emoji('👨‍🚀', 210, 210, 76);
        emoji('☄️', 120, 105, 76);
        emoji('🛸', 515, 335, 88);
        emoji('🌙', 420, 95, 68);
        break;

      case 'dinos':
        fillRect(0, 0, w, h, grad(0, 340, [[0, '#fb923c'], [0.55, '#fde047'], [1, '#fef9c3']]));
        sun(585, 110, 50, '#fff', '#f97316');
        // Volcano
        ctx.fillStyle = '#57534e';
        ctx.beginPath(); ctx.moveTo(410, 340); ctx.lineTo(505, 150); ctx.lineTo(565, 150); ctx.lineTo(670, 340); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.moveTo(505, 150); ctx.lineTo(565, 150); ctx.lineTo(550, 200); ctx.lineTo(520, 185); ctx.closePath(); ctx.fill();
        cloud(525, 100, 1.0, 'rgba(148,163,184,0.85)');
        hills(330, 55, '#65a30d');
        fillRect(0, 355, w, 185, grad(355, h, [[0, '#4d7c0f'], [1, '#166534']]));
        emoji('🦕', 165, 340, 148);
        emoji('🦖', 470, 415, 132, true);
        emoji('🌴', 60, 350, 118);
        emoji('🌴', 655, 365, 110);
        emoji('🥚', 300, 465, 68);
        emoji('🌋', 535, 220, 1);
        emoji('🦅', 250, 115, 64);
        emoji('🌿', 620, 470, 74);
        break;

      case 'chateau':
        fillRect(0, 0, w, h, grad(0, 360, [[0, '#a855f7'], [0.55, '#f9a8d4'], [1, '#fef3c7']]));
        rainbow(360, 350, 285);
        cloud(120, 110, 1.0);
        cloud(590, 95, 1.0);
        hills(350, 65, '#86efac');
        fillRect(0, 405, w, 135, grad(405, h, [[0, '#4ade80'], [1, '#16a34a']]));
        // Castle towers
        fillRect(215, 230, 290, 175, '#f8fafc');
        fillRect(195, 185, 62, 220, '#e2e8f0');
        fillRect(463, 185, 62, 220, '#e2e8f0');
        fillRect(318, 135, 84, 270, '#f1f5f9');
        const roof = (cx, y, rw, rh, col) => {
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.moveTo(cx, y - rh); ctx.lineTo(cx - rw, y); ctx.lineTo(cx + rw, y); ctx.closePath(); ctx.fill();
        };
        roof(226, 185, 42, 74, '#ec4899');
        roof(494, 185, 42, 74, '#ec4899');
        roof(360, 135, 56, 86, '#6366f1');
        // Door
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.arc(360, 360, 36, Math.PI, 0); ctx.lineTo(396, 405); ctx.lineTo(324, 405); ctx.closePath(); ctx.fill();
        // Windows
        fillRect(214, 225, 24, 34, '#38bdf8');
        fillRect(482, 225, 24, 34, '#38bdf8');
        fillRect(346, 175, 28, 38, '#fde047');
        emoji('🚩', 376, 46, 44);
        emoji('🐉', 100, 265, 96);
        emoji('👸', 610, 440, 86);
        emoji('🦄', 135, 460, 92);
        emoji('✨', 595, 225, 64);
        break;

      case 'ocean':
        fillRect(0, 0, w, h, grad(0, h, [[0, '#06b6d4'], [0.45, '#0284c7'], [1, '#1e3a8a']]));
        // Sun rays
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = 'rgba(255,255,255,0.1)';
          ctx.beginPath(); ctx.moveTo(100 + i * 160, 0); ctx.lineTo(170 + i * 160, 0); ctx.lineTo(290 + i * 120, h); ctx.lineTo(140 + i * 120, h); ctx.closePath(); ctx.fill();
        }
        // Sand bottom
        hills(455, 24, '#fcd34d');
        for (let i = 0; i < 16; i++) {
          circle(60 + (i * 47) % 620, 90 + (i * 83) % 340, 5 + (i % 4) * 3, 'rgba(255,255,255,0.35)');
        }
        emoji('🐳', 235, 165, 138);
        emoji('🐠', 525, 155, 86);
        emoji('🐢', 145, 345, 102);
        emoji('🐙', 560, 355, 114);
        emoji('🐡', 375, 275, 82);
        emoji('🪸', 95, 465, 92);
        emoji('🦀', 345, 478, 76);
        emoji('🐚', 630, 478, 72);
        emoji('🦈', 560, 95, 82);
        break;

      case 'savane':
        fillRect(0, 0, w, h, grad(0, 330, [[0, '#f97316'], [0.5, '#fbbf24'], [1, '#fef08a']]));
        sun(360, 225, 78, '#fff', '#f97316');
        hills(320, 38, '#b45309');
        fillRect(0, 340, w, 200, grad(340, h, [[0, '#eab308'], [1, '#a16207']]));
        // Acacia tree silhouette
        fillRect(540, 250, 22, 130, '#451a03');
        ctx.fillStyle = '#365314';
        ctx.beginPath(); ctx.ellipse(550, 248, 120, 32, 0, 0, Math.PI * 2); ctx.fill();
        emoji('🦒', 150, 290, 146);
        emoji('🦁', 345, 415, 116);
        emoji('🐘', 575, 420, 124);
        emoji('🦓', 120, 455, 98);
        emoji('🦩', 450, 335, 76);
        emoji('☀️', 360, 225, 1);
        break;

      case 'pirate':
        fillRect(0, 0, w, h, grad(0, 310, [[0, '#0ea5e9'], [1, '#bae6fd']]));
        sun(115, 95, 48);
        cloud(490, 85, 1.0);
        fillRect(0, 270, w, 270, grad(270, h, [[0, '#0284c7'], [1, '#0369a1']]));
        // Island
        ctx.fillStyle = '#fcd34d';
        ctx.beginPath(); ctx.ellipse(480, 430, 210, 85, 0, 0, Math.PI * 2); ctx.fill();
        // Dashed treasure path
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 6; ctx.setLineDash([12, 10]);
        ctx.beginPath(); ctx.moveTo(350, 445); ctx.quadraticCurveTo(470, 395, 575, 430); ctx.stroke();
        ctx.setLineDash([]);
        emoji('🏴‍☠️', 180, 270, 120);
        emoji('⛵', 195, 345, 112);
        emoji('🌴', 385, 345, 126);
        emoji('💰', 565, 425, 86);
        emoji('🦜', 425, 230, 74);
        emoji('🦀', 345, 470, 56);
        emoji('🗺️', 135, 465, 76);
        break;

      case 'cirque':
        fillRect(0, 0, w, h, grad(0, 360, [[0, '#4f46e5'], [0.6, '#9333ea'], [1, '#f472b6']]));
        stars(40, 7);
        fillRect(0, 395, w, 145, '#22c55e');
        // Circus tent stripes
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(155, 395); ctx.lineTo(205, 230); ctx.lineTo(515, 230); ctx.lineTo(565, 395); ctx.closePath(); ctx.fill();
        for (let sx = 190; sx < 530; sx += 68) {
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(sx, 235, 34, 160);
        }
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.moveTo(360, 105); ctx.lineTo(135, 240); ctx.lineTo(585, 240); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.moveTo(360, 105); ctx.lineTo(240, 240); ctx.lineTo(310, 240); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(360, 105); ctx.lineTo(410, 240); ctx.lineTo(480, 240); ctx.closePath(); ctx.fill();
        // Door
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.arc(360, 395, 52, Math.PI, 0); ctx.fill();
        emoji('🚩', 376, 86, 44);
        emoji('🤡', 110, 445, 96);
        emoji('🐘', 610, 445, 106, true);
        emoji('🎈', 95, 185, 84);
        emoji('🎈', 625, 195, 84);
        emoji('🍿', 360, 470, 74);
        break;

      case 'village':
        fillRect(0, 0, w, h, grad(0, 300, [[0, '#38bdf8'], [1, '#bae6fd']]));
        sun(610, 88, 48);
        cloud(145, 95, 1.0);
        cloud(400, 75, 0.85);
        hills(280, 62, '#86efac');
        hills(345, 52, '#4ade80');
        fillRect(0, 415, w, 125, '#22c55e');
        // Path
        ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.moveTo(290, h); ctx.quadraticCurveTo(360, 390, 385, 315); ctx.lineTo(420, 315); ctx.quadraticCurveTo(430, 410, 480, h); ctx.closePath(); ctx.fill();
        emoji('🏠', 150, 325, 118);
        emoji('🔭', 560, 320, 102);
        emoji('🌻', 85, 455, 82);
        emoji('🦊', 365, 415, 112);
        emoji('🎪', 615, 455, 96);
        emoji('🦋', 250, 210, 64);
        emoji('🌈', 320, 175, 108);
        break;

      case 'montagne':
        fillRect(0, 0, w, h, grad(0, 340, [[0, '#1d4ed8'], [0.55, '#60a5fa'], [1, '#dbeafe']]));
        sun(110, 90, 42);
        cloud(480, 95, 0.9);
        // Snowy peaks
        const peak = (cx, topY, halfW, col) => {
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx - halfW, 430); ctx.lineTo(cx + halfW, 430); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx - halfW * 0.35, topY + (430 - topY) * 0.35); ctx.lineTo(cx - halfW * 0.1, topY + (430 - topY) * 0.25); ctx.lineTo(cx + halfW * 0.12, topY + (430 - topY) * 0.36); ctx.lineTo(cx + halfW * 0.35, topY + (430 - topY) * 0.35); ctx.closePath(); ctx.fill();
        };
        peak(220, 130, 180, '#64748b');
        peak(495, 100, 210, '#475569');
        hills(390, 40, '#f1f5f9');
        fillRect(0, 415, w, 125, '#ffffff');
        pine(80, 385, 0.95);
        pine(640, 390, 1.0);
        emoji('⛷️', 330, 430, 98);
        emoji('⛄', 165, 455, 92);
        emoji('🛖', 515, 420, 96);
        emoji('❄️', 310, 115, 48);
        emoji('❄️', 625, 145, 44);
        break;

      case 'train':
        fillRect(0, 0, w, h, grad(0, 300, [[0, '#38bdf8'], [1, '#e0f2fe']]));
        sun(595, 95, 44);
        cloud(180, 85, 1.0);
        hills(295, 65, '#86efac');
        hills(350, 45, '#4ade80');
        fillRect(0, 405, w, 135, '#16a34a');
        // Tracks
        fillRect(0, 395, w, 14, '#78350f');
        for (let tx = 0; tx < w; tx += 36) fillRect(tx, 392, 12, 22, '#451a03');
        cloud(145, 220, 0.7, 'rgba(255,255,255,0.85)');
        cloud(210, 195, 0.85, 'rgba(255,255,255,0.85)');
        emoji('🚂', 145, 345, 118, true);
        emoji('🚃', 285, 355, 108, true);
        emoji('🚃', 415, 355, 108, true);
        emoji('🚃', 545, 355, 108, true);
        pine(655, 345, 0.85);
        emoji('🌸', 120, 470, 62);
        emoji('🌼', 360, 475, 62);
        emoji('🌷', 600, 470, 62);
        break;

      case 'jardin':
        fillRect(0, 0, w, h, grad(0, 290, [[0, '#7dd3fc'], [1, '#fef9c3']]));
        sun(95, 90, 44);
        rainbow(410, 300, 250);
        hills(300, 50, '#86efac');
        fillRect(0, 340, w, 200, grad(340, h, [[0, '#4ade80'], [1, '#15803d']]));
        emoji('🌻', 130, 395, 112);
        emoji('🌷', 270, 440, 86);
        emoji('🌺', 445, 425, 96);
        emoji('🌹', 595, 415, 96);
        emoji('🦋', 240, 195, 86);
        emoji('🐝', 495, 210, 74);
        emoji('🐞', 365, 485, 64);
        emoji('🍄', 95, 485, 68);
        emoji('🐌', 555, 490, 64);
        emoji('💧', 195, 275, 48);
        break;

      case 'banquise':
        fillRect(0, 0, w, h, grad(0, 320, [[0, '#0f172a'], [0.45, '#1d4ed8'], [1, '#67e8f9']]));
        // Aurora ribbon
        ctx.strokeStyle = 'rgba(74,222,128,0.55)'; ctx.lineWidth = 36;
        ctx.beginPath(); ctx.moveTo(0, 130); ctx.bezierCurveTo(220, 40, 480, 200, w, 90); ctx.stroke();
        ctx.strokeStyle = 'rgba(167,139,250,0.45)'; ctx.lineWidth = 22;
        ctx.beginPath(); ctx.moveTo(0, 160); ctx.bezierCurveTo(260, 80, 500, 220, w, 120); ctx.stroke();
        stars(35, 19);
        fillRect(0, 310, w, 230, '#0284c7');
        // Ice floes
        ctx.fillStyle = '#f0f9ff';
        ctx.beginPath(); ctx.ellipse(220, 420, 190, 68, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(545, 395, 150, 58, 0, 0, Math.PI * 2); ctx.fill();
        emoji('🐧', 165, 375, 102);
        emoji('🐧', 265, 390, 76);
        emoji('🐻‍❄️', 540, 345, 118);
        emoji('🧊', 410, 470, 78);
        emoji('🐳', 110, 485, 86);
        emoji('🦭', 595, 470, 84);
        break;

      case 'paris':
        fillRect(0, 0, w, h, grad(0, 360, [[0, '#3b82f6'], [0.6, '#f472b6'], [1, '#fde68a']]));
        sun(595, 145, 48, '#fff', '#f97316');
        cloud(160, 105, 1.0);
        // Seine river
        fillRect(0, 415, w, 125, grad(415, h, [[0, '#2563eb'], [1, '#1e3a8a']]));
        fillRect(0, 395, w, 26, '#e2e8f0');
        // City skyline blocks
        [[30, 320, 90, 75], [130, 300, 70, 95], [510, 310, 80, 85], [600, 290, 95, 105]].forEach(([bx, by, bw, bh]) => {
          fillRect(bx, by, bw, bh, '#475569');
          fillRect(bx + 14, by + 16, 16, 20, '#fef08a');
          fillRect(bx + 44, by + 16, 16, 20, '#fef08a');
        });
        // Stylized Eiffel tower
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.moveTo(360, 68); ctx.lineTo(270, 395); ctx.lineTo(315, 395); ctx.lineTo(360, 260); ctx.lineTo(405, 395); ctx.lineTo(450, 395); ctx.closePath(); ctx.fill();
        fillRect(306, 250, 108, 18, '#78350f');
        fillRect(326, 175, 68, 14, '#78350f');
        emoji('🥐', 145, 455, 76);
        emoji('⛵', 495, 470, 88);
        emoji('🎈', 210, 195, 78);
        emoji('🕊️', 490, 115, 48);
        break;

      case 'piquenique':
        fillRect(0, 0, w, h, grad(0, 240, [[0, '#38bdf8'], [1, '#bae6fd']]));
        sun(615, 80, 44);
        cloud(140, 80, 0.9);
        hills(240, 48, '#86efac');
        fillRect(0, 260, w, 280, '#22c55e');
        // Checkered blanket
        const bx = 130, by = 300, bw = 460, bh = 200;
        for (let r = 0; r < 5; r++) {
          for (let col = 0; col < 10; col++) {
            fillRect(bx + col * (bw / 10), by + r * (bh / 5), bw / 10, bh / 5, (r + col) % 2 === 0 ? '#ef4444' : '#fff');
          }
        }
        emoji('🧺', 225, 360, 96);
        emoji('🍎', 355, 375, 74);
        emoji('🍉', 485, 365, 92);
        emoji('🥐', 270, 445, 76);
        emoji('🍓', 415, 450, 74);
        emoji('🧃', 525, 445, 74);
        emoji('🌳', 65, 250, 128);
        emoji('🌳', 655, 245, 128);
        emoji('🦋', 350, 165, 68);
        break;

      case 'robots':
        fillRect(0, 0, w, h, grad(0, h, [[0, '#1e293b'], [0.6, '#334155'], [1, '#0f172a']]));
        // Grid lines
        ctx.strokeStyle = 'rgba(56,189,248,0.18)'; ctx.lineWidth = 2;
        for (let gx = 0; gx < w; gx += 45) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
        for (let gy = 0; gy < h; gy += 45) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
        fillRect(0, 420, w, 120, '#475569');
        emoji('🤖', 210, 325, 152);
        emoji('🤖', 515, 345, 128, true);
        emoji('⚙️', 110, 115, 92);
        emoji('⚙️', 610, 125, 92);
        emoji('🚀', 365, 145, 108);
        emoji('🔧', 365, 455, 78);
        emoji('⚡', 565, 200, 68);
        emoji('💡', 155, 205, 68);
        break;

      case 'montgolfieres':
        fillRect(0, 0, w, h, grad(0, 400, [[0, '#0284c7'], [0.55, '#7dd3fc'], [1, '#fef08a']]));
        sun(615, 95, 46);
        cloud(115, 110, 0.95);
        cloud(385, 155, 0.85);
        hills(400, 55, '#86efac');
        hills(455, 40, '#22c55e');
        const balloon = (cx, cy, r, col1, col2) => {
          ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(cx - 12, cy + r * 0.9); ctx.lineTo(cx - 9, cy + r + 28); ctx.moveTo(cx + 12, cy + r * 0.9); ctx.lineTo(cx + 9, cy + r + 28); ctx.stroke();
          fillRect(cx - 14, cy + r + 26, 28, 22, '#92400e');
          circle(cx, cy, r, col1);
          ctx.fillStyle = col2;
          ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.52, r, 0, 0, Math.PI * 2); ctx.fill();
        };
        balloon(175, 215, 68, '#ef4444', '#facc15');
        balloon(380, 145, 78, '#8b5cf6', '#ec4899');
        balloon(565, 265, 58, '#22c55e', '#38bdf8');
        balloon(285, 330, 44, '#f97316', '#fff');
        emoji('🏡', 150, 470, 74);
        emoji('🌳', 520, 475, 86);
        break;

      case 'foret_nuit':
        fillRect(0, 0, w, h, grad(0, h, [[0, '#020617'], [0.6, '#1e3a8a'], [1, '#14532d']]));
        stars(65, 99);
        circle(565, 110, 52, '#fef08a');
        circle(545, 98, 46, '#0b1d4a');
        hills(335, 50, '#14532d');
        pine(110, 360, 1.25, '#064e3b');
        pine(265, 345, 1.0, '#065f46');
        pine(615, 365, 1.2, '#064e3b');
        fillRect(0, 415, w, 125, '#166534');
        emoji('🦉', 265, 265, 94);
        emoji('🦊', 420, 430, 96);
        emoji('🦔', 165, 470, 74);
        emoji('⛺', 530, 415, 108);
        emoji('🔥', 310, 472, 76);
        emoji('✨', 415, 215, 58);
        break;

      case 'arcenciel':
      default:
        fillRect(0, 0, w, h, grad(0, h, [[0, '#f472b6'], [0.5, '#c084fc'], [1, '#60a5fa']]));
        rainbow(360, 440, 330);
        cloud(120, 420, 1.5);
        cloud(565, 420, 1.5);
        cloud(330, 470, 1.6);
        stars(30, 55);
        emoji('🦄', 235, 335, 146);
        emoji('🏰', 520, 265, 122);
        emoji('⭐', 135, 145, 76);
        emoji('🌈', 575, 115, 78);
        emoji('🦋', 415, 200, 74);
        emoji('💖', 355, 425, 78);
        break;
    }
  },

  // --------------------------------------------------------------------------
  // JIGSAW PATH & EDGE GENERATION
  // --------------------------------------------------------------------------
  buildEdges(cols, rows, seed) {
    let s = seed;
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const hEdges = []; // horizontal interior edges between row r and r+1
    for (let r = 0; r < rows - 1; r++) {
      hEdges[r] = [];
      for (let c = 0; c < cols; c++) hEdges[r][c] = rnd() > 0.5 ? 1 : -1;
    }
    const vEdges = []; // vertical interior edges between col c and c+1
    for (let r = 0; r < rows; r++) {
      vEdges[r] = [];
      for (let c = 0; c < cols - 1; c++) vEdges[r][c] = rnd() > 0.5 ? 1 : -1;
    }
    return { hEdges, vEdges };
  },

  drawEdgeSegment(ctx, x1, y1, x2, y2, tabSign) {
    if (!tabSign) {
      ctx.lineTo(x2, y2);
      return;
    }
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    // Outward normal (clockwise path)
    const nx = uy * tabSign;
    const ny = -ux * tabSign;
    const tabH = len * 0.22;
    const neck = len * 0.36;
    const bulb = len * 0.14;

    const p = (t, n) => [x1 + ux * t + nx * n, y1 + uy * t + ny * n];
    const [a1x, a1y] = p(neck, 0);
    const [c1x, c1y] = p(neck + len * 0.04, tabH * 0.45);
    const [c2x, c2y] = p(len * 0.5 - bulb * 1.15, tabH * 1.05);
    const [tx, ty] = p(len * 0.5, tabH * 1.08);
    const [c3x, c3y] = p(len * 0.5 + bulb * 1.15, tabH * 1.05);
    const [c4x, c4y] = p(len - neck - len * 0.04, tabH * 0.45);
    const [a2x, a2y] = p(len - neck, 0);

    ctx.lineTo(a1x, a1y);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, tx, ty);
    ctx.bezierCurveTo(c3x, c3y, c4x, c4y, a2x, a2y);
    ctx.lineTo(x2, y2);
  },

  tracePiecePath(ctx, x, y, pw, ph, tabs) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    this.drawEdgeSegment(ctx, x, y, x + pw, y, tabs.top);
    this.drawEdgeSegment(ctx, x + pw, y, x + pw, y + ph, tabs.right);
    this.drawEdgeSegment(ctx, x + pw, y + ph, x, y + ph, tabs.bottom);
    this.drawEdgeSegment(ctx, x, y + ph, x, y, tabs.left);
    ctx.closePath();
  },

  // --------------------------------------------------------------------------
  // GALLERY SCREEN
  // --------------------------------------------------------------------------
  openGallery(diffId) {
    this.stop();
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!profile) return;
    if (diffId) this.selectedDiffId = diffId;
    else if (!this.selectedDiffId) this.selectedDiffId = this.defaultDiffForLevel(profile.level);

    const diff = this.getDiff(this.selectedDiffId);
    const doneMap = profile.puzzlesDone || {};
    const doneAtDiff = this.CATALOG.filter(p => doneMap[`${p.id}_${diff.id}`]).length;

    const container = document.getElementById('screen-minigames');
    if (!container) return;
    window.Adilou.Minigames.mode = 'puzzles';

    container.innerHTML = `
      <div class="minigames-world">
        <div class="minigames-header">
          <button type="button" class="btn btn-cream" id="pz-back-hub">⬅️ Fête Foraine</button>
          <div class="page-title-card">
            <span style="font-size:1.7rem;">🧩</span>
            <h1>L’Atelier des Puzzles</h1>
          </div>
          <div class="hud-stat stat-stars" style="font-size:1rem;">⭐ ${doneAtDiff} / ${this.CATALOG.length}</div>
        </div>

        <div class="puzzle-diff-bar">
          ${this.DIFFICULTIES.map(d => `
            <button type="button" class="btn btn-sm ${d.id === diff.id ? 'btn-orange' : 'btn-cream'}" data-diff-id="${d.id}">
              ${d.tag} • <strong>${d.label}</strong>
            </button>
          `).join('')}
        </div>

        <div class="puzzle-gallery-grid">
          ${this.CATALOG.map(p => {
            const done = !!doneMap[`${p.id}_${diff.id}`];
            return `
              <button type="button" class="puzzle-card ${done ? 'done' : ''}" data-puzzle-id="${p.id}">
                ${done ? `<span class="puzzle-badge-done">⭐ Réussi</span>` : ''}
                <canvas class="puzzle-thumb" width="240" height="180" data-thumb-id="${p.id}"></canvas>
                <div class="puzzle-card-title">${p.emoji} ${p.title}</div>
                <div class="puzzle-card-sub">${diff.label} • +${diff.reward} ☀️</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Render live thumbnails
    container.querySelectorAll('[data-thumb-id]').forEach(cv => {
      const art = this.getArtwork(cv.dataset.thumbId);
      cv.getContext('2d').drawImage(art, 0, 0, cv.width, cv.height);
    });

    document.getElementById('pz-back-hub')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.renderHub();
    });

    container.querySelectorAll('[data-diff-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        this.openGallery(btn.dataset.diffId);
      });
    });

    container.querySelectorAll('[data-puzzle-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playPop();
        this.startPuzzle(btn.dataset.puzzleId, diff.id);
      });
    });
  },

  // --------------------------------------------------------------------------
  // INTERACTIVE PUZZLE GAME
  // --------------------------------------------------------------------------
  startPuzzle(puzzleId, diffId) {
    this.stop();
    const puzzle = this.CATALOG.find(p => p.id === puzzleId) || this.CATALOG[0];
    const diff = this.getDiff(diffId || this.selectedDiffId);
    const profile = window.Adilou.Storage.getActiveProfile();
    const level = profile ? window.Adilou.Config.getLevel(profile.level) : { cycle: 'cycle2' };
    const art = this.getArtwork(puzzle.id);

    const container = document.getElementById('screen-minigames');
    if (!container) return;

    const total = diff.cols * diff.rows;
    container.innerHTML = `
      <div class="minigames-world">
        <div class="game-stage-card puzzle-stage-card">
          <div class="game-stage-bar">
            <button type="button" class="btn btn-cream btn-sm" id="pz-to-gallery">⬅️ Puzzles</button>
            <strong style="font-size:1.15rem;">${puzzle.emoji} ${puzzle.title} (${diff.label})</strong>
            <div class="game-stat-pill">🧩 <span id="pz-progress">0</span> / ${total}</div>
          </div>

          <div class="puzzle-toolbar">
            <button type="button" class="btn btn-sm ${level.cycle === 'maternelle' ? 'btn-yellow' : 'btn-cream'}" id="pz-toggle-ghost">👁️ Modèle</button>
            <button type="button" class="btn btn-purple btn-sm" id="pz-hint-btn">💡 Indice</button>
            <button type="button" class="btn btn-cream btn-sm" id="pz-shuffle-btn">🔀 Mélanger</button>
          </div>

          <canvas id="puzzle-canvas"></canvas>
        </div>
      </div>
    `;

    const canvas = document.getElementById('puzzle-canvas');
    const ctx = canvas.getContext('2d');

    const seed = puzzle.id.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7) % 100000 + diff.cols * 13 + diff.rows * 17;
    const { hEdges, vEdges } = this.buildEdges(diff.cols, diff.rows, seed);

    const pieces = [];
    for (let r = 0; r < diff.rows; r++) {
      for (let c = 0; c < diff.cols; c++) {
        const tabs = {
          top: r === 0 ? 0 : -hEdges[r - 1][c],
          right: c === diff.cols - 1 ? 0 : vEdges[r][c],
          bottom: r === diff.rows - 1 ? 0 : hEdges[r][c],
          left: c === 0 ? 0 : -vEdges[r][c - 1]
        };
        pieces.push({
          id: `${r}_${c}`,
          r, c,
          tabs,
          placed: false,
          // normalized tray positions (0..1 within tray) so resizing keeps pieces inside tray
          trayNx: 0.1 + Math.random() * 0.8,
          trayNy: 0.12 + Math.random() * 0.76,
          x: 0, y: 0,
          z: r * diff.cols + c
        });
      }
    }

    const state = {
      active: true,
      puzzle,
      diff,
      art,
      pieces,
      placedCount: 0,
      showGhost: level.cycle === 'maternelle',
      draggingId: null,
      activePointerId: null,
      dragOffX: 0,
      dragOffY: 0,
      hintPieceId: null,
      hintUntil: 0,
      sparkles: [],
      layout: null,
      won: false
    };
    this.state = state;

    const computeLayout = () => {
      const rect = canvas.getBoundingClientRect();
      const cw = Math.max(300, Math.floor(rect.width));
      const ch = Math.max(380, Math.floor(rect.height || 520));
      canvas.width = cw;
      canvas.height = ch;

      const pad = 16;
      const sideBySide = cw >= 620;
      let boardW, boardH, boardX, boardY, trayX, trayY, trayW, trayH;

      if (sideBySide) {
        const availW = cw - pad * 3;
        const maxBW = Math.floor(availW * 0.62);
        const maxBH = ch - pad * 2;
        if (maxBW / maxBH > 4 / 3) {
          boardH = maxBH;
          boardW = Math.floor(boardH * (4 / 3));
        } else {
          boardW = maxBW;
          boardH = Math.floor(boardW * (3 / 4));
        }
        boardX = pad;
        boardY = Math.floor((ch - boardH) / 2);
        trayX = boardX + boardW + pad;
        trayY = pad;
        trayW = cw - trayX - pad;
        trayH = ch - pad * 2;
      } else {
        const maxBW = cw - pad * 2;
        const maxBH = Math.floor((ch - pad * 3) * 0.54);
        if (maxBW / maxBH > 4 / 3) {
          boardH = maxBH;
          boardW = Math.floor(boardH * (4 / 3));
        } else {
          boardW = maxBW;
          boardH = Math.floor(boardW * (3 / 4));
        }
        boardX = Math.floor((cw - boardW) / 2);
        boardY = pad;
        trayX = pad;
        trayY = boardY + boardH + pad;
        trayW = cw - pad * 2;
        trayH = ch - trayY - pad;
      }

      const pw = boardW / diff.cols;
      const ph = boardH / diff.rows;

      // Compute neat non-overlapping tray grid & scale for loose pieces
      const totalPieces = state.pieces.length;
      const trayPad = 14;
      const innerTW = Math.max(80, trayW - trayPad * 2);
      const innerTH = Math.max(80, trayH - trayPad * 2);
      // Account for outward jigsaw tabs (~24% on each side) plus clean breathing room
      const unitW = pw * 1.56;
      const unitH = ph * 1.56;
      let bestCols = 1, bestRows = totalPieces, bestScale = 0.25;
      for (let tc = 1; tc <= totalPieces; tc++) {
        const tr = Math.ceil(totalPieces / tc);
        const sx = innerTW / (tc * unitW);
        const sy = innerTH / (tr * unitH);
        const sc = Math.min(0.92, sx, sy);
        if (sc > bestScale) {
          bestScale = sc;
          bestCols = tc;
          bestRows = tr;
        }
      }
      const trayScale = bestScale;
      const cellW = innerTW / bestCols;
      const cellH = innerTH / bestRows;
      state.layout = {
        cw, ch, boardX, boardY, boardW, boardH,
        trayX, trayY, trayW, trayH, trayPad,
        pw, ph, sideBySide, trayScale, bestCols, bestRows, cellW, cellH
      };

      for (const p of state.pieces) {
        if (p.placed) {
          p.x = boardX + p.c * pw;
          p.y = boardY + p.r * ph;
        } else if (state.draggingId !== p.id && !p.freePos) {
          const spw = pw * trayScale;
          const sph = ph * trayScale;
          p.x = trayX + trayPad + (p.trayCol + 0.5) * cellW - spw / 2;
          p.y = trayY + trayPad + (p.trayRow + 0.5) * cellH - sph / 2;
        }
      }
    };

    const scatterTray = () => {
      const loose = state.pieces.filter(p => !p.placed);
      if (loose.length === 0) return;
      const order = loose.slice();
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      const { bestCols } = state.layout;
      order.forEach((p, idx) => {
        p.freePos = false;
        p.trayRow = Math.floor(idx / bestCols);
        p.trayCol = idx % bestCols;
      });
      computeLayout();
    };

    computeLayout();
    scatterTray();

    this.resizeHandler = () => computeLayout();
    window.addEventListener('resize', this.resizeHandler);

    const addSparkles = (x, y, count = 14) => {
      const colors = ['#fde047', '#f97316', '#22c55e', '#38bdf8', '#ec4899', '#fff'];
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.8 + Math.random() * 4.2;
        state.sparkles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 28, color: colors[i % colors.length] });
      }
    };

    const getPieceScale = (p) => (p.placed || p.freePos || state.draggingId === p.id) ? 1 : state.layout.trayScale;

    const drawPiece = (p, isDragged, isHint) => {
      const { pw, ph, boardW, boardH } = state.layout;
      const sc = getPieceScale(p);
      const dpW = pw * sc;
      const dpH = ph * sc;

      ctx.save();
      if (isDragged) {
        ctx.shadowColor = 'rgba(15,23,42,0.42)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 8;
      } else if (!p.placed) {
        ctx.shadowColor = 'rgba(15,23,42,0.22)';
        ctx.shadowBlur = 7;
        ctx.shadowOffsetY = 3;
      }
      this.tracePiecePath(ctx, p.x, p.y, dpW, dpH, p.tabs);
      ctx.save();
      ctx.clip();

      const dx = p.x - p.c * dpW;
      const dy = p.y - p.r * dpH;
      ctx.drawImage(art, dx, dy, boardW * sc, boardH * sc);
      ctx.restore();

      ctx.shadowColor = 'transparent';
      if (isHint) {
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 5;
      } else if (p.placed) {
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.5;
      } else {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.4;
      }
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = () => {
      if (!state.active) return;
      const now = performance.now();
      const { cw, ch, boardX, boardY, boardW, boardH, trayX, trayY, trayW, trayH, pw, ph } = state.layout;
      ctx.clearRect(0, 0, cw, ch);

      // Soft warm board background
      ctx.fillStyle = '#fffdf5';
      ctx.beginPath(); ctx.roundRect(boardX - 6, boardY - 6, boardW + 12, boardH + 12, 18); ctx.fill();
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.stroke();

      // Board inner slot background
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(boardX, boardY, boardW, boardH);

      if (state.showGhost && !state.won) {
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.drawImage(art, boardX, boardY, boardW, boardH);
        ctx.restore();
      }

      // Guide grid outlines
      if (!state.won) {
        ctx.save();
        ctx.strokeStyle = 'rgba(71,85,105,0.22)';
        ctx.lineWidth = 1.4;
        for (const p of state.pieces) {
          this.tracePiecePath(ctx, boardX + p.c * pw, boardY + p.r * ph, pw, ph, p.tabs);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Loose pieces tray
      ctx.fillStyle = 'rgba(255,255,255,0.58)';
      ctx.beginPath(); ctx.roundRect(trayX, trayY, trayW, trayH, 18); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.stroke();

      // Draw placed pieces first
      for (const p of state.pieces) {
        if (p.placed) drawPiece(p, false, false);
      }

      // Pulsing target outline during hint
      const hintActive = state.hintPieceId && now < state.hintUntil;
      if (hintActive) {
        const hp = state.pieces.find(p => p.id === state.hintPieceId);
        if (hp && !hp.placed) {
          const pulse = 0.55 + 0.45 * Math.sin(now / 120);
          ctx.save();
          ctx.fillStyle = `rgba(250,204,21,${0.25 + pulse * 0.25})`;
          ctx.strokeStyle = '#eab308';
          ctx.lineWidth = 5;
          this.tracePiecePath(ctx, boardX + hp.c * pw, boardY + hp.r * ph, pw, ph, hp.tabs);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      } else {
        state.hintPieceId = null;
      }

      // Draw loose pieces sorted by z (dragged piece on top)
      const loose = state.pieces.filter(p => !p.placed).sort((a, b) => a.z - b.z);
      for (const p of loose) {
        drawPiece(p, p.id === state.draggingId, hintActive && p.id === state.hintPieceId);
      }

      // Finished full artwork gleam
      if (state.won) {
        ctx.save();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.strokeRect(boardX, boardY, boardW, boardH);
        ctx.restore();
      }

      // Sparkles
      for (let i = state.sparkles.length - 1; i >= 0; i--) {
        const sp = state.sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 1;
        if (sp.life <= 0) { state.sparkles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = sp.life / 28;
        ctx.fillStyle = sp.color;
        ctx.beginPath(); ctx.arc(sp.x, sp.y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      this.rafId = requestAnimationFrame(renderFrame);
    };

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (canvas.width / r.width),
        y: (e.clientY - r.top) * (canvas.height / r.height)
      };
    };

    let topZ = 100;
    const hitPiece = (px, py) => {
      const { pw, ph } = state.layout;
      const loose = state.pieces.filter(p => !p.placed).sort((a, b) => b.z - a.z);
      for (const p of loose) {
        const sc = getPieceScale(p);
        const dpW = pw * sc;
        const dpH = ph * sc;
        if (px >= p.x - dpW * 0.16 && px <= p.x + dpW * 1.16 && py >= p.y - dpH * 0.16 && py <= p.y + dpH * 1.16) {
          return p;
        }
      }
      return null;
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (state.won || state.activePointerId !== null) return;
      const pos = getPos(e);
      const p = hitPiece(pos.x, pos.y);
      if (!p) return;
      const { pw, ph } = state.layout;
      const oldSc = getPieceScale(p);
      const cx = p.x + (pw * oldSc) / 2;
      const cy = p.y + (ph * oldSc) / 2;
      window.Adilou.Audio.playFlip();
      state.activePointerId = e.pointerId;
      state.draggingId = p.id;
      p.freePos = true;
      p.z = ++topZ;
      // Smoothly expand to full 1.0 scale around pointer center when grabbed
      p.x = cx - pw / 2;
      p.y = cy - ph / 2;
      state.dragOffX = pw / 2;
      state.dragOffY = ph / 2;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }, { passive: false });

    canvas.addEventListener('pointermove', (e) => {
      if (!state.draggingId || e.pointerId !== state.activePointerId) return;
      e.preventDefault();
      const pos = getPos(e);
      const p = state.pieces.find(it => it.id === state.draggingId);
      if (!p) return;
      const { cw, ch, pw, ph } = state.layout;
      p.x = Math.min(cw - pw * 0.65, Math.max(-pw * 0.35, pos.x - state.dragOffX));
      p.y = Math.min(ch - ph * 0.65, Math.max(-ph * 0.35, pos.y - state.dragOffY));
    }, { passive: false });

    const finishDrag = (e) => {
      if (!state.draggingId) return;
      if (e && state.activePointerId !== null && e.pointerId !== state.activePointerId) return;
      const p = state.pieces.find(it => it.id === state.draggingId);
      state.draggingId = null;
      state.activePointerId = null;
      if (!p) return;

      const { boardX, boardY, pw, ph, trayX, trayY, trayW, trayH } = state.layout;
      const targetX = boardX + p.c * pw;
      const targetY = boardY + p.r * ph;
      const snapDist = Math.min(pw, ph) * diff.snapRatio;

      if (Math.hypot(p.x - targetX, p.y - targetY) <= snapDist) {
        p.x = targetX;
        p.y = targetY;
        p.placed = true;
        p.freePos = false;
        if (state.hintPieceId === p.id) state.hintPieceId = null;
        state.placedCount += 1;
        window.Adilou.Audio.playPop();
        addSparkles(p.x + pw / 2, p.y + ph / 2, 16);
        const progEl = document.getElementById('pz-progress');
        if (progEl) progEl.textContent = state.placedCount;

        if (state.placedCount === state.pieces.length) {
          state.won = true;
          this.onPuzzleWon(puzzle, diff);
        }
      } else {
        // Return neatly into its tray slot when dropped away from the board
        const insideTray = p.x + pw / 2 >= trayX && p.x + pw / 2 <= trayX + trayW && p.y + ph / 2 >= trayY && p.y + ph / 2 <= trayY + trayH;
        if (insideTray) {
          p.freePos = false;
          const spw = pw * state.layout.trayScale;
          const sph = ph * state.layout.trayScale;
          p.x = trayX + state.layout.trayPad + (p.trayCol + 0.5) * state.layout.cellW - spw / 2;
          p.y = trayY + state.layout.trayPad + (p.trayRow + 0.5) * state.layout.cellH - sph / 2;
        }
      }
    };

    canvas.addEventListener('pointerup', finishDrag);
    canvas.addEventListener('pointercancel', finishDrag);

    // Buttons
    document.getElementById('pz-to-gallery')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.openGallery(diff.id);
    });

    document.getElementById('pz-toggle-ghost')?.addEventListener('click', (e) => {
      window.Adilou.Audio.playClick();
      state.showGhost = !state.showGhost;
      e.currentTarget.className = `btn btn-sm ${state.showGhost ? 'btn-yellow' : 'btn-cream'}`;
    });

    document.getElementById('pz-hint-btn')?.addEventListener('click', () => {
      const next = state.pieces.find(p => !p.placed);
      if (!next) return;
      window.Adilou.Audio.playSuccess();
      state.hintPieceId = next.id;
      state.hintUntil = performance.now() + 2800;
      next.z = ++topZ;
    });

    document.getElementById('pz-shuffle-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playFlip();
      scatterTray();
    });

    renderFrame();
  },

  onPuzzleWon(puzzle, diff) {
    const newStickers = window.Adilou.Storage.recordPuzzleComplete(puzzle.id, diff.id, diff.reward);
    window.Adilou.App.updateHUD(true);
    window.Adilou.Audio.playFanfare();
    window.Adilou.App.launchConfetti();

    const curIdx = this.CATALOG.findIndex(p => p.id === puzzle.id);
    const nextPuzzle = this.CATALOG[(curIdx + 1) % this.CATALOG.length];

    let stickerHtml = '';
    if (newStickers.length > 0) {
      const st = window.Adilou.Config.STICKERS.find(s => s.id === newStickers[0]);
      if (st) {
        stickerHtml = `
          <div class="new-sticker-banner">
            <span style="font-size:2.1rem;">${st.emoji}</span>
            <div style="text-align:left;">
              <div style="font-size:0.78rem;color:#b45309;text-transform:uppercase;">Nouvel autocollant !</div>
              <div style="font-size:1.05rem;">${st.name}</div>
            </div>
          </div>`;
      }
    }

    setTimeout(() => {
      window.Adilou.App.openModal(`
        <div style="font-size:3.2rem;">🧩🎉</div>
        <h2 style="margin:6px 0;font-size:1.95rem;font-weight:900;color:#15803d;">Puzzle réussi !</h2>
        <p style="margin:0;font-size:1.12rem;font-weight:700;color:#475569;">
          Bravo ! Tu as assemblé <strong>${puzzle.emoji} ${puzzle.title}</strong> (${diff.label}) !
        </p>
        <div class="rewards-row">
          <span class="reward-chip r-coins">+${diff.reward} soleils ☀️</span>
        </div>
        ${stickerHtml}
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px;">
          <button type="button" class="btn btn-green btn-lg" id="pz-win-next">➡️ ${nextPuzzle.emoji} Puzzle suivant</button>
          <button type="button" class="btn btn-orange" id="pz-win-gallery">🧩 Autre puzzle</button>
          <button type="button" class="btn btn-cream" id="pz-win-hub">🎪 Fête Foraine</button>
        </div>
      `);

      document.getElementById('pz-win-next')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        this.startPuzzle(nextPuzzle.id, diff.id);
      });
      document.getElementById('pz-win-gallery')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        this.openGallery(diff.id);
      });
      document.getElementById('pz-win-hub')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        window.Adilou.Minigames.renderHub();
      });
    }, 350);
  }
};
