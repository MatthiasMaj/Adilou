window.Adilou = window.Adilou || {};
window.Adilou.CollegeContent = window.Adilou.CollegeContent || {};

window.Adilou.CollegeContent.pc = {
  id: 'pc',
  name: 'Physique-Chimie',
  icon: '⚡',
  color: '#f59e0b',
  lightBg: '#fffbeb',
  desc: 'Matière, électricité, mouvement, atomes, réactions chimiques et énergie.',
  levels: {
    '6e': [
      {
        id: 'pc6_melanges',
        title: 'Mélanges homogènes et hétérogènes',
        summary: 'Séparer les constituants par filtration ou décantation.',
        xpReward: 60,
        sheet: {
          points: [
            'Un mélange homogène ne laisse voir qu’une seule phase à l’œil nu (ex : eau + sel dissous).',
            'Un mélange hétérogène laisse voir plusieurs constituants (ex : eau + sable).',
            'La filtration retient les particules solides en suspension.'
          ],
          formula: 'Filtration → solides insolubles  |  Décantation → séparation par gravité',
          example: 'L’eau boueuse est hétérogène ; filtrée, elle devient limpide.'
        },
        questions: [
          { type: 'mcq', prompt: 'L’eau salée bien dissoute est un mélange :', choices: ['Hétérogène', 'Homogène', 'Gazeux', 'Métallique'], answer: 'Homogène', explain: 'On ne distingue plus le sel à l’œil nu.' },
          { type: 'mcq', prompt: 'Quelle technique sépare le sable de l’eau ?', choices: ['Filtration', 'Fusion', 'Condensation', 'Éclairage'], answer: 'Filtration', explain: 'Le filtre retient le sable et laisse passer l’eau.' },
          { type: 'mcq', prompt: 'L’eau et l’huile forment un mélange :', choices: ['Homogène', 'Hétérogène', 'Pur', 'Solide'], answer: 'Hétérogène', explain: 'Les deux liquides ne sont pas miscibles.' },
          { type: 'mcq', prompt: 'Un corps pur contient :', choices: ['Une seule espèce chimique', 'Deux liquides', 'Au moins 3 éléments', 'Toujours de l’eau'], answer: 'Une seule espèce chimique', explain: 'Ex : eau distillée, dioxygène pur.' }
        ]
      },
      {
        id: 'pc6_circuits',
        title: 'Circuits électriques simples',
        summary: 'Générateur, récepteur, conducteur, isolant et boucle fermée.',
        xpReward: 60,
        sheet: {
          points: [
            'Un circuit électrique fonctionne uniquement s’il forme une boucle fermée contenant un générateur.',
            'Conducteurs : métaux (cuivre, fer, alu). Isolants : plastique, bois sec, verre.'
          ],
          formula: 'Boucle fermée + générateur → le courant circule',
          example: 'Un interrupteur ouvert coupe la boucle : la lampe s’éteint.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel matériau est un conducteur électrique ?', choices: ['Plastique', 'Cuivre', 'Bois sec', 'Verre'], answer: 'Cuivre', explain: 'Les métaux conduisent le courant électrique.' },
          { type: 'mcq', prompt: 'Pour qu’une lampe brille, l’interrupteur doit être :', choices: ['Ouvert', 'Fermé', 'Absent', 'En plastique'], answer: 'Fermé', explain: 'Fermé = la boucle est continue, le courant passe.' },
          { type: 'mcq', prompt: 'Dans un circuit, la pile est le :', choices: ['Récepteur', 'Générateur', 'Isolant', 'Interrupteur'], answer: 'Générateur', explain: 'Elle fournit l’énergie électrique.' },
          { type: 'mcq', prompt: 'La lampe est un :', choices: ['Générateur', 'Récepteur', 'Conducteur isolé', 'Aimant'], answer: 'Récepteur', explain: 'Elle reçoit l’énergie électrique et la transforme en lumière.' }
        ]
      },
      {
        id: 'pc6_mouvement',
        title: 'Mouvement et vitesse',
        summary: 'Trajectoire rectiligne ou circulaire, mouvement uniforme ou accéléré.',
        xpReward: 60,
        sheet: {
          points: [
            'La trajectoire est l’ensemble des positions occupées par un objet au cours du temps.',
            'Mouvement uniforme : vitesse constante. Accéléré : vitesse augmente. Ralenti : vitesse diminue.'
          ],
          formula: 'v = d / t   (vitesse = distance ÷ temps)',
          example: 'Parcourir 100 m en 10 s donne une vitesse de 10 m/s.'
        },
        questions: [
          { type: 'input', prompt: 'Un vélo parcourt 20 km en 2 heures. Quelle est sa vitesse moyenne (km/h) ?', answer: '10', explain: 'v = 20 ÷ 2 = 10 km/h.' },
          { type: 'mcq', prompt: 'La trajectoire d’une aiguille d’horloge est :', choices: ['Rectiligne', 'Circulaire', 'Aléatoire', 'Immobile'], answer: 'Circulaire', explain: 'Son extrémité décrit un cercle.' },
          { type: 'mcq', prompt: 'Un train qui roule toujours à 160 km/h a un mouvement :', choices: ['Accéléré', 'Ralenti', 'Uniforme', 'Nul'], answer: 'Uniforme', explain: 'La vitesse reste constante.' },
          { type: 'input', prompt: 'À 50 km/h, quelle distance (km) parcourt-on en 3 heures ?', answer: '150', explain: 'd = v × t = 50 × 3 = 150 km.' }
        ]
      }
    ],
    '5e': [
      {
        id: 'pc5_etats',
        title: 'Changements d’état de l’eau',
        summary: 'Fusion, solidification, vaporisation et liquéfaction.',
        xpReward: 70,
        sheet: {
          points: [
            'Solide → Liquide : fusion (0°C pour l’eau pure).',
            'Liquide → Gaz : vaporisation (ébullition à 100°C).',
            'La masse ne change jamais lors d’un changement d’état.'
          ],
          formula: 'Solide ⇄ Liquide (0°C)   |   Liquide ⇄ Gaz (100°C)',
          example: 'La buée sur une vitre froide est une liquéfaction de la vapeur d’eau.'
        },
        questions: [
          { type: 'input', prompt: 'À quelle température (°C) bout l’eau pure à pression normale ?', answer: '100', explain: 'L’ébullition de l’eau pure a lieu à 100°C.' },
          { type: 'mcq', prompt: 'Le passage de solide à liquide s’appelle :', choices: ['Fusion', 'Solidification', 'Liquéfaction', 'Vaporisation'], answer: 'Fusion', explain: 'La glace qui fond réalise une fusion.' },
          { type: 'mcq', prompt: 'Pendant un changement d’état, la masse :', choices: ['Augmente', 'Diminue', 'Reste identique', 'Disparaît'], answer: 'Reste identique', explain: 'Le nombre de molécules ne change pas.' },
          { type: 'input', prompt: 'À quelle température (°C) fond la glace d’eau pure ?', answer: '0', explain: 'Fusion/solidification de l’eau pure à 0°C.' }
        ]
      },
      {
        id: 'pc5_masse_vol',
        title: 'Masse et volume',
        summary: 'Convertir kg/g et L/mL, découvrir la masse volumique.',
        xpReward: 70,
        sheet: {
          points: [
            '1 L = 1 000 mL = 1 dm³.',
            '1 L d’eau a une masse d’environ 1 kg (1 000 g).',
            'La masse volumique ρ indique la masse par unité de volume.'
          ],
          formula: 'ρ = m / V',
          example: '200 g d’eau occupent 200 mL → ρ = 1 g/mL.'
        },
        questions: [
          { type: 'input', prompt: 'Combien de grammes pèse 1 L d’eau pure ?', answer: '1000', explain: '1 L d’eau ≈ 1 kg = 1 000 g.' },
          { type: 'input', prompt: 'Combien de millilitres font 0,5 L ?', answer: '500', explain: '0,5 × 1 000 = 500 mL.' },
          { type: 'mcq', prompt: 'Quel instrument mesure un volume de liquide précisément ?', choices: ['Une balance', 'Une éprouvette graduée', 'Un thermomètre', 'Une règle'], answer: 'Une éprouvette graduée', explain: 'La balance mesure la masse, pas le volume.' },
          { type: 'mcq', prompt: 'Si un objet flotte sur l’eau, sa masse volumique est :', choices: ['Plus grande que l’eau', 'Plus petite que l’eau', 'Nulle', 'Infinie'], answer: 'Plus petite que l’eau', explain: 'ρ < 1 g/mL ⇒ il flotte.' }
        ]
      },
      {
        id: 'pc5_serie',
        title: 'Circuits en série et en dérivation',
        summary: 'Comprendre la différence quand une lampe grille.',
        xpReward: 70,
        sheet: {
          points: [
            'En série : une seule boucle. Si une lampe grille, tout s’éteint.',
            'En dérivation : plusieurs boucles. Si une lampe grille, les autres continuent de briller.'
          ],
          formula: 'Série = 1 boucle  |  Dérivation = plusieurs boucles indépendantes',
          example: 'Les prises électriques d’une maison sont branchées en dérivation.'
        },
        questions: [
          { type: 'mcq', prompt: 'Dans un circuit en série, si une lampe grille, l’autre :', choices: ['Brille plus fort', 'S’éteint aussi', 'Reste pareille', 'Explose'], answer: 'S’éteint aussi', explain: 'La boucle unique est ouverte.' },
          { type: 'mcq', prompt: 'Les lampes d’une maison sont branchées :', choices: ['En série', 'En dérivation', 'En court-circuit', 'Sans fil'], answer: 'En dérivation', explain: 'Pour pouvoir les allumer et éteindre indépendamment.' },
          { type: 'mcq', prompt: 'Un court-circuit peut provoquer :', choices: ['Une économie', 'Une surchauffe / incendie', 'Un refroidissement', 'Rien du tout'], answer: 'Une surchauffe / incendie', explain: 'Le courant devient trop intense.' },
          { type: 'mcq', prompt: 'L’unité de l’intensité électrique est :', choices: ['Le Volt (V)', 'L’Ampère (A)', 'Le Watt (W)', 'L’Ohm (Ω)'], answer: 'L’Ampère (A)', explain: 'On la mesure avec un ampèremètre.' }
        ]
      }
    ],
    '4e': [
      {
        id: 'pc4_atomes',
        title: 'Atomes, molécules et air',
        summary: 'Composition de l’air et formules chimiques de base.',
        xpReward: 80,
        sheet: {
          points: [
            'L’air est composé d’environ 78% de diazote (N₂) et 21% de dioxygène (O₂).',
            'Une molécule est un assemblage d’atomes liés ensemble.'
          ],
          formula: 'H₂O (eau)   |   CO₂ (dioxyde de carbone)   |   O₂ (dioxygène)',
          example: 'Dans une molécule d’eau (H₂O), il y a 2 atomes d’hydrogène et 1 d’oxygène.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel gaz est majoritaire dans l’air ?', choices: ['Dioxygène', 'Diazote', 'CO₂', 'Hélium'], answer: 'Diazote', explain: 'Environ 78% de l’air est du diazote (N₂).' },
          { type: 'input', prompt: 'Combien d’atomes au total dans une molécule d’eau (H₂O) ?', answer: '3', explain: '2 atomes H + 1 atome O = 3 atomes.' },
          { type: 'mcq', prompt: 'La formule du dioxyde de carbone est :', choices: ['CO', 'CO₂', 'O₂', 'CH₄'], answer: 'CO₂', explain: '1 carbone + 2 oxygènes.' },
          { type: 'mcq', prompt: 'Le dioxygène représente environ :', choices: ['5% de l’air', '21% de l’air', '50% de l’air', '78% de l’air'], answer: '21% de l’air', explain: 'Environ un cinquième de l’air.' }
        ]
      },
      {
        id: 'pc4_ohm',
        title: 'La loi d’Ohm',
        summary: 'Relier tension U (V), résistance R (Ω) et intensité I (A).',
        xpReward: 80,
        sheet: {
          points: [
            'Plus la résistance R est grande, plus le courant I diminue pour une même tension U.',
            'Unités : U en Volts (V), R en Ohms (Ω), I en Ampères (A).'
          ],
          formula: 'U = R × I   |   I = U / R   |   R = U / I',
          example: 'Si R = 100 Ω et I = 0,2 A, alors U = 100 × 0,2 = 20 V.'
        },
        questions: [
          { type: 'input', prompt: 'Si R = 50 Ω et I = 0,2 A, quelle est la tension U (en V) ?', answer: '10', explain: 'U = R × I = 50 × 0,2 = 10 V.' },
          { type: 'input', prompt: 'Si U = 12 V et R = 4 Ω, quelle est l’intensité I (en A) ?', answer: '3', explain: 'I = U / R = 12 ÷ 4 = 3 A.' },
          { type: 'mcq', prompt: 'L’unité de la résistance électrique est :', choices: ['Volt', 'Ampère', 'Ohm (Ω)', 'Joule'], answer: 'Ohm (Ω)', explain: 'En hommage à Georg Ohm.' },
          { type: 'mcq', prompt: 'La caractéristique U(I) d’une résistance est :', choices: ['Un cercle', 'Une droite passant par l’origine', 'Une parabole', 'Une ligne horizontale'], answer: 'Une droite passant par l’origine', explain: 'U et I sont proportionnels.' }
        ]
      },
      {
        id: 'pc4_lumiere',
        title: 'Vitesse de la lumière et du son',
        summary: 'Pourquoi voit-on l’éclair avant d’entendre le tonnerre ?',
        xpReward: 80,
        sheet: {
          points: [
            'La lumière se propage dans le vide à environ 300 000 km/s.',
            'Le son ne se propage pas dans le vide ; dans l’air, sa vitesse est d’environ 340 m/s.'
          ],
          formula: 'c ≈ 300 000 km/s   |   v(son dans l’air) ≈ 340 m/s',
          example: 'Si on entend le tonnerre 3 s après l’éclair, l’orage est à 3 × 340 ≈ 1 km.'
        },
        questions: [
          { type: 'mcq', prompt: 'Le son peut-il se propager dans le vide spatial ?', choices: ['Oui, très vite', 'Non, il a besoin de matière', 'Seulement le son aigu', 'Oui, à 340 m/s'], answer: 'Non, il a besoin de matière', explain: 'Le son est une vibration mécanique.' },
          { type: 'input', prompt: 'Environ combien de mètres parcourt le son dans l’air en 2 secondes ?', answer: '680', explain: '2 × 340 = 680 m.' },
          { type: 'mcq', prompt: 'La vitesse de la lumière dans le vide est d’environ :', choices: ['340 m/s', '3 000 km/h', '300 000 km/s', '1 000 m/s'], answer: '300 000 km/s', explain: 'C’est la vitesse limite de l’univers.' },
          { type: 'mcq', prompt: 'Une année-lumière mesure :', choices: ['Un temps', 'Une distance', 'Une masse', 'Une vitesse'], answer: 'Une distance', explain: 'La distance parcourue par la lumière en un an.' }
        ]
      }
    ],
    '3e': [
      {
        id: 'pc3_ph',
        title: 'Solutions acides, neutres et basiques (pH)',
        summary: 'Échelle de pH de 0 à 14 et ions H⁺ / OH⁻.',
        xpReward: 90,
        sheet: {
          points: [
            'pH < 7 : solution acide (majorité d’ions H⁺).',
            'pH = 7 : solution neutre (ex : eau pure).',
            'pH > 7 : solution basique (majorité d’ions HO⁻).'
          ],
          formula: '0 ← Acide | 7 Neutre | Basique → 14',
          example: 'Le jus de citron (pH ≈ 2) est acide ; la soude (pH ≈ 13) est basique.'
        },
        questions: [
          { type: 'mcq', prompt: 'Une solution de pH = 3 est :', choices: ['Acide', 'Neutre', 'Basique', 'Pure'], answer: 'Acide', explain: '3 < 7 ⇒ acide.' },
          { type: 'input', prompt: 'Quel est le pH exact de l’eau pure ?', answer: '7', explain: 'Une solution neutre a un pH égal à 7.' },
          { type: 'mcq', prompt: 'Quel ion rend une solution acide ?', choices: ['Na⁺', 'Cl⁻', 'H⁺', 'Cu²⁺'], answer: 'H⁺', explain: 'L’ion hydrogène H⁺ caractérise l’acidité.' },
          { type: 'mcq', prompt: 'Diluer une solution acide avec de l’eau fait :', choices: ['Baisser son pH vers 0', 'Monter son pH vers 7', 'Rester à 0', 'Dépasser 14'], answer: 'Monter son pH vers 7', explain: 'Le pH se rapproche toujours de la neutralité (7).' }
        ]
      },
      {
        id: 'pc3_energie',
        title: 'Puissance et énergie électrique',
        summary: 'Calculer P = U × I et l’énergie E = P × t (Wh, kWh, Joules).',
        xpReward: 90,
        sheet: {
          points: [
            'Puissance électrique en Watts (W) : P = U × I.',
            'Énergie en Joules (J) si P en W et t en secondes ; en kWh si P en kW et t en heures.'
          ],
          formula: 'P = U × I   |   E = P × t',
          example: 'Un appareil de 2 000 W (2 kW) utilisé 3 h consomme 2 × 3 = 6 kWh.'
        },
        questions: [
          { type: 'input', prompt: 'Un appareil fonctionne sous 230 V avec I = 2 A. Quelle est sa puissance (W) ?', answer: '460', explain: 'P = 230 × 2 = 460 W.' },
          { type: 'input', prompt: 'Un radiateur de 2 kW tourne pendant 4 h. Énergie consommée (kWh) ?', answer: '8', explain: 'E = 2 × 4 = 8 kWh.' },
          { type: 'mcq', prompt: 'L’unité légale de l’énergie (SI) est :', choices: ['Le Watt (W)', 'Le Joule (J)', 'Le Volt (V)', 'L’Ampère (A)'], answer: 'Le Joule (J)', explain: '1 Wh = 3 600 J.' },
          { type: 'mcq', prompt: 'Pour l’énergie cinétique d’un objet, si la vitesse double, Ec est :', choices: ['Divisée par 2', 'Doublée', 'Multipliée par 4', 'Inchangée'], answer: 'Multipliée par 4', explain: 'Ec = ½ m v² : la vitesse est au carré.' }
        ]
      },
      {
        id: 'pc3_forces',
        title: 'Poids et gravitation',
        summary: 'Distinguer la masse (en kg) du poids (force en Newtons).',
        xpReward: 90,
        sheet: {
          points: [
            'La masse (m) en kg ne change jamais, même sur la Lune.',
            'Le poids (P) est une force en Newtons (N) qui dépend de la planète.'
          ],
          formula: 'P = m × g   (sur Terre : g ≈ 9,8 N/kg ou ≈ 10 N/kg)',
          example: 'Un élève de 60 kg pèse environ 60 × 10 = 600 N sur Terre.'
        },
        questions: [
          { type: 'input', prompt: 'En prenant g = 10 N/kg, quel est le poids (N) d’un objet de 5 kg ?', answer: '50', explain: 'P = 5 × 10 = 50 N.' },
          { type: 'mcq', prompt: 'Sur la Lune, la masse d’un astronaute :', choices: ['Est divisée par 6', 'Reste la même', 'Est nulle', 'Double'], answer: 'Reste la même', explain: 'Seul le poids (la force d’attraction) diminue.' },
          { type: 'mcq', prompt: 'Quel appareil mesure une force (ou un poids) ?', choices: ['Balance', 'Dynamomètre', 'Thermomètre', 'Voltmètre'], answer: 'Dynamomètre', explain: 'Il mesure des Newtons (N).' },
          { type: 'mcq', prompt: 'La direction du poids est toujours :', choices: ['Horizontale', 'Verticale vers le centre de la Terre', 'Circulaire', 'Aléatoire'], answer: 'Verticale vers le centre de la Terre', explain: 'C’est l’attraction gravitationnelle.' }
        ]
      }
    ]
  }
};

