window.Adilou = window.Adilou || {};

// Unified Collège-style lesson block for EVERY Labo des Inventeurs mission:
// animated SVG diagram + concise key points + formula + 2 concrete real-world applications.
window.Adilou.LabLessons = {
  flowSvg(nodes, title) {
    const gap = 20;
    const boxW = Math.min(138, Math.floor((510 - gap * (nodes.length - 1)) / nodes.length));
    const totalW = nodes.length * boxW + (nodes.length - 1) * gap;
    const startX = Math.round((560 - totalW) / 2);
    const items = nodes.map((n, i) => {
      const x = startX + i * (boxW + gap);
      const arrow = i < nodes.length - 1 ? `
        <path d="M ${x + boxW + 2} 66 L ${x + boxW + gap - 4} 66" stroke="#182230" stroke-width="3" stroke-dasharray="6 4" class="diag-dash"/>
        <polygon points="${x + boxW + gap - 6},60 ${x + boxW + gap + 1},66 ${x + boxW + gap - 6},72" fill="#182230"/>
      ` : '';
      return `
        <g class="diag-step-pulse" style="animation-delay:${(i * 0.4).toFixed(2)}s">
          <rect x="${x}" y="30" width="${boxW}" height="72" rx="13" fill="${n.fill}" stroke="#182230" stroke-width="2.5"/>
          <text x="${x + boxW / 2}" y="61" text-anchor="middle" font-size="13" font-weight="800" fill="#182230">${n.label}</text>
          <text x="${x + boxW / 2}" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${n.sub}</text>
        </g>
        ${arrow}
      `;
    }).join('');
    return `<svg viewBox="0 0 560 132" class="lab-lesson-svg" role="img" aria-label="${title}">${items}</svg>`;
  },

  miniAppSvg(kind, accent, a, b) {
    if (kind === 'bar') {
      return `<svg viewBox="0 0 220 68" class="lab-app-svg" aria-hidden="true">
        <line x1="16" y1="52" x2="204" y2="52" stroke="#182230" stroke-width="2"/>
        <rect x="28" y="28" width="66" height="24" rx="5" fill="#facc15" stroke="#182230" stroke-width="2"/>
        <rect x="122" y="14" width="66" height="38" rx="5" fill="${accent}" stroke="#182230" stroke-width="2"/>
        <text x="61" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${a}</text>
        <text x="155" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${b}</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 220 68" class="lab-app-svg" aria-hidden="true">
      <rect x="14" y="16" width="78" height="32" rx="8" fill="#facc15" stroke="#182230" stroke-width="2"/>
      <text x="53" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${a}</text>
      <line x1="94" y1="32" x2="122" y2="32" stroke="#182230" stroke-width="2.5"/>
      <polygon points="118,26 128,32 118,38" fill="#182230"/>
      <rect x="128" y="16" width="78" height="32" rx="8" fill="#34d399" stroke="#182230" stroke-width="2"/>
      <text x="167" y="36" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${b}</text>
    </svg>`;
  },

  resolve(missionId) {
    const id = String(missionId || '');

    if (id.startsWith('fac_')) {
      return {
        accent: '#f59e0b',
        title: 'Chaîne automatisée & logique de flux',
        points: [
          'Un convoyeur transporte les pièces ; un capteur lit leur type ou couleur sans les abîmer.',
          'Le bloc de tri (aiguillage) applique une règle SI / ALORS pour envoyer chaque pièce vers la bonne sortie.',
          'Les boucles et tapis express réduisent le temps de trajet et les erreurs de production.'
        ],
        formula: 'Entrée → Convoyeur → Capteur → Tri / Usinage → Sortie',
        svg: this.flowSvg([
          { label: 'Entrée', sub: 'pièce brute', fill: '#e0f2fe' },
          { label: 'Capteur', sub: 'détecte type', fill: '#facc15' },
          { label: 'Aiguillage', sub: 'SI / ALORS', fill: '#fce7f3' },
          { label: 'Sortie OK', sub: 'tri validé', fill: '#34d399' }
        ], 'Chaîne automatisée d’usine'),
        apps: [
          { title: 'Tri postal automatique', kind: 'flow', a: 'Code postal', b: 'Bon sac', text: 'Des milliers de colis par heure sont lus par caméra et dirigés vers le bon camion.' },
          { title: 'Usine automobile', kind: 'bar', a: 'Manuel', b: 'Robotisé', text: 'Les bras robotisés soudent et assemblent chaque pièce avec une précision millimétrique.' }
        ]
      };
    }

    if (id.startsWith('elec_lg_')) {
      return {
        accent: '#3b82f6',
        title: 'Portes logiques binaires (ET, OU, XOR, NON)',
        points: [
          'En numérique, tout signal vaut 0 (éteint / faux) ou 1 (allumé / vrai).',
          'ET = 1 si toutes les entrées valent 1. OU = 1 si au moins une vaut 1. XOR = 1 si elles sont différentes.',
          'Une table de vérité vérifie toutes les combinaisons possibles (2ⁿ lignes pour n entrées).'
        ],
        formula: '1 ET 0 = 0  |  1 OU 0 = 1  |  1 XOR 1 = 0  |  NON(0) = 1',
        svg: this.flowSvg([
          { label: 'Entrées A, B', sub: '0 ou 1', fill: '#e0f2fe' },
          { label: 'Porte logique', sub: 'ET / OU / XOR', fill: '#facc15' },
          { label: 'Sortie S', sub: 'décision 0/1', fill: '#34d399' }
        ], 'Portes logiques'),
        apps: [
          { title: 'Alarme de maison', kind: 'flow', a: 'Porte OU Fenêtre', b: 'Sirène', text: 'L’alarme se déclenche dès qu’au moins un capteur s’ouvre pendant le mode activé.' },
          { title: 'Processeur (CPU)', kind: 'bar', a: '1 porte', b: 'Milliards', text: 'Ton téléphone contient des milliards de portes logiques minuscules pour calculer.' }
        ]
      };
    }

    if (id.startsWith('elec_mcu_')) {
      return {
        accent: '#8b5cf6',
        title: 'Microcontrôleur : lire des capteurs & piloter',
        points: [
          'Un microcontrôleur exécute un programme en boucle : il lit les capteurs puis commande les actionneurs.',
          'Les conditions if / else décident quand allumer une LED, activer un buzzer ou tourner un servomoteur.'
        ],
        formula: 'Capteur (distance/temp.) → Code if/else → LED / Servo',
        svg: this.flowSvg([
          { label: 'Capteur', sub: 'mesure réelle', fill: '#e0f2fe' },
          { label: 'Code if/else', sub: 'microcontrôleur', fill: '#facc15' },
          { label: 'Actionneurs', sub: 'LED / servo', fill: '#34d399' }
        ], 'Microcontrôleur'),
        apps: [
          { title: 'Barrière de parking', kind: 'flow', a: 'Distance < seuil', b: 'Servo ouvre', text: 'La barrière se lève automatiquement quand une voiture est détectée.' },
          { title: 'Thermostat intelligent', kind: 'bar', a: 'Froid', b: 'Chauffage ON', text: 'Pilote le chauffage selon la température réelle de la pièce.' }
        ]
      };
    }

    if (id.startsWith('elec_')) {
      return {
        accent: '#2563eb',
        title: 'Circuits électriques, résistance & loi d’Ohm',
        points: [
          'Le courant circule uniquement dans une boucle fermée de la borne + vers la borne −.',
          'Une résistance de 330 Ω freine le courant pour éviter de griller la LED.',
          'Une photorésistance (LDR) voit sa résistance baisser quand la luminosité augmente (électrons plus rapides !).'
        ],
        formula: 'U = R × I   |   I = U ÷ R   |   Plus R ↑, plus le courant I ↓',
        svg: this.flowSvg([
          { label: 'Pile (+ / −)', sub: 'tension U (V)', fill: '#34d399' },
          { label: 'Résistance', sub: 'freine 330 Ω', fill: '#facc15' },
          { label: 'LED / LDR', sub: 'courant I (mA)', fill: '#e0f2fe' }
        ], 'Circuit électrique et loi d’Ohm'),
        apps: [
          { title: 'Éclairage automatique', kind: 'flow', a: 'Nuit (LDR)', b: 'Phare ON', text: 'Les réverbères et phares s’allument seuls grâce à un capteur de lumière.' },
          { title: 'Chargeur sécurisé', kind: 'bar', a: 'Sans R (danger)', b: 'Avec R (sûr)', text: 'Les résistances protègent les composants fragiles de ton smartphone.' }
        ]
      };
    }

    if (id.startsWith('ai_')) {
      return {
        accent: '#7c3aed',
        title: 'Intelligence Artificielle & apprentissage',
        points: [
          'Une IA apprend à partir d’exemples (données) pour généraliser sur de nouveaux cas.',
          'Dans k-NN, la classe est choisie par vote majoritaire des k voisins les plus proches.',
          'Dans un neurone artificiel, l’apprentissage ajuste les poids pour réduire l’erreur.'
        ],
        formula: 'Données → Entraînement → Modèle → Prédiction',
        svg: this.flowSvg([
          { label: 'Données', sub: 'exemples étiquetés', fill: '#e0f2fe' },
          { label: 'Apprentissage', sub: 'ajuste poids / k', fill: '#facc15' },
          { label: 'Prédiction', sub: 'nouveau cas', fill: '#34d399' }
        ], 'Pipeline d’apprentissage IA'),
        apps: [
          { title: 'Reconnaissance d’images', kind: 'flow', a: 'Photo', b: 'Classe détectée', text: 'Permet aux voitures autonomes de repérer un piéton ou un panneau stop.' },
          { title: 'Filtre anti-spam', kind: 'bar', a: 'Messages', b: 'Tri fiable', text: 'Analyse des milliers d’e-mails pour isoler automatiquement les arnaques.' }
        ]
      };
    }

    if (id.startsWith('rov_')) {
      return {
        accent: '#10b981',
        title: 'Robotique autonome & programmation par blocs',
        points: [
          'Un robot suit chaque bloc d’instruction dans l’ordre exact, sans jamais deviner.',
          'Les boucles et conditions (SI obstacle / SI balise) permettent de s’adapter au terrain.',
          'Tester puis corriger un bloc à la fois (débogage) rend la mission fiable.'
        ],
        formula: 'Capteurs / Balises → Algorithme → Moteurs du Rover',
        svg: this.flowSvg([
          { label: '1. Lire', sub: 'capteur / balise', fill: '#e0f2fe' },
          { label: '2. Décider', sub: 'boucle / SI', fill: '#facc15' },
          { label: '3. Avancer', sub: 'moteurs Rover', fill: '#34d399' }
        ], 'Pilotage autonome d’un Rover'),
        apps: [
          { title: 'Perseverance sur Mars', kind: 'flow', a: 'Caméra sol', b: 'Évite rochers', text: 'Comme le délai radio vers Mars est long, le rover doit contourner les dangers seul.' },
          { title: 'Robot aspirateur', kind: 'bar', a: 'Aléatoire', b: 'Guidé capteurs', text: 'Cartographie les murs et obstacles pour nettoyer toute une pièce efficacement.' }
        ]
      };
    }

    // Default: Cyber / Bugs
    return {
      accent: '#ec4899',
      title: 'Cybersécurité, chiffrement & débogage',
      points: [
        'Le chiffrement (César, XOR, TLS) rend un message illisible pour un espion sans la clé secrète.',
        'HTTPS / TLS protège la confidentialité et l’intégrité des données sur Internet.',
        'Toujours croiser les vérifications et garder des mots de passe longs et uniques.'
      ],
      formula: 'Message clair + Clé → Chiffré (illisibles sur le réseau)',
      svg: this.flowSvg([
        { label: 'Message clair', sub: 'ex. BONJOUR', fill: '#e0f2fe' },
        { label: 'Chiffrement', sub: 'clé / XOR / TLS', fill: '#facc15' },
        { label: 'Réseau sûr', sub: 'protégé HTTPS', fill: '#34d399' }
      ], 'Chiffrement et sécurité réseau'),
      apps: [
        { title: 'Cadenas HTTPS', kind: 'flow', a: 'Navigateur', b: 'Tunnel chiffré', text: 'Protège tes identifiants et messages quand tu te connectes à un site.' },
        { title: 'Double authentification', kind: 'bar', a: 'Mot de passe', b: '+ Code 2FA', text: 'Même si un mot de passe fuite, le compte reste verrouillé.' }
      ]
    };
  },

  renderBlock(missionId) {
    const l = this.resolve(missionId);
    if (!l) return '';
    return `
      <details class="lab-lesson-details">
        <summary>📚 Leçon, schéma animé & cas concrets — ${l.title}</summary>
        <div class="lab-lesson-body">
          <div class="lab-lesson-stage">${l.svg}</div>
          <ul class="lab-lesson-pts">
            ${l.points.map(p => `<li>${p}</li>`).join('')}
          </ul>
          <div class="lab-lesson-formula">${l.formula}</div>
          <div class="lab-apps-grid">
            ${l.apps.map(a => `
              <div class="lab-app-card">
                <div class="lab-app-title">${a.title}</div>
                <div class="lab-app-stage">${this.miniAppSvg(a.kind, l.accent, a.a, a.b)}</div>
                <p class="lab-app-text">${a.text}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </details>
    `;
  }
};
