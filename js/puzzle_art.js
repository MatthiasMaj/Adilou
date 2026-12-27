window.Adilou = window.Adilou || {};

window.Adilou.PuzzleArt = {
  CATEGORIES: [
    { id: 'all', label: 'Tous', emoji: '🌈' },
    { id: 'animaux', label: 'Animaux', emoji: '🦁' },
    { id: 'aventure', label: 'Aventure', emoji: '🚀' },
    { id: 'voyage', label: 'Voyage', emoji: '🌍' },
    { id: 'nature', label: 'Nature', emoji: '🌿' },
    { id: 'magie', label: 'Magie & Fête', emoji: '✨' }
  ],

  CATALOG: [
    // 20 original scenes
    { id: 'plage', title: 'La Plage d’Été', emoji: '🏖️', cat: 'voyage' },
    { id: 'ferme', title: 'La Ferme Joyeuse', emoji: '🚜', cat: 'animaux' },
    { id: 'espace', title: 'Voyage dans l’Espace', emoji: '🚀', cat: 'aventure' },
    { id: 'dinos', title: 'L’Île aux Dinosaures', emoji: '🦖', cat: 'aventure' },
    { id: 'chateau', title: 'Le Château Magique', emoji: '🏰', cat: 'magie' },
    { id: 'ocean', title: 'Sous l’Océan', emoji: '🐠', cat: 'animaux' },
    { id: 'savane', title: 'La Savane Africaine', emoji: '🦁', cat: 'animaux' },
    { id: 'pirate', title: 'L’Île au Trésor', emoji: '🏴‍☠️', cat: 'aventure' },
    { id: 'cirque', title: 'Le Grand Cirque', emoji: '🎪', cat: 'magie' },
    { id: 'village', title: 'Le Village d’Adilou', emoji: '🦊', cat: 'magie' },
    { id: 'montagne', title: 'La Montagne en Hiver', emoji: '🏔️', cat: 'nature' },
    { id: 'train', title: 'Le Train des Vacances', emoji: '🚂', cat: 'voyage' },
    { id: 'jardin', title: 'Le Jardin Enchanté', emoji: '🦋', cat: 'nature' },
    { id: 'banquise', title: 'La Banquise Polaire', emoji: '🐧', cat: 'animaux' },
    { id: 'paris', title: 'Balade à Paris', emoji: '🗼', cat: 'voyage' },
    { id: 'piquenique', title: 'Le Grand Pique-Nique', emoji: '🍎', cat: 'nature' },
    { id: 'robots', title: 'L’Atelier des Robots', emoji: '🤖', cat: 'aventure' },
    { id: 'montgolfieres', title: 'Festival des Montgolfières', emoji: '🎈', cat: 'voyage' },
    { id: 'foret_nuit', title: 'La Forêt la Nuit', emoji: '🦉', cat: 'nature' },
    { id: 'arcenciel', title: 'Royaume Arc-en-Ciel', emoji: '🦄', cat: 'magie' },
    // 20 brand-new scenes (total 40)
    { id: 'bambou', title: 'La Forêt de Bambous', emoji: '🐼', cat: 'animaux' },
    { id: 'egypte', title: 'Les Pyramides d’Égypte', emoji: '🐪', cat: 'voyage' },
    { id: 'pompiers', title: 'Les Pompiers en Action', emoji: '🚒', cat: 'aventure' },
    { id: 'jungle', title: 'Le Concert de la Jungle', emoji: '🎸', cat: 'animaux' },
    { id: 'patisserie', title: 'La Pâtisserie Gourmande', emoji: '🧁', cat: 'magie' },
    { id: 'port', title: 'Le Port de Pêche', emoji: '⛵', cat: 'voyage' },
    { id: 'halloween', title: 'La Nuit d’Halloween', emoji: '🎃', cat: 'magie' },
    { id: 'noel', title: 'Le Village de Noël', emoji: '🎄', cat: 'magie' },
    { id: 'course', title: 'La Course de Voitures', emoji: '🏎️', cat: 'aventure' },
    { id: 'sirenes', title: 'Le Palais des Sirènes', emoji: '🧜', cat: 'magie' },
    { id: 'australie', title: 'L’Australie Ensoleillée', emoji: '🦘', cat: 'voyage' },
    { id: 'camping', title: 'Camping au Bord du Lac', emoji: '🏕️', cat: 'nature' },
    { id: 'ruche', title: 'La Ruche des Abeilles', emoji: '🐝', cat: 'nature' },
    { id: 'parc', title: 'Le Parc d’Attractions', emoji: '🎢', cat: 'magie' },
    { id: 'aquarium', title: 'L’Aquarium Géant', emoji: '🐬', cat: 'animaux' },
    { id: 'japon', title: 'Le Jardin Japonais', emoji: '🏯', cat: 'voyage' },
    { id: 'verger', title: 'Le Verger en Été', emoji: '🍓', cat: 'nature' },
    { id: 'mars', title: 'La Base sur Mars', emoji: '🛸', cat: 'aventure' },
    { id: 'animaux_parc', title: 'Le Parc aux Animaux', emoji: '🐶', cat: 'animaux' },
    { id: 'carnaval', title: 'Le Carnaval de Venise', emoji: '🎭', cat: 'voyage' }
  ],

  cache: {},

  getArtwork(puzzleId) {
    if (this.cache[puzzleId]) return this.cache[puzzleId];
    const c = document.createElement('canvas');
    c.width = 720;
    c.height = 540;
    this.drawScene(c.getContext('2d'), puzzleId, 720, 540);
    this.cache[puzzleId] = c;
    return c;
  },

  drawScene(ctx, id, w, h) {
    const grad = (y0, y1, stops) => {
      const g = ctx.createLinearGradient(0, y0, 0, y1);
      stops.forEach(([s, col]) => g.addColorStop(s, col));
      return g;
    };
    const rect = (x, y, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, rw, rh); };
    const circle = (x, y, r, col, stroke, sw) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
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
      rg.addColorStop(0, c1); rg.addColorStop(0.65, '#ffd93d'); rg.addColorStop(1, 'rgba(245,158,11,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(x, y, r * 1.4, 0, Math.PI * 2); ctx.fill();
      circle(x, y, r, c2);
      circle(x - r * 0.1, y - r * 0.1, r * 0.88, '#fde047');
      ctx.restore();
    };
    const hills = (baseY, amp, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, h); ctx.lineTo(0, baseY);
      ctx.quadraticCurveTo(w * 0.25, baseY - amp, w * 0.5, baseY + amp * 0.2);
      ctx.quadraticCurveTo(w * 0.78, baseY - amp * 0.9, w, baseY - amp * 0.15);
      ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    };
    const pine = (x, y, s = 1, col = '#15803d') => {
      rect(x - 8 * s, y, 16 * s, 32 * s, '#78350f');
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i === 2 ? '#22c55e' : col;
        ctx.beginPath();
        ctx.moveTo(x, y - 92 * s + i * 22 * s);
        ctx.lineTo(x - (44 - i * 6) * s, y - 16 * s + i * 18 * s);
        ctx.lineTo(x + (44 - i * 6) * s, y - 16 * s + i * 18 * s);
        ctx.closePath(); ctx.fill();
      }
    };
    const stars = (count, seed = 1, maxH = 0.72) => {
      let s = seed;
      const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
      for (let i = 0; i < count; i++) {
        circle(rnd() * w, rnd() * h * maxH, 1.5 + rnd() * 3.5, i % 5 === 0 ? '#fef08a' : '#fff');
      }
    };
    const rainbow = (cx, cy, rOuter) => {
      ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'].forEach((c, i) => {
        ctx.beginPath(); ctx.arc(cx, cy, rOuter - i * 18, Math.PI, 0);
        ctx.strokeStyle = c; ctx.lineWidth = 18; ctx.stroke();
      });
    };

    switch (id) {
      case 'plage':
        rect(0, 0, w, h, grad(0, 340, [[0, '#0ea5e9'], [1, '#bae6fd']]));
        sun(610, 95, 52); cloud(110, 90, 1.1); cloud(360, 120, 0.85);
        rect(0, 270, w, 120, grad(270, 390, [[0, '#0284c7'], [1, '#38bdf8']]));
        for (let i = 0; i < 6; i++) {
          ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(70 + i * 120, 320 + (i % 2) * 18, 28, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
        }
        hills(380, 28, '#fde68a'); rect(0, 390, w, 150, grad(390, h, [[0, '#fcd34d'], [1, '#f59e0b']]));
        emoji('⛵', 210, 280, 86); emoji('🌴', 110, 370, 130); emoji('🏖️', 385, 405, 118);
        emoji('🦀', 560, 465, 68); emoji('🐚', 260, 480, 56); emoji('⭐', 475, 485, 48); emoji('🕊️', 290, 110, 44);
        break;

      case 'ferme':
        rect(0, 0, w, h, grad(0, 320, [[0, '#38bdf8'], [1, '#e0f2fe']]));
        sun(100, 90, 46); cloud(300, 85, 1.0); cloud(560, 110, 0.9);
        hills(300, 70, '#86efac'); hills(350, 55, '#4ade80'); rect(0, 410, w, 130, '#22c55e');
        rect(105, 250, 190, 135, '#dc2626');
        ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.moveTo(85, 255); ctx.lineTo(200, 175); ctx.lineTo(315, 255); ctx.closePath(); ctx.fill();
        rect(172, 310, 56, 75, '#78350f'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.strokeRect(172, 310, 56, 75);
        for (let fx = 0; fx < w; fx += 44) rect(fx, 385, 12, 42, '#fef3c7');
        rect(0, 396, w, 8, '#fde68a');
        emoji('🚜', 520, 435, 112, true); emoji('🐮', 345, 430, 88); emoji('🐷', 165, 470, 74);
        emoji('🐔', 635, 475, 62); emoji('🌻', 75, 445, 76); emoji('🐑', 425, 360, 62);
        break;

      case 'espace':
        rect(0, 0, w, h, grad(0, h, [[0, '#0f172a'], [0.6, '#1e1b4b'], [1, '#312e81']]));
        stars(95, 42); circle(160, 160, 130, 'rgba(236,72,153,0.18)'); circle(560, 360, 150, 'rgba(56,189,248,0.18)');
        ctx.save(); ctx.translate(545, 145); ctx.rotate(-0.28);
        ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(0, 0, 108, 28, 0, 0, Math.PI * 2); ctx.stroke();
        circle(0, 0, 58, '#f97316');
        ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(0, 0, 108, 28, 0, 0, Math.PI); ctx.stroke();
        ctx.restore();
        circle(155, 415, 78, '#22c55e'); circle(135, 395, 22, '#3b82f6'); circle(185, 435, 26, '#38bdf8');
        circle(605, 435, 46, '#e2e8f0');
        emoji('🚀', 345, 275, 138); emoji('👨‍🚀', 210, 210, 76); emoji('☄️', 120, 105, 76);
        emoji('🛸', 515, 335, 88); emoji('🌙', 420, 95, 68);
        break;

      case 'dinos':
        rect(0, 0, w, h, grad(0, 340, [[0, '#fb923c'], [0.55, '#fde047'], [1, '#fef9c3']]));
        sun(585, 110, 50, '#fff', '#f97316');
        ctx.fillStyle = '#57534e'; ctx.beginPath(); ctx.moveTo(410, 340); ctx.lineTo(505, 150); ctx.lineTo(565, 150); ctx.lineTo(670, 340); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(505, 150); ctx.lineTo(565, 150); ctx.lineTo(550, 200); ctx.lineTo(520, 185); ctx.closePath(); ctx.fill();
        cloud(525, 100, 1.0, 'rgba(148,163,184,0.85)');
        hills(330, 55, '#65a30d'); rect(0, 355, w, 185, grad(355, h, [[0, '#4d7c0f'], [1, '#166534']]));
        emoji('🦕', 165, 340, 148); emoji('🦖', 470, 415, 132, true); emoji('🌴', 60, 350, 118);
        emoji('🌴', 655, 365, 110); emoji('🥚', 300, 465, 68); emoji('🦅', 250, 115, 64); emoji('🌿', 620, 470, 74);
        break;

      case 'chateau':
        rect(0, 0, w, h, grad(0, 360, [[0, '#a855f7'], [0.55, '#f9a8d4'], [1, '#fef3c7']]));
        rainbow(360, 350, 285); cloud(120, 110, 1.0); cloud(590, 95, 1.0);
        hills(350, 65, '#86efac'); rect(0, 405, w, 135, grad(405, h, [[0, '#4ade80'], [1, '#16a34a']]));
        rect(215, 230, 290, 175, '#f8fafc'); rect(195, 185, 62, 220, '#e2e8f0'); rect(463, 185, 62, 220, '#e2e8f0'); rect(318, 135, 84, 270, '#f1f5f9');
        const roof = (cx, y, rw, rh, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx, y - rh); ctx.lineTo(cx - rw, y); ctx.lineTo(cx + rw, y); ctx.closePath(); ctx.fill(); };
        roof(226, 185, 42, 74, '#ec4899'); roof(494, 185, 42, 74, '#ec4899'); roof(360, 135, 56, 86, '#6366f1');
        ctx.fillStyle = '#92400e'; ctx.beginPath(); ctx.arc(360, 360, 36, Math.PI, 0); ctx.lineTo(396, 405); ctx.lineTo(324, 405); ctx.closePath(); ctx.fill();
        rect(214, 225, 24, 34, '#38bdf8'); rect(482, 225, 24, 34, '#38bdf8'); rect(346, 175, 28, 38, '#fde047');
        emoji('🚩', 376, 46, 44); emoji('🐉', 100, 265, 96); emoji('👸', 610, 440, 86); emoji('🦄', 135, 460, 92); emoji('✨', 595, 225, 64);
        break;

      case 'ocean':
        rect(0, 0, w, h, grad(0, h, [[0, '#06b6d4'], [0.45, '#0284c7'], [1, '#1e3a8a']]));
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = 'rgba(255,255,255,0.1)';
          ctx.beginPath(); ctx.moveTo(100 + i * 160, 0); ctx.lineTo(170 + i * 160, 0); ctx.lineTo(290 + i * 120, h); ctx.lineTo(140 + i * 120, h); ctx.closePath(); ctx.fill();
        }
        hills(455, 24, '#fcd34d');
        for (let i = 0; i < 16; i++) circle(60 + (i * 47) % 620, 90 + (i * 83) % 340, 5 + (i % 4) * 3, 'rgba(255,255,255,0.35)');
        emoji('🐳', 235, 165, 138); emoji('🐠', 525, 155, 86); emoji('🐢', 145, 345, 102);
        emoji('🐙', 560, 355, 114); emoji('🐡', 375, 275, 82); emoji('🪸', 95, 465, 92);
        emoji('🦀', 345, 478, 76); emoji('🐚', 630, 478, 72); emoji('🦈', 560, 95, 82);
        break;

      case 'savane':
        rect(0, 0, w, h, grad(0, 330, [[0, '#f97316'], [0.5, '#fbbf24'], [1, '#fef08a']]));
        sun(360, 225, 78, '#fff', '#f97316'); hills(320, 38, '#b45309'); rect(0, 340, w, 200, grad(340, h, [[0, '#eab308'], [1, '#a16207']]));
        rect(540, 250, 22, 130, '#451a03'); ctx.fillStyle = '#365314'; ctx.beginPath(); ctx.ellipse(550, 248, 120, 32, 0, 0, Math.PI * 2); ctx.fill();
        emoji('🦒', 150, 290, 146); emoji('🦁', 345, 415, 116); emoji('🐘', 575, 420, 124); emoji('🦓', 120, 455, 98); emoji('🦩', 450, 335, 76);
        break;

      case 'pirate':
        rect(0, 0, w, h, grad(0, 310, [[0, '#0ea5e9'], [1, '#bae6fd']]));
        sun(115, 95, 48); cloud(490, 85, 1.0); rect(0, 270, w, 270, grad(270, h, [[0, '#0284c7'], [1, '#0369a1']]));
        ctx.fillStyle = '#fcd34d'; ctx.beginPath(); ctx.ellipse(480, 430, 210, 85, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 6; ctx.setLineDash([12, 10]);
        ctx.beginPath(); ctx.moveTo(350, 445); ctx.quadraticCurveTo(470, 395, 575, 430); ctx.stroke(); ctx.setLineDash([]);
        emoji('🏴‍☠️', 180, 270, 120); emoji('⛵', 195, 345, 112); emoji('🌴', 385, 345, 126);
        emoji('💰', 565, 425, 86); emoji('🦜', 425, 230, 74); emoji('🦀', 345, 470, 56); emoji('🗺️', 135, 465, 76);
        break;

      case 'cirque':
        rect(0, 0, w, h, grad(0, 360, [[0, '#4f46e5'], [0.6, '#9333ea'], [1, '#f472b6']]));
        stars(40, 7); rect(0, 395, w, 145, '#22c55e');
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(155, 395); ctx.lineTo(205, 230); ctx.lineTo(515, 230); ctx.lineTo(565, 395); ctx.closePath(); ctx.fill();
        for (let sx = 190; sx < 530; sx += 68) rect(sx, 235, 34, 160, '#ef4444');
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(360, 105); ctx.lineTo(135, 240); ctx.lineTo(585, 240); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.moveTo(360, 105); ctx.lineTo(240, 240); ctx.lineTo(310, 240); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(360, 105); ctx.lineTo(410, 240); ctx.lineTo(480, 240); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(360, 395, 52, Math.PI, 0); ctx.fill();
        emoji('🚩', 376, 86, 44); emoji('🤡', 110, 445, 96); emoji('🐘', 610, 445, 106, true);
        emoji('🎈', 95, 185, 84); emoji('🎈', 625, 195, 84); emoji('🍿', 360, 470, 74);
        break;

      case 'village':
        rect(0, 0, w, h, grad(0, 300, [[0, '#38bdf8'], [1, '#bae6fd']]));
        sun(610, 88, 48); cloud(145, 95, 1.0); cloud(400, 75, 0.85);
        hills(280, 62, '#86efac'); hills(345, 52, '#4ade80'); rect(0, 415, w, 125, '#22c55e');
        ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.moveTo(290, h); ctx.quadraticCurveTo(360, 390, 385, 315); ctx.lineTo(420, 315); ctx.quadraticCurveTo(430, 410, 480, h); ctx.closePath(); ctx.fill();
        emoji('🏠', 150, 325, 118); emoji('🔭', 560, 320, 102); emoji('🌻', 85, 455, 82);
        emoji('🦊', 365, 415, 112); emoji('🎪', 615, 455, 96); emoji('🦋', 250, 210, 64); emoji('🌈', 320, 175, 108);
        break;

      case 'montagne':
        rect(0, 0, w, h, grad(0, 340, [[0, '#1d4ed8'], [0.55, '#60a5fa'], [1, '#dbeafe']]));
        sun(110, 90, 42); cloud(480, 95, 0.9);
        const peak = (cx, topY, halfW, col) => {
          ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx - halfW, 430); ctx.lineTo(cx + halfW, 430); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx - halfW * 0.35, topY + (430 - topY) * 0.35); ctx.lineTo(cx - halfW * 0.1, topY + (430 - topY) * 0.25); ctx.lineTo(cx + halfW * 0.12, topY + (430 - topY) * 0.36); ctx.lineTo(cx + halfW * 0.35, topY + (430 - topY) * 0.35); ctx.closePath(); ctx.fill();
        };
        peak(220, 130, 180, '#64748b'); peak(495, 100, 210, '#475569');
        hills(390, 40, '#f1f5f9'); rect(0, 415, w, 125, '#ffffff');
        pine(80, 385, 0.95); pine(640, 390, 1.0);
        emoji('⛷️', 330, 430, 98); emoji('⛄', 165, 455, 92); emoji('🛖', 515, 420, 96); emoji('❄️', 310, 115, 48); emoji('❄️', 625, 145, 44);
        break;

      case 'train':
        rect(0, 0, w, h, grad(0, 300, [[0, '#38bdf8'], [1, '#e0f2fe']]));
        sun(595, 95, 44); cloud(180, 85, 1.0); hills(295, 65, '#86efac'); hills(350, 45, '#4ade80'); rect(0, 405, w, 135, '#16a34a');
        rect(0, 395, w, 14, '#78350f'); for (let tx = 0; tx < w; tx += 36) rect(tx, 392, 12, 22, '#451a03');
        cloud(145, 220, 0.7, 'rgba(255,255,255,0.85)'); cloud(210, 195, 0.85, 'rgba(255,255,255,0.85)');
        emoji('🚂', 145, 345, 118, true); emoji('🚃', 285, 355, 108, true); emoji('🚃', 415, 355, 108, true); emoji('🚃', 545, 355, 108, true);
        pine(655, 345, 0.85); emoji('🌸', 120, 470, 62); emoji('🌼', 360, 475, 62); emoji('🌷', 600, 470, 62);
        break;

      case 'jardin':
        rect(0, 0, w, h, grad(0, 290, [[0, '#7dd3fc'], [1, '#fef9c3']]));
        sun(95, 90, 44); rainbow(410, 300, 250); hills(300, 50, '#86efac'); rect(0, 340, w, 200, grad(340, h, [[0, '#4ade80'], [1, '#15803d']]));
        emoji('🌻', 130, 395, 112); emoji('🌷', 270, 440, 86); emoji('🌺', 445, 425, 96); emoji('🌹', 595, 415, 96);
        emoji('🦋', 240, 195, 86); emoji('🐝', 495, 210, 74); emoji('🐞', 365, 485, 64); emoji('🍄', 95, 485, 68); emoji('🐌', 555, 490, 64);
        break;

      case 'banquise':
        rect(0, 0, w, h, grad(0, 320, [[0, '#0f172a'], [0.45, '#1d4ed8'], [1, '#67e8f9']]));
        ctx.strokeStyle = 'rgba(74,222,128,0.55)'; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(0, 130); ctx.bezierCurveTo(220, 40, 480, 200, w, 90); ctx.stroke();
        ctx.strokeStyle = 'rgba(167,139,250,0.45)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(0, 160); ctx.bezierCurveTo(260, 80, 500, 220, w, 120); ctx.stroke();
        stars(35, 19); rect(0, 310, w, 230, '#0284c7');
        ctx.fillStyle = '#f0f9ff'; ctx.beginPath(); ctx.ellipse(220, 420, 190, 68, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(545, 395, 150, 58, 0, 0, Math.PI * 2); ctx.fill();
        emoji('🐧', 165, 375, 102); emoji('🐧', 265, 390, 76); emoji('🐻‍❄️', 540, 345, 118); emoji('🧊', 410, 470, 78); emoji('🐳', 110, 485, 86); emoji('🦭', 595, 470, 84);
        break;

      case 'paris':
        rect(0, 0, w, h, grad(0, 360, [[0, '#3b82f6'], [0.6, '#f472b6'], [1, '#fde68a']]));
        sun(595, 145, 48, '#fff', '#f97316'); cloud(160, 105, 1.0);
        rect(0, 415, w, 125, grad(415, h, [[0, '#2563eb'], [1, '#1e3a8a']])); rect(0, 395, w, 26, '#e2e8f0');
        [[30, 320, 90, 75], [130, 300, 70, 95], [510, 310, 80, 85], [600, 290, 95, 105]].forEach(([bx, by, bw, bh]) => {
          rect(bx, by, bw, bh, '#475569'); rect(bx + 14, by + 16, 16, 20, '#fef08a'); rect(bx + 44, by + 16, 16, 20, '#fef08a');
        });
        ctx.fillStyle = '#92400e'; ctx.beginPath(); ctx.moveTo(360, 68); ctx.lineTo(270, 395); ctx.lineTo(315, 395); ctx.lineTo(360, 260); ctx.lineTo(405, 395); ctx.lineTo(450, 395); ctx.closePath(); ctx.fill();
        rect(306, 250, 108, 18, '#78350f'); rect(326, 175, 68, 14, '#78350f');
        emoji('🥐', 145, 455, 76); emoji('⛵', 495, 470, 88); emoji('🎈', 210, 195, 78); emoji('🕊️', 490, 115, 48);
        break;

      case 'piquenique':
        rect(0, 0, w, h, grad(0, 240, [[0, '#38bdf8'], [1, '#bae6fd']]));
        sun(615, 80, 44); cloud(140, 80, 0.9); hills(240, 48, '#86efac'); rect(0, 260, w, 280, '#22c55e');
        for (let r = 0; r < 5; r++) for (let col = 0; col < 10; col++) rect(130 + col * 46, 300 + r * 40, 46, 40, (r + col) % 2 === 0 ? '#ef4444' : '#fff');
        emoji('🧺', 225, 360, 96); emoji('🍎', 355, 375, 74); emoji('🍉', 485, 365, 92); emoji('🥐', 270, 445, 76);
        emoji('🍓', 415, 450, 74); emoji('🧃', 525, 445, 74); emoji('🌳', 65, 250, 128); emoji('🌳', 655, 245, 128); emoji('🦋', 350, 165, 68);
        break;

      case 'robots':
        rect(0, 0, w, h, grad(0, h, [[0, '#1e293b'], [0.6, '#334155'], [1, '#0f172a']]));
        ctx.strokeStyle = 'rgba(56,189,248,0.18)'; ctx.lineWidth = 2;
        for (let gx = 0; gx < w; gx += 45) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
        for (let gy = 0; gy < h; gy += 45) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
        rect(0, 420, w, 120, '#475569');
        emoji('🤖', 210, 325, 152); emoji('🤖', 515, 345, 128, true); emoji('⚙️', 110, 115, 92); emoji('⚙️', 610, 125, 92);
        emoji('🚀', 365, 145, 108); emoji('🔧', 365, 455, 78); emoji('⚡', 565, 200, 68); emoji('💡', 155, 205, 68);
        break;

      case 'montgolfieres':
        rect(0, 0, w, h, grad(0, 400, [[0, '#0284c7'], [0.55, '#7dd3fc'], [1, '#fef08a']]));
        sun(615, 95, 46); cloud(115, 110, 0.95); cloud(385, 155, 0.85); hills(400, 55, '#86efac'); hills(455, 40, '#22c55e');
        const balloon = (cx, cy, r, c1, c2) => {
          ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(cx - 12, cy + r * 0.9); ctx.lineTo(cx - 9, cy + r + 28); ctx.moveTo(cx + 12, cy + r * 0.9); ctx.lineTo(cx + 9, cy + r + 28); ctx.stroke();
          rect(cx - 14, cy + r + 26, 28, 22, '#92400e'); circle(cx, cy, r, c1);
          ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.52, r, 0, 0, Math.PI * 2); ctx.fill();
        };
        balloon(175, 215, 68, '#ef4444', '#facc15'); balloon(380, 145, 78, '#8b5cf6', '#ec4899');
        balloon(565, 265, 58, '#22c55e', '#38bdf8'); balloon(285, 330, 44, '#f97316', '#fff');
        emoji('🏡', 150, 470, 74); emoji('🌳', 520, 475, 86);
        break;

      case 'foret_nuit':
        rect(0, 0, w, h, grad(0, h, [[0, '#020617'], [0.6, '#1e3a8a'], [1, '#14532d']]));
        stars(65, 99); circle(565, 110, 52, '#fef08a'); circle(545, 98, 46, '#0b1d4a');
        hills(335, 50, '#14532d'); pine(110, 360, 1.25, '#064e3b'); pine(265, 345, 1.0, '#065f46'); pine(615, 365, 1.2, '#064e3b');
        rect(0, 415, w, 125, '#166534');
        emoji('🦉', 265, 265, 94); emoji('🦊', 420, 430, 96); emoji('🦔', 165, 470, 74); emoji('⛺', 530, 415, 108); emoji('🔥', 310, 472, 76); emoji('✨', 415, 215, 58);
        break;

      case 'arcenciel':
        rect(0, 0, w, h, grad(0, h, [[0, '#f472b6'], [0.5, '#c084fc'], [1, '#60a5fa']]));
        rainbow(360, 440, 330); cloud(120, 420, 1.5); cloud(565, 420, 1.5); cloud(330, 470, 1.6); stars(30, 55);
        emoji('🦄', 235, 335, 146); emoji('🏰', 520, 265, 122); emoji('⭐', 135, 145, 76); emoji('🌈', 575, 115, 78); emoji('🦋', 415, 200, 74); emoji('💖', 355, 425, 78);
        break;

      // -------------------- 20 BRAND-NEW SCENES --------------------
      case 'bambou':
        rect(0, 0, w, h, grad(0, h, [[0, '#dcfce7'], [0.5, '#86efac'], [1, '#15803d']]));
        for (let bx = 40; bx < w; bx += 75) {
          rect(bx, 0, 20, h, bx % 150 === 40 ? '#16a34a' : '#15803d');
          for (let by = 50; by < h; by += 80) rect(bx - 2, by, 24, 5, '#4ade80');
        }
        hills(410, 35, '#22c55e');
        emoji('🐼', 260, 365, 152); emoji('🐼', 485, 405, 112); emoji('🎋', 110, 315, 118); emoji('🎋', 610, 305, 118);
        emoji('🦋', 370, 140, 72); emoji('🌸', 180, 165, 68); emoji('🏮', 560, 145, 74);
        break;

      case 'egypte':
        rect(0, 0, w, h, grad(0, 350, [[0, '#0284c7'], [0.55, '#fbbf24'], [1, '#fde68a']]));
        sun(585, 105, 58, '#fff', '#f97316');
        const pyr = (cx, baseY, hw, ph, c1, c2) => {
          ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(cx, baseY - ph); ctx.lineTo(cx - hw, baseY); ctx.lineTo(cx, baseY); ctx.closePath(); ctx.fill();
          ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(cx, baseY - ph); ctx.lineTo(cx + hw, baseY); ctx.lineTo(cx, baseY); ctx.closePath(); ctx.fill();
        };
        pyr(230, 380, 175, 220, '#d97706', '#b45309');
        pyr(465, 385, 145, 175, '#f59e0b', '#d97706');
        hills(375, 30, '#f59e0b'); rect(0, 395, w, 145, '#d97706');
        emoji('🐪', 170, 435, 108); emoji('🐫', 355, 445, 104, true); emoji('🌴', 615, 385, 128); emoji('🦅', 340, 125, 60); emoji('🏺', 540, 470, 68);
        break;

      case 'pompiers':
        rect(0, 0, w, h, grad(0, 350, [[0, '#38bdf8'], [1, '#fed7aa']]));
        cloud(140, 85, 0.95); cloud(520, 95, 1.0);
        // City buildings
        rect(60, 160, 150, 260, '#64748b'); rect(490, 140, 170, 280, '#475569');
        for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) rect(90 + c * 52, 190 + r * 62, 32, 36, '#fde047');
        for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) rect(520 + c * 62, 175 + r * 66, 36, 38, r === 0 && c === 0 ? '#f97316' : '#e0f2fe');
        rect(0, 415, w, 125, '#334155');
        for (let lx = 20; lx < w; lx += 85) rect(lx, 472, 46, 8, '#facc15');
        emoji('🚒', 330, 395, 154, true); emoji('👨‍🚒', 155, 405, 92); emoji('💦', 475, 295, 86); emoji('🚨', 360, 295, 58); emoji('🐕', 595, 445, 76);
        break;

      case 'jungle':
        rect(0, 0, w, h, grad(0, h, [[0, '#14532d'], [0.5, '#16a34a'], [1, '#4d7c0f']]));
        // Sun beams
        ctx.fillStyle = 'rgba(254,240,138,0.18)'; ctx.beginPath(); ctx.moveTo(280, 0); ctx.lineTo(440, 0); ctx.lineTo(620, h); ctx.lineTo(120, h); ctx.closePath(); ctx.fill();
        // Vines
        ctx.strokeStyle = '#15803d'; ctx.lineWidth = 8;
        [100, 240, 500, 620].forEach(vx => { ctx.beginPath(); ctx.moveTo(vx, 0); ctx.quadraticCurveTo(vx + 30, 120, vx - 15, 240); ctx.stroke(); });
        emoji('🐒', 165, 245, 112); emoji('🦜', 555, 175, 96); emoji('🐯', 360, 415, 126);
        emoji('🎸', 210, 415, 96); emoji('🥁', 520, 435, 96); emoji('🎵', 320, 170, 74); emoji('🎶', 445, 235, 72); emoji('🌴', 60, 345, 130); emoji('🌺', 640, 385, 78);
        break;

      case 'patisserie':
        rect(0, 0, w, h, grad(0, 360, [[0, '#fbcfe8'], [1, '#fef3c7']]));
        // Striped awning
        for (let sx = 0; sx < w; sx += 60) {
          rect(sx, 0, 60, 88, (sx / 60) % 2 === 0 ? '#ec4899' : '#fff');
          circle(sx + 30, 88, 30, (sx / 60) % 2 === 0 ? '#ec4899' : '#fff');
        }
        rect(0, 360, w, 180, '#f5d0fe'); rect(0, 350, w, 24, '#c026d3');
        emoji('🎂', 360, 275, 148); emoji('🧁', 150, 300, 108); emoji('🍩', 575, 295, 104);
        emoji('🥐', 145, 445, 92); emoji('🍓', 300, 455, 78); emoji('🍦', 445, 445, 96); emoji('🍪', 590, 450, 86); emoji('✨', 225, 165, 58); emoji('💖', 505, 155, 62);
        break;

      case 'port':
        rect(0, 0, w, h, grad(0, 300, [[0, '#0284c7'], [1, '#bae6fd']]));
        sun(105, 95, 46); cloud(450, 90, 1.0);
        // Lighthouse
        rect(565, 110, 56, 220, '#fff'); rect(565, 155, 56, 38, '#ef4444'); rect(565, 235, 56, 38, '#ef4444');
        rect(553, 95, 80, 22, '#1e293b'); circle(593, 82, 18, '#fde047');
        rect(0, 295, w, 245, grad(295, h, [[0, '#0369a1'], [1, '#1e3a8a']]));
        rect(0, 385, 340, 34, '#92400e'); [30, 130, 230, 310].forEach(px => rect(px, 385, 16, 155, '#78350f'));
        emoji('⛵', 210, 265, 118); emoji('🛥️', 430, 365, 118); emoji('🐟', 140, 475, 74); emoji('🦑', 520, 470, 82); emoji('🕊️', 310, 115, 52); emoji('🦀', 265, 368, 52);
        break;

      case 'halloween':
        rect(0, 0, w, h, grad(0, 360, [[0, '#0f172a'], [0.6, '#4c1d95'], [1, '#ea580c']]));
        stars(45, 77); circle(575, 120, 62, '#fef08a');
        hills(360, 45, '#1e1b4b'); rect(0, 395, w, 145, '#0f172a');
        emoji('🎃', 180, 425, 122); emoji('🎃', 540, 435, 108); emoji('👻', 360, 245, 126);
        emoji('🦇', 195, 145, 82); emoji('🦇', 445, 125, 68); emoji('🐈‍⬛', 355, 445, 92); emoji('🍬', 110, 490, 56); emoji('🍭', 630, 490, 62); emoji('🕸️', 80, 85, 84);
        break;

      case 'noel':
        rect(0, 0, w, h, grad(0, 350, [[0, '#0f172a'], [0.6, '#1e3a8a'], [1, '#3b82f6']]));
        stars(55, 24); circle(115, 95, 42, '#fef08a');
        hills(360, 40, '#e2e8f0'); rect(0, 405, w, 135, '#ffffff');
        // Snowflakes
        for (let i = 0; i < 22; i++) circle(30 + (i * 67) % 660, 30 + (i * 97) % 360, 4, '#fff');
        emoji('🎄', 200, 335, 178); emoji('🎅', 435, 395, 122); emoji('🎁', 120, 465, 82); emoji('🎁', 285, 470, 74);
        emoji('⛄', 585, 425, 114); emoji('🦌', 535, 165, 92, true); emoji('🛷', 395, 155, 92, true); emoji('⭐', 200, 198, 56);
        break;

      case 'course':
        rect(0, 0, w, h, grad(0, 240, [[0, '#38bdf8'], [1, '#bae6fd']]));
        sun(610, 80, 42); hills(240, 45, '#4ade80'); rect(0, 250, w, 290, '#334155');
        // Checkered finish line
        for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) rect(560 + c * 24, 250 + r * 48, 24, 48, (r + c) % 2 === 0 ? '#fff' : '#0f172a');
        for (let lx = 20; lx < 540; lx += 80) { rect(lx, 345, 46, 8, '#fff'); rect(lx, 445, 46, 8, '#fff'); }
        emoji('🏎️', 180, 305, 118, true); emoji('🚗', 385, 400, 112, true); emoji('🚙', 210, 485, 108, true);
        emoji('🏁', 590, 190, 86); emoji('🏆', 120, 195, 76); emoji('💨', 95, 315, 62);
        break;

      case 'sirenes':
        rect(0, 0, w, h, grad(0, h, [[0, '#06b6d4'], [0.4, '#8b5cf6'], [1, '#1e1b4b']]));
        for (let i = 0; i < 18; i++) circle(50 + (i * 53) % 620, 60 + (i * 71) % 380, 6 + (i % 4) * 3, 'rgba(255,255,255,0.28)');
        hills(445, 32, '#f9a8d4');
        // Underwater palace domes
        rect(250, 255, 220, 185, '#f0abfc'); circle(360, 255, 72, '#ec4899'); circle(255, 295, 42, '#38bdf8'); circle(465, 295, 42, '#38bdf8');
        emoji('🧜‍♀️', 165, 325, 128); emoji('🐬', 560, 185, 112); emoji('🐠', 155, 145, 86);
        emoji('🐚', 360, 465, 88); emoji('🪸', 95, 470, 92); emoji('🪸', 625, 465, 92); emoji('✨', 360, 140, 68);
        break;

      case 'australie':
        rect(0, 0, w, h, grad(0, 320, [[0, '#0ea5e9'], [1, '#fef08a']]));
        sun(125, 95, 52); cloud(470, 95, 1.0);
        // Uluru red rock
        ctx.fillStyle = '#c2410c'; ctx.beginPath(); ctx.moveTo(220, 355); ctx.lineTo(275, 240); ctx.lineTo(545, 235); ctx.lineTo(615, 355); ctx.closePath(); ctx.fill();
        rect(0, 350, w, 190, grad(350, h, [[0, '#f59e0b'], [1, '#b45309']]));
        emoji('🦘', 225, 415, 126); emoji('🐨', 565, 395, 112); emoji('🪃', 395, 165, 76); emoji('🌵', 95, 385, 108); emoji('🦎', 415, 475, 76);
        break;

      case 'camping':
        rect(0, 0, w, h, grad(0, 290, [[0, '#f97316'], [0.55, '#fde047'], [1, '#fef9c3']]));
        sun(360, 200, 56, '#fff', '#f97316');
        hills(280, 55, '#15803d'); rect(0, 295, w, 100, '#0284c7'); // lake
        hills(395, 25, '#22c55e'); rect(0, 400, w, 140, '#16a34a');
        pine(85, 335, 1.05); pine(635, 345, 1.1);
        emoji('⛺', 215, 405, 134); emoji('🔥', 385, 455, 86); emoji('🛶', 495, 340, 106); emoji('🎸', 560, 455, 78); emoji('🦅', 195, 125, 58);
        break;

      case 'ruche':
        rect(0, 0, w, h, grad(0, 310, [[0, '#7dd3fc'], [1, '#fef08a']]));
        sun(610, 88, 46);
        // Honeycomb background accents
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) circle(80 + c * 46, 95 + r * 42, 18, 'rgba(245,158,11,0.35)', '#d97706', 3);
        rect(0, 345, w, 195, grad(345, h, [[0, '#4ade80'], [1, '#16a34a']]));
        emoji('🍯', 360, 255, 142); emoji('🐝', 195, 195, 88); emoji('🐝', 525, 185, 84, true); emoji('🐝', 455, 315, 68);
        emoji('🌻', 120, 425, 108); emoji('🌺', 285, 455, 86); emoji('🌷', 455, 455, 88); emoji('🌼', 605, 425, 102);
        break;

      case 'parc':
        rect(0, 0, w, h, grad(0, 360, [[0, '#3b82f6'], [0.6, '#ec4899'], [1, '#fde047']]));
        sun(105, 95, 44);
        // Ferris wheel
        circle(505, 225, 130, null, '#fff', 10);
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(505, 225); ctx.lineTo(505 + Math.cos(a) * 130, 225 + Math.sin(a) * 130); ctx.stroke();
          circle(505 + Math.cos(a) * 130, 225 + Math.sin(a) * 130, 16, ['#ef4444', '#facc15', '#22c55e', '#38bdf8'][i % 4], '#fff', 2);
        }
        rect(0, 395, w, 145, '#22c55e');
        emoji('🎢', 185, 295, 146); emoji('🎠', 330, 425, 118); emoji('🍭', 110, 455, 76); emoji('🎈', 625, 125, 82); emoji('🍿', 595, 455, 78);
        break;

      case 'aquarium':
        rect(0, 0, w, h, grad(0, h, [[0, '#0ea5e9'], [0.6, '#0369a1'], [1, '#1e3a8a']]));
        // Viewing arch frame
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 28; ctx.strokeRect(14, 14, w - 28, h - 28);
        for (let i = 0; i < 14; i++) circle(80 + (i * 49) % 560, 80 + (i * 73) % 360, 6 + (i % 3) * 3, 'rgba(255,255,255,0.35)');
        rect(28, 455, w - 56, 56, '#fde68a');
        emoji('🐬', 250, 195, 136); emoji('🐠', 525, 165, 92); emoji('🐟', 435, 285, 84);
        emoji('🪼', 145, 285, 98); emoji('🦈', 565, 345, 108, true); emoji('🐢', 310, 395, 92); emoji('🪸', 135, 455, 84); emoji('🪸', 580, 455, 84);
        break;

      case 'japon':
        rect(0, 0, w, h, grad(0, 330, [[0, '#f472b6'], [0.5, '#fbcfe8'], [1, '#e0f2fe']]));
        circle(360, 175, 68, '#ef4444'); // sun
        // Mount Fuji
        ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.moveTo(360, 155); ctx.lineTo(155, 365); ctx.lineTo(565, 365); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(360, 155); ctx.lineTo(290, 226); ctx.lineTo(340, 214); ctx.lineTo(380, 226); ctx.lineTo(430, 226); ctx.closePath(); ctx.fill();
        rect(0, 360, w, 180, grad(360, h, [[0, '#38bdf8'], [1, '#0284c7']]));
        rect(0, 355, w, 24, '#22c55e');
        emoji('🏯', 165, 345, 132); emoji('🌸', 585, 250, 102); emoji('🌸', 95, 155, 86); emoji('🌉', 465, 385, 118); emoji('🐟', 275, 465, 76); emoji('🏮', 610, 435, 84);
        break;

      case 'verger':
        rect(0, 0, w, h, grad(0, 290, [[0, '#38bdf8'], [1, '#e0f2fe']]));
        sun(595, 85, 46); cloud(150, 88, 1.0); hills(290, 52, '#86efac'); rect(0, 330, w, 210, '#22c55e');
        // Fruit trees
        [[135, 290], [360, 275], [585, 295]].forEach(([tx, ty]) => {
          rect(tx - 16, ty, 32, 95, '#78350f');
          circle(tx, ty - 20, 74, '#15803d'); circle(tx - 32, ty - 5, 48, '#16a34a'); circle(tx + 32, ty - 5, 48, '#16a34a');
        });
        emoji('🍎', 120, 255, 46); emoji('🍎', 160, 295, 46); emoji('🍐', 340, 245, 46); emoji('🍐', 385, 285, 46);
        emoji('🍒', 575, 265, 48); emoji('🍓', 195, 455, 78); emoji('🧺', 360, 445, 96); emoji('🍉', 525, 455, 86); emoji('🐝', 265, 165, 58);
        break;

      case 'mars':
        rect(0, 0, w, h, grad(0, 340, [[0, '#451a03'], [0.55, '#9a3412'], [1, '#fb923c']]));
        stars(40, 61, 0.45); circle(155, 110, 34, '#38bdf8'); // Earth in sky
        hills(320, 42, '#c2410c'); rect(0, 340, w, 200, grad(340, h, [[0, '#ea580c'], [1, '#7c2d12']]));
        // Dome habitat
        ctx.fillStyle = 'rgba(224,242,254,0.85)'; ctx.beginPath(); ctx.arc(360, 385, 118, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 8; ctx.stroke();
        emoji('🚀', 135, 325, 128); emoji('🛸', 555, 145, 96); emoji('👨‍🚀', 320, 335, 82); emoji('🤖', 535, 425, 96); emoji('🪨', 200, 475, 76); emoji('📡', 445, 335, 72);
        break;

      case 'animaux_parc':
        rect(0, 0, w, h, grad(0, 290, [[0, '#38bdf8'], [1, '#e0f2fe']]));
        sun(100, 88, 46); cloud(420, 85, 1.0); hills(290, 50, '#86efac'); rect(0, 320, w, 220, '#4ade80');
        ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.ellipse(540, 430, 125, 58, 0, 0, Math.PI * 2); ctx.fill();
        emoji('🐶', 145, 395, 108); emoji('🐱', 280, 415, 96); emoji('🐰', 390, 365, 88);
        emoji('🦆', 515, 415, 76); emoji('🐢', 605, 455, 72); emoji('🌳', 85, 255, 124); emoji('🌳', 635, 255, 124); emoji('🎾', 215, 475, 54); emoji('🦋', 325, 175, 68);
        break;

      case 'carnaval':
      default:
        rect(0, 0, w, h, grad(0, 380, [[0, '#1e1b4b'], [0.5, '#6d28d9'], [1, '#f472b6']]));
        stars(45, 88, 0.5);
        // Confetti burst
        ['#fde047', '#ef4444', '#22c55e', '#38bdf8', '#f97316', '#ec4899'].forEach((col, i) => {
          for (let k = 0; k < 5; k++) circle(50 + ((i * 113 + k * 79) % 620), 40 + ((i * 59 + k * 97) % 280), 6, col);
        });
        rect(0, 410, w, 130, grad(410, h, [[0, '#0284c7'], [1, '#1e3a8a']]));
        emoji('🎭', 360, 220, 148); emoji('🎉', 135, 165, 96); emoji('🎊', 585, 165, 96);
        emoji('🛶', 225, 445, 118); emoji('🛶', 515, 445, 112, true); emoji('🎺', 145, 345, 82); emoji('✨', 585, 335, 76);
        break;
    }
  }
};
