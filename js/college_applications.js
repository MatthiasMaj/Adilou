window.Adilou = window.Adilou || {};

// Real-world concrete applications + clean KidzWeb mini-SVG diagrams
// for Mathématiques, Physique-Chimie and SVT (6e -> 3e).
window.Adilou.CollegeApplications = {
  miniSvg(kind, accent, labelA, labelB) {
    const a = accent || '#2563eb';
    if (kind === 'bar') {
      return `<svg viewBox="0 0 220 74" class="col-app-svg" aria-hidden="true">
        <line x1="18" y1="58" x2="202" y2="58" stroke="#182230" stroke-width="2"/>
        <rect x="28" y="34" width="66" height="24" rx="5" fill="#facc15" stroke="#182230" stroke-width="2"/>
        <rect x="122" y="16" width="66" height="42" rx="5" fill="${a}" stroke="#182230" stroke-width="2"/>
        <text x="61" y="70" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${labelA}</text>
        <text x="155" y="70" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${labelB}</text>
      </svg>`;
    }
    if (kind === 'triangle') {
      return `<svg viewBox="0 0 220 74" class="col-app-svg" aria-hidden="true">
        <polygon points="44,58 176,58 176,16" fill="#e0f2fe" stroke="#182230" stroke-width="2.5"/>
        <rect x="164" y="46" width="12" height="12" fill="none" stroke="#182230" stroke-width="1.8"/>
        <text x="110" y="70" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${labelA}</text>
        <text x="108" y="31" text-anchor="middle" font-size="10" font-weight="800" fill="${a}">${labelB}</text>
      </svg>`;
    }
    if (kind === 'wave') {
      return `<svg viewBox="0 0 220 74" class="col-app-svg" aria-hidden="true">
        <path d="M 16 37 Q 42 10 68 37 T 120 37 T 172 37 T 204 37" fill="none" stroke="${a}" stroke-width="3"/>
        <text x="62" y="66" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${labelA}</text>
        <text x="164" y="66" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${labelB}</text>
      </svg>`;
    }
    if (kind === 'box') {
      return `<svg viewBox="0 0 220 74" class="col-app-svg" aria-hidden="true">
        <rect x="64" y="24" width="66" height="34" fill="#e0f2fe" stroke="#182230" stroke-width="2"/>
        <polygon points="64,24 84,12 150,12 130,24" fill="#facc15" stroke="#182230" stroke-width="2"/>
        <polygon points="130,24 150,12 150,46 130,58" fill="#34d399" stroke="#182230" stroke-width="2"/>
        <text x="110" y="71" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${labelA} · ${labelB}</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 220 74" class="col-app-svg" aria-hidden="true">
      <rect x="16" y="18" width="76" height="34" rx="8" fill="#facc15" stroke="#182230" stroke-width="2"/>
      <text x="54" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${labelA}</text>
      <line x1="94" y1="35" x2="122" y2="35" stroke="#182230" stroke-width="2.5"/>
      <polygon points="118,29 128,35 118,41" fill="#182230"/>
      <rect x="128" y="18" width="76" height="34" rx="8" fill="#34d399" stroke="#182230" stroke-width="2"/>
      <text x="166" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#182230">${labelB}</text>
    </svg>`;
  },

  SPECIFIC: {
    m6_fractions: [
      { title: 'Partager une pizza', kind: 'bar', a: '2/8', b: '5/8', text: 'Si tu manges 2 parts puis 3 parts d’une pizza coupée en 8, tu as mangé 5/8 de la pizza.' },
      { title: 'Recette de crêpes', kind: 'flow', a: '1/2 L lait', b: '500 mL', text: 'En cuisine, les verres doseurs convertissent les fractions (1/4 L, 1/2 L, 3/4 L) en millilitres.' }
    ],
    m6_perimetres: [
      { title: 'Clôturer un jardin', kind: 'box', a: 'Contour', b: 'Périmètre', text: 'Pour acheter du grillage autour d’un terrain de 10 m × 6 m, on calcule son périmètre : 32 m.' },
      { title: 'Poser du carrelage', kind: 'bar', a: 'm² mur', b: 'm² sol', text: 'Pour commander le bon nombre de carreaux ou de pots de peinture, on calcule la surface (aire en m²).' }
    ],
    m6_symetrie: [
      { title: 'Design & logos', kind: 'flow', a: 'Moitié G', b: 'Miroir D', text: 'Les architectes et graphistes utilisent des axes de symétrie pour équilibrer un bâtiment ou un logo.' },
      { title: 'Règles de sport', kind: 'triangle', a: 'Angle tir', b: '90° max', text: 'En billard ou au basket, l’angle de rebond symétrique décide de la trajectoire de la balle.' }
    ],
    m6_decimaux: [
      { title: 'Prix en magasin', kind: 'bar', a: '4,29 €', b: '4,30 €', text: 'Les étiquettes de supermarché utilisent les centièmes pour les centimes (4,3 € = 4,30 €).' },
      { title: 'Chronomètre sportif', kind: 'flow', a: '10,42 s', b: '10,5 s', text: 'En athlétisme ou en natation, les millièmes de seconde départagent les coureurs.' }
    ],
    m6_operations: [
      { title: 'Ticket de caisse', kind: 'flow', a: '3×2 € + 4 €', b: '10 €', text: 'On multiplie d’abord le prix unitaire par la quantité avant d’additionner les autres articles.' },
      { title: 'Répartir des cartes', kind: 'bar', a: 'Quotient', b: 'Reste', text: 'Partager 52 cartes entre 4 ou 5 joueurs est une division euclidienne exacte ou avec reste.' }
    ],
    m6_proportionnalite: [
      { title: 'Adapter une recette', kind: 'bar', a: '2 pers.', b: '6 pers.', text: 'Si une recette est prévue pour 2 personnes, on multiplie chaque ingrédient par 3 pour 6 personnes.' },
      { title: 'Soldes & réductions', kind: 'flow', a: '-25% / ÷4', b: 'Prix net', text: 'En période de soldes, 50% divise le prix par 2 et 25% retire un quart du prix affiché.' }
    ],
    m6_solides: [
      { title: 'Remplir un aquarium', kind: 'box', a: 'L×l×h', b: 'Litres', text: '1 dm³ = 1 litre : connaître le volume du bac permet de savoir combien d’eau y verser.' },
      { title: 'Cartons de déménagement', kind: 'box', a: 'Volume', b: 'Rangement', text: 'On calcule le volume des cartons pour savoir s’ils tiennent dans le coffre d’une voiture.' }
    ],
    m5_relatifs: [
      { title: 'Thermomètre & météo', kind: 'bar', a: '-4 °C', b: '+7 °C', text: 'Si la température passe de -4 °C la nuit à +7 °C le jour, elle a augmenté de 11 °C.' },
      { title: 'Ascenseur & sous-sol', kind: 'flow', a: 'Étage -2', b: 'Étage +3', text: 'Monter de -2 au +3 représente un déplacement de 5 étages.' }
    ],
    m4_pythagore: [
      { title: 'Rampe & skateboard', kind: 'triangle', a: 'Sol 4 m', b: 'Rampe 5 m', text: 'Avec une hauteur de 3 m et une base de 4 m, la rampe mesure exactement √(9+16) = 5 m.' },
      { title: 'Taille d’un écran TV', kind: 'triangle', a: 'Largeur', b: 'Diagonale', text: 'Les pouces d’un écran (ex. 55") se calculent via sa diagonale grâce à Pythagore.' }
    ],
    m3_thales: [
      { title: 'Mesurer un arbre', kind: 'triangle', a: 'Ombre', b: 'Hauteur', text: 'En comparant l’ombre d’un bâton connu et celle d’un arbre, Thalès calcule la hauteur de l’arbre.' },
      { title: 'Perspective & dessin', kind: 'flow', a: 'Plan 1', b: 'Plan 2 //', text: 'Les plans d’architecte et maquettes à l’échelle reposent sur les rapports égaux de Thalès.' }
    ],
    m3_trigo: [
      { title: 'Pente d’une route', kind: 'triangle', a: 'Distance', b: 'Angle α', text: 'Un panneau « pente 10% » utilise la tangente (dénivelé / distance horizontale).' },
      { title: 'Navigation maritime', kind: 'wave', a: 'Cap α', b: 'Position', text: 'Les marins et GPS utilisent cosinus et sinus pour calculer une distance nord/est.' }
    ],
    pc6_circuits: [
      { title: 'Lampe de poche', kind: 'flow', a: 'Pile', b: 'LED', text: 'Le bouton poussoir ferme la boucle électrique pour laisser passer le courant.' },
      { title: 'Guirlande de Noël', kind: 'flow', a: 'Série', b: 'Dérivation', text: 'En dérivation, une ampoule grillée n’éteint pas toute la décoration.' }
    ],
    pc6_mouvement: [
      { title: 'Compteur de vélo', kind: 'bar', a: '20 km', b: '2 h → 10 km/h', text: 'Ton compteur divise en permanence la distance parcourue par le temps écoulé.' },
      { title: 'Trajet en train TGV', kind: 'flow', a: 'Distance', b: 'Durée', text: 'Connaître la vitesse moyenne permet d’estimer l’heure d’arrivée en gare.' }
    ],
    pc6_energie: [
      { title: 'Panneaux sur le toit', kind: 'flow', a: 'Soleil', b: 'Électricité', text: 'Les cellules photovoltaïques convertissent directement la lumière en courant.' },
      { title: 'Freinage de vélo', kind: 'flow', a: 'Vitesse', b: 'Chaleur', text: 'Les patins de frein transforment ton énergie de mouvement en chaleur.' }
    ],
    pc4_ohm: [
      { title: 'Protéger une LED', kind: 'flow', a: 'Résistance', b: 'Courant sûr', text: 'En électronique, une résistance limite le courant pour éviter de griller la LED.' },
      { title: 'Radiateur électrique', kind: 'bar', a: 'Tension U', b: 'Intensité I', text: 'Plus la résistance chauffe sous 230 V, plus la puissance dissipée est importante.' }
    ],
    pc4_lumiere: [
      { title: 'Distance d’un orage', kind: 'wave', a: 'Éclair (0s)', b: 'Tonnerre (3s)', text: 'Compte les secondes entre l’éclair et le bruit : 3 s × 340 m/s ≈ 1 km !' },
      { title: 'Fibre optique', kind: 'wave', a: 'Lumière', b: 'Très haut débit', text: 'Internet arrive chez toi par impulsions lumineuses presque à la vitesse de la lumière.' }
    ],
    pc3_ph: [
      { title: 'Entretien d’une piscine', kind: 'bar', a: 'pH 6,5', b: 'pH 7,2 idéal', text: 'On teste régulièrement le pH de l’eau pour éviter qu’elle irrite les yeux.' },
      { title: 'Sols de jardinage', kind: 'flow', a: 'Acide', b: 'Basique', text: 'Certaines plantes (hortensias) changent même de couleur selon le pH de la terre !' }
    ],
    pc3_energie: [
      { title: 'Facture d’électricité', kind: 'box', a: 'kW × h', b: 'kWh payés', text: 'Ton fournisseur facture l’énergie consommée en kilowattheures (kWh).' },
      { title: 'Batterie smartphone', kind: 'bar', a: 'Puissance', b: 'Autonomie', text: 'Un chargeur rapide augmente la puissance (W) pour réduire le temps de charge.' }
    ],
    pc3_forces: [
      { title: 'Marcher sur la Lune', kind: 'bar', a: 'Terre (600 N)', b: 'Lune (100 N)', text: 'Ta masse (60 kg) ne change pas, mais la gravité lunaire est 6 fois plus faible.' },
      { title: 'Ascenseur & câbles', kind: 'flow', a: 'Poids', b: 'Contrepoids', text: 'Les ingénieurs calculent le poids maximal (N) pour dimensionner les câbles de sécurité.' }
    ],
    svt6_terre: [
      { title: 'Décalage horaire', kind: 'wave', a: 'Paris midi', b: 'New York 6h', text: 'Comme la Terre tourne sur elle-même en 24 h, il ne fait pas jour partout en même temps.' },
      { title: 'Changement de saison', kind: 'flow', a: 'Axe incliné', b: 'Hiver / Été', text: 'En été, les rayons du Soleil arrivent plus droits et réchauffent davantage le sol.' }
    ],
    svt6_plantes: [
      { title: 'Potager & serre', kind: 'flow', a: 'Eau + CO₂', b: 'Récolte', text: 'Les jardiniers exposent les tomates au soleil pour maximiser la photosynthèse.' },
      { title: 'Forêts & climat', kind: 'bar', a: 'CO₂ capté', b: 'O₂ libéré', text: 'Les arbres agissent comme de véritables poumons verts sur la planète.' }
    ],
    svt6_alimentation: [
      { title: 'Boulangerie & pain', kind: 'flow', a: 'Levure', b: 'Mie aérée', text: 'Les levures dégagent des bulles de CO₂ qui font gonfler la pâte avant cuisson.' },
      { title: 'Chaîne du froid', kind: 'bar', a: '25°C (rapide)', b: '4°C (lent)', text: 'Garder les aliments frais à 4 °C freine fortement le développement microbien.' }
    ],
    svt3_immuno: [
      { title: 'Carnet de vaccination', kind: 'flow', a: 'Vaccin', b: 'Mémoire', text: 'Un rappel vaccinal réactive la mémoire immunitaire pour une protection durable.' },
      { title: 'Bon usage des antibio.', kind: 'bar', a: 'Bactérie ✔', b: 'Virus ✘', text: 'Les antibiotiques ne servent à rien contre un rhume ou une grippe virale.' }
    ]
  },

  FALLBACK_BY_SUBJ: {
    maths: (ch) => [
      { title: 'Vie quotidienne & budget', kind: 'bar', a: 'Données', b: 'Calcul', text: `On applique « ${ch.title} » pour estimer un prix, une longueur ou une quantité sans se tromper.` },
      { title: 'Sport, plans & bricolage', kind: 'triangle', a: 'Mesure', b: 'Résultat', text: `Les architectes, sportifs et techniciens utilisent ce concept dès qu’il faut mesurer avec précision.` }
    ],
    pc: (ch) => [
      { title: 'Objets de la maison', kind: 'flow', a: 'Cause', b: 'Effet', text: `« ${ch.title} » explique comment fonctionnent nos appareils du quotidien (éclairage, chauffage, capteurs).` },
      { title: 'Sécurité & énergie', kind: 'wave', a: 'Mesure', b: 'Action', text: `Comprendre ce principe aide à économiser l’énergie et éviter les risques électriques ou chimiques.` }
    ],
    svt: (ch) => [
      { title: 'Santé & corps humain', kind: 'flow', a: 'Mécanisme', b: 'Équilibre', text: `« ${ch.title} » permet de mieux comprendre comment le corps réagit à l’effort, aux repas ou aux microbes.` },
      { title: 'Environnement & planète', kind: 'bar', a: 'Observation', b: 'Protection', text: `Les scientifiques s’appuient sur cette notion pour protéger la biodiversité et le climat.` }
    ]
  },

  getForChapter(chapter, subject) {
    if (!chapter || !subject) return [];
    if (!['maths', 'pc', 'svt'].includes(subject.id)) return [];
    const accent = subject.color || '#2563eb';
    const items = this.SPECIFIC[chapter.id] || this.FALLBACK_BY_SUBJ[subject.id](chapter);
    return items.map(it => ({
      title: it.title,
      text: it.text,
      svg: this.miniSvg(it.kind, accent, it.a, it.b)
    }));
  },

  renderGrid(chapter, subject) {
    const apps = this.getForChapter(chapter, subject);
    if (!apps.length) return '';
    return `
      <div class="col-apps-wrap">
        <div class="col-apps-head">🌍 Cas concrets d’application</div>
        <div class="col-apps-grid">
          ${apps.map(a => `
            <div class="col-app-card">
              <div class="col-app-title">${a.title}</div>
              <div class="col-app-stage">${a.svg}</div>
              <p class="col-app-text">${a.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderCompactToggle(chapter, subject) {
    const apps = this.getForChapter(chapter, subject);
    if (!apps.length) return '';
    return `
      <details class="col-app-details">
        <summary>🌍 Voir les cas concrets d’application (${apps.length} schémas)</summary>
        <div class="col-apps-grid" style="margin-top:10px;">
          ${apps.map(a => `
            <div class="col-app-card">
              <div class="col-app-title">${a.title}</div>
              <div class="col-app-stage">${a.svg}</div>
              <p class="col-app-text">${a.text}</p>
            </div>
          `).join('')}
        </div>
      </details>
    `;
  }
};
