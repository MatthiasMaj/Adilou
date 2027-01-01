window.Adilou = window.Adilou || {};
window.Adilou.CollegeContent = window.Adilou.CollegeContent || {};

// Expansion complète 3e (3 nouveaux chapitres par matière → 6/matière = 42 chapitres en 3e)
(function () {
  function append3e(subjectId, chapters) {
    const subj = window.Adilou.CollegeContent[subjectId];
    if (!subj || !subj.levels || !Array.isArray(subj.levels['3e'])) return;
    const existing = new Set(subj.levels['3e'].map(c => c.id));
    chapters.forEach(ch => { if (!existing.has(ch.id)) subj.levels['3e'].push(ch); });
  }

  append3e('maths', [
    {
      id: 'm3_identites',
      title: 'Identités remarquables et factorisation',
      summary: 'Développer, factoriser et résoudre une équation-produit nul.',
      xpReward: 95,
      sheet: {
        points: [
          'Les 3 identités remarquables permettent de développer et factoriser rapidement sans calculatrice.',
          'Un produit de facteurs est nul si et seulement si au moins l’un de ses facteurs est nul.'
        ],
        formula: '(a+b)² = a² + 2ab + b²  |  (a−b)² = a² − 2ab + b²  |  a² − b² = (a−b)(a+b)',
        example: 'x² − 16 = (x − 4)(x + 4) = 0 ⇒ x = 4 ou x = −4.'
      },
      questions: [
        { type: 'mcq', prompt: 'Développe (x + 5)² :', choices: ['x² + 25', 'x² + 10x + 25', 'x² + 5x + 25', '2x + 10'], answer: 'x² + 10x + 25', explain: 'Double produit 2×x×5 = 10x.' },
        { type: 'mcq', prompt: 'Factorise x² − 36 :', choices: ['(x − 6)²', '(x − 6)(x + 6)', '(x + 6)²', 'x(x − 36)'], answer: '(x − 6)(x + 6)', explain: 'a² − b² = (a−b)(a+b).' },
        { type: 'mcq', prompt: 'Solutions de (x − 3)(x + 7) = 0 :', choices: ['3 et −7', '−3 et 7', '3 et 7', '0 uniquement'], answer: '3 et −7', explain: 'Produit nul : x−3=0 ou x+7=0.' },
        { type: 'mcq', prompt: 'Développe (x − 4)² :', choices: ['x² − 8x + 16', 'x² − 16', 'x² + 8x + 16', 'x² − 4x + 16'], answer: 'x² − 8x + 16', explain: 'a² − 2ab + b².' },
        { type: 'input', prompt: 'Calcule mentalement : 101² − 99² (identités !).', answer: '400', explain: '(101−99)(101+99) = 2 × 200 = 400.' },
        { type: 'mcq', prompt: 'Factorise 4x² − 9 :', choices: ['(2x − 3)(2x + 3)', '(4x − 9)²', '(2x − 9)(2x + 1)', '(x − 3)²'], answer: '(2x − 3)(2x + 3)', explain: '(2x)² − 3².' }
      ]
    },
    {
      id: 'm3_probas',
      title: 'Probabilités et expériences à 2 épreuves',
      summary: 'Arbre pondéré, événement contraire et calcul de probabilités exactes.',
      xpReward: 95,
      sheet: {
        points: [
          'La probabilité d’un événement est comprise entre 0 (impossible) et 1 (certain).',
          'La somme des probabilités de toutes les issues vaut 1.'
        ],
        formula: 'P(A) = cas favorables / cas possibles   |   P(non A) = 1 − P(A)',
        example: 'Si P(pleut) = 0,3, alors P(ne pleut pas) = 1 − 0,3 = 0,7.'
      },
      questions: [
        { type: 'input', prompt: 'Si P(A) = 0,25, quelle est P(non A) (avec virgule) ?', answer: '0,75', explain: '1 − 0,25 = 0,75.' },
        { type: 'input', prompt: 'On lance un dé à 6 faces. Probabilité d’obtenir un nombre pair (forme a/b) ?', answer: '1/2', explain: '3 issues (2, 4, 6) sur 6 = 3/6 = 1/2.' },
        { type: 'input', prompt: 'Probabilité d’obtenir un 6 avec un dé équilibré (forme a/b) ?', answer: '1/6', explain: '1 issue favorable sur 6.' },
        { type: 'input', prompt: 'On tire 2 fois à pile ou face. Probabilité d’avoir Pile puis Pile (forme a/b) ?', answer: '1/4', explain: '(1/2) × (1/2) = 1/4.' },
        { type: 'mcq', prompt: 'Une probabilité peut-elle valoir 1,4 ?', choices: ['Non, jamais', 'Oui', 'Seulement en pourcentage', 'Oui pour un dé'], answer: 'Non, jamais', explain: 'Toujours entre 0 et 1.' },
        { type: 'mcq', prompt: 'Dans un sac de 3 billes rouges et 7 vertes, P(rouge) vaut :', choices: ['3/10', '3/7', '7/10', '1/3'], answer: '3/10', explain: 'Total = 10 billes.' }
      ]
    },
    {
      id: 'm3_arithmetique',
      title: 'Arithmétique : nombres premiers et PGCD',
      summary: 'Décomposer en facteurs premiers pour simplifier et partager de façon optimale.',
      xpReward: 95,
      sheet: {
        points: [
          'Un nombre premier admet exactement deux diviseurs : 1 et lui-même (2, 3, 5, 7, 11, 13…).',
          'Tout entier ≥ 2 se décompose de façon unique en produit de facteurs premiers.'
        ],
        formula: '12 = 2² × 3   |   60 = 2² × 3 × 5',
        example: '1 n’est PAS premier car il n’a qu’un seul diviseur.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel nombre est premier ?', choices: ['15', '17', '21', '27'], answer: '17', explain: 'Divisible uniquement par 1 et 17.' },
        { type: 'mcq', prompt: 'Décomposition en facteurs premiers de 12 :', choices: ['2² × 3', '4 × 3', '2 × 6', '1 × 12'], answer: '2² × 3', explain: 'Seuls 2 et 3 sont premiers.' },
        { type: 'input', prompt: 'Quel est le plus grand diviseur commun (PGCD) de 12 et 18 ?', answer: '6', explain: 'Diviseurs communs : 1, 2, 3, 6.' },
        { type: 'mcq', prompt: 'Le nombre 1 est-il premier ?', choices: ['Non', 'Oui', 'Parfois', 'Seulement pair'], answer: 'Non', explain: 'Un nombre premier doit avoir exactement 2 diviseurs distincts.' },
        { type: 'input', prompt: 'Quel est le seul nombre premier pair ?', answer: '2', explain: 'Tous les autres pairs sont divisibles par 2.' },
        { type: 'input', prompt: 'PGCD de 15 et 25 ?', answer: '5', explain: '5 divise 15 et 25.' }
      ]
    }
  ]);

  append3e('francais', [
    {
      id: 'f3_dictee_pieges',
      title: 'Orthographe exigeante & dictée Brevet',
      summary: 'Accords des participes pronominaux, adverbes en -amment/-emment et tout/quelque.',
      xpReward: 95,
      sheet: {
        points: [
          'Verbe en -ant → adverbe en -amment (brillant → brillamment). Verbe en -ent → -emment (prudent → prudemment).',
          '« tout » devant un adjectif masculin ou un nom s’accorde ; devant un adjectif féminin commençant par une consonne, il s’accorde aussi (« toute petite »).'
        ],
        formula: 'prudent → prudemment  |  brillant → brillamment',
        example: '« Elles se sont lavées » (COD « se ») mais « Elles se sont lavé les mains » (COD « les mains » après).'
      },
      questions: [
        { type: 'mcq', prompt: 'Orthographe correcte de l’adverbe dérivé de « prudent » :', choices: ['prudament', 'prudemment', 'prudentement', 'prudement'], answer: 'prudemment', explain: '-ent → -emment.' },
        { type: 'mcq', prompt: '« Elle se sont … (téléphoner) hier. »', choices: ['téléphoné', 'téléphonées', 'téléphonés', 'téléphonée'], answer: 'téléphoné', explain: 'On téléphone À quelqu’un (COI) : invariable.' },
        { type: 'mcq', prompt: '« Ces élèves sont … contentes. »', choices: ['tout', 'toutes', 'toute', 'tous'], answer: 'toutes', explain: 'Féminin pluriel devant consonne (« contentes »).' },
        { type: 'mcq', prompt: '« Elle a … réussi ses examens. »', choices: ['brillamment', 'brillemment', 'brillament', 'brilliant'], answer: 'brillamment', explain: 'Vient de « brillant » (-ant → -amment).' },
        { type: 'mcq', prompt: '« Quel … soient vos arguments, restez calmes. »', choices: ['que', 'quels que', 'quelles que', 'quelque'], answer: 'quels que', explain: 'Devant « être », s’accorde avec « arguments » (masc. pl.).' },
        { type: 'mcq', prompt: '« Ils se sont … (laver) les mains. »', choices: ['lavé', 'lavés', 'lavées', 'lavée'], answer: 'lavé', explain: 'COD « les mains » placé APRÈS le verbe.' }
      ]
    },
    {
      id: 'f3_registres',
      title: 'Registres littéraires (comique, tragique, lyrique…)',
      summary: 'Identifier l’émotion ou l’effet recherché par un texte au Brevet.',
      xpReward: 95,
      sheet: {
        points: [
          'Lyrique : exprime des sentiments personnels (joie, mélancolie, amour).',
          'Tragique : fatalité, destin inéluctable, mort.',
          'Pathétique : suscite la pitié et la compassion. Polémique : critique vive / débat.'
        ],
        formula: 'Émotion / Intention → Champs lexicaux + Figures de style',
        example: 'Un monologue où le héros ne peut échapper au destin relève du registre tragique.'
      },
      questions: [
        { type: 'mcq', prompt: 'Un poème qui exprime la tristesse personnelle de l’auteur est :', choices: ['Lyrique', 'Comique', 'Polémique', 'Didactique'], answer: 'Lyrique', explain: 'Expression du « moi » et des sentiments.' },
        { type: 'mcq', prompt: 'Un texte qui cherche à provoquer la pitié devant la souffrance est :', choices: ['Pathétique', 'Comique', 'Épique', 'Fantastique'], answer: 'Pathétique', explain: 'Du grec pathos (souffrance).' },
        { type: 'mcq', prompt: 'Un récit qui amplifie les exploits d’un héros de guerre est :', choices: ['Épique', 'Lyrique', 'Tragique', 'Comique'], answer: 'Épique', explain: 'Héroïsme et grandeur.' },
        { type: 'mcq', prompt: 'Le registre qui attaque violemment une injustice ou un adversaire est :', choices: ['Polémique', 'Lyrique', 'Fantastique', 'Bucolique'], answer: 'Polémique', explain: 'Débat engagé et vif.' },
        { type: 'mcq', prompt: 'Un texte mêlant réalité banale et doute surnaturel est :', choices: ['Fantastique', 'Didactique', 'Tragique', 'Satirique'], answer: 'Fantastique', explain: 'Hésitation du lecteur (ex. Maupassant).' },
        { type: 'mcq', prompt: 'La fatalité du destin caractérise le registre :', choices: ['Tragique', 'Comique', 'Lyrique', 'Ironique'], answer: 'Tragique', explain: 'Ex : Phèdre, Antigone.' }
      ]
    },
    {
      id: 'f3_vocab_grec',
      title: 'Formation des mots (racines grecques & latines)',
      summary: 'Comprendre instantanément un mot savant grâce aux préfixes et suffixes.',
      xpReward: 95,
      sheet: {
        points: [
          'bio = vie | chrono = temps | graph = écrire | logue = étude | philo = aimer | phobie = peur.',
          'Préfixes : anti- (contre), hyper- (très), hypo- (sous), poly- (plusieurs).'
        ],
        formula: 'Préfixe + Radical + Suffixe → Sens exact',
        example: 'Chronologie = étude (logos) du temps (chronos).'
      },
      questions: [
        { type: 'mcq', prompt: 'La racine grecque « chrono » signifie :', choices: ['Le temps', 'La terre', 'La lumière', 'La vie'], answer: 'Le temps', explain: 'Ex : chronomètre, chronologie.' },
        { type: 'mcq', prompt: 'Que signifie le préfixe « poly- » (ex. polygone) ?', choices: ['Plusieurs', 'Aucun', 'Contre', 'Petit'], answer: 'Plusieurs', explain: 'Polygone = plusieurs angles.' },
        { type: 'mcq', prompt: 'La racine « bio » signifie :', choices: ['La vie', 'L’eau', 'Le feu', 'Le son'], answer: 'La vie', explain: 'Ex : biologie, biodiversité.' },
        { type: 'mcq', prompt: 'Que signifie « hydro- » (ex. hydroélectrique) ?', choices: ['Eau', 'Air', 'Soleil', 'Pierre'], answer: 'Eau', explain: 'Du grec hydor.' },
        { type: 'mcq', prompt: 'Une personne qui aime les livres est un :', choices: ['Bibliophile', 'Bibliophobe', 'Chronographe', 'Biographe'], answer: 'Bibliophile', explain: 'biblio (livre) + phile (qui aime).' },
        { type: 'mcq', prompt: 'Que signifie le préfixe « anti- » ?', choices: ['Contre', 'Avant', 'Avec', 'Sous'], answer: 'Contre', explain: 'Ex : antibiotique, antithèse.' }
      ]
    }
  ]);

  append3e('pc', [
    {
      id: 'pc3_atomes_ions',
      title: 'Structure de l’atome et formation des ions',
      summary: 'Protons, neutrons, électrons, numéro atomique Z et charge d’un ion.',
      xpReward: 95,
      sheet: {
        points: [
          'Un atome est électriquement neutre : il possède autant de protons (+) dans le noyau que d’électrons (−) autour.',
          'Un ion est un atome qui a gagné (anion −) ou perdu (cation +) un ou plusieurs électrons.'
        ],
        formula: 'Atome neutre : Z protons = Z électrons   |   Na⁺ (1 e⁻ perdu), Cl⁻ (1 e⁻ gagné)',
        example: 'Le noyau est 100 000 fois plus petit que l’atome : l’atome est surtout fait de vide.'
      },
      questions: [
        { type: 'mcq', prompt: 'Un atome est électriquement :', choices: ['Neutre', 'Toujours positif', 'Toujours négatif', 'Variable'], answer: 'Neutre', explain: 'Autant de charges + que de charges −.' },
        { type: 'mcq', prompt: 'Un ion Na⁺ a :', choices: ['Perdu 1 électron', 'Gagné 1 électron', 'Perdu 1 proton', 'Gagné 2 neutrons'], answer: 'Perdu 1 électron', explain: 'Moins d’électrons négatifs → charge positive.' },
        { type: 'mcq', prompt: 'Quelle particule porte une charge négative ?', choices: ['L’électron', 'Le proton', 'Le neutron', 'Le noyau'], answer: 'L’électron', explain: 'Tourne autour du noyau.' },
        { type: 'input', prompt: 'Un atome de carbone a Z = 6. Combien possède-t-il d’électrons ?', answer: '6', explain: 'Neutralité électrique : 6 protons = 6 électrons.' },
        { type: 'mcq', prompt: 'Un ion Cl⁻ a :', choices: ['Gagné 1 électron', 'Perdu 1 électron', 'Perdu 1 neutron', 'Changé de noyau'], answer: 'Gagné 1 électron', explain: '1 électron en plus → charge −.' },
        { type: 'mcq', prompt: 'Où se concentre presque toute la masse de l’atome ?', choices: ['Dans le noyau', 'Dans les électrons', 'Dans le vide', 'Dans l’air'], answer: 'Dans le noyau', explain: 'Les électrons ont une masse négligeable.' }
      ]
    },
    {
      id: 'pc3_cinetique',
      title: 'Énergie cinétique et sécurité routière',
      summary: 'Calculer Ec = ½ m v² et comprendre la distance d’arrêt.',
      xpReward: 95,
      sheet: {
        points: [
          'L’énergie cinétique dépend de la masse (kg) et du CARRÉ de la vitesse (m/s).',
          'Distance d’arrêt = distance de réaction + distance de freinage.'
        ],
        formula: 'Ec = 0,5 × m × v²   (J, kg, m/s)   |   1 m/s = 3,6 km/h',
        example: 'Quand la vitesse est multipliée par 2, l’énergie cinétique (et la distance de freinage) est multipliée par 4 !'
      },
      questions: [
        { type: 'input', prompt: 'Un objet de 2 kg se déplace à 3 m/s. Calcule Ec (en Joules).', answer: '9', explain: '0,5 × 2 × 3² = 1 × 9 = 9 J.' },
        { type: 'mcq', prompt: 'Si la vitesse d’une voiture est multipliée par 3, Ec est :', choices: ['Multipliée par 9', 'Multipliée par 3', 'Doublée', 'Inchangée'], answer: 'Multipliée par 9', explain: '3² = 9.' },
        { type: 'input', prompt: 'Convertis 36 km/h en m/s.', answer: '10', explain: '36 ÷ 3,6 = 10 m/s.' },
        { type: 'mcq', prompt: 'Sur route mouillée, la distance de freinage :', choices: ['Augmente fortement', 'Diminue', 'Ne change pas', 'Devient nulle'], answer: 'Augmente fortement', explain: 'Moins d’adhérence des pneus.' },
        { type: 'mcq', prompt: 'La distance parcourue avant d’appuyer sur le frein est :', choices: ['La distance de réaction', 'La distance de freinage', 'La puissance', 'Le poids'], answer: 'La distance de réaction', explain: 'Environ 1 s chez un conducteur attentif.' },
        { type: 'input', prompt: 'Un cycliste roule à 10 m/s. Distance parcourue en 1 s de réaction (m) ?', answer: '10', explain: 'd = 10 × 1 = 10 m.' }
      ]
    },
    {
      id: 'pc3_signaux_ondes',
      title: 'Fréquence, ultrasons et ondes électromagnétiques',
      summary: 'Domaine audible humain (20 Hz – 20 kHz), infrasons, ultrasons et spectre.',
      xpReward: 95,
      sheet: {
        points: [
          'L’oreille humaine perçoit les sons de 20 Hz (graves) à 20 000 Hz (aigus).',
          'Au-delà de 20 000 Hz, ce sont des ultrasons (échographie, chauve-souris, sonar).'
        ],
        formula: 'f = 1 / T   (Hertz = 1 / secondes)',
        example: 'Le sonar d’un bateau mesure le temps d’aller-retour de l’ultrason pour trouver la profondeur.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel est le domaine de fréquences audible par l’humain ?', choices: ['20 Hz à 20 000 Hz', '0 Hz à 5 Hz', '1 MHz à 10 MHz', '100 Hz à 200 Hz'], answer: '20 Hz à 20 000 Hz', explain: 'En dessous : infrasons ; au-dessus : ultrasons.' },
        { type: 'mcq', prompt: 'Un son de fréquence 40 000 Hz est :', choices: ['Un ultrason', 'Un infrason', 'Un son grave audible', 'Un rayon X'], answer: 'Un ultrason', explain: 'Supérieur à 20 000 Hz.' },
        { type: 'mcq', prompt: 'L’unité de la fréquence est :', choices: ['Le Hertz (Hz)', 'Le Volt (V)', 'Le Newton (N)', 'Le Watt (W)'], answer: 'Le Hertz (Hz)', explain: 'Nombre de périodes par seconde.' },
        { type: 'mcq', prompt: 'Quel examen médical utilise des ultrasons ?', choices: ['L’échographie', 'La balance', 'Le voltmètre', 'Le thermomètre'], answer: 'L’échographie', explain: 'Inoffensif et précis.' },
        { type: 'mcq', prompt: 'Les ondes radio et la lumière visible voyagent dans le vide à :', choices: ['300 000 km/s', '340 m/s', '100 km/h', 'Ne voyagent pas'], answer: '300 000 km/s', explain: 'Même famille d’ondes électromagnétiques.' },
        { type: 'mcq', prompt: 'Un son très fort (en décibels, dB) peut provoquer :', choices: ['Des lésions auditives irréversibles', 'Une meilleure mémoire', 'Rien', 'Une baisse de fréquence'], answer: 'Des lésions auditives irréversibles', explain: 'Protéger ses oreilles dès 85 dB.' }
      ]
    }
  ]);

  append3e('svt', [
    {
      id: 'svt3_division',
      title: 'Mitose et méiose (transmission génétique)',
      summary: 'Conservation des 46 chromosomes (mitose) et brassage des gamètes (méiose).',
      xpReward: 95,
      sheet: {
        points: [
          'La mitose produit 2 cellules filles identiques à la cellule mère (46 chromosomes chacune) : croissance, cicatrisation.',
          'La méiose produit des gamètes à 23 chromosomes (un seul exemplaire de chaque paire).'
        ],
        formula: 'Mitose : 46 → 46 + 46   |   Méiose : 46 → 23 (gamètes)',
        example: 'Lors de la fécondation, 23 + 23 = 46 chromosomes sont rétablis dans la cellule-œuf.'
      },
      questions: [
        { type: 'input', prompt: 'Combien de chromosomes possède un gamète humain (ovule ou spermatozoïde) ?', answer: '23', explain: 'Moitié de 46 grâce à la méiose.' },
        { type: 'mcq', prompt: 'La mitose produit deux cellules filles :', choices: ['Génétiquement identiques', 'Toujours différentes', 'À 23 chromosomes', 'Sans noyau'], answer: 'Génétiquement identiques', explain: 'Permet le renouvellement cellulaire.' },
        { type: 'mcq', prompt: 'Quel processus explique l’unicité génétique de chaque individu ?', choices: ['La méiose et la fécondation aléatoire', 'La mitose seule', 'La respiration', 'La digestion'], answer: 'La méiose et la fécondation aléatoire', explain: 'Brassage des allèles.' },
        { type: 'mcq', prompt: 'Un caryotype permet de visualiser :', choices: ['Les paires de chromosomes classées', 'Le sang seul', 'Les microbes', 'Les os'], answer: 'Les paires de chromosomes classées', explain: 'Permet de repérer une anomalie chromosomique.' },
        { type: 'input', prompt: 'Combien de paires de chromosomes dans une cellule humaine normale ?', answer: '23', explain: '23 paires = 46 chromosomes.' },
        { type: 'mcq', prompt: 'Un allèle dominant s’exprime :', choices: ['Dès qu’il est présent en 1 exemplaire', 'Seulement en double exemplaire', 'Jamais', 'Uniquement chez la femme'], answer: 'Dès qu’il est présent en 1 exemplaire', explain: 'Contraire d’un allèle récessif.' }
      ]
    },
    {
      id: 'svt3_evolution',
      title: 'Évolution des espèces et sélection naturelle',
      summary: 'Mutations aléatoires, avantage reproductif et arbre du vivant (Darwin).',
      xpReward: 95,
      sheet: {
        points: [
          'Les espèces évoluent au cours des temps géologiques grâce à des mutations génétiques aléatoires.',
          'La sélection naturelle favorise les individus les mieux adaptés à leur milieu (ils se reproduisent davantage).'
        ],
        formula: 'Mutation aléatoire + Milieu → Sélection naturelle → Évolution',
        example: 'Tous les êtres vivants actuels partagent un ancêtre commun.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel scientifique a formulé la théorie de la sélection naturelle ?', choices: ['Charles Darwin', 'Newton', 'Pasteur', 'Gutenberg'], answer: 'Charles Darwin', explain: 'L’Origine des espèces (1859).' },
        { type: 'mcq', prompt: 'Une mutation génétique est :', choices: ['Aléatoire', 'Volontaire pour s’adapter', 'Toujours mortelle', 'Provoquée par la volonté'], answer: 'Aléatoire', explain: 'Elle peut être neutre, néfaste ou avantageuse.' },
        { type: 'mcq', prompt: 'Que prouve la présence de fossiles disparus (ex. dinosaures) ?', choices: ['Que les espèces évoluent et certaines disparaissent', 'Que rien ne change', 'Que la Terre a 100 ans', 'Rien'], answer: 'Que les espèces évoluent et certaines disparaissent', explain: 'Crises biologiques.' },
        { type: 'mcq', prompt: 'L’âge approximatif de la Terre est de :', choices: ['4,5 milliards d’années', '1 million d’années', '10 000 ans', '100 milliards d’années'], answer: '4,5 milliards d’années', explain: 'Formation du système solaire.' },
        { type: 'mcq', prompt: 'Dans un environnement pollué noirci, les papillons sombres survivent mieux car :', choices: ['Ils sont mieux camouflés des prédateurs', 'Ils choisissent leur couleur', 'Ils sont plus forts', 'Rien'], answer: 'Ils sont mieux camouflés des prédateurs', explain: 'Exemple célèbre de sélection naturelle.' },
        { type: 'mcq', prompt: 'Deux espèces actuelles partagent :', choices: ['Un ancêtre commun plus ou moins récent', 'Aucun lien', 'Exactement le même ADN', 'La même taille'], answer: 'Un ancêtre commun plus ou moins récent', explain: 'Parenté universelle du vivant.' }
      ]
    },
    {
      id: 'svt3_sante_micro',
      title: 'Microbiote, asepsie et antisepsie',
      summary: 'Différence entre bactéries utiles (flore intestinale) et microbes pathogènes.',
      xpReward: 95,
      sheet: {
        points: [
          'Le microbiote (milliards de micro-organismes utiles) aide à digérer et protège notre corps.',
          'Asepsie = prévenir la contamination (stérilisation, gants). Antisepsie = détruire les microbes présents sur une plaie.'
        ],
        formula: 'Asepsie (avant / prévention)   |   Antisepsie (après / désinfection)',
        example: 'Louis Pasteur a démontré le rôle des micro-organismes dans les infections.'
      },
      questions: [
        { type: 'mcq', prompt: 'Le microbiote intestinal est composé de :', choices: ['Milliards de micro-organismes utiles', 'Uniquement des virus mortels', 'Cellules osseuses', 'Plastique'], answer: 'Milliards de micro-organismes utiles', explain: 'Rôle clé dans la digestion et l’immunité.' },
        { type: 'mcq', prompt: 'Nettoyer une plaie avec un désinfectant est de :', choices: ['L’antisepsie', 'L’asepsie', 'La phagocytose', 'La mitose'], answer: 'L’antisepsie', explain: 'Détruit les microbes déjà entrés.' },
        { type: 'mcq', prompt: 'Stériliser les instruments chirurgicaux avant l’opération est de :', choices: ['L’asepsie', 'L’antisepsie', 'La vaccination', 'La digestion'], answer: 'L’asepsie', explain: 'Prévient toute contamination.' },
        { type: 'mcq', prompt: 'Prendre des antibiotiques inutilement entraîne :', choices: ['L’apparition de bactéries résistantes', 'La disparition des virus', 'Aucune conséquence', 'Une immunité totale'], answer: 'L’apparition de bactéries résistantes', explain: 'Enjeu majeur de santé publique.' },
        { type: 'mcq', prompt: 'Un virus se multiplie :', choices: ['Uniquement à l’intérieur d’une cellule vivante', 'Sur une table vide', 'Dans l’eau distillée', 'Dans un caillou'], answer: 'Uniquement à l’intérieur d’une cellule vivante', explain: 'Parasite cellulaire obligatoire.' },
        { type: 'mcq', prompt: 'Qui a mis au point le vaccin contre la rage en 1885 ?', choices: ['Louis Pasteur', 'Darwin', 'Newton', 'Galilée'], answer: 'Louis Pasteur', explain: 'Pionnier de la microbiologie.' }
      ]
    }
  ]);

  append3e('hg', [
    {
      id: 'hg3_decolonisation',
      title: 'Décolonisation et monde multipolaire',
      summary: 'Indépendance de l’Inde (1947), guerre d’Algérie (1954–1962) et nouveaux équilibres.',
      xpReward: 95,
      sheet: {
        points: [
          'Après 1945, les empires coloniaux européens s’effondrent : indépendance de l’Inde (1947), guerre d’Algérie (1954–1962).',
          'En 1955, la conférence de Bandung affirme l’émergence des pays non-alignés (Tiers-Monde).'
        ],
        formula: '1947 (Inde)  |  1954–1962 (Algérie)  |  1991 (Fin URSS)',
        example: 'Le monde d’après 1991 devient multipolaire (États-Unis, UE, Chine, Inde…).'
      },
      questions: [
        { type: 'input', prompt: 'En quelle année l’Inde devient-elle indépendante ?', answer: '1947', explain: 'Figure majeure : Gandhi (non-violence).' },
        { type: 'mcq', prompt: 'Quels accords mettent fin à la guerre d’Algérie en 1962 ?', choices: ['Accords d’Évian', 'Traité de Rome', 'Traité de Verdun', 'Accords de Maastricht'], answer: 'Accords d’Évian', explain: 'Mars 1962.' },
        { type: 'mcq', prompt: 'Quelle conférence réunit les pays décolonisés en 1955 ?', choices: ['Conférence de Bandung', 'Congrès de Vienne', 'Sommet de Berlin', 'G7'], answer: 'Conférence de Bandung', explain: 'Indonésie, 29 pays représentés.' },
        { type: 'mcq', prompt: 'En quelle année l’URSS disparaît-elle ?', choices: ['1991', '1945', '1962', '1918'], answer: '1991', explain: 'Fin définitive de la Guerre froide.' },
        { type: 'mcq', prompt: 'Qui est la figure emblématique de la décolonisation pacifique de l’Inde ?', choices: ['Gandhi', 'Napoléon', 'Jules César', 'Churchill'], answer: 'Gandhi', explain: 'Marche du sel, non-violence.' },
        { type: 'mcq', prompt: 'Un monde « multipolaire » est dominé par :', choices: ['Plusieurs grandes puissances', 'Une seule cité', 'Aucun État', 'Deux blocs stricts'], answer: 'Plusieurs grandes puissances', explain: 'États-Unis, Chine, UE, Inde…' }
      ]
    },
    {
      id: 'hg3_5e_republique',
      title: 'La Ve République (de 1958 à nos jours)',
      summary: 'Charles de Gaulle, Constitution de 1958 et rôle du Président.',
      xpReward: 95,
      sheet: {
        points: [
          'En 1958, Charles de Gaulle fonde la Ve République pour assurer la stabilité du pouvoir exécutif.',
          'Depuis 1962, le président est élu au suffrage universel direct ; depuis 2000, son mandat dure 5 ans (quinquennat).'
        ],
        formula: '1958 (Constitution)  |  1962 (élection directe)  |  1981 (alternance)',
        example: 'Le président nomme le Premier ministre et préside le Conseil des ministres.'
      },
      questions: [
        { type: 'input', prompt: 'En quelle année la Constitution de la Ve République est-elle adoptée ?', answer: '1958', explain: 'Portée par Charles de Gaulle.' },
        { type: 'input', prompt: 'Combien d’années dure un mandat présidentiel actuel (quinquennat) ?', answer: '5', explain: 'Réduit de 7 à 5 ans en 2000.' },
        { type: 'mcq', prompt: 'Depuis quelle année le président est-il élu au suffrage universel direct ?', choices: ['1962', '1918', '1945', '2002'], answer: '1962', explain: 'Référendum voulu par de Gaulle.' },
        { type: 'mcq', prompt: 'Qui détient le pouvoir d’adopter le budget et les lois ?', choices: ['Le Parlement', 'Les maires', 'La presse', 'Les préfets'], answer: 'Le Parlement', explain: 'Assemblée nationale et Sénat.' },
        { type: 'mcq', prompt: 'En 1981, quelle est la première grande alternance de la Ve République ?', choices: ['Élection de François Mitterrand', 'Chute du mur', 'Traité de Rome', 'Guerre d’Algérie'], answer: 'Élection de François Mitterrand', explain: 'Arrivée de la gauche au pouvoir.' },
        { type: 'mcq', prompt: 'Quelle loi abolit la peine de mort en France en 1981 ?', choices: ['Loi Badinter', 'Loi de 1905', 'Code civil', 'Traité de Maastricht'], answer: 'Loi Badinter', explain: 'Portée par Robert Badinter.' }
      ]
    },
    {
      id: 'hg3_france_ue',
      title: 'La France, ses régions et l’Union européenne',
      summary: 'Métropoles, espaces productifs, Outre-mer et rôle de l’UE.',
      xpReward: 95,
      sheet: {
        points: [
          'La France est très connectée à l’UE (marché unique, espace Schengen, euro).',
          'Les DROM (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte) donnent à la France la 2e ZEE maritime mondiale.'
        ],
        formula: 'UE : 27 États membres  |  ZEE française : 2e mondiale',
        example: 'Le TGV et les autoroutes renforcent le poids de Paris et des grandes métropoles régionales.'
      },
      questions: [
        { type: 'input', prompt: 'Combien d’États membres compte l’Union européenne (depuis 2020) ?', answer: '27', explain: 'Après le Brexit du Royaume-Uni.' },
        { type: 'mcq', prompt: 'Que permet l’espace Schengen ?', choices: ['La libre circulation des personnes sans contrôle interne', 'La monnaie unique', 'L’impôt unique', 'La langue unique'], answer: 'La libre circulation des personnes sans contrôle interne', explain: 'Facilite études, travail et tourisme.' },
        { type: 'mcq', prompt: 'Quel traité crée officiellement l’Union européenne en 1992 ?', choices: ['Traité de Maastricht', 'Traité de Rome', 'Traité de Versailles', 'Traité de Verdun'], answer: 'Traité de Maastricht', explain: 'Prépare aussi l’euro.' },
        { type: 'mcq', prompt: 'Grâce à l’Outre-mer, la France possède la … zone économique maritime mondiale.', choices: ['2e', '10e', '50e', '100e'], answer: '2e', explain: 'Juste derrière les États-Unis.' },
        { type: 'mcq', prompt: 'Quel secteur emploie le plus d’actifs en France ?', choices: ['Les services (tertiaire)', 'L’agriculture', 'Les mines', 'La pêche'], answer: 'Les services (tertiaire)', explain: 'Plus de 75% des emplois.' },
        { type: 'mcq', prompt: 'Le pôle aéronautique Airbus majeur en France se trouve à :', choices: ['Toulouse', 'Brest', 'Ajaccio', 'Nancy'], answer: 'Toulouse', explain: 'Cluster industriel de niveau mondial.' }
      ]
    }
  ]);

  append3e('anglais', [
    {
      id: 'en3_reported',
      title: 'Discours indirect en anglais (Reported Speech)',
      summary: 'Backshift des temps (present → past, will → would, can → could).',
      xpReward: 95,
      sheet: {
        points: [
          'Quand on rapporte des paroles au passé (« He said that… »), les temps reculent d’un cran.',
          'am/is → was | are → were | will → would | can → could.'
        ],
        formula: '« I am tired. » → She said (that) she was tired.',
        example: '« I will call you. » → He said he would call me.'
      },
      questions: [
        { type: 'mcq', prompt: '« I can swim. » → He said that he … swim.', choices: ['could', 'can', 'will', 'would'], answer: 'could', explain: 'can recule en could.' },
        { type: 'mcq', prompt: '« I will come. » → She said she … come.', choices: ['would', 'will', 'was', 'did'], answer: 'would', explain: 'will recule en would.' },
        { type: 'mcq', prompt: '« We are happy. » → They said they … happy.', choices: ['were', 'are', 'was', 'have'], answer: 'were', explain: 'are recule en were.' },
        { type: 'mcq', prompt: 'Quel verbe introducteur est suivi directement d’une personne (« me ») ?', choices: ['tell (told me)', 'say (said me)', 'speak', 'talk'], answer: 'tell (told me)', explain: 'He told me / He said to me.' },
        { type: 'mcq', prompt: '« Tomorrow » au discours indirect devient :', choices: ['the next day', 'yesterday', 'last week', 'now'], answer: 'the next day', explain: 'Transposition temporelle.' },
        { type: 'mcq', prompt: '« I like jazz. » → He said he … jazz.', choices: ['liked', 'like', 'likes', 'will like'], answer: 'liked', explain: 'Présent simple → prétérit.' }
      ]
    },
    {
      id: 'en3_wish_regret',
      title: 'Souhaits et regrets (I wish / If only)',
      summary: 'Exprimer un souhait présent (I wish + prétérit) ou un regret passé (had + PP).',
      xpReward: 95,
      sheet: {
        points: [
          'Souhait dans le présent : I wish + prétérit (ex : I wish I had more time).',
          'Regret dans le passé : I wish + past perfect (had + PP).'
        ],
        formula: 'Présent : I wish I were…   |   Passé : I wish I had studied…',
        example: '« If only I had listened to the teacher! »'
      },
      questions: [
        { type: 'mcq', prompt: '« I wish I … taller. » (souhait présent)', choices: ['were', 'am', 'will be', 'have been'], answer: 'were', explain: 'Subjonctif/prétérit « were » après I wish.' },
        { type: 'mcq', prompt: '« I wish I … harder last night. » (regret passé)', choices: ['had studied', 'studied', 'study', 'will study'], answer: 'had studied', explain: 'Regret passé → past perfect.' },
        { type: 'mcq', prompt: 'Que signifie « If only I knew! » ?', choices: ['Si seulement je savais !', 'Je sais tout !', 'Je saurai demain', 'Je ne veux pas'], answer: 'Si seulement je savais !', explain: 'Souhait fort.' },
        { type: 'mcq', prompt: '« I wish it … raining. » (souhait que ça s’arrête)', choices: ['would stop', 'stops', 'is stopping', 'stop'], answer: 'would stop', explain: 'I wish + would pour un changement souhaité.' },
        { type: 'mcq', prompt: 'Après « I wish » pour un souhait irréel présent, on met :', choices: ['Le prétérit', 'Le futur', 'L’impératif', 'Le présent'], answer: 'Le prétérit', explain: 'Ex : I wish I had a dog.' },
        { type: 'mcq', prompt: '« She regrets … late. »', choices: ['arriving', 'arrive', 'arrived', 'to arrived'], answer: 'arriving', explain: 'Regret + V-ing.' }
      ]
    },
    {
      id: 'en3_phrasal',
      title: 'Phrasal verbs & faux amis courants',
      summary: 'Éviter les pièges (actually, eventually, library) et maîtriser give up, look for…',
      xpReward: 95,
      sheet: {
        points: [
          'give up = abandonner | look for = chercher | turn off = éteindre | find out = découvrir.',
          'Faux amis : actually = en fait | eventually = finalement | library = bibliothèque.'
        ],
        formula: 'look at (regarder) | look for (chercher) | look after (s’occuper de)',
        example: '« Never give up! Actually, you are doing great. »'
      },
      questions: [
        { type: 'mcq', prompt: 'Que signifie « actually » ?', choices: ['En fait / réellement', 'Actuellement', 'Seulement', 'Bientôt'], answer: 'En fait / réellement', explain: '« actuellement » se dit « currently ».' },
        { type: 'mcq', prompt: 'Que signifie « give up » ?', choices: ['Abandonner', 'Donner un cadeau', 'Se lever', 'Ouvrir'], answer: 'Abandonner', explain: 'Ex : Don’t give up.' },
        { type: 'mcq', prompt: 'Que signifie « look after » ?', choices: ['S’occuper de', 'Chercher', 'Regarder derrière', 'Courir'], answer: 'S’occuper de', explain: 'Ex : look after my little brother.' },
        { type: 'mcq', prompt: 'Que signifie « eventually » ?', choices: ['Finalement', 'Éventuellement', 'Hier', 'Jamais'], answer: 'Finalement', explain: 'Au bout du compte.' },
        { type: 'mcq', prompt: 'Pour « éteindre la lumière » :', choices: ['turn off the light', 'turn on the light', 'give up the light', 'look for the light'], answer: 'turn off the light', explain: 'turn off = éteindre, turn on = allumer.' },
        { type: 'mcq', prompt: 'Que signifie « find out » ?', choices: ['Découvrir / apprendre', 'Oublier', 'Sortir dehors', 'Perdre'], answer: 'Découvrir / apprendre', explain: 'Ex : I want to find out the truth.' }
      ]
    }
  ]);

  append3e('techno', [
    {
      id: 't3_algo_complex',
      title: 'Complexité, tri et recherche binaire',
      summary: 'Comprendre pourquoi la recherche dichotomique trouve 1 élément sur 1 000 en 10 coups.',
      xpReward: 95,
      sheet: {
        points: [
          'Recherche linéaire : on vérifie chaque case une par une (lent sur une grande liste).',
          'Recherche dichotomique (sur liste TRIÉE) : on divise la zone de recherche par 2 à chaque étape.'
        ],
        formula: 'log₂(1 024) = 10 étapes max en dichotomie',
        example: 'Deviner un nombre entre 1 et 100 avec « plus grand / plus petit » demande au maximum 7 essais !'
      },
      questions: [
        { type: 'mcq', prompt: 'Quelle condition est obligatoire pour une recherche dichotomique ?', choices: ['La liste doit être triée', 'La liste doit être vide', 'Tout doit être pair', 'Aucune'], answer: 'La liste doit être triée', explain: 'Sinon on ne peut pas éliminer une moitié.' },
        { type: 'input', prompt: 'Combien d’étapes au maximum pour trouver 1 élément parmi 1 024 en coupant par 2 ?', answer: '10', explain: '2¹⁰ = 1 024.' },
        { type: 'mcq', prompt: 'Quelle méthode est la plus rapide sur 1 million d’éléments triés ?', choices: ['Recherche dichotomique (~20 essais)', 'Recherche linéaire', 'Au hasard', 'Identique'], answer: 'Recherche dichotomique (~20 essais)', explain: 'Gain exponentiel.' },
        { type: 'input', prompt: 'Couper par 2 : combien d’essais max entre 1 et 8 ?', answer: '3', explain: '2³ = 8.' },
        { type: 'mcq', prompt: 'Un algorithme qui parcourt une liste de n éléments en n opérations a une complexité :', choices: ['Linéaire O(n)', 'Constante O(1)', 'Nulle', 'Infinie'], answer: 'Linéaire O(n)', explain: 'Proportionnelle à la taille.' },
        { type: 'mcq', prompt: 'Trier une liste sert surtout à :', choices: ['Accélérer les recherches et analyses', 'Augmenter les bugs', 'Allourdir le fichier', 'Rien'], answer: 'Accélérer les recherches et analyses', explain: 'Fondamental en informatique.' }
      ]
    },
    {
      id: 't3_web_https',
      title: 'Architecture web, HTML/CSS et API',
      summary: 'Requête client-serveur, codes HTTP (200, 404, 500) et structuration.',
      xpReward: 95,
      sheet: {
        points: [
          'HTML structure le contenu, CSS gère la mise en forme, JavaScript ajoute l’interactivité.',
          'Code HTTP 200 = OK, 404 = page introuvable, 500 = erreur serveur.'
        ],
        formula: 'Navigateur (client) ⇄ Requête / Réponse HTTP ⇄ Serveur',
        example: 'Une API permet à deux applications d’échanger des données (souvent en JSON).'
      },
      questions: [
        { type: 'input', prompt: 'Quel code HTTP signifie « page introuvable » (3 chiffres) ?', answer: '404', explain: '404 Not Found.' },
        { type: 'input', prompt: 'Quel code HTTP signifie « succès / OK » (3 chiffres) ?', answer: '200', explain: '200 OK.' },
        { type: 'mcq', prompt: 'Quel langage gère les couleurs, tailles et mises en page web ?', choices: ['CSS', 'HTML seul', 'SQL', 'Binaire'], answer: 'CSS', explain: 'Cascading Style Sheets.' },
        { type: 'mcq', prompt: 'Quel langage rend une page web interactive dans le navigateur ?', choices: ['JavaScript', 'PDF', 'PNG', 'CSV'], answer: 'JavaScript', explain: 'Exécuté côté client.' },
        { type: 'mcq', prompt: 'Quel format texte léger est très utilisé par les API ?', choices: ['JSON', 'MP3', 'EXE', 'JPG'], answer: 'JSON', explain: 'JavaScript Object Notation.' },
        { type: 'mcq', prompt: 'Le rôle principal du HTML est de :', choices: ['Structurer le contenu (titres, paragraphes, liens)', 'Chiffrer le Wi-Fi', 'Refroidir le PC', 'Imprimer'], answer: 'Structurer le contenu (titres, paragraphes, liens)', explain: 'HyperText Markup Language.' }
      ]
    },
    {
      id: 't3_cyber_attaque',
      title: 'Sécurité : injections, sauvegardes & règle 3-2-1',
      summary: 'Défendre ses données contre ransomwares, fuites et erreurs humaines.',
      xpReward: 95,
      sheet: {
        points: [
          'Règle de sauvegarde 3-2-1 : 3 copies, sur 2 supports différents, dont 1 hors site (déconnectée).',
          'Ne jamais faire confiance aux entrées utilisateur non vérifiées dans un programme.'
        ],
        formula: '3 copies · 2 supports différents · 1 hors site',
        example: 'En cas de ransomware, seule une sauvegarde hors ligne saine garantit la récupération.'
      },
      questions: [
        { type: 'mcq', prompt: 'Que signifie le « 1 » dans la règle de sauvegarde 3-2-1 ?', choices: ['1 copie hors site / déconnectée', '1 seul mot de passe', '1 seul disque', '1 fichier'], answer: '1 copie hors site / déconnectée', explain: 'Protège contre incendie, vol ou ransomware.' },
        { type: 'mcq', prompt: 'Un logiciel qui chiffre tes fichiers pour réclamer de l’argent est :', choices: ['Un ransomware (rançongiciel)', 'Un antivirus', 'Un compilateur', 'Un routeur'], answer: 'Un ransomware (rançongiciel)', explain: 'Ne jamais payer ; restaurer ses sauvegardes.' },
        { type: 'mcq', prompt: 'Pourquoi installer rapidement les mises à jour de sécurité ?', choices: ['Pour corriger les failles connues', 'Pour remplir le disque', 'Pour ralentir le PC', 'Rien'], answer: 'Pour corriger les failles connues', explain: 'Correctifs (patchs) critiques.' },
        { type: 'mcq', prompt: 'Un gestionnaire de mots de passe sert à :', choices: ['Créer et mémoriser des mots de passe uniques et forts', 'Partager son code', 'Désactiver HTTPS', 'Rien'], answer: 'Créer et mémoriser des mots de passe uniques et forts', explain: 'Recommandation cybersécurité n°1.' },
        { type: 'mcq', prompt: 'Qu’est-ce qu’une faille d’ingénierie sociale ?', choices: ['Manipuler un humain pour obtenir un accès', 'Casser un câble', 'Surchauffer le CPU', 'Supprimer une image'], answer: 'Manipuler un humain pour obtenir un accès', explain: 'Phishing, faux support technique…' },
        { type: 'mcq', prompt: 'Avant d’ouvrir une pièce jointe inattendue, il faut :', choices: ['Vérifier l’expéditeur par un autre canal', 'L’ouvrir immédiatement', 'Désactiver l’antivirus', 'La transférer à tous'], answer: 'Vérifier l’expéditeur par un autre canal', explain: 'Réflexe essentiel.' }
      ]
    }
  ]);
})();
