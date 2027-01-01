window.Adilou = window.Adilou || {};

window.Adilou.LabCyber = {
  tab: 'bugs', // 'bugs' | 'crypto' | 'network'
  container: null,
  pktRafId: null,
  pktAnim: null,

  WORDS: ['CHAT', 'LUNE', 'ROBOT', 'FUSEE', 'CODE', 'SOLEIL', 'ETOILE', 'PLANETE', 'GALAXIE', 'ATOME', 'PIXEL', 'LASER'],

  NET_NODES: {
    PC: { x: 55, y: 150, label: '💻 PC' },
    R1: { x: 185, y: 65, label: 'R1' },
    R2: { x: 185, y: 235, label: 'R2' },
    R3: { x: 325, y: 150, label: 'R3' },
    R4: { x: 445, y: 65, label: 'R4' },
    R5: { x: 445, y: 235, label: 'R5' },
    SRV: { x: 580, y: 150, label: '🌐 Serveur' }
  },

  bugState: { tier: null, missionNum: 1, customSeed: null, mission: null, step: 0, solved: false, msg: 'Clique ⏭️ Pas-à-pas pour repérer le bug !' },
  cryptoState: { tier: null, missionNum: 1, customSeed: null, mission: null, byte: [0, 1, 0, 0, 0, 0, 0, 1], caesarText: 'ADILOU', caesarShift: 3, xorText: 'CODE', xorKey: 42, bruteShow: false, ans: '', unlocked: false },
  netState: { tier: null, missionNum: 1, customSeed: null, mission: null, path: ['PC'], tls: false, eraseMode: false, lastSpyAlert: '', msg: 'Clique les routeurs pour tracer PC → SRV !' },

  getTier() { return window.Adilou.Lab?.getTier() || 'gs_cp'; },
  stop() { if (this.pktRafId) { cancelAnimationFrame(this.pktRafId); this.pktRafId = null; } },

  caesar(str, shift) {
    const s = ((shift % 26) + 26) % 26;
    return str.toUpperCase().replace(/[A-Z]/g, ch => String.fromCharCode(65 + ((ch.charCodeAt(0) - 65 + s) % 26)));
  },
  xorHex(str, key) {
    return Array.from(str).map(ch => (ch.charCodeAt(0) ^ key).toString(16).padStart(2, '0').toUpperCase()).join(' ');
  },

  // ---------------- PROCEDURAL GENERATORS ----------------
  generateBugMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `cyb_bug_r_${customSeed}` : `cyb_bug_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `cyb_bug_${tier}_rand_${customSeed % 99999}` : `cyb_bug_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `Bug ${num}/10`;
    const templates = tier === 'gs_cp' || tier === 'ce1_ce2' ? [0, 1] : tier === 'cm1_cm2' ? [0, 1, 2] : [2, 3, 4, 5];
    const kind = templates[num % templates.length];
    const bugThemes = [
      'Capteur de sécurité', 'Serveur d’école', 'Portail automatique', 'Borne météo',
      'Calculateur de note', 'Filtre anti-spam', 'Robot de livraison', 'Alarme de salle',
      'Console de jeu', 'Contrôle d’accès'
    ];
    const themeTag = bugThemes[(num - 1) % bugThemes.length];

    if (kind === 0) {
      const n = rng.int(3, 6);
      const expected = (n * (n + 1)) / 2;
      const got = expected - n;
      return {
        id, tier, num, scene: '🚀', title: `${numLbl} · ${themeTag} : 1 nombre en trop / en moins`,
        desc: `La fusée doit compter de 1 à ${n} inclus (somme ${expected}), mais s’arrête à ${n - 1} (${got}) !`,
        story: `La fusée rate son compte à rebours car la boucle oublie le dernier nombre ${n} !`,
        steps: ['Avance en ⏭️ Pas-à-pas', 'Repère le signe < à la ligne 2', 'Choisis le bon correctif à droite !'],
        hints: [
          `Regarde la ligne 2 : "i < ${n}" s’arrête à ${n - 1}.`,
          `Il faut inclure ${n} avec "<=" : for (let i = 1; i <= ${n}; i++) {`
        ],
        lines: [`let total = 0;`, `for (let i = 1; i < ${n}; i++) {`, `  total += i;`, `}`, `return total;`],
        bugLine: 1,
        fixes: rng.shuffle([
          { label: `for (let i = 1; i <= ${n}; i++) {`, ok: true },
          { label: `for (let i = 0; i < ${n}; i++) {`, ok: false },
          { label: `total = ${n};`, ok: false }
        ]),
        trace: [
          { line: 0, vars: `total = 0` },
          { line: 1, vars: `i = 1 (1 < ${n} ✔)` },
          { line: 2, vars: `total = 1` },
          { line: 1, vars: `i = ${n} (${n} < ${n} ✘ STOP !)` },
          { line: 4, vars: `retour = ${got} (attendu : ${expected})` }
        ]
      };
    }
    if (kind === 1) {
      const thresh = rng.int(110, 140);
      const testH = thresh + 15;
      return {
        id, tier, num, scene: '🎢', title: `${numLbl} · ${themeTag} : Condition inversée`,
        desc: `Le manège est autorisé dès ${thresh} cm (≥ ${thresh}), mais bloque les grands !`,
        story: `Le portique du manège refuse ${testH} cm alors qu’il faudrait l’autoriser dès ${thresh} cm !`,
        steps: ['Avance en ⏭️ Pas-à-pas', 'Observe la comparaison ligne 2', 'Choisis le bon symbole !'],
        hints: [
          `À la ligne 2, "<=" veut dire "plus petit ou égal", donc tout est inversé.`,
          `Pour autoriser à partir de ${thresh} cm, il faut : if (taille >= ${thresh}) {`
        ],
        lines: [`function acces(taille) {`, `  if (taille <= ${thresh}) {`, `    return "Autorisé";`, `  }`, `  return "Refusé";`, `}`],
        bugLine: 1,
        fixes: rng.shuffle([
          { label: `  if (taille >= ${thresh}) {`, ok: true },
          { label: `  if (taille == ${thresh}) {`, ok: false },
          { label: `  if (taille < ${thresh - 20}) {`, ok: false }
        ]),
        trace: [
          { line: 0, vars: `taille = ${testH}` },
          { line: 1, vars: `${testH} <= ${thresh} → false !` },
          { line: 4, vars: `retour = "Refusé" (attendu : Autorisé)` }
        ]
      };
    }
    if (kind === 2) {
      const a = rng.int(2, 9), b = rng.int(2, 9), c = rng.int(2, 9);
      return {
        id, tier, num, scene: '🧮', title: `${numLbl} · ${themeTag} : Variable écrasée`,
        desc: `La somme de [${a}, ${b}, ${c}] perd les nombres précédents à chaque tour de boucle !`,
        story: `La calculatrice oublie toujours le résultat précédent pendant qu’elle additionne [${a}, ${b}, ${c}] !`,
        steps: ['Avance en ⏭️ Pas-à-pas', 'Regarde total redevenir 0 à chaque tour', 'Choisis le bon correctif !'],
        hints: [
          `La ligne "let total = 0;" est à l’intérieur de la boucle for, donc elle efface total à chaque tour.`,
          `Il faut déplacer "let total = 0;" AVANT la boucle.`
        ],
        lines: [`function somme(liste) {`, `  for (const x of liste) {`, `    let total = 0;`, `    total += x;`, `  }`, `  return total;`, `}`],
        bugLine: 2,
        fixes: rng.shuffle([
          { label: 'Déplacer "let total = 0;" AVANT la boucle', ok: true },
          { label: 'Mettre "total = 1;" dans la boucle', ok: false },
          { label: 'Remplacer "+=" par "="', ok: false }
        ]),
        trace: [
          { line: 1, vars: `liste = [${a}, ${b}, ${c}], x = ${a}` },
          { line: 2, vars: `total = 0 (écrasé !)` },
          { line: 3, vars: `total = ${a}` },
          { line: 1, vars: `x = ${b}` },
          { line: 2, vars: `total = 0 (${a} perdu !)` }
        ]
      };
    }
    if (kind === 3) {
      return {
        id, tier, num, scene: '🔐', title: `${numLbl} · ${themeTag} : ET (&&) vs OU (||)`,
        desc: `Le coffre doit s’ouvrir SEULEMENT avec la clé ET le code secret !`,
        story: `Faille de sécurité ! Le coffre s’ouvre même quand on n’a que la clé sans le code secret.`,
        steps: ['Regarde la trace pas-à-pas', 'Repère "||" à la ligne 2', 'Remplace par l’opérateur ET !'],
        hints: [
          `En JavaScript, "||" signifie OU (un seul suffit). Pour exiger les deux, il faut ET.`,
          `Choisis : if (aCle && aCode) {`
        ],
        lines: [`function ouvrir(aCle, aCode) {`, `  if (aCle || aCode) {`, `    return true;`, `  }`, `  return false;`, `}`],
        bugLine: 1,
        fixes: rng.shuffle([
          { label: '  if (aCle && aCode) {', ok: true },
          { label: '  if (!aCle || !aCode) {', ok: false },
          { label: '  if (aCle != aCode) {', ok: false }
        ]),
        trace: [
          { line: 0, vars: 'aCle = true, aCode = false' },
          { line: 1, vars: 'true || false → true (faille !)' },
          { line: 2, vars: 'retour = true (attendu : false)' }
        ]
      };
    }
    if (kind === 4) {
      const n = rng.int(2, 6) * 2;
      return {
        id, tier, num, scene: '⚡', title: `${numLbl} · ${themeTag} : Filtre pair (%)`,
        desc: `estPair(${n}) doit renvoyer true quand le reste de la division par 2 vaut 0 !`,
        story: `Le trieur de nombres pairs renvoie false pour ${n} ! Trouve le bon reste de division.`,
        steps: ['Observe la ligne 2', 'Calcule le reste de ' + n + ' ÷ 2', 'Choisis la bonne condition !'],
        hints: [
          `Un nombre pair divisé par 2 a toujours un reste égal à 0 (jamais 1).`,
          `Choisis : return (n % 2 === 0);`
        ],
        lines: [`function estPair(n) {`, `  return (n % 2 === 1);`, `}`],
        bugLine: 1,
        fixes: rng.shuffle([
          { label: '  return (n % 2 === 0);', ok: true },
          { label: '  return (n / 2 === 0);', ok: false },
          { label: '  return (n % 3 === 0);', ok: false }
        ]),
        trace: [
          { line: 0, vars: `n = ${n}` },
          { line: 1, vars: `${n} % 2 = 0 → 0 === 1 → false !` }
        ]
      };
    }
    const v1 = -rng.int(6, 15), v2 = -rng.int(1, 5), v3 = -rng.int(10, 20);
    return {
      id, tier, num, scene: '🌡️', title: `${numLbl} · ${themeTag} : Max négatif`,
      desc: `maxListe([${v1}, ${v2}, ${v3}]) renvoie 0 au lieu de ${v2} !`,
      story: `En hiver il fait tout le temps sous zéro, mais la station météo annonce 0°C au lieu du vrai maximum ${v2}°C !`,
      steps: ['Observe max = 0 ligne 2', 'Compare avec les températures négatives', 'Initialise max avec le 1er élément !'],
      hints: [
        `Comme 0 est plus grand que ${v1}, ${v2} et ${v3}, max ne change jamais !`,
        `Il faut partir du premier élément de la liste : let max = liste[0];`
      ],
      lines: [`function maxListe(liste) {`, `  let max = 0;`, `  for (const x of liste) {`, `    if (x > max) max = x;`, `  }`, `  return max;`, `}`],
      bugLine: 1,
      fixes: rng.shuffle([
        { label: '  let max = liste[0];', ok: true },
        { label: '  let max = 100;', ok: false },
        { label: '  if (x < max) max = x;', ok: false }
      ]),
      trace: [
        { line: 0, vars: `liste = [${v1}, ${v2}, ${v3}]` },
        { line: 1, vars: 'max = 0 (piège !)' },
        { line: 3, vars: `${v2} > 0 → false` },
        { line: 5, vars: `retour = 0 (attendu : ${v2})` }
      ]
    };
  },

  generateCryptoMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `cyb_cry_r_${customSeed}` : `cyb_cry_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `cyb_cry_${tier}_rand_${customSeed % 99999}` : `cyb_cry_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `Crypto ${num}/10`;
    const kind = num % 3;

    if (kind === 1) {
      const code = rng.int(65, tier === 'gs_cp' ? 70 : 90);
      const bin = code.toString(2).padStart(8, '0');
      const ans = String.fromCharCode(code);
      return {
        id, tier, num, kind: 'binary',
        prompt: `Quelle lettre ASCII correspond à <code>${bin}</code> ?`,
        hint: `Clique les bits pour former ${code} dans le convertisseur.`,
        story: `Un message binaire arrive de la station spatiale : traduis les 8 bits <code>${bin}</code> en une lettre !`,
        steps: ['Clique les mêmes bits (0/1) dans le convertisseur', 'Lis la lettre ASCII qui s’affiche', 'Écris la lettre et clique OK !'],
        hints: [`Recopie exactement les 8 bits ${bin} dans le convertisseur en haut à gauche.`, `La valeur décimale est ${code}, ce qui donne la lettre "${ans}" !`],
        answer: ans, title: `${numLbl} · Binaire ASCII`
      };
    }
    if (kind === 2) {
      const word = rng.pick(this.WORDS.filter(w => tier === 'gs_cp' ? w.length <= 4 : true));
      const shift = rng.int(1, tier === 'gs_cp' ? 3 : 9);
      const cipher = this.caesar(word, shift);
      return {
        id, tier, num, kind: 'caesar', shift, cipher,
        prompt: `Décode le message César <code>${cipher}</code> (décalage +${shift} appliqué) :`,
        hint: `Tourne la roue de César sur −${shift} ou teste la force brute !`,
        story: `Casse le code secret <code>${cipher}</code> ! Chaque lettre a été décalée de +${shift} dans l’alphabet.`,
        steps: [`Tape ${cipher} dans la Roue de César`, `Recule de ${shift} (ou clique ⚡ Force Brute)`, 'Entre le mot en clair et clique OK !'],
        hints: [`La 1re lettre "${cipher[0]}" reculée de ${shift} donne "${word[0]}".`, `Clique ⚡ Force Brute après avoir tapé ${cipher} dans la case : le mot commence par "${word.slice(0, 2)}".`],
        answer: word, title: `${numLbl} · Roue de César (+${shift})`
      };
    }
    const base = rng.int(10, 90);
    const key = rng.int(1, 15);
    const enc = base ^ key;
    return {
      id, tier, num, kind: 'xor',
      prompt: `XOR réversible : si <code>${base} ^ ${key} = ${enc}</code>, combien vaut <code>${enc} ^ ${key}</code> ?`,
      hint: 'Appliquer XOR deux fois redonne exactement le nombre de départ !',
      story: `Découvre le super-pouvoir du XOR : il chiffre et déchiffre avec la même clé !`,
      steps: ['Observe l’opération de chiffrement', 'Applique le même XOR à l’envers', 'Écris le nombre secret et clique OK !'],
      hints: [`XOR est son propre inverse : (A ^ K) ^ K = A.`, `Tu as juste à retrouver le nombre de départ avant "^ ${key}" : ${base} !`],
      answer: String(base), title: `${numLbl} · Masque XOR`
    };
  },

  shortestPathInfo(edges, allowSpy = true) {
    const dist = {}, prev = {};
    const nodes = Object.keys(this.NET_NODES);
    nodes.forEach(n => { dist[n] = Infinity; prev[n] = null; }); dist.PC = 0;
    const vis = new Set();
    while (vis.size < nodes.length) {
      let u = null, best = Infinity;
      nodes.forEach(n => { if (!vis.has(n) && dist[n] < best) { best = dist[n]; u = n; } });
      if (!u) break;
      vis.add(u);
      edges.forEach(e => {
        if (e.down) return;
        if (!allowSpy && e.spy) return;
        const v = e.a === u ? e.b : e.b === u ? e.a : null;
        if (v && dist[u] + e.ms < dist[v]) { dist[v] = dist[u] + e.ms; prev[v] = u; }
      });
    }
    const path = [];
    if (dist.SRV < Infinity) {
      let cur = 'SRV';
      while (cur) { path.unshift(cur); cur = prev[cur]; }
    }
    return { ms: dist.SRV, path };
  },

  shortestPathMs(edges, allowSpy = true) {
    return this.shortestPathInfo(edges, allowSpy).ms;
  },

  generateNetMission(tier, num, customSeed = null) {
    const seedStr = customSeed !== null ? `cyb_net_r_${customSeed}` : `cyb_net_${tier}_${num}`;
    const rng = window.Adilou.Lab.makeRng(seedStr);
    const id = customSeed !== null ? `cyb_net_${tier}_rand_${customSeed % 99999}` : `cyb_net_${tier}_${num}`;
    const numLbl = customSeed !== null ? '🎲 Aléatoire' : `Réseau ${num}/10`;
    const basePairs = [
      ['PC', 'R1'], ['PC', 'R2'], ['R1', 'R3'], ['R2', 'R3'],
      ['R1', 'R4'], ['R3', 'R4'], ['R3', 'R5'], ['R4', 'SRV'], ['R5', 'SRV']
    ];
    let edges = [];
    let best = Infinity;
    for (let att = 0; att < 15; att++) {
      edges = basePairs.map(([a, b]) => ({ a, b, ms: rng.int(4, 22), down: false, spy: false }));
      if (tier !== 'gs_cp' && num % 2 === 0) {
        edges[rng.pick([2, 4, 6])].down = true;
      }
      if (['cm1_cm2', '6e_5e', '4e_3e'].includes(tier) && num % 3 === 0) {
        edges[2].spy = true; edges[5].spy = true; edges[6].spy = true;
      }
      best = this.shortestPathMs(edges, true);
      if (best < Infinity) break;
    }
    const info = this.shortestPathInfo(edges, true);
    const slack = tier === 'gs_cp' ? 14 : tier === 'ce1_ce2' ? 8 : 4;
    const maxMs = best + slack;
    const hasSpy = edges.some(e => e.spy);
    const hasDown = edges.some(e => e.down);
    const routeHint = info.path.length >= 2 ? info.path.join(' → ') : 'PC → SRV';
    return {
      id, tier, num, edges, maxMs, bestPath: info.path,
      title: `${numLbl} · Routage ≤ ${maxMs} ms`,
      desc: `Trace le chemin PC → SRV en ≤ ${maxMs} ms${hasDown ? ' en contournant les ❌ pannes' : ''}${hasSpy ? ' et active 🔒 TLS si tu passes par un espion 🕵️' : ''} !`,
      story: `Envoie 3 paquets TCP de PC jusqu’au serveur 🌐 SRV en moins de ${maxMs} ms${hasDown ? ' sans passer par les câbles coupés ❌' : ''}${hasSpy ? ' et protège-les contre les espions 🕵️' : ''} !`,
      steps: ['Clique les routeurs reliés de PC à SRV', hasSpy ? 'Active 🔒 TLS si une liaison a 🕵️' : 'Vise la latence la plus petite', 'Clique 📨 Envoyer 3 paquets TCP !'],
      hints: [
        `Additionne les millisecondes (ms) sur chaque câble${hasDown ? ' et contourne les ❌ rouges' : ''}${hasSpy ? '. Si tu passes par 🕵️, active le bouton 🔒 TLS !' : '.'}`,
        `Chemin optimal trouvé (${info.ms} ms) : ${routeHint}${hasSpy ? ' (+ active 🔒 TLS !)' : ''}.`
      ]
    };
  },

  ensureTierInitialized(tier = null) {
    const t = tier || this.getTier();
    if (this.bugState.tier !== t || !this.bugState.mission) {
      this.bugState.tier = t; this.bugState.missionNum = 1; this.bugState.customSeed = null;
      this.bugState.mission = this.generateBugMission(t, 1); this.bugState.step = 0; this.bugState.solved = false;
    }
    if (this.cryptoState.tier !== t || !this.cryptoState.mission) {
      this.cryptoState.tier = t; this.cryptoState.missionNum = 1; this.cryptoState.customSeed = null;
      this.cryptoState.mission = this.generateCryptoMission(t, 1); this.cryptoState.unlocked = false; this.cryptoState.ans = '';
    }
    if (this.netState.tier !== t || !this.netState.mission) {
      this.netState.tier = t; this.netState.missionNum = 1; this.netState.customSeed = null;
      this.netState.mission = this.generateNetMission(t, 1); this.netState.path = ['PC']; this.netState.tls = false;
    }
  },

  onTierChange(tierId) { this.stop(); this.ensureTierInitialized(tierId); },
  mount(container) { this.stop(); this.container = container; this.ensureTierInitialized(this.getTier()); this.render(); },

  award(missionId, msg) {
    const res = window.Adilou.Storage.completeLabMission(missionId, 'cyber', 20, 1);
    window.Adilou.Audio?.playFanfare();
    window.Adilou.App?.launchConfetti();
    window.Adilou.App?.updateHUD(true);
    window.Adilou.Lab?.updateStationBadge('cyber');
    window.Adilou.App?.toast(res.isFirstTime ? `${msg} +${res.stars} ⭐ +${res.coins} ☀️` : `${msg} (entraînement)`);
  },

  render() {
    this.stop();
    const c = this.container; if (!c) return;
    let body = '';
    if (this.tab === 'bugs') body = this.renderBugsHtml();
    else if (this.tab === 'crypto') body = this.renderCryptoHtml();
    else body = this.renderNetHtml();

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div>
            <h3>🔐 Chasse aux Bugs &amp; Mission Cyber</h3>
            <p class="lab-station-desc">30 missions par palier (10 Bugs + 10 Crypto + 10 Réseau) avec roue de César SVG et paquets TCP animés !</p>
          </div>
          <div class="lab-subtabs">
            <button type="button" class="lab-subtab ${this.tab === 'bugs' ? 'active' : ''}" data-ctab="bugs">🐛 Bugs (10)</button>
            <button type="button" class="lab-subtab ${this.tab === 'crypto' ? 'active' : ''}" data-ctab="crypto">🔐 Crypto (10)</button>
            <button type="button" class="lab-subtab ${this.tab === 'network' ? 'active' : ''}" data-ctab="network">🌐 Réseau (10)</button>
          </div>
        </div>
        ${body}
      </div>
    `;
    c.querySelectorAll('[data-ctab]').forEach(b => b.addEventListener('click', () => { this.tab = b.dataset.ctab; this.render(); }));
    if (this.tab === 'bugs') this.bindBugs();
    else if (this.tab === 'crypto') this.bindCrypto();
    else this.bindNet();
  },

  renderBugsHtml() {
    const st = this.bugState, b = st.mission;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const curTrace = b.trace[st.step] || b.trace[0];
    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1; const done = completed.includes(`cyb_bug_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Bug ${n}/10</option>`;
    }).join('');
    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: b.id, emoji: b.scene, title: b.title,
        realLife: window.Adilou.Lab.REAL_LIFE.cyber,
        story: b.story || b.desc, steps: b.steps || [], hints: b.hints || [],
        done: completed.includes(b.id), rewardCoins: 20, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="bug-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="bug-rand-btn">🎲 Aléatoire</button>
          </div>
          <div class="bug-code-box">
            ${b.lines.map((ln, i) => `<div class="bug-line ${i === curTrace.line ? 'active' : ''}"><span class="ln-no">${i + 1}</span><code>${ln.replace(/</g, '&lt;')}</code></div>`).join('')}
          </div>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-blue" id="bug-step-btn">⏭️ Pas-à-pas (${st.step + 1}/${b.trace.length})</button>
            <button type="button" class="btn btn-cream" id="bug-reset-btn">🔄 Début</button>
          </div>
          <div class="lab-inspector-box"><strong>🔍 Variables :</strong> <code>${curTrace.vars}</code></div>
          <div class="cyb-bug-explain">💡 <strong>En français :</strong> ${b.lines[curTrace.line]?.includes('<=') ? 'On compare si c’est plus petit ou égal.' : b.lines[curTrace.line]?.includes('for ') ? 'Boucle qui répète les lignes suivantes plusieurs fois.' : b.lines[curTrace.line]?.includes('total = 0') ? 'Attention : on remet le compteur à 0 !' : b.lines[curTrace.line]?.includes('||') ? 'Ici "||" veut dire OU (un seul suffit).' : b.lines[curTrace.line]?.includes('% 2') ? '"% 2" regarde le reste quand on divise par 2.' : 'On regarde le résultat calculé par le programme.'}</div>
        </div>
        <div class="lab-side-col">
          <div class="bug-scene-box ${st.solved ? 'launched' : 'shaking'}">
            <span class="bug-scene-emoji">${b.scene}</span>
            <strong>${st.solved ? '✅ Système réparé & opérationnel !' : '⚠️ Anomalie détectée…'}</strong>
          </div>
          <div class="lab-code-panel">
            <div class="lab-panel-label">🛠️ Choisis le bon correctif (ligne ${b.bugLine + 1}) :</div>
            <div class="bug-fixes-list">
              ${b.fixes.map((f, i) => `<button type="button" class="bug-fix-btn" data-fix="${i}"><code>${f.label}</code></button>`).join('')}
            </div>
            <div class="lab-status-bar" style="margin-top:10px;">${st.msg}</div>
          </div>
        </div>
      </div>
    `;
  },

  bindBugs() {
    const c = this.container, st = this.bugState;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.desc, hints: st.mission.hints || [] });
    c.querySelector('#bug-sel')?.addEventListener('change', (e) => {
      st.missionNum = Number(e.target.value); st.customSeed = null;
      st.mission = this.generateBugMission(st.tier, st.missionNum); st.step = 0; st.solved = false; st.msg = 'Avance pas-à-pas !'; this.render();
    });
    c.querySelector('#bug-rand-btn')?.addEventListener('click', () => {
      st.customSeed = Date.now() & 0xffffff; st.mission = this.generateBugMission(st.tier, 1, st.customSeed); st.step = 0; st.solved = false; this.render();
    });
    c.querySelector('#bug-step-btn')?.addEventListener('click', () => { st.step = (st.step + 1) % st.mission.trace.length; this.render(); });
    c.querySelector('#bug-reset-btn')?.addEventListener('click', () => { st.step = 0; this.render(); });
    c.querySelectorAll('[data-fix]').forEach(btn => btn.addEventListener('click', () => {
      if (st.mission.fixes[Number(btn.dataset.fix)].ok) {
        st.solved = true; st.msg = '✅ 3/3 tests unitaires passés !'; this.award(st.mission.id, '🐛 Bug éliminé !'); this.render();
      } else { window.Adilou.Audio?.playError(); st.msg = '❌ Un test échoue encore. Regarde le débogueur !'; this.render(); }
    }));
  },

  renderCaesarWheelSVG(shift) {
    const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const outer = Array.from(alpha).map((ch, i) => {
      const a = (i / 26) * Math.PI * 2 - Math.PI / 2;
      return `<text x="${80 + Math.cos(a) * 62}" y="${80 + Math.sin(a) * 62 + 3}" text-anchor="middle" fill="#cbd5e1" font-size="8" font-weight="bold">${ch}</text>`;
    }).join('');
    const inner = Array.from(alpha).map((ch, i) => {
      const a = (i / 26) * Math.PI * 2 - Math.PI / 2;
      return `<text x="${80 + Math.cos(a) * 42}" y="${80 + Math.sin(a) * 42 + 3}" text-anchor="middle" fill="#fde047" font-size="7.5" font-weight="bold">${ch}</text>`;
    }).join('');
    const rot = -(shift / 26) * 360;
    return `
      <svg viewBox="0 0 160 160" class="caesar-wheel-svg">
        <circle cx="80" cy="80" r="74" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        ${outer}
        <g transform="rotate(${rot} 80 80)">
          <circle cx="80" cy="80" r="52" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
          ${inner}
        </g>
        <text x="80" y="84" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">+${shift}</text>
      </svg>`;
  },

  renderCryptoHtml() {
    const st = this.cryptoState, m = st.mission;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const val = st.byte.reduce((acc, b, i) => acc + (b ? (1 << (7 - i)) : 0), 0);
    const ch = (val >= 32 && val <= 126) ? String.fromCharCode(val) : '·';
    const cEnc = this.caesar(st.caesarText, st.caesarShift);
    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1; const done = completed.includes(`cyb_cry_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Crypto ${n}/10</option>`;
    }).join('');

    const weightTerms = st.byte.map((b, i) => b ? (1 << (7 - i)) : null).filter(x => x !== null);
    const weightExpr = weightTerms.length ? `${weightTerms.join(' + ')} = ${val}` : '0';

    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: m.id, emoji: '🔐', title: m.title,
        realLife: window.Adilou.Lab.REAL_LIFE.cyber,
        story: m.story || m.prompt, steps: m.steps || [], hints: m.hints || [m.hint],
        done: completed.includes(m.id), rewardCoins: 20, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">1️⃣ Convertisseur Binaire ↔ ASCII</div>
            <div class="bin-row">${st.byte.map((b, i) => `<button type="button" class="bit-btn ${b ? 'on' : ''}" data-cbit="${i}">${b}<small>${1 << (7 - i)}</small></button>`).join('')}</div>
            <div class="lab-muted">Somme des bits à 1 : <strong>${weightExpr}</strong> • ASCII : <strong style="color:#38bdf8;font-size:1.2rem;">${ch}</strong></div>
          </div>
          <div class="lab-code-panel" style="margin-top:8px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
            <div id="cyb-wheel-wrap">${this.renderCaesarWheelSVG(st.caesarShift)}</div>
            <div style="flex:1;min-width:170px;">
              <div class="lab-panel-label">2️⃣ Roue de César interactive</div>
              <input type="text" id="cyb-c-text" class="text-input" style="max-width:160px;padding:6px 10px;font-size:0.9rem;" value="${st.caesarText}">
              <div class="lab-muted">Décalage : <strong id="cyb-c-shift-val">+${st.caesarShift}</strong></div>
              <input type="range" id="cyb-c-shift" min="0" max="25" value="${st.caesarShift}" style="width:100%;">
              <div class="lab-muted">Chiffré : <code id="cyb-c-enc">${cEnc}</code></div>
              <button type="button" class="lab-mini-btn" id="cyb-brute-btn" style="margin-top:4px;">⚡ Tester toutes les clés</button>
              <div id="cyb-brute-wrap">${st.bruteShow ? `<div class="cyb-brute-box">${Array.from({ length: 12 }, (_, i) => `-${i + 1}:${this.caesar(cEnc, -(i + 1))}`).join(' · ')}…</div>` : ''}</div>
            </div>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-toolbar">
            <select id="cry-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="cry-rand-btn">🎲 Aléatoire</button>
          </div>
          <div class="lab-code-panel">
            <div class="bug-scene-box ${st.unlocked ? 'launched' : ''}" style="margin-bottom:8px;">
              <span class="bug-scene-emoji">${st.unlocked ? '🔓' : '🔒'}</span>
              <strong>${m.title}</strong>
            </div>
            <p class="lab-muted">${m.prompt}</p>
            <div class="cyb-ans-row">
              <input id="cyb-ans" class="text-input" placeholder="Ta réponse…" value="${st.ans}">
              <button type="button" class="btn btn-green" id="cyb-check">OK</button>
            </div>
            <div class="lab-muted" style="margin-top:6px;">💡 ${m.hint}</div>
            ${m.kind === 'xor' ? `<div class="lab-analogy-box">🔑 <strong>Comment marche XOR (^) :</strong><br>Si on mélange <code>Message ^ Clé</code> on obtient un nombre brouillé. Si on refait <code>Brouillé ^ même Clé</code>, on retrouve le message de départ !</div>` : ''}
          </div>
        </div>
      </div>
    `;
  },

  syncCaesarLive() {
    const c = this.container, st = this.cryptoState;
    if (!c) return;
    const cEnc = this.caesar(st.caesarText, st.caesarShift);
    const wWrap = c.querySelector('#cyb-wheel-wrap');
    if (wWrap) wWrap.innerHTML = this.renderCaesarWheelSVG(st.caesarShift);
    const sv = c.querySelector('#cyb-c-shift-val');
    if (sv) sv.textContent = `+${st.caesarShift}`;
    const en = c.querySelector('#cyb-c-enc');
    if (en) en.textContent = cEnc;
    const bw = c.querySelector('#cyb-brute-wrap');
    if (bw) bw.innerHTML = st.bruteShow ? `<div class="cyb-brute-box">${Array.from({ length: 12 }, (_, i) => `-${i + 1}:${this.caesar(cEnc, -(i + 1))}`).join(' · ')}…</div>` : '';
  },

  bindCrypto() {
    const c = this.container, st = this.cryptoState;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.prompt, hints: st.mission.hints || [st.mission.hint] });
    c.querySelectorAll('[data-cbit]').forEach(b => b.addEventListener('click', () => { st.byte[Number(b.dataset.cbit)] ^= 1; this.render(); }));
    c.querySelector('#cyb-c-text')?.addEventListener('input', (e) => { st.caesarText = e.target.value; this.syncCaesarLive(); });
    c.querySelector('#cyb-c-shift')?.addEventListener('input', (e) => { st.caesarShift = Number(e.target.value); this.syncCaesarLive(); });
    c.querySelector('#cyb-brute-btn')?.addEventListener('click', () => { st.bruteShow = !st.bruteShow; this.syncCaesarLive(); });
    c.querySelector('#cry-sel')?.addEventListener('change', (e) => {
      st.missionNum = Number(e.target.value); st.customSeed = null;
      st.mission = this.generateCryptoMission(st.tier, st.missionNum); st.ans = ''; st.unlocked = false; this.render();
    });
    c.querySelector('#cry-rand-btn')?.addEventListener('click', () => {
      st.customSeed = Date.now() & 0xffffff; st.mission = this.generateCryptoMission(st.tier, 1, st.customSeed); st.ans = ''; st.unlocked = false; this.render();
    });
    c.querySelector('#cyb-check')?.addEventListener('click', () => {
      st.ans = (c.querySelector('#cyb-ans')?.value || '').trim().toUpperCase();
      if (st.ans === st.mission.answer.toUpperCase()) {
        st.unlocked = true; this.award(st.mission.id, '🔐 Coffre déverrouillé !'); this.render();
      } else { window.Adilou.Audio?.playError(); window.Adilou.App?.toast(`Pas encore ! ${st.mission.hint}`); }
    });
  },

  renderNetHtml() {
    const st = this.netState, m = st.mission;
    const completed = window.Adilou.Storage.getLab().completed || [];
    const edgeUsed = (a, b) => {
      for (let i = 0; i < st.path.length - 1; i++) if ((st.path[i] === a && st.path[i + 1] === b) || (st.path[i] === b && st.path[i + 1] === a)) return true;
      return false;
    };
    let totalMs = 0;
    for (let i = 0; i < st.path.length - 1; i++) {
      const e = m.edges.find(ed => (ed.a === st.path[i] && ed.b === st.path[i + 1]) || (ed.b === st.path[i] && ed.a === st.path[i + 1]));
      if (e) totalMs += e.ms;
    }
    const opts = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1; const done = completed.includes(`cyb_net_${st.tier}_${n}`) ? '✅ ' : '';
      return `<option value="${n}" ${st.customSeed === null && n === st.missionNum ? 'selected' : ''}>${done}Réseau ${n}/10</option>`;
    }).join('');
    const linesSvg = m.edges.map(e => {
      const n1 = this.NET_NODES[e.a], n2 = this.NET_NODES[e.b], used = edgeUsed(e.a, e.b);
      const col = e.down ? '#ef4444' : used ? (st.tls ? '#22c55e' : '#38bdf8') : '#64748b';
      const mx = (n1.x + n2.x) / 2, my = (n1.y + n2.y) / 2;
      return `<line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="${col}" stroke-width="${used ? 6 : 3}" ${e.down ? 'stroke-dasharray="6 6"' : ''}/>
        <rect x="${mx - 22}" y="${my - 10}" width="44" height="20" rx="6" fill="#0f172a"/>
        <text x="${mx}" y="${my + 4}" text-anchor="middle" fill="${e.down ? '#fca5a5' : '#e2e8f0'}" font-size="11" font-weight="bold">${e.down ? '❌' : (e.spy ? '🕵️ ' : '') + e.ms + 'ms'}</text>`;
    }).join('');
    const nodesSvg = Object.entries(this.NET_NODES).map(([id, n]) => {
      const active = st.path.includes(id);
      const canErase = st.eraseMode && active && id !== 'PC';
      const badge = canErase
        ? `<circle cx="${n.x + 19}" cy="${n.y - 19}" r="9" fill="#dc2626" stroke="#fff" stroke-width="1.5"/><text x="${n.x + 19}" y="${n.y - 15.5}" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold">✕</text>`
        : '';
      return `<g class="net-node" data-node="${id}" style="cursor:${canErase ? 'not-allowed' : 'pointer'};"><circle cx="${n.x}" cy="${n.y}" r="26" fill="${active ? '#0284c7' : '#1e293b'}" stroke="${active ? '#7dd3fc' : '#94a3b8'}" stroke-width="3"/><text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">${n.label}</text>${badge}</g>`;
    }).join('');

    return `
      ${window.Adilou.Lab.renderMissionCard({
        missionId: m.id, emoji: '🌐', title: m.title,
        story: m.story || m.desc, steps: m.steps || [], hints: m.hints || [],
        done: completed.includes(m.id), rewardCoins: 20, rewardStars: 1
      })}
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="net-mission-sel" class="lab-select">${opts}</select>
            <button type="button" class="lab-rand-btn" id="net-rand-btn">🎲 Aléatoire</button>
            <button type="button" class="lab-tool-btn ${st.tls ? 'active' : ''}" id="net-tls-btn">${st.tls ? '🔒 Cadenas secret ON' : '🔓 Cadenas secret OFF'}</button>
            <button type="button" class="lab-tool-btn fac-erase-btn ${st.eraseMode ? 'active' : ''}" id="net-erase-btn">${st.eraseMode ? '🗑️ Gomme ON' : '🗑️ Gomme'}</button>
          </div>
          <svg id="net-svg" viewBox="0 0 640 300" style="width:100%;background:#0f172a;border-radius:14px;">${linesSvg}${nodesSvg}<g id="net-packets"></g></svg>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-green" id="net-send-btn">📨 Envoyer 3 messages</button>
            <button type="button" class="btn btn-cream" id="net-reset-btn">🔄 Effacer route</button>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">📡 Route sélectionnée</div>
            <div style="font-weight:800;font-size:1.05rem;">${st.path.join(' → ')}</div>
            <div class="lab-muted">Latence : <strong>${totalMs} ms</strong> (objectif : ≤ ${m.maxMs} ms)</div>
            <div class="lab-muted">Tunnel : <strong>${st.tls ? '🔒 Chiffré (HTTPS/TLS)' : '⚠️ Clair (HTTP)'}</strong></div>
            ${st.lastSpyAlert ? `<div class="cyb-spy-banner ${st.tls ? 'safe' : 'unsafe'}">${st.lastSpyAlert}</div>` : ''}
            <div class="lab-status-bar" style="margin-top:10px;">${st.msg}</div>
          </div>
        </div>
      </div>
    `;
  },

  animatePackets(path, secure, onDone) {
    this.stop();
    const g = this.container?.querySelector('#net-packets');
    if (!g || path.length < 2) { onDone(); return; }
    const start = performance.now();
    const dur = 1500;
    const step = (now) => {
      const t = (now - start) / dur;
      if (t >= 1) { g.innerHTML = ''; this.pktRafId = null; onDone(); return; }
      const segs = path.length - 1;
      let html = '';
      for (let k = 0; k < 3; k++) {
        const u = Math.max(0, Math.min(1, t * 1.35 - k * 0.16));
        const pos = u * segs;
        const idx = Math.min(segs - 1, Math.floor(pos));
        const frac = pos - idx;
        const a = this.NET_NODES[path[idx]], b = this.NET_NODES[path[idx + 1]];
        const x = a.x + (b.x - a.x) * frac, y = a.y + (b.y - a.y) * frac;
        html += `<circle cx="${x}" cy="${y}" r="11" fill="${secure ? '#22c55e' : '#38bdf8'}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="9" fill="#0f172a" font-weight="bold">${k + 1}</text>`;
      }
      g.innerHTML = html;
      this.pktRafId = requestAnimationFrame(step);
    };
    this.pktRafId = requestAnimationFrame(step);
  },

  bindNet() {
    const c = this.container, st = this.netState;
    window.Adilou.Lab.bindMissionCard(c, { missionId: st.mission.id, story: st.mission.story || st.mission.desc, hints: st.mission.hints || [] });
    c.querySelector('#net-mission-sel')?.addEventListener('change', (e) => {
      st.missionNum = Number(e.target.value); st.customSeed = null;
      st.mission = this.generateNetMission(st.tier, st.missionNum); st.path = ['PC']; st.tls = false; st.lastSpyAlert = ''; this.render();
    });
    c.querySelector('#net-rand-btn')?.addEventListener('click', () => {
      st.customSeed = Date.now() & 0xffffff; st.mission = this.generateNetMission(st.tier, 1, st.customSeed); st.path = ['PC']; st.tls = false; st.lastSpyAlert = ''; this.render();
    });
    c.querySelector('#net-tls-btn')?.addEventListener('click', () => { st.tls = !st.tls; this.render(); });
    c.querySelector('#net-erase-btn')?.addEventListener('click', () => {
      st.eraseMode = !st.eraseMode;
      st.msg = st.eraseMode
        ? '🗑️ Gomme ON : clique un routeur de ta route pour couper à partir de là (PC reste fixé).'
        : 'Clique les routeurs pour tracer PC → SRV !';
      window.Adilou.Audio?.playPop();
      this.render();
    });
    c.querySelector('#net-reset-btn')?.addEventListener('click', () => { st.path = ['PC']; st.eraseMode = false; this.render(); });
    c.querySelectorAll('[data-node]').forEach(g => g.addEventListener('click', () => {
      const id = g.dataset.node, last = st.path[st.path.length - 1];
      if (st.eraseMode) {
        const idx = st.path.indexOf(id);
        if (idx > 0) {
          st.path = st.path.slice(0, idx);
          st.msg = `🗑️ Tronçon supprimé ! Route : ${st.path.join(' → ')}`;
          window.Adilou.Audio?.playPop();
          this.render();
        }
        return;
      }
      if (id === last) {
        if (st.path.length > 1) {
          st.path.pop();
          st.msg = `↩️ Dernier saut retiré ! Route : ${st.path.join(' → ')}`;
          window.Adilou.Audio?.playPop();
          this.render();
        }
        return;
      }
      const edge = st.mission.edges.find(ed => (ed.a === last && ed.b === id) || (ed.b === last && ed.a === id));
      if (!edge) { window.Adilou.App?.toast(`Aucun câble entre ${last} et ${id} !`); return; }
      if (edge.down) { window.Adilou.Audio?.playError(); window.Adilou.App?.toast('❌ Câble coupé !'); return; }
      if (!st.path.includes(id)) st.path.push(id);
      this.render();
    }));
    c.querySelector('#net-send-btn')?.addEventListener('click', () => {
      const m = st.mission;
      if (st.path[st.path.length - 1] !== 'SRV') { st.msg = '❌ Ta route doit finir sur SRV !'; this.render(); return; }
      let sum = 0, spied = false;
      for (let i = 0; i < st.path.length - 1; i++) {
        const e = m.edges.find(ed => (ed.a === st.path[i] && ed.b === st.path[i + 1]) || (ed.b === st.path[i] && ed.a === st.path[i + 1]));
        if (e) { sum += e.ms; if (e.spy) spied = true; }
      }
      this.animatePackets(st.path, st.tls, () => {
        if (spied && !st.tls) {
          window.Adilou.Audio?.playError();
          st.lastSpyAlert = '🕵️ Espion : « J’ai lu "SALUT" en clair ! Active 🔒 TLS pour chiffrer ! »';
          st.msg = '🕵️ Espion intercepté ! Active 🔒 TLS.';
          this.render();
          return;
        }
        if (spied && st.tls) {
          st.lastSpyAlert = '🕵️ Espion : « Je ne vois que "██████" ! Ton tunnel TLS protège le message ! »';
        } else {
          st.lastSpyAlert = '';
        }
        if (sum > m.maxMs) { window.Adilou.Audio?.playError(); st.msg = `⏱️ Trop lent (${sum} ms > ${m.maxMs} ms).`; this.render(); return; }
        st.msg = `✅ 3/3 paquets livrés en ${sum} ms${st.tls ? ' sous tunnel TLS 🔒' : ''} !`;
        this.award(m.id, '🌐 Routage réussi !'); this.render();
      });
    });
  }
};
