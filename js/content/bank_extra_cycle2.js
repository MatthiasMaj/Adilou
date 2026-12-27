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
      hint: extra.hint || 'Lis bien la question et réfléchis.',
      explanation: extra.explanation || `Bravo ! La bonne réponse est : ${ansVal}.`
    }, extra);
  }

  function makeNum(key, tag, prompt, answer, unit = '', hint = 'Calcule calmement étape par étape.') {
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
      explanation: `Bravo ! La bonne réponse est ${s}${unit ? ' ' + unit : ''}.`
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
      hint: 'Regarde comment on passe d’un nombre à l’autre.',
      explanation: `Exact ! C’est bien ${answer} qui complète la suite.`
    };
  }

  function makeBuild(key, tag, word, parts, emoji) {
    const fillers = ['TU', 'RI', 'MA', 'LO', 'PO', 'NE', 'SI', 'VE', 'BA', 'DO', 'FI', 'GU'];
    const extra = shuffle(fillers.filter(s => !parts.includes(s))).slice(0, 2);
    return {
      key,
      type: 'build_word',
      tag,
      prompt: 'Assemble les syllabes pour former le mot !',
      visualHtml: `<div class="visual-big-emoji">${emoji}</div>`,
      targetParts: parts,
      tiles: shuffle([...parts, ...extra]),
      answer: word,
      hint: `Ce mot commence par « ${parts[0]} ».`,
      explanation: `Bravo ! C’est bien « ${word} ».`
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
      hint: 'Retourne deux cartes et mémorise leur position !',
      explanation: 'Super mémoire ! Toutes les paires sont trouvées !'
    };
  }

  // --------------------------------------------------------------------------
  // CP — +32 per subject = +128
  // --------------------------------------------------------------------------
  function extraCP(subject) {
    const out = [];
    if (subject === 'francais') {
      // 10 build_word
      const words = [
        ['VELO', ['VE', 'LO'], '🚲'], ['MAMAN', ['MA', 'MAN'], '👩'], ['PAPA', ['PA', 'PA'], '👨'],
        ['POULE', ['POU', 'LE'], '🐔'], ['SOURIS', ['SOU', 'RIS'], '🐭'], ['SALADE', ['SA', 'LADE'], '🥬'],
        ['CERISE', ['CE', 'RISE'], '🍒'], ['MELON', ['ME', 'LON'], '🍈'], ['PIRATE', ['PI', 'RATE'], '🏴‍☠️'],
        ['PARASOL', ['PA', 'RA', 'SOL'], '⛱️']
      ];
      words.forEach(([w, parts, e], i) => out.push(makeBuild(`xcp_bld_${i}`, 'Syllabes', w, parts, e)));
      // 12 genre / nombre / déterminants
      const gram = [
        ['Quel mot est FÉMININ ?', 'la fleur', ['le soleil', 'un ballon']],
        ['Quel mot est MASCULIN ?', 'le cahier', ['la gomme', 'une trousse']],
        ['Quel mot est au PLURIEL ?', 'les pommes', ['la pomme', 'une pomme']],
        ['Quel mot est au SINGULIER ?', 'un chat', ['des chats', 'les chiens']],
        ['Complète : « ___ souris mange du fromage. »', 'Une', ['Un', 'Des']],
        ['Complète : « ___ tigre court vite. »', 'Le', ['La', 'Les']],
        ['Complète : « ___ nuages sont gris. »', 'Les', ['La', 'Le']],
        ['Complète : « ___ fraises sont sucrées. »', 'Des', ['Un', 'Une']],
        ['Complète : « Léa lit ___ livre. »', 'un', ['une', 'des']],
        ['Complète : « Paul mange ___ poire. »', 'une', ['un', 'les']],
        ['Quel mot est un NOM d’animal ?', 'Renard', ['Courir', 'Bleu']],
        ['Quel mot est une ACTION (verbe) ?', 'Sauter', ['Chaise', 'Rouge']]
      ];
      gram.forEach(([p, ok, ds], i) => out.push(makeChoice(`xcp_grm_${i}`, 'Grammaire', p, ok, ds)));
      // 10 lecture courte & compréhension
      const read = [
        ['« Zoé joue avec son chat gris. » Avec qui joue Zoé ?', 'Son chat', ['Son chien', 'Son lapin']],
        ['« Léo mange une tartine de miel. » Que mange Léo ?', 'Une tartine', ['Une pomme', 'Une soupe']],
        ['« La neige tombe sur le toit rouge. » De quelle couleur est le toit ?', 'Rouge', ['Bleu', 'Vert']],
        ['« Tom prend son vélo bleu pour aller au parc. » Où va Tom ?', 'Au parc', ['À la mer', 'À la lune']],
        ['« Mina lit un livre sous le grand arbre. » Que fait Mina ?', 'Elle lit', ['Elle nage', 'Elle dort']],
        ['« Le bus jaune s’arrête devant l’école. » Quel véhicule arrive ?', 'Un bus', ['Un train', 'Un bateau']],
        ['« Sami a trois billes vertes et une rouge. » Combien de billes vertes ?', 'Trois', ['Une', 'Deux']],
        ['« La tortue avance très lentement sur le chemin. » Qui avance ?', 'La tortue', ['Le lièvre', 'Le renard']],
        ['« Papa prépare un gâteau au chocolat. » Quel goût a le gâteau ?', 'Chocolat', ['Citron', 'Fraise']],
        ['« Les oiseaux chantent dans le jardin. » Que font les oiseaux ?', 'Ils chantent', ['Ils nagent', 'Ils lisent']]
      ];
      read.forEach(([p, ok, ds], i) => out.push(makeChoice(`xcp_rd_${i}`, 'Lecture', p, ok, ds, { hint: 'Relis la petite phrase doucement.' })));
    } else if (subject === 'maths') {
      // 12 additions / soustractions ≤ 30
      const ops = [
        ['8 + 6 = ?', 14], ['9 + 7 = ?', 16], ['12 + 5 = ?', 17], ['14 + 6 = ?', 20],
        ['15 + 8 = ?', 23], ['19 + 7 = ?', 26], ['15 − 6 = ?', 9], ['18 − 9 = ?', 9],
        ['20 − 7 = ?', 13], ['24 − 5 = ?', 19], ['17 − 8 = ?', 9], ['28 − 8 = ?', 20]
      ];
      ops.forEach(([p, ans], i) => out.push(makeNum(`xcp_op_${i}`, 'Calcul', p, ans)));
      // 10 dizaines & unités
      const du = [
        ['Combien de dizaines dans 23 ?', '2', ['3', '20', '5']],
        ['Combien d’unités dans 47 ?', '7', ['4', '40', '11']],
        ['3 dizaines et 5 unités, c’est…', '35', ['53', '8', '30']],
        ['2 dizaines et 9 unités, c’est…', '29', ['92', '11', '20']],
        ['4 dizaines et 0 unité, c’est…', '40', ['4', '14', '44']],
        ['Quel est le double de 7 ?', '14', ['12', '13', '15']],
        ['Quel est le double de 8 ?', '16', ['14', '15', '18']],
        ['Quel est le double de 9 ?', '18', ['16', '17', '19']],
        ['Quelle est la moitié de 10 ?', '5', ['4', '6', '2']],
        ['Quelle est la moitié de 12 ?', '6', ['4', '5', '8']]
      ];
      du.forEach(([p, ok, ds], i) => out.push(makeChoice(`xcp_du_${i}`, 'Numération', p, ok, ds)));
      // 10 petits problèmes
      const probs = [
        ['Zoé a 9 billes. Elle en gagne 6. Combien en a-t-elle ?', 15],
        ['Lucas a 16 fraises. Il en mange 7. Combien en reste-t-il ?', 9],
        ['Dans un bus il y a 10 enfants. 8 montent encore. Combien ?', 18],
        ['Emma cueille 5 roses et 8 tulipes. Combien de fleurs ?', 13],
        ['Un panier contient 20 pommes. On en prend 6. Combien reste-t-il ?', 14],
        ['Paul a 7 crayons bleus et 7 rouges. Combien en tout ?', 14],
        ['Sur une branche il y a 13 oiseaux. 4 s’envolent. Combien restent ?', 9],
        ['Inès lit 6 pages le matin et 9 le soir. Combien de pages ?', 15],
        ['Mila a 12 bonbons. Elle en donne 5 à son frère. Combien reste ?', 7],
        ['Un magicien sort 8 lapins puis 9 lapins. Combien de lapins ?', 17]
      ];
      probs.forEach(([p, ans], i) => out.push(makeNum(`xcp_pr_${i}`, 'Problème', p, ans)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Lequel est un être vivant ?', 'Un arbre', ['Un vélo', 'Un caillou']],
        ['Lequel est un objet fabriqué par l’humain ?', 'Un crayon', ['Une fourmi', 'Un nuage']],
        ['Quel animal est un mammifère ?', 'Le dauphin', ['La tortue', 'La poule']],
        ['Quel animal est un oiseau qui ne vole pas ?', 'Le manchot', ['Le merle', 'Le pigeon']],
        ['Quelle heure est-il quand la petite aiguille est sur le 3 et la grande sur le 12 ?', '3 heures', ['12 heures', '6 heures']],
        ['Quelle heure est-il quand la petite aiguille est sur le 8 et la grande sur le 12 ?', '8 heures', ['4 heures', '12 heures']],
        ['Combien y a-t-il de jours dans le mois de février (année normale) ?', '28', ['31', '15']],
        ['Quel mois est le dernier de l’année ?', 'Décembre', ['Janvier', 'Août']],
        ['En quel mois fêtons-nous le début de l’été (21 juin) ?', 'Juin', ['Mars', 'Novembre']],
        ['Quel aliment appartient à la famille des produits laitiers ?', 'Le yaourt', ['La pomme', 'Le riz']],
        ['Que faut-il faire avant de manger ?', 'Se laver les mains', ['Courir très vite', 'Crier']],
        ['Combien de fois par jour est-il conseillé de se brosser les dents ?', '2 fois', ['0 fois', '1 fois par mois']],
        ['Quel paysage a du sable et la mer ?', 'Le littoral / la plage', ['La montagne', 'La ville']],
        ['Quel paysage a de grands immeubles et des rues ?', 'La ville', ['La forêt', 'Le désert']],
        ['Quel paysage a de hauts sommets enneigés ?', 'La montagne', ['La plaine', 'La plage']],
        ['Comment s’appelle la planète où nous vivons ?', 'La Terre', ['Mars', 'Jupiter']],
        ['Quel astre nous éclaire et nous réchauffe le jour ?', 'Le Soleil', ['La Lune', 'Saturne']],
        ['L’eau liquide qui gèle devient…', 'De la glace', ['De la vapeur', 'Du sable']],
        ['Un arbre qui perd ses feuilles en automne est un…', 'Feuillu', ['Sapin', 'Cactus']],
        ['Un animal qui mange de l’herbe est…', 'Herbivore', ['Carnivore', 'Robot']],
        ['Un animal qui mange de la viande est…', 'Carnivore', ['Herbivore', 'Végétal']],
        ['Quel organe permet de penser et de mémoriser ?', 'Le cerveau', ['Le genou', 'Le coude']],
        ['Qu’est-ce qu’un squelette ?', 'Tous nos os', ['Tous nos cheveux', 'Nos vêtements']],
        ['Où jette-t-on une épluchure de pomme ?', 'Au compost / poubelle verte', ['Dans la rivière', 'Par terre']],
        ['Que fait-on pour économiser l’eau ?', 'Fermer le robinet en se brossant les dents', ['Laisser couler', 'Jeter des seaux']],
        ['Qui est le personnage principal des vacances à la plage qui surveille ?', 'Le maître-nageur', ['Le pilote', 'Le bûcheron']],
        ['Sur une boussole, que signifie la lettre N ?', 'Nord', ['Nuage', 'Neige']],
        ['Que signifie la lettre S sur une boussole ?', 'Sud', ['Soleil', 'Sable']],
        ['De quel côté le soleil se lève-t-il ?', 'À l’Est', ['Au Nord', 'À l’Ouest']],
        ['Quel animal hiberne pendant l’hiver ?', 'L’ours / le hérisson', ['Le dauphin', 'La mouche']],
        ['Combien y a-t-il de minutes dans une heure ?', '60', ['30', '100']],
        ['Lequel est une source d’énergie naturelle ?', 'Le vent', ['Le plastique', 'Le carton']]
      ];
      qs.forEach(([p, ok, ds], i) => out.push(makeChoice(`xcp_dec_${i}`, 'Découverte', p, ok, ds)));
    } else if (subject === 'logique') {
      const seqs = [
        [['2', '4', '6', '8', '?'], '10', ['9', '11', '12']],
        [['5', '10', '15', '20', '?'], '25', ['22', '30', '24']],
        [['1', '3', '5', '7', '?'], '9', ['8', '10', '11']],
        [['10', '20', '30', '?'], '40', ['35', '50', '45']],
        [['20', '18', '16', '14', '?'], '12', ['13', '11', '10']],
        [['3', '6', '9', '?'], '12', ['10', '11', '15']],
        [['1', '2', '4', '5', '7', '8', '?'], '10', ['9', '11', '12']],
        [['15', '13', '11', '9', '?'], '7', ['8', '6', '5']],
        [['0', '5', '10', '15', '?'], '20', ['18', '25', '22']],
        [['4', '8', '12', '?'], '16', ['14', '15', '18']]
      ];
      seqs.forEach(([s, ok, ds], i) => out.push(makeSeq(`xcp_seq_${i}`, 'Suite', 'Quel nombre complète la suite ?', s, ok, ds)));
      const rids = [
        ['Léa est plus grande que Tom. Tom est plus grand que Mia. Qui est la plus grande ?', 'Léa', ['Tom', 'Mia']],
        ['J’ai 3 côtés et 3 sommets. Qui suis-je ?', 'Un triangle', ['Un carré', 'Un rond']],
        ['J’ai 4 côtés tous égaux. Qui suis-je ?', 'Un carré', ['Un triangle', 'Un rectangle']],
        ['Je suis le double de 5. Qui suis-je ?', '10', ['8', '12']],
        ['Je suis juste avant 20 et juste après 18. Qui suis-je ?', '19', ['17', '21']],
        ['La voiture est à la route ce que le bateau est à…', 'La mer', ['Le ciel', 'Le sable']],
        ['Le gant est à la main ce que la chaussette est au…', 'Pied', ['Nez', 'Bras']],
        ['Trouve l’intrus : Lundi, Mardi, Pomme, Jeudi.', 'Pomme', ['Lundi', 'Mardi']],
        ['Trouve l’intrus : 2, 4, 6, 9, 10.', '9', ['4', '6']],
        ['Trouve l’intrus : Chien, Chat, Chaise, Lapin.', 'Chaise', ['Chien', 'Lapin']],
        ['Si aujourd’hui est mardi, quel jour serons-nous demain ?', 'Mercredi', ['Lundi', 'Jeudi']],
        ['Si aujourd’hui est vendredi, quel jour étions-nous hier ?', 'Jeudi', ['Samedi', 'Mardi']],
        ['J’ai 4 pattes, je ronronne et j’attrape les souris.', 'Le chat', ['Le chien', 'La vache']],
        ['On me lit page après page et j’ai des histoires.', 'Un livre', ['Une chaise', 'Une fourchette']],
        ['Un dragon a 2 ailes. Combien d’ailes ont 3 dragons ?', '6', ['4', '5']],
        ['Un chat a 4 pattes. Combien de pattes ont 2 chats ?', '8', ['6', '10']]
      ];
      rids.forEach(([p, ok, ds], i) => out.push(makeChoice(`xcp_rid_${i}`, 'Logique', p, ok, ds)));
      const mems = [
        ['Doubles', [[{ text: '2' }, { text: '4' }], [{ text: '3' }, { text: '6' }], [{ text: '4' }, { text: '8' }], [{ text: '5' }, { text: '10' }]]],
        ['Mois & Saisons', [[{ text: 'Janvier' }, { text: 'Hiver' }], [{ text: 'Avril' }, { text: 'Printemps' }], [{ text: 'Juillet' }, { text: 'Été' }], [{ text: 'Octobre' }, { text: 'Automne' }]]],
        ['Anglais CP', [[{ text: 'Cat' }, { text: 'Chat' }], [{ text: 'Dog' }, { text: 'Chien' }], [{ text: 'Sun' }, { text: 'Soleil' }], [{ text: 'Red' }, { text: 'Rouge' }]]],
        ['Sons', [[{ text: '[ou]' }, { text: 'Poule' }], [{ text: '[oi]' }, { text: 'Poire' }], [{ text: '[on]' }, { text: 'Bonbon' }], [{ text: '[ch]' }, { text: 'Chat' }]]],
        ['Contraires', [[{ text: 'Vrai' }, { text: 'Faux' }], [{ text: 'Ouvert' }, { text: 'Fermé' }], [{ text: 'Lourd' }, { text: 'Léger' }], [{ text: 'Loin' }, { text: 'Près' }]]],
        ['Dizaines', [[{ text: '10' }, { text: 'dix' }], [{ text: '20' }, { text: 'vingt' }], [{ text: '30' }, { text: 'trente' }], [{ text: '40' }, { text: 'quarante' }]]]
      ];
      mems.forEach(([lbl, prs], i) => out.push(makeMem(`xcp_mem_${i}`, 'Memory', `Retrouve les paires : ${lbl} !`, prs.map(x => ({ a: x[0], b: x[1] })), 4)));
    }
    return out;
  }

  // --------------------------------------------------------------------------
  // CE1 — +32 per subject = +128
  // --------------------------------------------------------------------------
  function extraCE1(subject) {
    const out = [];
    if (subject === 'francais') {
      const qs = [
        ['Devant m, b, p, le « n » devient… (ex : un ti_bre)', 'm', ['n', 'r'], 'Orthographe'],
        ['Comment écrit-on correctement ce mot ?', 'un champignon', ['un chanpignon', 'un chanpignont'], 'Orthographe'],
        ['Comment écrit-on correctement ?', 'une ampoule', ['une anpoule', 'une ampoulle'], 'Orthographe'],
        ['Comment écrit-on correctement ?', 'un pompier', ['un ponpier', 'un pompié'], 'Orthographe'],
        ['Comment écrit-on le son [s] dans « un gar_on » ?', 'ç', ['c', 'k'], 'Orthographe'],
        ['Comment écrit-on le son [g] devant « e » dans « une _irafe / ba_ue » → « une ba_ue » ?', 'gu', ['g', 'j'], 'Orthographe'],
        ['Dans « Le petit chat dort », quel est le NOM ?', 'chat', ['petit', 'dort'], 'Classes'],
        ['Dans « Le petit chat dort », quel est l’ADJECTIF ?', 'petit', ['chat', 'dort'], 'Classes'],
        ['Dans « Le petit chat dort », quel est le VERBE ?', 'dort', ['chat', 'petit'], 'Classes'],
        ['Dans « Les élèves lisent », quel est le SUJET ?', 'Les élèves', ['lisent', 'Les'], 'Grammaire'],
        ['Conjugue au présent : « Tu (chanter) ___ bien. »', 'chantes', ['chante', 'chantent'], 'Conjugaison'],
        ['Conjugue au présent : « Nous (jouer) ___ dehors. »', 'jouons', ['jouez', 'jouent'], 'Conjugaison'],
        ['Conjugue au présent : « Ils (manger) ___ des fruits. »', 'mangent', ['manges', 'mangeons'], 'Conjugaison'],
        ['Conjugue au présent : « Vous (parler) ___ français. »', 'parlez', ['parlons', 'parlent'], 'Conjugaison'],
        ['Conjugue au présent : « Je (être) ___ content. »', 'suis', ['es', 'est'], 'Conjugaison'],
        ['Conjugue au présent : « Ils (avoir) ___ un vélo. »', 'ont', ['as', 'avez'], 'Conjugaison'],
        ['Conjugue au présent : « Elle (aller) ___ à la plage. »', 'va', ['vais', 'vas'], 'Conjugaison'],
        ['Conjugue au présent : « Nous (être) ___ prêts. »', 'sommes', ['êtes', 'sont'], 'Conjugaison'],
        ['Quel est le contraire de « rapide » ?', 'lent', ['fort', 'grand'], 'Vocabulaire'],
        ['Quel est le contraire de « gentil » ?', 'méchant', ['joyeux', 'poli'], 'Vocabulaire'],
        ['Quel est le synonyme de « content » ?', 'joyeux', ['triste', 'fatigué'], 'Vocabulaire'],
        ['Quel est le synonyme de « énorme » ?', 'géant', ['minuscule', 'court'], 'Vocabulaire'],
        ['Quel mot est de la famille de « dent » ?', 'dentiste', ['danser', 'dehors'], 'Familles'],
        ['Quel mot est de la famille de « terre » ?', 'terrasse', ['tonnerre', 'téléphone'], 'Familles'],
        ['Quel mot est de la famille de « lait » ?', 'laitier', ['lancer', 'lapin'], 'Familles'],
        ['Quel est le pluriel de « un oiseau » ?', 'des oiseaux', ['des oiseaus', 'des oiseau'], 'Pluriel'],
        ['Quel est le pluriel de « un château » ?', 'des châteaux', ['des châteaus', 'des châteauxs'], 'Pluriel'],
        ['Quel est le féminin de « un boulanger » ?', 'une boulangère', ['une boulanger', 'une boulangères'], 'Féminin'],
        ['Quel est le féminin de « un lion » ?', 'une lionne', ['une lione', 'une lion'], 'Féminin'],
        ['Dans l’ordre alphabétique, quel mot vient EN PREMIER ?', 'abricot', ['banane', 'cerise'], 'Alphabet'],
        ['Dans l’ordre alphabétique, quel mot vient EN DERNIER ?', 'zèbre', ['tigre', 'lion'], 'Alphabet'],
        ['Quelle phrase est une QUESTION ?', 'Où vas-tu ?', ['Je vais au parc.', 'Quelle belle journée !'], 'Phrases']
      ];
      qs.forEach(([p, ok, ds, tag], i) => out.push(makeChoice(`xce1_fr_${i}`, tag, p, ok, ds)));
    } else if (subject === 'maths') {
      const ops = [
        ['3 × 4 = ?', 12], ['3 × 7 = ?', 21], ['3 × 9 = ?', 27], ['4 × 5 = ?', 20],
        ['4 × 6 = ?', 24], ['4 × 8 = ?', 32], ['5 × 7 = ?', 35], ['5 × 9 = ?', 45],
        ['2 × 9 = ?', 18], ['4 × 9 = ?', 36], ['46 + 23 = ?', 69], ['58 + 19 = ?', 77],
        ['74 + 26 = ?', 100], ['120 + 45 = ?', 165], ['85 − 32 = ?', 53], ['90 − 25 = ?', 65],
        ['100 − 37 = ?', 63], ['140 − 50 = ?', 90]
      ];
      ops.forEach(([p, ans], i) => out.push(makeNum(`xce1_op_${i}`, 'Calcul', p, ans)));
      const probs = [
        ['Un paquet contient 5 biscuits. Combien dans 6 paquets ?', 30, ''],
        ['Léa achète 3 cahiers à 4 € l’un. Combien paie-t-elle ?', 12, '€'],
        ['Tu paies un jeu de 13 € avec un billet de 20 €. Combien te rend-on ?', 7, '€'],
        ['Un mètre mesure 100 cm. Combien mesurent 2 mètres ?', 200, 'cm'],
        ['Tom a 65 billes. Il en perd 15. Combien lui en reste-t-il ?', 50, ''],
        ['Une semaine compte 7 jours. Combien de jours dans 3 semaines ?', 21, 'jours'],
        ['Dans une boîte il y a 4 rangées de 7 œufs. Combien d’œufs ?', 28, ''],
        ['Emma économise 12 € puis 18 €. Combien a-t-elle ?', 30, '€']
      ];
      probs.forEach(([p, ans, u], i) => out.push(makeNum(`xce1_pr_${i}`, 'Problème', p, ans, u)));
      const num = [
        ['Quel est le chiffre des centaines dans 348 ?', '3', ['4', '8', '30']],
        ['Quel nombre vaut 1 centaine + 4 dizaines + 7 unités ?', '147', ['174', '417', '741']],
        ['Quel est le nombre juste avant 200 ?', '199', ['190', '201', '189']],
        ['Quel nombre est PAIR ?', '48', ['35', '27', '61']],
        ['Quel nombre est IMPAIR ?', '73', ['42', '80', '56']],
        ['Quel instrument sert à tracer un angle droit ?', 'L’équerre', ['Le compas', 'La balance']]
      ];
      num.forEach(([p, ok, ds], i) => out.push(makeChoice(`xce1_nm_${i}`, 'Numération', p, ok, ds)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Sous quelle forme est l’eau d’un glaçon ?', 'Solide', ['Liquide', 'Gazeuse']],
        ['Sous quelle forme est l’eau qui coule du robinet ?', 'Liquide', ['Solide', 'Gazeuse']],
        ['À quelle température l’eau liquide gèle-t-elle ?', '0 °C', ['100 °C', '25 °C']],
        ['À quelle température l’eau bout-elle ?', '100 °C', ['0 °C', '20 °C']],
        ['Un animal qui mange des plantes ET de la viande est…', 'Omnivore', ['Herbivore', 'Carnivore']],
        ['Le lion est un animal…', 'Carnivore', ['Herbivore', 'Omnivore']],
        ['La vache est un animal…', 'Herbivore', ['Carnivore', 'Omnivore']],
        ['L’ours brun et l’être humain sont…', 'Omnivores', ['Herbivores uniquement', 'Carnivores uniquement']],
        ['Combien de pattes ont tous les insectes ?', '6', ['4', '8']],
        ['L’araignée est-elle un insecte ?', 'Non, elle a 8 pattes', ['Oui, elle a 6 pattes', 'Oui, elle a des plumes']],
        ['Combien de jours dans une année normale ?', '365', ['300', '400']],
        ['Combien d’heures dans une journée complète ?', '24', ['12', '48']],
        ['Quel est le pays où nous parlons français avec la Tour Eiffel ?', 'La France', ['Le Japon', 'Le Brésil']],
        ['Quelle est la capitale de la France ?', 'Paris', ['Lyon', 'Marseille']],
        ['Quel océan borde la côte Ouest de la France ?', 'L’océan Atlantique', ['L’océan Indien', 'L’océan Arctique']],
        ['Quelle mer borde le Sud de la France ?', 'La mer Méditerranée', ['La mer Rouge', 'La mer Noire']],
        ['Qui vivait dans des grottes il y a très longtemps (Préhistoire) ?', 'Les hommes préhistoriques', ['Les astronautes', 'Les robots']],
        ['Qui construisait des châteaux forts et des chevaliers ?', 'Les gens du Moyen Âge', ['Les dinosaures', 'Les Grecs']],
        ['Quel objet électrique permet de voir dans le noir ?', 'Une lampe', ['Une gomme', 'Une cuillère']],
        ['Que faut-il pour qu’une ampoule s’allume dans un circuit ?', 'Un circuit fermé avec pile', ['Un circuit ouvert', 'Du papier']],
        ['Quel métal est attiré par un aimant ?', 'Le fer', ['Le plastique', 'Le bois']],
        ['Dans quelle partie de la plante se trouvent les racines ?', 'Sous la terre', ['En haut de la tige', 'Dans les fleurs']],
        ['Comment appelle-t-on le petit de la vache ?', 'Le veau', ['L’agneau', 'Le poulain']],
        ['Comment appelle-t-on le petit du cheval ?', 'Le poulain', ['Le chiot', 'Le veau']],
        ['Quel astre tourne autour de la Terre ?', 'La Lune', ['Le Soleil', 'Mars']],
        ['Combien de planètes principales tournent autour du Soleil ?', '8', ['3', '20']],
        ['Quel sens utilise-t-on pour vérifier si une soupe est salée ?', 'Le goût', ['L’ouïe', 'La vue']],
        ['Combien de dents de lait un enfant a-t-il environ ?', '20', ['5', '60']],
        ['Pourquoi faut-il manger des fruits et légumes chaque jour ?', 'Pour les vitamines et l’énergie', ['Pour dormir moins', 'Pour ne plus boire']],
        ['Que signifie le panneau routier rouge en forme de cercle barré ?', 'Interdiction', ['Bienvenue', 'Jeu gratuit']],
        ['Quelle couleur du feu piéton autorise à traverser ?', 'Vert', ['Rouge', 'Violet']],
        ['Quel est le continent de la France ?', 'L’Europe', ['L’Asie', 'L’Afrique']]
      ];
      qs.forEach(([p, ok, ds], i) => out.push(makeChoice(`xce1_dec_${i}`, 'Découverte', p, ok, ds)));
    } else if (subject === 'logique') {
      const seqs = [
        [['5', '10', '15', '20', '?'], '25', ['24', '30', '22']],
        [['3', '6', '9', '12', '?'], '15', ['14', '16', '18']],
        [['100', '90', '80', '70', '?'], '60', ['65', '50', '55']],
        [['2', '4', '8', '?'], '16', ['10', '12', '14']],
        [['11', '22', '33', '44', '?'], '55', ['50', '66', '45']],
        [['4', '8', '12', '16', '?'], '20', ['18', '22', '24']],
        [['50', '45', '40', '35', '?'], '30', ['25', '32', '28']],
        [['1', '4', '7', '10', '?'], '13', ['12', '14', '15']],
        [['2', '5', '8', '11', '?'], '14', ['13', '15', '16']],
        [['12', '24', '36', '?'], '48', ['42', '44', '50']]
      ];
      seqs.forEach(([s, ok, ds], i) => out.push(makeSeq(`xce1_seq_${i}`, 'Suite', 'Trouve le nombre suivant !', s, ok, ds)));
      const rids = [
        ['Paul a 10 ans. Sa sœur a 3 ans de moins. Quel âge a-t-elle ?', '7 ans', ['13 ans', '6 ans']],
        ['Un triangle a 3 côtés. Combien de côtés ont 4 triangles ?', '12', ['7', '10']],
        ['Combien y a-t-il de minutes dans une demi-heure ?', '30', ['15', '60']],
        ['Un cube a combien de faces ?', '6', ['4', '8']],
        ['Le jour est au soleil ce que la nuit est à…', 'La lune', ['La pluie', 'L’arbre']],
        ['Le poisson nage comme l’oiseau…', 'Vole', ['Roule', 'Rampe']],
        ['Trouve l’intrus : 10, 20, 35, 40, 50.', '35', ['20', '40']],
        ['Trouve l’intrus : Lion, Tigre, Panthère, Tulipe.', 'Tulipe', ['Lion', 'Tigre']],
        ['Trouve l’intrus : Carré, Rectangle, Triangle, Pomme.', 'Pomme', ['Carré', 'Triangle']],
        ['Maya court plus vite que Léa. Nina court plus vite que Maya. Qui gagne la course ?', 'Nina', ['Maya', 'Léa']],
        ['Je suis un nombre entre 40 et 50. Mon chiffre des unités est 5.', '45', ['35', '54']],
        ['J’ai 2 billets de 10 € et 1 pièce de 5 €. Combien d’euros ?', '25 €', ['20 €', '30 €']],
        ['Un escargot grimpe 2 m le jour. En 4 jours, combien de mètres ?', '8 m', ['6 m', '10 m']],
        ['Quel mot peut être lu à l’envers comme à l’endroit ?', 'kayak', ['bateau', 'avion']],
        ['Combien de pattes ont 3 araignées (8 pattes chacune) ?', '24', ['16', '18']],
        ['Combien d’heures y a-t-il dans 2 jours ?', '48 h', ['24 h', '36 h']]
      ];
      rids.forEach(([p, ok, ds], i) => out.push(makeChoice(`xce1_rid_${i}`, 'Déduction', p, ok, ds)));
      const mems = [
        ['Tables ×3', [[{ text: '3×2' }, { text: '6' }], [{ text: '3×4' }, { text: '12' }], [{ text: '3×5' }, { text: '15' }], [{ text: '3×7' }, { text: '21' }]]],
        ['Tables ×4', [[{ text: '4×2' }, { text: '8' }], [{ text: '4×3' }, { text: '12' }], [{ text: '4×5' }, { text: '20' }], [{ text: '4×6' }, { text: '24' }]]],
        ['Anglais CE1', [[{ text: 'House' }, { text: 'Maison' }], [{ text: 'Tree' }, { text: 'Arbre' }], [{ text: 'Water' }, { text: 'Eau' }], [{ text: 'Book' }, { text: 'Livre' }]]],
        ['Synonymes', [[{ text: 'Content' }, { text: 'Joyeux' }], [{ text: 'Énorme' }, { text: 'Géant' }], [{ text: 'Rapide' }, { text: 'Vite' }], [{ text: 'Joli' }, { text: 'Beau' }]]],
        ['Contraires', [[{ text: 'Début' }, { text: 'Fin' }], [{ text: 'Propre' }, { text: 'Sale' }], [{ text: 'Calme' }, { text: 'Bruyant' }], [{ text: 'Facile' }, { text: 'Difficile' }]]],
        ['Monnaie', [[{ text: '1 €' }, { text: '100 c' }], [{ text: '2×5 €' }, { text: '10 €' }], [{ text: '2×10 €' }, { text: '20 €' }], [{ text: '5×10 €' }, { text: '50 €' }]]]
      ];
      mems.forEach(([lbl, prs], i) => out.push(makeMem(`xce1_mem_${i}`, 'Memory', `Retrouve les paires : ${lbl} !`, prs.map(x => ({ a: x[0], b: x[1] })), 4)));
    }
    return out;
  }

  // --------------------------------------------------------------------------
  // CE2 — +32 per subject = +128
  // --------------------------------------------------------------------------
  function extraCE2(subject) {
    const out = [];
    if (subject === 'francais') {
      const qs = [
        ['Complète : « Il ___ un joli vélo. »', 'a', ['à'], 'Homophones'],
        ['Complète : « Elle va ___ l’école. »', 'à', ['a'], 'Homophones'],
        ['Complète : « Le chat ___ le chien jouent. »', 'et', ['est'], 'Homophones'],
        ['Complète : « L’eau ___ fraîche. »', 'est', ['et'], 'Homophones'],
        ['Complète : « Paul range ___ cartable. »', 'son', ['sont'], 'Homophones'],
        ['Complète : « Les fleurs ___ arrosées. »', 'sont', ['son'], 'Homophones'],
        ['Complète : « ___ part à la mer ! »', 'On', ['Ont'], 'Homophones'],
        ['Complète : « Elles ___ réussi l’exercice. »', 'ont', ['on'], 'Homophones'],
        ['Conjugue au futur : « Demain, je (chanter) ___ fort. »', 'chanterai', ['chantais', 'chante'], 'Futur'],
        ['Conjugue au futur : « Nous (être) ___ en vacances. »', 'serons', ['sommes', 'étions'], 'Futur'],
        ['Conjugue au futur : « Ils (avoir) ___ un chien. »', 'auront', ['ont', 'avaient'], 'Futur'],
        ['Conjugue au futur : « Tu (aller) ___ au cinéma. »', 'iras', ['vas', 'allais'], 'Futur'],
        ['Conjugue à l’imparfait : « Autrefois, je (jouer) ___ ici. »', 'jouais', ['jouai', 'jouerai'], 'Imparfait'],
        ['Conjugue à l’imparfait : « Il (être) ___ très calme. »', 'était', ['est', 'sera'], 'Imparfait'],
        ['Conjugue à l’imparfait : « Nous (avoir) ___ un chat. »', 'avions', ['avons', 'aurons'], 'Imparfait'],
        ['Conjugue à l’imparfait : « Elles (finir) ___ leurs devoirs. »', 'finissaient', ['finissent', 'finiront'], 'Imparfait'],
        ['Quel est le pluriel de « un cheval » ?', 'des chevaux', ['des chevals', 'des chevalx'], 'Pluriel'],
        ['Quel est le pluriel de « un journal » ?', 'des journaux', ['des journals', 'des journalx'], 'Pluriel'],
        ['Quel est le pluriel de « un genou » ?', 'des genoux', ['des genous', 'des genoix'], 'Pluriel'],
        ['Quel est le pluriel de « un bateau » ?', 'des bateaux', ['des bateaus', 'des bateau'], 'Pluriel'],
        ['Quel est le pluriel de « un bijou » ?', 'des bijoux', ['des bijous', 'des bijoix'], 'Pluriel'],
        ['Quel mot est un ADVERBE ?', 'lentement', ['voiture', 'joli'], 'Classes'],
        ['Quel mot est un PRONOM personnel ?', 'nous', ['maison', 'manger'], 'Classes'],
        ['Dans « Les petits oiseaux chantent », quel est le noyau du sujet ?', 'oiseaux', ['petits', 'chantent'], 'Grammaire'],
        ['Quelle phrase est EXCLAMATIVE ?', 'Comme il fait beau !', ['Il fait beau.', 'Fait-il beau ?'], 'Phrases'],
        ['Quelle phrase est à la forme NÉGATIVE ?', 'Il ne pleut pas.', ['Il pleut fort.', 'Pleut-il ?'], 'Phrases'],
        ['Quel est le préfixe dans « relire » ?', 're-', ['-lire', '-e'], 'Vocabulaire'],
        ['Que signifie « refaire » ?', 'Faire de nouveau', ['Ne pas faire', 'Faire mal'], 'Vocabulaire'],
        ['Quel mot est de la famille de « fleur » ?', 'fleuriste', ['flèche', 'fleuve'], 'Familles'],
        ['Quel est le synonyme de « courageux » ?', 'brave', ['peureux', 'lent'], 'Vocabulaire'],
        ['Quel est le contraire de « augmenter » ?', 'diminuer', ['grandir', 'ajouter'], 'Vocabulaire'],
        ['Accorde : « Une robe ___ » (bleu)', 'bleue', ['bleu', 'bleus'], 'Accords']
      ];
      qs.forEach(([p, ok, ds, tag], i) => out.push(makeChoice(`xce2_fr_${i}`, tag, p, ok, ds)));
    } else if (subject === 'maths') {
      const ops = [
        ['6 × 7 = ?', 42], ['7 × 8 = ?', 56], ['8 × 9 = ?', 72], ['6 × 9 = ?', 54],
        ['9 × 9 = ?', 81], ['48 ÷ 6 = ?', 8], ['56 ÷ 7 = ?', 8], ['63 ÷ 9 = ?', 7],
        ['345 + 255 = ?', 600], ['1 200 + 350 = ?', 1550], ['500 − 175 = ?', 325], ['1 000 − 250 = ?', 750]
      ];
      ops.forEach(([p, ans], i) => out.push(makeNum(`xce2_op_${i}`, 'Calcul', p, ans)));
      const conv = [
        ['Combien de centimètres dans 3 mètres ?', 300, 'cm'],
        ['Combien de mètres dans 2 kilomètres ?', 2000, 'm'],
        ['Combien de grammes dans 1 kg et demi (1,5 kg) ?', 1500, 'g'],
        ['Combien de minutes dans 2 heures ?', 120, 'min'],
        ['Un carré a un côté de 7 cm. Quel est son périmètre ?', 28, 'cm'],
        ['Un rectangle mesure 9 cm sur 4 cm. Quel est son périmètre ?', 26, 'cm'],
        ['Un paquet contient 12 feutres. Combien dans 4 paquets ?', 48, ''],
        ['36 bonbons sont partagés équitablement entre 4 enfants. Combien chacun ?', 9, '']
      ];
      conv.forEach(([p, ans, u], i) => out.push(makeNum(`xce2_cv_${i}`, 'Mesures / Problème', p, ans, u)));
      const geo = [
        ['Combien d’angles droits a un rectangle ?', '4', ['2', '3', '1']],
        ['Un polygone à 5 côtés s’appelle un…', 'pentagone', ['hexagone', 'carré', 'triangle']],
        ['Un polygone à 6 côtés s’appelle un…', 'hexagone', ['pentagone', 'losange', 'cube']],
        ['Quel solide a 6 faces carrées identiques ?', 'Le cube', ['Le cylindre', 'La sphère']],
        ['Quel solide ressemble à un ballon ?', 'La sphère', ['Le cube', 'Le pavé droit']],
        ['Deux droites qui se coupent en formant un angle droit sont…', 'perpendiculaires', ['parallèles', 'courbes']],
        ['Deux droites qui ne se coupent jamais sont…', 'parallèles', ['perpendiculaires', 'pointues']],
        ['Quel est le chiffre des milliers dans 7 428 ?', '7', ['4', '2', '8']],
        ['Comment s’écrit « trois mille cinquante » en chiffres ?', '3 050', ['3 500', '305', '3 005']],
        ['Quel est le triple de 9 ?', '27', ['18', '24', '36']],
        ['Quel est le quart de 20 ?', '5', ['4', '10', '8']],
        ['Quel est le double de 45 ?', '90', ['80', '85', '100']]
      ];
      geo.forEach(([p, ok, ds], i) => out.push(makeChoice(`xce2_geo_${i}`, 'Géométrie / Nombres', p, ok, ds)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Quelle est la planète la plus proche du Soleil ?', 'Mercure', ['Mars', 'Vénus', 'Jupiter']],
        ['Quelle est la plus grande planète du système solaire ?', 'Jupiter', ['La Terre', 'Mercure', 'Mars']],
        ['Quelle planète est surnommée la « planète rouge » ?', 'Mars', ['Saturne', 'Vénus', 'Uranus']],
        ['Quelle planète est célèbre pour ses grands anneaux ?', 'Saturne', ['Mercure', 'La Terre', 'Mars']],
        ['Quel organe pompe le sang dans tout le corps ?', 'Le cœur', ['Le cerveau', 'L’estomac', 'Le foie']],
        ['Où la digestion des aliments commence-t-elle ?', 'Dans la bouche', ['Dans le genou', 'Dans les poumons']],
        ['Combien d’os environ possède un squelette humain adulte ?', '206', ['50', '1 000']],
        ['Comment appelle-t-on le passage de l’eau liquide à la vapeur ?', 'L’évaporation', ['La fusion', 'La solidification']],
        ['Qu’est-ce qui rend un objet lumineux visible ?', 'La lumière', ['Le silence', 'Le poids']],
        ['Que se passe-t-il si on place un matériau isolant (plastique) dans un circuit ?', 'Le courant ne passe pas', ['L’ampoule explose', 'La pile devient chaude']],
        ['Quelle époque a commencé avec l’invention de l’écriture ?', 'L’Antiquité', ['La Préhistoire', 'Les temps modernes']],
        ['Quel peuple vivait en Gaule avant les Romains ?', 'Les Gaulois', ['Les Vikings', 'Les Aztèques']],
        ['Qui était le célèbre chef gaulois à Alésia ?', 'Vercingétorix', ['Charlemagne', 'Louis XIV']],
        ['Comment s’appelle la célèbre grotte préhistorique ornée en Dordogne ?', 'Lascaux', ['Versailles', 'Louvre']],
        ['Quel fleuve traverse Paris ?', 'La Seine', ['La Loire', 'Le Rhône']],
        ['Quel est le plus long fleuve de France ?', 'La Loire', ['La Seine', 'La Garonne']],
        ['Quel fleuve traverse Lyon ?', 'Le Rhône', ['La Seine', 'Le Rhin']],
        ['Quelle est la plus haute montagne de France ?', 'Le mont Blanc', ['Le mont Ventoux', 'Le puy de Dôme']],
        ['Quelle chaîne de montagnes se trouve entre la France et l’Italie ?', 'Les Alpes', ['Les Pyrénées', 'Les Vosges']],
        ['Combien de continents y a-t-il généralement sur Terre ?', '6 (ou 7)', ['3', '12']],
        ['Quel est le plus grand océan du monde ?', 'L’océan Pacifique', ['L’océan Atlantique', 'La mer Méditerranée']],
        ['Quel pays est notre voisin au sud-ouest (Madrid) ?', 'L’Espagne', ['L’Allemagne', 'L’Italie']],
        ['Quel pays est notre voisin à l’est (Rome) ?', 'L’Italie', ['L’Espagne', 'Le Royaume-Uni']],
        ['Quel pays est notre voisin au nord-est (Berlin) ?', 'L’Allemagne', ['L’Espagne', 'Le Portugal']],
        ['Quel arbre produit des glands ?', 'Le chêne', ['Le sapin', 'Le pommier']],
        ['Quel animal respire grâce à des branchies ?', 'Le poisson', ['Le chien', 'Le moineau']],
        ['Quelle est la durée d’un tour complet de la Terre autour du Soleil ?', '1 an (365 jours)', ['24 heures', '1 semaine']],
        ['Quel est le mouvement responsable du jour et de la nuit ?', 'La rotation de la Terre', ['Le vent', 'La pluie']],
        ['Quels sont les trois couleurs du drapeau français ?', 'Bleu, blanc, rouge', ['Vert, blanc, rouge', 'Bleu, jaune, rouge']],
        ['Quelle est la devise de la France ?', 'Liberté, Égalité, Fraternité', ['Force, Joie, Soleil', 'Paix, Jeu, Amour']],
        ['Dans une chaîne alimentaire, qui fabrique sa matière à partir du soleil ?', 'Les végétaux verts', ['Les lions', 'Les loups']],
        ['Que signifie « recycler » un déchet ?', 'Le transformer en nouvel objet', ['Le jeter en forêt', 'Le brûler dehors']]
      ];
      qs.forEach(([p, ok, ds], i) => out.push(makeChoice(`xce2_dec_${i}`, 'Découverte', p, ok, ds)));
    } else if (subject === 'logique') {
      const seqs = [
        [['6', '12', '18', '24', '?'], '30', ['28', '32', '36']],
        [['7', '14', '21', '28', '?'], '35', ['32', '36', '42']],
        [['1', '2', '4', '8', '?'], '16', ['12', '14', '18']],
        [['81', '72', '63', '54', '?'], '45', ['46', '48', '36']],
        [['10', '15', '25', '40', '?'], '60', ['50', '55', '65']],
        [['100', '75', '50', '?'], '25', ['30', '20', '0']],
        [['9', '18', '27', '36', '?'], '45', ['42', '48', '54']],
        [['3', '6', '12', '24', '?'], '48', ['36', '42', '60']],
        [['200', '180', '160', '?'], '140', ['150', '130', '120']],
        [['1', '4', '9', '16', '?'], '25', ['20', '22', '24']]
      ];
      seqs.forEach(([s, ok, ds], i) => out.push(makeSeq(`xce2_seq_${i}`, 'Suite', 'Trouve le nombre suivant !', s, ok, ds)));
      const rids = [
        ['Inès est née avant Paul. Paul est né avant Léo. Qui est le plus jeune ?', 'Léo', ['Paul', 'Inès']],
        ['Un livre coûte 8 €. Combien de livres peut-on acheter avec 32 € ?', '4', ['3', '5', '6']],
        ['Je suis le quadruple de 6. Qui suis-je ?', '24', ['18', '20', '30']],
        ['J’ai 3 chiffres. Mon chiffre des centaines est 4, dizaines 0, unités 7.', '407', ['470', '704']],
        ['Paris est à la France ce que Madrid est à…', 'L’Espagne', ['L’Italie', 'L’Allemagne']],
        ['Le thermomètre mesure la température comme la balance mesure…', 'La masse (poids)', ['La longueur', 'Le temps']],
        ['Trouve l’intrus : 12, 18, 24, 29, 30.', '29', ['18', '24']],
        ['Trouve l’intrus : Seine, Loire, Alpes, Rhône.', 'Alpes', ['Seine', 'Loire']],
        ['Si 3 crayons coûtent 6 €, combien coûte 1 crayon ?', '2 €', ['3 €', '1 €']],
        ['Un train part à 14h00 et arrive à 15h30. Combien de minutes dure le trajet ?', '90 min', ['60 min', '120 min']],
        ['Quel nombre multiplié par 8 donne 56 ?', '7', ['6', '8', '9']],
        ['J’ai 5 billets de 10 € et 3 billets de 5 €. Quel total ?', '65 €', ['55 €', '70 €']],
        ['Combien d’angles droits y a-t-il en tout dans 3 rectangles ?', '12', ['8', '10']],
        ['Si A=1, B=2, C=3, combien vaut le mot « CAB » (addition) ?', '6', ['5', '7']],
        ['Combien de mois comptent exactement 30 jours ?', '4 mois', ['6 mois', '12 mois']],
        ['Je suis un nombre pair plus grand que 80 et plus petit que 84.', '82', ['81', '83']]
      ];
      rids.forEach(([p, ok, ds], i) => out.push(makeChoice(`xce2_rid_${i}`, 'Logique', p, ok, ds)));
      const mems = [
        ['Tables ×6 & ×7', [[{ text: '6×6' }, { text: '36' }], [{ text: '6×7' }, { text: '42' }], [{ text: '7×7' }, { text: '49' }], [{ text: '7×8' }, { text: '56' }]]],
        ['Tables ×8 & ×9', [[{ text: '8×6' }, { text: '48' }], [{ text: '8×8' }, { text: '64' }], [{ text: '9×6' }, { text: '54' }], [{ text: '9×9' }, { text: '81' }]]],
        ['Capitales voisines', [[{ text: 'France' }, { text: 'Paris' }], [{ text: 'Espagne' }, { text: 'Madrid' }], [{ text: 'Italie' }, { text: 'Rome' }], [{ text: 'Allemagne' }, { text: 'Berlin' }]]],
        ['Pluriels', [[{ text: 'Cheval' }, { text: 'Chevaux' }], [{ text: 'Genou' }, { text: 'Genoux' }], [{ text: 'Bateau' }, { text: 'Bateaux' }], [{ text: 'Journal' }, { text: 'Journaux' }]]],
        ['Anglais CE2', [[{ text: 'Happy' }, { text: 'Heureux' }], [{ text: 'Cold' }, { text: 'Froid' }], [{ text: 'Big' }, { text: 'Grand' }], [{ text: 'Fast' }, { text: 'Rapide' }]]],
        ['Mesures', [[{ text: '1 m' }, { text: '100 cm' }], [{ text: '1 km' }, { text: '1000 m' }], [{ text: '1 kg' }, { text: '1000 g' }], [{ text: '1 h' }, { text: '60 min' }]]]
      ];
      mems.forEach(([lbl, prs], i) => out.push(makeMem(`xce2_mem_${i}`, 'Memory', `Retrouve les paires : ${lbl} !`, prs.map(x => ({ a: x[0], b: x[1] })), 4)));
    }
    return out;
  }

  window.Adilou.Content.BankExtraCycle2 = {
    getPool(level, subject) {
      if (level === 'CP') return extraCP(subject);
      if (level === 'CE1') return extraCE1(subject);
      if (level === 'CE2') return extraCE2(subject);
      return [];
    }
  };
})();
