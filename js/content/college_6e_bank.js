window.Adilou = window.Adilou || {};
window.Adilou.CollegeContent = window.Adilou.CollegeContent || {};

// Extra question bank for 6e text-based subjects so students can complete
// 2–3 full 6-question sessions per chapter without repeating questions.
(function () {
  function addQuestions(subjectId, level, map) {
    const subj = window.Adilou.CollegeContent[subjectId];
    if (!subj || !subj.levels || !Array.isArray(subj.levels[level])) return;
    for (const ch of subj.levels[level]) {
      const extras = map[ch.id];
      if (!Array.isArray(extras)) continue;
      const seenPrompts = new Set(ch.questions.map(q => q.prompt));
      for (const q of extras) {
        if (!seenPrompts.has(q.prompt)) {
          ch.questions.push(q);
          seenPrompts.add(q.prompt);
        }
      }
    }
  }

  // --- FRANÇAIS 6e (complète chaque chapitre jusqu'à ~14–16 questions) ---
  addQuestions('francais', '6e', {
    f6_classes: [
      { type: 'mcq', prompt: 'Dans « Mon petit chien aboie », « Mon » est un :', choices: ['Déterminant possessif', 'Nom propre', 'Pronom', 'Adverbe'], answer: 'Déterminant possessif', explain: 'Il précède le nom et indique l’appartenance.' },
      { type: 'mcq', prompt: 'Quel mot est un nom propre ?', choices: ['ville', 'fleuve', 'Paris', 'rivière'], answer: 'Paris', explain: 'Les noms propres commencent par une majuscule.' },
      { type: 'mcq', prompt: 'Dans « Paul et Marie rient », « et » est :', choices: ['Une conjonction de coordination', 'Un verbe', 'Un adjectif', 'Un pronom'], answer: 'Une conjonction de coordination', explain: 'Mais, ou, et, donc, or, ni, car.' },
      { type: 'mcq', prompt: 'Quel mot est une préposition ?', choices: ['dans', 'gentil', 'courir', 'maison'], answer: 'dans', explain: 'À, de, par, pour, sans, sous, dans, sur…' },
      { type: 'mcq', prompt: 'Dans « Il parle doucement », « doucement » est :', choices: ['Un adverbe', 'Un nom', 'Un adjectif', 'Un déterminant'], answer: 'Un adverbe', explain: 'Mot invariable qui précise le verbe.' },
      { type: 'mcq', prompt: '« Ces » devant un nom (« ces livres ») est un :', choices: ['Déterminant démonstratif', 'Pronom personnel', 'Adverbe', 'Verbe'], answer: 'Déterminant démonstratif', explain: 'Il sert à montrer les objets désignés.' },
      { type: 'mcq', prompt: 'Quel mot est un verbe à l’infinitif ?', choices: ['rapide', 'manger', 'tableau', 'hier'], answer: 'manger', explain: 'Non conjugué, en -er.' },
      { type: 'mcq', prompt: 'Dans « Elle la lit », « la » (devant un verbe) est :', choices: ['Un pronom personnel', 'Un article défini', 'Un adjectif', 'Un adverbe'], answer: 'Un pronom personnel', explain: 'Il remplace un groupe nominal (ex. la lettre).' },
      { type: 'mcq', prompt: 'Quel mot est un article défini ?', choices: ['un', 'des', 'les', 'mon'], answer: 'les', explain: 'Le, la, l’, les.' },
      { type: 'mcq', prompt: 'Dans « Un grand arbre », « grand » est :', choices: ['Un adjectif qualificatif', 'Un verbe', 'Une préposition', 'Un pronom'], answer: 'Un adjectif qualificatif', explain: 'Il qualifie le nom « arbre ».' }
    ],
    f6_present: [
      { type: 'input', prompt: 'Conjugue « marcher » au présent avec « nous ».', answer: 'marchons', explain: '1er groupe avec « nous » : -ons.' },
      { type: 'input', prompt: 'Conjugue « finir » au présent avec « ils ».', answer: 'finissent', explain: '2e groupe avec « ils » : -issent.' },
      { type: 'input', prompt: 'Conjugue « être » au futur avec « je ».', answer: 'serai', explain: 'Radical ser- + -ai = je serai.' },
      { type: 'input', prompt: 'Conjugue « avoir » au futur avec « tu ».', answer: 'auras', explain: 'Radical aur- + -as = tu auras.' },
      { type: 'mcq', prompt: 'Au présent, « vous (dire) » s’écrit :', choices: ['vous disez', 'vous dites', 'vous disons', 'vous direz'], answer: 'vous dites', explain: 'Forme irrégulière à retenir.' },
      { type: 'mcq', prompt: 'Au présent, « vous (faire) » s’écrit :', choices: ['vous faisez', 'vous faites', 'vous ferez', 'vous faisons'], answer: 'vous faites', explain: 'Forme irrégulière fréquente.' },
      { type: 'input', prompt: 'Conjugue « manger » au présent avec « nous ».', answer: 'mangeons', explain: 'On garde le « e » après le « g » pour garder le son [j].' },
      { type: 'mcq', prompt: 'Au futur, « nous (pouvoir) » s’écrit :', choices: ['nous pouvoirons', 'nous pourrons', 'nous pouvons', 'nous pourons'], answer: 'nous pourrons', explain: 'Deux « r » au futur pour pouvoir.' },
      { type: 'input', prompt: 'Conjugue « chanter » au futur avec « elle ».', answer: 'chantera', explain: 'Infinitif + -a.' },
      { type: 'mcq', prompt: 'Au présent, « il (prendre) » s’écrit :', choices: ['il prend', 'il prent', 'il prens', 'il prende'], answer: 'il prend', explain: 'Radical prend- sans -t final.' }
    ],
    f6_recit: [
      { type: 'mcq', prompt: 'Un conte commence souvent par :', choices: ['Il était une fois', 'En conclusion', 'Selon le journal', 'Bonjour madame'], answer: 'Il était une fois', explain: 'Formule rituelle de situation initiale.' },
      { type: 'mcq', prompt: 'Un narrateur qui dit « je » raconte à la :', choices: ['1re personne', '2e personne', '3e personne', 'Forme passive'], answer: '1re personne', explain: 'Pronom « je » ou « nous ».' },
      { type: 'mcq', prompt: 'Une fable se termine généralement par :', choices: ['Une morale', 'Une table des matières', 'Une facture', 'Un sommaire'], answer: 'Une morale', explain: 'Leçon de vie donnée par l’auteur (ex. La Fontaine).' },
      { type: 'mcq', prompt: 'Dans un dialogue, quel signe ouvre chaque prise de parole ?', choices: ['Un tiret (—)', 'Une parenthèse', 'Un point-virgule', 'Une virgule'], answer: 'Un tiret (—)', explain: 'Changement de personnage = retour à la ligne + tiret.' },
      { type: 'mcq', prompt: 'L’objet ou le personnage qui aide le héros est :', choices: ['Un adjuvant', 'Un opposant', 'Un auteur', 'Un narrateur'], answer: 'Un adjuvant', explain: 'Contraire de l’opposant.' },
      { type: 'mcq', prompt: 'La suite d’actions pour résoudre le problème s’appelle :', choices: ['Les péripéties', 'La situation initiale', 'Le titre', 'La dédicace'], answer: 'Les péripéties', explain: 'Au cœur du récit d’aventure.' },
      { type: 'mcq', prompt: 'Un récit écrit au « il / elle » est à la :', choices: ['3e personne', '1re personne', '2e personne', 'Voix impérative'], answer: '3e personne', explain: 'Narrateur extérieur à l’action.' },
      { type: 'mcq', prompt: 'Dans un texte narratif, un portrait décrit surtout :', choices: ['Un personnage', 'Un horaire de train', 'Une addition', 'Un mode d’emploi'], answer: 'Un personnage', explain: 'Portrait physique et moral.' },
      { type: 'mcq', prompt: 'L’étape qui met fin au problème du héros est :', choices: ['La résolution', 'L’élément perturbateur', 'Le résumé', 'La préface'], answer: 'La résolution', explain: 'Juste avant la situation finale.' },
      { type: 'mcq', prompt: 'Une légende mélange souvent :', choices: ['Réalité et merveilleux', 'Uniquement des chiffres', 'Des publicités', 'Des recettes'], answer: 'Réalité et merveilleux', explain: 'Récit traditionnel transmis oralement.' }
    ],
    f6_accords: [
      { type: 'mcq', prompt: 'Accorde : « Une robe … (bleu) »', choices: ['bleu', 'bleue', 'bleus', 'bleues'], answer: 'bleue', explain: 'Féminin singulier.' },
      { type: 'mcq', prompt: 'Accorde : « Des oiseaux … (chanteur) »', choices: ['chanteur', 'chanteurs', 'chanteuse', 'chanteuses'], answer: 'chanteurs', explain: 'Masculin pluriel.' },
      { type: 'mcq', prompt: 'Pluriel de « un gâteau » :', choices: ['des gâteaus', 'des gâteaux', 'des gâteau', 'des gâtaux'], answer: 'des gâteaux', explain: 'Les noms en -eau prennent -x au pluriel.' },
      { type: 'mcq', prompt: 'Pluriel de « un bijou » :', choices: ['des bijous', 'des bijoux', 'des bijoeux', 'des bijou'], answer: 'des bijoux', explain: 'Exception en -ou : bijou, caillou, chou, genou, hibou, joujou, pou.' },
      { type: 'mcq', prompt: '« Toi et ton frère … (partir) tôt. »', choices: ['part', 'pars', 'partez', 'partons'], answer: 'partez', explain: 'Toi + ton frère = « vous ».' },
      { type: 'mcq', prompt: 'Accorde : « La feuille et la branche … (tomber). »', choices: ['tombe', 'tombes', 'tombent', 'tombons'], answer: 'tombent', explain: 'Deux sujets singuliers = sujet pluriel.' },
      { type: 'mcq', prompt: 'Féminin de « sportif » :', choices: ['sportife', 'sportive', 'sportifs', 'sportiv'], answer: 'sportive', explain: 'Adjectifs en -if → -ive.' },
      { type: 'mcq', prompt: 'Féminin de « heureux » :', choices: ['heureuxe', 'heureuse', 'heureuses', 'heureu'], answer: 'heureuse', explain: 'Adjectifs en -eux → -euse.' }
    ],
    f6_homophones: [
      { type: 'mcq', prompt: '« Il … beaucoup de courage. »', choices: ['a', 'à'], answer: 'a', explain: 'Il avait beaucoup de courage.' },
      { type: 'mcq', prompt: '« Elle pense … ses vacances. »', choices: ['a', 'à'], answer: 'à', explain: 'Préposition.' },
      { type: 'mcq', prompt: '« Le ciel … bleu aujourd’hui. »', choices: ['et', 'est'], answer: 'est', explain: 'Le ciel était bleu.' },
      { type: 'mcq', prompt: '« J’aime le chocolat … la vanille. »', choices: ['et', 'est'], answer: 'et', explain: '« et puis ».' },
      { type: 'mcq', prompt: '« Il range … bureau. »', choices: ['son', 'sont'], answer: 'son', explain: '« mon/ton bureau ».' },
      { type: 'mcq', prompt: '« Mes amis … arrivés. »', choices: ['son', 'sont'], answer: 'sont', explain: '« étaient arrivés ».' },
      { type: 'mcq', prompt: '« … vas-tu cet après-midi ? »', choices: ['Ou', 'Où'], answer: 'Où', explain: 'Indique un lieu.' },
      { type: 'mcq', prompt: '« Un chien … un chat, que choisis-tu ? »', choices: ['ou', 'où'], answer: 'ou', explain: '« ou bien ».' }
    ],
    f6_imparfait_pc: [
      { type: 'input', prompt: 'Conjugue « jouer » à l’imparfait avec « je ».', answer: 'jouais', explain: 'Radical jou- + -ais.' },
      { type: 'input', prompt: 'Conjugue « avoir » à l’imparfait avec « il ».', answer: 'avait', explain: 'Radical av- + -ait.' },
      { type: 'mcq', prompt: 'Participe passé de « prendre » :', choices: ['prendu', 'pris', 'prenez', 'prit'], answer: 'pris', explain: 'Ex : j’ai pris.' },
      { type: 'mcq', prompt: 'Participe passé de « voir » :', choices: ['vu', 'voir', 'voyé', 'vis'], answer: 'vu', explain: 'Ex : nous avons vu.' },
      { type: 'mcq', prompt: '« Hier, nous … (aller) au musée. »', choices: ['sommes allés', 'avons allé', 'allions', 'allons'], answer: 'sommes allés', explain: 'Auxiliaire être + accord pluriel.' },
      { type: 'mcq', prompt: '« Quand j’étais petit, je … (lire) chaque soir. »', choices: ['lisais', 'ai lu', 'lirai', 'lis'], answer: 'lisais', explain: 'Habitude passée → imparfait.' },
      { type: 'input', prompt: 'Conjugue « chanter » à l’imparfait avec « vous ».', answer: 'chantiez', explain: 'Radical chant- + -iez.' },
      { type: 'mcq', prompt: 'Participe passé de « écrire » :', choices: ['écrit', 'écrivé', 'écrir', 'écris'], answer: 'écrit', explain: 'Ex : elle a écrit une lettre.' }
    ]
  });

  // --- SVT 6e ---
  addQuestions('svt', '6e', {
    svt6_cellule: [
      { type: 'mcq', prompt: 'Le liquide gélatineux à l’intérieur de la cellule est :', choices: ['Le cytoplasme', 'La coquille', 'Le pollen', 'La sève'], answer: 'Le cytoplasme', explain: 'Il remplit l’intérieur de la cellule.' },
      { type: 'mcq', prompt: 'Une levure est un être vivant :', choices: ['Unicellulaire', 'Pluricellulaire', 'Minéral', 'Inerte'], answer: 'Unicellulaire', explain: 'Une seule cellule microscopique.' },
      { type: 'mcq', prompt: 'Les humains sont des êtres vivants :', choices: ['Pluricellulaires', 'Unicellulaires', 'Végétaux', 'Fossiles'], answer: 'Pluricellulaires', explain: 'Des milliers de milliards de cellules.' },
      { type: 'mcq', prompt: 'Les cellules végétales ont souvent une paroi rigide et des :', choices: ['Chloroplastes (verts)', 'Os', 'Poumons', 'Dents'], answer: 'Chloroplastes (verts)', explain: 'Ils contiennent la chlorophylle.' },
      { type: 'mcq', prompt: 'La taille d’une cellule se mesure souvent en :', choices: ['Micromètres (µm)', 'Kilomètres (km)', 'Litres (L)', 'Secondes (s)'], answer: 'Micromètres (µm)', explain: '1 µm = 0,001 mm.' },
      { type: 'mcq', prompt: 'Où se trouve l’information héréditaire dans une cellule animale ?', choices: ['Dans le noyau', 'Dans l’air', 'Hors de la membrane', 'Dans le sable'], answer: 'Dans le noyau', explain: 'Le noyau commande la cellule.' },
      { type: 'mcq', prompt: 'Une bactérie possède-t-elle toujours un noyau ?', choices: ['Non, elle n’a pas de noyau', 'Oui, toujours deux', 'Seulement la nuit', 'Oui, géant'], answer: 'Non, elle n’a pas de noyau', explain: 'Son ADN flotte dans le cytoplasme.' },
      { type: 'mcq', prompt: 'Pour observer une cellule d’oignon au microscope, on utilise :', choices: ['Une lame et une lamelle', 'Une poêle', 'Un aimant', 'Une pile'], answer: 'Une lame et une lamelle', explain: 'Préparation microscopique fine.' }
    ],
    svt6_plantes: [
      { type: 'mcq', prompt: 'Le pigment vert des feuilles s’appelle :', choices: ['La chlorophylle', 'L’hémoglobine', 'Le calcium', 'L’argile'], answer: 'La chlorophylle', explain: 'Indispensable à la photosynthèse.' },
      { type: 'mcq', prompt: 'De quoi une graine a-t-elle besoin pour germer ?', choices: ['Eau, chaleur (et air)', 'Lumière seule sans eau', 'Sel pur', 'Froid glacial'], answer: 'Eau, chaleur (et air)', explain: 'L’eau réveille l’embryon de la graine.' },
      { type: 'mcq', prompt: 'Une fleur pollinisée se transforme ensuite en :', choices: ['Fruit contenant des graines', 'Caillou', 'Racine', 'Nuage'], answer: 'Fruit contenant des graines', explain: 'Cycle de vie d’une plante à fleurs.' },
      { type: 'mcq', prompt: 'Qui transporte souvent le pollen d’une fleur à l’autre ?', choices: ['Les abeilles (insectes pollinisateurs)', 'Les poissons', 'Les cailloux', 'Les vers de terre'], answer: 'Les abeilles (insectes pollinisateurs)', explain: 'Essentielles à la biodiversité.' },
      { type: 'mcq', prompt: 'La sève brute circule :', choices: ['Des racines vers les feuilles', 'Dans le sol uniquement', 'Hors de la plante', 'De l’air vers le sol'], answer: 'Des racines vers les feuilles', explain: 'Elle apporte eau et sels minéraux.' },
      { type: 'mcq', prompt: 'Les feuilles absorbent le CO₂ par de minuscules pores appelés :', choices: ['Stomates', 'Poils', 'Écailles', 'Griffes'], answer: 'Stomates', explain: 'Échanges gazeux avec l’air.' },
      { type: 'mcq', prompt: 'Si une plante verte est placée dans le noir total longtemps :', choices: ['Elle jaunit et s’affaiblit', 'Elle double de taille', 'Elle produit plus d’O₂', 'Elle devient bleue'], answer: 'Elle jaunit et s’affaiblit', explain: 'Impossible de faire la photosynthèse.' },
      { type: 'mcq', prompt: 'Quel élément minéral du sol aide les plantes à pousser ?', choices: ['Azote / phosphore', 'Plastique', 'Verre', 'Aluminium'], answer: 'Azote / phosphore', explain: 'Sels minéraux nutritifs.' }
    ],
    svt6_ecosysteme: [
      { type: 'mcq', prompt: 'Dans « Feuille → Chenille → Mésange », la chenille est :', choices: ['Herbivore (consommateur)', 'Producteur primaire', 'Carnivore', 'Décomposeur'], answer: 'Herbivore (consommateur)', explain: 'Elle mange des végétaux.' },
      { type: 'mcq', prompt: 'La flèche « → » dans une chaîne alimentaire signifie :', choices: ['« est mangé par »', '« court vers »', '« est plus grand que »', '« habite avec »'], answer: '« est mangé par »', explain: 'Indique le sens du transfert de matière.' },
      { type: 'mcq', prompt: 'Quel animal est un décomposeur du sol ?', choices: ['Le ver de terre', 'Le faucon', 'Le loup', 'Le dauphin'], answer: 'Le ver de terre', explain: 'Transforme la matière organique morte.' },
      { type: 'mcq', prompt: 'En automne, les feuilles mortes disparaissent progressivement grâce :', choices: ['Aux décomposeurs', 'Au soleil seul', 'Aux oiseaux marins', 'Aux nuages'], answer: 'Aux décomposeurs', explain: 'Ils forment l’humus fertile.' },
      { type: 'mcq', prompt: 'Le milieu physique (sol, température, eau) d’un écosystème influe sur :', choices: ['Les êtres vivants qui y vivent', 'Rien du tout', 'La forme des étoiles', 'La gravité'], answer: 'Les êtres vivants qui y vivent', explain: 'Chaque espèce a ses préférences.' },
      { type: 'mcq', prompt: 'Un animal qui migre l’hiver cherche surtout :', choices: ['De la nourriture et de la douceur', 'Plus de neige', 'Moins d’air', 'Des volcans'], answer: 'De la nourriture et de la douceur', explain: 'Ex : l’hirondelle, la cigogne.' },
      { type: 'mcq', prompt: 'L’hibernation permet au hérisson de :', choices: ['Économiser son énergie en hiver', 'Grandir très vite', 'Chasser la nuit', 'Voler'], answer: 'Économiser son énergie en hiver', explain: 'Son métabolisme ralentit.' },
      { type: 'mcq', prompt: 'Protéger les haies et prairies favorise :', choices: ['La biodiversité locale', 'La pollution', 'La disparition des insectes', 'Le béton'], answer: 'La biodiversité locale', explain: 'Elles offrent abri et nourriture.' }
    ],
    svt6_terre: [
      { type: 'mcq', prompt: 'Quelle planète est la plus proche du Soleil ?', choices: ['Mercure', 'Mars', 'Terre', 'Saturne'], answer: 'Mercure', explain: '1re planète du système solaire.' },
      { type: 'mcq', prompt: 'Quelle planète est célèbre pour ses grands anneaux ?', choices: ['Saturne', 'Vénus', 'Mercure', 'Mars'], answer: 'Saturne', explain: 'Anneaux faits de glace et roches.' },
      { type: 'mcq', prompt: 'Quelle planète surnomme-t-on la « planète rouge » ?', choices: ['Mars', 'Jupiter', 'Neptune', 'Terre'], answer: 'Mars', explain: 'Poussière riche en oxyde de fer.' },
      { type: 'mcq', prompt: 'Le Soleil est :', choices: ['Une étoile', 'Une planète', 'Un satellite', 'Une comète'], answer: 'Une étoile', explain: 'Il produit sa propre lumière et chaleur.' },
      { type: 'mcq', prompt: 'La Lune est :', choices: ['Le satellite naturel de la Terre', 'Une étoile', 'Une planète gazeuse', 'Un astéroïde de glace'], answer: 'Le satellite naturel de la Terre', explain: 'Elle tourne autour de la Terre en ~29 jours.' },
      { type: 'mcq', prompt: 'Une année bissextile (366 jours) a lieu tous les :', choices: ['4 ans', '2 ans', '10 ans', '100 ans'], answer: '4 ans', explain: 'Pour rattraper les 0,25 jour chaque année.' },
      { type: 'mcq', prompt: 'Pourquoi la vie existe-t-elle sur Terre ?', choices: ['Eau liquide, atmosphère et bonne distance du Soleil', 'Absence d’air', 'Température de 500°C', 'Gravité nulle'], answer: 'Eau liquide, atmosphère et bonne distance du Soleil', explain: 'Zone habitable.' },
      { type: 'mcq', prompt: 'Quelle est la plus grande planète du système solaire ?', choices: ['Jupiter', 'Terre', 'Vénus', 'Mercure'], answer: 'Jupiter', explain: 'Géante gazeuse.' }
    ],
    svt6_classification: [
      { type: 'mcq', prompt: 'Le dauphin appartient au groupe des :', choices: ['Mammifères', 'Poissons', 'Insectes', 'Amphibiens'], answer: 'Mammifères', explain: 'Il allaite ses petits et respire avec des poumons.' },
      { type: 'mcq', prompt: 'La chauve-souris est un :', choices: ['Mammifère volant', 'Oiseau', 'Insecte', 'Reptile'], answer: 'Mammifère volant', explain: 'Elle a des poils, pas de plumes.' },
      { type: 'mcq', prompt: 'Combien de pattes possède une araignée ?', choices: ['8', '6', '4', '12'], answer: '8', explain: '4 paires de pattes (arachnide).' },
      { type: 'mcq', prompt: 'Un escargot appartient au groupe des :', choices: ['Mollusques', 'Vertébrés', 'Insectes', 'Oiseaux'], answer: 'Mollusques', explain: 'Corps mou, sans squelette interne.' },
      { type: 'mcq', prompt: 'La grenouille fait partie des :', choices: ['Amphibiens', 'Mammifères', 'Oiseaux', 'Arachnides'], answer: 'Amphibiens', explain: 'Peau nue et humide.' },
      { type: 'mcq', prompt: 'Deux espèces ayant beaucoup d’attributs en commun sont :', choices: ['Plus proches parentes', 'Sans aucun lien', 'Toujours ennemies', 'Plantes'], answer: 'Plus proches parentes', explain: 'Arbre de parenté.' },
      { type: 'mcq', prompt: 'Les poissons respirent dans l’eau grâce à leurs :', choices: ['Branchies', 'Poumons', 'Feuilles', 'Ailes'], answer: 'Branchies', explain: 'Captent l’O₂ dissous dans l’eau.' },
      { type: 'mcq', prompt: 'Les requins possèdent un squelette interne : ce sont des :', choices: ['Vertébrés', 'Insectes', 'Mollusques', 'Végétaux'], answer: 'Vertébrés', explain: 'Squelette cartilagineux.' }
    ],
    svt6_alimentation: [
      { type: 'mcq', prompt: 'Le pain est fabriqué principalement à partir de :', choices: ['Farine (blé — végétal)', 'Lait (animal)', 'Fer (minéral)', 'Plastique'], answer: 'Farine (blé — végétal)', explain: 'Origine végétale.' },
      { type: 'mcq', prompt: 'Se laver les mains avant de manger sert à :', choices: ['Éviter de transmettre des microbes', 'Refroidir l’assiette', 'Changer le goût', 'Rien'], answer: 'Éviter de transmettre des microbes', explain: 'Geste d’hygiène essentiel.' },
      { type: 'mcq', prompt: 'La congélation conserve les aliments à environ :', choices: ['-18 °C', '+4 °C', '+25 °C', '+100 °C'], answer: '-18 °C', explain: 'Stoppe la multiplication microbienne.' },
      { type: 'mcq', prompt: 'Les œufs sont des aliments d’origine :', choices: ['Animale', 'Végétale', 'Minérale', 'Fongique'], answer: 'Animale', explain: 'Produits par la poule.' },
      { type: 'mcq', prompt: 'L’eau est un aliment d’origine :', choices: ['Minérale', 'Végétale', 'Animale', 'Bactérienne'], answer: 'Minérale', explain: 'Indispensable à la vie.' },
      { type: 'mcq', prompt: 'Un fromage moisi (ex. roquefort) utilise des :', choices: ['Champignons microscopiques utiles', 'Insectes', 'Métaux', 'Virus'], answer: 'Champignons microscopiques utiles', explain: 'Penicillium roqueforti.' },
      { type: 'mcq', prompt: 'Pour conserver longtemps une confiture, on utilise beaucoup de :', choices: ['Sucre', 'Eau tiède', 'Lait', 'Farine'], answer: 'Sucre', explain: 'Le sucre limite la croissance microbienne.' },
      { type: 'mcq', prompt: 'Un repas équilibré associe :', choices: ['Légumes, féculents, protéines, eau', 'Uniquement des sodas', 'Uniquement du sucre', 'Uniquement du sel'], answer: 'Légumes, féculents, protéines, eau', explain: 'Couvre tous les besoins du corps.' }
    ]
  });

  // --- HISTOIRE-GÉO 6e ---
  addQuestions('hg', '6e', {
    hg6_neolithique: [
      { type: 'mcq', prompt: 'Au Paléolithique, les outils étaient surtout en :', choices: ['Pierre taillée', 'Plastique', 'Acier inoxydable', 'Aluminium'], answer: 'Pierre taillée', explain: 'Paléolithique = « âge de la pierre ancienne ».' },
      { type: 'mcq', prompt: 'Les peintures de la grotte de Lascaux datent du :', choices: ['Paléolithique', 'Moyen Âge', 'XXe siècle', 'Renaissance'], answer: 'Paléolithique', explain: 'Art pariétal préhistorique.' },
      { type: 'mcq', prompt: 'Quel animal a été l’un des premiers domestiqués ?', choices: ['Le chien (loup) / mouton', 'Le pingouin', 'Le requin', 'La girafe'], answer: 'Le chien (loup) / mouton', explain: 'Début de l’élevage.' },
      { type: 'mcq', prompt: 'La maîtrise du feu a permis aux humains de :', choices: ['Se chauffer, cuire et se protéger', 'Naviguer en avion', 'Écrire des livres', 'Utiliser Internet'], answer: 'Se chauffer, cuire et se protéger', explain: 'Il y a environ 400 000 ans.' },
      { type: 'mcq', prompt: 'Une hache en pierre polie est typique du :', choices: ['Néolithique', 'Paléolithique ancien', 'XXIe siècle', 'Empire romain'], answer: 'Néolithique', explain: 'Néolithique = « nouvelle pierre ».' },
      { type: 'mcq', prompt: 'Les premiers greniers servaient à :', choices: ['Stocker les céréales récoltées', 'Cacher des voitures', 'Faire du sport', 'Imprimer'], answer: 'Stocker les céréales récoltées', explain: 'Conséquence de l’agriculture.' },
      { type: 'mcq', prompt: 'Les dolmens et menhirs sont des :', choices: ['Mégalithes', 'Pyramides romaines', 'Cathédrales', 'Usines'], answer: 'Mégalithes', explain: 'Grands monuments de pierre du Néolithique.' },
      { type: 'mcq', prompt: 'La poterie au Néolithique sert à :', choices: ['Conserver eau et grains', 'Écrire des lettres', 'Chasser le mammouth', 'Mesurer la vitesse'], answer: 'Conserver eau et grains', explain: 'Terre cuite.' }
    ],
    hg6_rome: [
      { type: 'mcq', prompt: 'Quel dieu romain correspond au roi des dieux (équivalent de Zeus) ?', choices: ['Jupiter', 'Mars', 'Neptune', 'Mercure'], answer: 'Jupiter', explain: 'Dieu du ciel et de la foudre.' },
      { type: 'mcq', prompt: 'Quel lieu servait aux combats de gladiateurs à Rome ?', choices: ['Le Colisée (amphithéâtre)', 'Le Parthénon', 'Le Louvre', 'La Bastille'], answer: 'Le Colisée (amphithéâtre)', explain: 'Construit au Ier siècle.' },
      { type: 'mcq', prompt: 'Les aqueducs romains servaient à :', choices: ['Apporter l’eau potable dans les villes', 'Faire passer des trains', 'Stocker le blé', 'Observer les étoiles'], answer: 'Apporter l’eau potable dans les villes', explain: 'Ex : le Pont du Gard.' },
      { type: 'mcq', prompt: 'Qui est le premier empereur romain ?', choices: ['Auguste', 'Vercingétorix', 'Charlemagne', 'Périclès'], answer: 'Auguste', explain: 'En 27 av. J.-C.' },
      { type: 'mcq', prompt: 'Quel chef gaulois s’oppose à Jules César à Alésia ?', choices: ['Vercingétorix', 'Hannibal', 'Alexandre le Grand', 'Clovis'], answer: 'Vercingétorix', explain: 'Bataille d’Alésia (52 av. J.-C.).' },
      { type: 'mcq', prompt: 'Sur quelle colline d’Athènes se trouve le Parthénon ?', choices: ['L’Acropole', 'Le Mont Blanc', 'Le Capitole', 'L’Olympe'], answer: 'L’Acropole', explain: 'Temple dédié à Athéna.' },
      { type: 'mcq', prompt: 'L’épopée grecque racontant la guerre de Troie est :', choices: ['L’Iliade', 'La Marseillaise', 'Les Misérables', 'Le Petit Prince'], answer: 'L’Iliade', explain: 'Attribuée à Homère.' },
      { type: 'mcq', prompt: 'Quel peuple vivait en Gaule avant la conquête romaine ?', choices: ['Les Gaulois (Celtes)', 'Les Vikings', 'Les Aztèques', 'Les Incas'], answer: 'Les Gaulois (Celtes)', explain: 'Culture celte.' }
    ],
    hg6_ville: [
      { type: 'mcq', prompt: 'Un quartier regroupant de hauts immeubles de bureaux est un :', choices: ['Quartier d’affaires (CBD)', 'Pâturage', 'Village agricole', 'Parc marin'], answer: 'Quartier d’affaires (CBD)', explain: 'Ex : La Défense à Paris.' },
      { type: 'mcq', prompt: 'Le développement d’une ville vers sa périphérie s’appelle :', choices: ['L’étalement urbain', 'La désertification', 'La glaciation', 'L’érosion'], answer: 'L’étalement urbain', explain: 'Périurbanisation.' },
      { type: 'mcq', prompt: 'Quelle ville fait partie des plus grandes mégapoles mondiales ?', choices: ['Tokyo', 'Brest', 'Ajaccio', 'Chartres'], answer: 'Tokyo', explain: 'Plus de 35 millions d’habitants dans l’aire urbaine.' },
      { type: 'mcq', prompt: 'La ville durable cherche à développer :', choices: ['Transports en commun et espaces verts', 'Plus de voitures individuelles', 'Moins de parcs', 'Plus de déchets'], answer: 'Transports en commun et espaces verts', explain: 'Réduit pollution et bruit.' },
      { type: 'mcq', prompt: 'Un « écoquartier » vise à :', choices: ['Réduire la consommation d’énergie et favoriser le tri', 'Supprimer l’électricité', 'Construire sans isolation', 'Tout bétonner'], answer: 'Réduire la consommation d’énergie et favoriser le tri', explain: 'Urbanisme durable.' },
      { type: 'mcq', prompt: 'Les habitants d’une ville qui se déplacent en métro, tram ou bus utilisent :', choices: ['Les transports collectifs', 'Le fret maritime', 'L’aviation privée', 'Le tracteur'], answer: 'Les transports collectifs', explain: 'Plus écologiques.' },
      { type: 'mcq', prompt: 'En géographie, la densité de population se mesure en :', choices: ['Habitants / km²', 'Litres / s', 'Degrés Celsius', 'Euros / kg'], answer: 'Habitants / km²', explain: 'Nombre moyen d’habitants sur 1 km².' },
      { type: 'mcq', prompt: 'Quelle métropole est en Europe ?', choices: ['Londres', 'Sydney', 'Lima', 'Le Caire'], answer: 'Londres', explain: 'Capitale du Royaume-Uni.' }
    ],
    hg6_orient: [
      { type: 'mcq', prompt: 'L’écriture a d’abord été inventée pour :', choices: ['Compter les récoltes et les échanges', 'Écrire des romans', 'Envoyer des SMS', 'Peindre des murs'], answer: 'Compter les récoltes et les échanges', explain: 'Comptabilité agricole et commerciale.' },
      { type: 'mcq', prompt: 'Le peuple qui a inventé le premier alphabet simplifié est :', choices: ['Les Phéniciens', 'Les Romains', 'Les Vikings', 'Les Gaulois'], answer: 'Les Phéniciens', explain: 'Vers −1 000 av. J.-C.' },
      { type: 'mcq', prompt: 'Qui déchiffra les hiéroglyphes grâce à la pierre de Rosette ?', choices: ['Champollion', 'Gutenberg', 'Pasteur', 'Napoléon'], answer: 'Champollion', explain: 'En 1822.' },
      { type: 'mcq', prompt: 'Quel support souple les Égyptiens utilisaient-ils pour écrire ?', choices: ['Le papyrus', 'Le papier journal', 'Le verre', 'Le plastique'], answer: 'Le papyrus', explain: 'Fabriqué à partir d’une plante du Nil.' },
      { type: 'mcq', prompt: 'Une région où naissent agriculture et premières villes est appelée :', choices: ['Le Croissant fertile', 'La Banquise', 'Le Sahara', 'La Taïga'], answer: 'Le Croissant fertile', explain: 'Entre Égypte et Mésopotamie.' },
      { type: 'mcq', prompt: 'Le roi babylonien célèbre pour son code de lois écrit est :', choices: ['Hammourabi', 'Jules César', 'Louis XIV', 'Charlemagne'], answer: 'Hammourabi', explain: 'Gravé sur une stèle.' },
      { type: 'mcq', prompt: 'Les scribes de l’Orient ancien étaient :', choices: ['Des spécialistes qui savaient lire et écrire', 'Des soldats', 'Des marins', 'Des gladiateurs'], answer: 'Des spécialistes qui savaient lire et écrire', explain: 'Rôle essentiel dans l’administration.' },
      { type: 'mcq', prompt: 'Les Égyptiens pratiquaient une religion :', choices: ['Polythéiste (plusieurs dieux)', 'Sans aucun dieu', 'Monothéiste unique', 'Scientifique'], answer: 'Polythéiste (plusieurs dieux)', explain: 'Rê, Osiris, Isis, Anubis…' }
    ],
    hg6_littoraux: [
      { type: 'mcq', prompt: 'Un port où l’on charge et décharge des conteneurs est un :', choices: ['Port de commerce', 'Refuge de montagne', 'Observatoire', 'Désert'], answer: 'Port de commerce', explain: 'Relié aux routes maritimes.' },
      { type: 'mcq', prompt: 'La pêche excessive menace les stocks marins : c’est la :', choices: ['Surpêche', 'Irrigation', 'Transhumance', 'Urbanisation'], answer: 'Surpêche', explain: 'D’où les quotas de pêche durable.' },
      { type: 'mcq', prompt: 'Une côte bordée de falaises est sujette à :', choices: ['L’érosion marine', 'La déforestation', 'La neige éternelle', 'La sécheresse'], answer: 'L’érosion marine', explain: 'Les vagues creusent la roche.' },
      { type: 'mcq', prompt: 'La façade maritime la plus importante d’Europe est :', choices: ['La Northern Range (Rotterdam, Anvers…)', 'Les Alpes', 'Le Sahara', 'Le Massif central'], answer: 'La Northern Range (Rotterdam, Anvers…)', explain: 'Mer du Nord et Manche.' },
      { type: 'mcq', prompt: 'Les conflits d’usage sur un littoral opposent souvent :', choices: ['Touristes, pêcheurs, industries et protection nature', 'Uniquement des skieurs', 'Des cosmonautes', 'Personne'], answer: 'Touristes, pêcheurs, industries et protection nature', explain: 'L’espace est très convoité.' },
      { type: 'mcq', prompt: 'Une agriculture respectueuse des sols sans pesticides de synthèse est :', choices: ['L’agriculture biologique', 'L’agriculture hors-sol', 'L’industrie lourde', 'La mine'], answer: 'L’agriculture biologique', explain: 'Préserve biodiversité et eau.' },
      { type: 'mcq', prompt: 'Quel paysage appartient aux espaces de faibles densités ?', choices: ['Un désert ou une haute montagne', 'Le centre de Paris', 'Un port chinois', 'Une métropole'], answer: 'Un désert ou une haute montagne', explain: 'Contraintes naturelles fortes.' },
      { type: 'mcq', prompt: 'Le nomadisme pastoral consiste à :', choices: ['Déplacer des troupeaux selon les saisons', 'Rester dans une tour', 'Naviguer en porte-conteneurs', 'Travailler en usine'], answer: 'Déplacer des troupeaux selon les saisons', explain: 'Adaptation aux milieux arides.' }
    ],
    hg6_emc: [
      { type: 'mcq', prompt: 'Qui est l’hymne national de la France ?', choices: ['La Marseillaise', 'La Joconde', 'L’Iliade', 'La Fontaine'], answer: 'La Marseillaise', explain: 'Composée en 1792.' },
      { type: 'mcq', prompt: 'Le vote à bulletin secret garantit :', choices: ['La liberté de choix', 'Le bruit', 'L’obligation de dire son vote', 'La triche'], answer: 'La liberté de choix', explain: 'Principe démocratique essentiel.' },
      { type: 'mcq', prompt: 'La Convention des droits de l’enfant protège :', choices: ['Tous les mineurs dans le monde', 'Seulement les adultes', 'Seulement les sportifs', 'Seulement les écoles privées'], answer: 'Tous les mineurs dans le monde', explain: 'Adoptée par l’ONU en 1989.' },
      { type: 'mcq', prompt: 'Le cyberharcèlement se produit :', choices: ['Via les écrans, réseaux et messages', 'Uniquement dans un livre', 'Dans une piscine', 'Jamais au collège'], answer: 'Via les écrans, réseaux et messages', explain: 'Puni par la loi comme le harcèlement.' },
      { type: 'mcq', prompt: 'La personne qui gère le collège s’appelle :', choices: ['Le principal (ou la principale)', 'Le maire', 'Le président', 'Le pilote'], answer: 'Le principal (ou la principale)', explain: 'Chef d’établissement.' },
      { type: 'mcq', prompt: 'Être solidaire en classe signifie :', choices: ['S’entraider et inclure chacun', 'Exclure un camarade', 'Se moquer des erreurs', 'Tricher'], answer: 'S’entraider et inclure chacun', explain: 'Valeur de fraternité.' },
      { type: 'mcq', prompt: 'Quel est le rôle d’un éco-délégué ?', choices: ['Agir pour l’environnement au collège', 'Corriger les maths', 'Vendre des tickets', 'Arbitrer le foot'], answer: 'Agir pour l’environnement au collège', explain: 'Tri, énergie, biodiversité.' },
      { type: 'mcq', prompt: 'La laïcité à l’école permet à chaque élève de :', choices: ['Croire ou ne pas croire en liberté', 'Obliger les autres', 'Ne pas respecter les règles', 'Refuser la science'], answer: 'Croire ou ne pas croire en liberté', explain: 'Neutralité et respect.' }
    ]
  });

  // --- ANGLAIS 6e ---
  addQuestions('anglais', '6e', {
    en6_present: [
      { type: 'mcq', prompt: 'Complète : « I … twelve years old. »', choices: ['am', 'is', 'are', 'have'], answer: 'am', explain: 'En anglais, l’âge se dit avec BE : I am 12.' },
      { type: 'mcq', prompt: 'Complète : « My brother … video games. »', choices: ['like', 'likes', 'liking', 'is like'], answer: 'likes', explain: '3e personne du singulier : -s.' },
      { type: 'input', prompt: 'Traduis « maison » en anglais.', answer: 'house', explain: 'A house = une maison.' },
      { type: 'input', prompt: 'Traduis « école » en anglais.', answer: 'school', explain: 'School = école / collège.' },
      { type: 'mcq', prompt: 'Forme interrogative correcte :', choices: ['Do you like music?', 'Are you like music?', 'Like you music?', 'You do like music?'], answer: 'Do you like music?', explain: 'Auxiliaire Do pour les questions au présent simple.' },
      { type: 'mcq', prompt: 'Complète : « We … in France. »', choices: ['lives', 'live', 'living', 'is live'], answer: 'live', explain: 'Pas de -s avec « we ».' },
      { type: 'input', prompt: 'Traduis « ami » en anglais.', answer: 'friend', explain: 'My best friend.' },
      { type: 'mcq', prompt: 'Complète : « … he play tennis? »', choices: ['Do', 'Does', 'Is', 'Are'], answer: 'Does', explain: 'Avec he/she/it : Does.' }
    ],
    en6_havegot: [
      { type: 'input', prompt: 'Traduis « frère » en anglais.', answer: 'brother', explain: 'Brother = frère.' },
      { type: 'input', prompt: 'Traduis « mère » en anglais.', answer: 'mother', explain: 'Mother (ou mum).' },
      { type: 'input', prompt: 'Traduis « père » en anglais.', answer: 'father', explain: 'Father (ou dad).' },
      { type: 'mcq', prompt: 'Complète : « My parents … got a new car. »', choices: ['have', 'has', 'is', 'does'], answer: 'have', explain: 'Pluriel → have got.' },
      { type: 'mcq', prompt: 'Complète : « She … got brown eyes. »', choices: ['have', 'has', 'am', 'are'], answer: 'has', explain: '3e personne du singulier → has got.' },
      { type: 'mcq', prompt: 'Que signifie « grandparents » ?', choices: ['Grands-parents', 'Cousins', 'Amis', 'Voisins'], answer: 'Grands-parents', explain: 'Grandmother + grandfather.' },
      { type: 'input', prompt: 'Traduis « chat » en anglais.', answer: 'cat', explain: 'A cat.' },
      { type: 'mcq', prompt: 'Que signifie « cousin » en anglais ?', choices: ['Cousin(e)', 'Oncle', 'Tante', 'Frère'], answer: 'Cousin(e)', explain: 'Mot identique !' }
    ],
    en6_school: [
      { type: 'input', prompt: 'Traduis « cahier » en anglais.', answer: 'notebook', explain: 'Notebook = cahier.' },
      { type: 'input', prompt: 'Traduis « règle » en anglais.', answer: 'ruler', explain: 'Ruler = règle.' },
      { type: 'mcq', prompt: 'Que signifie « It’s quarter to ten » ?', choices: ['9h45', '10h15', '10h30', '9h15'], answer: '9h45', explain: 'Quarter to = moins le quart.' },
      { type: 'mcq', prompt: 'Que signifie « It’s eight o’clock » ?', choices: ['8h00', '8h30', '8h15', '7h45'], answer: '8h00', explain: 'Heure pile = o’clock.' },
      { type: 'mcq', prompt: 'Quelle matière correspond à « PE » ?', choices: ['EPS (Sport)', 'Maths', 'Anglais', 'Histoire'], answer: 'EPS (Sport)', explain: 'Physical Education.' },
      { type: 'mcq', prompt: 'Que signifie « pencil case » ?', choices: ['Trousse', 'Cartable', 'Cahier', 'Chaise'], answer: 'Trousse', explain: 'Range crayons et stylos.' },
      { type: 'mcq', prompt: 'Que signifie « classroom » ?', choices: ['Salle de classe', 'Cuisine', 'Jardin', 'Bus'], answer: 'Salle de classe', explain: 'Class + room.' },
      { type: 'mcq', prompt: 'Que signifie « teacher » ?', choices: ['Professeur', 'Élève', 'Chauffeur', 'Médecin'], answer: 'Professeur', explain: 'Verbe : to teach.' }
    ],
    en6_thereis: [
      { type: 'mcq', prompt: '« The bag is … the desk. » (sur le bureau)', choices: ['on', 'in', 'under', 'between'], answer: 'on', explain: 'On = sur.' },
      { type: 'mcq', prompt: '« The pen is … the pencil case. » (dans la trousse)', choices: ['in', 'on', 'under', 'behind'], answer: 'in', explain: 'In = dans.' },
      { type: 'mcq', prompt: '« The boy is … the door. » (derrière la porte)', choices: ['behind', 'on', 'in', 'under'], answer: 'behind', explain: 'Behind = derrière.' },
      { type: 'mcq', prompt: '« The ball is … the two boxes. » (entre)', choices: ['between', 'under', 'on', 'behind'], answer: 'between', explain: 'Between = entre.' },
      { type: 'mcq', prompt: '« … a dog in the garden? »', choices: ['Is there', 'Are there', 'Do there', 'Have there'], answer: 'Is there', explain: 'Question au singulier.' },
      { type: 'mcq', prompt: '« … any chairs in the room? »', choices: ['Are there', 'Is there', 'Be there', 'Does there'], answer: 'Are there', explain: 'Question au pluriel.' },
      { type: 'input', prompt: 'Traduis « sous » en anglais.', answer: 'under', explain: 'Under the bed.' },
      { type: 'mcq', prompt: 'Que signifie « in front of » ?', choices: ['Devant', 'Derrière', 'Sous', 'Dans'], answer: 'Devant', explain: 'Contraire de behind.' }
    ],
    en6_can: [
      { type: 'input', prompt: 'Écris la forme en -ing de « swim ».', answer: 'swimming', explain: 'On double le « m » final.' },
      { type: 'input', prompt: 'Écris la forme en -ing de « watch ».', answer: 'watching', explain: 'Watch + ing.' },
      { type: 'mcq', prompt: '« She loves … music. »', choices: ['listen to', 'listening to', 'listens to', 'listened'], answer: 'listening to', explain: 'Love + V-ing.' },
      { type: 'mcq', prompt: '« Can birds fly? — Yes, they … »', choices: ['can', 'do', 'are', 'have'], answer: 'can', explain: 'Reprise de CAN.' },
      { type: 'mcq', prompt: '« I can … the guitar. »', choices: ['play', 'playing', 'plays', 'to play'], answer: 'play', explain: 'CAN + base verbale.' },
      { type: 'mcq', prompt: 'Que signifie « I don’t mind » ?', choices: ['Ça m’est égal', 'Je déteste', 'J’adore', 'Je dors'], answer: 'Ça m’est égal', explain: 'Goût neutre.' },
      { type: 'mcq', prompt: 'Que signifie « ride a bike » ?', choices: ['Faire du vélo', 'Nager', 'Lire', 'Cuisiner'], answer: 'Faire du vélo', explain: 'To ride.' },
      { type: 'mcq', prompt: 'Que signifie « draw » ?', choices: ['Dessiner', 'Chanter', 'Manger', 'Courir'], answer: 'Dessiner', explain: 'I like drawing.' }
    ],
    en6_numbers: [
      { type: 'input', prompt: 'Écris « 20 » en anglais.', answer: 'twenty', explain: '20 = twenty.' },
      { type: 'input', prompt: 'Traduis « bleu » en anglais.', answer: 'blue', explain: 'Blue.' },
      { type: 'input', prompt: 'Traduis « vert » en anglais.', answer: 'green', explain: 'Green.' },
      { type: 'mcq', prompt: 'Que signifie « cloudy » ?', choices: ['Nuageux', 'Neigeux', 'Ensoleillé', 'Sec'], answer: 'Nuageux', explain: 'Cloud → cloudy.' },
      { type: 'mcq', prompt: 'Que signifie « snowy » ?', choices: ['Neigeux', 'Pluvieux', 'Venteux', 'Chaud'], answer: 'Neigeux', explain: 'Snow → snowy.' },
      { type: 'mcq', prompt: 'Quel jour vient après « Friday » ?', choices: ['Saturday', 'Thursday', 'Monday', 'Sunday'], answer: 'Saturday', explain: 'Friday → Saturday → Sunday.' },
      { type: 'mcq', prompt: 'Quel mois correspond à « janvier » ?', choices: ['January', 'June', 'July', 'March'], answer: 'January', explain: 'Majuscule obligatoire.' },
      { type: 'mcq', prompt: 'Que signifie « It’s windy » ?', choices: ['Il y a du vent', 'Il pleut', 'Il gèle', 'Il fait nuit'], answer: 'Il y a du vent', explain: 'Wind → windy.' }
    ]
  });
})();