window.Adilou.CollegeContent.svt = {
  id: 'svt',
  name: 'SVT',
  icon: '🧬',
  color: '#10b981',
  lightBg: '#ecfdf5',
  desc: 'Cellule, corps humain, écosystèmes, géologie, génétique et climat.',
  levels: {
    '6e': [
      {
        id: 'svt6_cellule',
        title: 'La cellule, unité du vivant',
        summary: 'Tous les êtres vivants sont formés d’une ou plusieurs cellules.',
        xpReward: 60,
        sheet: {
          points: [
            'Une cellule possède une membrane, un cytoplasme et souvent un noyau.',
            'On distingue les organismes unicellulaires (bactéries) et pluricellulaires (animaux, plantes).'
          ],
          formula: 'Cellule = Membrane + Cytoplasme + (Noyau)',
          example: 'On observe les cellules à l’aide d’un microscope optique.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quelle est l’unité de base de tous les êtres vivants ?', choices: ['Le grain de sable', 'La cellule', 'L’atome de fer', 'La pierre'], answer: 'La cellule', explain: 'Tout être vivant est constitué d’une ou plusieurs cellules.' },
          { type: 'mcq', prompt: 'Quel appareil permet d’observer une cellule ?', choices: ['Un télescope', 'Un microscope', 'Une boussole', 'Une loupe simple'], answer: 'Un microscope', explain: 'Les cellules sont microscopiques.' },
          { type: 'mcq', prompt: 'Un être vivant formé d’une seule cellule est dit :', choices: ['Multicellulaire', 'Unicellulaire', 'Minéral', 'Inerte'], answer: 'Unicellulaire', explain: 'Uni = un seul.' },
          { type: 'mcq', prompt: 'L’enveloppe qui entoure la cellule s’appelle :', choices: ['La membrane', 'Le noyau', 'La sève', 'Le muscle'], answer: 'La membrane', explain: 'La membrane délimite la cellule.' }
        ]
      },
      {
        id: 'svt6_plantes',
        title: 'Besoins des végétaux chlorophylliens',
        summary: 'Eau, sels minéraux, CO₂ et lumière pour la photosynthèse.',
        xpReward: 60,
        sheet: {
          points: [
            'Une plante verte fabrique sa matière organique grâce à la lumière (photosynthèse).',
            'Elle absorbe de l’eau et des sels minéraux par les racines, et du CO₂ par les feuilles.'
          ],
          formula: 'Eau + CO₂ + Lumière → Matière organique + O₂',
          example: 'Sans lumière, une plante verte jaunit et ne peut plus fabriquer de sucre.'
        },
        questions: [
          { type: 'mcq', prompt: 'Par quel organe la plante absorbe-t-elle l’eau du sol ?', choices: ['Les fleurs', 'Les racines', 'L’écorce', 'Les graines'], answer: 'Les racines', explain: 'Les poils absorbants des racines captent eau et sels minéraux.' },
          { type: 'mcq', prompt: 'Quel gaz la plante absorbe-t-elle à la lumière ?', choices: ['CO₂', 'Diazote', 'Hélium', 'Chlore'], answer: 'CO₂', explain: 'Elle capte le dioxyde de carbone.' },
          { type: 'mcq', prompt: 'Quel gaz la plante rejette-t-elle grâce à la photosynthèse ?', choices: ['Dioxygène (O₂)', 'Méthane', 'Fumée', 'Argon'], answer: 'Dioxygène (O₂)', explain: 'Indispensable à la respiration animale.' },
          { type: 'mcq', prompt: 'De quelle source d’énergie les plantes vertes ont-elles besoin ?', choices: ['Électricité', 'Lumière', 'Vent', 'Pétrole'], answer: 'Lumière', explain: 'Captée par la chlorophylle.' }
        ]
      },
      {
        id: 'svt6_ecosysteme',
        title: 'Écosystèmes et chaînes alimentaires',
        summary: 'Producteurs, consommateurs et décomposeurs.',
        xpReward: 60,
        sheet: {
          points: [
            'Un écosystème réunit un milieu de vie et l’ensemble des êtres vivants qui l’habitent.',
            'La chaîne alimentaire commence toujours par un producteur primaire (végétal).'
          ],
          formula: 'Végétal (producteur) → Herbivore → Carnivore → Décomposeurs',
          example: 'Herbe → Lapin → Renard.'
        },
        questions: [
          { type: 'mcq', prompt: 'Par quoi commence une chaîne alimentaire ?', choices: ['Un carnivore', 'Un végétal (producteur)', 'Un champignon', 'Un nuage'], answer: 'Un végétal (producteur)', explain: 'Les végétaux fabriquent la matière organique.' },
          { type: 'mcq', prompt: 'Qui recycle les feuilles mortes en humus ?', choices: ['Les décomposeurs', 'Les aigles', 'Les poissons', 'Les nuages'], answer: 'Les décomposeurs', explain: 'Vers de terre, bactéries, champignons...' },
          { type: 'mcq', prompt: 'Une espèce qui mange plantes ET animaux est :', choices: ['Herbivore', 'Carnivore', 'Omnivore', 'Décomposeur'], answer: 'Omnivore', explain: 'Ex : l’humain, le sanglier.' },
          { type: 'mcq', prompt: 'La biodiversité désigne :', choices: ['La diversité des êtres vivants', 'La quantité de pluie', 'Le nombre de voitures', 'La taille des arbres'], answer: 'La diversité des êtres vivants', explain: 'Écosystèmes, espèces et diversité génétique.' }
        ]
      }
    ],
    '5e': [
      {
        id: 'svt5_respi',
        title: 'Respiration et circulation sanguine',
        summary: 'Alvéoles pulmonaires, cœur et transport du dioxygène.',
        xpReward: 70,
        sheet: {
          points: [
            'Dans les poumons, l’O₂ passe de l’air alvéolaire vers le sang.',
            'Le cœur est un muscle qui pompe le sang en continu vers tous les organes.'
          ],
          formula: 'Artères : cœur → organes   |   Veines : organes → cœur',
          example: 'Pendant un effort, le rythme cardiaque et respiratoire augmentent.'
        },
        questions: [
          { type: 'mcq', prompt: 'Où se font les échanges entre l’air et le sang ?', choices: ['Dans l’estomac', 'Dans les alvéoles pulmonaires', 'Dans les os', 'Dans le cerveau'], answer: 'Dans les alvéoles pulmonaires', explain: 'Leur paroi est très fine et riche en capillaires.' },
          { type: 'mcq', prompt: 'Les vaisseaux qui partent du cœur vers les organes sont :', choices: ['Les veines', 'Les artères', 'Les nerfs', 'Les tendons'], answer: 'Les artères', explain: 'Artères = départ du cœur.' },
          { type: 'mcq', prompt: 'Quel gaz est rejeté lors de l’expiration ?', choices: ['CO₂', 'Diazote pur', 'Oxygène pur', 'Hélium'], answer: 'CO₂', explain: 'Déchet produit par le fonctionnement des organes.' },
          { type: 'mcq', prompt: 'Pendant un effort physique, la fréquence cardiaque :', choices: ['Diminue', 'Augmente', 'S’arrête', 'Reste fixe'], answer: 'Augmente', explain: 'Pour apporter plus vite O₂ et nutriments aux muscles.' }
        ]
      },
      {
        id: 'svt5_digestion',
        title: 'Digestion et nutriments',
        summary: 'Transformation des aliments et absorption intestinale.',
        xpReward: 70,
        sheet: {
          points: [
            'La digestion combine action mécanique (mastication, brassage) et chimique (enzymes).',
            'Les nutriments passent dans le sang au niveau de l’intestin grêle.'
          ],
          formula: 'Aliments → Enzymes → Nutriments → Sang (intestin grêle)',
          example: 'Les villosités intestinales augmentent énormément la surface d’absorption.'
        },
        questions: [
          { type: 'mcq', prompt: 'Où les nutriments passent-ils dans le sang ?', choices: ['Bouche', 'Estomac', 'Intestin grêle', 'Poumons'], answer: 'Intestin grêle', explain: 'Il est très long et couvert de villosités.' },
          { type: 'mcq', prompt: 'Qui découpe chimiquement les aliments en nutriments ?', choices: ['Les dents', 'Les enzymes digestives', 'Les os', 'Les poumons'], answer: 'Les enzymes digestives', explain: 'Présentes dans la salive, le suc gastrique et pancréatique.' },
          { type: 'mcq', prompt: 'Le trajet correct des aliments est :', choices: ['Bouche → Estomac → Œsophage', 'Bouche → Œsophage → Estomac → Intestin', 'Estomac → Bouche', 'Intestin → Œsophage'], answer: 'Bouche → Œsophage → Estomac → Intestin', explain: 'C’est l’ordre du tube digestif.' },
          { type: 'mcq', prompt: 'Le foie et le pancréas sont des glandes qui :', choices: ['Pompent le sang', 'Produisent des sucs digestifs', 'Filtrent l’air', 'Commandent les muscles'], answer: 'Produisent des sucs digestifs', explain: 'Les aliments n’entrent pas à l’intérieur de ces organes.' }
        ]
      },
      {
        id: 'svt5_meteo',
        title: 'Météo et climat',
        summary: 'Différence entre temps qu’il fait (court terme) et climat (moyenne 30 ans).',
        xpReward: 70,
        sheet: {
          points: [
            'La météo décrit l’atmosphère à un instant donné (heures/jours).',
            'Le climat est la moyenne des phénomènes météo sur au moins 30 ans.'
          ],
          formula: 'Météo = court terme  |  Climat = long terme (≥ 30 ans)',
          example: 'Une journée froide en hiver est de la météo, pas la preuve contre le réchauffement climatique.'
        },
        questions: [
          { type: 'mcq', prompt: 'Le climat s’étudie sur une durée minimale d’environ :', choices: ['2 jours', '1 mois', '30 ans', '1 semaine'], answer: '30 ans', explain: 'On calcule des moyennes sur au moins trois décennies.' },
          { type: 'mcq', prompt: 'La pluie prévue demain après-midi relève de :', choices: ['La météo', 'La géologie', 'La génétique', 'L’astronomie'], answer: 'La météo', explain: 'Phénomène local et à court terme.' },
          { type: 'mcq', prompt: 'L’effet de serre est dû à des gaz comme :', choices: ['CO₂ et méthane', 'O₂ seul', 'Argon seul', 'Fer'], answer: 'CO₂ et méthane', explain: 'Ils retiennent une partie de la chaleur rayonnée par la Terre.' },
          { type: 'mcq', prompt: 'Quelle source d’énergie est renouvelable ?', choices: ['Charbon', 'Pétrole', 'Éolien', 'Gaz naturel'], answer: 'Éolien', explain: 'Le vent se renouvelle naturellement.' }
        ]
      }
    ],
    '4e': [
      {
        id: 'svt4_tectonique',
        title: 'Séismes, volcans et plaques',
        summary: 'Tectonique des plaques et origine des séismes.',
        xpReward: 80,
        sheet: {
          points: [
            'La surface de la Terre est découpée en une douzaine de plaques lithosphériques mobiles.',
            'Un séisme résulte de la rupture brutale de roches le long d’une faille.'
          ],
          formula: 'Foyer (profondeur) → Épicentre (en surface à la verticale)',
          example: 'On mesure les ondes sismiques avec un sismographe.'
        },
        questions: [
          { type: 'mcq', prompt: 'Le point en surface juste au-dessus du foyer s’appelle :', choices: ['L’épicentre', 'La faille', 'Le cratère', 'Le manteau'], answer: 'L’épicentre', explain: 'C’est là que les secousses sont les plus fortes.' },
          { type: 'mcq', prompt: 'Quel instrument enregistre les séismes ?', choices: ['Sismographe', 'Baromètre', 'Microscope', 'Thermomètre'], answer: 'Sismographe', explain: 'Il produit un sismogramme.' },
          { type: 'mcq', prompt: 'Où se situent la majorité des volcans et séismes ?', choices: ['Au centre des plaques', 'Aux limites des plaques', 'Au pôle Nord uniquement', 'Dans le ciel'], answer: 'Aux limites des plaques', explain: 'Là où les plaques s’écartent ou se rapprochent.' },
          { type: 'mcq', prompt: 'La vitesse des plaques tectoniques est de l’ordre de :', choices: ['Quelques cm/an', '100 km/h', '10 m/s', '1 km/jour'], answer: 'Quelques cm/an', explain: 'Environ la vitesse de pousse des ongles.' }
        ]
      },
      {
        id: 'svt4_nerveux',
        title: 'Le système nerveux',
        summary: 'Récepteurs sensoriels, nerfs, cerveau et muscles.',
        xpReward: 80,
        sheet: {
          points: [
            'Un stimulus est capté par un organe sensoriel (œil, peau, oreille).',
            'Le message nerveux circule dans les nerfs sensitifs vers le cerveau, puis dans les nerfs moteurs vers les muscles.'
          ],
          formula: 'Stimulus → Récepteur → Cerveau → Muscle (action)',
          example: 'Le sommeil et l’absence de substances addictives protègent les neurones.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel organe traite les informations sensorielles et commande le mouvement ?', choices: ['Le cerveau', 'L’estomac', 'Le foie', 'Le rein'], answer: 'Le cerveau', explain: 'Centre nerveux de commande.' },
          { type: 'mcq', prompt: 'Les cellules du système nerveux s’appellent :', choices: ['Hématies', 'Neurones', 'Plaquettes', 'Globules blancs'], answer: 'Neurones', explain: 'Ils communiquent par messages électriques et chimiques.' },
          { type: 'mcq', prompt: 'Un nerf qui transmet l’ordre vers un muscle est :', choices: ['Sensitif', 'Moteur', 'Digestif', 'Respiratoire'], answer: 'Moteur', explain: 'Il commande la contraction musculaire.' },
          { type: 'mcq', prompt: 'La zone de communication entre deux neurones est :', choices: ['La synapse', 'La membrane cellulaire', 'Le tendon', 'L’artère'], answer: 'La synapse', explain: 'Le message y passe grâce à des neurotransmetteurs.' }
        ]
      },
      {
        id: 'svt4_repro',
        title: 'Reproduction et hormones',
        summary: 'Puberté, cycle et rôle des hormones.',
        xpReward: 80,
        sheet: {
          points: [
            'À la puberté, des hormones déclenchent la maturation des organes reproducteurs.',
            'La fécondation est la fusion d’un spermatozoïde et d’un ovule → cellule-œuf.'
          ],
          formula: 'Gamète mâle + Gamète femelle → Cellule-œuf',
          example: 'Les hormones circulent dans le sang et agissent sur des organes cibles.'
        },
        questions: [
          { type: 'mcq', prompt: 'Comment circulent les hormones dans le corps ?', choices: ['Par l’air', 'Par le sang', 'Par les os', 'Par la peau'], answer: 'Par le sang', explain: 'Ce sont des messagers chimiques transportés par le sang.' },
          { type: 'mcq', prompt: 'Le résultat de la fécondation est :', choices: ['Un nerf', 'La cellule-œuf', 'Une alvéole', 'Un muscle'], answer: 'La cellule-œuf', explain: 'Qui se divise ensuite pour former un embryon.' },
          { type: 'mcq', prompt: 'Quel organe produit les spermatozoïdes ?', choices: ['Le cerveau', 'Les testicules', 'Les poumons', 'Les reins'], answer: 'Les testicules', explain: 'En continu à partir de la puberté.' },
          { type: 'mcq', prompt: 'Quelle méthode protège à la fois d’une grossesse et des IST ?', choices: ['La pilule', 'Le préservatif', 'Le calendrier', 'Aucune'], answer: 'Le préservatif', explain: 'Seule protection barrière contre les IST.' }
        ]
      }
    ],
    '3e': [
      {
        id: 'svt3_adn',
        title: 'ADN, chromosomes et génétique',
        summary: 'Localisation de l’information génétique et 46 chromosomes humains.',
        xpReward: 90,
        sheet: {
          points: [
            'L’information génétique (ADN) est contenue dans le noyau de chaque cellule.',
            'L’espèce humaine possède 46 chromosomes (23 paires).'
          ],
          formula: 'Cellule → Noyau → 46 Chromosomes (23 paires) → ADN → Gènes',
          example: 'Un gène peut exister sous différentes versions appelées allèles.'
        },
        questions: [
          { type: 'input', prompt: 'Combien de chromosomes possède une cellule humaine ordinaire ?', answer: '46', explain: '23 paires = 46 chromosomes.' },
          { type: 'mcq', prompt: 'Où se trouve l’ADN dans une cellule humaine ?', choices: ['Dans le noyau', 'Dans la membrane', 'Hors de la cellule', 'Dans les os seulement'], answer: 'Dans le noyau', explain: 'Porté par les chromosomes.' },
          { type: 'mcq', prompt: 'Les différentes versions d’un même gène s’appellent :', choices: ['Allèles', 'Neurones', 'Globules', 'Plaques'], answer: 'Allèles', explain: 'Ex : allèle A, B ou O pour le groupe sanguin.' },
          { type: 'mcq', prompt: 'La 23e paire de chromosomes détermine :', choices: ['La taille', 'Le sexe biologique (XX ou XY)', 'La couleur des yeux', 'Le groupe sanguin'], answer: 'Le sexe biologique (XX ou XY)', explain: 'XX pour femme, XY pour homme.' }
        ]
      },
      {
        id: 'svt3_immuno',
        title: 'Système immunitaire et vaccins',
        summary: 'Globules blancs, anticorps et mémoire immunitaire.',
        xpReward: 90,
        sheet: {
          points: [
            'Les leucocytes (globules blancs) défendent l’organisme contre les microbes.',
            'Les anticorps neutralisent des antigènes spécifiques.',
            'Un vaccin prépare la mémoire immunitaire sans provoquer la maladie.'
          ],
          formula: 'Vaccin → Mémoire immunitaire → Réponse rapide en cas d’infection',
          example: 'Les antibiotiques agissent uniquement sur les bactéries, jamais sur les virus.'
        },
        questions: [
          { type: 'mcq', prompt: 'Contre quoi agissent les antibiotiques ?', choices: ['Les virus', 'Les bactéries', 'Les allergies', 'La fatigue'], answer: 'Les bactéries', explain: 'Ils sont totalement inefficaces contre la grippe ou les rhumes viraux.' },
          { type: 'mcq', prompt: 'Quelles cellules fabriquent les anticorps ?', choices: ['Globules rouges', 'Lymphocytes (globules blancs)', 'Neurones', 'Cellules osseuses'], answer: 'Lymphocytes (globules blancs)', explain: 'Chaque anticorps est spécifique d’un antigène.' },
          { type: 'mcq', prompt: 'À quoi sert la vaccination ?', choices: ['À créer une mémoire immunitaire', 'À guérir une fracture', 'À remplacer le sang', 'À tuer les virus instantanément'], answer: 'À créer une mémoire immunitaire', explain: 'L’organisme réagit beaucoup plus vite ensuite.' },
          { type: 'mcq', prompt: 'La phagocytose est une défense :', choices: ['Rapide et non spécifique', 'Lente et spécifique', 'Uniquement virale', 'Inexistante'], answer: 'Rapide et non spécifique', explain: 'Les phagocytes avalent et digèrent les microbes.' }
        ]
      },
      {
        id: 'svt3_climat',
        title: 'Écosystèmes et changement climatique',
        summary: 'Activités humaines, CO₂ et solutions de transition.',
        xpReward: 90,
        sheet: {
          points: [
            'La combustion des énergies fossiles (charbon, pétrole, gaz) libère du CO₂ supplémentaire.',
            'Le réchauffement actuel modifie les écosystèmes, la banquise et le niveau des océans.'
          ],
          formula: 'Énergies fossiles ↑ → Effet de serre ↑ → Température moyenne ↑',
          example: 'Réduire la consommation, isoler et développer les renouvelables limitent les émissions.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quelle activité rejette le plus de CO₂ ?', choices: ['La photosynthèse', 'Les énergies fossiles', 'Le vent', 'La marée'], answer: 'Les énergies fossiles', explain: 'Charbon, pétrole et gaz brûlés libèrent du carbone stocké.' },
          { type: 'mcq', prompt: 'Les océans absorbent une partie du CO₂, ce qui provoque :', choices: ['Leur gel immédiat', 'Leur acidification', 'Leur disparition', 'Leur ébullition'], answer: 'Leur acidification', explain: 'Ce qui fragilise les coraux et coquillages.' },
          { type: 'mcq', prompt: 'Les forêts jouent le rôle de :', choices: ['Puits de carbone', 'Sources de pétrole', 'Volcans', 'Isolants électriques'], answer: 'Puits de carbone', explain: 'Les arbres absorbent le CO₂ en grandissant.' },
          { type: 'mcq', prompt: 'La fonte des glaces continentales (glaciers) fait :', choices: ['Baisser les océans', 'Monter le niveau marin', 'Disparaître l’air', 'Rien'], answer: 'Monter le niveau marin', explain: 'Elle ajoute de l’eau douce dans les océans.' }
        ]
      }
    ]
  }
};
