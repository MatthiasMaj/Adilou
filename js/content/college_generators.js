window.Adilou = window.Adilou || {};

// Parametric infinite exercise generators for Adilou Collège (6e -> 3e)
// Every generator returns { type: 'mcq' | 'input', prompt, answer, choices?, explain, key }
window.Adilou.CollegeGenerators = {
  randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { [a, b] = [b, a % b]; }
    return a || 1;
  },

  mcqAround(correct, deltas, suffix = '') {
    const set = new Set([String(correct) + suffix]);
    for (const d of this.shuffle(deltas)) {
      if (set.size >= 4) break;
      const v = correct + d;
      if (v >= 0 || correct < 0) set.add(String(v) + suffix);
    }
    let extra = 1;
    while (set.size < 4) {
      set.add(String(correct + extra) + suffix);
      extra++;
    }
    return this.shuffle([...set]);
  },

  hasGenerator(chId) {
    return typeof this.MAP[chId] === 'function';
  },

  generate(chId) {
    const fn = this.MAP[chId];
    if (!fn) return null;
    try {
      const q = fn.call(this);
      if (q && q.prompt && q.answer !== undefined) {
        q.answer = String(q.answer);
        q.generated = true;
        return q;
      }
    } catch (_) {}
    return null;
  },

  generateBatch(chId, count) {
    const out = [];
    const seenPrompts = new Set();
    let guard = 0;
    while (out.length < count && guard < count * 8) {
      guard++;
      const q = this.generate(chId);
      if (!q) break;
      if (seenPrompts.has(q.prompt)) continue;
      seenPrompts.add(q.prompt);
      out.push(q);
    }
    return out;
  },

  MAP: {
    // --- MATHS 6e ---
    m6_fractions() {
      const mode = this.randInt(0, 3);
      if (mode === 3) {
        // BEPC rigor: different denominators (one multiple of the other)
        const base = this.pick([2, 3, 4, 5]);
        const d2 = base * 2;
        const a = this.randInt(1, base - 1);
        const b = this.randInt(1, base - 1);
        const num = a * 2 + b;
        const g = this.gcd(num, d2);
        return {
          type: 'input',
          prompt: `Calcule et simplifie au maximum : ${a}/${base} + ${b}/${d2} (forme a/b).`,
          answer: `${num / g}/${d2 / g}`,
          explain: `On met au même dénominateur ${d2} : ${a * 2}/${d2} + ${b}/${d2} = ${num}/${d2}` + (g > 1 ? ` = ${num / g}/${d2 / g} (fraction irréductible).` : '.')
        };
      }
      if (mode === 0) {
        const den = this.pick([5, 6, 7, 8, 9, 10, 12]);
        const a = this.randInt(1, den - 2);
        const b = this.randInt(1, den - a);
        const g = this.gcd(a + b, den);
        const sim = g > 1 ? ` (simplifiée : ${(a + b) / g}/${den / g})` : '';
        return {
          type: 'input',
          prompt: `Calcule : ${a}/${den} + ${b}/${den} (écris sous forme a/b).`,
          answer: `${a + b}/${den}`,
          explain: `Même dénominateur ${den} : ${a} + ${b} = ${a + b}, donc ${a + b}/${den}${sim}.`
        };
      }
      if (mode === 1) {
        const den = this.pick([2, 3, 4, 5]);
        const num = this.randInt(1, den - 1);
        const mult = this.randInt(3, 12);
        const total = den * mult;
        const ans = num * mult;
        return {
          type: 'input',
          prompt: `Combien vaut ${num}/${den} de ${total} ?`,
          answer: String(ans),
          explain: `(${total} ÷ ${den}) × ${num} = ${mult} × ${num} = ${ans}.`
        };
      }
      const den = this.pick([3, 4, 5, 6]);
      const k = this.randInt(2, 4);
      const num = this.randInt(1, den - 1);
      if (this.gcd(num, den) !== 1) return this.MAP.m6_fractions.call(this);
      return {
        type: 'input',
        prompt: `Simplifie au maximum la fraction ${num * k}/${den * k} (forme a/b).`,
        answer: `${num}/${den}`,
        explain: `On divise le numérateur et le dénominateur par ${k} : ${num}/${den}.`
      };
    },

    m6_perimetres() {
      const mode = this.randInt(0, 2);
      if (mode === 0) {
        const c = this.randInt(3, 25);
        return {
          type: 'input',
          prompt: `Quel est le périmètre (en cm) d’un carré de côté ${c} cm ?`,
          answer: String(4 * c),
          explain: `P = 4 × ${c} = ${4 * c} cm.`
        };
      }
      const L = this.randInt(5, 20);
      const l = this.randInt(2, L - 1);
      if (mode === 1) {
        return {
          type: 'input',
          prompt: `Quelle est l’aire (en cm²) d’un rectangle de ${L} cm sur ${l} cm ?`,
          answer: String(L * l),
          explain: `A = L × l = ${L} × ${l} = ${L * l} cm².`
        };
      }
      return {
        type: 'input',
        prompt: `Quel est le périmètre (en m) d’un rectangle de ${L} m par ${l} m ?`,
        answer: String(2 * (L + l)),
        explain: `P = 2 × (${L} + ${l}) = 2 × ${L + l} = ${2 * (L + l)} m.`
      };
    },

    m6_symetrie() {
      const ang = this.pick([18, 35, 48, 62, 75, 89, 90, 95, 112, 134, 158, 180]);
      const ans = ang < 90 ? 'aigu' : ang === 90 ? 'droit' : ang === 180 ? 'plat' : 'obtus';
      return {
        type: 'mcq',
        prompt: `Un angle qui mesure ${ang}° est un angle :`,
        choices: ['aigu', 'droit', 'obtus', 'plat'],
        answer: ans,
        explain: `Aigu < 90° | Droit = 90° | Obtus entre 90° et 180° | Plat = 180°.`
      };
    },

    m6_decimaux() {
      const mode = this.randInt(0, 1);
      if (mode === 0) {
        const base = this.randInt(1, 30);
        const d1 = this.randInt(1, 8);
        const d2 = this.randInt(1, 9);
        const a = `${base},${d1}${d2}`;
        const b = `${base},${d1 + 1}`;
        return {
          type: 'mcq',
          prompt: `Quel nombre est le plus grand entre ${a} et ${b} ?`,
          choices: this.shuffle([a, b, `${base},0${d2}`, `${base - 1},99`]),
          answer: b,
          explain: `${b} = ${base},${d1 + 1}0 est plus grand que ${a} car ${d1 + 1} dixièmes > ${d1} dixièmes.`
        };
      }
      const n = this.randInt(2, 40);
      const dec = this.randInt(1, 9);
      const ans = dec >= 5 ? n + 1 : n;
      return {
        type: 'input',
        prompt: `Quel est l’arrondi à l’unité de ${n},${dec} ?`,
        answer: String(ans),
        explain: `Le chiffre des dixièmes est ${dec} (${dec >= 5 ? '≥ 5, on arrondit au-dessus' : '< 5, on garde ' + n}).`
      };
    },

    m6_operations() {
      const mode = this.randInt(0, 2);
      if (mode === 0) {
        const a = this.randInt(2, 15), b = this.randInt(2, 9), c = this.randInt(2, 9);
        return {
          type: 'input',
          prompt: `Calcule : ${a} + ${b} × ${c}`,
          answer: String(a + b * c),
          explain: `Priorité à la multiplication : ${b}×${c} = ${b * c}, puis ${a} + ${b * c} = ${a + b * c}.`
        };
      }
      if (mode === 1) {
        const a = this.randInt(2, 10), b = this.randInt(2, 10), c = this.randInt(2, 8);
        return {
          type: 'input',
          prompt: `Calcule : (${a} + ${b}) × ${c}`,
          answer: String((a + b) * c),
          explain: `Parenthèses d’abord : ${a + b} × ${c} = ${(a + b) * c}.`
        };
      }
      const div = this.randInt(3, 9);
      const q = this.randInt(3, 12);
      const r = this.randInt(1, div - 1);
      const dvd = div * q + r;
      return {
        type: 'input',
        prompt: `Quel est le reste de la division euclidienne de ${dvd} par ${div} ?`,
        answer: String(r),
        explain: `${div} × ${q} = ${div * q}, et ${dvd} − ${div * q} = ${r} (reste < ${div}).`
      };
    },

    m6_proportionnalite() {
      const mode = this.randInt(0, 1);
      if (mode === 0) {
        const p = this.pick([10, 25, 50]);
        const mult = this.randInt(2, 18);
        const base = p === 10 ? mult * 10 : p === 25 ? mult * 4 : mult * 2;
        const ans = (base * p) / 100;
        return {
          type: 'input',
          prompt: `Calcule ${p}% de ${base}.`,
          answer: String(ans),
          explain: `${p}% de ${base} = ${base} ÷ ${100 / p} = ${ans}.`
        };
      }
      const unit = this.randInt(2, 7);
      const q1 = this.randInt(2, 5);
      const q2 = this.randInt(q1 + 1, 10);
      return {
        type: 'input',
        prompt: `${q1} cahiers identiques coûtent ${q1 * unit} €. Combien coûtent ${q2} cahiers ?`,
        answer: String(q2 * unit),
        explain: `1 cahier coûte ${unit} €, donc ${q2} × ${unit} = ${q2 * unit} €.`
      };
    },

    m6_solides() {
      const mode = this.randInt(0, 1);
      if (mode === 0) {
        const c = this.randInt(2, 6);
        return {
          type: 'input',
          prompt: `Quel est le volume (en cm³) d’un cube d’arête ${c} cm ?`,
          answer: String(c * c * c),
          explain: `V = ${c} × ${c} × ${c} = ${c * c * c} cm³.`
        };
      }
      const L = this.randInt(3, 10), l = this.randInt(2, 6), h = this.randInt(2, 5);
      return {
        type: 'input',
        prompt: `Volume (en cm³) d’un pavé droit de ${L} cm × ${l} cm × ${h} cm ?`,
        answer: String(L * l * h),
        explain: `V = ${L} × ${l} × ${h} = ${L * l * h} cm³.`
      };
    },

    // --- MATHS 5e ---
    m5_relatifs() {
      const a = this.randInt(-15, 15);
      const b = this.randInt(-15, 15);
      const op = this.pick(['+', '-']);
      const ans = op === '+' ? a + b : a - b;
      const fmt = n => n < 0 ? `(${n})` : `${n}`;
      return {
        type: 'input',
        prompt: `Calcule : ${fmt(a)} ${op} ${fmt(b)}`,
        answer: String(ans),
        explain: op === '+'
          ? `${fmt(a)} + ${fmt(b)} = ${ans}.`
          : `Soustraire ${fmt(b)} revient à ajouter ${fmt(-b)} : ${a} + (${-b}) = ${ans}.`
      };
    },

    m5_prop() {
      const p = this.pick([10, 20, 25, 30, 50, 75]);
      const mult = this.randInt(2, 12);
      const N = mult * 20;
      const ans = (p * N) / 100;
      return {
        type: 'input',
        prompt: `Calcule ${p}% de ${N}.`,
        answer: String(ans),
        explain: `(${p} × ${N}) ÷ 100 = ${ans}.`
      };
    },

    m5_triangles() {
      const a = this.randInt(25, 85);
      const b = this.randInt(25, 155 - a);
      const c = 180 - a - b;
      return {
        type: 'input',
        prompt: `Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le 3e angle ?`,
        answer: String(c),
        explain: `La somme des angles vaut 180° : 180 − (${a} + ${b}) = ${c}°.`
      };
    },

    // --- MATHS 4e ---
    m4_pythagore() {
      const triples = [[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]];
      const [a, b, c] = this.pick(triples);
      return {
        type: 'input',
        prompt: `Triangle rectangle : côtés de l’angle droit ${a} cm et ${b} cm. Longueur de l’hypoténuse (cm) ?`,
        answer: String(c),
        explain: `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, donc √${c * c} = ${c} cm.`
      };
    },

    m4_litteral() {
      const mode = this.randInt(0, 2);
      const k = this.randInt(2, 9);
      const b = this.randInt(1, 10);
      if (mode === 2) {
        const x = this.randInt(2, 9);
        const c = k * x + b;
        return {
          type: 'input',
          prompt: `Résous l’équation (donne x) : ${k}x + ${b} = ${c}`,
          answer: String(x),
          explain: `${k}x = ${c} − ${b} = ${k * x}, donc x = ${k * x} ÷ ${k} = ${x}. Vérification : ${k}×${x} + ${b} = ${c}.`
        };
      }
      if (mode === 0) {
        const correct = `${k}x + ${k * b}`;
        const choices = this.shuffle([correct, `${k}x + ${b}`, `${k + b}x`, `x + ${k * b}`]);
        return {
          type: 'mcq',
          prompt: `Développe l’expression : ${k}(x + ${b})`,
          choices,
          answer: correct,
          explain: `${k}×x + ${k}×${b} = ${correct}.`
        };
      }
      const x = this.randInt(1, 8);
      return {
        type: 'input',
        prompt: `Combien vaut ${k}x + ${b} lorsque x = ${x} ?`,
        answer: String(k * x + b),
        explain: `${k} × ${x} + ${b} = ${k * x} + ${b} = ${k * x + b}.`
      };
    },

    m4_puissances() {
      const a = this.randInt(-4, 7);
      const b = this.randInt(-3, 6);
      const s = a + b;
      const correct = `10^${s}`;
      const choices = this.shuffle([correct, `10^${a * b}`, `10^${s + 1}`, `10^${s - 1}`]);
      return {
        type: 'mcq',
        prompt: `Simplifie le produit : 10^${a} × 10^${b}`,
        choices,
        answer: correct,
        explain: `On additionne les exposants : ${a} + (${b}) = ${s} → 10^${s}.`
      };
    },

    // --- MATHS 3e ---
    m3_thales() {
      const num = this.randInt(1, 4);
      const den = this.randInt(num + 1, 6);
      const k = this.randInt(2, 6);
      const BC = den * k;
      const MN = num * k;
      return {
        type: 'input',
        prompt: `Configuration de Thalès : AM/AB = ${num}/${den} et BC = ${BC} cm. Calcule MN (cm).`,
        answer: String(MN),
        explain: `MN = BC × (${num}/${den}) = ${BC} × ${num} ÷ ${den} = ${MN} cm.`
      };
    },

    m3_fonctions() {
      const a = this.randInt(2, 7);
      const b = this.randInt(-6, 9);
      const x = this.randInt(1, 6);
      const y = a * x + b;
      const bStr = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
      if (this.randInt(0, 1) === 0) {
        return {
          type: 'input',
          prompt: `Soit f(x) = ${a}x ${bStr}. Calcule l’image de ${x}.`,
          answer: String(y),
          explain: `f(${x}) = ${a}×${x} ${bStr} = ${y}.`
        };
      }
      return {
        type: 'input',
        prompt: `Soit f(x) = ${a}x ${bStr}. Quel est l’antécédent de ${y} ?`,
        answer: String(x),
        explain: `${a}x ${bStr} = ${y} ⇒ ${a}x = ${a * x} ⇒ x = ${x}.`
      };
    },

    m3_trigo() {
      const items = [
        { q: 'sin(α)', a: 'Opposé / Hypoténuse', e: 'SOH : Sinus = Opposé / Hypoténuse.' },
        { q: 'cos(α)', a: 'Adjacent / Hypoténuse', e: 'CAH : Cosinus = Adjacent / Hypoténuse.' },
        { q: 'tan(α)', a: 'Opposé / Adjacent', e: 'TOA : Tangente = Opposé / Adjacent.' }
      ];
      const pick = this.pick(items);
      return {
        type: 'mcq',
        prompt: `Dans un triangle rectangle, ${pick.q} est égal à :`,
        choices: this.shuffle(['Opposé / Hypoténuse', 'Adjacent / Hypoténuse', 'Opposé / Adjacent', 'Hypoténuse / Opposé']),
        answer: pick.a,
        explain: pick.e
      };
    },

    // --- PHYSIQUE-CHIMIE ---
    pc6_mouvement() {
      const v = this.pick([10, 20, 30, 40, 50, 60, 80, 100]);
      const t = this.randInt(2, 5);
      if (this.randInt(0, 1) === 0) {
        return {
          type: 'input',
          prompt: `Un véhicule parcourt ${v * t} km en ${t} heures. Quelle est sa vitesse moyenne (km/h) ?`,
          answer: String(v),
          explain: `v = d ÷ t = ${v * t} ÷ ${t} = ${v} km/h.`
        };
      }
      return {
        type: 'input',
        prompt: `À ${v} km/h, quelle distance (km) parcourt-on en ${t} heures ?`,
        answer: String(v * t),
        explain: `d = v × t = ${v} × ${t} = ${v * t} km.`
      };
    },

    pc5_masse_vol() {
      const m = this.pick([200, 300, 400, 500, 600, 800, 1000, 1500]);
      return {
        type: 'input',
        prompt: `Quel est le volume (en mL) occupé par ${m} g d’eau pure ?`,
        answer: String(m),
        explain: `Pour l’eau pure, ρ = 1 g/mL, donc ${m} g occupent ${m} mL.`
      };
    },

    pc4_ohm() {
      const R = this.pick([10, 20, 25, 50, 100]);
      const I = this.pick([0.2, 0.5, 1, 2]);
      const U = Math.round(R * I * 10) / 10;
      const mode = this.randInt(0, 2);
      if (mode === 2) {
        const mA = this.pick([100, 200, 500]);
        const rOhm = this.pick([20, 50, 100]);
        const uVal = (mA / 1000) * rOhm;
        return {
          type: 'input',
          prompt: `R = ${rOhm} Ω et I = ${mA} mA. Convertis en A puis calcule U (en V).`,
          answer: String(uVal),
          explain: `Conversion : ${mA} mA = ${mA / 1000} A. Loi d’Ohm : U = R × I = ${rOhm} × ${mA / 1000} = ${uVal} V.`
        };
      }
      if (mode === 0) {
        return {
          type: 'input',
          prompt: `Loi d’Ohm : R = ${R} Ω et I = ${String(I).replace('.', ',')} A. Calcule U (en V).`,
          answer: String(U),
          explain: `U = R × I = ${R} × ${I} = ${U} V.`
        };
      }
      return {
        type: 'input',
        prompt: `Loi d’Ohm : U = ${U} V et R = ${R} Ω. Calcule I (en A).`,
        answer: String(I),
        explain: `I = U ÷ R = ${U} ÷ ${R} = ${I} A.`
      };
    },

    pc4_lumiere() {
      const s = this.randInt(2, 8);
      return {
        type: 'input',
        prompt: `Le tonnerre arrive ${s} s après l’éclair (v ≈ 340 m/s). Distance approximative (m) ?`,
        answer: String(s * 340),
        explain: `d = v × t = 340 × ${s} = ${s * 340} m.`
      };
    },

    pc3_ph() {
      const ph = this.randInt(1, 13);
      const ans = ph < 7 ? 'Acide' : ph === 7 ? 'Neutre' : 'Basique';
      return {
        type: 'mcq',
        prompt: `Une solution aqueuse de pH = ${ph} est :`,
        choices: ['Acide', 'Neutre', 'Basique', 'Gazeuse'],
        answer: ans,
        explain: `pH < 7 : acide | pH = 7 : neutre | pH > 7 : basique.`
      };
    },

    pc3_energie() {
      const P = this.pick([1, 2, 3, 4]);
      const t = this.randInt(2, 6);
      return {
        type: 'input',
        prompt: `Un appareil de ${P} kW fonctionne pendant ${t} h. Énergie consommée (en kWh) ?`,
        answer: String(P * t),
        explain: `E = P × t = ${P} × ${t} = ${P * t} kWh.`
      };
    },

    pc3_forces() {
      const m = this.randInt(2, 20);
      return {
        type: 'input',
        prompt: `Sur Terre (g = 10 N/kg), quel est le poids (en N) d’un objet de ${m} kg ?`,
        answer: String(m * 10),
        explain: `P = m × g = ${m} × 10 = ${m * 10} N.`
      };
    },

    // --- TECHNO / LABO ---
    t5_binaire() {
      const n = this.randInt(2, 15);
      const bin = n.toString(2);
      return {
        type: 'input',
        prompt: `Convertis le nombre binaire ${bin} en base 10 (décimal).`,
        answer: String(n),
        explain: `${bin}₂ = ${n}₁₀ (poids binaires : 8, 4, 2, 1).`
      };
    },

    t4_portes() {
      const a = this.randInt(0, 1);
      const b = this.randInt(0, 1);
      const gate = this.pick(['ET', 'OU', 'XOR']);
      const ans = gate === 'ET' ? (a & b) : gate === 'OU' ? (a | b) : (a ^ b);
      return {
        type: 'mcq',
        prompt: `Combien vaut (${a} ${gate} ${b}) en logique binaire ?`,
        choices: ['0', '1'],
        answer: String(ans),
        explain: gate === 'ET'
          ? 'La porte ET vaut 1 uniquement si les 2 entrées sont à 1.'
          : gate === 'OU'
            ? 'La porte OU vaut 1 si au moins 1 entrée est à 1.'
            : 'XOR vaut 1 si les 2 entrées sont différentes.'
      };
    },

    t3_chiffrement() {
      const shift = this.randInt(1, 5);
      const idx = this.randInt(0, 18);
      const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const plain = alpha[idx];
      const cipher = alpha[idx + shift];
      return {
        type: 'input',
        prompt: `Chiffrement de César (+${shift}) : quelle lettre majuscule remplace « ${plain} » ?`,
        answer: cipher,
        explain: `En avançant de ${shift} rang(s) dans l’alphabet après ${plain}, on obtient ${cipher}.`
      };
    },

    t3_energie_tech() {
      const abs = this.pick([100, 200, 400, 500]);
      const pct = this.pick([40, 50, 60, 75, 80, 90]);
      const useful = (abs * pct) / 100;
      return {
        type: 'input',
        prompt: `Un système reçoit ${abs} J et fournit ${useful} J utiles. Quel est son rendement (%) ?`,
        answer: String(pct),
        explain: `Rendement = (${useful} ÷ ${abs}) × 100 = ${pct}%.`
      };
    }
  }
};
