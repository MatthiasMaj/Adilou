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
      hint: extra.hint || 'Observe bien les images et écoute la question !',
      explanation: extra.explanation || `Bravo ! La bonne réponse est : ${ansVal}.`
    }, extra);
  }

  function makeCount(key, tag, emoji, singular, plural, n, opts) {
    const ans = String(n);
    const choices = shuffle(opts.map(String)).map(v => ({ label: v, value: v }));
    return {
      key,
      type: 'count',
      tag,
      prompt: `Touche chaque ${singular} pour compter ! Combien y en a-t-il ?`,
      countEmoji: emoji,
      countTotal: n,
      options: choices,
      answer: ans,
      cols: choices.length === 4 ? 4 : 3,
      hint: `Compte doucement en touchant chaque ${singular}.`,
      explanation: `Super ! Il y a ${n} ${n > 1 ? plural : singular} ${emoji}.`
    };
  }

  function makeSeq(key, tag, prompt, sequence, answer, distractors, extra = {}) {
    const opts = shuffle([answer, ...distractors]).map(o =>
      typeof o === 'string' ? { label: o, value: o } : o
    );
    const ansVal = typeof answer === 'string' ? answer : answer.value;
    return Object.assign({
      key,
      type: 'sequence',
      tag,
      prompt,
      sequence,
      options: opts,
      answer: ansVal,
      cols: opts.length === 4 ? 4 : 3,
      hint: extra.hint || 'Regarde ce qui se répète dans la suite.',
      explanation: extra.explanation || `Bravo ! C’est bien ${ansVal} qui complète la suite.`
    }, extra);
  }

  function makeBuild(key, tag, word, parts, emoji) {
    const fillers = ['PA', 'LO', 'MI', 'TU', 'RO', 'NA', 'SI', 'VE', 'BO', 'LA', 'CO', 'FI'];
    const extra = shuffle(fillers.filter(s => !parts.includes(s))).slice(0, 2);
    return {
      key,
      type: 'build_word',
      tag,
      prompt: 'Assemble les syllabes pour écrire le mot !',
      visualHtml: `<div class="visual-big-emoji">${emoji}</div>`,
      targetParts: parts,
      tiles: shuffle([...parts, ...extra]),
      answer: word,
      hint: `Ce mot commence par la syllabe « ${parts[0]} ».`,
      explanation: `Bravo ! Tu as écrit « ${word} » !`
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
      hint: 'Retourne deux cartes et retiens bien leur place !',
      explanation: 'Bravo ! Tu as trouvé toutes les paires !'
    };
  }

  // --------------------------------------------------------------------------
  // PETITE SECTION (PS) — +32 per subject = +128
  // --------------------------------------------------------------------------
  function extraPS(subject) {
    const SVG = window.Adilou.SVG;
    const out = [];

    if (subject === 'francais') {
      // 16 vocab
      const vocab = [
        ['poire', '🍐', '🚌', '🐱'], ['raisin', '🍇', '🚂', '🐶'], ['melon', '🍈', '🚗', '🐸'],
        ['orange', '🍊', '⛵', '🐰'], ['citron', '🍋', '🏠', '🐻'], ['salade', '🥬', '⭐', '🦁'],
        ['pain', '🥖', '🌧️', '🐟'], ['fromage', '🧀', '🚀', '🌸'], ['lait', '🥛', '🌳', '🐥'],
        ['cuillère', '🥄', '🌙', '🐘'], ['brosse', '🪥', '🍎', '🐢'], ['savon', '🧼', '🚗', '🍌'],
        ['ballon', '⚽', '🍓', '🦆'], ['poupée', '🪆', '🥕', '✈️'], ['tambour', '🥁', '🍇', '🐸'],
        ['guitare', '🎸', '🍦', '🚌']
      ];
      vocab.forEach(([w, ok, d1, d2], i) => {
        out.push(makeChoice(`xps_voc_${i}`, 'Vocabulaire', `Touche le dessin : ${w} !`,
          { label: w, value: ok, emoji: ok },
          [{ label: '', value: d1, emoji: d1 }, { label: '', value: d2, emoji: d2 }],
          { hint: `Cherche l’image qui montre : ${w}.`, explanation: `Oui ! C’est bien : ${w} ${ok}.` }));
      });
      // 10 cris d'animaux / bruits
      const sounds = [
        ['Quel animal fait « Meuh ! » ?', 'La vache', '🐄', ['Le chat', '🐱'], ['Le coq', '🐓']],
        ['Quel animal fait « Miaou ! » ?', 'Le chat', '🐱', ['Le chien', '🐶'], ['La grenouille', '🐸']],
        ['Quel animal fait « Ouaf ! » ?', 'Le chien', '🐶', ['Le canard', '🦆'], ['Le mouton', '🐑']],
        ['Quel animal fait « Coin-coin ! » ?', 'Le canard', '🦆', ['Le cochon', '🐷'], ['Le lion', '🦁']],
        ['Quel animal fait « Groin-groin ! » ?', 'Le cochon', '🐷', ['Le chat', '🐱'], ['La poule', '🐔']],
        ['Quel animal fait « Bêê ! » ?', 'Le mouton', '🐑', ['Le poisson', '🐟'], ['La vache', '🐄']],
        ['Quel animal fait « Cocorico ! » ?', 'Le coq', '🐓', ['Le lapin', '🐰'], ['Le chien', '🐶']],
        ['Quel animal fait « Croâ ! » ?', 'La grenouille', '🐸', ['L’ours', '🐻'], ['Le poussin', '🐥']],
        ['Quel animal fait « Piou-piou ! » ?', 'Le poussin', '🐥', ['La vache', '🐄'], ['Le singe', '🐵']],
        ['Quel animal fait « Roaaar ! » ?', 'Le lion', '🦁', ['La tortue', '🐢'], ['Le canard', '🦆']]
      ];
      sounds.forEach(([p, okL, okE, d1, d2], i) => {
        out.push(makeChoice(`xps_snd_${i}`, 'Cris d’animaux', p,
          { label: okL, value: okL, emoji: okE },
          [{ label: d1[0], value: d1[0], emoji: d1[1] }, { label: d2[0], value: d2[0], emoji: d2[1] }],
          { hint: 'Imite le bruit dans ta tête !', explanation: `Oui ! C’est ${okL.toLowerCase()} ${okE} !` }));
      });
      // 6 comptines / actions du quotidien
      const acts = [
        ['Avec quoi se lave-t-on les dents ?', 'Brosse à dents', '🪥', ['Fourchette', '🍴'], ['Ballon', '⚽']],
        ['Que met-on sur la tête quand il pleut ?', 'Chapeau', '👒', ['Chaussure', '👟'], ['Assiette', '🍽️']],
        ['Que boit-on dans un verre quand on a soif ?', 'De l’eau', '💧', ['Du sable', '🏖️'], ['Un livre', '📖']],
        ['Où dort-on la nuit ?', 'Dans un lit', '🛏️', ['Dans un arbre', '🌳'], ['Dans un bus', '🚌']],
        ['Que mange le singe ?', 'La banane', '🍌', ['La voiture', '🚗'], ['Le crayon', '✏️']],
        ['Que porte-t-on aux pieds ?', 'Des chaussures', '👟', ['Des lunettes', '👓'], ['Un bonnet', '🧢']]
      ];
      acts.forEach(([p, okL, okE, d1, d2], i) => {
        out.push(makeChoice(`xps_act_${i}`, 'Langage', p,
          { label: okL, value: okL, emoji: okE },
          [{ label: d1[0], value: d1[0], emoji: d1[1] }, { label: d2[0], value: d2[0], emoji: d2[1] }],
          { hint: 'Pense à ce que tu fais chaque jour.' }));
      });
    } else if (subject === 'maths') {
      // 16 count (1..5)
      const cnt = [
        ['🐱', 'chat', 'chats', 1, [1, 2, 3]], ['🐶', 'chien', 'chiens', 2, [1, 2, 3]],
        ['🍌', 'banane', 'bananes', 3, [2, 3, 4]], ['🍓', 'fraise', 'fraises', 4, [2, 3, 4]],
        ['🎈', 'ballon', 'ballons', 5, [3, 4, 5]], ['🌸', 'fleur', 'fleurs', 2, [1, 2, 4]],
        ['🚗', 'voiture', 'voitures', 3, [1, 3, 5]], ['🦆', 'canard', 'canards', 4, [3, 4, 5]],
        ['⭐', 'étoile', 'étoiles', 5, [2, 4, 5]], ['🍪', 'biscuit', 'biscuits', 3, [2, 3, 5]],
        ['🐠', 'poisson', 'poissons', 2, [2, 3, 4]], ['🦋', 'papillon', 'papillons', 4, [2, 4, 5]],
        ['🧁', 'gâteau', 'gâteaux', 1, [1, 2, 4]], ['🐞', 'coccinelle', 'coccinelles', 5, [3, 4, 5]],
        ['🍐', 'poire', 'poires', 3, [1, 3, 4]], ['🐰', 'lapin', 'lapins', 2, [1, 2, 5]]
      ];
      cnt.forEach(([e, sg, pl, n, opts], i) => out.push(makeCount(`xps_cnt_${i}`, 'Compter', e, sg, pl, n, opts)));
      // 8 couleurs
      const cols = [
        ['Rose', '#ec4899', 'le flamant rose', '🦩'], ['Violet', '#8b5cf6', 'le raisin', '🍇'],
        ['Vert', '#22c55e', 'la feuille', '🍃'], ['Jaune', '#facc15', 'la banane', '🍌'],
        ['Rouge', '#ef4444', 'la fraise', '🍓'], ['Bleu', '#3b82f6', 'la baleine', '🐳'],
        ['Orange', '#f97316', 'la citrouille', '🎃'], ['Noir', '#1e293b', 'le corbeau', '🐦‍⬛']
      ];
      cols.forEach(([name, hex, obj, e], i) => {
        const dist = shuffle(cols.filter(c => c[0] !== name)).slice(0, 2);
        out.push(makeChoice(`xps_col_${i}`, 'Couleurs', `Touche la couleur de ${obj} ${e} !`,
          { label: name, value: name, html: SVG.renderColorSwatch(hex, '', 58) },
          dist.map(d => ({ label: d[0], value: d[0], html: SVG.renderColorSwatch(d[1], '', 58) })),
          { hint: `Regarde bien ${obj} ${e}.`, explanation: `Bravo ! ${obj} est ${name.toLowerCase()}.` }));
      });
      // 8 grand / petit / formes
      const cmp = [
        ['Quel animal est le plus GRAND ?', 'Éléphant', '🐘', ['Souris', '🐭'], ['Fourmi', '🐜']],
        ['Quel animal est le plus PETIT ?', 'Coccinelle', '🐞', ['Girafe', '🦒'], ['Baleine', '🐳']],
        ['Où y a-t-il BEAUCOUP de pommes ?', '🍎🍎🍎🍎🍎', '🧺', ['🍎', ''], ['🍎🍎', '']],
        ['Où y a-t-il UN seul ballon ?', '🎈', '', ['🎈🎈🎈', ''], ['🎈🎈', '']],
        ['Quelle forme est RONDE comme un ballon ?', 'Le rond', '⚪', ['Le carré', '🟦'], ['Le triangle', '🔺']],
        ['Quelle forme a 3 pointes ?', 'Le triangle', '🔺', ['Le rond', '🟠'], ['Le carré', '🟨']],
        ['Quel fruit est le plus GRAND ?', 'Pastèque', '🍉', ['Cerise', '🍒'], ['Fraise', '🍓']],
        ['Quel véhicule est le plus LONG ?', 'Le train', '🚂', ['Le vélo', '🚲'], ['La trottinette', '🛴']]
      ];
      cmp.forEach(([p, okL, okE, d1, d2], i) => {
        out.push(makeChoice(`xps_cmp_${i}`, 'Comparer', p,
          { label: okL, value: okL, emoji: okE || undefined },
          [{ label: d1[0], value: d1[0], emoji: d1[1] || undefined }, { label: d2[0], value: d2[0], emoji: d2[1] || undefined }],
          { hint: 'Compare bien les deux tailles ou quantités.' }));
      });
    } else if (subject === 'decouverte') {
      const qs = [
        ['Qui vit dans la mer ?', 'Le dauphin', '🐬', ['Le chat', '🐱'], ['Le cheval', '🐴']],
        ['Qui vole dans le ciel ?', 'L’oiseau', '🐦', ['La tortue', '🐢'], ['Le poisson', '🐟']],
        ['Qui vit à la ferme ?', 'La vache', '🐄', ['Le requin', '🦈'], ['Le pingouin', '🐧']],
        ['Qui vit dans la jungle ?', 'Le singe', '🐵', ['La vache', '🐄'], ['Le canard', '🦆']],
        ['Qui a une carapace ?', 'La tortue', '🐢', ['Le lapin', '🐰'], ['Le chat', '🐱']],
        ['Qui a de très grandes oreilles ?', 'L’éléphant', '🐘', ['Le poisson', '🐟'], ['L’oiseau', '🐦']],
        ['Qui a un très long cou ?', 'La girafe', '🦒', ['La poule', '🐔'], ['La grenouille', '🐸']],
        ['Qui saute dans la mare ?', 'La grenouille', '🐸', ['La baleine', '🐳'], ['Le lion', '🦁']],
        ['Que voit-on dans le ciel la nuit ?', 'La lune', '🌙', ['Le parasol', '⛱️'], ['Le bus', '🚌']],
        ['Que voit-on dans le ciel le jour ?', 'Le soleil', '☀️', ['La lampe de poche', '🔦'], ['Le lit', '🛏️']],
        ['Que tombe-t-il quand il fait très froid ?', 'De la neige', '❄️', ['Des fraises', '🍓'], ['Des ballons', '🎈']],
        ['Avec quoi ouvre-t-on un parapluie ?', 'Quand il pleut', '🌧️', ['Pour dormir', '🛏️'], ['Pour nager', '🏊']],
        ['Quel véhicule roule sur des rails ?', 'Le train', '🚂', ['Le bateau', '⛵'], ['L’avion', '✈️']],
        ['Quel véhicule flotte sur l’eau ?', 'Le bateau', '⛵', ['Le camion', '🚚'], ['Le vélo', '🚲']],
        ['Quel véhicule vole dans les nuages ?', 'L’avion', '✈️', ['Le tracteur', '🚜'], ['La moto', '🏍️']],
        ['Avec quelle partie du corps voit-on ?', 'Les yeux', '👀', ['Les pieds', '🦶'], ['Les mains', '✋']],
        ['Avec quelle partie du corps écoute-t-on ?', 'Les oreilles', '👂', ['Le nez', '👃'], ['Les genoux', '🦵']],
        ['Avec quelle partie du corps sent-on les fleurs ?', 'Le nez', '👃', ['Les cheveux', '💇'], ['Les coudes', '💪']],
        ['Avec quelle partie du corps mange-t-on ?', 'La bouche', '👄', ['Les oreilles', '👂'], ['Les pieds', '🦶']],
        ['Avec quelle partie du corps applaudit-on ?', 'Les mains', '👏', ['Le nez', '👃'], ['Le dos', '🧍']],
        ['Quel aliment pousse sur un arbre ?', 'La pomme', '🍎', ['Le fromage', '🧀'], ['Le pain', '🥖']],
        ['Quel légume est orange ?', 'La carotte', '🥕', ['La cerise', '🍒'], ['La banane', '🍌']],
        ['Où vit le poisson rouge ?', 'Dans l’eau', '💧', ['Dans le sable', '🏜️'], ['Dans le ciel', '☁️']],
        ['Qui fabrique du miel ?', 'L’abeille', '🐝', ['Le chien', '🐶'], ['La tortue', '🐢']],
        ['Qui fait des toiles ?', 'L’araignée', '🕷️', ['Le canard', '🦆'], ['La vache', '🐄']],
        ['Que mange le lapin ?', 'Des carottes', '🥕', ['Des cailloux', '🪨'], ['Des clés', '🔑']],
        ['Que mange la vache ?', 'De l’herbe', '🌿', ['Des bonbons', '🍬'], ['Des glaces', '🍦']],
        ['En été, il fait plutôt…', 'Chaud', '☀️', ['Très froid', '🥶'], ['De la neige', '⛄']],
        ['En hiver, il fait plutôt…', 'Froid', '❄️', ['Canicule', '🥵'], ['Plage', '🏖️']],
        ['Qui éteint les incendies ?', 'Le pompier', '🚒', ['Le pâtissier', '🍰'], ['Le pirate', '🏴‍☠️']],
        ['Qui soigne les animaux ?', 'Le vétérinaire', '🩺', ['Le conducteur', '🚌'], ['Le peintre', '🎨']],
        ['Qui fait le pain ?', 'Le boulanger', '🥖', ['Le plongeur', '🤿'], ['L’astronaute', '🚀']]
      ];
      qs.forEach(([p, okL, okE, d1, d2], i) => {
        out.push(makeChoice(`xps_dec_${i}`, 'Découverte', p,
          { label: okL, value: okL, emoji: okE },
          [{ label: d1[0], value: d1[0], emoji: d1[1] }, { label: d2[0], value: d2[0], emoji: d2[1] }],
          { hint: 'Observe bien et réfléchis à ce que tu connais.' }));
      });
    } else if (subject === 'logique') {
      // 14 suites ABAB
      const seqs = [
        [['🍎', '🍌', '🍎', '🍌', '?'], '🍎', ['🍌', '🍇']],
        [['🐶', '🐱', '🐶', '🐱', '?'], '🐶', ['🐱', '🐸']],
        [['⭐', '🌙', '⭐', '🌙', '?'], '⭐', ['🌙', '☀️']],
        [['🚗', '🚌', '🚗', '🚌', '?'], '🚗', ['🚌', '⛵']],
        [['🌸', '🌿', '🌸', '🌿', '?'], '🌸', ['🌿', '🍄']],
        [['🔴', '🔵', '🔴', '🔵', '?'], '🔴', ['🔵', '🟡']],
        [['🟢', '🟡', '🟢', '🟡', '?'], '🟢', ['🟡', '🟣']],
        [['🍓', '🍒', '🍓', '🍒', '?'], '🍓', ['🍒', '🍋']],
        [['🎈', '🎁', '🎈', '🎁', '?'], '🎈', ['🎁', '🎂']],
        [['🦆', '🐸', '🦆', '🐸', '?'], '🦆', ['🐸', '🐟']],
        [['☀️', '☁️', '☀️', '☁️', '?'], '☀️', ['☁️', '🌈']],
        [['🍪', '🧁', '🍪', '🧁', '?'], '🍪', ['🧁', '🍎']],
        [['🐰', '🐻', '🐰', '🐻', '?'], '🐰', ['🐻', '🦁']],
        [['👟', '👒', '👟', '👒', '?'], '👟', ['👒', '🎒']]
      ];
      seqs.forEach(([s, ok, ds], i) => out.push(makeSeq(`xps_seq_${i}`, 'Algorithme', 'Quelle image vient après ?', s, ok, ds)));
      // 14 intrus
      const odds = [
        ['Trouve l’intrus !', 'Voiture', '🚗', ['Chat', '🐱'], ['Chien', '🐶'], ['Lapin', '🐰']],
        ['Trouve l’intrus !', 'Pomme', '🍎', ['Bus', '🚌'], ['Train', '🚂'], ['Avion', '✈️']],
        ['Trouve l’intrus !', 'Poisson', '🐟', ['Fraise', '🍓'], ['Banane', '🍌'], ['Poire', '🍐']],
        ['Trouve l’intrus !', 'Chaussure', '👟', ['Soleil', '☀️'], ['Lune', '🌙'], ['Étoile', '⭐']],
        ['Trouve l’intrus !', 'Gâteau', '🎂', ['Marguerite', '🌼'], ['Tulipe', '🌷'], ['Fleur', '🌸']],
        ['Trouve l’intrus !', 'Ballon', '⚽', ['Vache', '🐄'], ['Cochon', '🐷'], ['Mouton', '🐑']],
        ['Trouve l’intrus !', 'Parapluie', '☂️', ['Carotte', '🥕'], ['Tomate', '🍅'], ['Salade', '🥬']],
        ['Trouve l’intrus !', 'Marteau', '🔨', ['Glace', '🍦'], ['Bonbon', '🍬'], ['Chocolat', '🍫']],
        ['Trouve l’intrus !', 'Bateau', '⛵', ['Pantalon', '👖'], ['Chapeau', '👒'], ['Robe', '👗']],
        ['Trouve l’intrus !', 'Crayon', '✏️', ['Canard', '🦆'], ['Poule', '🐔'], ['Oiseau', '🐦']],
        ['Trouve l’intrus !', 'Lit', '🛏️', ['Fourchette', '🍴'], ['Cuillère', '🥄'], ['Assiette', '🍽️']],
        ['Trouve l’intrus !', 'Neige', '❄️', ['Raisin', '🍇'], ['Cerise', '🍒'], ['Citron', '🍋']],
        ['Trouve l’intrus !', 'Lion', '🦁', ['Guitare', '🎸'], ['Tambour', '🥁'], ['Trompette', '🎺']],
        ['Trouve l’intrus !', 'Livre', '📖', ['Requin', '🦈'], ['Dauphin', '🐬'], ['Baleine', '🐳']]
      ];
      odds.forEach(([p, okL, okE, d1, d2, d3], i) => {
        out.push(makeChoice(`xps_odd_${i}`, 'Intrus', p,
          { label: okL, value: okL, emoji: okE },
          [{ label: d1[0], value: d1[0], emoji: d1[1] }, { label: d2[0], value: d2[0], emoji: d2[1] }, { label: d3[0], value: d3[0], emoji: d3[1] }],
          { hint: 'Trois images vont ensemble, une seule est différente !' }));
      });
      // 4 memory 3-paires
      const mems = [
        ['Animaux', [[{ text: '🐱', big: true }, { text: '🐱', big: true }], [{ text: '🐶', big: true }, { text: '🐶', big: true }], [{ text: '🐰', big: true }, { text: '🐰', big: true }]]],
        ['Fruits', [[{ text: '🍎', big: true }, { text: '🍎', big: true }], [{ text: '🍌', big: true }, { text: '🍌', big: true }], [{ text: '🍓', big: true }, { text: '🍓', big: true }]]],
        ['Transports', [[{ text: '🚗', big: true }, { text: '🚗', big: true }], [{ text: '🚂', big: true }, { text: '🚂', big: true }], [{ text: '✈️', big: true }, { text: '✈️', big: true }]]],
        ['Ciel', [[{ text: '☀️', big: true }, { text: '☀️', big: true }], [{ text: '🌙', big: true }, { text: '🌙', big: true }], [{ text: '⭐', big: true }, { text: '⭐', big: true }]]]
      ];
      mems.forEach(([lbl, prs], i) => out.push(makeMem(`xps_mem_${i}`, 'Memory', `Retrouve les paires : ${lbl} !`, prs.map(x => ({ a: x[0], b: x[1] })), 3)));
    }
    return out;
  }

  // --------------------------------------------------------------------------
  // MOYENNE SECTION (MS) — +32 per subject = +128
  // --------------------------------------------------------------------------
  function extraMS(subject) {
    const out = [];
    if (subject === 'francais') {
      // 12 initiales
      const init = [
        ['Par quelle lettre commence « AVION » ?', 'A', ['M', 'O', 'T'], '✈️'],
        ['Par quelle lettre commence « BANANE » ?', 'B', ['L', 'S', 'P'], '🍌'],
        ['Par quelle lettre commence « CHAT » ?', 'C', ['R', 'A', 'N'], '🐱'],
        ['Par quelle lettre commence « DAUPHIN » ?', 'D', ['F', 'B', 'K'], '🐬'],
        ['Par quelle lettre commence « ÉLÉPHANT » ?', 'É', ['U', 'I', 'O'], '🐘'],
        ['Par quelle lettre commence « FRAISE » ?', 'F', ['V', 'P', 'T'], '🍓'],
        ['Par quelle lettre commence « GIRAFE » ?', 'G', ['M', 'S', 'L'], '🦒'],
        ['Par quelle lettre commence « LION » ?', 'L', ['I', 'N', 'V'], '🦁'],
        ['Par quelle lettre commence « MAISON » ?', 'M', ['D', 'E', 'C'], '🏠'],
        ['Par quelle lettre commence « ORANGE » ?', 'O', ['A', 'E', 'I'], '🍊'],
        ['Par quelle lettre commence « POMME » ?', 'P', ['T', 'R', 'S'], '🍎'],
        ['Par quelle lettre commence « SOLEIL » ?', 'S', ['Z', 'B', 'L'], '☀️']
      ];
      init.forEach(([p, ok, ds, e], i) => out.push(makeChoice(`xms_ini_${i}`, 'Initiales', p, ok, ds, { visualHtml: `<div class="visual-big-emoji">${e}</div>`, hint: 'Dis le mot lentement et écoute le premier son.' })));
      // 10 syllabes (nombre)
      const syl = [
        ['CHAT', '1', '🐱'], ['LION', '1', '🦁'], ['BUS', '1', '🚌'],
        ['LA-PIN', '2', '🐰'], ['POU-LPE', '2', '🐙'], ['TO-MATE', '2', '🍅'],
        ['BA-TEAU', '2', '⛵'], ['PA-PIL-LON', '3', '🦋'], ['BA-NA-NE', '3', '🍌'],
        ['A-NA-NAS', '3', '🍍']
      ];
      syl.forEach(([w, ok, e], i) => {
        out.push(makeChoice(`xms_syl_${i}`, 'Syllabes', `Combien de syllabes dans « ${w.replace(/-/g, '')} » ?`, ok, ['1', '2', '3'].filter(x => x !== ok),
          { visualHtml: `<div class="visual-big-emoji">${e}</div>`, hint: 'Tape dans tes mains à chaque syllabe !', explanation: `Bravo ! « ${w} » compte ${ok} syllabe${ok === '1' ? '' : 's'}.` }));
      });
      // 10 paires majuscule / minuscule
      const caps = [['A', 'a'], ['B', 'b'], ['D', 'd'], ['E', 'e'], ['F', 'f'], ['G', 'g'], ['L', 'l'], ['M', 'm'], ['R', 'r'], ['T', 't']];
      caps.forEach(([U, l], i) => {
        const dist = shuffle(caps.filter(x => x[0] !== U)).slice(0, 3).map(x => x[1]);
        out.push(makeChoice(`xms_cap_${i}`, 'Lettres', `Trouve la minuscule de « ${U} » !`, l, dist, { hint: 'Observe la forme des petites lettres.' }));
      });
    } else if (subject === 'maths') {
      // 12 count 4..10
      const cnt = [
        ['🍎', 'pomme', 'pommes', 4, [3, 4, 5, 6]], ['⭐', 'étoile', 'étoiles', 5, [4, 5, 6, 7]],
        ['🐸', 'grenouille', 'grenouilles', 6, [5, 6, 7, 8]], ['🍓', 'fraise', 'fraises', 7, [5, 6, 7, 8]],
        ['🎈', 'ballon', 'ballons', 8, [6, 7, 8, 9]], ['🐠', 'poisson', 'poissons', 9, [7, 8, 9, 10]],
        ['🌸', 'fleur', 'fleurs', 10, [7, 8, 9, 10]], ['🚗', 'voiture', 'voitures', 6, [4, 5, 6, 7]],
        ['🧁', 'gâteau', 'gâteaux', 7, [6, 7, 8, 9]], ['🦆', 'canard', 'canards', 8, [6, 7, 8, 10]],
        ['🍪', 'biscuit', 'biscuits', 9, [6, 8, 9, 10]], ['🦋', 'papillon', 'papillons', 5, [3, 5, 6, 7]]
      ];
      cnt.forEach(([e, sg, pl, n, opts], i) => out.push(makeCount(`xms_cnt_${i}`, 'Dénombrer', e, sg, pl, n, opts)));
      // 10 avant / après
      const ord = [
        ['Quel nombre vient APRÈS 3 ?', '4', ['2', '5', '6']], ['Quel nombre vient APRÈS 5 ?', '6', ['4', '7', '8']],
        ['Quel nombre vient APRÈS 7 ?', '8', ['6', '9', '5']], ['Quel nombre vient APRÈS 9 ?', '10', ['8', '7', '6']],
        ['Quel nombre vient AVANT 5 ?', '4', ['3', '6', '7']], ['Quel nombre vient AVANT 8 ?', '7', ['6', '9', '5']],
        ['Quel nombre vient AVANT 4 ?', '3', ['2', '5', '6']], ['Quel nombre vient AVANT 10 ?', '9', ['8', '7', '10']],
        ['Quel nombre est ENTRE 4 et 6 ?', '5', ['3', '7', '8']], ['Quel nombre est ENTRE 7 et 9 ?', '8', ['6', '10', '5']]
      ];
      ord.forEach(([p, ok, ds], i) => out.push(makeChoice(`xms_ord_${i}`, 'Nombres', p, ok, ds, { hint: 'Compte dans ta tête : 1, 2, 3, 4, 5…' })));
      // 10 petites additions visuelles ≤ 8
      const adds = [
        ['🍎🍎', '🍎', '3', ['2', '4', '5']], ['⭐⭐', '⭐⭐', '4', ['3', '5', '6']],
        ['🎈🎈🎈', '🎈🎈', '5', ['4', '6', '7']], ['🍓🍓🍓', '🍓🍓🍓', '6', ['4', '5', '7']],
        ['🐟🐟🐟🐟', '🐟🐟', '6', ['5', '7', '8']], ['🌸🌸🌸🌸', '🌸🌸🌸', '7', ['5', '6', '8']],
        ['🍪🍪🍪', '🍪🍪🍪🍪', '7', ['5', '6', '8']], ['🦆🦆🦆🦆', '🦆🦆🦆🦆', '8', ['6', '7', '9']],
        ['🚗🚗🚗🚗🚗', '🚗🚗', '7', ['5', '6', '8']], ['🐞🐞🐞🐞🐞', '🐞🐞🐞', '8', ['6', '7', '9']]
      ];
      adds.forEach(([a, b, ok, ds], i) => {
        out.push(makeChoice(`xms_add_${i}`, 'Ajouter', `${a} + ${b} = ?`, ok, ds, { hint: 'Compte tous les dessins ensemble !' }));
      });
    } else if (subject === 'decouverte') {
      const qs = [
        ['Lequel est un FRUIT ?', 'La fraise', '🍓', ['La carotte', '🥕'], ['Le poireau', '🥬']],
        ['Lequel est un LÉGUME ?', 'Le brocoli', '🥦', ['La cerise', '🍒'], ['La banane', '🍌']],
        ['Quel animal vit dans la banquise ?', 'Le manchot', '🐧', ['La girafe', '🦒'], ['Le chameau', '🐪']],
        ['Quel animal vit dans le désert ?', 'Le dromadaire', '🐪', ['Le phoque', '🦭'], ['La grenouille', '🐸']],
        ['Quel animal vit dans la forêt ?', 'Le renard', '🦊', ['Le requin', '🦈'], ['La baleine', '🐳']],
        ['Quel animal donne du lait ?', 'La vache', '🐄', ['La poule', '🐔'], ['Le poisson', '🐟']],
        ['Quel animal pond des œufs ?', 'La poule', '🐔', ['Le chat', '🐱'], ['Le cheval', '🐴']],
        ['Quel animal fabrique du miel ?', 'L’abeille', '🐝', ['Le chien', '🐶'], ['La grenouille', '🐸']],
        ['Quel jour vient juste après LUNDI ?', 'Mardi', ['Dimanche', 'Jeudi']],
        ['Quel jour vient juste après MERCREDI ?', 'Jeudi', ['Mardi', 'Samedi']],
        ['Quel jour vient juste après VENDREDI ?', 'Samedi', ['Lundi', 'Mercredi']],
        ['Quel jour précède MARDI ?', 'Lundi', ['Jeudi', 'Samedi']],
        ['À quel moment mange-t-on le petit-déjeuner ?', 'Le matin', '🌅', ['La nuit', '🌙'], ['Le soir', '🌆']],
        ['À quel moment voit-on les étoiles ?', 'La nuit', '🌙', ['À midi', '☀️'], ['Le matin', '🌅']],
        ['En quelle saison les feuilles tombent-elles ?', 'L’automne', '🍂', ['L’été', '☀️'], ['Le printemps', '🌸']],
        ['En quelle saison les fleurs s’ouvrent-elles ?', 'Le printemps', '🌸', ['L’hiver', '❄️'], ['L’automne', '🍂']],
        ['En quelle saison va-t-on souvent à la plage ?', 'L’été', '🏖️', ['L’hiver', '⛄'], ['L’automne', '🍂']],
        ['En quelle saison fait-on un bonhomme de neige ?', 'L’hiver', '⛄', ['L’été', '☀️'], ['Le printemps', '🌷']],
        ['Quel sens utilise-t-on pour goûter une glace ?', 'Le goût', '👅', ['L’ouïe', '👂'], ['La vue', '👀']],
        ['Quel sens utilise-t-on pour entendre de la musique ?', 'L’ouïe', '👂', ['Le goût', '👅'], ['L’odorat', '👃']],
        ['Quel sens utilise-t-on pour caresser un chat ?', 'Le toucher', '✋', ['La vue', '👀'], ['L’odorat', '👃']],
        ['Quel sens utilise-t-on pour sentir une fleur ?', 'L’odorat', '👃', ['L’ouïe', '👂'], ['Le goût', '👅']],
        ['Quel sens utilise-t-on pour lire un livre ?', 'La vue', '👀', ['Le goût', '👅'], ['L’ouïe', '👂']],
        ['De quoi une graine a-t-elle besoin pour pousser ?', 'D’eau', '💧', ['De jouets', '🧸'], ['De bonbons', '🍬']],
        ['Lequel est un objet qui FLOTTE sur l’eau ?', 'Un bouchon', '🪵', ['Une pierre', '🪨'], ['Un marteau', '🔨']],
        ['Lequel COULE au fond de l’eau ?', 'Une clé en métal', '🔑', ['Une plume', '🪶'], ['Une feuille', '🍃']],
        ['Que se passe-t-il quand la glace reste au soleil ?', 'Elle fond', '💧', ['Elle chante', '🎵'], ['Elle grandit', '📏']],
        ['Quel animal se transforme en papillon ?', 'La chenille', '🐛', ['Le poisson', '🐟'], ['Le chien', '🐶']],
        ['Combien de roues a un vélo ?', '2', ['4', '6']],
        ['Combien de pattes a une araignée ?', '8', ['2', '4']],
        ['Combien de pattes a un chien ?', '4', ['2', '6']],
        ['Quel animal est un insecte avec des ailes rouges à pois noirs ?', 'La coccinelle', '🐞', ['La tortue', '🐢'], ['Le lapin', '🐰']]
      ];
      qs.forEach((row, i) => {
        if (row.length === 3) {
          out.push(makeChoice(`xms_dec_${i}`, 'Découverte', row[0], row[1], row[2]));
        } else {
          out.push(makeChoice(`xms_dec_${i}`, 'Découverte', row[0],
            { label: row[1], value: row[1], emoji: row[2] },
            [{ label: row[3][0], value: row[3][0], emoji: row[3][1] }, { label: row[4][0], value: row[4][0], emoji: row[4][1] }]));
        }
      });
    } else if (subject === 'logique') {
      // 14 suites AABB / ABC
      const seqs = [
        [['🍎', '🍎', '🍌', '🍎', '🍎', '?'], '🍌', ['🍎', '🍇']],
        [['🐶', '🐱', '🐭', '🐶', '🐱', '?'], '🐭', ['🐶', '🐱']],
        [['🔴', '🟡', '🔵', '🔴', '🟡', '?'], '🔵', ['🔴', '🟡']],
        [['⭐', '⭐', '🌙', '⭐', '⭐', '?'], '🌙', ['⭐', '☀️']],
        [['🚗', '🚌', '✈️', '🚗', '🚌', '?'], '✈️', ['🚗', '⛵']],
        [['1', '2', '3', '1', '2', '?'], '3', ['1', '4']],
        [['A', 'B', 'A', 'B', '?'], 'A', ['B', 'C']],
        [['🟢', '🟢', '🟣', '🟢', '🟢', '?'], '🟣', ['🟢', '🟡']],
        [['🍓', '🍋', '🍇', '🍓', '🍋', '?'], '🍇', ['🍓', '🍒']],
        [['🦆', '🐸', '🐟', '🦆', '🐸', '?'], '🐟', ['🦆', '🐸']],
        [['▲', '●', '■', '▲', '●', '?'], '■', ['▲', '●']],
        [['🌸', '🌿', '🍀', '🌸', '🌿', '?'], '🍀', ['🌸', '🌿']],
        [['🍪', '🍪', '🧁', '🍪', '🍪', '?'], '🧁', ['🍪', '🍎']],
        [['2', '4', '2', '4', '?'], '2', ['4', '6']]
      ];
      seqs.forEach(([s, ok, ds], i) => out.push(makeSeq(`xms_seq_${i}`, 'Suite logique', 'Complète la suite !', s, ok, ds)));
      // 12 intrus
      const odds = [
        ['Chaud', '🔥', ['Neige', '❄️'], ['Glace', '🧊'], ['Flocon', '⛄']],
        ['Baleine', '🐳', ['Chat', '🐱'], ['Vache', '🐄'], ['Mouton', '🐑']],
        ['Avion', '✈️', ['Pomme', '🍎'], ['Poire', '🍐'], ['Orange', '🍊']],
        ['Chaise', '🪑', ['Lundi', '📅'], ['Mardi', '🗓️'], ['Mercredi', '📆']],
        ['Fraise', '🍓', ['Carré', '🟦'], ['Rond', '🟠'], ['Triangle', '🔺']],
        ['Marteau', '🔨', ['Renard', '🦊'], ['Loup', '🐺'], ['Ours', '🐻']],
        ['Piano', '🎹', ['Carotte', '🥕'], ['Salade', '🥬'], ['Tomate', '🍅']],
        ['Bateau', '⛵', ['Bonnet', '🧢'], ['Manteau', '🧥'], ['Écharpe', '🧣']],
        ['Ciseaux', '✂️', ['Soleil', '☀️'], ['Nuage', '☁️'], ['Pluie', '🌧️']],
        ['Ballon', '🎈', ['Cuillère', '🥄'], ['Assiette', '🍽️'], ['Verre', '🥛']],
        ['Livre', '📖', ['Girafe', '🦒'], ['Lion', '🦁'], ['Zèbre', '🦓']],
        ['Bus', '🚌', ['Tulipe', '🌷'], ['Rose', '🌹'], ['Tournesol', '🌻']]
      ];
      odds.forEach(([okL, okE, d1, d2, d3], i) => {
        out.push(makeChoice(`xms_odd_${i}`, 'Intrus', 'Quel est l’intrus ?',
          { label: okL, value: okL, emoji: okE },
          [{ label: d1[0], value: d1[0], emoji: d1[1] }, { label: d2[0], value: d2[0], emoji: d2[1] }, { label: d3[0], value: d3[0], emoji: d3[1] }],
          { hint: 'Cherche la famille des trois autres images.' }));
      });
      // 6 memory 4-paires
      const mems = [
        ['Nombres & Doigts', [[{ text: '1', big: true }, { text: '☝️', big: true }], [{ text: '2', big: true }, { text: '✌️', big: true }], [{ text: '3', big: true }, { text: '🤟', big: true }], [{ text: '5', big: true }, { text: '🖐️', big: true }]]],
        ['Météo', [[{ text: '☀️', big: true }, { text: 'Soleil' }], [{ text: '🌧️', big: true }, { text: 'Pluie' }], [{ text: '❄️', big: true }, { text: 'Neige' }], [{ text: '🌈', big: true }, { text: 'Arc' }]]],
        ['Animaux', [[{ text: '🦁', big: true }, { text: 'Lion' }], [{ text: '🦊', big: true }, { text: 'Renard' }], [{ text: '🐢', big: true }, { text: 'Tortue' }], [{ text: '🐬', big: true }, { text: 'Dauphin' }]]],
        ['Fruits', [[{ text: '🍎', big: true }, { text: 'Pomme' }], [{ text: '🍐', big: true }, { text: 'Poire' }], [{ text: '🍒', big: true }, { text: 'Cerise' }], [{ text: '🍋', big: true }, { text: 'Citron' }]]],
        ['Majuscules & Minuscules', [[{ text: 'A', big: true }, { text: 'a', big: true }], [{ text: 'B', big: true }, { text: 'b', big: true }], [{ text: 'E', big: true }, { text: 'e', big: true }], [{ text: 'M', big: true }, { text: 'm', big: true }]]],
        ['Formes & Couleurs', [[{ text: '🔴', big: true }, { text: 'Rouge' }], [{ text: '🔵', big: true }, { text: 'Bleu' }], [{ text: '🟢', big: true }, { text: 'Vert' }], [{ text: '🟡', big: true }, { text: 'Jaune' }]]]
      ];
      mems.forEach(([lbl, prs], i) => out.push(makeMem(`xms_mem_${i}`, 'Memory', `Retrouve les paires : ${lbl} !`, prs.map(x => ({ a: x[0], b: x[1] })), 4)));
    }
    return out;
  }

  // --------------------------------------------------------------------------
  // GRANDE SECTION (GS) — +32 per subject = +128
  // --------------------------------------------------------------------------
  function extraGS(subject) {
    const out = [];
    if (subject === 'francais') {
      // 14 build_word
      const words = [
        ['MOTO', ['MO', 'TO'], '🏍️'], ['LUNA', ['LU', 'NA'], '🌙'], ['ROBOT', ['RO', 'BOT'], '🤖'],
        ['TAPI', ['TA', 'PI'], '🧶'], ['VELO', ['VE', 'LO'], '🚲'], ['POMME', ['POM', 'ME'], '🍎'],
        ['BATEAU', ['BA', 'TEAU'], '⛵'], ['LAPIN', ['LA', 'PIN'], '🐰'], ['FUSEE', ['FU', 'SEE'], '🚀'],
        ['CADEAU', ['CA', 'DEAU'], '🎁'], ['MOUTON', ['MOU', 'TON'], '🐑'], ['COCHON', ['CO', 'CHON'], '🐷'],
        ['RENARD', ['RE', 'NARD'], '🦊'], ['NUAGE', ['NU', 'AGE'], '☁️']
      ];
      words.forEach(([w, parts, e], i) => out.push(makeBuild(`xgs_bld_${i}`, 'Construis le mot', w, parts, e)));
      // 10 rimes
      const rhymes = [
        ['Quel mot rime avec « CHAPEAU » ?', 'Bateau', ['Lapin', 'Soleil', 'Pomme']],
        ['Quel mot rime avec « LAPIN » ?', 'Sapin', ['Maison', 'Fleur', 'Chat']],
        ['Quel mot rime avec « SOURIS » ?', 'Radis', ['Gâteau', 'Lune', 'Moto']],
        ['Quel mot rime avec « MOUTON » ?', 'Ballon', ['Poire', 'Velo', 'Loup']],
        ['Quel mot rime avec « TORTUE » ?', 'Rue', ['Table', 'Bois', 'Lit']],
        ['Quel mot rime avec « SOLEIL » ?', 'Abeille', ['Bus', 'Nez', 'Main']],
        ['Quel mot rime avec « POULE » ?', 'Boule', ['Train', 'Arbre', 'Sac']],
        ['Quel mot rime avec « CITRON » ?', 'Cochon', ['Lune', 'Porte', 'Jupe']],
        ['Quel mot rime avec « GÂTEAU » ?', 'Cadeau', ['Chien', 'Mère', 'Mer']],
        ['Quel mot rime avec « CHAT » ?', 'Rat', ['Étoile', 'Fraise', 'Neige']]
      ];
      rhymes.forEach(([p, ok, ds], i) => out.push(makeChoice(`xgs_rhy_${i}`, 'Rimes', p, ok, ds, { hint: 'Écoute la fin du mot !' })));
      // 8 sons d'attaque
      const onset = [
        ['Quel mot commence par le son [m] ?', 'Maison', ['Soleil', 'Bateau', 'Lapin']],
        ['Quel mot commence par le son [p] ?', 'Pomme', ['Vache', 'Lune', 'Chat']],
        ['Quel mot commence par le son [s] ?', 'Serpent', ['Tigre', 'Robot', 'Gâteau']],
        ['Quel mot commence par le son [l] ?', 'Lion', ['Fraise', 'Mouton', 'Vélo']],
        ['Quel mot commence par le son [r] ?', 'Renard', ['Banane', 'Canard', 'Nuage']],
        ['Quel mot commence par le son [f] ?', 'Fusée', ['Cochon', 'Tortue', 'Sapin']],
        ['Quel mot commence par le son [b] ?', 'Ballon', ['Citron', 'Girafe', 'Étoile']],
        ['Quel mot commence par le son [t] ?', 'Tortue', ['Poule', 'Miel', 'Avion']]
      ];
      onset.forEach(([p, ok, ds], i) => out.push(makeChoice(`xgs_ons_${i}`, 'Sons', p, ok, ds, { hint: 'Prononce le tout premier son de chaque mot.' })));
    } else if (subject === 'maths') {
      // 10 count 8..15
      const cnt = [
        ['🍎', 'pomme', 'pommes', 8, [7, 8, 9, 10]], ['⭐', 'étoile', 'étoiles', 9, [7, 8, 9, 11]],
        ['🎈', 'ballon', 'ballons', 10, [8, 9, 10, 11]], ['🍓', 'fraise', 'fraises', 11, [9, 10, 11, 12]],
        ['🐠', 'poisson', 'poissons', 12, [10, 11, 12, 13]], ['🌸', 'fleur', 'fleurs', 13, [11, 12, 13, 14]],
        ['🍪', 'biscuit', 'biscuits', 14, [12, 13, 14, 15]], ['🐞', 'coccinelle', 'coccinelles', 15, [13, 14, 15, 16]],
        ['🦆', 'canard', 'canards', 10, [8, 10, 12, 13]], ['🦋', 'papillon', 'papillons', 12, [9, 11, 12, 14]]
      ];
      cnt.forEach(([e, sg, pl, n, opts], i) => out.push(makeCount(`xgs_cnt_${i}`, 'Compter', e, sg, pl, n, opts)));
      // 8 compléments à 10
      [1, 2, 3, 4, 5, 6, 7, 8].forEach((a, i) => {
        const b = 10 - a;
        const ds = shuffle([b - 1, b + 1, b + 2].filter(x => x >= 0 && x !== b)).slice(0, 2);
        while (ds.length < 3) ds.push(b + 3 + ds.length);
        out.push(makeChoice(`xgs_c10_${i}`, 'Complément à 10', `${a} + ? = 10`, String(b), ds.slice(0, 3).map(String), { hint: 'Utilise tes 10 doigts !' }));
      });
      // 8 additions & soustractions
      const calc = [
        ['4 + 3 = ?', '7', ['6', '8', '5']], ['5 + 4 = ?', '9', ['8', '10', '7']],
        ['6 + 5 = ?', '11', ['10', '12', '9']], ['7 + 5 = ?', '12', ['11', '13', '10']],
        ['8 − 3 = ?', '5', ['4', '6', '7']], ['9 − 4 = ?', '5', ['3', '4', '6']],
        ['10 − 3 = ?', '7', ['6', '8', '5']], ['12 − 2 = ?', '10', ['9', '11', '8']]
      ];
      calc.forEach(([p, ok, ds], i) => out.push(makeChoice(`xgs_cal_${i}`, 'Calcul', p, ok, ds, { hint: 'Avance ou recule sur la bande numérique.' })));
      // 6 suites numériques
      const nseq = [
        [['1', '2', '3', '4', '?'], '5', ['6', '7', '3']],
        [['5', '6', '7', '8', '?'], '9', ['10', '7', '11']],
        [['10', '11', '12', '13', '?'], '14', ['15', '12', '16']],
        [['2', '4', '6', '8', '?'], '10', ['9', '11', '12']],
        [['10', '9', '8', '7', '?'], '6', ['5', '8', '4']],
        [['5', '10', '15', '?'], '20', ['18', '25', '16']]
      ];
      nseq.forEach(([s, ok, ds], i) => out.push(makeSeq(`xgs_nsq_${i}`, 'Suite de nombres', 'Quel nombre vient après ?', s, ok, ds)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Combien y a-t-il de jours dans une semaine ?', '7', ['5', '10', '12']],
        ['Quel jour vient après JEUDI ?', 'Vendredi', ['Mardi', 'Samedi', 'Lundi']],
        ['Quel jour vient après SAMEDI ?', 'Dimanche', ['Vendredi', 'Mardi', 'Jeudi']],
        ['Combien y a-t-il de saisons dans une année ?', '4', ['2', '6', '12']],
        ['Quelle saison vient après le PRINTEMPS ?', 'L’été', ['L’hiver', 'L’automne']],
        ['Quelle saison vient après l’ÉTÉ ?', 'L’automne', ['Le printemps', 'L’hiver']],
        ['Quelle saison vient après l’AUTOMNE ?', 'L’hiver', ['L’été', 'Le printemps']],
        ['Quelle saison vient après l’HIVER ?', 'Le printemps', ['L’automne', 'L’été']],
        ['Quel animal naît d’un têtard ?', 'La grenouille', ['Le canard', 'La tortue', 'Le lapin']],
        ['Quel animal naît d’une chenille ?', 'Le papillon', ['L’abeille', 'La fourmi', 'La coccinelle']],
        ['Que faut-il pour qu’un glaçon redevienne de l’eau ?', 'De la chaleur', ['Du noir', 'Du vent froid']],
        ['Que faut-il jeter dans la poubelle jaune (recyclage) ?', 'Une bouteille en plastique', ['Une épluchure', 'Un mouchoir sale']],
        ['Que devient une fleur au jardin quand elle pousse ?', 'Un fruit ou des graines', ['Une pierre', 'Un nuage']],
        ['Où vit le chameau ?', 'Dans le désert', ['Dans l’océan', 'Sur la banquise']],
        ['Où vit l’ours polaire ?', 'Sur la banquise', ['Dans la jungle', 'Dans le désert']],
        ['Quel animal a des plumes ?', 'Le perroquet', ['Le dauphin', 'Le lion', 'La grenouille']],
        ['Quel animal a des écailles ?', 'Le poisson', ['Le mouton', 'Le chat', 'La poule']],
        ['Quel animal a des poils ?', 'Le lapin', ['Le requin', 'L’aigle', 'La tortue']],
        ['Quel organe bat dans ta poitrine ?', 'Le cœur', ['Le pied', 'L’oreille', 'Le nez']],
        ['À quoi servent les poumons ?', 'À respirer', ['À marcher', 'À écrire', 'À écouter']],
        ['Combien de doigts as-tu sur tes deux mains ?', '10', ['5', '8', '12']],
        ['Quel métier soigne les malades ?', 'Le médecin', ['Le facteur', 'Le cuisinier', 'Le menuisier']],
        ['Quel métier distribue le courrier ?', 'Le facteur', ['Le pompier', 'Le pilote', 'Le jardinier']],
        ['Quel métier pilote un avion ?', 'Le pilote', ['Le boulanger', 'Le vétérinaire', 'Le peintre']],
        ['Quel métier répare les dents ?', 'Le dentiste', ['Le libraire', 'Le pêcheur', 'Le coiffeur']],
        ['Qu’utilise-t-on pour connaître l’heure ?', 'Une horloge', ['Une règle', 'Une balance', 'Un compas']],
        ['Qu’utilise-t-on pour mesurer sa taille ?', 'Une toise / règle', ['Un thermomètre', 'Une cuillère']],
        ['Qu’utilise-t-on pour savoir s’il fait chaud ou froid ?', 'Un thermomètre', ['Un livre', 'Un tambour']],
        ['La Terre tourne autour du…', 'Soleil', [' nuage', 'volcan', 'ballon']],
        ['Que voit-on quand il pleut ET qu’il y a du soleil ?', 'Un arc-en-ciel', ['Une éclipse', 'De la neige']],
        ['Comment s’appelle le bébé du chat ?', 'Le chaton', ['Le chiot', 'Le poulain', 'L’agneau']],
        ['Comment s’appelle le bébé du chien ?', 'Le chiot', ['Le chaton', 'Le poussin', 'Le veau']]
      ];
      qs.forEach(([p, ok, ds], i) => out.push(makeChoice(`xgs_dec_${i}`, 'Découverte', p, ok, ds.map(s => s.trim()))));
    } else if (subject === 'logique') {
      // 14 devinettes
      const rids = [
        ['J’ai 4 pattes, j’aboie et je remue la queue. Qui suis-je ?', 'Le chien', ['Le chat', 'La poule', 'Le serpent']],
        ['Je suis jaune, courbée, et les singes m’adorent. Qui suis-je ?', 'La banane', ['La pomme', 'La fraise', 'La carotte']],
        ['J’ai une trompe et de grandes oreilles. Qui suis-je ?', 'L’éléphant', ['La girafe', 'Le lion', 'Le zèbre']],
        ['Je brille la nuit dans le ciel mais je ne suis pas le soleil. Qui suis-je ?', 'La lune', ['La mer', 'Le nuage', 'La fleur']],
        ['J’ai deux aiguilles et je donne l’heure. Qui suis-je ?', 'Une horloge', ['Un livre', 'Une assiette', 'Une brosse']],
        ['On m’ouvre quand il pleut pour ne pas se mouiller. Qui suis-je ?', 'Un parapluie', ['Un ballon', 'Une valise', 'Une chaussure']],
        ['Je roule sur des rails et je fais « Tchou-tchou ! ». Qui suis-je ?', 'Le train', ['Le bateau', 'L’avion', 'La moto']],
        ['Je suis orange et les lapins me croquent. Qui suis-je ?', 'La carotte', ['La tomate', 'La poire', 'Le raisin']],
        ['J’ai un cou très long pour manger les feuilles en haut des arbres.', 'La girafe', ['Le crocodile', 'Le pingouin', 'Le canard']],
        ['Je suis rayé noir et blanc comme un cheval en pyjama.', 'Le zèbre', ['Le renard', 'Le lion', 'L’ours']],
        ['Je porte ma maison sur mon dos et j’avance très lentement.', 'L’escargot', ['Le lièvre', 'Le cheval', 'L’oiseau']],
        ['Je suis blanc, très froid, et je tombe en hiver.', 'La neige', ['La pluie', 'Le sable', 'La feuille']],
        ['Je donne du miel et je fais « Bzzz ! ». Qui suis-je ?', 'L’abeille', ['La coccinelle', 'La fourmi', 'Le papillon']],
        ['On me souffle dessus le jour de son anniversaire.', 'Les bougies', ['Les livres', 'Les chaussures', 'Les clés']]
      ];
      rids.forEach(([p, ok, ds], i) => out.push(makeChoice(`xgs_rid_${i}`, 'Devinette', p, ok, ds, { hint: 'Lis bien chaque indice de la devinette.' })));
      // 12 suites logiques
      const seqs = [
        [['🌙', '☀️', '⭐', '🌙', '☀️', '?'], '⭐', ['🌙', '☀️', '☁️']],
        [['🟥', '🟧', '🟨', '🟥', '🟧', '?'], '🟨', ['🟥', '🟩', '🟦']],
        [['A', 'B', 'C', 'A', 'B', '?'], 'C', ['A', 'D', 'E']],
        [['🐱', '🐱', '🐶', '🐱', '🐱', '?'], '🐶', ['🐱', '🐰', '🐻']],
        [['1', '3', '5', '?'], '7', ['6', '8', '9']],
        [['●', '●', '▲', '▲', '●', '●', '?'], '▲', ['●', '■', '★']],
        [['Lundi', 'Mardi', 'Mercredi', '?'], 'Jeudi', ['Vendredi', 'Dimanche', 'Samedi']],
        [['Printemps', 'Été', 'Automne', '?'], 'Hiver', ['Mars', 'Juillet', 'Matin']],
        [['🍎', '🍐', '🍌', '🍎', '🍐', '?'], '🍌', ['🍎', '🍓', '🍋']],
        [['2', '4', '6', '?'], '8', ['7', '9', '10']],
        [['🚀', '⭐', '🚀', '⭐', '?'], '🚀', ['⭐', '🌙', '☀️']],
        [['🐟', '🐟', '🐢', '🐟', '🐟', '?'], '🐢', ['🐟', '🦀', '🐙']]
      ];
      seqs.forEach(([s, ok, ds], i) => out.push(makeSeq(`xgs_seq_${i}`, 'Suite logique', 'Trouve l’élément manquant !', s, ok, ds)));
      // 6 memory
      const mems = [
        ['Animaux & Bébés', [[{ text: 'Chat' }, { text: 'Chaton' }], [{ text: 'Chien' }, { text: 'Chiot' }], [{ text: 'Poule' }, { text: 'Poussin' }], [{ text: 'Mouton' }, { text: 'Agneau' }]]],
        ['Compléments à 10', [[{ text: '1' }, { text: '9' }], [{ text: '2' }, { text: '8' }], [{ text: '3' }, { text: '7' }], [{ text: '4' }, { text: '6' }]]],
        ['Rimes', [[{ text: 'Chapeau' }, { text: 'Bateau' }], [{ text: 'Lapin' }, { text: 'Sapin' }], [{ text: 'Souris' }, { text: 'Radis' }], [{ text: 'Poule' }, { text: 'Boule' }]]],
        ['Saisons', [[{ text: '🌸', big: true }, { text: 'Printemps' }], [{ text: '☀️', big: true }, { text: 'Été' }], [{ text: '🍂', big: true }, { text: 'Automne' }], [{ text: '❄️', big: true }, { text: 'Hiver' }]]],
        ['Contraires', [[{ text: 'Grand' }, { text: 'Petit' }], [{ text: 'Chaud' }, { text: 'Froid' }], [{ text: 'Jour' }, { text: 'Nuit' }], [{ text: 'Haut' }, { text: 'Bas' }]]],
        ['Chiffres & Mots', [[{ text: '1', big: true }, { text: 'un' }], [{ text: '2', big: true }, { text: 'deux' }], [{ text: '3', big: true }, { text: 'trois' }], [{ text: '4', big: true }, { text: 'quatre' }]]]
      ];
      mems.forEach(([lbl, prs], i) => out.push(makeMem(`xgs_mem_${i}`, 'Memory', `Retrouve les paires : ${lbl} !`, prs.map(x => ({ a: x[0], b: x[1] })), 4)));
    }
    return out;
  }

  window.Adilou.Content.BankExtraMaternelle = {
    getPool(level, subject) {
      if (level === 'PS') return extraPS(subject);
      if (level === 'MS') return extraMS(subject);
      if (level === 'GS') return extraGS(subject);
      return [];
    }
  };
})();
