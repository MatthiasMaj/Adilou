window.Adilou = window.Adilou || {};
window.Adilou.CollegeContent = window.Adilou.CollegeContent || {};

// Expansion complète 5e (3 nouveaux chapitres par matière → 6/matière = 42 chapitres en 5e)
(function () {
  function append5e(subjectId, chapters) {
    const subj = window.Adilou.CollegeContent[subjectId];
    if (!subj || !subj.levels || !Array.isArray(subj.levels['5e'])) return;
    const existing = new Set(subj.levels['5e'].map(c => c.id));
    chapters.forEach(ch => { if (!existing.has(ch.id)) subj.levels['5e'].push(ch); });
  }

  append5e('maths', [
    {
      id: 'm5_fractions_ops',
      title: 'Addition et multiplication de fractions',
      summary: 'Réduire au même dénominateur, additionner et multiplier deux fractions irréductibles.',
      xpReward: 75,
      sheet: {
        points: [
          'Pour additionner deux fractions de dénominateurs différents, on les réduit d’abord au même dénominateur.',
          'Pour multiplier deux fractions, on multiplie numérateurs entre eux et dénominateurs entre eux.'
        ],
        formula: 'a/b + c/d = (ad + bc) / bd   |   (a/b) × (c/d) = (ac) / (bd)',
        example: '1/2 + 1/3 = 3/6 + 2/6 = 5/6. Et (2/3) × (3/5) = 6/15 = 2/5.'
      },
      questions: [
        { type: 'input', prompt: 'Calcule et simplifie : 1/2 + 1/4 (forme a/b).', answer: '3/4', explain: '2/4 + 1/4 = 3/4.' },
        { type: 'input', prompt: 'Calcule et simplifie : 2/3 + 1/6 (forme a/b).', answer: '5/6', explain: '4/6 + 1/6 = 5/6.' },
        { type: 'input', prompt: 'Calcule et simplifie : (2/3) × (3/4) (forme a/b).', answer: '1/2', explain: '6/12 = 1/2.' },
        { type: 'input', prompt: 'Calcule et simplifie : 5/6 − 1/3 (forme a/b).', answer: '1/2', explain: '5/6 − 2/6 = 3/6 = 1/2.' },
        { type: 'mcq', prompt: 'Quelle fraction est irréductible ?', choices: ['4/6', '6/9', '5/7', '8/12'], answer: '5/7', explain: '5 et 7 n’ont que 1 comme diviseur commun.' },
        { type: 'input', prompt: 'Calcule : (3/5) × 10.', answer: '6', explain: '30 ÷ 5 = 6.' }
      ]
    },
    {
      id: 'm5_priorites',
      title: 'Enchaînement d’opérations et distributivité',
      summary: 'Parenthèses imbriquées, priorités strictes et factorisation simple.',
      xpReward: 75,
      sheet: {
        points: [
          'En présence de parenthèses imbriquées, on commence toujours par les parenthèses intérieures.',
          'Sans parenthèses, multiplications et divisions sont prioritaires sur additions et soustractions.'
        ],
        formula: 'k(a + b) = ka + kb   |   k(a − b) = ka − kb',
        example: '18 − [2 × (3 + 4)] = 18 − [2 × 7] = 18 − 14 = 4.'
      },
      questions: [
        { type: 'input', prompt: 'Calcule : 20 − 3 × (2 + 4)', answer: '2', explain: '2+4=6, 3×6=18, 20−18=2.' },
        { type: 'input', prompt: 'Calcule astucieusement : 7 × 13 + 7 × 7', answer: '140', explain: '7 × (13 + 7) = 7 × 20 = 140.' },
        { type: 'input', prompt: 'Calcule : 2 × [15 − (4 + 3)]', answer: '16', explain: '4+3=7, 15−7=8, 2×8=16.' },
        { type: 'input', prompt: 'Calcule : 24 ÷ 6 + 5 × 2', answer: '14', explain: '4 + 10 = 14.' },
        { type: 'input', prompt: 'Calcule : 9 × 102 (mentalement)', answer: '918', explain: '9 × (100 + 2) = 900 + 18 = 918.' },
        { type: 'input', prompt: 'Calcule : (18 − 6) ÷ (2 + 1)', answer: '4', explain: '12 ÷ 3 = 4.' }
      ]
    },
    {
      id: 'm5_sym_centrale',
      title: 'Symétrie centrale et parallélogrammes',
      summary: 'Demi-tour (180°) autour d’un point et propriétés des diagonales du parallélogramme.',
      xpReward: 75,
      sheet: {
        points: [
          'La symétrie centrale de centre O correspond à un demi-tour (180°) autour de O.',
          'Dans un parallélogramme, les côtés opposés sont parallèles et de même longueur, et les diagonales se coupent en leur milieu.'
        ],
        formula: 'A’ symétrique de A par rapport à O ⇔ O est le milieu de [AA’]',
        example: 'Un rectangle, un losange et un carré sont tous des parallélogrammes particuliers.'
      },
      questions: [
        { type: 'input', prompt: 'Une symétrie centrale correspond à une rotation de combien de degrés ?', answer: '180', explain: 'Un demi-tour = 180°.' },
        { type: 'mcq', prompt: 'Dans tout parallélogramme, les diagonales :', choices: ['Sont toujours égales', 'Se coupent en leur milieu', 'Sont toujours perpendiculaires', 'Ne se coupent jamais'], answer: 'Se coupent en leur milieu', explain: 'Propriété caractéristique.' },
        { type: 'mcq', prompt: 'Un parallélogramme ayant un angle droit est :', choices: ['Un rectangle', 'Un trapèze', 'Un triangle', 'Un disque'], answer: 'Un rectangle', explain: 'Les 4 angles deviennent droits.' },
        { type: 'mcq', prompt: 'Un parallélogramme ayant 2 côtés consécutifs égaux est :', choices: ['Un losange', 'Un pentagone', 'Un cercle', 'Un cube'], answer: 'Un losange', explain: 'Les 4 côtés ont alors la même longueur.' },
        { type: 'mcq', prompt: 'La symétrie centrale conserve :', choices: ['Longueurs, angles, parallélisme et aires', 'Rien', 'Seulement les longueurs', 'Seulement les angles'], answer: 'Longueurs, angles, parallélisme et aires', explain: 'Toute droite a pour image une droite parallèle.' },
        { type: 'input', prompt: 'Périmètre (cm) d’un parallélogramme de côtés 7 cm et 4 cm ?', answer: '22', explain: '2 × (7 + 4) = 22 cm.' }
      ]
    }
  ]);

  append5e('francais', [
    {
      id: 'f5_cc',
      title: 'Compléments circonstanciels (CCT, CCL, CCM)',
      summary: 'Distinguer lieu, temps, manière, cause et savoir déplacer/supprimer un CC.',
      xpReward: 75,
      sheet: {
        points: [
          'Un complément circonstanciel (CC) apporte des précisions (temps, lieu, manière, cause) et peut généralement être déplacé ou supprimé.',
          'Il complète toute la phrase, contrairement aux COD/COI essentiels au verbe.'
        ],
        formula: 'Quand ? → CCT  |  Où ? → CCL  |  Comment ? → CCM  |  Pourquoi ? → CC cause',
        example: '« Ce matin (CCT), dans le parc (CCL), il court avec joie (CCM). »'
      },
      questions: [
        { type: 'mcq', prompt: 'Dans « À l’aube, les marins partirent », « À l’aube » est :', choices: ['CCT', 'CCL', 'CCM', 'COD'], answer: 'CCT', explain: 'Répond à « quand ? ».' },
        { type: 'mcq', prompt: 'Dans « Elle répond avec calme », « avec calme » est :', choices: ['CCM', 'CCT', 'CCL', 'Sujet'], answer: 'CCM', explain: 'Répond à « comment ? ».' },
        { type: 'mcq', prompt: 'Quel critère identifie un complément circonstanciel ?', choices: ['Déplaçable et supprimable', 'Jamais supprimable', 'Toujours un verbe', 'Toujours au pluriel'], answer: 'Déplaçable et supprimable', explain: 'Facultatif grammaticalement.' },
        { type: 'mcq', prompt: 'Dans « Il tremble de froid », « de froid » exprime :', choices: ['La cause', 'Le lieu', 'Le temps', 'Le but'], answer: 'La cause', explain: 'Pourquoi tremble-t-il ? À cause du froid.' },
        { type: 'mcq', prompt: 'Dans « Sous le pont coule la rivière », « Sous le pont » est :', choices: ['CCL', 'CCT', 'COI', 'COD'], answer: 'CCL', explain: 'Répond à « où ? ».' },
        { type: 'mcq', prompt: 'Un CC peut être introduit par :', choices: ['Une préposition ou être un adverbe', 'Uniquement un pronom', 'Uniquement un adjectif', 'Un verbe conjugué seul'], answer: 'Une préposition ou être un adverbe', explain: 'Ex : « demain », « dans la rue ».' }
      ]
    },
    {
      id: 'f5_attribut',
      title: 'Attribut du sujet vs COD',
      summary: 'Reconnaître les verbes d’état (être, sembler, devenir, paraître) et accorder l’attribut.',
      xpReward: 75,
      sheet: {
        points: [
          'Après un verbe d’état (être, paraître, sembler, devenir, rester, demeurer), le mot qui qualifie le sujet est un attribut du sujet.',
          'L’attribut du sujet s’accorde en genre et en nombre avec le sujet.'
        ],
        formula: 'Sujet + Verbe d’état + Attribut du sujet (accord avec Sujet)',
        example: '« Ces élèves semblent attentives » : « attentives » = attribut du sujet.'
      },
      questions: [
        { type: 'mcq', prompt: 'Dans « Elle devient forte », « forte » est :', choices: ['Attribut du sujet', 'COD', 'COI', 'CCL'], answer: 'Attribut du sujet', explain: '« devenir » est un verbe d’état.' },
        { type: 'mcq', prompt: 'Quel verbe est un verbe d’état ?', choices: ['sembler', 'manger', 'prendre', 'courir'], answer: 'sembler', explain: 'Être, paraître, sembler, devenir, rester…' },
        { type: 'mcq', prompt: 'Accorde : « Les routes restent … (glissant). »', choices: ['glissant', 'glissante', 'glissants', 'glissantes'], answer: 'glissantes', explain: 'Accord fém. pl. avec « Les routes ».' },
        { type: 'mcq', prompt: 'Dans « Il observe la mer », « la mer » est :', choices: ['COD', 'Attribut du sujet', 'Sujet', 'CCM'], answer: 'COD', explain: '« observer » est un verbe d’action.' },
        { type: 'mcq', prompt: 'Comment vérifier qu’un verbe est d’état ?', choices: ['On peut souvent le remplacer par « être »', 'On ajoute « ne… pas »', 'On le met au futur', 'Impossible'], answer: 'On peut souvent le remplacer par « être »', explain: '« Elle paraît calme » ≈ « Elle est calme ».' },
        { type: 'mcq', prompt: 'Dans « Marc demeure prudent », « prudent » qualifie :', choices: ['Marc (sujet)', 'demeure', 'Aucun mot', 'Un COD'], answer: 'Marc (sujet)', explain: 'L’attribut renvoie toujours au sujet.' }
      ]
    },
    {
      id: 'f5_imperatif',
      title: 'Impératif présent et conditionnel présent',
      summary: 'Conjuguer l’ordre sans sujet et la politesse/hypothèse (-rais, -rait…).',
      xpReward: 75,
      sheet: {
        points: [
          'L’impératif présent s’emploie à 3 personnes sans sujet exprimé : (tu), (nous), (vous). Au 1er groupe, PAS de -s à la 2e pers. sg.',
          'Conditionnel présent = radical du futur + terminaisons de l’imparfait (-ais, -ais, -ait, -ions, -iez, -aient).'
        ],
        formula: 'Chante ! (pas de -s)   |   Je chanterais (futur + imparfait)',
        example: '« Finis tes devoirs ! » · « J’aimerais visiter Rome. »'
      },
      questions: [
        { type: 'mcq', prompt: 'Impératif correct de « chanter » (2e pers. sg.) :', choices: ['Chantes !', 'Chante !', 'Chanté !', 'Chantes-toi !'], answer: 'Chante !', explain: '1er groupe à l’impératif : jamais de -s final.' },
        { type: 'input', prompt: 'Conjugue « être » à l’impératif avec « nous ».', answer: 'soyons', explain: 'Sois, soyons, soyez.' },
        { type: 'input', prompt: 'Conjugue « pouvoir » au conditionnel présent avec « je ».', answer: 'pourrais', explain: 'Radical pourr- + -ais.' },
        { type: 'mcq', prompt: 'Le conditionnel présent exprime souvent :', choices: ['Une demande polie ou une hypothèse', 'Un ordre brutal', 'Une date historique', 'Une certitude passée'], answer: 'Une demande polie ou une hypothèse', explain: 'Ex : « Pourriez-vous m’aider ? »' },
        { type: 'mcq', prompt: 'Quelle forme est au conditionnel présent ?', choices: ['j’irai', 'j’irais', 'j’allais', 'je vais'], answer: 'j’irais', explain: 'Radical futur (ir-) + terminaison imparfait (-ais).' },
        { type: 'input', prompt: 'Conjugue « aller » à l’impératif (2e pers. sg., sans point).', answer: 'va', explain: 'Pas de -s à l’impératif de aller (« Va ! »).' }
      ]
    }
  ]);

  append5e('pc', [
    {
      id: 'pc5_melanges_sep',
      title: 'Dissolution, saturation et distillation',
      summary: 'Solvant, soluté, conservation de la masse et séparation d’un mélange homogène.',
      xpReward: 75,
      sheet: {
        points: [
          'Lors d’une dissolution, la masse totale se conserve : m(solution) = m(solvant) + m(soluté).',
          'Une solution est saturée quand le solvant ne peut plus dissoudre davantage de soluté.',
          'La distillation sépare les liquides grâce à leurs températures d’ébullition différentes.'
        ],
        formula: 'm(eau salée) = m(eau) + m(sel)',
        example: '100 g d’eau + 20 g de sel donnent exactement 120 g d’eau salée.'
      },
      questions: [
        { type: 'input', prompt: 'On dissout 15 g de sucre dans 150 g d’eau. Masse totale obtenue (en g) ?', answer: '165', explain: 'Conservation de la masse : 150 + 15 = 165 g.' },
        { type: 'mcq', prompt: 'Quelle technique récupère de l’eau pure à partir d’eau salée ?', choices: ['Distillation', 'Simple filtration', 'Décantation', 'Aimantation'], answer: 'Distillation', explain: 'Le sel reste dans le ballon lors de la vaporisation.' },
        { type: 'mcq', prompt: 'Dans de l’eau sucrée, le sucre est appelé :', choices: ['Le soluté', 'Le solvant', 'Le filtrat', 'Le distillat'], answer: 'Le soluté', explain: 'L’eau est le solvant.' },
        { type: 'mcq', prompt: 'Quand le sel reste au fond même en agitant, la solution est :', choices: ['Saturée', 'Vide', 'Gazeuse', 'Solide'], answer: 'Saturée', explain: 'Limite de solubilité atteinte.' },
        { type: 'mcq', prompt: 'Le mélange obtenu après filtration s’appelle :', choices: ['Le filtrat', 'Le résidu', 'Le précipité', 'La vapeur'], answer: 'Le filtrat', explain: 'Le résidu reste sur le filtre.' },
        { type: 'mcq', prompt: 'Deux liquides qui forment un mélange homogène sont :', choices: ['Miscibles', 'Non miscibles', 'Solides', 'Magnétiques'], answer: 'Miscibles', explain: 'Ex : eau et éthanol.' }
      ]
    },
    {
      id: 'pc5_lumiere_ombres',
      title: 'Propagation rectiligne et ombres',
      summary: 'Ombre propre, ombre portée, cône d’ombre et phases de la Lune.',
      xpReward: 75,
      sheet: {
        points: [
          'Dans un milieu homogène et transparent, la lumière se propage en ligne droite.',
          'On distingue l’ombre propre (face non éclairée de l’objet) et l’ombre portée (sur l’écran).'
        ],
        formula: 'Éclipse solaire : Soleil — Lune — Terre alignés',
        example: 'Le rayon lumineux se représente par une droite fléchée partant de la source.'
      },
      questions: [
        { type: 'mcq', prompt: 'Dans l’air homogène, la lumière se propage :', choices: ['En ligne droite', 'En zigzag', 'En spirale', 'Seulement vers le bas'], answer: 'En ligne droite', explain: 'Propagation rectiligne.' },
        { type: 'mcq', prompt: 'Une éclipse de Soleil a lieu quand :', choices: ['La Lune passe entre le Soleil et la Terre', 'La Terre passe entre le Soleil et Mars', 'Le Soleil passe derrière Vénus', 'Il pleut'], answer: 'La Lune passe entre le Soleil et la Terre', explain: 'Alignement Soleil–Lune–Terre.' },
        { type: 'mcq', prompt: 'La face non éclairée d’une boule éclairée s’appelle :', choices: ['L’ombre propre', 'L’ombre portée', 'Le rayon', 'Le foyer'], answer: 'L’ombre propre', explain: 'Sur l’objet lui-même.' },
        { type: 'mcq', prompt: 'Un milieu qui laisse passer toute la lumière en permettant de voir net est :', choices: ['Transparent', 'Translucide', 'Opaque', 'Noir'], answer: 'Transparent', explain: 'Ex : verre clair, air.' },
        { type: 'mcq', prompt: 'Le carton épais est un matériau :', choices: ['Opaque', 'Transparent', 'Translucide', 'Liquide'], answer: 'Opaque', explain: 'Bloque la lumière et forme une ombre.' },
        { type: 'mcq', prompt: 'Sur un schéma optique, la flèche d’un rayon pointe toujours :', choices: ['De la source vers l’objet/œil', 'De l’œil vers le Soleil', 'Vers le haut', 'Nulle part'], answer: 'De la source vers l’objet/œil', explain: 'Sens réel de propagation.' }
      ]
    },
    {
      id: 'pc5_securite_elec',
      title: 'Sécurité électrique et dipôles',
      summary: 'Sens conventionnel du courant, diodes, fusibles et risques électriques.',
      xpReward: 75,
      sheet: {
        points: [
          'Le sens conventionnel du courant va de la borne + vers la borne − à l’extérieur du générateur.',
          'Une diode ne laisse passer le courant que dans un seul sens.',
          'Un fusible fond pour couper le circuit en cas de surintensité (court-circuit).'
        ],
        formula: 'Extérieur du générateur : + → −',
        example: 'Une LED est une diode électroluminescente : son sens de branchement compte.'
      },
      questions: [
        { type: 'mcq', prompt: 'À l’extérieur de la pile, le sens conventionnel du courant va :', choices: ['De + vers −', 'De − vers +', 'Dans les deux sens', 'Au hasard'], answer: 'De + vers −', explain: 'Convention internationale.' },
        { type: 'mcq', prompt: 'Quel composant ne laisse passer le courant que dans un seul sens ?', choices: ['Une diode', 'Un fil', 'Une lampe', 'Une résistance'], answer: 'Une diode', explain: 'Sens passant / sens bloquant.' },
        { type: 'mcq', prompt: 'Quel dispositif protège un circuit contre un court-circuit ?', choices: ['Un fusible / disjoncteur', 'Une pile neuve', 'Un fil de cuivre nu', 'Une ampoule'], answer: 'Un fusible / disjoncteur', explain: 'Il ouvre le circuit automatiquement.' },
        { type: 'mcq', prompt: 'L’unité de la tension électrique est :', choices: ['Le Volt (V)', 'L’Ampère (A)', 'L’Ohm (Ω)', 'Le Joule (J)'], answer: 'Le Volt (V)', explain: 'Mesurée en dérivation avec un voltmètre.' },
        { type: 'mcq', prompt: 'Comment se branche un ampèremètre ?', choices: ['En série', 'En dérivation', 'Sans fil', 'En court-circuit'], answer: 'En série', explain: 'Pour être traversé par le courant à mesurer.' },
        { type: 'mcq', prompt: 'Pourquoi ne jamais toucher une prise avec les mains mouillées ?', choices: ['L’eau rend la peau beaucoup plus conductrice', 'Ça refroidit le mur', 'Ça casse la prise', 'Rien'], answer: 'L’eau rend la peau beaucoup plus conductrice', explain: 'Risque grave d’électrocution.' }
      ]
    }
  ]);

  append5e('svt', [
    {
      id: 'svt5_muscles',
      title: 'Effort musculaire et besoins des organes',
      summary: 'Glucose, dioxygène, déchets (CO₂) et adaptation cardio-respiratoire.',
      xpReward: 75,
      sheet: {
        points: [
          'Les muscles consomment du dioxygène (O₂) et du glucose pour produire l’énergie du mouvement.',
          'Cette réaction chimique rejette du CO₂ et de la chaleur dans le sang.'
        ],
        formula: 'O₂ + Glucose → Énergie (mouvement) + Chaleur + CO₂',
        example: 'Pendant un sprint, la ventilation et le débit sanguin s’accélèrent fortement.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel sucre sert de carburant principal aux muscles ?', choices: ['Le glucose', 'Le sel', 'Le fer', 'L’eau'], answer: 'Le glucose', explain: 'Apporté par le sang.' },
        { type: 'mcq', prompt: 'Quel gaz les muscles consomment-ils pendant l’effort ?', choices: ['O₂', 'CO₂', 'Azote', 'Hélium'], answer: 'O₂', explain: 'Nécessaire à la respiration cellulaire.' },
        { type: 'mcq', prompt: 'Quel déchet gazeux le muscle rejette-t-il dans le sang ?', choices: ['CO₂', 'O₂', 'Eau pure', 'Sucre'], answer: 'CO₂', explain: 'Éliminé ensuite par les poumons.' },
        { type: 'mcq', prompt: 'Pourquoi a-t-on chaud quand on court ?', choices: ['L’effort musculaire libère de l’énergie thermique', 'Le vent chauffe', 'Les os gèlent', 'Rien'], answer: 'L’effort musculaire libère de l’énergie thermique', explain: 'La transpiration aide à refroidir le corps.' },
        { type: 'mcq', prompt: 'Les vaisseaux ultra-fins où ont lieu les échanges dans les muscles sont :', choices: ['Les capillaires', 'Les os', 'Les tendons', 'Les nerfs'], answer: 'Les capillaires', explain: 'Paroi très fine.' },
        { type: 'mcq', prompt: 'Le dopage est interdit car :', choices: ['Il est dangereux pour la santé et contraire à l’éthique', 'Il est trop lent', 'Il donne sommeil', 'Il est gratuit'], answer: 'Il est dangereux pour la santé et contraire à l’éthique', explain: 'Risques cardiaques graves.' }
      ]
    },
    {
      id: 'svt5_geologie',
      title: 'Érosion, roches et risques naturels',
      summary: 'Action de l’eau, du vent, transport des sédiments et prévention.',
      xpReward: 75,
      sheet: {
        points: [
          'L’érosion altère les roches sous l’effet de l’eau, du gel et du vent.',
          'Les débris sont transportés puis déposés (sédimentation) au fond des mers et lacs.'
        ],
        formula: 'Érosion → Transport → Sédimentation → Roche sédimentaire',
        example: 'Le risque naturel = Aléa (phénomène) × Enjeu (populations, bâtiments).'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel facteur naturel érode lentement les montagnes ?', choices: ['L’eau et le gel', 'La lumière seule', 'Le silence', 'Les nuages immobiles'], answer: 'L’eau et le gel', explain: 'L’eau fissure la roche en gelant.' },
        { type: 'mcq', prompt: 'Une roche formée de grains accumulés et cimentés est :', choices: ['Sédimentaire', 'Volcanique pure', 'Plastique', 'Métallique'], answer: 'Sédimentaire', explain: 'Ex : grès, calcaire.' },
        { type: 'mcq', prompt: 'En géologie, un risque existe quand un aléa rencontre :', choices: ['Un enjeu humain ou matériel', 'Un désert vide', 'Un poisson', 'Un nuage'], answer: 'Un enjeu humain ou matériel', explain: 'Risque = Aléa × Enjeu.' },
        { type: 'mcq', prompt: 'Le transport des galets et sables vers la mer est assuré par :', choices: ['Les cours d’eau', 'Le soleil', 'Les arbres', 'Les oiseaux'], answer: 'Les cours d’eau', explain: 'Qui perdent de la vitesse en arrivant à la mer.' },
        { type: 'mcq', prompt: 'Les fossiles se forment surtout dans les roches :', choices: ['Sédimentaires', 'Laves brûlantes', 'Acier', 'Verre'], answer: 'Sédimentaires', explain: 'Les couches de sédiments protègent les restes.' },
        { type: 'mcq', prompt: 'Un plan de prévention des inondations sert à :', choices: ['Réduire les dégâts et protéger les vies', 'Supprimer la pluie', 'Déplacer la mer', 'Rien'], answer: 'Réduire les dégâts et protéger les vies', explain: 'Interdire la construction en zone inondable.' }
      ]
    },
    {
      id: 'svt5_repro_anim',
      title: 'Reproduction sexuée et milieux de vie',
      summary: 'Fécondation externe (milieu aquatique) vs interne (milieu terrestre).',
      xpReward: 75,
      sheet: {
        points: [
          'En milieu aquatique (poissons, oursins), la fécondation est souvent externe dans l’eau.',
          'En milieu terrestre, la fécondation est généralement interne pour protéger les gamètes du dessèchement.'
        ],
        formula: 'Reproduction sexuée = gamète mâle + gamète femelle → cellule-œuf',
        example: 'Les comportements de parade nuptiale favorisent le rapprochement des partenaires.'
      },
      questions: [
        { type: 'mcq', prompt: 'Chez les oursins en mer, la fécondation est :', choices: ['Externe', 'Interne', 'Impossible', 'Asexuée'], answer: 'Externe', explain: 'Les gamètes sont libérés dans l’eau.' },
        { type: 'mcq', prompt: 'La fécondation interne protège surtout les gamètes :', choices: ['De la sécheresse et des prédateurs', 'De la lumière', 'Du vent seul', 'Rien'], answer: 'De la sécheresse et des prédateurs', explain: 'Adaptation au milieu terrestre.' },
        { type: 'mcq', prompt: 'Le résultat de toute fécondation est :', choices: ['Une cellule-œuf', 'Un adulte', 'Une fleur', 'Un organe'], answer: 'Une cellule-œuf', explain: 'Première cellule du nouvel individu.' },
        { type: 'mcq', prompt: 'Un animal qui pond des œufs est dit :', choices: ['Ovipare', 'Vivipare', 'Herbivore', 'Minéral'], answer: 'Ovipare', explain: 'Ex : oiseaux, reptiles, poissons.' },
        { type: 'mcq', prompt: 'Un animal dont l’embryon se développe dans le ventre maternel est :', choices: ['Vivipare', 'Ovipare', 'Unicellulaire', 'Décomposeur'], answer: 'Vivipare', explain: 'Ex : mammifères.' },
        { type: 'mcq', prompt: 'Le chant des oiseaux au printemps sert surtout à :', choices: ['Attirer un partenaire / défendre le territoire', 'Effrayer les nuages', 'Dormir', 'Chercher de l’eau'], answer: 'Attirer un partenaire / défendre le territoire', explain: 'Parade nuptiale.' }
      ]
    }
  ]);

  append5e('hg', [
    {
      id: 'hg5_islam',
      title: 'Byzance et le monde musulman médiéval',
      summary: 'Expansion, échanges scientifiques, villes (Bagdad, Cordoue) et carrefour méditerranéen.',
      xpReward: 75,
      sheet: {
        points: [
          'L’Empire byzantin prolonge l’Empire romain d’Orient autour de Constantinople.',
          'Du VIIe au XIIIe siècle, le monde musulman développe un grand essor scientifique (mathématiques, astronomie, médecine) et commercial.'
        ],
        formula: 'Constantinople (Byzance) · Bagdad & Cordoue (sciences & échanges)',
        example: 'Les savants arabes transmettent et enrichissent les chiffres « arabes » (origine indienne) et l’algèbre.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quelle était la capitale de l’Empire byzantin ?', choices: ['Constantinople', 'Paris', 'Londres', 'New York'], answer: 'Constantinople', explain: 'Aujourd’hui Istanbul.' },
        { type: 'mcq', prompt: 'Dans quelle ville médiévale se trouvait la « Maison de la Sagesse » ?', choices: ['Bagdad', 'Rome', 'Athènes', 'Bruxelles'], answer: 'Bagdad', explain: 'Grand foyer de traduction et de sciences.' },
        { type: 'mcq', prompt: 'L’empereur byzantin célèbre pour la basilique Sainte-Sophie est :', choices: ['Justinien', 'Napoléon', 'Louis XIV', 'Auguste'], answer: 'Justinien', explain: 'VIe siècle.' },
        { type: 'mcq', prompt: 'Quel domaine scientifique a particulièrement progressé dans le monde musulman ?', choices: ['Algèbre, astronomie et médecine', 'Aviation', 'Électricité', 'Nucléaire'], answer: 'Algèbre, astronomie et médecine', explain: 'Ex : Al-Khwarizmi (algèbre), Avicenne (médecine).' },
        { type: 'mcq', prompt: 'La Méditerranée médiévale est surtout un espace de :', choices: ['Commerce, contacts et parfois conflits', 'Désert vide', 'Glace', 'Isolement total'], answer: 'Commerce, contacts et parfois conflits', explain: 'Entre chrétiens et musulmans.' },
        { type: 'mcq', prompt: 'Dans une ville musulmane médiévale, le grand marché couvert s’appelle :', choices: ['Le souk', 'Le colisée', 'Le château', 'La cathédrale'], answer: 'Le souk', explain: 'Cœur économique.' }
      ]
    },
    {
      id: 'hg5_decouvertes',
      title: 'Grandes découvertes et XVIe siècle',
      summary: 'Caravelle, boussole, Vasco de Gama, Magellan et bouleversements mondiaux.',
      xpReward: 75,
      sheet: {
        points: [
          'Grâce à la caravelle, la boussole et l’astrolabe, les Européens explorent les océans.',
          '1492 : Christophe Colomb atteint l’Amérique. 1519–1522 : l’expédition de Magellan réalise le 1er tour du monde.'
        ],
        formula: '1492 (Colomb)   |   1498 (Vasco de Gama)   |   1519–1522 (Magellan)',
        example: 'Ces voyages relient pour la première fois Europe, Afrique, Asie et Amériques.'
      },
      questions: [
        { type: 'input', prompt: 'En quelle année Christophe Colomb atteint-il les Amériques ?', answer: '1492', explain: 'Le 12 octobre 1492.' },
        { type: 'mcq', prompt: 'Quel navigateur lance le premier tour du monde en 1519 ?', choices: ['Magellan', 'Jules César', 'Charlemagne', 'Pasteur'], answer: 'Magellan', explain: 'Terminé par Elcano en 1522.' },
        { type: 'mcq', prompt: 'Quel navire maniable permet ces longs voyages océaniques ?', choices: ['La caravelle', 'Le sous-marin', 'Le porte-conteneurs', 'La galère romaine'], answer: 'La caravelle', explain: 'Combine voiles carrées et latines.' },
        { type: 'mcq', prompt: 'Quel instrument indique toujours le Nord ?', choices: ['La boussole', 'Le thermomètre', 'La règle', 'La balance'], answer: 'La boussole', explain: 'Aiguille aimantée.' },
        { type: 'mcq', prompt: 'Quelle route contourne l’Afrique vers l’Inde en 1498 ?', choices: ['Vasco de Gama', 'Colomb', 'Marco Polo', 'Louis XIV'], answer: 'Vasco de Gama', explain: 'Route maritime des épices.' },
        { type: 'mcq', prompt: 'Quelle conséquence dramatique subissent les peuples amérindiens ?', choices: ['Épidémies et conquêtes violentes', 'Richesse immédiate', 'Aucune', 'Indépendance'], answer: 'Épidémies et conquêtes violentes', explain: 'Choc microbien et colonisation.' }
      ]
    },
    {
      id: 'hg5_demographie',
      title: 'Démographie et richesses dans le monde',
      summary: 'Croissance de la population mondiale, IDH et lutte contre la pauvreté.',
      xpReward: 75,
      sheet: {
        points: [
          'La population mondiale dépasse les 8 milliards d’habitants.',
          'L’IDH (Indice de Développement Humain) mesure santé, éducation et niveau de vie (entre 0 et 1).'
        ],
        formula: 'IDH = Espérance de vie + Éducation + Revenu par habitant',
        example: 'Une forte croissance démographique augmente les besoins en eau, écoles et nourriture.'
      },
      questions: [
        { type: 'mcq', prompt: 'Que mesure l’IDH ?', choices: ['Le niveau de développement humain (santé, éducation, revenu)', 'La vitesse du vent', 'La taille des villes', 'Le prix du pétrole'], answer: 'Le niveau de développement humain (santé, éducation, revenu)', explain: 'Indicateur entre 0 et 1.' },
        { type: 'mcq', prompt: 'La population mondiale actuelle dépasse :', choices: ['8 milliards', '500 millions', '2 milliards', '50 milliards'], answer: '8 milliards', explain: 'Atteint fin 2022.' },
        { type: 'mcq', prompt: 'Quel continent connaît la plus forte croissance démographique ?', choices: ['Afrique', 'Europe', 'Océanie', 'Antarctique'], answer: 'Afrique', explain: 'Population très jeune.' },
        { type: 'mcq', prompt: 'Quel critère n’entre PAS dans l’IDH ?', choices: ['Nombre de stades', 'Espérance de vie', 'Scolarisation', 'Revenu'], answer: 'Nombre de stades', explain: 'L’IDH cible le bien-être humain.' },
        { type: 'mcq', prompt: 'Un pays développé se caractérise souvent par :', choices: ['Forte espérance de vie et accès à l’école', 'Famine générale', 'Aucune route', 'IDH proche de 0'], answer: 'Forte espérance de vie et accès à l’école', explain: 'IDH élevé (> 0,8).' },
        { type: 'mcq', prompt: 'La transition énergétique vise à :', choices: ['Réduire les énergies fossiles et pollutions', 'Brûler plus de charbon', 'Supprimer l’électricité', 'Rien'], answer: 'Réduire les énergies fossiles et pollutions', explain: 'Développement durable.' }
      ]
    }
  ]);

  append5e('anglais', [
    {
      id: 'en5_irreg',
      title: 'Verbes irréguliers indispensables',
      summary: 'Mémoriser les trios (base / prétérit / participe passé) sans hésiter.',
      xpReward: 75,
      sheet: {
        points: [
          'Apprends toujours les 3 formes ensemble : be/was-were/been, go/went/gone, see/saw/seen.',
          'Au prétérit simple, on utilise la 2e colonne (affirmation uniquement).'
        ],
        formula: 'eat → ate → eaten   |   write → wrote → written   |   make → made → made',
        example: '« Yesterday, I saw a great film and I ate pizza. »'
      },
      questions: [
        { type: 'input', prompt: 'Prétérit du verbe « see » :', answer: 'saw', explain: 'see → saw → seen.' },
        { type: 'input', prompt: 'Prétérit du verbe « eat » :', answer: 'ate', explain: 'eat → ate → eaten.' },
        { type: 'input', prompt: 'Prétérit du verbe « buy » :', answer: 'bought', explain: 'buy → bought → bought.' },
        { type: 'input', prompt: 'Prétérit du verbe « write » :', answer: 'wrote', explain: 'write → wrote → written.' },
        { type: 'mcq', prompt: 'Prétérit de « take » :', choices: ['taked', 'took', 'taken', 'taking'], answer: 'took', explain: 'take → took → taken.' },
        { type: 'mcq', prompt: 'Prétérit de « make » :', choices: ['maked', 'made', 'maken', 'makes'], answer: 'made', explain: 'make → made → made.' }
      ]
    },
    {
      id: 'en5_quantifiers',
      title: 'Quantifieurs (some, any, much, many)',
      summary: 'Distinguer noms dénombrables (books) et indénombrables (water, money).',
      xpReward: 75,
      sheet: {
        points: [
          'HOW MANY + pluriel dénombrable (How many friends?).',
          'HOW MUCH + indénombrable (How much water? / price).',
          'SOME en phrase affirmative ; ANY en question ou négation.'
        ],
        formula: 'much + singulier indénombrable  |  many + pluriel',
        example: '« How many apples have you got? » · « I don’t have any milk. »'
      },
      questions: [
        { type: 'mcq', prompt: '« How … brothers have you got? »', choices: ['much', 'many', 'some', 'any'], answer: 'many', explain: '« brothers » est dénombrable pluriel.' },
        { type: 'mcq', prompt: '« How … water do you drink? »', choices: ['much', 'many', 'a', 'few'], answer: 'much', explain: '« water » est indénombrable.' },
        { type: 'mcq', prompt: '« There aren’t … cookies left. »', choices: ['some', 'any', 'much', 'a'], answer: 'any', explain: 'Phrase négative → any.' },
        { type: 'mcq', prompt: '« I bought … oranges at the market. »', choices: ['some', 'any', 'much', 'an'], answer: 'some', explain: 'Phrase affirmative → some.' },
        { type: 'mcq', prompt: 'Quel nom est indénombrable en anglais ?', choices: ['apple', 'information', 'chair', 'student'], answer: 'information', explain: 'Jamais de -s à « information » ou « money ».' },
        { type: 'mcq', prompt: '« How … is this T-shirt? » (prix)', choices: ['much', 'many', 'long', 'old'], answer: 'much', explain: 'Demander un prix : How much?' }
      ]
    },
    {
      id: 'en5_past_cont',
      title: 'Prétérit en BE + V-ing',
      summary: 'Décrire une action en cours dans le passé (interrompue par un événement).',
      xpReward: 75,
      sheet: {
        points: [
          'Formation : was / were + verbe en -ing.',
          'Contraste classique : « I was sleeping WHEN the phone rang. »'
        ],
        formula: 'I/he/she was + V-ing   |   you/we/they were + V-ing',
        example: '« They were playing tennis when it started to rain. »'
      },
      questions: [
        { type: 'mcq', prompt: '« She … reading when I arrived. »', choices: ['was', 'were', 'is', 'did'], answer: 'was', explain: 'Singulier passé : was + V-ing.' },
        { type: 'mcq', prompt: '« We … watching TV at 8 pm. »', choices: ['was', 'were', 'are', 'have'], answer: 'were', explain: 'Pluriel passé : were + V-ing.' },
        { type: 'mcq', prompt: '« I was walking when I … Tom. »', choices: ['saw', 'was seeing', 'see', 'seen'], answer: 'saw', explain: 'Action brève qui interrompt → prétérit simple.' },
        { type: 'input', prompt: 'Mets « run » à la forme -ing.', answer: 'running', explain: 'Double le « n » final.' },
        { type: 'mcq', prompt: '« What … you doing yesterday at 5? »', choices: ['was', 'were', 'did', 'are'], answer: 'were', explain: 'Avec « you » → were.' },
        { type: 'mcq', prompt: 'Quelle conjonction introduit souvent l’action soudaine ?', choices: ['when', 'tomorrow', 'never', 'always'], answer: 'when', explain: 'I was … when …' }
      ]
    }
  ]);

  append5e('techno', [
    {
      id: 't5_table_verite',
      title: 'Logique & premières tables de vérité',
      summary: 'Tester toutes les combinaisons (0/1) d’une condition avant de programmer.',
      xpReward: 75,
      sheet: {
        points: [
          'Avec 2 capteurs booléens (0 ou 1), il existe exactement 4 combinaisons : (0,0), (0,1), (1,0), (1,1).',
          'Une table de vérité permet de vérifier qu’un automatisme ne comporte aucune erreur.'
        ],
        formula: 'n entrées booléennes → 2ⁿ lignes dans la table',
        example: 'Pour 3 capteurs : 2³ = 8 combinaisons à tester.'
      },
      questions: [
        { type: 'input', prompt: 'Combien de lignes possède une table de vérité à 3 entrées ?', answer: '8', explain: '2³ = 8 combinaisons.' },
        { type: 'mcq', prompt: 'Combien de combinaisons pour 2 capteurs binaires ?', choices: ['2', '4', '6', '8'], answer: '4', explain: '2² = 4.' },
        { type: 'mcq', prompt: 'Une sortie « alarme = porte ET nuit » s’active quand :', choices: ['Porte=1 et nuit=1', 'Porte=0 et nuit=1', 'Porte=1 et nuit=0', 'Jamais'], answer: 'Porte=1 et nuit=1', explain: 'Les deux conditions doivent être vraies.' },
        { type: 'mcq', prompt: 'Si A = 0, que vaut NON(A) ?', choices: ['0', '1', '2', '-1'], answer: '1', explain: 'Inversion logique.' },
        { type: 'mcq', prompt: 'Un interrupteur logique a combien d’états possibles ?', choices: ['2 (0 ou 1)', '5', '10', '100'], answer: '2 (0 ou 1)', explain: 'Fermé / Ouvert.' },
        { type: 'input', prompt: 'Combien de lignes pour 4 entrées binaires ?', answer: '16', explain: '2⁴ = 16.' }
      ]
    },
    {
      id: 't5_capteurs_mesure',
      title: 'Capteurs, seuils et hysteresis',
      summary: 'Éviter qu’un robot ou un radiateur clignote autour d’un seuil de mesure.',
      xpReward: 75,
      sheet: {
        points: [
          'Un comparateur compare la valeur d’un capteur à un seuil (ex. T < 19 °C).',
          'Utiliser deux seuils (allumer < 18 °C, éteindre > 20 °C) évite les clignotements.'
        ],
        formula: 'Marche si T < 18 °C   |   Arrêt si T > 20 °C',
        example: 'Principe utilisé dans tous les thermostats domestiques.'
      },
      questions: [
        { type: 'mcq', prompt: 'Pourquoi utilise-t-on deux seuils sur un thermostat ?', choices: ['Éviter que le chauffage clignote sans arrêt', 'Consommer plus', 'Refroidir la pièce', 'Rien'], answer: 'Éviter que le chauffage clignote sans arrêt', explain: 'C’est le principe de l’hystérésis.' },
        { type: 'mcq', prompt: 'Si le capteur mesure 150 cm et la limite est < 50 cm, la condition est :', choices: ['Fausse', 'Vraie', 'Inconnue', 'Nulle'], answer: 'Fausse', explain: '150 n’est pas inférieur à 50.' },
        { type: 'mcq', prompt: 'Quel capteur équipe un robot pour éviter les murs ?', choices: ['Ultrasons / infrarouge', 'Thermomètre', 'Microphone seul', 'Balance'], answer: 'Ultrasons / infrarouge', explain: 'Mesure la distance à l’obstacle.' },
        { type: 'mcq', prompt: 'Un signal qui varie de manière continue (ex. température) est :', choices: ['Analogique', 'Binaire pur', 'Texte', 'PNG'], answer: 'Analogique', explain: 'Contraire de numérique (discret).' },
        { type: 'mcq', prompt: 'Convertir une mesure analogique en nombre pour un microcontrôleur s’appelle :', choices: ['Numériser', 'Imprimer', 'Brûler', 'Effacer'], answer: 'Numériser', explain: 'Convertisseur CAN (Analogique → Numérique).' },
        { type: 'mcq', prompt: 'Une photorésistance (LDR) réagit à :', choices: ['La luminosité', 'Le son', 'La pression', 'Le poids'], answer: 'La luminosité', explain: 'Sa résistance varie selon la lumière.' }
      ]
    },
    {
      id: 't5_conception',
      title: 'Cahier des charges et prototypage',
      summary: 'Passer d’un besoin exprimé à un prototype testé et amélioré.',
      xpReward: 75,
      sheet: {
        points: [
          'Le cahier des charges précise les fonctions attendues, les contraintes (taille, budget, sécurité) et les tests.',
          'On réalise un prototype pour tester, mesurer les défauts et itérer.'
        ],
        formula: 'Besoin → Cahier des charges → Prototype → Tests → Amélioration',
        example: 'Une impression 3D permet de fabriquer vite une pièce sur mesure.'
      },
      questions: [
        { type: 'mcq', prompt: 'Que contient un cahier des charges ?', choices: ['Fonctions attendues et contraintes', 'Le roman du projet', 'Seulement la couleur', 'Aucune règle'], answer: 'Fonctions attendues et contraintes', explain: 'Contrat technique du projet.' },
        { type: 'mcq', prompt: 'À quoi sert un prototype ?', choices: ['Tester une solution et corriger les défauts', 'Décorer sans tester', 'Remplacer le plan', 'Rien'], answer: 'Tester une solution et corriger les défauts', explain: 'Essai-erreur maîtrisé.' },
        { type: 'mcq', prompt: 'Que signifie CAO ?', choices: ['Conception Assistée par Ordinateur', 'Calcul Auto Optionnel', 'Carte Audio Ouverte', 'Code Atomique'], answer: 'Conception Assistée par Ordinateur', explain: 'Modélisation 3D avant fabrication.' },
        { type: 'mcq', prompt: 'L’impression 3D est un procédé de fabrication :', choices: ['Additive (couche par couche)', 'Par fonte lourde', 'Manuelle uniquement', 'Chimique'], answer: 'Additive (couche par couche)', explain: 'Ajoute de la matière là où c’est nécessaire.' },
        { type: 'mcq', prompt: 'Une contrainte de sécurité impose par exemple :', choices: ['Des bords arrondis et basse tension', 'Des fils nus', 'Des pièces coupantes', 'Aucun fusible'], answer: 'Des bords arrondis et basse tension', explain: 'Protège l’utilisateur.' },
        { type: 'mcq', prompt: 'Après un test raté sur un prototype, l’ingénieur :', choices: ['Analyse la cause et modifie le modèle', 'Abandonne', 'Cache l’erreur', 'Supprime les mesures'], answer: 'Analyse la cause et modifie le modèle', explain: 'Démarche itérative.' }
      ]
    }
  ]);
})();
