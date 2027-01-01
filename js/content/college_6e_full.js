window.Adilou = window.Adilou || {};
window.Adilou.CollegeContent = window.Adilou.CollegeContent || {};

(function () {
  function append6e(subjectId, chapters) {
    const subj = window.Adilou.CollegeContent[subjectId];
    if (!subj || !subj.levels || !Array.isArray(subj.levels['6e'])) return;
    const existingIds = new Set(subj.levels['6e'].map(c => c.id));
    chapters.forEach(ch => {
      if (!existingIds.has(ch.id)) subj.levels['6e'].push(ch);
    });
  }

  // --- MATHÉMATIQUES 6e (4 nouveaux chapitres → 7 au total) ---
  append6e('maths', [
    {
      id: 'm6_decimaux',
      title: 'Nombres décimaux, ordre et arrondi',
      summary: 'Lire les rangs (dixièmes, centièmes), comparer et encadrer un nombre décimal.',
      xpReward: 70,
      sheet: {
        points: [
          'Dans un nombre décimal, le 1er chiffre après la virgule est le chiffre des dixièmes, le 2e des centièmes, le 3e des millièmes.',
          'Pour comparer deux décimaux, on compare d’abord la partie entière, puis les dixièmes, puis les centièmes.',
          'Ajouter des zéros à droite de la partie décimale ne change pas le nombre (4,5 = 4,50).'
        ],
        formula: '4,5 = 4 + 5/10   |   4,28 < 4,3 (car 2 dixièmes < 3 dixièmes)',
        example: 'Entre 3,19 et 3,2, le plus grand est 3,2 (= 3,20).'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel nombre est le plus grand ?', choices: ['4,29', '4,3', '4,09', '4,295'], answer: '4,3', explain: '4,3 = 4,300 qui est plus grand que 4,295.' },
        { type: 'mcq', prompt: 'Dans 12,47, que représente le chiffre 7 ?', choices: ['Dixième', 'Centième', 'Millième', 'Unité'], answer: 'Centième', explain: 'C’est le 2e chiffre après la virgule.' },
        { type: 'input', prompt: 'Quel est l’arrondi à l’unité de 8,7 ?', answer: '9', explain: '7 ≥ 5, donc on arrondit à l’entier supérieur (9).' },
        { type: 'mcq', prompt: 'Quel nombre est compris entre 2,4 et 2,5 ?', choices: ['2,39', '2,45', '2,51', '2,6'], answer: '2,45', explain: '2,40 < 2,45 < 2,50.' },
        { type: 'input', prompt: 'Écris sous forme décimale : 6 + 3/10.', answer: '6,3', explain: '3 dixièmes s’écrit ,3.' },
        { type: 'mcq', prompt: 'Quelle écriture est égale à 5,20 ?', choices: ['5,02', '5,2', '52,0', '0,52'], answer: '5,2', explain: 'Le zéro inutile à droite peut être supprimé.' }
      ]
    },
    {
      id: 'm6_operations',
      title: 'Priorités et division euclidienne',
      summary: 'Enchaîner des calculs dans le bon ordre, trouver quotient, reste et critères de divisibilité.',
      xpReward: 70,
      sheet: {
        points: [
          'On calcule toujours en premier les parenthèses, puis les multiplications/divisions, puis les additions/soustractions.',
          'Dans une division euclidienne, le reste est toujours strictement inférieur au diviseur.',
          'Un nombre est divisible par 3 si la somme de ses chiffres est un multiple de 3.'
        ],
        formula: 'Dividende = (Diviseur × Quotient) + Reste   (avec Reste < Diviseur)',
        example: '17 ÷ 5 : quotient 3 et reste 2, car 17 = (5 × 3) + 2.'
      },
      questions: [
        { type: 'input', prompt: 'Calcule : 4 + 3 × 5', answer: '19', explain: 'Priorité à la multiplication : 3×5 = 15, puis 4+15 = 19.' },
        { type: 'input', prompt: 'Calcule : (4 + 3) × 5', answer: '35', explain: 'Parenthèses d’abord : 7 × 5 = 35.' },
        { type: 'input', prompt: 'Quel est le reste de la division euclidienne de 23 par 4 ?', answer: '3', explain: '4×5 = 20, et 23 − 20 = 3.' },
        { type: 'mcq', prompt: 'Quel nombre est divisible par 3 ?', choices: ['14', '25', '42', '52'], answer: '42', explain: '4 + 2 = 6, qui est un multiple de 3.' },
        { type: 'mcq', prompt: 'Un nombre divisible par 2 ET par 5 se termine forcément par :', choices: ['2', '5', '0', '8'], answer: '0', explain: 'Seuls les nombres finissant par 0 sont multiples de 10.' },
        { type: 'input', prompt: 'Quel est le quotient entier de 38 ÷ 6 ?', answer: '6', explain: '6×6 = 36 ≤ 38 (reste 2).' }
      ]
    },
    {
      id: 'm6_proportionnalite',
      title: 'Proportionnalité et passage à l’unité',
      summary: 'Résoudre des situations concrètes de recettes, prix et pourcentages simples.',
      xpReward: 70,
      sheet: {
        points: [
          'Pour passer à l’unité, on cherche d’abord le prix (ou la quantité) pour 1.',
          '25% = un quart (÷4), 50% = la moitié (÷2), 10% = un dixième (÷10).'
        ],
        formula: '10% → ÷10   |   25% → ÷4   |   50% → ÷2   |   100% → tout',
        example: '4 stylos coûtent 8 € → 1 stylo coûte 2 € → 7 stylos coûtent 14 €.'
      },
      questions: [
        { type: 'input', prompt: '4 pommes coûtent 6 €. Combien coûtent 2 pommes ?', answer: '3', explain: 'La moitié de 4 pommes coûte la moitié de 6 € = 3 €.' },
        { type: 'input', prompt: 'Calcule 25% de 80.', answer: '20', explain: '25% = le quart : 80 ÷ 4 = 20.' },
        { type: 'input', prompt: 'Calcule 10% de 170.', answer: '17', explain: '10% = divisé par 10 : 170 ÷ 10 = 17.' },
        { type: 'mcq', prompt: 'Une recette pour 2 personnes demande 150 g de farine. Pour 6 personnes il faut :', choices: ['300 g', '450 g', '600 g', '250 g'], answer: '450 g', explain: '6 = 2 × 3, donc 150 × 3 = 450 g.' },
        { type: 'input', prompt: 'Calcule 50% de 64.', answer: '32', explain: '50% = la moitié : 64 ÷ 2 = 32.' },
        { type: 'mcq', prompt: 'Quelle situation est proportionnelle ?', choices: ['L’âge et la taille', 'Le nombre de pommes identiques et le prix', 'Le score au foot et la durée', 'La météo et le jour'], answer: 'Le nombre de pommes identiques et le prix', explain: 'Prix unitaire constant.' }
      ]
    },
    {
      id: 'm6_solides',
      title: 'Solides et volumes (pavé droit, cube)',
      summary: 'Identifier faces, arêtes, sommets et calculer le volume d’un pavé droit.',
      xpReward: 70,
      sheet: {
        points: [
          'Un pavé droit (ou un cube) possède 6 faces, 12 arêtes et 8 sommets.',
          'Le volume mesure l’espace occupé en 3D (cm³, dm³, m³).',
          '1 dm³ = 1 litre (L).'
        ],
        formula: 'Pavé droit : V = L × l × h   |   Cube : V = c × c × c',
        example: 'Pavé de 5 cm × 3 cm × 2 cm : V = 5 × 3 × 2 = 30 cm³.'
      },
      questions: [
        { type: 'input', prompt: 'Combien de faces possède un cube ?', answer: '6', explain: 'Un dé cubique est numéroté de 1 à 6 : 6 faces.' },
        { type: 'input', prompt: 'Combien de sommets possède un pavé droit ?', answer: '8', explain: '4 sommets en haut + 4 en bas = 8.' },
        { type: 'input', prompt: 'Volume (cm³) d’un cube de côté 3 cm ?', answer: '27', explain: '3 × 3 × 3 = 27 cm³.' },
        { type: 'input', prompt: 'Volume (cm³) d’un pavé de 6 cm × 4 cm × 2 cm ?', answer: '48', explain: '6 × 4 × 2 = 48 cm³.' },
        { type: 'mcq', prompt: 'Combien vaut 1 dm³ en litres ?', choices: ['0,1 L', '1 L', '10 L', '100 L'], answer: '1 L', explain: 'Correspondance fondamentale : 1 dm³ = 1 L.' },
        { type: 'input', prompt: 'Combien d’arêtes possède un pavé droit ?', answer: '12', explain: '4 en haut, 4 en bas, 4 verticales = 12.' }
      ]
    }
  ]);

  // --- FRANÇAIS 6e (3 nouveaux chapitres → 6 au total) ---
  append6e('francais', [
    {
      id: 'f6_accords',
      title: 'Accords dans le groupe nominal et sujet-verbe',
      summary: 'Accorder déterminant, nom, adjectif et trouver le bon sujet même éloigné.',
      xpReward: 70,
      sheet: {
        points: [
          'Dans le groupe nominal (GN), le déterminant et l’adjectif s’accordent en genre et en nombre avec le nom noyau.',
          'Le verbe s’accorde toujours avec son sujet (encadre par « C’est … qui »).'
        ],
        formula: 'Dét. + Nom + Adj. → même genre/nombre   |   Sujet ↔ Verbe',
        example: '« Les petites fleurs blanches poussent au printemps. »'
      },
      questions: [
        { type: 'mcq', prompt: 'Accorde : « Des chats … (noir) »', choices: ['noir', 'noire', 'noirs', 'noires'], answer: 'noirs', explain: 'Masculin pluriel : -s.' },
        { type: 'mcq', prompt: 'Accorde : « Les élèves de la classe … (travailler) »', choices: ['travaille', 'travaillent', 'travailles', 'travaillons'], answer: 'travaillent', explain: 'Le sujet est « Les élèves » (3e pers. pl.).' },
        { type: 'mcq', prompt: 'Accorde : « Une histoire … (passionnant) »', choices: ['passionnant', 'passionnante', 'passionnants', 'passionnantes'], answer: 'passionnante', explain: 'Féminin singulier.' },
        { type: 'mcq', prompt: 'Dans « Au loin brillent les étoiles », le sujet est :', choices: ['Au loin', 'les étoiles', 'brillent', 'aucun'], answer: 'les étoiles', explain: 'Sujet inversé : ce sont les étoiles qui brillent.' },
        { type: 'mcq', prompt: 'Pluriel de « un journal » :', choices: ['des journals', 'des journaux', 'des journeaux', 'des journal'], answer: 'des journaux', explain: 'La plupart des noms en -al font leur pluriel en -aux.' },
        { type: 'mcq', prompt: '« Ma sœur et moi … au cinéma. »', choices: ['va', 'vais', 'allons', 'vont'], answer: 'allons', explain: 'Sujet équivalent à « nous ».' }
      ]
    },
    {
      id: 'f6_homophones',
      title: 'Homophones : a/à, et/est, son/sont, ou/où',
      summary: 'Utiliser l’astuce de remplacement pour ne plus jamais confondre.',
      xpReward: 70,
      sheet: {
        points: [
          'a (verbe avoir) → remplace par « avait ». à = préposition.',
          'est (verbe être) → remplace par « était ». et = « et puis ».',
          'sont (verbe être) → « étaient ». son = « mon/ton ».',
          'où = lieu/temps. ou = « ou bien ».'
        ],
        formula: 'a→avait | est→était | sont→étaient | ou→ou bien',
        example: '« Il a (avait) faim et (et puis) son (mon) sac est (était) prêt. »'
      },
      questions: [
        { type: 'mcq', prompt: 'Complète : « Elle … un vélo rouge. »', choices: ['a', 'à'], answer: 'a', explain: 'On peut dire « Elle avait un vélo rouge ».' },
        { type: 'mcq', prompt: 'Complète : « Il va … la piscine. »', choices: ['a', 'à'], answer: 'à', explain: 'On ne peut pas dire « Il va avait » → préposition à.' },
        { type: 'mcq', prompt: 'Complète : « Paul … Léa jouent. »', choices: ['et', 'est'], answer: 'et', explain: '« Paul et puis Léa » → conjonction et.' },
        { type: 'mcq', prompt: 'Complète : « Les livres … sur la table. »', choices: ['son', 'sont'], answer: 'sont', explain: '« Les livres étaient » → verbe être.' },
        { type: 'mcq', prompt: 'Complète : « Tu préfères le bleu … le vert ? »', choices: ['ou', 'où'], answer: 'ou', explain: 'Choix : « ou bien » → sans accent.' },
        { type: 'mcq', prompt: 'Complète : « La ville … j’habite est calme. »', choices: ['ou', 'où'], answer: 'où', explain: 'Indique un lieu → avec accent grave.' }
      ]
    },
    {
      id: 'f6_imparfait_pc',
      title: 'Imparfait et passé composé',
      summary: 'Conjuguer deux temps majeurs du passé et accorder l’auxiliaire.',
      xpReward: 70,
      sheet: {
        points: [
          'Imparfait : terminaisons identiques pour TOUS les verbes : -ais, -ais, -ait, -ions, -iez, -aient.',
          'Passé composé : auxiliaire avoir/être au présent + participe passé.'
        ],
        formula: 'Passé composé = (avoir / être) + participe passé',
        example: 'Je mangeais (imp.) / J’ai mangé (PC) / Elle est partie (PC avec être).'
      },
      questions: [
        { type: 'input', prompt: 'Conjugue « parler » à l’imparfait avec « nous ».', answer: 'parlions', explain: 'Radical parl- + -ions.' },
        { type: 'mcq', prompt: '« Hier, ils … un gâteau. »', choices: ['ont fait', 'on fait', 'ont fais', 'faisaient'], answer: 'ont fait', explain: 'Action ponctuelle passée avec avoir.' },
        { type: 'mcq', prompt: 'Quelle terminaison d’imparfait va avec « ils » ?', choices: ['-ais', '-ait', '-aient', '-ons'], answer: '-aient', explain: '3e personne du pluriel : -aient.' },
        { type: 'mcq', prompt: 'Participe passé de « finir » :', choices: ['finir', 'fini', 'finit', 'finie'], answer: 'fini', explain: '2e groupe : participe en -i.' },
        { type: 'mcq', prompt: 'Avec quel auxiliaire conjugue-t-on « aller » au passé composé ?', choices: ['avoir', 'être', 'faire', 'dire'], answer: 'être', explain: '« Je suis allé(e) ».' },
        { type: 'input', prompt: 'Conjugue « être » à l’imparfait avec « tu ».', answer: 'étais', explain: 'Radical ét- + -ais = étais.' }
      ]
    }
  ]);

  // --- PHYSIQUE-CHIMIE 6e (3 nouveaux chapitres → 6 au total) ---
  append6e('pc', [
    {
      id: 'pc6_matiere',
      title: 'Propriétés et états de la matière',
      summary: 'Distinguer solide, liquide, gaz et comparer forme et volume.',
      xpReward: 70,
      sheet: {
        points: [
          'Solide : forme propre et volume propre.',
          'Liquide : pas de forme propre (prend celle du récipient), surface libre plane et horizontale.',
          'Gaz : ni forme propre ni volume propre (compressible et expansible).'
        ],
        formula: 'Solide (forme fixe) | Liquide (coule) | Gaz (remplit tout)',
        example: 'On peut comprimer l’air dans une seringue bouchée : c’est un gaz.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel état n’a ni forme propre ni volume propre ?', choices: ['Solide', 'Liquide', 'Gaz', 'Glace'], answer: 'Gaz', explain: 'Un gaz occupe tout l’espace disponible.' },
        { type: 'mcq', prompt: 'La surface libre d’un liquide au repos est toujours :', choices: ['Verticale', 'Plane et horizontale', 'En triangle', 'Bombée'], answer: 'Plane et horizontale', explain: 'Principe du niveau à bulle.' },
        { type: 'mcq', prompt: 'Quel instrument mesure la masse ?', choices: ['Balance', 'Éprouvette', 'Règle', 'Voltmètre'], answer: 'Balance', explain: 'La masse s’exprime en grammes ou kilogrammes.' },
        { type: 'mcq', prompt: 'Un gaz est compressible signifie qu’on peut :', choices: ['Réduire son volume', 'Le casser', 'Le geler à 100°C', 'Le peser à 0 g'], answer: 'Réduire son volume', explain: 'Ses molécules sont éloignées les unes des autres.' },
        { type: 'mcq', prompt: 'La glace est l’état … de l’eau.', choices: ['Solide', 'Liquide', 'Gazeux', 'Plasmique'], answer: 'Solide', explain: 'En dessous de 0°C.' },
        { type: 'mcq', prompt: 'Quel matériau est naturellement magnétique (attiré par un aimant) ?', choices: ['Fer', 'Plastique', 'Bois', 'Verre'], answer: 'Fer', explain: 'Le fer (ainsi que nickel et cobalt).' }
      ]
    },
    {
      id: 'pc6_energie',
      title: 'Sources et conversions d’énergie',
      summary: 'Distinguer sources renouvelables et non renouvelables et conversions.',
      xpReward: 70,
      sheet: {
        points: [
          'Sources renouvelables : Soleil, vent, eau, biomasse, géothermie (se reconstituent vite).',
          'Sources non renouvelables : pétrole, charbon, gaz naturel, uranium (stocks limités).',
          'L’énergie ne disparaît jamais : elle se convertit d’une forme à une autre.'
        ],
        formula: 'Éolienne : Vent (mécanique) → Électricité',
        example: 'Une lampe convertit l’énergie électrique en énergie lumineuse (+ chaleur).'
      },
      questions: [
        { type: 'mcq', prompt: 'Quelle source d’énergie est renouvelable ?', choices: ['Pétrole', 'Charbon', 'Soleil (solaire)', 'Gaz naturel'], answer: 'Soleil (solaire)', explain: 'Inépuisable à l’échelle humaine.' },
        { type: 'mcq', prompt: 'Quelle source est non renouvelable ?', choices: ['Vent', 'Pétrole', 'Marée', 'Géothermie'], answer: 'Pétrole', explain: 'Il met des millions d’années à se former.' },
        { type: 'mcq', prompt: 'Un panneau solaire convertit l’énergie lumineuse en :', choices: ['Énergie électrique', 'Pétrole', 'Vent', 'Son'], answer: 'Énergie électrique', explain: 'Effet photovoltaïque.' },
        { type: 'mcq', prompt: 'Un radiateur électrique produit surtout de l’énergie :', choices: ['Thermique (chaleur)', 'Sonore', 'Nucléaire', 'Chimique'], answer: 'Thermique (chaleur)', explain: 'Il chauffe la pièce.' },
        { type: 'mcq', prompt: 'Une éolienne utilise l’énergie du :', choices: ['Vent', 'Soleil direct', 'Sable', 'Sel'], answer: 'Vent', explain: 'Énergie cinétique de l’air en mouvement.' },
        { type: 'mcq', prompt: 'Quelle énergie est stockée dans une pile ?', choices: ['Chimique', 'Sonore', 'Lumineuse', 'Éolienne'], answer: 'Chimique', explain: 'Convertie en électricité lors du fonctionnement.' }
      ]
    },
    {
      id: 'pc6_signaux',
      title: 'Signaux lumineux et sonores',
      summary: 'Émetteur, récepteur, sources primaires et objets diffusants.',
      xpReward: 70,
      sheet: {
        points: [
          'Un signal transporte une information d’un émetteur vers un récepteur.',
          'Source primaire : produit sa propre lumière (Soleil, lampe). Objet diffusant : renvoie la lumière reçue (Lune, miroir).'
        ],
        formula: 'Émetteur → Signal (lumière / son / radio) → Récepteur',
        example: 'Le klaxon d’une voiture est un signal sonore ; un feu tricolore est un signal lumineux.'
      },
      questions: [
        { type: 'mcq', prompt: 'La Lune est :', choices: ['Une source primaire', 'Un objet diffusant', 'Une étoile', 'Un signal sonore'], answer: 'Un objet diffusant', explain: 'Elle renvoie la lumière du Soleil.' },
        { type: 'mcq', prompt: 'Le Soleil est :', choices: ['Une source primaire', 'Un objet diffusant', 'Un miroir', 'Une planète'], answer: 'Une source primaire', explain: 'Il produit sa propre lumière.' },
        { type: 'mcq', prompt: 'Quel organe est le récepteur d’un signal lumineux ?', choices: ['L’oreille', 'L’œil', 'La main', 'Le nez'], answer: 'L’œil', explain: 'L’oreille reçoit les signaux sonores.' },
        { type: 'mcq', prompt: 'La sirène des pompiers envoie un signal :', choices: ['Sonore', 'Olfactif', 'Thermique', 'Chimique'], answer: 'Sonore', explain: 'Pour alerter à distance.' },
        { type: 'mcq', prompt: 'Une télécommande TV utilise généralement un signal :', choices: ['Infrarouge (lumineux invisible)', 'Sonore', 'Magnétique', 'Mécanique'], answer: 'Infrarouge (lumineux invisible)', explain: 'Capté par le récepteur de la TV.' },
        { type: 'mcq', prompt: 'Pour qu’un objet opaque produise une ombre, il faut :', choices: ['Une source de lumière', 'De l’eau', 'Un aimant', 'Du vent'], answer: 'Une source de lumière', explain: 'L’objet bloque une partie des rayons lumineux.' }
      ]
    }
  ]);

  // --- SVT 6e (3 nouveaux chapitres → 6 au total) ---
  append6e('svt', [
    {
      id: 'svt6_terre',
      title: 'La Terre dans le système solaire',
      summary: 'Planètes rocheuses/gazeuses, rotation (jour/nuit) et révolution (année/saisons).',
      xpReward: 70,
      sheet: {
        points: [
          'Le système solaire compte 8 planètes : 4 rocheuses (Mercure, Vénus, Terre, Mars) et 4 gazeuses (Jupiter, Saturne, Uranus, Neptune).',
          'La rotation de la Terre sur elle-même (24 h) crée le jour et la nuit.',
          'La révolution autour du Soleil (365,25 jours) + l’inclinaison de l’axe créent les saisons.'
        ],
        formula: 'Rotation = 24 h (jour/nuit)   |   Révolution = 365,25 j (1 an)',
        example: 'La Terre est la 3e planète en partant du Soleil.'
      },
      questions: [
        { type: 'input', prompt: 'Combien de planètes composent le système solaire ?', answer: '8', explain: 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.' },
        { type: 'mcq', prompt: 'Qu’est-ce qui provoque l’alternance jour / nuit ?', choices: ['La rotation de la Terre sur elle-même', 'Les nuages', 'La Lune', 'Les marées'], answer: 'La rotation de la Terre sur elle-même', explain: 'Un tour complet en 24 heures.' },
        { type: 'mcq', prompt: 'Quelle planète est une géante gazeuse ?', choices: ['Mars', 'Jupiter', 'Vénus', 'Mercure'], answer: 'Jupiter', explain: 'La plus grande planète du système solaire.' },
        { type: 'mcq', prompt: 'Combien de temps dure la révolution de la Terre autour du Soleil ?', choices: ['24 heures', '30 jours', '365,25 jours', '10 ans'], answer: '365,25 jours', explain: 'D’où l’année bissextile tous les 4 ans.' },
        { type: 'mcq', prompt: 'La Terre est une planète :', choices: ['Rocheuse', 'Gazeuse', 'Étoile', 'Comète'], answer: 'Rocheuse', explain: 'Elle a une surface solide.' },
        { type: 'mcq', prompt: 'En partant du Soleil, la Terre est la … planète.', choices: ['1re', '2e', '3e', '4e'], answer: '3e', explain: 'Après Mercure et Vénus.' }
      ]
    },
    {
      id: 'svt6_classification',
      title: 'Classification et parenté des êtres vivants',
      summary: 'Classer les espèces par attributs partagés (groupes emboîtés).',
      xpReward: 70,
      sheet: {
        points: [
          'On classe les êtres vivants selon ce qu’ils POSSÈDENT (attributs communs), jamais selon ce qu’ils n’ont pas.',
          'Deux espèces appartiennent à la même espèce si elles peuvent se reproduire entre elles et avoir une descendance fertile.'
        ],
        formula: 'Critères = squelette interne, poils, plumes, 6 pattes, carapace…',
        example: 'Le chat et l’humain partagent les attributs « vertèbres » et « poils » (mammifères).'
      },
      questions: [
        { type: 'mcq', prompt: 'Pour classer deux êtres vivants ensemble, on utilise :', choices: ['Leur couleur préférée', 'Des attributs communs qu’ils possèdent', 'Ce qu’ils n’ont pas', 'Leur lieu de vie seul'], answer: 'Des attributs communs qu’ils possèdent', explain: 'Classification phylogénétique.' },
        { type: 'mcq', prompt: 'Combien de pattes possède un insecte ?', choices: ['4', '6', '8', '10'], answer: '6', explain: '3 paires de pattes (les araignées en ont 8).' },
        { type: 'mcq', prompt: 'Un oiseau se reconnaît toujours à la présence de :', choices: ['Plumes', 'Poils', 'Écailles soudées', '6 pattes'], answer: 'Plumes', explain: 'Attribut propre aux oiseaux.' },
        { type: 'mcq', prompt: 'Le cheval et l’âne donnent un mulet stérile. Sont-ils de la même espèce ?', choices: ['Oui', 'Non', 'Seulement l’été', 'Impossible'], answer: 'Non', explain: 'La descendance doit être fertile.' },
        { type: 'mcq', prompt: 'Les poissons, amphibiens, oiseaux et mammifères sont tous des :', choices: ['Insectes', 'Vertébrés', 'Végétaux', 'Champignons'], answer: 'Vertébrés', explain: 'Ils possèdent une colonne vertébrale.' },
        { type: 'mcq', prompt: 'L’araignée appartient au groupe des :', choices: ['Insectes', 'Arachnides (8 pattes)', 'Mammifères', 'Mollusques'], answer: 'Arachnides (8 pattes)', explain: '4 paires de pattes.' }
      ]
    },
    {
      id: 'svt6_alimentation',
      title: 'Origine et conservation des aliments',
      summary: 'Aliments d’origine végétale/animale, levures et hygiène.',
      xpReward: 70,
      sheet: {
        points: [
          'Les aliments proviennent soit des végétaux (blé, pomme), soit des animaux (lait, œuf, viande), soit des minéraux (eau, sel).',
          'Certains micro-organismes utiles (levures, ferments lactiques) transforment le lait en yaourt ou font lever le pain.'
        ],
        formula: 'Lait + Ferments lactiques (bactéries utiles) → Yaourt',
        example: 'Le froid (réfrigérateur) ralentit le développement des microbes pathogènes.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel micro-organisme fait lever la pâte à pain ?', choices: ['Une levure (champignon microscopique)', 'Un ver de terre', 'Une araignée', 'Un virus'], answer: 'Une levure (champignon microscopique)', explain: 'Elle produit du CO₂ qui forme les bulles.' },
        { type: 'mcq', prompt: 'Que fait le réfrigérateur sur les microbes ?', choices: ['Il ralentit leur multiplication', 'Il les nourrit', 'Il les rend géants', 'Rien'], answer: 'Il ralentit leur multiplication', explain: 'Autour de 4°C.' },
        { type: 'mcq', prompt: 'Le sel est un aliment d’origine :', choices: ['Minérale', 'Végétale', 'Animale', 'Microbienne'], answer: 'Minérale', explain: 'Comme l’eau.' },
        { type: 'mcq', prompt: 'Pour transformer le lait en yaourt, on utilise :', choices: ['Des ferments lactiques', 'De la farine', 'De l’huile', 'Du vinaigre'], answer: 'Des ferments lactiques', explain: 'Bactéries utiles et sans danger.' },
        { type: 'mcq', prompt: 'La stérilisation / pasteurisation sert à :', choices: ['Éliminer les microbes pathogènes par la chaleur', 'Refroidir à -20°C', 'Saler le pain', 'Colorer le lait'], answer: 'Éliminer les microbes pathogènes par la chaleur', explain: 'Améliore la conservation.' },
        { type: 'mcq', prompt: 'Un aliment périmé peut présenter un risque car :', choices: ['Des microbes indésirables s’y multiplient', 'Il perd sa couleur bleue', 'Il devient liquide', 'Il refroidit'], answer: 'Des microbes indésirables s’y multiplient', explain: 'Toujours respecter la date limite de consommation.' }
      ]
    }
  ]);

  // --- HISTOIRE-GÉO & EMC 6e (3 nouveaux chapitres → 6 au total) ---
  append6e('hg', [
    {
      id: 'hg6_orient',
      title: 'L’Orient ancien (Mésopotamie & Égypte)',
      summary: 'Premières villes, naissance de l’écriture et grands fleuves.',
      xpReward: 70,
      sheet: {
        points: [
          'Les premiers États naissent autour des grands fleuves fertiles : Tigre/Euphrate (Mésopotamie) et Nil (Égypte).',
          'En Mésopotamie, on écrit en cunéiforme sur argile ; en Égypte, en hiéroglyphes sur papyrus.'
        ],
        formula: 'Mésopotamie → Cunéiforme   |   Égypte → Hiéroglyphes (Pharaon)',
        example: 'Les pyramides d’Égypte sont des tombeaux monumentaux construits pour les pharaons.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel fleuve traverse l’Égypte antique ?', choices: ['Le Nil', 'La Seine', 'Le Rhin', 'Le Danube'], answer: 'Le Nil', explain: 'Ses crues fertilisaient les terres.' },
        { type: 'mcq', prompt: 'Comment s’appelle l’écriture égyptienne antique ?', choices: ['Cunéiforme', 'Hiéroglyphes', 'Alphabet latin', 'Binaire'], answer: 'Hiéroglyphes', explain: 'Signes gravés sur pierre ou peints sur papyrus.' },
        { type: 'mcq', prompt: 'Sur quoi écrivait-on le cunéiforme en Mésopotamie ?', choices: ['Tablettes d’argile', 'Papier moderne', 'Écrans', 'Feuilles de plastique'], answer: 'Tablettes d’argile', explain: 'Avec un roseau taillé (calame).' },
        { type: 'mcq', prompt: 'Comment appelle-t-on le roi d’Égypte antique ?', choices: ['Pharaon', 'Empereur', 'Consul', 'Seigneur'], answer: 'Pharaon', explain: 'Considéré comme un dieu vivant.' },
        { type: 'mcq', prompt: 'Les deux fleuves de Mésopotamie sont :', choices: ['Tigre et Euphrate', 'Seine et Loire', 'Nil et Amazone', 'Rhône et Rhin'], answer: 'Tigre et Euphrate', explain: 'Mésopotamie = « pays entre les fleuves ».' },
        { type: 'mcq', prompt: 'À quoi servaient principalement les pyramides ?', choices: ['Tombeaux pour les pharaons', 'Stades de sport', 'Ports', 'Bibliothèques'], answer: 'Tombeaux pour les pharaons', explain: 'Ex : pyramide de Khéops à Gizeh.' }
      ]
    },
    {
      id: 'hg6_littoraux',
      title: 'Habiter les littoraux & espaces agricoles',
      summary: 'Littoraux touristiques, industrialo-portuaires et campagnes mondiales.',
      xpReward: 70,
      sheet: {
        points: [
          'Un littoral est la zone de contact entre la terre et la mer.',
          'On distingue les littoraux touristiques (plages, hôtels) et les littoraux industrialo-portuaires (usines, cargos).',
          'Dans le monde, l’agriculture peut être vivrière (nourrir sa famille) ou commerciale (vendre).'
        ],
        formula: 'Littoral = attraction forte (emplois, tourisme, commerce maritime)',
        example: 'Une ZIP (Zone Industrialo-Portuaire) accueille des porte-conteneurs géants.'
      },
      questions: [
        { type: 'mcq', prompt: 'Qu’est-ce qu’un littoral ?', choices: ['Une haute montagne', 'La zone de contact entre la terre et la mer', 'Un désert chaud', 'Une rivière'], answer: 'La zone de contact entre la terre et la mer', explain: 'Souvent très densément peuplée.' },
        { type: 'mcq', prompt: 'Que signifie ZIP ?', choices: ['Zone Industrialo-Portuaire', 'Zone Interdite au Public', 'Zone Intérieure Protégée', 'Zone d’Information'], answer: 'Zone Industrialo-Portuaire', explain: 'Ex : Marseille-Fos, Le Havre, Rotterdam.' },
        { type: 'mcq', prompt: 'L’agriculture vivrière sert surtout à :', choices: ['Nourrir sa famille / localement', 'Exporter par avion', 'Fabriquer des voitures', 'Remplir des ports'], answer: 'Nourrir sa famille / localement', explain: 'Fréquente dans les pays en développement.' },
        { type: 'mcq', prompt: 'Quel risque menace de nombreux littoraux bas ?', choices: ['Submersion marine et érosion', 'Avalanche', 'Manque de mer', 'Glacier'], answer: 'Submersion marine et érosion', explain: 'Accentues par la montée des océans.' },
        { type: 'mcq', prompt: 'Le tourisme balnéaire se développe surtout sur les littoraux :', choices: ['Ensoleillés avec plages', 'Glaciaires', 'Polaires', 'Inaccessibles'], answer: 'Ensoleillés avec plages', explain: 'Ex : Méditerranée, Caraïbes.' },
        { type: 'mcq', prompt: 'Une agriculture très mécanisée tournée vers la vente est :', choices: ['Commerciale / intensive', 'Nomade', 'Inexistante', 'Souterraine'], answer: 'Commerciale / intensive', explain: 'Ex : Grandes Plaines américaines, Beauce.' }
      ]
    },
    {
      id: 'hg6_emc',
      title: 'Le collégien, les règles et la citoyenneté',
      summary: 'Droits, devoirs, règlement intérieur, respect et lutte contre le harcèlement.',
      xpReward: 70,
      sheet: {
        points: [
          'Au collège, les droits (éducation, respect, sécurité) s’accompagnent de devoirs (ponctualité, respect des autres et du matériel).',
          'Le harcèlement est un délit puni par la loi : il faut toujours en parler à un adulte de confiance (numéro national : 3018).'
        ],
        formula: 'Liberté + Respect des règles = Vivre ensemble au collège',
        example: 'Les délégués de classe représentent les élèves au conseil de classe.'
      },
      questions: [
        { type: 'input', prompt: 'Quel numéro national gratuit lutte contre le harcèlement (4 chiffres) ?', answer: '3018', explain: 'Le 3018 est gratuit, anonyme et confidentiel.' },
        { type: 'mcq', prompt: 'Qui représente les élèves lors du conseil de classe ?', choices: ['Les délégués élus', 'Le voisin', 'Personne', 'La presse'], answer: 'Les délégués élus', explain: 'Élus démocratiquement par la classe.' },
        { type: 'mcq', prompt: 'Le règlement intérieur fixe :', choices: ['Les droits et devoirs de chacun', 'Le menu du restaurant', 'Le prix des livres', 'La météo'], answer: 'Les droits et devoirs de chacun', explain: 'Pour permettre à tous d’apprendre dans de bonnes conditions.' },
        { type: 'mcq', prompt: 'Que faire si tu es témoin de harcèlement ?', choices: ['Rire', 'En parler à un adulte de confiance', 'Partager la vidéo', 'Ignorer toujours'], answer: 'En parler à un adulte de confiance', explain: 'Ne jamais laisser une victime isolée.' },
        { type: 'mcq', prompt: 'La devise de la République française est :', choices: ['Liberté, Égalité, Fraternité', 'Force et Vitesse', 'Unité et Sport', 'Travail et Or'], answer: 'Liberté, Égalité, Fraternité', explain: 'Inscrite sur le fronton des mairies et écoles.' },
        { type: 'mcq', prompt: 'L’emblème officiel de la France est :', choices: ['Le drapeau bleu-blanc-rouge', 'Un dragon vert', 'Un cercle jaune', 'Une étoile noire'], answer: 'Le drapeau bleu-blanc-rouge', explain: 'Associé à la Marseillaise et Marianne.' }
      ]
    }
  ]);

  // --- ANGLAIS 6e (3 nouveaux chapitres → 6 au total) ---
  append6e('anglais', [
    {
      id: 'en6_thereis',
      title: 'There is / There are & prépositions de lieu',
      summary: 'Dire « il y a » et situer un objet (in, on, under, next to, behind).',
      xpReward: 70,
      sheet: {
        points: [
          'There is + nom singulier (There is a cat).',
          'There are + nom pluriel (There are two books).',
          'Prépositions : in (dans), on (sur), under (sous), behind (derrière), next to (à côté de).'
        ],
        formula: 'There is (sing.) | There are (plur.) | Is there…? / Are there…?',
        example: '« There is a lamp on my desk, next to my computer. »'
      },
      questions: [
        { type: 'mcq', prompt: 'Complète : « … three apples on the table. »', choices: ['There is', 'There are', 'It is', 'They is'], answer: 'There are', explain: '« three apples » est pluriel → There are.' },
        { type: 'mcq', prompt: 'Complète : « The cat is … the chair. » (sous la chaise)', choices: ['on', 'in', 'under', 'behind'], answer: 'under', explain: 'Under = sous.' },
        { type: 'mcq', prompt: 'Complète : « … a computer in my bedroom. »', choices: ['There is', 'There are', 'Have', 'Be'], answer: 'There is', explain: 'Singulier → There is.' },
        { type: 'input', prompt: 'Traduis « dans » en anglais (2 lettres).', answer: 'in', explain: 'In = dans.' },
        { type: 'mcq', prompt: 'Que signifie « next to » ?', choices: ['Sous', 'À côté de', 'Loin de', 'Sur'], answer: 'À côté de', explain: 'Next to the door = à côté de la porte.' },
        { type: 'input', prompt: 'Traduis « sur » en anglais (2 lettres).', answer: 'on', explain: 'On the desk = sur le bureau.' }
      ]
    },
    {
      id: 'en6_can',
      title: 'Capacités & goûts (CAN / LIKE + V-ing)',
      summary: 'Parler de ce qu’on sait faire et de ce qu’on aime faire.',
      xpReward: 70,
      sheet: {
        points: [
          'CAN / CAN’T + base verbale pour exprimer une capacité ou incapacité.',
          'LIKE / LOVE / HATE + verbe en -ING pour parler de ses goûts.'
        ],
        formula: 'I can swim.   |   I can’t fly.   |   I like reading.',
        example: '« Can you speak English? — Yes, I can! »'
      },
      questions: [
        { type: 'mcq', prompt: 'Complète : « I like … football. »', choices: ['play', 'playing', 'plays', 'played'], answer: 'playing', explain: 'Après like/love/hate → verbe en -ing.' },
        { type: 'mcq', prompt: 'Forme correcte :', choices: ['He can swims.', 'He can swim.', 'He cans swim.', 'He can to swim.'], answer: 'He can swim.', explain: 'CAN est invariable et suivi de la base verbale.' },
        { type: 'mcq', prompt: 'Comment dit-on « Je ne sais pas nager » ?', choices: ['I no swim.', 'I can’t swim.', 'I don’t can swim.', 'I not swim.'], answer: 'I can’t swim.', explain: 'Négation : can’t + BV.' },
        { type: 'mcq', prompt: 'Réponse courte à « Can she dance? » (oui) :', choices: ['Yes, she does.', 'Yes, she can.', 'Yes, she is.', 'Yes, she has.'], answer: 'Yes, she can.', explain: 'On reprend l’auxiliaire de la question.' },
        { type: 'mcq', prompt: 'Que signifie « I hate waking up early » ?', choices: ['J’adore me lever tôt', 'Je déteste me lever tôt', 'Je dors bien', 'Je pars tôt'], answer: 'Je déteste me lever tôt', explain: 'Hate = détester.' },
        { type: 'input', prompt: 'Écris la forme en -ing du verbe « read ».', answer: 'reading', explain: 'Read + ing = reading.' }
      ]
    },
    {
      id: 'en6_numbers',
      title: 'Nombres, jours, mois et météo',
      summary: 'Savoir dire son âge, la date et le temps qu’il fait.',
      xpReward: 70,
      sheet: {
        points: [
          'En anglais, les jours et les mois prennent TOUJOURS une majuscule (Monday, January).',
          'Météo : sunny (ensoleillé), rainy (pluvieux), windy (venteux), snowy (neigeux), cloudy (nuageux).'
        ],
        formula: 'It’s sunny today.   |   My birthday is in May.',
        example: '« Today is Friday, 12th March. It’s cold and windy. »'
      },
      questions: [
        { type: 'mcq', prompt: 'Que signifie « It’s sunny » ?', choices: ['Il pleut', 'Il y a du soleil', 'Il neige', 'Il fait nuit'], answer: 'Il y a du soleil', explain: 'Sun → sunny.' },
        { type: 'mcq', prompt: 'Quel mot correspond à « mercredi » ?', choices: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], answer: 'Wednesday', explain: 'Monday, Tuesday, Wednesday, Thursday, Friday.' },
        { type: 'input', prompt: 'Écris « 12 » en anglais.', answer: 'twelve', explain: '11=eleven, 12=twelve, 13=thirteen.' },
        { type: 'mcq', prompt: 'Que signifie « rainy » ?', choices: ['Nuageux', 'Pluvieux', 'Chaud', 'Calme'], answer: 'Pluvieux', explain: 'Rain → rainy.' },
        { type: 'mcq', prompt: 'Quel mois vient après « April » ?', choices: ['March', 'May', 'June', 'February'], answer: 'May', explain: 'April → May → June.' },
        { type: 'input', prompt: 'Traduis « rouge » en anglais.', answer: 'red', explain: 'Red = rouge.' }
      ]
    }
  ]);

  // --- TECHNO / LABO 6e (3 nouveaux chapitres → 6 au total) ---
  append6e('techno', [
    {
      id: 't6_materiaux',
      title: 'Familles de matériaux et recyclage',
      summary: 'Classer métaux, plastiques, bois, verres/céramiques et choisir le bon bac.',
      xpReward: 70,
      sheet: {
        points: [
          'Grandes familles : métaux (conducteurs, solides), matières plastiques (légères, isolantes), matériaux organiques (bois, cuir), minéraux/verre.',
          'Recyclage et écoconception limitent les déchets et préservent les ressources.'
        ],
        formula: 'Propriété (conducteur, léger, solide) → Choix du matériau',
        example: 'On gaine un câble électrique en cuivre (conducteur) avec du plastique (isolant).'
      },
      questions: [
        { type: 'mcq', prompt: 'L’aluminium d’une canette appartient à la famille des :', choices: ['Métaux', 'Organiques', 'Plastiques', 'Céramiques'], answer: 'Métaux', explain: 'Il est recyclable à l’infini.' },
        { type: 'mcq', prompt: 'Le bois et le papier sont des matériaux :', choices: ['Organiques', 'Métalliques', 'Minéraux', 'Magnétiques'], answer: 'Organiques', explain: 'Issus d’êtres vivants (arbres).' },
        { type: 'mcq', prompt: 'Pourquoi recouvre-t-on les fils de cuivre de plastique ?', choices: ['Pour isoler électriquement', 'Pour chauffer le fil', 'Pour le rendre lourd', 'Pour la musique'], answer: 'Pour isoler électriquement', explain: 'Évite les électrocutions et courts-circuits.' },
        { type: 'mcq', prompt: 'Quel matériau est naturellement recyclable très facilement ?', choices: ['Verre', 'Polystyrène sale', 'Mélange inconnu', 'Déchet toxique'], answer: 'Verre', explain: 'Recyclable sans perte de qualité.' },
        { type: 'mcq', prompt: 'Le verre appartient à la famille des :', choices: ['Minéraux / céramiques', 'Métaux', 'Organiques', 'Plastiques'], answer: 'Minéraux / céramiques', explain: 'Fabriqué à partir de sable fondu.' },
        { type: 'mcq', prompt: 'L’écoconception cherche à :', choices: ['Réduire l’impact environnemental dès la conception', 'Utiliser plus de plastique', 'Jeter plus vite', 'Ignorer le recyclage'], answer: 'Réduire l’impact environnemental dès la conception', explain: 'Durabilité, réparabilité et recyclage.' }
      ]
    },
    {
      id: 't6_energie_t',
      title: 'Énergie et objets techniques du quotidien',
      summary: 'Identifier l’alimentation, la conversion et l’usage d’un objet (vélo, lampe, drone).',
      xpReward: 70,
      sheet: {
        points: [
          'Un objet technique a besoin d’énergie pour fonctionner : musculaire (vélo), électrique (lampe), chimique (pile), solaire.',
          'La fonction d’usage décrit « à quoi sert » l’objet (ex : se déplacer, éclairer).'
        ],
        formula: 'Fonction d’usage (verbe à l’infinitif) + Source d’énergie',
        example: 'Une lampe frontale : servir à s’éclairer grâce à une pile/batterie.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quelle énergie utilise un vélo classique ?', choices: ['Musculaire', 'Nucléaire', 'Pétrole', 'Solaire'], answer: 'Musculaire', explain: 'Fournie par les jambes du cycliste.' },
        { type: 'mcq', prompt: 'La fonction d’usage d’une trottinette est de :', choices: ['Permettre de se déplacer', 'Être bleue', 'Coûter cher', 'Avoir une sonnette'], answer: 'Permettre de se déplacer', explain: 'Décrit le besoin principal satisfait.' },
        { type: 'mcq', prompt: 'Dans un drone, la batterie sert à :', choices: ['Stocker l’énergie électrique', 'Prendre la photo', 'Mesurer le vent', 'Soutenir la caméra'], answer: 'Stocker l’énergie électrique', explain: 'Indispensable aux moteurs.' },
        { type: 'mcq', prompt: 'Une lampe solaire de jardin recharge sa batterie grâce au :', choices: ['Soleil', 'Vent', 'Gaz', 'Charbon'], answer: 'Soleil', explain: 'Énergie propre et renouvelable.' },
        { type: 'mcq', prompt: 'L’évolution des objets techniques vise souvent à améliorer :', choices: ['Confort, sécurité, autonomie', 'Le poids inutile', 'La fragilité', 'Le bruit'], answer: 'Confort, sécurité, autonomie', explain: 'Grâce aux innovations technologiques.' },
        { type: 'mcq', prompt: 'Dans un grille-pain, la résistance électrique produit :', choices: ['De la chaleur', 'Du son', 'Un champ magnétique fort', 'De la glace'], answer: 'De la chaleur', explain: 'Effet Joule.' }
      ]
    },
    {
      id: 't6_ent',
      title: 'Fichiers, dossiers et recherche web',
      summary: 'Organiser ses fichiers, reconnaître les extensions (.pdf, .png) et vérifier une source.',
      xpReward: 70,
      sheet: {
        points: [
          'L’extension d’un fichier indique son type : .pdf (document), .png/.jpg (image), .mp3 (son), .mp4 (vidéo).',
          'Classer ses cours dans des dossiers par matière évite de perdre son travail.',
          'Sur le web, toujours croiser au moins 2 sources fiables.'
        ],
        formula: 'Dossier 6e → Maths / Français / SVT → fichier_clair.pdf',
        example: 'Une info trouvée uniquement sur un réseau social doit toujours être vérifiée.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quelle extension correspond le plus souvent à un document mis en page ?', choices: ['.pdf', '.mp3', '.jpg', '.exe'], answer: '.pdf', explain: 'Portable Document Format.' },
        { type: 'mcq', prompt: 'Quelle extension correspond à une image ?', choices: ['.png', '.mp3', '.txt', '.zip'], answer: '.png', explain: 'PNG et JPG sont des formats d’image.' },
        { type: 'mcq', prompt: 'Quelle est la meilleure façon de vérifier une info sur Internet ?', choices: ['Croiser plusieurs sources fiables', 'Croire la 1re vidéo', 'Lire uniquement le titre', 'Compter les likes'], answer: 'Croiser plusieurs sources fiables', explain: 'Esprit critique indispensable.' },
        { type: 'mcq', prompt: 'Un fichier .mp3 contient :', choices: ['De l’audio / du son', 'Une feuille de calcul', 'Une photo', 'Un virus'], answer: 'De l’audio / du son', explain: 'Format audio compressé.' },
        { type: 'mcq', prompt: 'Nommer un fichier « exposé_volcans_6e.pdf » est mieux que « doc1.pdf » car :', choices: ['Il est facile à retrouver', 'Il est plus lourd', 'Il est gratuit', 'Il s’ouvre sans écran'], answer: 'Il est facile à retrouver', explain: 'Organisation claire.' },
        { type: 'mcq', prompt: 'Un fichier .zip sert généralement à :', choices: ['Regrouper et compresser des fichiers', 'Lire une vidéo HD', 'Prendre une photo', 'Dessiner'], answer: 'Regrouper et compresser des fichiers', explain: 'Prend moins de place et se partage facilement.' }
      ]
    }
  ]);
})();
