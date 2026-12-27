window.Adilou = window.Adilou || {};
window.Adilou.Content = window.Adilou.Content || {};

(function () {
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function makeChoice(key, tag, prompt, answer, distractors, extra = {}) {
    const opts = shuffle([answer, ...distractors]).map(o =>
      typeof o === 'string' ? { label: o, value: o } : o
    );
    const ansVal = typeof answer === 'string' ? answer : answer.value;
    return Object.assign({
      key,
      type: 'choice',
      tag,
      prompt,
      options: opts,
      answer: ansVal,
      cols: opts.length === 4 ? 4 : opts.length === 2 ? 2 : 3,
      hint: extra.hint || 'Prends le temps d’analyser chaque indice.',
      explanation: extra.explanation || `Bravo ! La bonne réponse est : ${ansVal}.`
    }, extra);
  }

  function makeNum(key, tag, prompt, answer, unit = '', hint = 'Pose l’opération dans ta tête ou par étape.') {
    const s = String(answer);
    return {
      key,
      type: 'input_num',
      tag,
      prompt,
      unit,
      answer: s,
      allowComma: s.includes(','),
      hint,
      explanation: `Exact ! La bonne réponse est ${s}${unit ? ' ' + unit : ''}.`
    };
  }

  function makeSeq(key, tag, prompt, sequence, answer, distractors) {
    const opts = shuffle([answer, ...distractors]).map(v => ({ label: v, value: v }));
    return {
      key,
      type: 'sequence',
      tag,
      prompt,
      sequence,
      options: opts,
      answer,
      cols: opts.length === 4 ? 4 : 3,
      hint: 'Repère la règle mathématique entre les nombres.',
      explanation: `Bravo ! C’est bien ${answer}.`
    };
  }

  function makeMem(key, tag, prompt, pairs, cols = 4) {
    return {
      key,
      type: 'memory',
      tag,
      prompt,
      cols,
      pairs,
      hint: 'Mémorise bien la position des cartes !',
      explanation: 'Bravo ! Toutes les paires sont trouvées !'
    };
  }

  // --------------------------------------------------------------------------
  // CM1 — +32 per subject = +128
  // --------------------------------------------------------------------------
  function extraCM1(subject) {
    const out = [];
    if (subject === 'francais') {
      const qs = [
        ['Complète : « ___ crayons sont neufs. »', 'Mes', ['Mais'], 'Homophones'],
        ['Complète : « J’aime le chocolat ___ pas la réglisse. »', 'mais', ['mes'], 'Homophones'],
        ['Complète : « Le livre est posé ___. »', 'là', ['la'], 'Homophones'],
        ['Complète : « Il écoute ___ musique. »', 'la', ['là'], 'Homophones'],
        ['Complète : « ___ vélo est rapide. »', 'Ce', ['Se'], 'Homophones'],
        ['Complète : « Elle ___ promène en forêt. »', 'se', ['ce'], 'Homophones'],
        ['Complète : « ___ images sont magnifiques. »', 'Ces', ['Ses'], 'Homophones'],
        ['Complète : « Il a oublié ___ clés. »', 'ses', ['ces'], 'Homophones'],
        ['Au passé composé : « Hier, nous (finir) ___ le puzzle. »', 'avons fini', ['avions fini', 'finissons'], 'Conjugaison'],
        ['Au passé composé : « Elle (aller) ___ à la piscine. »', 'est allée', ['est allé', 'a allé'], 'Conjugaison'],
        ['Au passé composé : « Ils (prendre) ___ le train. »', 'ont pris', ['ont prendu', 'sont pris'], 'Conjugaison'],
        ['À l’imparfait : « Tu (manger) ___ des crêpes. »', 'mangeais', ['mangais', 'mangeras'], 'Conjugaison'],
        ['À l’imparfait : « Nous (commencer) ___ la partie. »', 'commencions', ['commençions', 'commençons'], 'Conjugaison'],
        ['Au futur : « Elles (pouvoir) ___ venir demain. »', 'pourront', ['pourrons', 'pouvaient'], 'Conjugaison'],
        ['Au futur : « Tu (faire) ___ attention. »', 'feras', ['faisais', 'fairas'], 'Conjugaison'],
        ['Au futur : « Nous (venir) ___ vous voir. »', 'viendrons', ['venons', 'venions'], 'Conjugaison'],
        ['Dans « Il téléphone à son ami », « à son ami » est un…', 'COI', ['COD', 'Sujet'], 'Fonctions'],
        ['Dans « La fillette cueille des marguerites », « des marguerites » est…', 'COD', ['COI', 'CC de lieu'], 'Fonctions'],
        ['Dans « Demain, nous partirons », « Demain » est un…', 'CC de temps', ['CC de lieu', 'COD'], 'Fonctions'],
        ['Dans « Elle dessine sous le parasol », « sous le parasol » est…', 'CC de lieu', ['CC de temps', 'COI'], 'Fonctions'],
        ['Que signifie le préfixe « pré- » dans « préhistoire » ?', 'Avant', ['Après', 'Contraire'], 'Préfixes'],
        ['Que signifie le préfixe « télé- » dans « téléphone » ?', 'Loin / à distance', ['Petit', 'Dedans'], 'Préfixes'],
        ['Que signifie le suffixe « -ier » dans « pommier » ?', 'L’arbre ou le métier', ['Contraire', 'Plus petit'], 'Suffixes'],
        ['Quelle phrase contient un sens figuré ?', 'Il pleut des cordes !', ['Il achète des cordes.', 'Il saute à la corde.'], 'Sens'],
        ['Quel est le synonyme de « minutieux » ?', 'soigneux', ['bâclé', 'bruyant'], 'Vocabulaire'],
        ['Quel est le contraire de « augmenter » ?', 'réduire', ['multiplier', 'élever'], 'Vocabulaire'],
        ['Quel mot est correctement orthographié ?', 'une pharmacie', ['une farmacie', 'une pharmatie'], 'Orthographe'],
        ['Accorde : « Des histoires ___ » (merveilleux)', 'merveilleuses', ['merveilleux', 'merveilleuse'], 'Accords'],
        ['Accorde : « Les feuilles jaunes ___ au vent. »', 'volent', ['vole', 'voles'], 'Accord S-V'],
        ['Quel temps est utilisé dans « Nous chantions joyeusement » ?', 'Imparfait', ['Futur', 'Passé composé'], 'Temps'],
        ['Quel est le pluriel de « un pneu » ?', 'des pneus', ['des pneux', 'des pneu'], 'Pluriel'],
        ['Quel est le pluriel de « un détail » ?', 'des détails', ['des détaux', 'des détailx'], 'Pluriel']
      ];
      qs.forEach(([p, ok, ds, tag], i) => out.push(makeChoice(`xcm1_fr_${i}`, tag, p, ok, ds)));
    } else if (subject === 'maths') {
      const nums = [
        ['Écris 1/2 sous forme décimale (avec virgule).', '0,5'],
        ['Écris 1/4 sous forme décimale (avec virgule).', '0,25'],
        ['Écris 3/4 sous forme décimale (avec virgule).', '0,75'],
        ['Calcule : 2,5 + 1,5 = ?', '4'],
        ['Calcule : 3,4 + 2,2 = ?', '5,6'],
        ['Calcule : 7,8 − 3,3 = ?', '4,5'],
        ['Calcule : 24 × 10 = ?', '240'],
        ['Calcule : 15 × 100 = ?', '1500'],
        ['Calcule : 25 × 4 = ?', '100'],
        ['Calcule : 125 × 4 = ?', '500'],
        ['Calcule : 96 ÷ 8 = ?', '12'],
        ['Calcule : 84 ÷ 7 = ?', '12'],
        ['Un rectangle fait 15 m sur 6 m. Quelle est son aire ?', '90', 'm²'],
        ['Un carré a un côté de 8 cm. Quelle est son aire ?', '64', 'cm²'],
        ['Un rectangle fait 14 cm sur 7 cm. Quel est son périmètre ?', '42', 'cm'],
        ['Une bouteille contient 2 L. Combien de cL ?', '200', 'cL'],
        ['Un film dure 1 h 35 min. Combien de minutes au total ?', '95', 'min'],
        ['Tu achètes 4 livres à 12 € l’un. Combien paies-tu ?', '48', '€'],
        ['Un bus roule à 60 km par heure. En 3 h, quelle distance ?', '180', 'km'],
        ['Partage 135 billes entre 5 enfants. Combien par enfant ?', '27']
      ];
      nums.forEach(([p, ans, u], i) => out.push(makeNum(`xcm1_nm_${i}`, 'Calcul / Problème', p, ans, u || '')));
      const choices = [
        ['Quelle fraction est égale à 1/2 ?', '2/4', ['1/3', '2/5', '3/4'], 'Fractions'],
        ['Quelle fraction est la plus GRANDE ?', '3/4', ['1/4', '2/4', '1/2'], 'Fractions'],
        ['Dans 14,72, quel est le chiffre des dixièmes ?', '7', ['4', '2', '1'], 'Décimaux'],
        ['Dans 8,36, quel est le chiffre des centièmes ?', '6', ['8', '3', '0'], 'Décimaux'],
        ['Comment appelle-t-on un triangle ayant un angle droit ?', 'Triangle rectangle', ['Équilatéral', 'Isocèle'], 'Géométrie'],
        ['Combien d’axes de symétrie possède un carré ?', '4', ['2', '1', '0'], 'Géométrie'],
        ['Un quadrilatère ayant 4 côtés égaux mais pas forcément d’angle droit est un…', 'losange', ['rectangle', 'triangle'], 'Géométrie'],
        ['Combien mesure un angle plat ?', '180°', ['90°', '45°', '360°'], 'Géométrie'],
        ['Quelle fraction représente 50 % ?', '1/2', ['1/4', '3/4', '1/5'], 'Fractions'],
        ['Que vaut 1/4 de 20 ?', '5', ['4', '10', '8'], 'Fractions'],
        ['Que vaut 1/3 de 24 ?', '8', ['6', '9', '12'], 'Fractions'],
        ['Comment s’écrit « un million » en chiffres ?', '1 000 000', ['100 000', '10 000', '10 000 000'], 'Grands nombres']
      ];
      choices.forEach(([p, ok, ds, tag], i) => out.push(makeChoice(`xcm1_ch_${i}`, tag, p, ok, ds)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Quel roi de France a fait construire de superbes châteaux de la Loire (ex : Chambord) ?', 'François Ier', ['Clovis', 'Charlemagne', 'Napoléon'], 'Histoire'],
        ['En quelle année a eu lieu la bataille de Marignan ?', '1515', ['1492', '1789', '800'], 'Histoire'],
        ['Quelle invention de Gutenberg a révolutionné la lecture vers 1450 ?', 'L’imprimerie', ['L’avion', 'La radio', 'Le train'], 'Histoire'],
        ['Qui a peint la célèbre Joconde ?', 'Léonard de Vinci', ['Mozart', 'Pasteur', 'Verne'], 'Histoire'],
        ['Qui a été sacré roi en 496 (baptême à Reims) ?', 'Clovis', ['Louis XIV', 'François Ier'], 'Histoire'],
        ['Quelle période suit le Moyen Âge ?', 'Les Temps modernes (Renaissance)', ['La Préhistoire', 'L’Antiquité'], 'Histoire'],
        ['Quel est le fleuve le plus puissant de France par son débit ?', 'Le Rhône', ['La Seine', 'La Garonne'], 'Géo'],
        ['Dans quelle ville se trouve la célèbre place Bellecour ?', 'Lyon', ['Bordeaux', 'Lille'], 'Géo'],
        ['Dans quelle ville se trouve la célèbre promenade des Anglais ?', 'Nice', ['Nantes', 'Strasbourg'], 'Géo'],
        ['Quelle grande ville est située à l’est près du Rhin ?', 'Strasbourg', ['Toulouse', 'Brest'], 'Géo'],
        ['Quelle île française se trouve en Méditerranée ?', 'La Corse', ['La Martinique', 'La Réunion'], 'Géo'],
        ['Quel massif montagneux sépare la France et la Suisse ?', 'Le Jura', ['Les Pyrénées', 'Les Vosges'], 'Géo'],
        ['Combien de régions compte la France métropolitaine ?', '13', ['5', '25'], 'Géo'],
        ['Quel pays francophone a pour capitale Bruxelles ?', 'La Belgique', ['La Suisse', 'L’Italie'], 'Géo'],
        ['Quel est l’état de la lave qui sort d’un volcan ?', 'Liquide très chaud', ['Solide glacé', 'Gazeux froid'], 'Sciences'],
        ['Quelle énergie utilise une éolienne ?', 'Le vent', ['Le charbon', 'Le pétrole'], 'Sciences'],
        ['Quelle énergie utilise un barrage hydroélectrique ?', 'L’eau en mouvement', ['Le soleil', 'Le gaz'], 'Sciences'],
        ['Lequel est une énergie RENOUVELABLE ?', 'L’énergie solaire', ['Le pétrole', 'Le charbon'], 'Sciences'],
        ['Quel gaz les arbres absorbent-ils le jour pour la photosynthèse ?', 'Le CO₂ (dioxyde de carbone)', ['L’hélium', 'La vapeur'], 'Sciences'],
        ['Quel gaz indispensable respirons-nous ?', 'Le dioxygène (O₂)', ['L’hélium', 'Le néon'], 'Sciences'],
        ['Que se passe-t-il si une ampoule grille dans un circuit en série ?', 'Tout le circuit s’éteint', ['Les autres brillent plus fort', 'Rien ne change'], 'Sciences'],
        ['Quel matériau est conducteur d’électricité ?', 'Le cuivre', ['Le caoutchouc', 'Le verre'], 'Sciences'],
        ['Quel matériau est isolant électrique ?', 'Le plastique', ['L’aluminium', 'Le fer'], 'Sciences'],
        ['Comment s’appelle l’étude des êtres vivants et de leur milieu ?', 'L’écologie', ['L’astronomie', 'La géométrie'], 'Sciences'],
        ['Quelle planète est entre la Terre et Jupiter ?', 'Mars', ['Vénus', 'Mercure'], 'Sciences'],
        ['Combien de dents possède un adulte en tout ?', '32', ['20', '48'], 'Sciences'],
        ['Quel organe filtre les déchets du sang ?', 'Les reins', ['Les poumons', 'Les os'], 'Sciences'],
        ['Dans une république démocratique, qui choisit les représentants ?', 'Les citoyens en votant', ['Un seul roi', 'La météo'], 'EMC'],
        ['À quel âge peut-on voter aux élections en France ?', '18 ans', ['12 ans', '25 ans'], 'EMC'],
        ['Quel est l’hymne national de la France ?', 'La Marseillaise', ['Au clair de la lune', 'Frère Jacques'], 'EMC'],
        ['Où siégeaient les rois pendant la Renaissance ?', 'Dans les châteaux de la Loire', ['Dans des pyramides', 'Dans des igloos'], 'Histoire'],
        ['Qui a dirigé l’expédition qui a fait le premier tour du monde ?', 'Magellan', ['Vercingétorix', 'Charlemagne'], 'Histoire']
      ];
      qs.forEach(([p, ok, ds, tag], i) => out.push(makeChoice(`xcm1_dec_${i}`, tag, p, ok, ds)));
    } else if (subject === 'logique') {
      const seqs = [
        [['2', '6', '18', '?'], '54', ['36', '48', '72']],
        [['1', '3', '7', '15', '?'], '31', ['23', '29', '33']],
        [['100', '92', '84', '76', '?'], '68', ['66', '70', '64']],
        [['1', '4', '9', '16', '25', '?'], '36', ['32', '34', '49']],
        [['2', '3', '5', '8', '12', '?'], '17', ['15', '16', '18']],
        [['1/8', '2/8', '3/8', '?'], '4/8', ['5/8', '3/4', '1/8']],
        [['0,2', '0,4', '0,6', '?'], '0,8', ['0,7', '0,9', '1,0']],
        [['1000', '500', '250', '?'], '125', ['100', '150', '175']],
        [['13', '26', '39', '?'], '52', ['49', '55', '65']],
        [['1', '1', '2', '3', '5', '?'], '8', ['7', '6', '9']]
      ];
      seqs.forEach(([s, ok, ds], i) => out.push(makeSeq(`xcm1_seq_${i}`, 'Suite', 'Quel terme complète la suite ?', s, ok, ds)));
      const rids = [
        ['Un père a 36 ans, son fils 12 ans. Quand le fils aura 20 ans, quel âge aura le père ?', '44 ans', ['48 ans', '40 ans']],
        ['Un escargot grimpe 3 m le jour et glisse 1 m la nuit. Quelle hauteur atteint-il à la fin de la 3e nuit ?', '6 m', ['9 m', '5 m']],
        ['Que vaut 25 % de 80 ?', '20', ['10', '40', '25']],
        ['Que vaut 50 % de 140 ?', '70', ['60', '75', '35']],
        ['Un nombre divisé par 4 donne 15. Quel est ce nombre ?', '60', ['45', '50', '75']],
        ['J’ajoute 12 à un nombre et j’obtiens 50. Quel est ce nombre ?', '38', ['42', '32', '62']],
        ['En anglais, que veut dire « summer holiday » ?', 'Vacances d’été', ['Devoirs d’hiver', 'Pluie d’automne']],
        ['En anglais, que veut dire « butterfly » ?', 'Papillon', ['Abeille', 'Oiseau']],
        ['En anglais, que veut dire « library » ?', 'Bibliothèque', ['Librairie', 'Cuisine']],
        ['Quel proverbe signifie qu’il ne faut pas juger sans savoir ?', 'L’habit ne fait pas le moine', ['Qui dort dîne', 'Petit à petit']],
        ['Trouve l’intrus : 1/2, 2/4, 0,5, 3/4.', '3/4', ['1/2', '0,5']],
        ['Trouve l’intrus : Mercure, Vénus, Lune, Mars.', 'Lune', ['Vénus', 'Mars']],
        ['Si 5 billes pèsent 25 g, combien pèsent 8 billes identiques ?', '40 g', ['35 g', '45 g']],
        ['Un avion décolle à 9h45 et atterrit à 11h15. Durée du vol ?', '1 h 30', ['1 h 15', '2 h']],
        ['Combien de secondes y a-t-il dans 3 minutes ?', '180 s', ['120 s', '240 s']],
        ['Quatre amis se serrent la main une seule fois chacun. Combien de poignées de main ?', '6', ['4', '8', '12']]
      ];
      rids.forEach(([p, ok, ds], i) => out.push(makeChoice(`xcm1_rid_${i}`, 'Logique / Anglais', p, ok, ds)));
      const mems = [
        ['Fractions égales', [[{ text: '1/2' }, { text: '2/4' }], [{ text: '1/4' }, { text: '2/8' }], [{ text: '3/4' }, { text: '6/8' }], [{ text: '1/5' }, { text: '2/10' }]]],
        ['Angles', [[{ text: '90°' }, { text: 'Droit' }], [{ text: '45°' }, { text: 'Aigu' }], [{ text: '120°' }, { text: 'Obtus' }], [{ text: '180°' }, { text: 'Plat' }]]],
        ['Villes & Fleuves', [[{ text: 'Paris' }, { text: 'Seine' }], [{ text: 'Bordeaux' }, { text: 'Garonne' }], [{ text: 'Lyon' }, { text: 'Rhône' }], [{ text: 'Strasbourg' }, { text: 'Rhin' }]]],
        ['Anglais nature', [[{ text: 'Forest' }, { text: 'Forêt' }], [{ text: 'River' }, { text: 'Rivière' }], [{ text: 'Mountain' }, { text: 'Montagne' }], [{ text: 'Island' }, { text: 'Île' }]]],
        ['Préfixes', [[{ text: 're-' }, { text: 'encore' }], [{ text: 'pré-' }, { text: 'avant' }], [{ text: 'in-' }, { text: 'contraire' }], [{ text: 'télé-' }, { text: 'loin' }]]],
        ['Pourcentages', [[{ text: '50 %' }, { text: '1/2' }], [{ text: '25 %' }, { text: '1/4' }], [{ text: '75 %' }, { text: '3/4' }], [{ text: '100 %' }, { text: 'Tout' }]]]
      ];
      mems.forEach(([lbl, prs], i) => out.push(makeMem(`xcm1_mem_${i}`, 'Memory', `Retrouve les paires : ${lbl} !`, prs.map(x => ({ a: x[0], b: x[1] })), 4)));
    }
    return out;
  }

  // --------------------------------------------------------------------------
  // CM2 — +32 per subject = +128
  // --------------------------------------------------------------------------
  function extraCM2(subject) {
    const out = [];
    if (subject === 'francais') {
      const qs = [
        ['Choisis : « Il faut ___ tes leçons. »', 'réviser', ['révisé', 'révisée'], '-é / -er'],
        ['Choisis : « Elle a ___ la victoire ! »', 'fêté', ['fêter', 'fêtés'], '-é / -er'],
        ['Choisis : « Sans ___ , tu ne pourras pas réussir. »', 'essayer', ['essayé', 'essayée'], '-é / -er'],
        ['Choisis : « Les enfants sont ___ tôt. »', 'partis', ['partir', 'parti'], 'Accords'],
        ['Complète : « ___ belle journée ! »', 'Quelle', ['Quel', 'Qu’elle'], 'Homophones'],
        ['Complète : « Je crois ___ viendra. »', 'qu’elle', ['quelle', 'quel'], 'Homophones'],
        ['Complète : « ___ âge as-tu ? »', 'Quel', ['Quelle', 'Qu’elle'], 'Homophones'],
        ['Complète : « ___ les élèves sont présents. »', 'Tous', ['Tout', 'Toute'], 'Homophones'],
        ['Complète : « Ils rangent ___ affaires. »', 'leurs', ['leur', 'leures'], 'Homophones'],
        ['Complète : « Je ___ prête mon livre. »', 'leur', ['leurs', 'leures'], 'Homophones'],
        ['Au passé simple : « Le chevalier (entrer) ___ dans le château. »', 'entra', ['entrait', 'entrera'], 'Passé simple'],
        ['Au passé simple : « Les pirates (trouver) ___ le trésor. »', 'trouvèrent', ['trouvaient', 'trouveront'], 'Passé simple'],
        ['Au passé simple : « Elle (finir) ___ sa course en tête. »', 'finit', ['finira', 'finissait'], 'Passé simple'],
        ['Au passé simple : « Ils (prendre) ___ le large. »', 'prirent', ['prenaient', 'prendront'], 'Passé simple'],
        ['Au passé simple : « Il (être) ___ surpris. »', 'fut', ['était', 'sera'], 'Passé simple'],
        ['Au passé simple : « Elles (avoir) ___ du courage. »', 'eurent', ['avaient', 'auront'], 'Passé simple'],
        ['Au plus-que-parfait : « Il (terminer) ___ avant midi. »', 'avait terminé', ['a terminé', 'terminait'], 'Temps'],
        ['À l’impératif (nous) : « ___ (chanter) ensemble ! »', 'Chantons', ['Nous chantons', 'Chantez'], 'Impératif'],
        ['À l’impératif (tu) : « ___ (manger) ta soupe ! »', 'Mange', ['Manges', 'Manger'], 'Impératif'],
        ['Dans « Ce tableau semble magnifique », « magnifique » est…', 'Attribut du sujet', ['COD', 'COI'], 'Fonctions'],
        ['Dans « Le chapeau de paille », « de paille » est un…', 'Complément du nom', ['COD', 'Sujet'], 'Fonctions'],
        ['Quelle figure de style est « Il court comme le vent » ?', 'Une comparaison', ['Une répétition', 'Un synonyme'], 'Style'],
        ['Quelle figure de style est « Ce garçon est un lion » ?', 'Une métaphore', ['Une comparaison', 'Un adverbe'], 'Style'],
        ['Que signifie la racine grecque « hydro- » (hydraulique, hydrater) ?', 'Eau', ['Feu', 'Air'], 'Étymologie'],
        ['Que signifie la racine grecque « bio- » (biologie, biodiversité) ?', 'Vie', ['Terre', 'Nombre'], 'Étymologie'],
        ['Que signifie la racine grecque « geo- » (géographie, géologie) ?', 'Terre', ['Mer', 'Étoile'], 'Étymologie'],
        ['Que signifie la racine grecque « chrono- » (chronomètre) ?', 'Temps', ['Son', 'Couleur'], 'Étymologie'],
        ['Quel est le synonyme de « persévérant » ?', 'tenace', ['paresseux', 'fragile'], 'Vocabulaire'],
        ['Quel est l’antonyme de « optimiste » ?', 'pessimiste', ['joyeux', 'confiant'], 'Vocabulaire'],
        ['Identifie la phrase à la voix passive.', 'Le gâteau est mangé par Paul.', ['Paul mange le gâteau.', 'Paul a mangé.'], 'Grammaire'],
        ['Combien de syllabes poétiques dans « Bonjour mes amis » (sans élision) ?', '5', ['3', '7'], 'Poésie'],
        ['Quel mot est invariable ?', 'toujours', ['joyeux', 'maison'], 'Classes']
      ];
      qs.forEach(([p, ok, ds, tag], i) => out.push(makeChoice(`xcm2_fr_${i}`, tag, p, ok, ds)));
    } else if (subject === 'maths') {
      const nums = [
        ['Calcule : 4,5 + 3,75 = ?', '8,25'],
        ['Calcule : 12,6 − 4,8 = ?', '7,8'],
        ['Calcule : 2,5 × 4 = ?', '10'],
        ['Calcule : 3,5 × 2 = ?', '7'],
        ['Calcule : 0,5 × 12 = ?', '6'],
        ['Calcule : 7,4 × 10 = ?', '74'],
        ['Calcule : 0,35 × 100 = ?', '35'],
        ['Calcule : 45 ÷ 10 = ?', '4,5'],
        ['Calcule : 10 % de 250 = ?', '25'],
        ['Calcule : 25 % de 120 = ?', '30'],
        ['Calcule : 50 % de 340 = ?', '170'],
        ['Calcule : 75 % de 80 = ?', '60'],
        ['Un article de 40 € est soldé à −25 %. Combien coûte-t-il ?', '30', '€'],
        ['Si 4 kg de pommes coûtent 10 €, combien coûtent 6 kg ?', '15', '€'],
        ['Un terrain rectangulaire mesure 20 m sur 12 m. Quelle est son aire ?', '240', 'm²'],
        ['Un cube a une arête de 3 cm. Quel est son volume ?', '27', 'cm³'],
        ['Un cycliste roule à 20 km/h pendant 2 h 30 min. Distance parcourue ?', '50', 'km'],
        ['Convertis 3,5 km en mètres.', '3500', 'm'],
        ['Convertis 2,4 L en centilitres.', '240', 'cL'],
        ['Quelle est la moyenne de 12, 14 et 16 ?', '14']
      ];
      nums.forEach(([p, ans, u], i) => out.push(makeNum(`xcm2_nm_${i}`, 'Calcul / Problème', p, ans, u || '')));
      const choices = [
        ['Quel est le résultat de 1/2 + 1/4 ?', '3/4', ['2/6', '1/8', '1/2'], 'Fractions'],
        ['Quel est le résultat de 3/4 − 1/4 ?', '1/2', ['1/4', '3/8', '1'], 'Fractions'],
        ['Quel est l’arrondi à l’unité de 6,74 ?', '7', ['6', '6,7', '8'], 'Décimaux'],
        ['Quel nombre est premier ?', '17', ['15', '21', '27'], 'Nombres'],
        ['Quel est le plus grand diviseur commun de 12 et 18 ?', '6', ['3', '9', '12'], 'Divisibilité'],
        ['Un nombre est divisible par 3 si…', 'la somme de ses chiffres est multiple de 3', ['il finit par 3', 'il est pair'], 'Divisibilité'],
        ['La somme des angles d’un triangle vaut toujours…', '180°', ['90°', '360°', '100°'], 'Géométrie'],
        ['Comment s’appelle un angle plus petit que 90° ?', 'Aigu', ['Obtus', 'Droit', 'Plat'], 'Géométrie'],
        ['Quel est le périmètre d’un cercle de diamètre 10 cm (π ≈ 3,14) ?', '31,4 cm', ['15,7 cm', '62,8 cm'], 'Géométrie'],
        ['Quel solide a une base circulaire et un sommet pointu ?', 'Un cône', ['Un cylindre', 'Un cube'], 'Géométrie'],
        ['Sur une carte à l’échelle 1/100 000, 1 cm représente…', '1 km', ['100 m', '10 km'], 'Proportionnalité'],
        ['Quelle égalité correspond à 2³ ?', '2 × 2 × 2 = 8', ['2 × 3 = 6', '3 × 3 = 9'], 'Puissances']
      ];
      choices.forEach(([p, ok, ds, tag], i) => out.push(makeChoice(`xcm2_ch_${i}`, tag, p, ok, ds)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Quel roi de France était surnommé le « Roi-Soleil » ?', 'Louis XIV', ['François Ier', 'Clovis', 'Louis XVI'], 'Histoire'],
        ['Quel immense château Louis XIV a-t-il fait agrandir ?', 'Versailles', ['Chambord', 'Lascaux', 'Carcassonne'], 'Histoire'],
        ['En quelle année la Révolution française a-t-elle commencé ?', '1789', ['1515', '1914', '1492'], 'Histoire'],
        ['Quel monument parisien a été pris le 14 juillet 1789 ?', 'La Bastille', ['Le Louvre', 'La Tour Eiffel'], 'Histoire'],
        ['En quelle année s’est terminée la Première Guerre mondiale (Armistice) ?', '1918', ['1945', '1789', '1815'], 'Histoire'],
        ['En quelle année s’est terminée la Seconde Guerre mondiale ?', '1945', ['1918', '1968', '1939'], 'Histoire'],
        ['Quelle grande scientifique a découvert le radium (2 prix Nobel) ?', 'Marie Curie', ['Jeanne d’Arc', 'Aliénor'], 'Histoire'],
        ['Qui a mis au point le vaccin contre la rage ?', 'Louis Pasteur', ['Galilée', 'Newton'], 'Histoire'],
        ['Combien de pays environ forment l’Union européenne aujourd’hui ?', '27', ['10', '55'], 'EMC / Géo'],
        ['Quelle monnaie est utilisée dans la plupart des pays de la zone euro ?', 'L’euro', ['Le dollar', 'La livre sterling'], 'EMC / Géo'],
        ['Quel est le continent le plus peuplé du monde ?', 'L’Asie', ['L’Europe', 'L’Océanie'], 'Géo'],
        ['Quel est le plus long fleuve d’Afrique ?', 'Le Nil', ['La Seine', 'Le Danube'], 'Géo'],
        ['Quelle chaîne de montagnes comprend le mont Everest ?', 'L’Himalaya', ['Les Alpes', 'Les Andes'], 'Géo'],
        ['Quel détroit sépare l’Espagne du Maroc ?', 'Le détroit de Gibraltar', ['La Manche', 'Le Bosphore'], 'Géo'],
        ['Quelle mer sépare la France du Royaume-Uni ?', 'La Manche', ['La Méditerranée', 'La mer Baltique'], 'Géo'],
        ['Quelle planète est entourée des plus beaux anneaux de glace ?', 'Saturne', ['Mars', 'Mercure'], 'Sciences'],
        ['Combien de temps la lumière du Soleil met-elle pour atteindre la Terre ?', 'Environ 8 minutes', ['1 seconde', '1 jour'], 'Sciences'],
        ['Quel vaisseau du corps humain ramène le sang vers le cœur ?', 'Les veines', ['Les nerfs', 'Les os'], 'Sciences'],
        ['Quel vaisseau envoie le sang du cœur vers les organes ?', 'Les artères', ['Les bronches', 'Les ligaments'], 'Sciences'],
        ['Qu’est-ce que l’effet de serre excessif provoque ?', 'Le réchauffement climatique', ['Plus de glaciers', 'Des hivers plus longs'], 'Sciences'],
        ['Comment appelle-t-on le passage direct d’un liquide à un gaz ?', 'La vaporisation', ['La fusion', 'La condensation'], 'Sciences'],
        ['Comment appelle-t-on le passage d’un gaz à un liquide (buée) ?', 'La liquéfaction / condensation', ['La fusion', 'La solidification'], 'Sciences'],
        ['Qu’est-ce qu’un mélange homogène ?', 'On ne distingue plus ses composants (eau salée)', ['On voit bien les morceaux (eau + sable)'], 'Sciences'],
        ['Qu’est-ce que la biodiversité ?', 'La variété de tous les êtres vivants', ['La taille des villes', 'Le nombre de voitures'], 'Sciences'],
        ['Quel animal est menacé par la fonte de la banquise ?', 'L’ours polaire', ['Le dromadaire', 'Le lion'], 'Sciences'],
        ['Que signifie « République » en français ?', 'Chose publique (gouvernée par les citoyens)', ['Royaume absolu', 'Empire militaire'], 'EMC'],
        ['Quel texte de 1789 affirme les droits fondamentaux des citoyens ?', 'La Déclaration des droits de l’homme et du citoyen', ['Le Petit Prince', 'La Chanson de Roland'], 'EMC'],
        ['En quelle année la Tour Eiffel a-t-elle été inaugurée ?', '1889', ['1789', '1989'], 'Histoire'],
        ['Quel célèbre écrivain français a écrit « Les Misérables » ?', 'Victor Hugo', ['Molière', 'La Fontaine'], 'Culture'],
        ['Qui a écrit « Le Corbeau et le Renard » ?', 'Jean de La Fontaine', ['Jules Verne', 'Alexandre Dumas'], 'Culture'],
        ['Qui a écrit « Vingt mille lieues sous les mers » ?', 'Jules Verne', ['Victor Hugo', 'Molière'], 'Culture'],
        ['Quelle ville héberge le Parlement européen en France ?', 'Strasbourg', ['Marseille', 'Lyon'], 'EMC / Géo']
      ];
      qs.forEach(([p, ok, ds, tag], i) => out.push(makeChoice(`xcm2_dec_${i}`, tag, p, ok, ds)));
    } else if (subject === 'logique') {
      const seqs = [
        [['1', '1', '2', '3', '5', '8', '?'], '13', ['11', '12', '15']],
        [['2', '6', '12', '20', '30', '?'], '42', ['36', '40', '44']],
        [['1', '8', '27', '64', '?'], '125', ['100', '96', '128']],
        [['3', '9', '27', '?'], '81', ['54', '64', '72']],
        [['100', '50', '25', '?'], '12,5', ['10', '15', '12']],
        [['2', '5', '11', '23', '?'], '47', ['45', '35', '49']],
        [['10', '9', '7', '4', '?'], '0', ['1', '2', '3']],
        [['0,25', '0,5', '0,75', '1', '?'], '1,25', ['1,5', '1,1', '1,2']],
        [['5', '10', '8', '16', '14', '?'], '28', ['24', '20', '26']],
        [['144', '121', '100', '81', '?'], '64', ['60', '72', '49']]
      ];
      seqs.forEach(([s, ok, ds], i) => out.push(makeSeq(`xcm2_seq_${i}`, 'Suite', 'Quel terme suit ?', s, ok, ds)));
      const rids = [
        ['Un t-shirt de 20 € augmente de 10 %. Quel est son nouveau prix ?', '22 €', ['21 €', '25 €', '30 €']],
        ['Une pizza est coupée en 8 parts. Tu en manges 3/4. Combien de parts ?', '6', ['4', '5', '7']],
        ['Trois ouvriers peignent un mur en 6 h. Combien d’heures pour 6 ouvriers au même rythme ?', '3 h', ['12 h', '6 h']],
        ['Un escargot parcourt 100 m en 2 h. Quelle est sa vitesse moyenne ?', '50 m/h', ['100 m/h', '25 m/h']],
        ['Si x + 15 = 42, combien vaut x ?', '27', ['29', '57', '32']],
        ['Si 3 × x = 45, combien vaut x ?', '15', ['12', '18', '13']],
        ['En anglais, que signifie « I am looking forward to summer » ?', 'J’ai hâte d’être en été', ['J’oublie l’été', 'Il pleut en été']],
        ['En anglais, quel mot signifie « environnement » ?', 'environment', ['adventure', 'mountain']],
        ['En anglais, quel est le passé de « go » ?', 'went', ['goed', 'gone']],
        ['Un mot se termine par -tion. Il est presque toujours…', 'féminin', ['masculin', 'un verbe']],
        ['Quel nombre est à la fois multiple de 3, de 4 et de 5 ?', '60', ['30', '40', '45']],
        ['Combien y a-t-il de carrés sur une ligne de 5 cases + un grand carré ?', '6', ['5', '4']],
        ['Une mère a 4 fois l’âge de sa fille. Ensemble elles ont 50 ans. Quel âge a la fille ?', '10 ans', ['12 ans', '8 ans']],
        ['Je suis le carré de 11. Qui suis-je ?', '121', ['111', '144', '99']],
        ['Quel est le double du quart de 60 ?', '30', ['15', '20', '40']],
        ['Si un nénuphar double de taille chaque jour et couvre l’étang au jour 10, quel jour couvrait-il la moitié ?', 'Jour 9', ['Jour 5', 'Jour 8']]
      ];
      rids.forEach(([p, ok, ds], i) => out.push(makeChoice(`xcm2_rid_${i}`, 'Logique / Anglais', p, ok, ds)));
      const mems = [
        ['Dates clés', [[{ text: '1515' }, { text: 'Marignan' }], [{ text: '1789' }, { text: 'Révolution' }], [{ text: '1918' }, { text: 'Armistice' }], [{ text: '1945' }, { text: 'Fin 2e Guerre' }]]],
        ['Étymologie', [[{ text: 'hydro-' }, { text: 'Eau' }], [{ text: 'bio-' }, { text: 'Vie' }], [{ text: 'geo-' }, { text: 'Terre' }], [{ text: 'chrono-' }, { text: 'Temps' }]]],
        ['Fractions & %', [[{ text: '10 %' }, { text: '1/10' }], [{ text: '25 %' }, { text: '1/4' }], [{ text: '50 %' }, { text: '1/2' }], [{ text: '75 %' }, { text: '3/4' }]]],
        ['Passé simple', [[{ text: 'il fut' }, { text: 'être' }], [{ text: 'il eut' }, { text: 'avoir' }], [{ text: 'il alla' }, { text: 'aller' }], [{ text: 'il prit' }, { text: 'prendre' }]]],
        ['Anglais CM2', [[{ text: 'Earth' }, { text: 'Terre' }], [{ text: 'Weather' }, { text: 'Météo' }], [{ text: 'Journey' }, { text: 'Voyage' }], [{ text: 'Dream' }, { text: 'Rêve' }]]],
        ['Carrés parfaits', [[{ text: '6²' }, { text: '36' }], [{ text: '7²' }, { text: '49' }], [{ text: '8²' }, { text: '64' }], [{ text: '9²' }, { text: '81' }]]]
      ];
      mems.forEach(([lbl, prs], i) => out.push(makeMem(`xcm2_mem_${i}`, 'Memory', `Retrouve les paires : ${lbl} !`, prs.map(x => ({ a: x[0], b: x[1] })), 4)));
    }
    return out;
  }

  window.Adilou.Content.BankExtraCycle3 = {
    getPool(level, subject) {
      if (level === 'CM1') return extraCM1(subject);
      if (level === 'CM2') return extraCM2(subject);
      return [];
    }
  };
})();
