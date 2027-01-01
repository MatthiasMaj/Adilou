window.Adilou = window.Adilou || {};
window.Adilou.CollegeContent = window.Adilou.CollegeContent || {};

// Expansion complète 4e (3 nouveaux chapitres par matière → 6/matière = 42 chapitres en 4e)
(function () {
  function append4e(subjectId, chapters) {
    const subj = window.Adilou.CollegeContent[subjectId];
    if (!subj || !subj.levels || !Array.isArray(subj.levels['4e'])) return;
    const existing = new Set(subj.levels['4e'].map(c => c.id));
    chapters.forEach(ch => { if (!existing.has(ch.id)) subj.levels['4e'].push(ch); });
  }

  append4e('maths', [
    {
      id: 'm4_equations',
      title: 'Équations du 1er degré',
      summary: 'Isoler l’inconnue x, vérifier la solution et mettre un problème en équation.',
      xpReward: 85,
      sheet: {
        points: [
          'On peut ajouter, soustraire, multiplier ou diviser (≠ 0) les deux membres par le même nombre sans changer les solutions.',
          'Toujours vérifier en remplaçant x par la valeur trouvée dans l’équation de départ.'
        ],
        formula: 'ax + b = c  ⇒  ax = c − b  ⇒  x = (c − b) / a',
        example: '4x − 7 = 13 → 4x = 20 → x = 5. Vérif : 4×5 − 7 = 13 ✔.'
      },
      questions: [
        { type: 'input', prompt: 'Résous : 3x + 4 = 19 (donne x).', answer: '5', explain: '3x = 15 ⇒ x = 5.' },
        { type: 'input', prompt: 'Résous : 5x − 8 = 12 (donne x).', answer: '4', explain: '5x = 20 ⇒ x = 4.' },
        { type: 'input', prompt: 'Résous : 2x + 3 = x + 10 (donne x).', answer: '7', explain: '2x − x = 10 − 3 ⇒ x = 7.' },
        { type: 'input', prompt: 'Résous : 4(x − 1) = 12 (donne x).', answer: '4', explain: 'x − 1 = 3 ⇒ x = 4.' },
        { type: 'input', prompt: 'Résous : 7x = −21 (donne x).', answer: '-3', explain: 'x = −21 ÷ 7 = −3.' },
        { type: 'mcq', prompt: 'Si 2x = 0, alors x vaut :', choices: ['0', '2', '-2', 'Impossible'], answer: '0', explain: '0 ÷ 2 = 0.' }
      ]
    },
    {
      id: 'm4_fractions_div',
      title: 'Multiplication et division de fractions',
      summary: 'Diviser par une fraction revient à multiplier par son inverse (règle stricte).',
      xpReward: 85,
      sheet: {
        points: [
          'L’inverse d’un nombre non nul a/b est b/a.',
          'Pour diviser par une fraction, on multiplie par son inverse.'
        ],
        formula: '(a/b) ÷ (c/d) = (a/b) × (d/c)',
        example: '(2/3) ÷ (4/9) = (2/3) × (9/4) = 18/12 = 3/2.'
      },
      questions: [
        { type: 'input', prompt: 'Calcule et simplifie : (2/3) ÷ (4/3) (forme a/b).', answer: '1/2', explain: '(2/3) × (3/4) = 6/12 = 1/2.' },
        { type: 'input', prompt: 'Quel est l’inverse de 1/5 ?', answer: '5', explain: '5/1 = 5.' },
        { type: 'input', prompt: 'Calcule et simplifie : (−3/4) × (−4/3).', answer: '1', explain: 'Produit de deux inverses = 1.' },
        { type: 'input', prompt: 'Calcule et simplifie : (1/2) ÷ (1/6).', answer: '3', explain: '(1/2) × 6 = 3.' },
        { type: 'input', prompt: 'Calcule et simplifie : (5/6) × (3/10) (forme a/b).', answer: '1/4', explain: '15/60 = 1/4.' },
        { type: 'mcq', prompt: 'Quel nombre n’a PAS d’inverse ?', choices: ['1', '-1', '0', '1/2'], answer: '0', explain: 'On ne peut jamais diviser par 0.' }
      ]
    },
    {
      id: 'm4_stats',
      title: 'Statistiques : moyenne et moyenne pondérée',
      summary: 'Calculer une moyenne simple, pondérée et l’étendue d’une série.',
      xpReward: 85,
      sheet: {
        points: [
          'Moyenne = somme des valeurs ÷ effectif total.',
          'Étendue = valeur maximale − valeur minimale (mesure la dispersion).'
        ],
        formula: 'x̄ = (n₁x₁ + n₂x₂ + …) / (n₁ + n₂ + …)',
        example: 'Notes 10 (coef 1) et 16 (coef 2) : (10 + 32) / 3 = 14.'
      },
      questions: [
        { type: 'input', prompt: 'Moyenne de : 12, 14, 16, 18 ?', answer: '15', explain: '(12+14+16+18) ÷ 4 = 60 ÷ 4 = 15.' },
        { type: 'input', prompt: 'Étendue de la série : 4, 9, 15, 2, 11 ?', answer: '13', explain: 'Max − Min = 15 − 2 = 13.' },
        { type: 'input', prompt: 'Note 10 (coef 1) et note 16 (coef 2). Moyenne pondérée ?', answer: '14', explain: '(10 + 32) ÷ 3 = 14.' },
        { type: 'input', prompt: 'Moyenne de : 8, 12, 10 ?', answer: '10', explain: '30 ÷ 3 = 10.' },
        { type: 'mcq', prompt: 'Une étendue très grande signifie que les valeurs sont :', choices: ['Très dispersées', 'Toutes égales', 'Négatives', 'Nulles'], answer: 'Très dispersées', explain: 'Écart important entre min et max.' },
        { type: 'input', prompt: 'Effectif total si 3 notes valent 12, 4 valent 15 et 3 valent 10 ?', answer: '10', explain: '3 + 4 + 3 = 10.' }
      ]
    }
  ]);

  append4e('francais', [
    {
      id: 'f4_voix_passive',
      title: 'Voix active et voix passive',
      summary: 'Transformer une phrase sans changer le temps verbal et repérer le complément d’agent.',
      xpReward: 85,
      sheet: {
        points: [
          'À la voix passive, le COD de la voix active devient sujet, et le sujet devient complément d’agent (souvent introduit par « par »).',
          'On conjugue l’auxiliaire « être » au temps exact de la voix active + participe passé accordé avec le nouveau sujet.'
        ],
        formula: 'Active (présent) : « L’élève lit le livre » → Passive : « Le livre est lu par l’élève »',
        example: 'Si la phrase active est au passé simple, la passive utilise « fut / furent » + PP.'
      },
      questions: [
        { type: 'mcq', prompt: '« Le vent a brisé la branche » au passif :', choices: ['La branche a été brisée par le vent.', 'La branche fut briser.', 'Le vent est brisé.', 'La branche est brisée.'], answer: 'La branche a été brisée par le vent.', explain: 'Passé composé actif → passé composé passif.' },
        { type: 'mcq', prompt: 'Dans « La lettre est écrite par Léa », « par Léa » est :', choices: ['Complément d’agent', 'COD', 'Sujet', 'Attribut'], answer: 'Complément d’agent', explain: 'Désigne qui accomplit l’action.' },
        { type: 'mcq', prompt: 'Quel auxiliaire sert toujours à former la voix passive ?', choices: ['être', 'avoir', 'faire', 'aller'], answer: 'être', explain: 'Être + participe passé accordé.' },
        { type: 'mcq', prompt: 'Peut-on mettre « Elle dort » à la voix passive ?', choices: ['Non (pas de COD)', 'Oui', 'Au futur seulement', 'Au subjonctif'], answer: 'Non (pas de COD)', explain: 'Verbe intransitif.' },
        { type: 'mcq', prompt: '« Les romans seront lus par tous » est au :', choices: ['Futur passif', 'Présent actif', 'Imparfait passif', 'Passé simple'], answer: 'Futur passif', explain: 'Auxiliaire être au futur.' },
        { type: 'mcq', prompt: 'Accorde : « Ces maisons ont été … (construire) en 1920. »', choices: ['construit', 'construite', 'construits', 'construites'], answer: 'construites', explain: 'Accord fém. pl. avec « Ces maisons ».' }
      ]
    },
    {
      id: 'f4_discours_indirect',
      title: 'Discours direct et discours indirect',
      summary: 'Adapter guillemets, pronoms, temps verbaux et indicateurs de temps.',
      xpReward: 85,
      sheet: {
        points: [
          'Au discours indirect, on supprime les deux-points et les guillemets, et on introduit souvent par « que » ou « si ».',
          'Quand le verbe introducteur est au passé : présent → imparfait, futur → conditionnel présent.'
        ],
        formula: '« Je viendrai demain » → Il a dit qu’il viendrait le lendemain.',
        example: 'hier → la veille | aujourd’hui → ce jour-là | demain → le lendemain.'
      },
      questions: [
        { type: 'mcq', prompt: '« Il dit : "Je pars." » au discours indirect :', choices: ['Il dit qu’il part.', 'Il dit si je partais.', 'Il a dit je pars.', 'Il dit qu’il partira.'], answer: 'Il dit qu’il part.', explain: 'Verbe introducteur au présent : pas de changement de temps.' },
        { type: 'mcq', prompt: '« Il demanda : "Viens-tu ?" » au discours indirect :', choices: ['Il demanda si je venais.', 'Il demanda que tu viens.', 'Il demande si tu vins.', 'Il demanda viens-tu.'], answer: 'Il demanda si je venais.', explain: 'Interrogation totale → « si » + imparfait.' },
        { type: 'mcq', prompt: 'Au discours indirect au passé, « demain » devient :', choices: ['le lendemain', 'la veille', 'hier', 'bientôt'], answer: 'le lendemain', explain: 'Repère temporel transposé.' },
        { type: 'mcq', prompt: 'Au discours indirect au passé, le futur simple devient :', choices: ['Le conditionnel présent', 'Le présent', 'L’impératif', 'Le passé simple'], answer: 'Le conditionnel présent', explain: 'Concordance des temps.' },
        { type: 'mcq', prompt: 'Quel signe disparaît au discours indirect ?', choices: ['Les guillemets', 'Le point final', 'La majuscule initiale', 'Les accents'], answer: 'Les guillemets', explain: 'Les paroles sont intégrées à la phrase.' },
        { type: 'mcq', prompt: '« Il a dit : "J’ai faim." » devient :', choices: ['Il a dit qu’il avait faim.', 'Il a dit qu’il aura faim.', 'Il a dit qu’il faim.', 'Il dit qu’il avait faim.'], answer: 'Il a dit qu’il avait faim.', explain: 'Présent → imparfait.' }
      ]
    },
    {
      id: 'f4_ironie',
      title: 'Ironie, presse et esprit critique',
      summary: 'Repérer antiphrase, satire et distinguer fait vérifié d’opinion.',
      xpReward: 85,
      sheet: {
        points: [
          'L’antiphrase consiste à dire le contraire de ce que l’on pense pour se moquer (procédé clé de l’ironie).',
          'En presse, on vérifie toujours les sources, la date et l’angle d’un article.'
        ],
        formula: 'Fait = vérifiable   |   Opinion = point de vue personnel',
        example: 'Dire « Quelle magnifique tempête ! » sous une pluie battante = antiphrase ironique.'
      },
      questions: [
        { type: 'mcq', prompt: 'Dire « Bravo, quel génie ! » après une énorme bêtise est :', choices: ['Une antiphrase (ironie)', 'Une métaphore', 'Une allitération', 'Un fait divers'], answer: 'Une antiphrase (ironie)', explain: 'Le locuteur exprime exactement l’inverse.' },
        { type: 'mcq', prompt: 'Un article qui exprime l’avis de la rédaction est :', choices: ['Un éditorial / opinion', 'Un mode d’emploi', 'Un dictionnaire', 'Une facture'], answer: 'Un éditorial / opinion', explain: 'À distinguer d’une dépêche factuelle.' },
        { type: 'mcq', prompt: 'Quel élément n’est PAS un indice d’information fiable ?', choices: ['Un titre sensationnaliste sans source', 'Plusieurs sources concordantes', 'Un auteur identifié', 'Une date précise'], answer: 'Un titre sensationnaliste sans source', explain: 'Attention aux infox (fake news).' },
        { type: 'mcq', prompt: 'La caricature utilise souvent :', choices: ['L’exagération des traits pour critiquer', 'Des calculs algébriques', 'Des cartes météo', 'Des citations exactes'], answer: 'L’exagération des traits pour critiquer', explain: 'Dessin de presse satirique.' },
        { type: 'mcq', prompt: 'Quelle phrase est un fait vérifiable ?', choices: ['L’eau bout à 100 °C à pression normale.', 'Le bleu est la meilleure couleur.', 'Ce film est ennuyeux.', 'L’hiver est triste.'], answer: 'L’eau bout à 100 °C à pression normale.', explain: 'Mesurable et reproductible.' },
        { type: 'mcq', prompt: 'La liberté de la presse en France est protégée depuis :', choices: ['1881', '1492', '1789 seul', '2020'], answer: '1881', explain: 'Loi du 29 juillet 1881.' }
      ]
    }
  ]);

  append4e('pc', [
    {
      id: 'pc4_reactions',
      title: 'Transformations chimiques & conservation',
      summary: 'Combustions (réactifs → produits), équations-bilans et conservation des atomes.',
      xpReward: 85,
      sheet: {
        points: [
          'Dans une transformation chimique, des réactifs disparaissent et de nouveaux produits apparaissent.',
          'Les atomes (et donc la masse totale) se conservent intégralement.'
        ],
        formula: 'C + O₂ → CO₂   |   CH₄ + 2 O₂ → CO₂ + 2 H₂O',
        example: 'Le dioxyde de carbone (CO₂) trouble l’eau de chaux.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel test identifie le dioxyde de carbone (CO₂) ?', choices: ['Il trouble l’eau de chaux', 'Il allume une bûchette', 'Il gèle l’eau', 'Il change le fil'], answer: 'Il trouble l’eau de chaux', explain: 'Test caractéristique.' },
        { type: 'mcq', prompt: 'Lors d’une combustion complète du carbone, le produit formé est :', choices: ['CO₂', 'H₂O', 'NaCl', 'N₂'], answer: 'CO₂', explain: 'C + O₂ → CO₂.' },
        { type: 'mcq', prompt: 'Lors d’une transformation chimique, la masse totale :', choices: ['Se conserve exactement', 'Disparaît', 'Double toujours', 'Devient nulle'], answer: 'Se conserve exactement', explain: 'Loi de Lavoisier.' },
        { type: 'mcq', prompt: 'Les espèces chimiques présentes au départ sont :', choices: ['Les réactifs', 'Les produits', 'Les catalyseurs', 'Les atomes seuls'], answer: 'Les réactifs', explain: 'Transformés en produits.' },
        { type: 'mcq', prompt: 'Quel gaz très toxique apparaît lors d’une combustion incomplète ?', choices: ['Monoxyde de carbone (CO)', 'Diazote', 'Dioxygène', 'Hélium'], answer: 'Monoxyde de carbone (CO)', explain: 'Inodore et mortel → aérer les appareils.' },
        { type: 'mcq', prompt: 'Dans CH₄ + 2 O₂ → CO₂ + 2 H₂O, combien d’atomes d’hydrogène de chaque côté ?', choices: ['4', '2', '6', '1'], answer: '4', explain: 'CH₄ en contient 4 ; 2 H₂O aussi (2×2 = 4).' }
      ]
    },
    {
      id: 'pc4_tension_intensite',
      title: 'Lois de l’intensité et de la tension',
      summary: 'Additivité et unicité en série et en dérivation.',
      xpReward: 85,
      sheet: {
        points: [
          'En série : intensité identique partout (I = I₁ = I₂), tension s’additionne (U = U₁ + U₂).',
          'En dérivation : tension identique aux bornes (U = U₁ = U₂), intensité s’additionne (loi des nœuds).'
        ],
        formula: 'Série : U = U₁ + U₂  |  Dérivation : I = I₁ + I₂',
        example: 'Si U(gén) = 9 V et U₁ = 4 V en série, alors U₂ = 9 − 4 = 5 V.'
      },
      questions: [
        { type: 'input', prompt: 'En série, U(pile) = 12 V et U(lampe 1) = 7 V. Tension aux bornes de la lampe 2 (V) ?', answer: '5', explain: '12 − 7 = 5 V.' },
        { type: 'input', prompt: 'Loi des nœuds : I₁ = 0,4 A et I₂ = 0,6 A en dérivation. Intensité principale I (A) ?', answer: '1', explain: '0,4 + 0,6 = 1 A.' },
        { type: 'mcq', prompt: 'En série, l’intensité du courant est :', choices: ['La même en tout point', 'Divisée par 2', 'Nulle', 'Doublée'], answer: 'La même en tout point', explain: 'Loi d’unicité de l’intensité.' },
        { type: 'mcq', prompt: 'En dérivation, la tension aux bornes des lampes est :', choices: ['La même pour chaque branche', 'Toujours divisée', 'Nulle', 'Variable'], answer: 'La même pour chaque branche', explain: 'Loi d’unicité de la tension.' },
        { type: 'mcq', prompt: 'Un voltmètre se branche toujours :', choices: ['En dérivation (parallèle)', 'En série', 'Sans fils', 'Dans une pile'], answer: 'En dérivation (parallèle)', explain: 'Mesure la différence de potentiel entre deux points.' },
        { type: 'input', prompt: 'Convertis 350 mA en Ampères (ex. 0,35).', answer: '0.35', explain: '350 ÷ 1 000 = 0,35 A.' }
      ]
    },
    {
      id: 'pc4_optique',
      title: 'Réfraction, lentilles et spectre lumineux',
      summary: 'Décomposition de la lumière blanche et vision des couleurs.',
      xpReward: 85,
      sheet: {
        points: [
          'La lumière blanche est un mélange de radiations colorées (arc-en-ciel).',
          'Un filtre coloré absorbe certaines couleurs et transmet sa propre couleur.'
        ],
        formula: 'Lumière blanche → Prisme → Spectre continu (rouge → violet)',
        example: 'Un objet rouge éclairé en lumière verte paraît noir (il absorbe le vert).'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel objet décompose la lumière blanche en spectre ?', choices: ['Un prisme', 'Une règle opaque', 'Un aimant', 'Une pile'], answer: 'Un prisme', explain: 'Dispersion des couleurs.' },
        { type: 'mcq', prompt: 'Un objet rouge éclairé en lumière verte pure paraît :', choices: ['Noir', 'Bleu', 'Blanc', 'Jaune'], answer: 'Noir', explain: 'Il ne peut pas diffuser le vert.' },
        { type: 'mcq', prompt: 'Les 3 couleurs primaires en synthèse additive (écrans) sont :', choices: ['Rouge, Vert, Bleu (RVB)', 'Rouge, Jaune, Noir', 'Vert, Rose, Gris', 'Noir et Blanc'], answer: 'Rouge, Vert, Bleu (RVB)', explain: 'R + V + B = blanc sur un écran.' },
        { type: 'mcq', prompt: 'L’arc-en-ciel résulte de la décomposition de la lumière par :', choices: ['Des gouttelettes d’eau', 'La fumée', 'La Lune', 'Les nuages noirs seuls'], answer: 'Des gouttelettes d’eau', explain: 'Chaque goutte agit comme un mini-prisme.' },
        { type: 'mcq', prompt: 'Un filtre bleu laisse passer principalement la lumière :', choices: ['Bleue', 'Rouge', 'Jaune', 'Aucune'], answer: 'Bleue', explain: 'Il absorbe les autres couleurs.' },
        { type: 'mcq', prompt: 'Un objet blanc absorbe :', choices: ['Presque aucune lumière (diffuse tout)', 'Toute la lumière', 'Seulement le bleu', 'Rien'], answer: 'Presque aucune lumière (diffuse tout)', explain: 'Voilà pourquoi il reste plus frais au soleil qu’un objet noir.' }
      ]
    }
  ]);

  append4e('svt', [
    {
      id: 'svt4_structure_terre',
      title: 'Structure interne de la Terre',
      summary: 'Croûte, manteau, noyau et moteurs de la tectonique des plaques.',
      xpReward: 85,
      sheet: {
        points: [
          'La Terre comprend : la croûte (lithosphère), le manteau et le noyau (externe liquide + interne solide).',
          'La chaleur interne provoque de lents mouvements dans le manteau qui déplacent les plaques.'
        ],
        formula: 'Dorsale (écartement)   |   Subduction (plongée d’une plaque)',
        example: 'Les volcans effusifs (lave fluide) diffèrent des volcans explosifs (gaz, cendres).'
      },
      questions: [
        { type: 'mcq', prompt: 'Les 3 grandes enveloppes internes de la Terre sont :', choices: ['Croûte, manteau, noyau', 'Air, eau, nuage', 'Sable, herbe, glace', 'Fer, or, cuivre'], answer: 'Croûte, manteau, noyau', explain: 'De l’extérieur vers le centre.' },
        { type: 'mcq', prompt: 'Une éruption avec coulées de lave fluide rouge est :', choices: ['Effusive', 'Explosive', 'Marine', 'Glaciaire'], answer: 'Effusive', explain: 'Ex : Piton de la Fournaise.' },
        { type: 'mcq', prompt: 'Au niveau d’une dorsale océanique, les plaques :', choices: ['S’écartent', 'Fondent toutes', 'S’immobilisent', 'S’envolent'], answer: 'S’écartent', explain: 'Création de nouveau plancher océanique.' },
        { type: 'mcq', prompt: 'La subduction désigne :', choices: ['Une plaque océanique qui plonge sous une autre', 'Un vent fort', 'Une pluie', 'Une éclipse'], answer: 'Une plaque océanique qui plonge sous une autre', explain: 'Crée fosses océaniques et volcans explosifs.' },
        { type: 'mcq', prompt: 'Le rayon moyen de la Terre est d’environ :', choices: ['6 370 km', '637 km', '63 700 km', '100 km'], answer: '6 370 km', explain: 'Ordre de grandeur clé.' },
        { type: 'mcq', prompt: 'Comment connaît-on la structure interne profonde de la Terre ?', choices: ['Par l’étude des ondes sismiques', 'En creusant jusqu’au noyau', 'Par photo simple', 'Impossible'], answer: 'Par l’étude des ondes sismiques', explain: 'Leur vitesse change selon les couches.' }
      ]
    },
    {
      id: 'svt4_repro_plante',
      title: 'Reproduction des plantes et pollinisation',
      summary: 'Fleur, pollen, fécondation, dispersion des graines et reproduction asexuée.',
      xpReward: 85,
      sheet: {
        points: [
          'Chez les plantes à fleurs, l’étamine produit le pollen (mâle) et le pistil contient les ovules (femelle).',
          'Certaines plantes se multiplient aussi sans graines (bouturage, stolons du fraisier).'
        ],
        formula: 'Pollen → Pistil → Fécondation → Fruit & Graines',
        example: 'Le vent, l’eau et les animaux dispersent les graines.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quelle partie de la fleur produit le pollen ?', choices: ['L’étamine', 'Le pétale', 'La racine', 'La tige'], answer: 'L’étamine', explain: 'Organe reproducteur mâle.' },
        { type: 'mcq', prompt: 'Quelle partie contient les ovules ?', choices: ['Le pistil', 'La feuille', 'Le tronc', 'L’écorce'], answer: 'Le pistil', explain: 'Organe reproducteur femelle.' },
        { type: 'mcq', prompt: 'Les stolons d’un fraisier permettent une reproduction :', choices: ['Asexuée (clonage naturel)', 'Marine', 'Par pollen uniquement', 'Impossible'], answer: 'Asexuée (clonage naturel)', explain: 'Nouveaux plants identiques.' },
        { type: 'mcq', prompt: 'Quel rôle jouent les pétales colorés ?', choices: ['Attirer les insectes pollinisateurs', 'Fabriquer l’eau', 'Absorber le sel', 'Casser les roches'], answer: 'Attirer les insectes pollinisateurs', explain: 'Aide la pollinisation.' },
        { type: 'mcq', prompt: 'Après fécondation, l’ovaire du pistil devient :', choices: ['Le fruit', 'La racine', 'La feuille', 'Le pollen'], answer: 'Le fruit', explain: 'Protège les graines.' },
        { type: 'mcq', prompt: 'Pourquoi le pissenlit a-t-il un parachute plumeux ?', choices: ['Dispersion par le vent', 'Attirer les poissons', 'Boire la pluie', 'Rien'], answer: 'Dispersion par le vent', explain: 'Anémochorie.' }
      ]
    },
    {
      id: 'svt4_addictions',
      title: 'Cerveau, sommeil et addictions',
      summary: 'Impact de la fatigue, de l’alcool, du tabac et des écrans sur les synapses.',
      xpReward: 85,
      sheet: {
        points: [
          'Un sommeil régulier (8–9 h pour un ado) consolide la mémoire et répare le cerveau.',
          'Alcool, tabac et drogues modifient le fonctionnement des synapses et le temps de réaction.'
        ],
        formula: 'Fatigue / alcool → Temps de réaction ↑ → Risque d’accident ↑',
        example: 'Éviter les écrans avant le coucher facilite la production de mélatonine.'
      },
      questions: [
        { type: 'mcq', prompt: 'L’alcool sur la route provoque surtout :', choices: ['Un allongement du temps de réaction', 'Une meilleure vue', 'Une réaction plus rapide', 'Aucun effet'], answer: 'Un allongement du temps de réaction', explain: 'Altère la transmission synaptique.' },
        { type: 'mcq', prompt: 'Quel rôle joue le sommeil chez l’adolescent ?', choices: ['Consolider la mémoire et récupérer', 'Ralentir la croissance', 'Aucun rôle', 'Détruire les neurones'], answer: 'Consolider la mémoire et récupérer', explain: 'Environ 8 à 10 h par nuit.' },
        { type: 'mcq', prompt: 'Quelle substance rend le tabac fortement addictif ?', choices: ['La nicotine', 'Le calcium', 'L’eau', 'Le glucose'], answer: 'La nicotine', explain: 'Agit sur le circuit de la récompense.' },
        { type: 'mcq', prompt: 'Les écrans très lumineux tard le soir perturbent :', choices: ['L’endormissement (lumière bleue)', 'Les os', 'La taille des mains', 'Rien'], answer: 'L’endormissement (lumière bleue)', explain: 'Freine la mélatonine.' },
        { type: 'mcq', prompt: 'La dépendance (addiction) se caractérise par :', choices: ['La perte de contrôle malgré les risques', 'Un simple loisir occasionnel', 'Le sport régulier', 'Le sommeil'], answer: 'La perte de contrôle malgré les risques', explain: 'Modifie durablement le cerveau.' },
        { type: 'mcq', prompt: 'Le monoxyde de carbone du tabac nuit surtout :', choices: ['Au transport d’O₂ par le sang', 'Aux cheveux', 'Aux ongles', 'Aux dents seules'], answer: 'Au transport d’O₂ par le sang', explain: 'Diminue l’endurance physique.' }
      ]
    }
  ]);

  append4e('hg', [
    {
      id: 'hg4_lumieres',
      title: 'Le siècle des Lumières (XVIIIe)',
      summary: 'Voltaire, Rousseau, Montesquieu, Diderot et remise en cause de l’absolutisme.',
      xpReward: 85,
      sheet: {
        points: [
          'Les philosophes des Lumières défendent la raison, la liberté d’expression, la tolérance et la séparation des pouvoirs.',
          'L’Encyclopédie (Diderot & d’Alembert) rassemble et diffuse le savoir.'
        ],
        formula: 'Montesquieu (3 pouvoirs) · Voltaire (tolérance) · Rousseau (souveraineté populaire)',
        example: 'Ces idées préparent directement la Révolution française de 1789.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quel philosophe teorise la séparation des trois pouvoirs ?', choices: ['Montesquieu', 'Voltaire', 'Louis XIV', 'César'], answer: 'Montesquieu', explain: 'Dans De l’esprit des lois (1748).' },
        { type: 'mcq', prompt: 'Qui dirige la rédaction de l’Encyclopédie ?', choices: ['Diderot et d’Alembert', 'Napoléon', 'Gutenberg', 'Pasteur'], answer: 'Diderot et d’Alembert', explain: 'Symbole du XVIIIe siècle.' },
        { type: 'mcq', prompt: 'Voltaire combat surtout :', choices: ['Le fanatisme et l’intolérance', 'La science', 'La lecture', 'La musique'], answer: 'Le fanatisme et l’intolérance', explain: 'Défend la liberté de pensée.' },
        { type: 'mcq', prompt: 'Quel régime les Lumières critiquent-elles en France ?', choices: ['La monarchie absolue', 'La démocratie', 'La république moderne', 'Le vote'], answer: 'La monarchie absolue', explain: 'Où le roi détient tous les pouvoirs.' },
        { type: 'mcq', prompt: 'Rousseau défend l’idée que la souveraineté appartient :', choices: ['Au peuple', 'Au seul roi', 'À l’armée', 'Aux riches seuls'], answer: 'Au peuple', explain: 'Dans Du contrat social (1762).' },
        { type: 'mcq', prompt: 'Dans quels lieux discute-t-on des idées des Lumières ?', choices: ['Salons et cafés', 'Châteaux forts féodaux', 'Pyramides', 'Stades'], answer: 'Salons et cafés', explain: 'Naissance de l’opinion publique.' }
      ]
    },
    {
      id: 'hg4_napoleon',
      title: 'Consulat, Empire et Europe (1799–1815)',
      summary: 'Code civil, lycées, conquêtes et chute de Napoléon à Waterloo.',
      xpReward: 85,
      sheet: {
        points: [
          'Napoléon Bonaparte stabilise la France (Code civil en 1804, préfets, lycées, Banque de France).',
          'Son empire s’étend sur une grande partie de l’Europe jusqu’à la défaite de Waterloo (1815).'
        ],
        formula: '1799 (Consulat) · 1804 (Code civil / Sacre) · 1815 (Waterloo)',
        example: 'Le Code civil garantit l’égalité des citoyens devant la loi (pour les hommes).'
      },
      questions: [
        { type: 'input', prompt: 'En quelle année est promulgué le Code civil ?', answer: '1804', explain: 'La même année que le sacre de Napoléon Ier.' },
        { type: 'input', prompt: 'En quelle année a lieu la défaite finale de Waterloo ?', answer: '1815', explain: 'Fin du Premier Empire.' },
        { type: 'mcq', prompt: 'Qui représente l’État dans chaque département depuis Napoléon ?', choices: ['Le préfet', 'Le consul grec', 'Le seigneur', 'Le pharaon'], answer: 'Le préfet', explain: 'Créé en 1800.' },
        { type: 'mcq', prompt: 'Quelle grande institution scolaire est créée en 1802 ?', choices: ['Les lycées', 'Les pyramides', 'L’ONU', 'Le CNRS'], answer: 'Les lycées', explain: 'Pour former les cadres de l’État.' },
        { type: 'mcq', prompt: 'Quel texte unifie les lois françaises sous Napoléon ?', choices: ['Le Code civil', 'La Magna Carta', 'La DDHC seule', 'Le Traité de Rome'], answer: 'Le Code civil', explain: 'Base du droit civil français actuel.' },
        { type: 'mcq', prompt: 'Quel événement marque le Congrès de Vienne en 1815 ?', choices: ['Le redécoupage de l’Europe après Napoléon', 'La Révolution industrielle', 'La découverte de l’Amérique', 'La Guerre froide'], answer: 'Le redécoupage de l’Europe après Napoléon', explain: 'Retour des monarchies.' }
      ]
    },
    {
      id: 'hg4_tourisme_mig',
      title: 'Mobilités humaines : tourisme et migrations',
      summary: 'Flux mondiaux, pays d’accueil et enjeux économiques et sociaux.',
      xpReward: 85,
      sheet: {
        points: [
          'La France est l’une des premières destinations touristiques mondiales.',
          'Les migrations internationales s’expliquent par l’emploi, les études, les conflits ou le climat.'
        ],
        formula: 'Émigration (départ)   |   Immigration (arrivée)',
        example: 'Les flux touristiques se concentrent entre Europe, Amérique du Nord et Asie.'
      },
      questions: [
        { type: 'mcq', prompt: 'Quitter son pays pour s’installer ailleurs s’appelle :', choices: ['Émigrer', 'Tourisme court', 'Urbaniser', 'Exporter'], answer: 'Émigrer', explain: 'Arriver dans un pays = immigrer.' },
        { type: 'mcq', prompt: 'Une personne fuyant la guerre demande le statut de :', choices: ['Réfugié', 'Touriste', 'Exportateur', 'Consul'], answer: 'Réfugié', explain: 'Protégé par la Convention de Genève.' },
        { type: 'mcq', prompt: 'Le tourisme peut provoquer un inconvénient majeur :', choices: ['La saturation et la pollution des sites fragiles', 'La disparition des avions', 'La baisse de toute activité', 'Rien'], answer: 'La saturation et la pollution des sites fragiles', explain: 'Surtourisme.' },
        { type: 'mcq', prompt: 'Quelle région du monde reçoit le plus de touristes ?', choices: ['L’Europe', 'L’Antarctique', 'Le Sahara central', 'Les pôles'], answer: 'L’Europe', explain: 'Notamment France, Espagne, Italie.' },
        { type: 'mcq', prompt: 'Les envois d’argent des migrants vers leur famille aident :', choices: ['L’économie locale du pays d’origine', 'Aucun pays', 'Uniquement les ports', 'Les déserts'], answer: 'L’économie locale du pays d’origine', explain: 'Transferts de fonds importants.' },
        { type: 'mcq', prompt: 'Le tourisme respectueux de l’environnement s’appelle :', choices: ['L’écotourisme / tourisme durable', 'Le tourisme de masse', 'L’exode', 'La mondialisation'], answer: 'L’écotourisme / tourisme durable', explain: 'Limite l’empreinte carbone.' }
      ]
    }
  ]);

  append4e('anglais', [
    {
      id: 'en4_usedto',
      title: 'Habitudes passées (USED TO) & contrastes',
      summary: 'Exprimer ce qu’on faisait autrefois et qu’on ne fait plus.',
      xpReward: 85,
      sheet: {
        points: [
          'USED TO + base verbale = habitude ou état passé révolu.',
          'Négation / question : didn’t use to / Did you use to…?'
        ],
        formula: 'I used to play rugby.   |   I didn’t use to like coffee.',
        example: '« When I was a child, I used to live near the beach. »'
      },
      questions: [
        { type: 'mcq', prompt: '« I … to live in Paris, now I live in Lyon. »', choices: ['used', 'use', 'am used', 'using'], answer: 'used', explain: 'Passé révolu : used to + BV.' },
        { type: 'mcq', prompt: 'Négation correcte :', choices: ['I didn’t used to smoke.', 'I didn’t use to smoke.', 'I don’t used to smoke.', 'I not use to smoke.'], answer: 'I didn’t use to smoke.', explain: 'Après didn’t → base verbale « use ».' },
        { type: 'mcq', prompt: 'Après « used to », on met :', choices: ['Base verbale', 'V-ing', 'Participe passé', 'To + BV'], answer: 'Base verbale', explain: 'Ex : She used to sing.' },
        { type: 'mcq', prompt: 'Question correcte :', choices: ['Did you use to walk to school?', 'Did you used to walk?', 'Do you used to walk?', 'Use you walk?'], answer: 'Did you use to walk to school?', explain: 'Did + sujet + use to + BV.' },
        { type: 'mcq', prompt: 'Que signifie « She used to wear glasses » ?', choices: ['Elle portait des lunettes avant', 'Elle porte toujours des lunettes', 'Elle va acheter des lunettes', 'Elle aime les verres'], answer: 'Elle portait des lunettes avant', explain: 'Situation passée terminée.' },
        { type: 'mcq', prompt: 'Quel mot traduit « cependant / alors que » ?', choices: ['whereas / however', 'because', 'yesterday', 'also'], answer: 'whereas / however', explain: 'Permet de contraster passé et présent.' }
      ]
    },
    {
      id: 'en4_superlatif',
      title: 'Superlatifs (the -est / the most)',
      summary: 'Exprimer le plus grand, le plus intéressant, le meilleur et le pire.',
      xpReward: 85,
      sheet: {
        points: [
          'Adjectif court : the + adj + -est (the tallest, the biggest).',
          'Adjectif long : the most + adj (the most expensive).',
          'Irréguliers : good → the best | bad → the worst.'
        ],
        formula: 'the -est (court)   |   the most … (long)',
        example: '« Mount Everest is the highest mountain in the world. »'
      },
      questions: [
        { type: 'mcq', prompt: 'Superlatif de « good » :', choices: ['the goodest', 'the most good', 'the best', 'the better'], answer: 'the best', explain: 'Forme irrégulière.' },
        { type: 'mcq', prompt: 'Superlatif de « bad » :', choices: ['the baddest', 'the worst', 'the worse', 'the most bad'], answer: 'the worst', explain: 'bad → worse → the worst.' },
        { type: 'mcq', prompt: '« This is … movie I have ever seen! » (exciting)', choices: ['the excitingest', 'the most exciting', 'more exciting', 'exciting'], answer: 'the most exciting', explain: 'Adjectif long → the most.' },
        { type: 'mcq', prompt: '« She is … student in the class. » (tall)', choices: ['the tallest', 'the most tall', 'taller', 'tall'], answer: 'the tallest', explain: 'Adjectif court → the -est.' },
        { type: 'mcq', prompt: 'Quelle préposition suit souvent un superlatif de lieu ?', choices: ['in', 'than', 'to', 'by'], answer: 'in', explain: 'Ex : the biggest city IN France.' },
        { type: 'mcq', prompt: 'Superlatif de « funny » :', choices: ['the funniest', 'the funnyest', 'the most funny', 'funnier'], answer: 'the funniest', explain: '-y final devient -iest.' }
      ]
    },
    {
      id: 'en4_pret_pp',
      title: 'Prétérit simple vs Present Perfect',
      summary: 'Choisir le bon temps selon que la date passée est précisée ou non.',
      xpReward: 85,
      sheet: {
        points: [
          'Date passée terminée (yesterday, in 2019, last week, ago) → Prétérit simple.',
          'Bilan, expérience ou action qui continue (ever, never, yet, already, since, for) → Present Perfect.'
        ],
        formula: 'In 2019 → went   |   Since 2019 → have lived',
        example: '« I saw her yesterday. » vs « I have never seen her. »'
      },
      questions: [
        { type: 'mcq', prompt: '« I … to Japan in 2022. »', choices: ['went', 'have gone', 'go', 'going'], answer: 'went', explain: 'Date précise révolue → prétérit.' },
        { type: 'mcq', prompt: '« She … her homework yet. » (négatif)', choices: ['hasn’t finished', 'didn’t finish', 'doesn’t finish', 'won’t finish'], answer: 'hasn’t finished', explain: '« yet » → present perfect.' },
        { type: 'mcq', prompt: '« We have known each other … five years. »', choices: ['for', 'since', 'ago', 'in'], answer: 'for', explain: 'Durée → for.' },
        { type: 'mcq', prompt: '« He moved here two years … »', choices: ['ago', 'since', 'for', 'yet'], answer: 'ago', explain: '« ago » indique un passé révolu.' },
        { type: 'mcq', prompt: '« Have you … eaten snails? »', choices: ['ever', 'yesterday', 'last year', 'ago'], answer: 'ever', explain: 'Expérience de vie → present perfect.' },
        { type: 'mcq', prompt: '« I have lived here … September. »', choices: ['since', 'for', 'ago', 'during'], answer: 'since', explain: 'Point de départ précis → since.' }
      ]
    }
  ]);

  append4e('techno', [
    {
      id: 't4_demorgan',
      title: 'Algèbre booléenne & lois de De Morgan',
      summary: 'Simplifier une expression logique avant de la câbler ou la coder.',
      xpReward: 85,
      sheet: {
        points: [
          'NON(A ET B) = (NON A) OU (NON B).',
          'NON(A OU B) = (NON A) ET (NON B).'
        ],
        formula: '!(A && B) ≡ !A || !B   |   !(A || B) ≡ !A && !B',
        example: '« Pas (pluie ET vent) » équivaut à « pas de pluie OU pas de vent ».'
      },
      questions: [
        { type: 'mcq', prompt: 'D’après De Morgan, NON(A ET B) équivaut à :', choices: ['(NON A) OU (NON B)', '(NON A) ET (NON B)', 'A OU B', 'A ET B'], answer: '(NON A) OU (NON B)', explain: 'L’inversion change ET en OU.' },
        { type: 'mcq', prompt: 'Combien vaut (1 ET 1) OU 0 ?', choices: ['1', '0', '2', '-1'], answer: '1', explain: '1 OU 0 = 1.' },
        { type: 'mcq', prompt: 'Combien vaut NON(0 OU 0) ?', choices: ['1', '0', '2', 'Nul'], answer: '1', explain: 'NON(0) = 1.' },
        { type: 'mcq', prompt: 'Combien vaut (A ET NON A) pour n’importe quel A ?', choices: ['0', '1', 'A', '2'], answer: '0', explain: 'Impossible d’être vrai et faux en même temps.' },
        { type: 'mcq', prompt: 'Combien vaut (A OU NON A) ?', choices: ['1', '0', 'A', '-1'], answer: '1', explain: 'Tiers exclu.' },
        { type: 'mcq', prompt: 'Simplifier (A ET 1) :', choices: ['A', '0', '1', 'NON A'], answer: 'A', explain: '1 est l’élément neutre du ET.' }
      ]
    },
    {
      id: 't4_hexa',
      title: 'Binaire, octets et hexadécimal',
      summary: 'Comprendre le code couleur #2563EB et la notation compacte des octets.',
      xpReward: 85,
      sheet: {
        points: [
          'L’hexadécimal (base 16) utilise 0–9 puis A (10), B (11), C (12), D (13), E (14), F (15).',
          'Un chiffre hexadécimal représente exactement 4 bits : 1 octet = 2 chiffres hexa (00 à FF).'
        ],
        formula: 'A = 10 | B = 11 | C = 12 | D = 13 | E = 14 | F = 15   |   FF₁₆ = 255₁₀',
        example: 'Le rouge pur en CSS s’écrit #FF0000 (255 rouge, 0 vert, 0 bleu).'
      },
      questions: [
        { type: 'input', prompt: 'Quelle valeur décimale correspond à F en hexadécimal ?', answer: '15', explain: 'F est le dernier chiffre de la base 16 (15).' },
        { type: 'input', prompt: 'Quelle valeur décimale correspond à A en hexadécimal ?', answer: '10', explain: 'Après 9 vient A = 10.' },
        { type: 'mcq', prompt: 'Combien de bits représente 1 chiffre hexadécimal ?', choices: ['4 bits', '2 bits', '8 bits', '16 bits'], answer: '4 bits', explain: '2⁴ = 16 valeurs.' },
        { type: 'mcq', prompt: 'Quelle couleur correspond à #00FF00 en CSS ?', choices: ['Vert pur', 'Rouge pur', 'Bleu pur', 'Noir'], answer: 'Vert pur', explain: 'Rouge=00, Vert=FF, Bleu=00.' },
        { type: 'input', prompt: 'Combien vaut FF en décimal ?', answer: '255', explain: '15×16 + 15 = 255.' },
        { type: 'mcq', prompt: 'Combien de chiffres hexa faut-il pour écrire 1 octet ?', choices: ['2', '4', '8', '16'], answer: '2', explain: 'De 00 à FF.' }
      ]
    },
    {
      id: 't4_robot_pid',
      title: 'Boucle fermée et pilotage autonome',
      summary: 'Comprendre l’erreur (consigne − mesure) pour corriger la trajectoire d’un rover.',
      xpReward: 85,
      sheet: {
        points: [
          'En boucle fermée, le robot compare en permanence sa mesure réelle à la consigne souhaitée.',
          'Erreur = Consigne − Mesure. Plus l’erreur est grande, plus la correction est forte.'
        ],
        formula: 'Consigne → [Contrôleur] → Actionneur → Capteur → retour',
        example: 'Le régulateur de vitesse d’une voiture corrige en continu l’accélération dans une côte.'
      },
      questions: [
        { type: 'mcq', prompt: 'Dans un système en boucle fermée, qui renvoie l’information réelle ?', choices: ['Un capteur (rétroaction)', 'Un câble coupé', 'Une coque', 'Le hasard'], answer: 'Un capteur (rétroaction)', explain: 'Permet de corriger l’erreur.' },
        { type: 'input', prompt: 'Consigne = 50 km/h, mesure = 42 km/h. Quelle est l’erreur ?', answer: '8', explain: '50 − 42 = 8 km/h.' },
        { type: 'mcq', prompt: 'Un grille-pain qui s’éteint juste après 2 min sans capteur fonctionne en :', choices: ['Boucle ouverte', 'Boucle fermée', 'IA profonde', 'Réseau TLS'], answer: 'Boucle ouverte', explain: 'Aucune mesure de l’état du pain.' },
        { type: 'mcq', prompt: 'Un thermostat qui mesure la pièce fonctionne en :', choices: ['Boucle fermée', 'Boucle ouverte', 'Sans électricité', 'Hasard'], answer: 'Boucle fermée', explain: 'Il ajuste en fonction de la température réelle.' },
        { type: 'mcq', prompt: 'Quelle instruction sert à tester des balises en boucle sur le Rover ?', choices: ['TANT QUE / SI', 'Effacer', 'Zoomer', 'Copier'], answer: 'TANT QUE / SI', explain: 'Contrôle conditionnel.' },
        { type: 'mcq', prompt: 'La précision d’un robot s’améliore quand :', choices: ['On réduit l’erreur entre consigne et mesure', 'On retire tous les capteurs', 'On bloque le programme', 'On augmente la latence'], answer: 'On réduit l’erreur entre consigne et mesure', explain: 'Principe de l’asservissement.' }
      ]
    }
  ]);
})();
