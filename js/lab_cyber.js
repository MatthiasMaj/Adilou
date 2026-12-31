window.Adilou = window.Adilou || {};

window.Adilou.LabCyber = {
  tab: 'bugs', // 'bugs' | 'crypto' | 'network'
  container: null,

  // ---------------- TAB A: BUG HUNT & STEP DEBUGGER ----------------
  BUGS: [
    {
      id: 'cyb_b1', tier: 'ce1_ce2', title: '1. Erreur d’indice (Off-by-one)',
      desc: 'Cette boucle doit additionner les entiers de 1 à N inclus, mais elle s’arrête trop tôt !',
      lines: [
        'let total = 0;',
        'for (let i = 1; i < n; i++) {',
        '  total += i;',
        '}',
        'return total;'
      ],
      bugLine: 1,
      fixes: [
        { label: 'for (let i = 1; i <= n; i++) {', ok: true },
        { label: 'for (let i = 0; i < n; i++) {', ok: false },
        { label: 'total = n;', ok: false }
      ],
      trace: [
        { line: 0, vars: 'n = 4, total = 0' },
        { line: 1, vars: 'n = 4, i = 1 (1 < 4 ✔)' },
        { line: 2, vars: 'total = 1' },
        { line: 1, vars: 'i = 3 (3 < 4 ✔)' },
        { line: 2, vars: 'total = 6' },
        { line: 1, vars: 'i = 4 (4 < 4 ✘ STOP ! 4 oublié)' },
        { line: 4, vars: 'retour = 6 (attendu : 10 !)' }
      ]
    },
    {
      id: 'cyb_b2', tier: 'cm1_cm2', title: '2. Condition inversée',
      desc: 'Le manège est autorisé dès 120 cm (≥ 120), mais le programme laisse passer les petits !',
      lines: [
        'function accesManege(taille) {',
        '  if (taille <= 120) {',
        '    return "Autorisé";',
        '  }',
        '  return "Refusé";',
        '}'
      ],
      bugLine: 1,
      fixes: [
        { label: '  if (taille >= 120) {', ok: true },
        { label: '  if (taille == 120) {', ok: false },
        { label: '  if (taille < 100) {', ok: false }
      ],
      trace: [
        { line: 0, vars: 'taille = 135' },
        { line: 1, vars: '135 <= 120 → false !' },
        { line: 4, vars: 'retour = "Refusé" (attendu : Autorisé)' }
      ]
    },
    {
      id: 'cyb_b3', tier: 'cm1_cm2', title: '3. Variable remise à 0 dans la boucle',
      desc: 'La somme d’une liste ne garde que le dernier nombre car total est remis à 0 à chaque tour.',
      lines: [
        'function somme(liste) {',
        '  for (const x of liste) {',
        '    let total = 0;',
        '    total += x;',
        '  }',
        '  return total;',
        '}'
      ],
      bugLine: 2,
      fixes: [
        { label: 'Déplacer "let total = 0;" AVANT la boucle for', ok: true },
        { label: 'Mettre "total = 1;" dans la boucle', ok: false },
        { label: 'Supprimer "total += x;"', ok: false }
      ],
      trace: [
        { line: 1, vars: 'liste = [5, 3, 2], x = 5' },
        { line: 2, vars: 'total = 0 (écrasé !)' },
        { line: 3, vars: 'total = 5' },
        { line: 1, vars: 'x = 3' },
        { line: 2, vars: 'total = 0 (5 perdu !)' }
      ]
    },
    {
      id: 'cyb_b4', tier: '6e_5e', title: '4. ET (&&) vs OU (||)',
      desc: 'Le coffre fort doit s’ouvrir SEULEMENT si le joueur a la clé ET le code secret !',
      lines: [
        'function ouvrirCoffre(aCle, aCode) {',
        '  if (aCle || aCode) {',
        '    return true;',
        '  }',
        '  return false;',
        '}'
      ],
      bugLine: 1,
      fixes: [
        { label: '  if (aCle && aCode) {', ok: true },
        { label: '  if (!aCle || !aCode) {', ok: false },
        { label: '  if (aCle != aCode) {', ok: false }
      ],
      trace: [
        { line: 0, vars: 'aCle = true, aCode = false' },
        { line: 1, vars: 'true || false → true (faille sécurité !)' },
        { line: 2, vars: 'retour = true (attendu : false)' }
      ]
    },
    {
      id: 'cyb_b5', tier: '6e_5e', title: '5. Filtre des nombres pairs (%)',
      desc: 'Ce filtre doit renvoyer true pour les nombres PAIRS (reste de division par 2 égal à 0).',
      lines: [
        'function estPair(n) {',
        '  return (n % 2 === 1);',
        '}'
      ],
      bugLine: 1,
      fixes: [
        { label: '  return (n % 2 === 0);', ok: true },
        { label: '  return (n / 2 === 0);', ok: false },
        { label: '  return (n % 3 === 0);', ok: false }
      ],
      trace: [
        { line: 0, vars: 'n = 8' },
        { line: 1, vars: '8 % 2 = 0 → 0 === 1 → false !' }
      ]
    },
    {
      id: 'cyb_b6', tier: '4e_3e', title: '6. Maximum sur températures négatives',
      desc: 'max est initialisé à 0 : ça renvoie 0 au lieu de -3 pour [-8, -3, -12] !',
      lines: [
        'function maxListe(liste) {',
        '  let max = 0;',
        '  for (const x of liste) {',
        '    if (x > max) max = x;',
        '  }',
        '  return max;',
        '}'
      ],
      bugLine: 1,
      fixes: [
        { label: '  let max = liste[0];', ok: true },
        { label: '  let max = 100;', ok: false },
        { label: '  if (x < max) max = x;', ok: false }
      ],
      trace: [
        { line: 0, vars: 'liste = [-8, -3, -12]' },
        { line: 1, vars: 'max = 0 (piège !)' },
        { line: 3, vars: '-3 > 0 → false' },
        { line: 5, vars: 'retour = 0 (attendu : -3)' }
      ]
    }
  ],
  bugState: { idx: 0, step: 0, msg: 'Clique ⏭️ Pas-à-pas pour tracer l’exécution et trouver le bug !' },

  // ---------------- TAB B: CRYPTO & BINARY ----------------
  cryptoState: {
    byte: [0, 1, 0, 0, 0, 0, 0, 1], // 'A' = 65
    caesarText: 'ADILOU',
    caesarShift: 3,
    xorText: 'CODE',
    xorKey: 42,
    dhA: 30, dhB: 210, // hue secrets
    bruteShow: false,
    ans1: '', ans2: '', ans3: ''
  },

  // ---------------- TAB C: NETWORK ROUTING ----------------
  NET_NODES: {
    PC: { x: 55, y: 150, label: '💻 PC' },
    R1: { x: 185, y: 65, label: 'R1' },
    R2: { x: 185, y: 235, label: 'R2' },
    R3: { x: 325, y: 150, label: 'R3' },
    R4: { x: 445, y: 65, label: 'R4' },
    R5: { x: 445, y: 235, label: 'R5' },
    SRV: { x: 580, y: 150, label: '🌐 SRV' }
  },
  NET_MISSIONS: [
    {
      id: 'cyb_n1', tier: 'cm1_cm2', title: '1. Route la plus rapide (Dijkstra)',
      desc: 'Trouve le chemin PC → SRV avec la latence totale la plus faible (≤ 30 ms).',
      edges: [
        { a: 'PC', b: 'R1', ms: 12 }, { a: 'PC', b: 'R2', ms: 20 },
        { a: 'R1', b: 'R3', ms: 8 },  { a: 'R2', b: 'R3', ms: 10 },
        { a: 'R1', b: 'R4', ms: 25 }, { a: 'R3', b: 'R4', ms: 9 },
        { a: 'R3', b: 'R5', ms: 14 }, { a: 'R4', b: 'SRV', ms: 1 },
        { a: 'R5', b: 'SRV', ms: 12 }
      ],
      maxMs: 30,
      requireTls: false
    },
    {
      id: 'cyb_n2', tier: '6e_5e', title: '2. Panne de Câble Sous-Marin',
      desc: 'Deux liaisons sont coupées (❌) ! Contournes-les pour livrer tes 3 paquets TCP.',
      edges: [
        { a: 'PC', b: 'R1', ms: 10 }, { a: 'PC', b: 'R2', ms: 14 },
        { a: 'R1', b: 'R3', ms: 8, down: true }, { a: 'R2', b: 'R3', ms: 12 },
        { a: 'R1', b: 'R4', ms: 18 }, { a: 'R3', b: 'R4', ms: 10 },
        { a: 'R3', b: 'R5', ms: 10, down: true }, { a: 'R4', b: 'SRV', ms: 8 },
        { a: 'R5', b: 'SRV', ms: 10 }
      ],
      maxMs: 60,
      requireTls: false
    },
    {
      id: 'cyb_n3', tier: '4e_3e', title: '3. Passage sous Surveillance (TLS)',
      desc: 'Un espion (🕵️) écoute R3 et R4 ! Active le cadenas 🔒 TLS avant d’envoyer tes paquets.',
      edges: [
        { a: 'PC', b: 'R1', ms: 10 }, { a: 'PC', b: 'R2', ms: 15 },
        { a: 'R1', b: 'R3', ms: 8, spy: true }, { a: 'R2', b: 'R3', ms: 12 },
        { a: 'R3', b: 'R4', ms: 9, spy: true }, { a: 'R4', b: 'SRV', ms: 8 },
        { a: 'R3', b: 'R5', ms: 14, spy: true }, { a: 'R5', b: 'SRV', ms: 12 }
      ],
      maxMs: 55,
      requireTls: true
    }
  ],
  netState: { missionIndex: 0, path: ['PC'], tls: false, msg: 'Clique les routeurs reliés pour tracer ta route de PC jusqu’à SRV.' },

  stop() {},

  mount(container) {
    this.container = container;
    this.render();
  },

  caesar(str, shift) {
    const s = ((shift % 26) + 26) % 26;
    return str.toUpperCase().replace(/[A-Z]/g, ch =>
      String.fromCharCode(65 + ((ch.charCodeAt(0) - 65 + s) % 26))
    );
  },

  xorHex(str, key) {
    return Array.from(str).map(ch => (ch.charCodeAt(0) ^ key).toString(16).padStart(2, '0').toUpperCase()).join(' ');
  },

  award(missionId, msg) {
    const res = window.Adilou.Storage.completeLabMission(missionId, 'cyber', 20, 1);
    window.Adilou.Audio?.playFanfare();
    window.Adilou.App?.launchConfetti();
    window.Adilou.App?.updateHUD(true);
    window.Adilou.App?.toast(res.isFirstTime ? `${msg} +${res.stars} ⭐ +${res.coins} ☀️` : `${msg} (entraînement)`);
  },

  render() {
    const c = this.container;
    if (!c) return;
    let body = '';
    if (this.tab === 'bugs') body = this.renderBugsHtml();
    else if (this.tab === 'crypto') body = this.renderCryptoHtml();
    else body = this.renderNetHtml();

    c.innerHTML = `
      <div class="lab-station-card">
        <div class="lab-station-top">
          <div>
            <h3>🔐 Chasse aux Bugs &amp; Mission Cyber</h3>
            <p class="lab-station-desc">Débogue du code pas-à-pas, casse des codes secrets (binaire, César, XOR, Diffie-Hellman) et protège les paquets sur Internet.</p>
          </div>
          <div class="lab-subtabs">
            <button type="button" class="lab-subtab ${this.tab === 'bugs' ? 'active' : ''}" data-ctab="bugs">🐛 Chasse aux Bugs</button>
            <button type="button" class="lab-subtab ${this.tab === 'crypto' ? 'active' : ''}" data-ctab="crypto">🔐 Cryptographie</button>
            <button type="button" class="lab-subtab ${this.tab === 'network' ? 'active' : ''}" data-ctab="network">🌐 Routage &amp; TLS</button>
          </div>
        </div>
        ${body}
      </div>
    `;
    c.querySelectorAll('[data-ctab]').forEach(b => b.addEventListener('click', () => {
      this.tab = b.dataset.ctab;
      this.render();
    }));

    if (this.tab === 'bugs') this.bindBugs();
    else if (this.tab === 'crypto') this.bindCrypto();
    else this.bindNet();
  },

  renderBugsHtml() {
    const st = this.bugState;
    const b = this.BUGS[st.idx];
    const completed = window.Adilou.Storage.getLab().completed || [];
    const curTrace = b.trace[st.step] || b.trace[0];

    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="bug-sel" class="lab-select">
              ${this.BUGS.map((m, i) => `<option value="${i}" ${i === st.idx ? 'selected' : ''}>${completed.includes(m.id) ? '✅ ' : ''}${m.title} (${m.tier})</option>`).join('')}
            </select>
          </div>
          <p class="lab-muted" style="margin:6px 0;">${b.desc}</p>
          <div class="bug-code-box">
            ${b.lines.map((ln, i) => `<div class="bug-line ${i === curTrace.line ? 'active' : ''}"><span class="ln-no">${i + 1}</span><code>${ln.replace(/</g, '&lt;')}</code></div>`).join('')}
          </div>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-blue" id="bug-step-btn">⏭️ Pas-à-pas (${st.step + 1}/${b.trace.length})</button>
            <button type="button" class="btn btn-cream" id="bug-reset-btn">🔄 Début</button>
          </div>
          <div class="lab-inspector-box"><strong>🔍 Variables :</strong> <code>${curTrace.vars}</code></div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">🛠️ Choisis le bon correctif pour la ligne ${b.bugLine + 1} :</div>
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
    const c = this.container;
    const st = this.bugState;
    c.querySelector('#bug-sel')?.addEventListener('change', (e) => {
      st.idx = Number(e.target.value);
      st.step = 0;
      st.msg = 'Avance pas-à-pas pour repérer l’erreur !';
      this.render();
    });
    c.querySelector('#bug-step-btn')?.addEventListener('click', () => {
      const b = this.BUGS[st.idx];
      st.step = (st.step + 1) % b.trace.length;
      this.render();
    });
    c.querySelector('#bug-reset-btn')?.addEventListener('click', () => {
      st.step = 0;
      this.render();
    });
    c.querySelectorAll('[data-fix]').forEach(btn => btn.addEventListener('click', () => {
      const b = this.BUGS[st.idx];
      const f = b.fixes[Number(btn.dataset.fix)];
      if (f.ok) {
        st.msg = '✅ 3/3 tests unitaires passés ! Bug corrigé.';
        this.award(b.id, '🐛 Bug éliminé !');
        this.render();
      } else {
        window.Adilou.Audio?.playError();
        st.msg = '❌ Un test échoue encore avec ce correctif. Relis le débogueur !';
        this.render();
      }
    }));
  },

  renderCryptoHtml() {
    const st = this.cryptoState;
    const val = st.byte.reduce((acc, b, i) => acc + (b ? (1 << (7 - i)) : 0), 0);
    const ch = (val >= 32 && val <= 126) ? String.fromCharCode(val) : '·';
    const cEnc = this.caesar(st.caesarText, st.caesarShift);
    const xHex = this.xorHex(st.xorText, st.xorKey);
    const completed = window.Adilou.Storage.getLab().completed || [];

    // Visual Diffie-Hellman color mix (public = 120 green)
    const pub = 120;
    const aliceMix = Math.round((pub + st.dhA) / 2);
    const bobMix = Math.round((pub + st.dhB) / 2);
    const shared = Math.round((pub + st.dhA + st.dhB) / 3);

    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">1️⃣ Convertisseur Binaire (1 octet = 8 bits) ↔ ASCII</div>
            <div class="bin-row">
              ${st.byte.map((b, i) => `<button type="button" class="bit-btn ${b ? 'on' : ''}" data-cbit="${i}">${b}<small>${1 << (7 - i)}</small></button>`).join('')}
            </div>
            <div class="lab-muted">Décimal : <strong>${val}</strong> • Lettre ASCII : <strong style="font-size:1.2rem;color:#38bdf8;">${ch}</strong></div>
          </div>

          <div class="lab-code-panel" style="margin-top:8px;">
            <div class="lab-panel-label">2️⃣ Roue de César &amp; Attaque Force Brute</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <input type="text" id="cyb-c-text" class="text-input" style="max-width:160px;padding:6px 10px;font-size:0.95rem;" value="${st.caesarText}">
              <span>Décalage : <strong>+${st.caesarShift}</strong></span>
              <input type="range" id="cyb-c-shift" min="0" max="25" value="${st.caesarShift}">
            </div>
            <div class="lab-muted" style="margin-top:4px;">Chiffré : <code style="font-size:1.05rem;">${cEnc}</code></div>
            <button type="button" class="lab-mini-btn" id="cyb-brute-btn" style="margin-top:6px;">⚡ Attaque Force Brute (25 essais)</button>
            ${st.bruteShow ? `<div class="cyb-brute-box">${Array.from({ length: 12 }, (_, i) => `<span>-${i + 1}: ${this.caesar(cEnc, -(i + 1))}</span>`).join(' • ')}…</div>` : ''}
          </div>

          <div class="lab-code-panel" style="margin-top:8px;">
            <div class="lab-panel-label">3️⃣ Masque XOR &amp; Clé Diffie-Hellman (couleurs)</div>
            <div class="lab-muted">XOR(<code>${st.xorText}</code>, clé <code>${st.xorKey}</code>) → <code>${xHex}</code></div>
            <div class="dh-row">
              <div class="dh-chip" style="background:hsl(${pub},70%,50%);">Publique</div>
              <div class="dh-chip" style="background:hsl(${aliceMix},70%,50%);">Alice mix</div>
              <div class="dh-chip" style="background:hsl(${bobMix},70%,50%);">Bob mix</div>
              <div class="dh-chip" style="background:hsl(${shared},75%,48%);">🔑 Secret commun !</div>
            </div>
          </div>
        </div>

        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">🕵️ Missions Agent Secret</div>
            <div class="cyb-mission">
              <strong>${completed.includes('cyb_c1') ? '✅ ' : ''}Mission 1 (Binaire) :</strong> Quelle lettre vaut <code>01000010</code> ?
              <div class="cyb-ans-row">
                <input id="cyb-a1" class="text-input" placeholder="Ex: A" value="${st.ans1}">
                <button type="button" class="btn btn-green" id="cyb-check-1">OK</button>
              </div>
            </div>
            <div class="cyb-mission">
              <strong>${completed.includes('cyb_c2') ? '✅ ' : ''}Mission 2 (César -3) :</strong> Décode <code>FKDW</code> (décalage +3 appliqué) :
              <div class="cyb-ans-row">
                <input id="cyb-a2" class="text-input" placeholder="Mot clair" value="${st.ans2}">
                <button type="button" class="btn btn-green" id="cyb-check-2">OK</button>
              </div>
            </div>
            <div class="cyb-mission">
              <strong>${completed.includes('cyb_c3') ? '✅ ' : ''}Mission 3 (XOR) :</strong> Si <code>65 ^ 1 = 64</code>, combien vaut <code>64 ^ 1</code> ?
              <div class="cyb-ans-row">
                <input id="cyb-a3" class="text-input" placeholder="Nombre" value="${st.ans3}">
                <button type="button" class="btn btn-green" id="cyb-check-3">OK</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  bindCrypto() {
    const c = this.container;
    const st = this.cryptoState;
    c.querySelectorAll('[data-cbit]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.cbit);
      st.byte[i] = st.byte[i] ? 0 : 1;
      this.render();
    }));
    c.querySelector('#cyb-c-text')?.addEventListener('input', (e) => { st.caesarText = e.target.value; });
    c.querySelector('#cyb-c-shift')?.addEventListener('input', (e) => { st.caesarShift = Number(e.target.value); this.render(); });
    c.querySelector('#cyb-brute-btn')?.addEventListener('click', () => { st.bruteShow = !st.bruteShow; this.render(); });
    c.querySelector('#cyb-check-1')?.addEventListener('click', () => {
      st.ans1 = (c.querySelector('#cyb-a1')?.value || '').trim().toUpperCase();
      if (st.ans1 === 'B') { this.award('cyb_c1', '🔐 Code binaire décrypté !'); this.render(); }
      else { window.Adilou.Audio?.playError(); window.Adilou.App?.toast('Astuce : clique les bits 64 et 2 dans le convertisseur !'); }
    });
    c.querySelector('#cyb-check-2')?.addEventListener('click', () => {
      st.ans2 = (c.querySelector('#cyb-a2')?.value || '').trim().toUpperCase();
      if (st.ans2 === 'CHAT') {
        this.award('cyb_c2', '🔐 Chiffre de César cassé !'); this.render();
      } else {
        window.Adilou.Audio?.playError(); window.Adilou.App?.toast('Utilise la roue de César avec le mot FKDW et décalage -3 !');
      }
    });
    c.querySelector('#cyb-check-3')?.addEventListener('click', () => {
      st.ans3 = (c.querySelector('#cyb-a3')?.value || '').trim();
      if (st.ans3 === '65') { this.award('cyb_c3', '🔐 XOR maîtrisé (réversible !)'); this.render(); }
      else { window.Adilou.Audio?.playError(); window.Adilou.App?.toast('Le XOR appliqué deux fois redonne le nombre de départ !'); }
    });
  },

  renderNetHtml() {
    const st = this.netState;
    const m = this.NET_MISSIONS[st.missionIndex];
    const completed = window.Adilou.Storage.getLab().completed || [];

    const edgeUsed = (a, b) => {
      for (let i = 0; i < st.path.length - 1; i++) {
        if ((st.path[i] === a && st.path[i + 1] === b) || (st.path[i] === b && st.path[i + 1] === a)) return true;
      }
      return false;
    };
    const totalMs = (() => {
      let sum = 0;
      for (let i = 0; i < st.path.length - 1; i++) {
        const e = m.edges.find(ed => (ed.a === st.path[i] && ed.b === st.path[i + 1]) || (ed.b === st.path[i] && ed.a === st.path[i + 1]));
        if (e) sum += e.ms;
      }
      return sum;
    })();

    const linesSvg = m.edges.map(e => {
      const n1 = this.NET_NODES[e.a], n2 = this.NET_NODES[e.b];
      const used = edgeUsed(e.a, e.b);
      const col = e.down ? '#ef4444' : used ? (st.tls ? '#22c55e' : '#38bdf8') : '#64748b';
      const mx = (n1.x + n2.x) / 2, my = (n1.y + n2.y) / 2;
      return `
        <line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="${col}" stroke-width="${used ? 6 : 3}" ${e.down ? 'stroke-dasharray="6 6"' : ''}/>
        <rect x="${mx - 22}" y="${my - 10}" width="44" height="20" rx="6" fill="#0f172a"/>
        <text x="${mx}" y="${my + 4}" text-anchor="middle" fill="${e.down ? '#fca5a5' : '#e2e8f0'}" font-size="11" font-weight="bold">${e.down ? '❌' : (e.spy ? '🕵️ ' : '') + e.ms + 'ms'}</text>
      `;
    }).join('');

    const nodesSvg = Object.entries(this.NET_NODES).map(([id, n]) => {
      const active = st.path.includes(id);
      return `
        <g class="net-node" data-node="${id}" style="cursor:pointer;">
          <circle cx="${n.x}" cy="${n.y}" r="26" fill="${active ? '#0284c7' : '#1e293b'}" stroke="${active ? '#7dd3fc' : '#94a3b8'}" stroke-width="3"/>
          <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">${n.label}</text>
        </g>`;
    }).join('');

    return `
      <div class="lab-split">
        <div class="lab-canvas-col">
          <div class="lab-toolbar">
            <select id="net-mission-sel" class="lab-select">
              ${this.NET_MISSIONS.map((mm, i) => `<option value="${i}" ${i === st.missionIndex ? 'selected' : ''}>${completed.includes(mm.id) ? '✅ ' : ''}${mm.title}</option>`).join('')}
            </select>
            <button type="button" class="lab-tool-btn ${st.tls ? 'active' : ''}" id="net-tls-btn">${st.tls ? '🔒 TLS ACTIF' : '🔓 Activer TLS'}</button>
          </div>
          <p class="lab-muted" style="margin:6px 0;">${m.desc}</p>
          <svg viewBox="0 0 640 300" style="width:100%;background:#0f172a;border-radius:14px;">${linesSvg}${nodesSvg}</svg>
          <div class="lab-controls-row">
            <button type="button" class="btn btn-green" id="net-send-btn">📨 Envoyer 3 paquets TCP</button>
            <button type="button" class="btn btn-cream" id="net-reset-btn">🔄 Effacer route</button>
          </div>
        </div>
        <div class="lab-side-col">
          <div class="lab-code-panel">
            <div class="lab-panel-label">📡 Route sélectionnée</div>
            <div style="font-weight:800;font-size:1.05rem;">${st.path.join(' → ')}</div>
            <div class="lab-muted">Latence totale : <strong>${totalMs} ms</strong> (objectif : ≤ ${m.maxMs} ms)</div>
            <div class="lab-muted">Chiffrement : <strong>${st.tls ? '🔒 HTTPS / TLS activé' : '⚠️ Texte clair (HTTP)'}</strong></div>
            <div class="lab-status-bar" style="margin-top:10px;">${st.msg}</div>
          </div>
        </div>
      </div>
    `;
  },

  bindNet() {
    const c = this.container;
    const st = this.netState;
    c.querySelector('#net-mission-sel')?.addEventListener('change', (e) => {
      st.missionIndex = Number(e.target.value);
      st.path = ['PC']; st.tls = false;
      st.msg = 'Trace la route de PC vers SRV !';
      this.render();
    });
    c.querySelector('#net-tls-btn')?.addEventListener('click', () => {
      st.tls = !st.tls;
      this.render();
    });
    c.querySelector('#net-reset-btn')?.addEventListener('click', () => {
      st.path = ['PC'];
      this.render();
    });
    c.querySelectorAll('[data-node]').forEach(g => g.addEventListener('click', () => {
      const id = g.dataset.node;
      const last = st.path[st.path.length - 1];
      if (id === last) return;
      const m = this.NET_MISSIONS[st.missionIndex];
      const edge = m.edges.find(ed => (ed.a === last && ed.b === id) || (ed.b === last && ed.a === id));
      if (!edge) { window.Adilou.App?.toast(`Aucun câble direct entre ${last} et ${id} !`); return; }
      if (edge.down) { window.Adilou.Audio?.playError(); window.Adilou.App?.toast('❌ Ce câble est coupé ! Choisis un autre routeur.'); return; }
      if (!st.path.includes(id)) st.path.push(id);
      this.render();
    }));
    c.querySelector('#net-send-btn')?.addEventListener('click', () => {
      const m = this.NET_MISSIONS[st.missionIndex];
      if (st.path[st.path.length - 1] !== 'SRV') {
        st.msg = '❌ Ta route doit finir sur 🌐 SRV !';
        this.render(); return;
      }
      let sum = 0, spied = false;
      for (let i = 0; i < st.path.length - 1; i++) {
        const e = m.edges.find(ed => (ed.a === st.path[i] && ed.b === st.path[i + 1]) || (ed.b === st.path[i] && ed.a === st.path[i + 1]));
        if (e) { sum += e.ms; if (e.spy) spied = true; }
      }
      if (spied && !st.tls) {
        window.Adilou.Audio?.playError();
        st.msg = '🕵️ Un espion a lu tes paquets ! Active 🔒 TLS avant l’envoi.';
        this.render(); return;
      }
      if (sum > m.maxMs) {
        window.Adilou.Audio?.playError();
        st.msg = `⏱️ Route trop lente (${sum} ms > ${m.maxMs} ms). Cherche plus court !`;
        this.render(); return;
      }
      st.msg = `✅ 3/3 paquets livrés en ${sum} ms ${st.tls ? 'sous tunnel TLS chiffré 🔒' : ''} !`;
      this.award(m.id, '🌐 Routage réussi !');
      this.render();
    });
  }
};
