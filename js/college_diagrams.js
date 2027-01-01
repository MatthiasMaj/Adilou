window.Adilou = window.Adilou || {};

window.Adilou.CollegeDiagrams = {
  // Returns a KidzWeb-styled animated inline SVG for any Collège chapter.
  // Pure CSS/SVG keyframes: 100% offline, 60fps on iPhone/tablet, zero dependencies.
  wrap(title, accent, innerSvg, caption) {
    return `
      <figure class="col-diagram-wrap" style="--diag-accent:${accent};">
        <div class="col-diagram-head">
          <span class="col-diagram-badge">Schéma animé</span>
          <span class="col-diagram-title">${title}</span>
        </div>
        <div class="col-diagram-stage">
          <svg viewBox="0 0 560 170" class="col-diagram-svg" role="img" aria-label="${title}">
            ${innerSvg}
          </svg>
        </div>
        ${caption ? `<figcaption class="col-diagram-caption">${caption}</figcaption>` : ''}
      </figure>
    `;
  },

  // --- Shared animated visual primitives ---
  renderFlowNodes(accent, nodes, caption, title) {
    const count = nodes.length;
    const gap = 22;
    const boxW = Math.min(130, Math.floor((510 - gap * (count - 1)) / count));
    const totalW = count * boxW + (count - 1) * gap;
    const startX = Math.round((560 - totalW) / 2);
    const items = nodes.map((n, i) => {
      const x = startX + i * (boxW + gap);
      const fill = n.fill || (i === count - 1 ? '#34d399' : i === 0 ? '#facc15' : '#ffffff');
      const delay = (i * 0.45).toFixed(2);
      const arrow = i < count - 1 ? `
        <path d="M ${x + boxW + 2} 85 L ${x + boxW + gap - 4} 85" stroke="#182230" stroke-width="3" stroke-dasharray="6 4" class="diag-dash"/>
        <polygon points="${x + boxW + gap - 6},79 ${x + boxW + gap + 1},85 ${x + boxW + gap - 6},91" fill="#182230"/>
      ` : '';
      return `
        <g class="diag-step-pulse" style="animation-delay:${delay}s">
          <rect x="${x}" y="48" width="${boxW}" height="74" rx="14" fill="${fill}" stroke="#182230" stroke-width="2.5"/>
          <text x="${x + boxW / 2}" y="79" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">${n.label}</text>
          ${n.sub ? `<text x="${x + boxW / 2}" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${n.sub}</text>` : ''}
        </g>
        ${arrow}
      `;
    }).join('');
    return this.wrap(title, accent, items, caption);
  },

  renderTimeline(accent, events, title, caption) {
    const startX = 62;
    const endX = 498;
    const step = events.length > 1 ? (endX - startX) / (events.length - 1) : 0;
    const dots = events.map((ev, i) => {
      const cx = Math.round(startX + i * step);
      const up = i % 2 === 0;
      const delay = (i * 0.5).toFixed(2);
      return `
        <g class="diag-step-pulse" style="animation-delay:${delay}s">
          <line x1="${cx}" y1="88" x2="${cx}" y2="${up ? 58 : 118}" stroke="#182230" stroke-width="2"/>
          <circle cx="${cx}" cy="88" r="9" fill="${i === events.length - 1 ? '#34d399' : '#facc15'}" stroke="#182230" stroke-width="2.5"/>
          <rect x="${cx - 56}" y="${up ? 20 : 118}" width="112" height="36" rx="10" fill="#ffffff" stroke="#182230" stroke-width="2"/>
          <text x="${cx}" y="${up ? 36 : 134}" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}">${ev.date}</text>
          <text x="${cx}" y="${up ? 50 : 148}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#182230">${ev.label}</text>
        </g>
      `;
    }).join('');
    const svg = `
      <line x1="36" y1="88" x2="520" y2="88" stroke="#182230" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="88" x2="520" y2="88" stroke="${accent}" stroke-width="2" stroke-dasharray="10 8" class="diag-dash"/>
      <polygon points="516,80 532,88 516,96" fill="#182230"/>
      ${dots}
    `;
    return this.wrap(title, accent, svg, caption);
  },

  renderCircuit(accent, mode, title, caption) {
    if (mode === 'parallel') {
      const svg = `
        <rect x="85" y="34" width="390" height="102" rx="12" fill="none" stroke="#182230" stroke-width="4"/>
        <line x1="280" y1="34" x2="280" y2="136" stroke="#182230" stroke-width="4"/>
        <rect x="85" y="34" width="390" height="102" rx="12" fill="none" stroke="#facc15" stroke-width="2.5" stroke-dasharray="9 9" class="diag-dash-fast"/>
        <line x1="280" y1="34" x2="280" y2="136" stroke="#facc15" stroke-width="2.5" stroke-dasharray="9 9" class="diag-dash-fast"/>
        <rect x="52" y="64" width="66" height="42" rx="9" fill="#34d399" stroke="#182230" stroke-width="2.5"/>
        <text x="85" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">PILE +</text>
        <g class="diag-glow">
          <circle cx="280" cy="85" r="18" fill="#fef08a" stroke="#182230" stroke-width="2.5"/>
          <text x="280" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">L₁</text>
        </g>
        <g class="diag-glow" style="animation-delay:0.4s">
          <circle cx="475" cy="85" r="18" fill="#fef08a" stroke="#182230" stroke-width="2.5"/>
          <text x="475" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">L₂</text>
        </g>
        <text x="180" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#182230">Boucle 1</text>
        <text x="380" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#182230">Boucle 2 indépendante</text>
      `;
      return this.wrap(title, accent, svg, caption);
    }
    const svg = `
      <rect x="100" y="34" width="360" height="102" rx="14" fill="none" stroke="#182230" stroke-width="4"/>
      <rect x="100" y="34" width="360" height="102" rx="14" fill="none" stroke="#facc15" stroke-width="2.5" stroke-dasharray="10 10" class="diag-dash-fast"/>
      <rect x="66" y="64" width="68" height="42" rx="9" fill="#34d399" stroke="#182230" stroke-width="2.5"/>
      <text x="100" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">PILE</text>
      <g class="diag-glow">
        <circle cx="280" cy="34" r="19" fill="#fef08a" stroke="#182230" stroke-width="2.5"/>
        <text x="280" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">L</text>
      </g>
      <rect x="242" y="122" width="76" height="26" rx="8" fill="#ffffff" stroke="#182230" stroke-width="2"/>
      <text x="280" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#182230">${mode === 'ohm' ? 'R (Ω)' : 'Interr. fermé'}</text>
      <text x="488" y="90" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}">${mode === 'ohm' ? 'I →' : 'Courant'}</text>
    `;
    return this.wrap(title, accent, svg, caption);
  },

  renderBars(accent, bars, title, caption) {
    const startX = 70;
    const width = 420;
    const maxVal = Math.max(...bars.map(b => b.value), 1);
    const barW = Math.min(72, Math.floor(width / bars.length) - 18);
    const gap = Math.floor((width - barW * bars.length) / Math.max(bars.length - 1, 1));
    const items = bars.map((b, i) => {
      const h = Math.round((b.value / maxVal) * 95);
      const x = startX + i * (barW + gap);
      const y = 132 - h;
      return `
        <g>
          <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="8" fill="${b.color || accent}" stroke="#182230" stroke-width="2.5" class="diag-bar-grow" style="transform-origin:${x + barW/2}px 132px;animation-delay:${(i*0.2).toFixed(2)}s"/>
          <text x="${x + barW/2}" y="${y - 7}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#182230">${b.top || b.value}</text>
          <text x="${x + barW/2}" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#465466">${b.label}</text>
        </g>
      `;
    }).join('');
    return this.wrap(title, accent, `<line x1="48" y1="132" x2="512" y2="132" stroke="#182230" stroke-width="2.5"/>${items}`, caption);
  },

  render(chapter, subject) {
    const id = chapter.id;
    const accent = (subject && subject.color) || '#2563eb';

    // --- MATHÉMATIQUES (12) ---
    if (id === 'm6_fractions') {
      const segs = Array.from({ length: 7 }, (_, i) => {
        const fill = i < 2 ? '#2563eb' : i < 5 ? '#34d399' : '#f4eee1';
        return `<rect x="${92 + i * 54}" y="58" width="50" height="44" rx="7" fill="${fill}" stroke="#182230" stroke-width="2.5" class="diag-step-pulse" style="animation-delay:${(i*0.12).toFixed(2)}s"/>`;
      }).join('');
      return this.wrap('Addition de fractions (2/7 + 3/7 = 5/7)', accent, `
        ${segs}
        <text x="144" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">2/7</text>
        <text x="279" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">+ 3/7</text>
        <text x="280" y="135" text-anchor="middle" font-size="15" font-weight="800" fill="#182230">= 5 parts coloriées sur 7 (= 5/7)</text>
      `, 'Même dénominateur : on additionne uniquement les parts du numérateur.');
    }
    if (id === 'm6_perimetres') {
      return this.wrap('Périmètre (contour) vs Aire (surface)', accent, `
        <rect x="130" y="34" width="190" height="96" rx="6" fill="#dbeafe" stroke="#182230" stroke-width="2.5" class="diag-glow"/>
        <rect x="130" y="34" width="190" height="96" rx="6" fill="none" stroke="#2563eb" stroke-width="5" stroke-dasharray="14 8" class="diag-dash-fast"/>
        <text x="225" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">L = 8 cm</text>
        <text x="102" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">l = 5</text>
        <text x="225" y="87" text-anchor="middle" font-size="15" font-weight="800" fill="#1d4ed8">Aire = 40 cm²</text>
        <rect x="355" y="44" width="150" height="76" rx="12" fill="#facc15" stroke="#182230" stroke-width="2.5"/>
        <text x="430" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">Périmètre (tour)</text>
        <text x="430" y="99" text-anchor="middle" font-size="15" font-weight="800" fill="#182230">2×(8+5) = 26 cm</text>
      `, 'Le trait pointillé parcourt le périmètre ; l’intérieur coloré représente l’aire.');
    }
    if (id === 'm6_symetrie') {
      return this.wrap('Symétrie axiale et angles', accent, `
        <line x1="280" y1="18" x2="280" y2="152" stroke="#fb7185" stroke-width="3.5" stroke-dasharray="8 5" class="diag-dash"/>
        <polygon points="150,126 235,44 235,126" fill="#facc15" stroke="#182230" stroke-width="2.5" class="diag-step-pulse"/>
        <polygon points="410,126 325,44 325,126" fill="#34d399" stroke="#182230" stroke-width="2.5" class="diag-step-pulse" style="animation-delay:0.5s"/>
        <rect x="219" y="110" width="16" height="16" fill="none" stroke="#182230" stroke-width="2"/>
        <rect x="325" y="110" width="16" height="16" fill="none" stroke="#182230" stroke-width="2"/>
        <text x="280" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be123c">Axe de symétrie (pliage)</text>
      `, 'En pliant sur l’axe rouge, les deux triangles se superposent exactement.');
    }
    if (id === 'm5_relatifs') {
      return this.wrap('Droite graduée : (-6) + 11 = +5', accent, `
        <line x1="50" y1="100" x2="510" y2="100" stroke="#182230" stroke-width="3.5"/>
        ${[-6,-3,0,3,5,8].map(v => {
          const x = 280 + v * 28;
          return `<line x1="${x}" y1="92" x2="${x}" y2="108" stroke="#182230" stroke-width="2.5"/><text x="${x}" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="${v===0?'#2563eb':'#182230'}">${v}</text>`;
        }).join('')}
        <path d="M 112 96 Q 266 18 420 96" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-dasharray="10 6" class="diag-dash-fast"/>
        <text x="266" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="#2563eb">+11 vers la droite</text>
        <circle cx="112" cy="100" r="8" fill="#fb7185" stroke="#182230" stroke-width="2"/>
        <circle cx="420" cy="100" r="9" fill="#34d399" stroke="#182230" stroke-width="2.5" class="diag-glow"/>
      `, 'Ajouter un nombre positif fait avancer vers la droite sur la droite graduée.');
    }
    if (id === 'm5_prop') {
      return this.renderBars(accent, [
        { label: '1 cahier', value: 2, top: '2 €', color: '#facc15' },
        { label: '3 cahiers', value: 6, top: '6 €', color: '#60a5fa' },
        { label: '5 cahiers', value: 10, top: '10 €', color: '#34d399' },
        { label: '6 cahiers', value: 12, top: '12 €', color: '#2563eb' }
      ], 'Proportionnalité (×2 € par cahier)', 'Chaque barre garde exactement le même coefficient de proportionnalité (k = 2).');
    }
    if (id === 'm5_triangles') {
      return this.wrap('Somme des angles d’un triangle = 180°', accent, `
        <polygon points="120,132 280,26 440,132" fill="#eef2ff" stroke="#182230" stroke-width="3"/>
        <path d="M 120 132 L 154 132 A 34 34 0 0 0 148 113 Z" fill="#facc15" stroke="#182230" stroke-width="2" class="diag-step-pulse"/>
        <path d="M 280 26 L 258 41 A 26 26 0 0 0 302 41 Z" fill="#fb7185" stroke="#182230" stroke-width="2" class="diag-step-pulse" style="animation-delay:0.4s"/>
        <path d="M 440 132 L 412 113 A 34 34 0 0 0 406 132 Z" fill="#34d399" stroke="#182230" stroke-width="2" class="diag-step-pulse" style="animation-delay:0.8s"/>
        <text x="172" y="124" font-size="13" font-weight="800" fill="#182230">60°</text>
        <text x="280" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">40°</text>
        <text x="380" y="124" text-anchor="end" font-size="13" font-weight="800" fill="#182230">80°</text>
        <text x="280" y="158" text-anchor="middle" font-size="13.5" font-weight="800" fill="#2563eb">60° + 40° + 80° = 180°</text>
      `, 'Quelle que soit la forme du triangle, ses 3 angles forment toujours 180°.');
    }
    if (id === 'm4_pythagore') {
      return this.wrap('Théorème de Pythagore : a² + b² = c²', accent, `
        <rect x="134" y="80" width="58" height="58" fill="#facc15" stroke="#182230" stroke-width="2.5" class="diag-step-pulse"/>
        <text x="163" y="114" text-anchor="middle" font-size="12.5" font-weight="800" fill="#182230">3²=9</text>
        <rect x="192" y="138" width="76" height="24" fill="#60a5fa" stroke="#182230" stroke-width="2.5" class="diag-step-pulse" style="animation-delay:0.4s"/>
        <text x="230" y="154" text-anchor="middle" font-size="11.5" font-weight="800" fill="#182230">4²=16</text>
        <polygon points="192,80 192,138 268,138" fill="#ffffff" stroke="#182230" stroke-width="3"/>
        <rect x="192" y="124" width="14" height="14" fill="none" stroke="#182230" stroke-width="2"/>
        <rect x="316" y="42" width="170" height="90" rx="14" fill="#34d399" stroke="#182230" stroke-width="2.5" class="diag-glow"/>
        <text x="401" y="79" text-anchor="middle" font-size="15.5" font-weight="800" fill="#182230">BC² = 9 + 16</text>
        <text x="401" y="106" text-anchor="middle" font-size="15.5" font-weight="800" fill="#182230">BC = √25 = 5</text>
      `, 'L’aire du carré de l’hypoténuse est égale à la somme des deux autres carrés.');
    }
    if (id === 'm4_litteral') {
      return this.renderFlowNodes(accent, [
        { label: '3(x + 4)', sub: 'produit', fill: '#facc15' },
        { label: '3×x + 3×4', sub: 'distribue', fill: '#e0f2fe' },
        { label: '3x + 12', sub: 'somme réduite', fill: '#34d399' }
      ], 'Distributivité : on multiplie le facteur par chaque terme dans la parenthèse.', 'Développement : k(a + b) = ka + kb');
    }
    if (id === 'm4_puissances') {
      return this.renderFlowNodes(accent, [
        { label: '3 200', sub: 'écriture décimale', fill: '#facc15' },
        { label: '÷ 10³', sub: 'décaler 3 rangs', fill: '#e0f2fe' },
        { label: '3,2 × 10³', sub: 'notation scient.', fill: '#34d399' }
      ], 'En notation scientifique, le nombre devant ×10ⁿ est toujours entre 1 et 10.', 'Puissances de 10 & notation scientifique');
    }
    if (id === 'm3_thales') {
      return this.wrap('Configuration de Thalès (MN // BC)', accent, `
        <polygon points="120,136 280,26 440,136" fill="#f8fafc" stroke="#182230" stroke-width="3"/>
        <line x1="196" y1="84" x2="364" y2="84" stroke="#2563eb" stroke-width="4" class="diag-slide-y"/>
        <text x="280" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">A</text>
        <text x="104" y="140" text-anchor="end" font-size="13" font-weight="800" fill="#182230">B</text>
        <text x="456" y="140" text-anchor="start" font-size="13" font-weight="800" fill="#182230">C</text>
        <text x="172" y="88" text-anchor="end" font-size="12.5" font-weight="800" fill="#2563eb">M</text>
        <text x="388" y="88" text-anchor="start" font-size="12.5" font-weight="800" fill="#2563eb">N</text>
        <text x="280" y="160" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">AM / AB = AN / AC = MN / BC</text>
      `, 'La droite (MN) glisse parallèlement à (BC) en conservant des rapports égaux.');
    }
    if (id === 'm3_fonctions') {
      return this.wrap('Courbe d’une fonction affine f(x) = ax + b', accent, `
        <line x1="90" y1="136" x2="470" y2="136" stroke="#182230" stroke-width="2.5"/>
        <line x1="210" y1="20" x2="210" y2="152" stroke="#182230" stroke-width="2.5"/>
        <line x1="120" y1="146" x2="430" y2="32" stroke="#2563eb" stroke-width="4" stroke-dasharray="10 6" class="diag-dash-fast"/>
        <circle cx="210" cy="112" r="7" fill="#facc15" stroke="#182230" stroke-width="2"/>
        <rect x="224" y="102" width="104" height="22" rx="6" fill="#fef9c3" stroke="#182230" stroke-width="1.5"/>
        <text x="276" y="117" text-anchor="middle" font-size="11.5" font-weight="800" fill="#182230">b (ordonnée)</text>
        <circle cx="350" cy="61" r="8" fill="#34d399" stroke="#182230" stroke-width="2" class="diag-glow"/>
        <rect x="366" y="49" width="76" height="22" rx="6" fill="#d1fae5" stroke="#182230" stroke-width="1.5"/>
        <text x="404" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">(x ; f(x))</text>
      `, 'Si b = 0, la droite passe par l’origine (0 ; 0) : la fonction est linéaire.');
    }
    if (id === 'm3_trigo') {
      return this.wrap('Trigonométrie : SOH · CAH · TOA', accent, `
        <polygon points="145,134 365,134 365,38" fill="#eef2ff" stroke="#182230" stroke-width="3"/>
        <path d="M 145 134 L 188 134 A 43 43 0 0 0 184 117 Z" fill="#facc15" stroke="#182230" stroke-width="2" class="diag-glow"/>
        <rect x="349" y="118" width="16" height="16" fill="none" stroke="#182230" stroke-width="2"/>
        <text x="200" y="127" font-size="13" font-weight="800" fill="#182230">α</text>
        <rect x="148" y="42" width="118" height="24" rx="6" fill="#fff1f2" stroke="#be123c" stroke-width="1.5"/>
        <text x="207" y="58" text-anchor="middle" font-size="12.5" font-weight="800" fill="#be123c">Hypoténuse (H)</text>
        <rect x="380" y="74" width="96" height="24" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
        <text x="428" y="90" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">Opposé (O)</text>
        <rect x="202" y="141" width="106" height="23" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="255" y="157" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">Adjacent (A)</text>
      `, 'Pour l’angle α : sin = O/H, cos = A/H, tan = O/A.');
    }

    // --- FRANÇAIS (12) ---
    if (id === 'f6_classes') {
      return this.renderFlowNodes(accent, [
        { label: 'Le', sub: 'déterminant', fill: '#e0f2fe' },
        { label: 'chat', sub: 'nom', fill: '#facc15' },
        { label: 'noir', sub: 'adjectif', fill: '#fce7f3' },
        { label: 'dort', sub: 'verbe', fill: '#34d399' }
      ], 'Chaque mot garde sa classe grammaticale (nature) dans la phrase.', 'Analyser la nature des mots');
    }
    if (id === 'f6_present') {
      return this.renderTimeline(accent, [
        { date: 'Présent', label: 'je chante (-e)' },
        { date: 'Futur', label: 'je chanterai (-ai)' },
        { date: 'Irreg.', label: 'j’irai (aller)' }
      ], 'Présent et Futur de l’indicatif', 'Au futur, ajoute -ai, -as, -a, -ons, -ez, -ont au radical.');
    }
    if (id === 'f6_recit') {
      return this.renderFlowNodes(accent, [
        { label: 'Initiale', sub: 'équilibre', fill: '#e0f2fe' },
        { label: 'Perturb.', sub: 'problème', fill: '#facc15' },
        { label: 'Péripéties', sub: 'actions', fill: '#fce7f3' },
        { label: 'Finale', sub: 'retour calme', fill: '#34d399' }
      ], 'Les 4 temps forts du schéma narratif d’un récit.', 'Schéma narratif');
    }
    if (id === 'f5_cod') {
      return this.renderFlowNodes(accent, [
        { label: 'Il écrit', sub: 'sujet + verbe', fill: '#e0f2fe' },
        { label: 'une lettre', sub: 'COD (quoi ?)', fill: '#facc15' },
        { label: 'à son ami', sub: 'COI (à qui ?)', fill: '#34d399' }
      ], 'Sans préposition → COD. Avec « à / de » → COI.', 'Distinguer COD et COI');
    }
    if (id === 'f5_passe_simple') {
      return this.renderTimeline(accent, [
        { date: 'Imparfait', label: 'Il pleuvait (décor)' },
        { date: 'Passé simple', label: 'l’éclair tomba !' },
        { date: 'Imparfait', label: 'la nuit restait' }
      ], 'Arrière-plan vs Premier plan', 'L’imparfait installe le décor ; le passé simple fait avancer l’action.');
    }
    if (id === 'f5_poesie') {
      return this.wrap('Rimes croisées (ABAB) & Alexandrin', accent, `
        <rect x="110" y="28" width="260" height="26" rx="7" fill="#fce7f3" stroke="#182230" stroke-width="2"/>
        <text x="125" y="46" font-size="12" font-weight="700" fill="#182230">Vers 1 (12 syllabes) — rime A</text>
        <rect x="110" y="60" width="260" height="26" rx="7" fill="#e0f2fe" stroke="#182230" stroke-width="2"/>
        <text x="125" y="78" font-size="12" font-weight="700" fill="#182230">Vers 2 (12 syllabes) — rime B</text>
        <rect x="110" y="92" width="260" height="26" rx="7" fill="#fce7f3" stroke="#182230" stroke-width="2"/>
        <text x="125" y="110" font-size="12" font-weight="700" fill="#182230">Vers 3 (12 syllabes) — rime A</text>
        <rect x="110" y="124" width="260" height="26" rx="7" fill="#e0f2fe" stroke="#182230" stroke-width="2"/>
        <text x="125" y="142" font-size="12" font-weight="700" fill="#182230">Vers 4 (12 syllabes) — rime B</text>
        <path d="M 378 41 Q 430 73 378 105" fill="none" stroke="#ec4899" stroke-width="3" stroke-dasharray="6 4" class="diag-dash"/>
        <path d="M 378 73 Q 460 105 378 137" fill="none" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 4" class="diag-dash"/>
        <text x="435" y="76" font-size="13" font-weight="800" fill="#ec4899">A</text>
        <text x="462" y="109" font-size="13" font-weight="800" fill="#2563eb">B</text>
      `, 'Les rimes A et B alternent dans un quatrain (strophe de 4 vers).');
    }
    if (id === 'f4_figures') {
      return this.renderFlowNodes(accent, [
        { label: 'Comparaison', sub: '« comme un lion »', fill: '#e0f2fe' },
        { label: 'Métaphore', sub: '« ce lion »', fill: '#fce7f3' },
        { label: 'Hyperbole', sub: '« meurs de faim »', fill: '#facc15' },
        { label: 'Personnif.', sub: '« vent hurle »', fill: '#34d399' }
      ], 'Repère l’image produite par chaque figure de style.', 'Boîte à outils des figures de style');
    }
    if (id === 'f4_subjonctif') {
      return this.renderFlowNodes(accent, [
        { label: 'Il faut que', sub: 'déclencheur', fill: '#facc15' },
        { label: 'tu sois', sub: 'subjonctif', fill: '#fce7f3' },
        { label: 'prêt !', sub: 'souhait / doute', fill: '#34d399' }
      ], 'Après « il faut que » ou « bien que », le verbe passe au subjonctif.', 'Déclencher le subjonctif présent');
    }
    if (id === 'f4_argumenter' || id === 'f3_argumentatif') {
      return this.renderFlowNodes(accent, [
        { label: 'Thèse', sub: 'mon avis', fill: '#facc15' },
        { label: 'Argument', sub: 'pourquoi ?', fill: '#e0f2fe' },
        { label: 'Exemple', sub: 'fait précis', fill: '#fce7f3' },
        { label: 'Bilan', sub: 'conclusion', fill: '#34d399' }
      ], 'Structure gagnante d’un paragraphe argumenté (et du sujet Brevet).', 'Construire une argumentation solide');
    }
    if (id === 'f3_reecriture') {
      return this.wrap('Accord du participe passé avec AVOIR', accent, `
        <rect x="64" y="54" width="164" height="58" rx="12" fill="#facc15" stroke="#182230" stroke-width="2.5"/>
        <text x="146" y="79" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">Les fleurs que</text>
        <text x="146" y="99" text-anchor="middle" font-size="11.5" font-weight="700" fill="#182230">COD fém. pl. AVANT</text>
        <path d="M 228 83 L 328 83" stroke="#ec4899" stroke-width="4" stroke-dasharray="8 5" class="diag-dash-fast"/>
        <polygon points="322,75 338,83 322,91" fill="#ec4899"/>
        <rect x="338" y="54" width="160" height="58" rx="12" fill="#34d399" stroke="#182230" stroke-width="2.5" class="diag-glow"/>
        <text x="418" y="79" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">j’ai cueillies</text>
        <text x="418" y="99" text-anchor="middle" font-size="12" font-weight="800" fill="#064e3b">accord → -es !</text>
      `, 'Avec « avoir », le participe s’accorde uniquement si le COD est placé AVANT.');
    }
    if (id === 'f3_concordance') {
      return this.renderFlowNodes(accent, [
        { label: 'Le livre', sub: 'antécédent', fill: '#e0f2fe' },
        { label: 'que', sub: 'pronom relatif', fill: '#facc15' },
        { label: 'tu lis', sub: 'sub. relative', fill: '#34d399' }
      ], 'Qui, que, dont, où introduisent une proposition subordonnée relative.', 'Identifier une subordonnée relative');
    }

    // --- PHYSIQUE-CHIMIE (12) ---
    if (id === 'pc6_melanges') {
      return this.wrap('Filtration d’un mélange hétérogène', accent, `
        <polygon points="180,32 300,32 252,92 228,92" fill="#e0f2fe" stroke="#182230" stroke-width="2.5"/>
        <rect x="214" y="42" width="52" height="14" rx="4" fill="#a16207"/>
        <circle cx="240" cy="112" r="5" fill="#2563eb" class="diag-drop"/>
        <circle cx="240" cy="126" r="4" fill="#2563eb" class="diag-drop" style="animation-delay:0.5s"/>
        <rect x="200" y="128" width="80" height="24" rx="6" fill="#93c5fd" stroke="#182230" stroke-width="2.5"/>
        <text x="395" y="54" font-size="12.5" font-weight="800" fill="#182230">← Sable retenu</text>
        <text x="395" y="142" font-size="12.5" font-weight="800" fill="#1d4ed8">← Filtrat limpide</text>
      `, 'Le filtre retient les solides insolubles et laisse passer le liquide.');
    }
    if (id === 'pc6_circuits') return this.renderCircuit(accent, 'simple', 'Boucle fermée : le courant circule', 'Les électrons parcourent la boucle sans interruption grâce à la pile.');
    if (id === 'pc5_serie') return this.renderCircuit(accent, 'parallel', 'Circuit en dérivation (maison)', 'Chaque lampe possède sa propre boucle : si L₁ grille, L₂ reste allumée.');
    if (id === 'pc4_ohm') return this.renderCircuit(accent, 'ohm', 'Loi d’Ohm : U = R × I', 'Plus la résistance R augmente, plus le courant I diminue pour une même tension U.');
    if (id === 'pc6_mouvement') {
      return this.wrap('Mouvement rectiligne uniforme (v = d / t)', accent, `
        <line x1="60" y1="118" x2="500" y2="118" stroke="#182230" stroke-width="4"/>
        <g class="diag-move-x">
          <rect x="75" y="76" width="84" height="36" rx="10" fill="#facc15" stroke="#182230" stroke-width="2.5"/>
          <circle cx="96" cy="116" r="10" fill="#182230"/>
          <circle cx="138" cy="116" r="10" fill="#182230"/>
          <text x="117" y="99" text-anchor="middle" font-size="12" font-weight="800" fill="#182230">v = 10 m/s</text>
        </g>
        <text x="280" y="146" text-anchor="middle" font-size="12.5" font-weight="800" fill="#182230">d = 20 km en 2 h → v = 10 km/h</text>
      `, 'Vitesse constante = intervalles égaux parcourus pendant des durées égales.');
    }
    if (id === 'pc5_etats') {
      return this.renderFlowNodes(accent, [
        { label: 'Solide', sub: '< 0°C (glace)', fill: '#bfdbfe' },
        { label: 'Liquide', sub: '0°C → 100°C', fill: '#facc15' },
        { label: 'Gaz', sub: '> 100°C (vapeur)', fill: '#fecaca' }
      ], 'La masse reste strictement identique pendant chaque changement d’état.', 'Changements d’état de l’eau pure');
    }
    if (id === 'pc5_masse_vol') {
      return this.renderBars(accent, [
        { label: 'Liège (flotte)', value: 25, top: '0,25', color: '#facc15' },
        { label: 'Eau pure', value: 100, top: '1,0', color: '#60a5fa' },
        { label: 'Fer (coule)', value: 160, top: '7,8', color: '#fb7185' }
      ], 'Masse volumique ρ = m / V', 'Si ρ est inférieur à celle de l’eau (1 g/mL), l’objet flotte !');
    }
    if (id === 'pc4_atomes') {
      return this.wrap('Molécule d’eau (H₂O) & Air', accent, `
        <circle cx="200" cy="86" r="28" fill="#fb7185" stroke="#182230" stroke-width="2.5" class="diag-glow"/>
        <text x="200" y="92" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">O</text>
        <circle cx="152" cy="112" r="18" fill="#ffffff" stroke="#182230" stroke-width="2.5" class="diag-step-pulse"/>
        <text x="152" y="117" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">H</text>
        <circle cx="248" cy="112" r="18" fill="#ffffff" stroke="#182230" stroke-width="2.5" class="diag-step-pulse" style="animation-delay:0.4s"/>
        <text x="248" y="117" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">H</text>
        <rect x="315" y="48" width="190" height="76" rx="14" fill="#e0f2fe" stroke="#182230" stroke-width="2.5"/>
        <text x="410" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">Air = 78% N₂</text>
        <text x="410" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">+ 21% O₂ + 1% autres</text>
      `, '1 molécule H₂O = 1 atome d’oxygène + 2 atomes d’hydrogène.');
    }
    if (id === 'pc4_lumiere') {
      return this.wrap('Course : Lumière (300 000 km/s) vs Son (340 m/s)', accent, `
        <text x="72" y="64" font-size="12.5" font-weight="800" fill="#182230">Lumière</text>
        <rect x="140" y="48" width="360" height="24" rx="8" fill="#facc15" stroke="#182230" stroke-width="2.5" class="diag-bar-grow"/>
        <text x="72" y="118" font-size="12.5" font-weight="800" fill="#182230">Son (air)</text>
        <rect x="140" y="102" width="46" height="24" rx="8" fill="#60a5fa" stroke="#182230" stroke-width="2.5" class="diag-bar-grow" style="animation-delay:0.4s"/>
        <text x="200" y="119" font-size="12" font-weight="800" fill="#465466">beaucoup plus lent (340 m/s)</text>
      `, 'Voilà pourquoi on voit toujours l’éclair avant d’entendre le tonnerre.');
    }
    if (id === 'pc3_ph') {
      return this.wrap('Échelle de pH (0 à 14)', accent, `
        <rect x="70" y="64" width="185" height="36" rx="8" fill="#fb7185" stroke="#182230" stroke-width="2.5"/>
        <rect x="255" y="64" width="50" height="36" fill="#34d399" stroke="#182230" stroke-width="2.5"/>
        <rect x="305" y="64" width="185" height="36" rx="8" fill="#60a5fa" stroke="#182230" stroke-width="2.5"/>
        <text x="162" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">ACIDE (pH &lt; 7)</text>
        <text x="280" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">7</text>
        <text x="398" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">BASIQUE (pH &gt; 7)</text>
        <polygon points="280,36 271,56 289,56" fill="#facc15" stroke="#182230" stroke-width="2" class="diag-move-x-sm"/>
        <text x="280" y="132" text-anchor="middle" font-size="12.5" font-weight="800" fill="#182230">Eau pure = neutre (pH 7) · Citron ≈ 2 · Soude ≈ 13</text>
      `, 'Diluer un acide ou une base ramène toujours son pH vers 7 (neutre).');
    }
    if (id === 'pc3_energie') {
      return this.renderFlowNodes(accent, [
        { label: 'P = 2 kW', sub: 'puissance', fill: '#facc15' },
        { label: '× t = 4 h', sub: 'durée', fill: '#e0f2fe' },
        { label: 'E = 8 kWh', sub: 'énergie', fill: '#34d399' }
      ], 'Plus la puissance ou la durée augmente, plus l’énergie consommée (E = P×t) grandit.', 'Puissance & Énergie électrique');
    }
    if (id === 'pc3_forces') {
      return this.wrap('Poids P = m × g (force vers le bas)', accent, `
        <rect x="195" y="24" width="96" height="54" rx="12" fill="#facc15" stroke="#182230" stroke-width="2.5"/>
        <text x="243" y="56" text-anchor="middle" font-size="14" font-weight="800" fill="#182230">m = 5 kg</text>
        <line x1="243" y1="78" x2="243" y2="138" stroke="#fb7185" stroke-width="5" class="diag-pulse-arrow"/>
        <polygon points="233,132 243,148 253,132" fill="#fb7185"/>
        <rect x="275" y="96" width="186" height="32" rx="8" fill="#ffe4e6" stroke="#be123c" stroke-width="1.5"/>
        <text x="368" y="117" text-anchor="middle" font-size="13.5" font-weight="800" fill="#be123c">P = 5 × 10 = 50 N</text>
      `, 'La masse (kg) ne change jamais ; le poids (N) dépend de la gravité g.');
    }

    // --- SVT (12) ---
    if (id === 'svt6_cellule') {
      return this.wrap('Organisation d’une cellule', accent, `
        <ellipse cx="280" cy="86" rx="120" ry="62" fill="#d1fae5" stroke="#182230" stroke-width="3" class="diag-glow"/>
        <circle cx="260" cy="84" r="28" fill="#6366f1" stroke="#182230" stroke-width="2.5" class="diag-step-pulse"/>
        <text x="260" y="89" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Noyau</text>
        <text x="338" y="88" font-size="12" font-weight="800" fill="#065f46">Cytoplasme</text>
        <text x="280" y="162" text-anchor="middle" font-size="11.5" font-weight="800" fill="#182230">Membrane (enveloppe externe)</text>
      `, 'Tout être vivant est formé d’une ou plusieurs cellules.');
    }
    if (id === 'svt6_plantes') {
      return this.renderFlowNodes(accent, [
        { label: 'Eau + CO₂', sub: 'racines / feuilles', fill: '#e0f2fe' },
        { label: '☀️ Lumière', sub: 'chlorophylle', fill: '#facc15' },
        { label: 'Sucre + O₂', sub: 'photosynthèse', fill: '#34d399' }
      ], 'Les végétaux chlorophylliens produisent leur matière organique grâce à la lumière.', 'Photosynthèse');
    }
    if (id === 'svt6_ecosysteme') {
      return this.renderFlowNodes(accent, [
        { label: 'Herbe', sub: 'producteur', fill: '#34d399' },
        { label: 'Lapin', sub: 'herbivore', fill: '#facc15' },
        { label: 'Renard', sub: 'carnivore', fill: '#fb7185' },
        { label: 'Humus', sub: 'décomposeurs', fill: '#e9e0cc' }
      ], 'Chaque maillon transmet de la matière et de l’énergie au suivant.', 'Chaîne alimentaire');
    }
    if (id === 'svt5_respi') {
      return this.renderFlowNodes(accent, [
        { label: 'Poumons', sub: 'O₂ → sang', fill: '#e0f2fe' },
        { label: '❤️ Cœur', sub: 'pompe (artères)', fill: '#fb7185' },
        { label: 'Muscles', sub: 'rejet CO₂', fill: '#34d399' }
      ], 'Artères : du cœur vers les organes. Veines : des organes vers le cœur.', 'Respiration & circulation sanguine');
    }
    if (id === 'svt5_digestion') {
      return this.renderFlowNodes(accent, [
        { label: 'Bouche', sub: 'mastication', fill: '#facc15' },
        { label: 'Estomac', sub: 'brassage', fill: '#e0f2fe' },
        { label: 'Intestin grêle', sub: 'absorption → sang', fill: '#34d399' }
      ], 'Les enzymes découpent les aliments en nutriments solubles.', 'Trajet de la digestion');
    }
    if (id === 'svt5_meteo') {
      return this.renderFlowNodes(accent, [
        { label: 'Météo', sub: 'heures / jours', fill: '#e0f2fe' },
        { label: 'Moyenne', sub: '≥ 30 ans', fill: '#facc15' },
        { label: 'Climat', sub: 'long terme', fill: '#34d399' }
      ], 'Une journée froide est de la météo ; le climat s’étudie sur au moins 30 ans.', 'Différence Météo vs Climat');
    }
    if (id === 'svt4_tectonique') {
      return this.wrap('Foyer, épicentre et plaques mobiles', accent, `
        <rect x="60" y="72" width="214" height="62" rx="8" fill="#e9e0cc" stroke="#182230" stroke-width="2.5" class="diag-slide-left"/>
        <rect x="286" y="72" width="214" height="62" rx="8" fill="#d6d3cb" stroke="#182230" stroke-width="2.5" class="diag-slide-right"/>
        <circle cx="280" cy="108" r="10" fill="#fb7185" stroke="#182230" stroke-width="2" class="diag-glow"/>
        <circle cx="280" cy="108" r="26" fill="none" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 4" class="diag-glow"/>
        <text x="280" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">▼ Épicentre (surface)</text>
        <text x="280" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#182230">Foyer (rupture en profondeur)</text>
      `, 'La rupture des roches libère des ondes sismiques enregistrées par le sismographe.');
    }
    if (id === 'svt4_nerveux') {
      return this.renderFlowNodes(accent, [
        { label: 'Stimulus', sub: 'œil / peau', fill: '#facc15' },
        { label: 'Cerveau', sub: 'centre nerveux', fill: '#e0f2fe' },
        { label: 'Nerf moteur', sub: 'ordre', fill: '#fce7f3' },
        { label: 'Muscle', sub: 'mouvement', fill: '#34d399' }
      ], 'Les neurones communiquent grâce aux synapses.', 'Circuit du message nerveux');
    }
    if (id === 'svt4_repro') {
      return this.renderFlowNodes(accent, [
        { label: 'Gamète ♂', sub: 'spermatozoïde', fill: '#e0f2fe' },
        { label: 'Gamète ♀', sub: 'ovule', fill: '#fce7f3' },
        { label: 'Cellule-œuf', sub: 'fécondation', fill: '#34d399' }
      ], 'Les hormones circulent dans le sang et déclenchent les changements à la puberté.', 'De la fécondation à la cellule-œuf');
    }
    if (id === 'svt3_adn') {
      return this.renderFlowNodes(accent, [
        { label: 'Cellule', sub: 'vivant', fill: '#d1fae5' },
        { label: 'Noyau', sub: 'centre', fill: '#e0f2fe' },
        { label: '46 chrom.', sub: '23 paires', fill: '#facc15' },
        { label: 'ADN / Gènes', sub: 'allèles', fill: '#34d399' }
      ], 'L’ADN porte l’information génétique dans le noyau de chaque cellule humaine.', 'Localisation de l’information génétique');
    }
    if (id === 'svt3_immuno') {
      return this.renderFlowNodes(accent, [
        { label: 'Vaccin', sub: 'antigène inactif', fill: '#e0f2fe' },
        { label: 'Lymphocytes', sub: 'anticorps', fill: '#facc15' },
        { label: 'Mémoire', sub: 'réponse rapide', fill: '#34d399' }
      ], 'Rappel : les antibiotiques agissent uniquement contre les bactéries, jamais les virus.', 'Mémoire immunitaire');
    }
    if (id === 'svt3_climat') {
      return this.renderFlowNodes(accent, [
        { label: 'Én. fossiles', sub: 'charbon/pétrole', fill: '#fecaca' },
        { label: 'CO₂ ↑', sub: 'effet de serre', fill: '#facc15' },
        { label: 'T° moyenne ↑', sub: 'océans / glaces', fill: '#fb7185' }
      ], 'Les forêts et océans jouent le rôle de puits de carbone naturels.', 'Mécanisme du réchauffement climatique');
    }

    // --- HISTOIRE-GÉO & EMC (12) ---
    if (id === 'hg6_neolithique') return this.renderTimeline(accent, [{ date: 'Paléolithique', label: 'Nomades' }, { date: '-10 000', label: 'Agriculture' }, { date: '-3 300', label: 'Écriture' }], 'Frise de la révolution néolithique', 'L’invention de l’écriture marque la fin de la Préhistoire.');
    if (id === 'hg6_rome') return this.renderTimeline(accent, [{ date: 'Ve s. av.', label: 'Démocratie Athènes' }, { date: '52 av. J.-C.', label: 'Alésia (Gaule)' }, { date: 'Ier s.', label: 'Empire romain' }], 'Grèce antique & Empire romain', 'Les Romains surnommaient la Méditerranée « Mare Nostrum ».');
    if (id === 'hg6_ville') return this.renderBars(accent, [{ label: 'Asie Est', value: 150, top: '1,6 Md', color: '#2563eb' }, { label: 'Asie Sud', value: 165, top: '1,9 Md', color: '#0ea5e9' }, { label: 'Europe', value: 80, top: '0,7 Md', color: '#34d399' }], 'Grands foyers de peuplement', 'Plus de la moitié de l’humanité vit désormais en ville.');
    if (id === 'hg5_moyenage') return this.renderFlowNodes(accent, [{ label: 'Roi', sub: 'suzerain', fill: '#facc15' }, { label: 'Seigneurs', sub: 'fief / protection', fill: '#e0f2fe' }, { label: 'Paysans', sub: '90% pop.', fill: '#34d399' }], 'La société féodale repose sur des liens de dépendance et de protection.', 'Pyramide féodale');
    if (id === 'hg5_renaissance') return this.renderTimeline(accent, [{ date: '1450', label: 'Imprimerie' }, { date: '1492', label: 'Amériques' }, { date: 'XVIe s.', label: 'Humanisme' }], 'De l’imprimerie à la Renaissance', 'L’imprimerie diffuse rapidement les idées humanistes en Europe.');
    if (id === 'hg5_ressources') return this.renderBars(accent, [{ label: 'Agriculture', value: 70, top: '70%', color: '#34d399' }, { label: 'Industrie', value: 20, top: '20%', color: '#facc15' }, { label: 'Domestique', value: 10, top: '10%', color: '#0ea5e9' }], 'Consommation mondiale d’eau douce', 'L’eau douce représente moins de 3% de l’eau totale sur Terre.');
    if (id === 'hg4_revolution') return this.renderTimeline(accent, [{ date: '14 juil. 1789', label: 'Bastille' }, { date: '26 août 1789', label: 'DDHC' }, { date: '1792', label: '1re République' }], 'Dates clés de la Révolution française', 'Passage de la monarchie absolue à la souveraineté nationale.');
    if (id === 'hg4_industrie') return this.renderFlowNodes(accent, [{ label: 'Charbon', sub: 'énergie', fill: '#d6d3cb' }, { label: 'Vapeur', sub: 'usines', fill: '#facc15' }, { label: 'Train', sub: 'transports', fill: '#e0f2fe' }, { label: 'Villes', sub: 'exode rural', fill: '#34d399' }], 'La machine à vapeur transforme profondément la société au XIXe siècle.', 'Révolution industrielle');
    if (id === 'hg4_mondialisation') return this.renderFlowNodes(accent, [{ label: 'Conception', sub: 'métropoles', fill: '#e0f2fe' }, { label: 'Production', sub: 'FTN / usines', fill: '#facc15' }, { label: 'Conteneurs', sub: '80% par mer', fill: '#34d399' }], 'Les façades maritimes concentrent les échanges mondiaux.', 'Circuits de la mondialisation');
    if (id === 'hg3_gm') return this.renderTimeline(accent, [{ date: '1914-1918', label: '1re GM (11 nov.)' }, { date: '1939-1945', label: '2nde GM (8 mai)' }, { date: '1945', label: 'Création ONU' }], 'Guerres mondiales & paix (Brevet)', 'Deux guerres totales qui ont profondément marqué le XXe siècle.');
    if (id === 'hg3_gf') return this.renderTimeline(accent, [{ date: '1947', label: 'Guerre froide' }, { date: '1957', label: 'Traité de Rome' }, { date: '1989', label: 'Mur de Berlin' }, { date: '2002', label: 'Euro' }], 'Monde bipolaire & Europe', 'La chute du mur de Berlin annonce la fin du monde bipolaire.');
    if (id === 'hg3_emc') return this.renderFlowNodes(accent, [{ label: 'Législatif', sub: 'vote les lois', fill: '#e0f2fe' }, { label: 'Exécutif', sub: 'applique', fill: '#facc15' }, { label: 'Judiciaire', sub: 'juge', fill: '#34d399' }], 'La séparation des trois pouvoirs garantit l’équilibre démocratique.', 'Séparation des pouvoirs (EMC)');

    // --- ANGLAIS (12) ---
    if (id === 'en6_present') return this.renderFlowNodes(accent, [{ label: 'I / You / We', sub: 'play', fill: '#e0f2fe' }, { label: 'He / She / It', sub: 'play + s', fill: '#facc15' }, { label: 'Negative', sub: 'doesn’t play', fill: '#34d399' }], 'N’oublie jamais le -s à la 3e personne du singulier au présent simple.', 'Present Simple');
    if (id === 'en6_havegot') return this.renderFlowNodes(accent, [{ label: 'I / You / We', sub: 'have got', fill: '#e0f2fe' }, { label: 'He / She / It', sub: 'has got', fill: '#facc15' }, { label: 'Question', sub: 'Have you got…?', fill: '#34d399' }], 'Utilise HAVE GOT pour exprimer la possession ou la famille.', 'Have got / Has got');
    if (id === 'en6_school') return this.renderFlowNodes(accent, [{ label: '9:15', sub: 'quarter past nine', fill: '#e0f2fe' }, { label: '9:30', sub: 'half past nine', fill: '#facc15' }, { label: '9:45', sub: 'quarter to ten', fill: '#34d399' }], 'Past = après l’heure ; To = avant l’heure suivante.', 'Lire l’heure en anglais');
    if (id === 'en5_preterit') return this.renderTimeline(accent, [{ date: 'Yesterday', label: 'I played (-ed)' }, { date: 'Irregular', label: 'I went (go)' }, { date: 'Question', label: 'Did you go?' }], 'Le prétérit simple', 'Après « did » ou « didn’t », le verbe reste à la base verbale.');
    if (id === 'en5_comparatif') return this.renderBars(accent, [{ label: 'fast', value: 45, top: 'fast', color: '#e0f2fe' }, { label: 'faster than', value: 90, top: '+ -er', color: '#facc15' }, { label: 'good → better', value: 110, top: 'irreg.', color: '#34d399' }], 'Comparatifs de supériorité', 'Court : -er than. Long : more + adjectif + than.');
    if (id === 'en5_future') return this.renderTimeline(accent, [{ date: 'Now', label: 'décision → WILL' }, { date: 'Planned', label: 'BE GOING TO' }, { date: 'Future', label: 'Base verbale' }], 'Exprimer le futur en anglais', 'Contraction négative de « will not » = « won’t ».');
    if (id === 'en4_present_perf') return this.renderTimeline(accent, [{ date: '2020 (since)', label: 'départ précis' }, { date: '6 years (for)', label: 'durée' }, { date: 'Now', label: 'have/has + PP' }], 'Le Present Perfect (bilan)', 'Relie une action passée à la situation présente.');
    if (id === 'en4_modals') return this.renderBars(accent, [{ label: 'can', value: 35, top: 'capacité', color: '#e0f2fe' }, { label: 'should', value: 65, top: 'conseil', color: '#facc15' }, { label: 'must', value: 95, top: 'obligation', color: '#34d399' }, { label: 'mustn’t', value: 115, top: 'interdit', color: '#fb7185' }], 'Intensité des modaux', 'Toujours suivis de la base verbale, sans « to » ni « -s ».');
    if (id === 'en4_relative') return this.renderFlowNodes(accent, [{ label: 'WHO', sub: 'personne', fill: '#e0f2fe' }, { label: 'WHICH', sub: 'objet / animal', fill: '#facc15' }, { label: 'WHERE', sub: 'lieu', fill: '#34d399' }], 'Choisis le pronom relatif selon le nom qui le précède.', 'Pronoms relatifs en anglais');
    if (id === 'en3_passive') return this.renderFlowNodes(accent, [{ label: 'Hamlet', sub: 'objet → sujet', fill: '#facc15' }, { label: 'was written', sub: 'BE + PP', fill: '#e0f2fe' }, { label: 'by Shakespeare', sub: 'agent', fill: '#34d399' }], 'La voix passive met l’accent sur ce qui subit l’action.', 'Passage actif → passif');
    if (id === 'en3_cond') return this.renderFlowNodes(accent, [{ label: 'If + présent', sub: 'probable', fill: '#e0f2fe' }, { label: '→ will + BV', sub: 'type 1', fill: '#34d399' }, { label: 'If + prétérit', sub: '→ would + BV', fill: '#facc15' }], 'Ne jamais mettre « will » directement après « if ».', 'If clauses (types 1 et 2)');
    if (id === 'en3_oral') return this.renderFlowNodes(accent, [{ label: 'First of all', sub: 'intro', fill: '#e0f2fe' }, { label: 'Moreover', sub: 'ajout', fill: '#facc15' }, { label: 'However', sub: 'opposition', fill: '#fce7f3' }, { label: 'To sum up', sub: 'conclusion', fill: '#34d399' }], 'Enchaîne ces connecteurs pour un oral fluide au Brevet.', 'Structurer son oral en anglais');

    // --- TECHNO / LABO (12) ---
    if (id === 't6_algo') return this.renderFlowNodes(accent, [{ label: '1. Entrée', sub: 'donnée', fill: '#e0f2fe' }, { label: '2. Étapes', sub: 'ordre précis', fill: '#facc15' }, { label: '3. Sortie', sub: 'résultat', fill: '#34d399' }], 'Un ordinateur exécute chaque instruction dans l’ordre exact.', 'Qu’est-ce qu’un algorithme ?');
    if (id === 't6_objet') return this.renderFlowNodes(accent, [{ label: 'Capteur', sub: 'mesure', fill: '#e0f2fe' }, { label: 'Cerveau', sub: 'microcontrôleur', fill: '#facc15' }, { label: 'Actionneur', sub: 'moteur / LED', fill: '#34d399' }], 'C’est le schéma universel de tout objet connecté ou robot.', 'Chaîne d’information');
    if (id === 't6_cyber') return this.renderBars(accent, [{ label: '123456', value: 12, top: '< 1s', color: '#fb7185' }, { label: 'lucas2014', value: 38, top: 'faible', color: '#facc15' }, { label: 'K#9pL!m2_vQ7', value: 120, top: 'solide', color: '#34d399' }], 'Solidité d’un mot de passe', 'Longueur + variété + unicité + 2FA = protection optimale.');
    if (id === 't5_boucles') return this.renderFlowNodes(accent, [{ label: 'Capteur < 10 ?', sub: 'condition', fill: '#facc15' }, { label: 'OUI → Tourner', sub: 'évite obstacle', fill: '#34d399' }, { label: 'NON → Avancer', sub: 'continue', fill: '#e0f2fe' }], 'Une condition permet au programme de prendre une décision.', 'Structure SI / ALORS / SINON');
    if (id === 't5_reseau') return this.renderFlowNodes(accent, [{ label: 'Appareil', sub: 'IP locale', fill: '#e0f2fe' }, { label: 'Routeur', sub: 'paquets', fill: '#facc15' }, { label: 'DNS', sub: 'nom → IP', fill: '#fce7f3' }, { label: 'Serveur', sub: 'Internet', fill: '#34d399' }], 'Les fichiers voyagent découpés en petits paquets sur Internet.', 'Circulation des paquets réseau');
    if (id === 't5_binaire') {
      return this.wrap('Convertir du binaire (1 0 1 0₂ = 10)', accent, `
        ${[{ b: 1, w: 8 }, { b: 0, w: 4 }, { b: 1, w: 2 }, { b: 0, w: 1 }].map((item, i) => `
          <g class="diag-step-pulse" style="animation-delay:${(i*0.3).toFixed(2)}s">
            <rect x="${102 + i * 96}" y="38" width="76" height="62" rx="12" fill="${item.b ? '#34d399' : '#f4eee1'}" stroke="#182230" stroke-width="2.5"/>
            <text x="${140 + i * 96}" y="76" text-anchor="middle" font-size="24" font-weight="800" fill="#182230">${item.b}</text>
            <text x="${140 + i * 96}" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#465466">poids ${item.w}</text>
          </g>
        `).join('')}
        <text x="280" y="152" text-anchor="middle" font-size="14" font-weight="800" fill="#182230">8 + 0 + 2 + 0 = 10 en base 10</text>
      `, '1 octet = 8 bits (256 combinaisons possibles de 0 à 255).');
    }
    if (id === 't4_portes') return this.renderFlowNodes(accent, [{ label: 'Entrée A = 1', sub: 'capteur 1', fill: '#34d399' }, { label: 'Porte ET / OU', sub: 'logique', fill: '#facc15' }, { label: 'Entrée B = 0', sub: 'capteur 2', fill: '#fb7185' }, { label: 'ET→0 / OU→1', sub: 'sortie', fill: '#e0f2fe' }], 'Teste les portes ET, OU et NON en direct dans le Labo Électronique.', 'Portes logiques binaires');
    if (id === 't4_ia') return this.renderFlowNodes(accent, [{ label: 'Données', sub: 'exemples', fill: '#e0f2fe' }, { label: 'Entraînement', sub: 'k-NN / modèle', fill: '#facc15' }, { label: 'Prédiction', sub: 'vote voisins', fill: '#34d399' }], 'La qualité des données détermine directement la fiabilité d’une IA.', 'Pipeline d’apprentissage IA');
    if (id === 't4_chain') return this.renderFlowNodes(accent, [{ label: 'Convoyeur', sub: 'transport', fill: '#e0f2fe' }, { label: 'Capteur', sub: 'détecte', fill: '#facc15' }, { label: 'Tri robot', sub: 'aiguille', fill: '#34d399' }], 'Construis ta vraie chaîne dans l’atelier L’Usine d’Adilou !', 'Automatisation d’usine');
    if (id === 't3_chiffrement') return this.renderFlowNodes(accent, [{ label: 'Clair (A)', sub: 'message', fill: '#e0f2fe' }, { label: '⊕ Clé', sub: 'XOR / César', fill: '#facc15' }, { label: 'Chiffré (D)', sub: 'protégé TLS', fill: '#34d399' }], 'Sans la clé secrète, un espion sur le réseau ne peut pas lire le message.', 'Principe du chiffrement symétrique');
    if (id === 't3_energie_tech') return this.renderFlowNodes(accent, [{ label: 'Alimenter', sub: 'batterie', fill: '#e0f2fe' }, { label: 'Distribuer', sub: 'circuit', fill: '#facc15' }, { label: 'Convertir', sub: 'moteur', fill: '#fce7f3' }, { label: 'Transmettre', sub: 'roues (80%)', fill: '#34d399' }], 'Une partie est toujours perdue en chaleur : rendement ≤ 100%.', 'Chaîne d’énergie (4 fonctions)');
    if (id === 't3_ia_pro') return this.renderFlowNodes(accent, [{ label: 'x₁ · w₁', sub: 'entrée pondérée', fill: '#e0f2fe' }, { label: 'Σ + biais b', sub: 'somme', fill: '#facc15' }, { label: 'Activation', sub: 'décision y', fill: '#34d399' }], 'L’apprentissage ajuste les poids w pour réduire l’erreur sur les données.', 'Neurone artificiel');

    // --- NOUVEAUX CHAPITRES 6e COMPLET (22 schémas animés) ---
    if (id === 'm6_decimaux') return this.renderFlowNodes(accent, [{ label: '12', sub: 'partie entière', fill: '#e0f2fe' }, { label: ', 4', sub: 'dixièmes', fill: '#facc15' }, { label: '7', sub: 'centièmes', fill: '#34d399' }], 'Compare d’abord la partie entière, puis les dixièmes, puis les centièmes.', 'Rangs d’un nombre décimal (12,47)');
    if (id === 'm6_operations') return this.renderFlowNodes(accent, [{ label: '( 4 + 3 )', sub: '1. parenthèses', fill: '#facc15' }, { label: '× 5', sub: '2. mult. / div.', fill: '#e0f2fe' }, { label: '= 35', sub: '3. résultat', fill: '#34d399' }], 'En division euclidienne : Dividende = Diviseur × Quotient + Reste.', 'Ordre de priorité des opérations');
    if (id === 'm6_proportionnalite') return this.renderBars(accent, [{ label: '1 stylo', value: 2, top: '2 €', color: '#facc15' }, { label: '2 stylos', value: 4, top: '4 €', color: '#e0f2fe' }, { label: '4 stylos', value: 8, top: '8 €', color: '#60a5fa' }, { label: '7 stylos', value: 14, top: '14 €', color: '#34d399' }], 'Passage à l’unité (×2 €)', 'Chercher le prix pour 1 permet ensuite de calculer n’importe quelle quantité.');
    if (id === 'm6_solides') return this.wrap('Pavé droit : 6 faces, 12 arêtes, 8 sommets', accent, `
      <rect x="130" y="54" width="130" height="78" fill="#e0f2fe" stroke="#182230" stroke-width="2.5"/>
      <polygon points="130,54 176,28 306,28 260,54" fill="#facc15" stroke="#182230" stroke-width="2.5"/>
      <polygon points="260,54 306,28 306,106 260,132" fill="#34d399" stroke="#182230" stroke-width="2.5"/>
      <rect x="342" y="46" width="166" height="78" rx="12" fill="#fdfaf2" stroke="#182230" stroke-width="2"/>
      <text x="425" y="76" text-anchor="middle" font-size="13.5" font-weight="800" fill="#182230">V = L × l × h</text>
      <text x="425" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">1 dm³ = 1 Litre</text>
    `, 'Le volume mesure l’espace occupé à l’intérieur d’un solide en 3D.');

    if (id === 'f6_accords') return this.renderFlowNodes(accent, [{ label: 'Les', sub: 'dét. plur.', fill: '#e0f2fe' }, { label: 'petites', sub: 'adj. fém. pl.', fill: '#fce7f3' }, { label: 'fleurs', sub: 'nom noyau', fill: '#facc15' }, { label: 'poussent', sub: 'verbe (-ent)', fill: '#34d399' }], 'La chaîne d’accord relie déterminant, adjectifs et verbe au nom noyau.', 'Chaîne d’accords (GN & verbe)');
    if (id === 'f6_homophones') return this.renderFlowNodes(accent, [{ label: 'a → avait', sub: 'verbe avoir', fill: '#facc15' }, { label: 'est → était', sub: 'verbe être', fill: '#e0f2fe' }, { label: 'sont → étaient', sub: 'verbe être', fill: '#fce7f3' }, { label: 'ou → ou bien', sub: 'choix', fill: '#34d399' }], 'Teste toujours le remplacement mental avant d’écrire.', 'Astuces homophones grammaticaux');
    if (id === 'f6_imparfait_pc') return this.renderTimeline(accent, [{ date: 'Imparfait', label: 'je parlais (-ais)' }, { date: 'Passé comp.', label: 'j’ai parlé' }, { date: 'Avec être', label: 'elle est partie' }], 'Temps du passé : Imparfait & Passé composé', 'Imparfait = durée/description ; passé composé = action achevée.');

    if (id === 'pc6_matiere') return this.renderFlowNodes(accent, [{ label: 'Solide', sub: 'forme fixe', fill: '#bfdbfe' }, { label: 'Liquide', sub: 'surface plane', fill: '#facc15' }, { label: 'Gaz', sub: 'compressible', fill: '#fecaca' }], 'Un gaz occupe tout le volume disponible et peut être comprimé.', 'Trois états de la matière');
    if (id === 'pc6_energie') return this.renderFlowNodes(accent, [{ label: '☀️ Solaire', sub: 'renouvelable', fill: '#facc15' }, { label: 'Panneau', sub: 'convertisseur', fill: '#e0f2fe' }, { label: 'Électricité', sub: 'énergie utile', fill: '#34d399' }], 'L’énergie ne se crée ni ne disparaît : elle se convertit.', 'Conversion d’énergie');
    if (id === 'pc6_signaux') return this.renderFlowNodes(accent, [{ label: 'Émetteur', sub: 'Soleil / lampe', fill: '#facc15' }, { label: 'Signal', sub: 'lumière / son', fill: '#e0f2fe' }, { label: 'Récepteur', sub: 'œil / oreille', fill: '#34d399' }], 'La Lune est un objet diffusant : elle renvoie la lumière du Soleil.', 'Chaîne d’un signal');

    if (id === 'svt6_terre') return this.wrap('Rotation (24 h) & Révolution (365,25 j)', accent, `
      <circle cx="150" cy="85" r="36" fill="#facc15" stroke="#182230" stroke-width="2.5" class="diag-glow"/>
      <text x="150" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">Soleil</text>
      <ellipse cx="280" cy="85" rx="195" ry="52" fill="none" stroke="#182230" stroke-width="2" stroke-dasharray="8 6" class="diag-dash"/>
      <circle cx="420" cy="48" r="18" fill="#60a5fa" stroke="#182230" stroke-width="2.5" class="diag-step-pulse"/>
      <text x="420" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Terre</text>
      <rect x="242" y="136" width="248" height="24" rx="8" fill="#e0f2fe" stroke="#182230" stroke-width="1.5"/>
      <text x="366" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#182230">8 planètes · 4 rocheuses + 4 gazeuses</text>
    `, 'La rotation crée le jour/nuit ; la révolution + l’inclinaison créent les saisons.');
    if (id === 'svt6_classification') return this.renderFlowNodes(accent, [{ label: 'Vertébrés', sub: 'squelette', fill: '#e0f2fe' }, { label: 'Mammifères', sub: 'poils', fill: '#facc15' }, { label: 'Insectes', sub: '6 pattes', fill: '#34d399' }], 'On classe selon ce que l’être vivant POSSÈDE (attributs communs).', 'Groupes emboîtés du vivant');
    if (id === 'svt6_alimentation') return this.renderFlowNodes(accent, [{ label: 'Lait', sub: 'matière 1re', fill: '#e0f2fe' }, { label: 'Ferments', sub: 'bactéries utiles', fill: '#facc15' }, { label: 'Yaourt', sub: 'conservé à 4°C', fill: '#34d399' }], 'Le froid ralentit fortement la multiplication des microbes.', 'Transformation des aliments');

    if (id === 'hg6_orient') return this.renderTimeline(accent, [{ date: 'Mésopotamie', label: 'Cunéiforme (argile)' }, { date: 'Égypte', label: 'Hiéroglyphes (Nil)' }, { date: 'Pharaon', label: 'Pyramides' }], 'L’Orient ancien & naissance de l’écriture', 'Premiers États autour du Tigre, de l’Euphrate et du Nil.');
    if (id === 'hg6_littoraux') return this.renderFlowNodes(accent, [{ label: 'Littoral', sub: 'terre / mer', fill: '#e0f2fe' }, { label: 'ZIP', sub: 'ports & cargos', fill: '#facc15' }, { label: 'Tourisme', sub: 'plages', fill: '#34d399' }], 'Les littoraux concentrent populations, échanges et risques d’érosion.', 'Habiter les littoraux');
    if (id === 'hg6_emc') return this.renderFlowNodes(accent, [{ label: 'Droits', sub: 'sécurité / école', fill: '#e0f2fe' }, { label: 'Devoirs', sub: 'respect / règles', fill: '#facc15' }, { label: '3018', sub: 'anti-harcèlement', fill: '#fb7185' }], 'Liberté, Égalité, Fraternité : vivre ensemble au collège.', 'Droits, devoirs & respect (EMC)');

    if (id === 'en6_thereis') return this.renderFlowNodes(accent, [{ label: 'There is', sub: 'singulier (a)', fill: '#e0f2fe' }, { label: 'There are', sub: 'pluriel (two)', fill: '#facc15' }, { label: 'in/on/under', sub: 'position', fill: '#34d399' }], 'Situe facilement les objets dans la pièce.', 'There is / There are & lieu');
    if (id === 'en6_can') return this.renderFlowNodes(accent, [{ label: 'I can', sub: '+ base verbale', fill: '#34d399' }, { label: 'I can’t', sub: 'incapacité', fill: '#fb7185' }, { label: 'I like', sub: '+ V-ing', fill: '#facc15' }], 'Ex : « I can swim » · « I like reading ».', 'CAN & LIKE + V-ing');
    if (id === 'en6_numbers') return this.renderFlowNodes(accent, [{ label: 'Monday', sub: 'majuscule !', fill: '#e0f2fe' }, { label: 'March', sub: 'mois + maj.', fill: '#facc15' }, { label: 'It’s sunny', sub: 'météo', fill: '#34d399' }], 'En anglais, jours et mois commencent toujours par une majuscule.', 'Dates, nombres et météo');

    if (id === 't6_materiaux') return this.renderFlowNodes(accent, [{ label: 'Métaux', sub: 'conducteurs', fill: '#e0f2fe' }, { label: 'Plastiques', sub: 'isolants', fill: '#facc15' }, { label: 'Organiques', sub: 'bois / papier', fill: '#34d399' }, { label: 'Minéraux', sub: 'verre / pierre', fill: '#fce7f3' }], 'On choisit chaque matériau selon ses propriétés et son recyclage.', '4 grandes familles de matériaux');
    if (id === 't6_energie_t') return this.renderFlowNodes(accent, [{ label: 'Source', sub: 'pile / solaire', fill: '#facc15' }, { label: 'Objet', sub: 'lampe / drone', fill: '#e0f2fe' }, { label: 'Usage', sub: 'éclairer / voler', fill: '#34d399' }], 'La fonction d’usage explique à quoi sert l’objet (verbe à l’infinitif).', 'Énergie & fonction d’usage');
    if (id === 't6_ent') return this.renderFlowNodes(accent, [{ label: 'Dossier 6e', sub: 'par matière', fill: '#facc15' }, { label: '.pdf / .png', sub: 'extension claire', fill: '#e0f2fe' }, { label: '2 sources', sub: 'vérifier le web', fill: '#34d399' }], 'Un bon nom de fichier + plusieurs sources fiables font gagner du temps.', 'Organisation & recherche web');

    // --- NOUVEAUX CHAPITRES 5e (21 schémas animés) ---
    if (id === 'm5_fractions_ops') return this.renderFlowNodes(accent, [{ label: '1/2 + 1/3', sub: 'dénom. diff.', fill: '#facc15' }, { label: '3/6 + 2/6', sub: 'même dénom.', fill: '#e0f2fe' }, { label: '5/6', sub: 'irréductible', fill: '#34d399' }], 'On met d’abord au même dénominateur avant d’additionner.', 'Addition & multiplication de fractions');
    if (id === 'm5_priorites') return this.renderFlowNodes(accent, [{ label: '3 + 4 = 7', sub: 'intérieures', fill: '#facc15' }, { label: '2 × 7 = 14', sub: 'crochet', fill: '#e0f2fe' }, { label: '18 − 14 = 4', sub: 'résultat', fill: '#34d399' }], 'Parenthèses intérieures → multiplications/divisions → additions.', 'Parenthèses imbriquées & distributivité');
    if (id === 'm5_sym_centrale') return this.renderFlowNodes(accent, [{ label: 'Point A', sub: 'départ', fill: '#e0f2fe' }, { label: 'Centre O', sub: 'demi-tour 180°', fill: '#facc15' }, { label: 'Point A’', sub: 'O milieu [AA’]', fill: '#34d399' }], 'Les diagonales d’un parallélogramme se coupent toujours en leur milieu.', 'Symétrie centrale (180°)');
    if (id === 'f5_cc') return this.renderFlowNodes(accent, [{ label: 'Ce matin', sub: 'CCT (quand ?)', fill: '#facc15' }, { label: 'dans le parc', sub: 'CCL (où ?)', fill: '#e0f2fe' }, { label: 'avec joie', sub: 'CCM (comment ?)', fill: '#34d399' }], 'Un complément circonstanciel peut souvent être déplacé ou supprimé.', 'Compléments circonstanciels');
    if (id === 'f5_attribut') return this.renderFlowNodes(accent, [{ label: 'Ces élèves', sub: 'sujet', fill: '#facc15' }, { label: 'semblent', sub: 'verbe d’état', fill: '#e0f2fe' }, { label: 'attentives', sub: 'attribut (accord)', fill: '#34d399' }], 'L’attribut du sujet s’accorde toujours avec le sujet.', 'Attribut du sujet');
    if (id === 'f5_imperatif') return this.renderFlowNodes(accent, [{ label: 'Chante !', sub: 'pas de -s', fill: '#facc15' }, { label: 'Radical futur', sub: 'ex. ir-', fill: '#e0f2fe' }, { label: '+ -ais = irais', sub: 'conditionnel', fill: '#34d399' }], 'Conditionnel présent = radical du futur + terminaisons d’imparfait.', 'Impératif & Conditionnel présent');
    if (id === 'pc5_melanges_sep') return this.renderFlowNodes(accent, [{ label: '150 g eau', sub: 'solvant', fill: '#e0f2fe' }, { label: '+ 15 g sucre', sub: 'soluté', fill: '#facc15' }, { label: '165 g solution', sub: 'masse conservée', fill: '#34d399' }], 'La distillation récupère le solvant pur par vaporisation puis condensation.', 'Dissolution & conservation de la masse');
    if (id === 'pc5_lumiere_ombres') return this.renderFlowNodes(accent, [{ label: 'Soleil', sub: 'source', fill: '#facc15' }, { label: 'Lune', sub: 'bloque rayon', fill: '#e0f2fe' }, { label: 'Terre', sub: 'ombre portée', fill: '#34d399' }], 'En milieu homogène, la lumière se propage toujours en ligne droite.', 'Propagation rectiligne & éclipse');
    if (id === 'pc5_securite_elec') return this.renderFlowNodes(accent, [{ label: 'Borne +', sub: 'départ', fill: '#fb7185' }, { label: 'Diode / Fusible', sub: 'sens & sécurité', fill: '#facc15' }, { label: 'Borne −', sub: 'retour', fill: '#34d399' }], 'Un fusible fond en cas de surintensité pour éviter l’incendie.', 'Sens conventionnel & sécurité');
    if (id === 'svt5_muscles') return this.renderFlowNodes(accent, [{ label: 'O₂ + Glucose', sub: 'sang', fill: '#e0f2fe' }, { label: 'Muscle actif', sub: 'mouvement', fill: '#facc15' }, { label: 'CO₂ + Chaleur', sub: 'rejets', fill: '#fb7185' }], 'Le rythme cardiaque accélère pour alimenter les muscles en O₂.', 'Effort musculaire & énergie');
    if (id === 'svt5_geologie') return this.renderFlowNodes(accent, [{ label: 'Érosion', sub: 'eau / gel', fill: '#e0f2fe' }, { label: 'Transport', sub: 'rivières', fill: '#facc15' }, { label: 'Sédimentation', sub: 'roche', fill: '#34d399' }], 'Un risque naturel résulte de la rencontre entre un aléa et un enjeu.', 'Cycle des roches sédimentaires');
    if (id === 'svt5_repro_anim') return this.renderFlowNodes(accent, [{ label: 'Aquatique', sub: 'féc. externe', fill: '#e0f2fe' }, { label: 'Terrestre', sub: 'féc. interne', fill: '#facc15' }, { label: 'Cellule-œuf', sub: 'embryon', fill: '#34d399' }], 'La fécondation interne protège les gamètes du dessèchement.', 'Fécondation externe vs interne');
    if (id === 'hg5_islam') return this.renderTimeline(accent, [{ date: 'VIe s.', label: 'Byzance (Justinien)' }, { date: 'VIIIe–XIIIe', label: 'Bagdad (Sciences)' }, { date: 'Méditerranée', label: 'Échanges' }], 'Byzance & essor du monde musulman', 'Carrefour scientifique et commercial autour de la Méditerranée.');
    if (id === 'hg5_decouvertes') return this.renderTimeline(accent, [{ date: '1492', label: 'Colomb (Amérique)' }, { date: '1498', label: 'Vasco de Gama' }, { date: '1519–22', label: 'Magellan' }], 'Les Grandes Découvertes', 'Caravelle, boussole et astrolabe ouvrent les routes océaniques.');
    if (id === 'hg5_demographie') return this.renderFlowNodes(accent, [{ label: 'Santé', sub: 'esp. de vie', fill: '#e0f2fe' }, { label: 'Éducation', sub: 'scolarisation', fill: '#facc15' }, { label: 'Revenu → IDH', sub: '0 à 1', fill: '#34d399' }], 'L’IDH mesure le développement humain au-delà de la seule richesse.', 'Calcul de l’IDH');
    if (id === 'en5_irreg') return this.renderFlowNodes(accent, [{ label: 'Base', sub: 'see / eat', fill: '#e0f2fe' }, { label: 'Prétérit', sub: 'saw / ate', fill: '#facc15' }, { label: 'Part. passé', sub: 'seen / eaten', fill: '#34d399' }], 'Mémorise toujours les 3 formes ensemble.', 'Verbes irréguliers');
    if (id === 'en5_quantifiers') return this.renderFlowNodes(accent, [{ label: 'MANY', sub: 'pluriel (apples)', fill: '#e0f2fe' }, { label: 'MUCH', sub: 'indénombr. (water)', fill: '#facc15' }, { label: 'SOME / ANY', sub: 'aff. / nég.', fill: '#34d399' }], 'How many friends? · How much water? · No any left.', 'Quantifieurs en anglais');
    if (id === 'en5_past_cont') return this.renderTimeline(accent, [{ date: 'was reading', label: 'action en cours' }, { date: 'WHEN', label: 'interruption' }, { date: 'phone rang', label: 'prétérit simple' }], 'BE + V-ing au passé', 'L’action longue est coupée par une action brève au prétérit.');
    if (id === 't5_table_verite') return this.renderBars(accent, [{ label: '1 entrée', value: 2, top: '2', color: '#e0f2fe' }, { label: '2 entrées', value: 4, top: '4', color: '#facc15' }, { label: '3 entrées', value: 8, top: '8', color: '#60a5fa' }, { label: '4 entrées', value: 16, top: '16', color: '#34d399' }], 'Nombre de lignes (2ⁿ combinaisons)', 'Chaque capteur binaire double le nombre de cas à vérifier.');
    if (id === 't5_capteurs_mesure') return this.renderFlowNodes(accent, [{ label: 'T < 18 °C', sub: 'allumer', fill: '#fb7185' }, { label: 'Zone tampon', sub: 'hystérésis', fill: '#facc15' }, { label: 'T > 20 °C', sub: 'éteindre', fill: '#34d399' }], 'Deux seuils évitent que le thermostat clignote sans arrêt.', 'Seuil & Hystérésis');
    if (id === 't5_conception') return this.renderFlowNodes(accent, [{ label: 'Besoin', sub: 'cahier charges', fill: '#e0f2fe' }, { label: 'CAO / 3D', sub: 'prototype', fill: '#facc15' }, { label: 'Tests', sub: 'amélioration', fill: '#34d399' }], 'Démarche itérative de conception technique.', 'Du besoin au prototype');

    // --- NOUVEAUX CHAPITRES 4e (21 schémas animés) ---
    if (id === 'm4_equations') return this.renderFlowNodes(accent, [{ label: '4x − 7 = 13', sub: 'équation', fill: '#facc15' }, { label: '4x = 20', sub: '+7 aux 2 côtés', fill: '#e0f2fe' }, { label: 'x = 5', sub: '÷4 (vérif. ✔)', fill: '#34d399' }], 'Ce qu’on fait d’un côté de l’égalité, on le fait exactement de l’autre.', 'Résoudre une équation du 1er degré');
    if (id === 'm4_fractions_div') return this.renderFlowNodes(accent, [{ label: '2/3 ÷ 4/9', sub: 'division', fill: '#facc15' }, { label: '2/3 × 9/4', sub: '× inverse', fill: '#e0f2fe' }, { label: '18/12 = 3/2', sub: 'simplifiée', fill: '#34d399' }], 'Diviser par une fraction = multiplier par son inverse.', 'Division de fractions');
    if (id === 'm4_stats') return this.renderBars(accent, [{ label: 'Note 10 (×1)', value: 10, top: '10', color: '#facc15' }, { label: 'Moyenne', value: 14, top: '14', color: '#34d399' }, { label: 'Note 16 (×2)', value: 16, top: '16', color: '#2563eb' }], 'Moyenne pondérée & étendue', 'On multiplie chaque valeur par son coefficient avant de diviser par l’effectif total.');
    if (id === 'f4_voix_passive') return this.renderFlowNodes(accent, [{ label: 'L’élève lit', sub: 'sujet actif', fill: '#e0f2fe' }, { label: 'est lu', sub: 'être + PP', fill: '#facc15' }, { label: 'par l’élève', sub: 'comp. d’agent', fill: '#34d399' }], 'L’auxiliaire « être » garde toujours le même temps que la voix active.', 'Voix active → Voix passive');
    if (id === 'f4_discours_indirect') return this.renderFlowNodes(accent, [{ label: '« Je viens »', sub: 'direct', fill: '#facc15' }, { label: 'Il a dit qu’il', sub: 'intro. passé', fill: '#e0f2fe' }, { label: 'venait', sub: 'imparfait', fill: '#34d399' }], 'Verbe introducteur au passé : présent → imparfait, futur → conditionnel.', 'Discours indirect');
    if (id === 'f4_ironie') return this.renderFlowNodes(accent, [{ label: 'Dit « Bravo »', sub: 'sens littéral', fill: '#facc15' }, { label: 'Antiphrase', sub: 'contraste', fill: '#e0f2fe' }, { label: 'Critique / rire', sub: 'ironie', fill: '#fb7185' }], 'Toujours vérifier la source et distinguer un fait vérifiable d’une opinion.', 'Ironie & esprit critique');
    if (id === 'pc4_reactions') return this.renderFlowNodes(accent, [{ label: 'CH₄ + 2 O₂', sub: 'réactifs', fill: '#facc15' }, { label: 'Combustion', sub: 'réorganisation', fill: '#fb7185' }, { label: 'CO₂ + 2 H₂O', sub: 'produits', fill: '#34d399' }], 'Conservation exacte des atomes et de la masse (Lavoisier).', 'Transformation chimique');
    if (id === 'pc4_tension_intensite') return this.renderFlowNodes(accent, [{ label: 'Série', sub: 'I égale · U +', fill: '#e0f2fe' }, { label: 'Dérivation', sub: 'U égale · I +', fill: '#facc15' }, { label: 'Mesures', sub: 'A (série) / V (dér.)', fill: '#34d399' }], 'Connaître les lois d’additivité et d’unicité évite toute erreur.', 'Lois d’intensité & de tension');
    if (id === 'pc4_optique') return this.renderBars(accent, [{ label: 'Rouge', value: 110, top: 'R', color: '#ef4444' }, { label: 'Vert', value: 110, top: 'V', color: '#22c55e' }, { label: 'Bleu', value: 110, top: 'B', color: '#2563eb' }], 'Synthèse additive (RVB → Blanc)', 'La lumière blanche contient toutes les couleurs du spectre.');
    if (id === 'svt4_structure_terre') return this.renderFlowNodes(accent, [{ label: 'Croûte', sub: 'externe', fill: '#e9e0cc' }, { label: 'Manteau', sub: 'convection', fill: '#facc15' }, { label: 'Noyau', sub: '6 370 km', fill: '#fb7185' }], 'La chaleur interne anime les mouvements des plaques lithosphériques.', 'Structure interne de la Terre');
    if (id === 'svt4_repro_plante') return this.renderFlowNodes(accent, [{ label: 'Étamine', sub: 'pollen ♂', fill: '#facc15' }, { label: 'Pistil', sub: 'ovules ♀', fill: '#fce7f3' }, { label: 'Fruit', sub: 'graines', fill: '#34d399' }], 'Après fécondation, l’ovaire devient le fruit qui protège les graines.', 'Pollinisation des plantes à fleurs');
    if (id === 'svt4_addictions') return this.renderFlowNodes(accent, [{ label: 'Alcool / fatigue', sub: 'synapses', fill: '#fb7185' }, { label: 'Temps réaction ↑', sub: 'ralentissement', fill: '#facc15' }, { label: 'Sommeil 8–9 h', sub: 'mémoire ✔', fill: '#34d399' }], 'Le sommeil consolide la mémoire et protège les neurones.', 'Cerveau, sommeil & risques');
    if (id === 'hg4_lumieres') return this.renderFlowNodes(accent, [{ label: 'Montesquieu', sub: '3 pouvoirs', fill: '#e0f2fe' }, { label: 'Voltaire', sub: 'tolérance', fill: '#facc15' }, { label: 'Rousseau', sub: 'peuple souverain', fill: '#34d399' }], 'Les philosophes des Lumières préparent la Révolution de 1789.', 'Idées des Lumières (XVIIIe)');
    if (id === 'hg4_napoleon') return this.renderTimeline(accent, [{ date: '1799', label: 'Consulat' }, { date: '1804', label: 'Code civil / Sacre' }, { date: '1815', label: 'Waterloo' }], 'Consulat & Premier Empire', 'Création du Code civil, des lycées et des préfets.');
    if (id === 'hg4_tourisme_mig') return this.renderFlowNodes(accent, [{ label: 'Émigration', sub: 'départ', fill: '#e0f2fe' }, { label: 'Flux mondiaux', sub: 'emploi / études', fill: '#facc15' }, { label: 'Immigration', sub: 'accueil', fill: '#34d399' }], 'L’Europe reste la 1re destination touristique mondiale.', 'Mobilités humaines');
    if (id === 'en4_usedto') return this.renderTimeline(accent, [{ date: 'Past habit', label: 'used to + BV' }, { date: 'Negative', label: 'didn’t use to' }, { date: 'Now', label: 'no longer' }], 'Habitudes passées (USED TO)', 'Après « did / didn’t », « use » perd son -d final.');
    if (id === 'en4_superlatif') return this.renderBars(accent, [{ label: 'tall', value: 45, top: 'pos.', color: '#e0f2fe' }, { label: 'taller', value: 80, top: 'comp.', color: '#facc15' }, { label: 'the tallest', value: 115, top: 'superl.', color: '#34d399' }], 'Comparatif vs Superlatif', 'Irréguliers : good → better → the best | bad → worse → the worst.');
    if (id === 'en4_pret_pp') return this.renderTimeline(accent, [{ date: 'in 2022', label: 'went (prétérit)' }, { date: 'since 2022', label: 'have lived' }, { date: 'ever / yet', label: 'present perf.' }], 'Prétérit vs Present Perfect', 'Date passée révolue → prétérit. Lien avec le présent → present perfect.');
    if (id === 't4_demorgan') return this.renderFlowNodes(accent, [{ label: 'NON(A ET B)', sub: 'entrée', fill: '#facc15' }, { label: 'De Morgan', sub: 'inverse ET→OU', fill: '#e0f2fe' }, { label: '!A OU !B', sub: 'équivalent', fill: '#34d399' }], 'Permet de simplifier et vérifier tout circuit logique complexe.', 'Lois de De Morgan');
    if (id === 't4_hexa') return this.renderFlowNodes(accent, [{ label: '1 octet', sub: '8 bits', fill: '#e0f2fe' }, { label: '2 × 4 bits', sub: '00 à FF', fill: '#facc15' }, { label: 'FF₁₆ = 255₁₀', sub: 'couleur #FF0000', fill: '#34d399' }], 'Un chiffre hexadécimal code exactement 4 bits.', 'Binaire ⇄ Hexadécimal');
    if (id === 't4_robot_pid') return this.renderFlowNodes(accent, [{ label: 'Consigne', sub: 'cible', fill: '#facc15' }, { label: 'Erreur', sub: 'cible − mesure', fill: '#fb7185' }, { label: 'Correction', sub: 'moteur', fill: '#e0f2fe' }, { label: 'Capteur', sub: 'retour', fill: '#34d399' }], 'La rétroaction (boucle fermée) rend un robot précis et autonome.', 'Asservissement en boucle fermée');

    // --- NOUVEAUX CHAPITRES 3e (21 schémas animés) ---
    if (id === 'm3_identites') return this.renderFlowNodes(accent, [{ label: '(a + b)²', sub: 'développer', fill: '#facc15' }, { label: 'a² + 2ab + b²', sub: 'double produit', fill: '#e0f2fe' }, { label: 'a² − b²', sub: '(a−b)(a+b)', fill: '#34d399' }], 'N’oublie jamais le double produit 2ab dans (a±b)².', 'Identités remarquables');
    if (id === 'm3_probas') return this.renderBars(accent, [{ label: 'Impossible', value: 10, top: '0', color: '#fb7185' }, { label: 'Pile / Face', value: 55, top: '0,5', color: '#facc15' }, { label: 'Certain', value: 110, top: '1', color: '#34d399' }], 'Échelle des probabilités (0 à 1)', 'La probabilité d’un événement contraire vaut toujours 1 − P(A).');
    if (id === 'm3_arithmetique') return this.renderFlowNodes(accent, [{ label: '60', sub: 'entier', fill: '#facc15' }, { label: '2 × 2 × 3 × 5', sub: 'facteurs premiers', fill: '#e0f2fe' }, { label: 'PGCD(12,18)=6', sub: 'simplifier', fill: '#34d399' }], '1 n’est pas premier ; 2 est le seul nombre premier pair.', 'Nombres premiers & PGCD');
    if (id === 'f3_dictee_pieges') return this.renderFlowNodes(accent, [{ label: 'prudent', sub: '-ent', fill: '#e0f2fe' }, { label: 'prudemment', sub: '-emment', fill: '#facc15' }, { label: 'brillamment', sub: '-amment', fill: '#34d399' }], 'Observe la finale de l’adjectif (-ent ou -ant) pour éviter la faute.', 'Pièges orthographiques du Brevet');
    if (id === 'f3_registres') return this.renderFlowNodes(accent, [{ label: 'Lyrique', sub: 'sentiments', fill: '#fce7f3' }, { label: 'Tragique', sub: 'destin / mort', fill: '#fb7185' }, { label: 'Pathétique', sub: 'pitié', fill: '#facc15' }, { label: 'Polémique', sub: 'débat vif', fill: '#34d399' }], 'Identifie l’émotion ou l’intention par les champs lexicaux.', 'Registres littéraires');
    if (id === 'f3_vocab_grec') return this.renderFlowNodes(accent, [{ label: 'chrono-', sub: 'temps', fill: '#facc15' }, { label: 'bio-', sub: 'vie', fill: '#34d399' }, { label: 'hydro-', sub: 'eau', fill: '#e0f2fe' }, { label: 'poly-', sub: 'plusieurs', fill: '#fce7f3' }], 'Décomposer préfixe + radical révèle le sens des mots savants.', 'Étymologie grecque & latine');
    if (id === 'pc3_atomes_ions') return this.renderFlowNodes(accent, [{ label: 'Atome Na', sub: 'neutre', fill: '#e0f2fe' }, { label: '− 1 électron', sub: 'perte e⁻', fill: '#facc15' }, { label: 'Ion Na⁺', sub: 'charge +', fill: '#34d399' }], 'Seuls les électrons sont gagnés ou perdus lors de la formation d’un ion.', 'Atome & formation des ions');
    if (id === 'pc3_cinetique') return this.renderBars(accent, [{ label: 'v × 1', value: 25, top: 'Ec × 1', color: '#e0f2fe' }, { label: 'v × 2', value: 100, top: 'Ec × 4', color: '#facc15' }, { label: 'v × 3', value: 145, top: 'Ec × 9', color: '#fb7185' }], 'Ec = ½ m v² (effet du carré !)', 'Doubler la vitesse quadruple l’énergie cinétique et la distance de freinage.');
    if (id === 'pc3_signaux_ondes') return this.renderFlowNodes(accent, [{ label: '< 20 Hz', sub: 'infrasons', fill: '#e0f2fe' }, { label: '20 – 20 kHz', sub: 'audible humain', fill: '#34d399' }, { label: '> 20 kHz', sub: 'ultrasons', fill: '#facc15' }], 'L’échographie médicale utilise des ultrasons inaudibles et sans danger.', 'Domaine audible & ultrasons');
    if (id === 'svt3_division') return this.renderFlowNodes(accent, [{ label: 'Cellule (46)', sub: '23 paires', fill: '#facc15' }, { label: 'Mitose → 46+46', sub: 'identiques', fill: '#e0f2fe' }, { label: 'Méiose → 23', sub: 'gamètes', fill: '#34d399' }], 'La fécondation réunit 23 + 23 = 46 chromosomes.', 'Mitose vs Méiose');
    if (id === 'svt3_evolution') return this.renderFlowNodes(accent, [{ label: 'Mutation', sub: 'aléatoire', fill: '#e0f2fe' }, { label: 'Milieu', sub: 'sélection nat.', fill: '#facc15' }, { label: 'Adaptation', sub: 'évolution', fill: '#34d399' }], 'Les individus les mieux adaptés se reproduisent davantage.', 'Sélection naturelle (Darwin)');
    if (id === 'svt3_sante_micro') return this.renderFlowNodes(accent, [{ label: 'Asepsie', sub: 'prévenir (avant)', fill: '#e0f2fe' }, { label: 'Antisepsie', sub: 'désinfecter', fill: '#facc15' }, { label: 'Microbiote', sub: 'bactéries utiles', fill: '#34d399' }], 'Utiliser les antibiotiques uniquement sur prescription contre les bactéries.', 'Hygiène, asepsie & microbiote');
    if (id === 'hg3_decolonisation') return this.renderTimeline(accent, [{ date: '1947', label: 'Inde (Gandhi)' }, { date: '1955', label: 'Bandung' }, { date: '1962', label: 'Algérie (Évian)' }, { date: '1991', label: 'Fin URSS' }], 'Décolonisation & monde multipolaire', 'Émergence des pays non-alignés et fin du monde bipolaire.');
    if (id === 'hg3_5e_republique') return this.renderTimeline(accent, [{ date: '1958', label: 'Constitution Ve' }, { date: '1962', label: 'Suffr. direct' }, { date: '1981', label: 'Alternance' }, { date: '2000', label: 'Quinquennat' }], 'La Ve République (de 1958 à nos jours)', 'Stabilité exécutive et élection présidentielle directe.');
    if (id === 'hg3_france_ue') return this.renderFlowNodes(accent, [{ label: 'Métropoles', sub: 'services 75%', fill: '#e0f2fe' }, { label: 'DROM', sub: '2e ZEE mondiale', fill: '#facc15' }, { label: 'UE (27)', sub: 'Schengen / euro', fill: '#34d399' }], 'La France s’inscrit au cœur de l’Union européenne et des échanges mondiaux.', 'France & Union européenne');
    if (id === 'en3_reported') return this.renderFlowNodes(accent, [{ label: 'am / will / can', sub: 'direct', fill: '#facc15' }, { label: 'He said that…', sub: 'backshift', fill: '#e0f2fe' }, { label: 'was / would / could', sub: 'indirect', fill: '#34d399' }], 'Au discours indirect au passé, les temps reculent d’un cran.', 'Reported Speech');
    if (id === 'en3_wish_regret') return this.renderFlowNodes(accent, [{ label: 'Souhait présent', sub: 'I wish + past', fill: '#facc15' }, { label: 'Regret passé', sub: 'had + PP', fill: '#fb7185' }, { label: 'Changement', sub: 'would + BV', fill: '#34d399' }], 'Ex : I wish I were taller · I wish I had studied.', 'I wish / If only');
    if (id === 'en3_phrasal') return this.renderFlowNodes(accent, [{ label: 'give up', sub: 'abandonner', fill: '#fb7185' }, { label: 'look for', sub: 'chercher', fill: '#facc15' }, { label: 'turn off', sub: 'éteindre', fill: '#e0f2fe' }, { label: 'actually', sub: 'en fait !', fill: '#34d399' }], 'Attention aux faux amis : library = bibliothèque, eventually = finalement.', 'Phrasal verbs & faux amis');
    if (id === 't3_algo_complex') return this.renderBars(accent, [{ label: 'n = 8', value: 18, top: '3 coups', color: '#e0f2fe' }, { label: 'n = 64', value: 42, top: '6 coups', color: '#facc15' }, { label: 'n = 1 024', value: 78, top: '10 coups', color: '#34d399' }], 'Recherche dichotomique (log₂ n)', 'Couper la zone en 2 à chaque étape accélère énormément la recherche.');
    if (id === 't3_web_https') return this.renderFlowNodes(accent, [{ label: 'Client', sub: 'HTML/CSS/JS', fill: '#e0f2fe' }, { label: 'HTTP / API', sub: '200 / 404 JSON', fill: '#facc15' }, { label: 'Serveur', sub: 'données', fill: '#34d399' }], 'Codes clés : 200 OK · 404 Introuvable · 500 Erreur serveur.', 'Architecture Web & API');
    if (id === 't3_cyber_attaque') return this.renderFlowNodes(accent, [{ label: '3 copies', sub: 'original + 2', fill: '#e0f2fe' }, { label: '2 supports', sub: 'disque / cloud', fill: '#facc15' }, { label: '1 hors site', sub: 'anti-ransomware', fill: '#34d399' }], 'La règle 3-2-1 protège tes données contre toute perte ou rançongiciel.', 'Sauvegardes 3-2-1 & cybersécurité');

    // Fallback generic animated diagram (guarantees every future lesson has one too)
    return this.renderFlowNodes(accent, [
      { label: 'Concept', sub: 'comprendre', fill: '#facc15' },
      { label: 'Méthode', sub: 'appliquer', fill: '#e0f2fe' },
      { label: 'Maîtrise', sub: 'réussir', fill: '#34d399' }
    ], chapter.summary || 'Schéma de synthèse du chapitre.', chapter.title);
  }
};
