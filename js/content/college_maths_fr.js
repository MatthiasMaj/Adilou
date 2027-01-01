window.Adilou = window.Adilou || {};
window.Adilou.CollegeContent = window.Adilou.CollegeContent || {};

window.Adilou.CollegeContent.maths = {
  id: 'maths',
  name: 'Mathématiques',
  icon: '∑',
  color: '#6366f1',
  lightBg: '#eef2ff',
  desc: 'Calcul, géométrie, algèbre, fonctions, probabilités et méthode pas à pas.',
  levels: {
    '6e': [
      {
        id: 'm6_fractions',
        title: 'Fractions simples et décimaux',
        summary: 'Lire, simplifier et additionner des fractions de même dénominateur.',
        xpReward: 60,
        sheet: {
          points: [
            'Dans une fraction a/b, a est le numérateur (parts prises) et b est le dénominateur (nombre total de parts égales, b ≠ 0).',
            'Pour additionner deux fractions de même dénominateur, on additionne les numérateurs et on garde le dénominateur.',
            'Une fraction est égale à un nombre entier si le numérateur est un multiple du dénominateur.'
          ],
          formula: 'a/b + c/b = (a + c) / b   |   k×a / k×b = a / b',
          example: '3/8 + 2/8 = 5/8. Et 6/4 = 3/2 = 1,5.'
        },
        questions: [
          { type: 'input', prompt: 'Calcule : 2/7 + 3/7 (écris sous forme a/b).', answer: '5/7', explain: 'Même dénominateur 7 : on additionne les numérateurs (2 + 3 = 5), soit 5/7.' },
          { type: 'mcq', prompt: 'Quelle fraction est égale à 0,5 ?', choices: ['1/4', '1/2', '2/5', '3/4'], answer: '1/2', explain: '1 ÷ 2 = 0,5.' },
          { type: 'input', prompt: 'Simplifie la fraction 6/9 (écris sous forme a/b).', answer: '2/3', explain: 'On divise le numérateur et le dénominateur par 3 : 6÷3 = 2 et 9÷3 = 3.' },
          { type: 'mcq', prompt: 'Combien vaut 3/4 de 20 ?', choices: ['12', '15', '16', '18'], answer: '15', explain: '(20 ÷ 4) × 3 = 5 × 3 = 15.' }
        ]
      },
      {
        id: 'm6_perimetres',
        title: 'Périmètres et aires usuelles',
        summary: 'Distinguer contour (périmètre) et surface (aire) du rectangle et du carré.',
        xpReward: 60,
        sheet: {
          points: [
            'Le périmètre est la longueur du contour d’une figure (en cm, m...).',
            'L’aire est la surface occupée à l’intérieur d’une figure (en cm², m²...).',
            'Pour le disque, on utilise le nombre π ≈ 3,14.'
          ],
          formula: 'Rectangle : P = 2×(L + l)   |   A = L × l   |   Carré : P = 4×c, A = c²',
          example: 'Rectangle de 8 cm sur 5 cm : P = 2×(8 + 5) = 26 cm et A = 8 × 5 = 40 cm².'
        },
        questions: [
          { type: 'input', prompt: 'Quel est le périmètre (en cm) d’un carré de côté 7 cm ?', answer: '28', explain: 'P = 4 × 7 = 28 cm.' },
          { type: 'input', prompt: 'Quelle est l’aire (en cm²) d’un rectangle de 9 cm sur 4 cm ?', answer: '36', explain: 'A = 9 × 4 = 36 cm².' },
          { type: 'mcq', prompt: 'Quelle unité mesure une aire ?', choices: ['m', 'cm', 'm²', 'L'], answer: 'm²', explain: 'Une aire s’exprime en unité au carré (m², cm², km²...).' },
          { type: 'input', prompt: 'Un rectangle a une longueur de 10 m et une largeur de 6 m. Quel est son périmètre (en m) ?', answer: '32', explain: 'P = 2 × (10 + 6) = 32 m.' }
        ]
      },
      {
        id: 'm6_symetrie',
        title: 'Symétrie axiale et angles',
        summary: 'Reconnaître un axe de symétrie et classer les angles (aigu, droit, obtus).',
        xpReward: 60,
        sheet: {
          points: [
            'Deux figures sont symétriques par rapport à une droite si elles se superposent en pliant le long de cette droite.',
            'La symétrie axiale conserve les longueurs, les angles et les aires.',
            'Un angle aigu mesure moins de 90°, un angle droit 90°, un angle obtus entre 90° et 180°.'
          ],
          formula: 'Aigu < 90°  |  Droit = 90°  |  Obtus : 90° à 180°  |  Plat = 180°',
          example: 'Un angle de 125° est obtus car 90° < 125° < 180°.'
        },
        questions: [
          { type: 'mcq', prompt: 'Un angle de 42° est un angle :', choices: ['aigu', 'droit', 'obtus', 'plat'], answer: 'aigu', explain: '42° est strictement inférieur à 90° : c’est un angle aigu.' },
          { type: 'input', prompt: 'Combien mesure un angle droit (en degrés, nombre seul) ?', answer: '90', explain: 'Par définition, un angle droit mesure 90°.' },
          { type: 'mcq', prompt: 'Combien d’axes de symétrie possède un carré ?', choices: ['1', '2', '4', '8'], answer: '4', explain: 'Les 2 médiatrices des côtés et les 2 diagonales.' },
          { type: 'mcq', prompt: 'La symétrie axiale conserve :', choices: ['Seulement les couleurs', 'Les longueurs et les angles', 'L’orientation gauche/droite', 'Rien'], answer: 'Les longueurs et les angles', explain: 'C’est une isométrie : elle conserve longueurs, angles et aires.' }
        ]
      }
    ],
    '5e': [
      {
        id: 'm5_relatifs',
        title: 'Nombres relatifs',
        summary: 'Comparer, additionner et soustraire les nombres positifs et négatifs.',
        xpReward: 70,
        sheet: {
          points: [
            'Un nombre négatif est toujours plus petit qu’un nombre positif.',
            'Entre deux négatifs, le plus grand est celui le plus proche de 0 (ex : -2 > -7).',
            'Soustraire un nombre revient à ajouter son opposé.'
          ],
          formula: 'a - b = a + (-b)   |   (-a) + (+a) = 0',
          example: '(-5) + 8 = 3. Et (-3) - (-7) = (-3) + 7 = 4.'
        },
        questions: [
          { type: 'input', prompt: 'Calcule : (-6) + 11', answer: '5', explain: '11 − 6 = 5, le signe est celui de 11 (positif).' },
          { type: 'input', prompt: 'Calcule : (-4) + (-9)', answer: '-13', explain: 'Deux nombres négatifs : on additionne les distances à 0 (4 + 9 = 13) et on garde le signe −.' },
          { type: 'mcq', prompt: 'Quel nombre est le plus grand ?', choices: ['-12', '-3', '-8', '-20'], answer: '-3', explain: '−3 est le plus proche de 0 sur la droite graduée.' },
          { type: 'input', prompt: 'Calcule : 5 - (-4)', answer: '9', explain: 'Soustraire −4 revient à ajouter +4 : 5 + 4 = 9.' }
        ]
      },
      {
        id: 'm5_prop',
        title: 'Proportionnalité et pourcentages',
        summary: 'Coefficient de proportionnalité, produit en croix et calcul de pourcentages.',
        xpReward: 70,
        sheet: {
          points: [
            'Deux grandeurs sont proportionnelles si on passe de l’une à l’autre en multipliant toujours par le même nombre (le coefficient k).',
            'Un pourcentage p% correspond à la fraction p/100.'
          ],
          formula: 'p% de N = (p × N) / 100',
          example: '20% de 150 € = (20 × 150) / 100 = 30 €.'
        },
        questions: [
          { type: 'input', prompt: 'Calcule 10% de 240.', answer: '24', explain: '10% = diviser par 10 : 240 ÷ 10 = 24.' },
          { type: 'input', prompt: '3 cahiers coûtent 6 €. Combien coûtent 5 cahiers ?', answer: '10', explain: '1 cahier coûte 2 €, donc 5 × 2 = 10 €.' },
          { type: 'mcq', prompt: 'Un pull à 40 € est soldé à −25%. Quel est son nouveau prix ?', choices: ['10 €', '25 €', '30 €', '35 €'], answer: '30 €', explain: '25% de 40 = 10 €. 40 − 10 = 30 €.' },
          { type: 'input', prompt: 'Calcule 50% de 86.', answer: '43', explain: '50% correspond à la moitié : 86 ÷ 2 = 43.' }
        ]
      },
      {
        id: 'm5_triangles',
        title: 'Angles dans un triangle',
        summary: 'Somme des angles égale à 180° et propriétés des triangles particuliers.',
        xpReward: 70,
        sheet: {
          points: [
            'Dans tout triangle, la somme des trois angles vaut exactement 180°.',
            'Triangle équilatéral : 3 côtés égaux et 3 angles de 60°.',
            'Triangle isocèle : 2 côtés égaux et 2 angles à la base égaux.'
          ],
          formula: 'Â + B̂ + Ĉ = 180°',
          example: 'Si Â = 50° et B̂ = 70°, alors Ĉ = 180 − (50 + 70) = 60°.'
        },
        questions: [
          { type: 'input', prompt: 'Un triangle a deux angles de 60° et 80°. Combien mesure le 3e angle ?', answer: '40', explain: '180 − (60 + 80) = 40°.' },
          { type: 'mcq', prompt: 'Chaque angle d’un triangle équilatéral mesure :', choices: ['45°', '60°', '90°', '120°'], answer: '60°', explain: '180° ÷ 3 = 60°.' },
          { type: 'input', prompt: 'Dans un triangle rectangle, un angle aigu vaut 35°. Combien vaut l’autre angle aigu ?', answer: '55', explain: '90 − 35 = 55°.' },
          { type: 'mcq', prompt: 'Peut-on construire un triangle avec des angles de 90°, 60° et 40° ?', choices: ['Oui', 'Non (somme = 190°)', 'Seulement rectangle', 'Impossible à savoir'], answer: 'Non (somme = 190°)', explain: '90 + 60 + 40 = 190° ≠ 180°.' }
        ]
      }
    ],
    '4e': [
      {
        id: 'm4_pythagore',
        title: 'Théorème de Pythagore',
        summary: 'Calculer la longueur de l’hypoténuse ou d’un côté de l’angle droit.',
        xpReward: 80,
        sheet: {
          points: [
            'Le théorème de Pythagore s’applique uniquement dans un triangle rectangle.',
            'L’hypoténuse est toujours le côté opposé à l’angle droit (le plus long).',
            'La réciproque permet de prouver qu’un triangle est rectangle.'
          ],
          formula: 'BC² = AB² + AC²   (si le triangle ABC est rectangle en A)',
          example: 'Si AB = 3 et AC = 4, alors BC² = 9 + 16 = 25, donc BC = √25 = 5.'
        },
        questions: [
          { type: 'input', prompt: 'Triangle rectangle avec côtés de l’angle droit 6 cm et 8 cm. Longueur de l’hypoténuse (cm) ?', answer: '10', explain: '6² + 8² = 36 + 64 = 100, donc √100 = 10 cm.' },
          { type: 'mcq', prompt: 'Le côté opposé à l’angle droit s’appelle :', choices: ['La médiane', 'L’hypoténuse', 'La bissectrice', 'La hauteur'], answer: 'L’hypoténuse', explain: 'C’est toujours le côté le plus long du triangle rectangle.' },
          { type: 'input', prompt: 'Si c² = 49 (avec c > 0), combien vaut c ?', answer: '7', explain: '√49 = 7 car 7 × 7 = 49.' },
          { type: 'mcq', prompt: 'Un triangle de côtés 3, 4 et 5 est-il rectangle ?', choices: ['Oui', 'Non', 'Seulement isocèle', 'On ne peut pas savoir'], answer: 'Oui', explain: '3² + 4² = 9 + 16 = 25 = 5² : d’après la réciproque, il est rectangle.' }
        ]
      },
      {
        id: 'm4_litteral',
        title: 'Calcul littéral et développement',
        summary: 'Réduire une expression, distribuer et tester une égalité.',
        xpReward: 80,
        sheet: {
          points: [
            'On ne peut additionner que les termes de même famille (les x avec les x, les constantes entre elles).',
            'Développer, c’est transformer un produit en somme.'
          ],
          formula: 'k(a + b) = ka + kb   |   x × x = x²',
          example: '3(x + 4) = 3x + 12. Et 5x − 2x + 7 = 3x + 7.'
        },
        questions: [
          { type: 'mcq', prompt: 'Développe 4(x + 3) :', choices: ['4x + 3', '4x + 12', 'x + 12', '7x'], answer: '4x + 12', explain: '4×x + 4×3 = 4x + 12.' },
          { type: 'input', prompt: 'Combien vaut 2x + 5 quand x = 4 ?', answer: '13', explain: '2×4 + 5 = 8 + 5 = 13.' },
          { type: 'mcq', prompt: 'Réduis : 7x − 3x + 2 − 5', choices: ['4x − 3', '10x − 3', '4x + 7', 'x'], answer: '4x − 3', explain: '7x−3x = 4x et 2−5 = −3.' },
          { type: 'input', prompt: 'Combien vaut x² + 1 quand x = 3 ?', answer: '10', explain: '3² + 1 = 9 + 1 = 10.' }
        ]
      },
      {
        id: 'm4_puissances',
        title: 'Puissances de 10',
        summary: 'Notation scientifique, exposants positifs et négatifs.',
        xpReward: 80,
        sheet: {
          points: [
            '10ⁿ = 1 suivi de n zéros (pour n ≥ 0).',
            '10⁻ⁿ = 0,0...1 (le 1 est au n-ième rang après la virgule).',
            'En notation scientifique, a × 10ⁿ avec 1 ≤ a < 10.'
          ],
          formula: '10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ   |   10ᵃ / 10ᵇ = 10ᵃ⁻ᵇ',
          example: '4 500 = 4,5 × 10³. Et 10² × 10⁵ = 10⁷.'
        },
        questions: [
          { type: 'input', prompt: 'Combien vaut 2³ ?', answer: '8', explain: '2 × 2 × 2 = 8.' },
          { type: 'mcq', prompt: '10⁴ × 10² est égal à :', choices: ['10⁶', '10⁸', '10²', '20⁶'], answer: '10⁶', explain: 'On additionne les exposants : 4 + 2 = 6.' },
          { type: 'mcq', prompt: 'Quelle est l’écriture scientifique de 3 200 ?', choices: ['32 × 10²', '3,2 × 10³', '0,32 × 10⁴', '3,2 × 10²'], answer: '3,2 × 10³', explain: '1 ≤ 3,2 < 10 et 3,2 × 1 000 = 3 200.' },
          { type: 'mcq', prompt: '10⁰ vaut toujours :', choices: ['0', '1', '10', 'Indéfini'], answer: '1', explain: 'Par convention mathématique, pour tout a ≠ 0, a⁰ = 1.' }
        ]
      }
    ],
    '3e': [
      {
        id: 'm3_thales',
        title: 'Théorème de Thalès',
        summary: 'Calculer une longueur grâce aux droites parallèles (style Brevet).',
        xpReward: 90,
        sheet: {
          points: [
            'On applique Thalès lorsque deux droites sont sécantes et coupées par deux droites parallèles.',
            'On écrit les trois rapports égaux en partant du sommet commun.',
            'Un produit en croix donne la longueur manquante.'
          ],
          formula: 'AM / AB = AN / AC = MN / BC',
          example: 'Si AM/AB = 2/5 et BC = 10, alors MN = (2 × 10) / 5 = 4.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quelle condition est indispensable pour appliquer Thalès ?', choices: ['Un angle droit', 'Deux droites parallèles', 'Un cercle', 'Des côtés égaux'], answer: 'Deux droites parallèles', explain: 'Sans droites parallèles, les rapports ne sont pas égaux.' },
          { type: 'input', prompt: 'Si MN/BC = 1/2 et BC = 14 cm, combien vaut MN (cm) ?', answer: '7', explain: 'MN = 14 × (1/2) = 7 cm.' },
          { type: 'input', prompt: 'Si AM = 3, AB = 6 et AC = 10 (parallèles), combien vaut AN ?', answer: '5', explain: '3/6 = 1/2, donc AN = 10 × 1/2 = 5.' },
          { type: 'mcq', prompt: 'La réciproque de Thalès sert à prouver que :', choices: ['Deux droites sont perpendiculaires', 'Deux droites sont parallèles', 'Un angle vaut 60°', 'Un triangle est équilatéral'], answer: 'Deux droites sont parallèles', explain: 'Si les rapports sont égaux et les points alignés dans le même ordre, les droites sont parallèles.' }
        ]
      },
      {
        id: 'm3_fonctions',
        title: 'Fonctions linéaires et affines',
        summary: 'Image, antécédent, coefficient directeur et représentation graphique.',
        xpReward: 90,
        sheet: {
          points: [
            'Une fonction linéaire f(x) = ax est une droite passant par l’origine (0;0).',
            'Une fonction affine f(x) = ax + b est une droite d’ordonnée à l’origine b.',
            'a est le coefficient directeur (la pente).'
          ],
          formula: 'f(x) = ax + b   |   image de x : f(x)',
          example: 'Si f(x) = 3x − 2, l’image de 4 est f(4) = 12 − 2 = 10.'
        },
        questions: [
          { type: 'input', prompt: 'Soit f(x) = 3x + 1. Quelle est l’image de 5 ?', answer: '16', explain: 'f(5) = 3×5 + 1 = 16.' },
          { type: 'input', prompt: 'Soit f(x) = 2x − 4. Quel est l’antécédent de 6 ?', answer: '5', explain: '2x − 4 = 6 ⇒ 2x = 10 ⇒ x = 5.' },
          { type: 'mcq', prompt: 'Quelle fonction est linéaire ?', choices: ['f(x) = 2x + 3', 'f(x) = 5x', 'f(x) = x²', 'f(x) = 4'], answer: 'f(x) = 5x', explain: 'Forme f(x) = ax, sans constante b.' },
          { type: 'mcq', prompt: 'La courbe d’une fonction linéaire passe toujours par :', choices: ['(1 ; 1)', '(0 ; 0)', '(0 ; 1)', '(1 ; 0)'], answer: '(0 ; 0)', explain: 'Pour tout a, f(0) = a × 0 = 0.' }
        ]
      },
      {
        id: 'm3_trigo',
        title: 'Trigonométrie (SOH CAH TOA)',
        summary: 'Cosinus, sinus et tangente dans le triangle rectangle.',
        xpReward: 90,
        sheet: {
          points: [
            'Dans un triangle rectangle, pour un angle aigu α :',
            'Sinus = Opposé / Hypoténuse',
            'Cosinus = Adjacent / Hypoténuse',
            'Tangente = Opposé / Adjacent'
          ],
          formula: 'SOH : sin = O/H   |   CAH : cos = A/H   |   TOA : tan = O/A',
          example: 'Mémorise « SOH CAH TOA » pour ne jamais confondre les trois rapports.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel rapport correspond au cosinus ?', choices: ['Opposé / Hypoténuse', 'Adjacent / Hypoténuse', 'Opposé / Adjacent', 'Hypoténuse / Adjacent'], answer: 'Adjacent / Hypoténuse', explain: 'CAH : Cosinus = Adjacent / Hypoténuse.' },
          { type: 'mcq', prompt: 'Quel rapport correspond à la tangente ?', choices: ['O / H', 'A / H', 'O / A', 'H / O'], answer: 'O / A', explain: 'TOA : Tangente = Opposé / Adjacent.' },
          { type: 'mcq', prompt: 'Pour tout angle aigu, cos(α) et sin(α) sont compris entre :', choices: ['-1 et 0', '0 et 1', '1 et 2', '0 et 90'], answer: '0 et 1', explain: 'Le côté adjacent et l’opposé sont toujours plus courts que l’hypoténuse.' },
          { type: 'mcq', prompt: 'Si tan(α) = 1 (angle aigu), alors α vaut :', choices: ['30°', '45°', '60°', '90°'], answer: '45°', explain: 'Opposé = Adjacent ⇒ angle de 45°.' }
        ]
      }
    ]
  }
};

window.Adilou.CollegeContent.francais = {
  id: 'francais',
  name: 'Français',
  icon: '¶',
  color: '#ec4899',
  lightBg: '#fdf2f8',
  desc: 'Grammaire, conjugaison, figures de style, compréhension et rédaction.',
  levels: {
    '6e': [
      {
        id: 'f6_classes',
        title: 'Classes grammaticales essentielles',
        summary: 'Identifier nom, verbe, adjectif, déterminant et pronom.',
        xpReward: 60,
        sheet: {
          points: [
            'La classe (ou nature) d’un mot ne change jamais : nom, verbe, adjectif, adverbe, préposition...',
            'Le pronom remplace généralement un groupe nominal pour éviter les répétitions.',
            'L’adverbe est invariable.'
          ],
          formula: 'Nature = ce que le mot EST  |  Fonction = le rôle qu’il JOUE',
          example: 'Dans « Le chat noir dort vite » : Le (dét.), chat (nom), noir (adj.), dort (verbe), vite (adverbe).'
        },
        questions: [
          { type: 'mcq', prompt: 'Quelle est la classe du mot « rapidement » ?', choices: ['Nom', 'Adjectif', 'Adverbe', 'Pronom'], answer: 'Adverbe', explain: 'Les mots en -ment qui précisent une action sont généralement des adverbes.' },
          { type: 'mcq', prompt: 'Un adverbe est toujours :', choices: ['Féminin', 'Au pluriel', 'Invariable', 'Conjugable'], answer: 'Invariable', explain: 'Il ne s’accorde ni en genre ni en nombre.' },
          { type: 'mcq', prompt: 'Dans « Elle lit un livre », « Elle » est un :', choices: ['Déterminant', 'Pronom personnel', 'Nom commun', 'Adjectif'], answer: 'Pronom personnel', explain: 'Il remplace un groupe nominal sujet.' },
          { type: 'mcq', prompt: 'Quel mot est un adjectif qualificatif ?', choices: ['Chanter', 'Silencieux', 'Maison', 'Mais'], answer: 'Silencieux', explain: '« Silencieux » qualifie un nom.' }
        ]
      },
      {
        id: 'f6_present',
        title: 'Présent de l’indicatif et futur',
        summary: 'Terminaisons des 3 groupes et pièges fréquents.',
        xpReward: 60,
        sheet: {
          points: [
            'Au présent, 1er groupe (-er) : -e, -es, -e, -ons, -ez, -ent.',
            'Au futur, on ajoute toujours -ai, -as, -a, -ons, -ez, -ont à l’infinitif (ou radical).'
          ],
          formula: 'Futur : -ai, -as, -a, -ons, -ez, -ont',
          example: 'Je finirai, tu finiras, nous irons, ils prendront.'
        },
        questions: [
          { type: 'input', prompt: 'Conjugue « finir » au futur avec « nous ».', answer: 'finirons', explain: 'Infinitif finir + terminaison -ons = finirons.' },
          { type: 'mcq', prompt: 'Comment écrit-on « ils (jouer) » au présent ?', choices: ['ils joues', 'ils jouent', 'ils jouons', 'ils joue'], answer: 'ils jouent', explain: '3e personne du pluriel : terminaison -ent.' },
          { type: 'mcq', prompt: 'Au futur, « je (aller) » s’écrit :', choices: ['j’allerai', 'j’irai', 'j’allais', 'j’ira'], answer: 'j’irai', explain: 'Aller est irrégulier au futur : radical ir-.' },
          { type: 'input', prompt: 'Conjugue « chanter » au présent avec « tu ».', answer: 'chantes', explain: '1er groupe avec « tu » : toujours -es.' }
        ]
      },
      {
        id: 'f6_recit',
        title: 'Compréhension de récit',
        summary: 'Repérer narrateur, temps du récit et schéma narratif.',
        xpReward: 60,
        sheet: {
          points: [
            'Le narrateur est celui qui raconte l’histoire (à distinguer de l’auteur !).',
            'Un récit suit souvent 5 étapes : situation initiale, élément perturbateur, péripéties, résolution, situation finale.'
          ],
          formula: 'Auteur ≠ Narrateur ≠ Personnage',
          example: 'Un récit écrit à la 1re personne (« je ») a souvent un narrateur-personnage.'
        },
        questions: [
          { type: 'mcq', prompt: 'Qui écrit réellement le livre ?', choices: ['Le narrateur', 'L’auteur', 'Le héros', 'Le lecteur'], answer: 'L’auteur', explain: 'L’auteur est la personne réelle.' },
          { type: 'mcq', prompt: 'Quel temps décrit le décor et les habitudes au début d’un conte ?', choices: ['Le futur', 'L’imparfait', 'Le passé simple', 'L’impératif'], answer: 'L’imparfait', explain: 'L’imparfait exprime la durée et la description.' },
          { type: 'mcq', prompt: 'Qu’appelle-t-on « l’élément perturbateur » ?', choices: ['La morale', 'L’événement qui déclenche l’aventure', 'Le titre', 'La fin heureuse'], answer: 'L’événement qui déclenche l’aventure', explain: 'Il vient briser l’équilibre de la situation initiale.' },
          { type: 'mcq', prompt: 'Le passé simple sert surtout à exprimer :', choices: ['Des actions brèves et soudaines', 'Une description longue', 'Un ordre', 'Un souhait'], answer: 'Des actions brèves et soudaines', explain: 'C’est le temps des actions de premier plan.' }
        ]
      }
    ],
    '5e': [
      {
        id: 'f5_cod',
        title: 'Fonctions : Sujet, COD, COI',
        summary: 'Ne plus confondre complément d’objet direct et indirect.',
        xpReward: 70,
        sheet: {
          points: [
            'COD : répond à « qui ? » ou « quoi ? » directement après le verbe.',
            'COI : introduit par une préposition (à, de, pour...) — répond à « à qui ? », « de quoi ? ».'
          ],
          formula: 'Verbe + quoi ? → COD   |   Verbe + à/de quoi ? → COI',
          example: '« Il écrit une lettre (COD) à son ami (COI). »'
        },
        questions: [
          { type: 'mcq', prompt: 'Dans « Léa mange une pomme », « une pomme » est :', choices: ['Sujet', 'COD', 'COI', 'Attribut'], answer: 'COD', explain: 'Léa mange quoi ? Une pomme (sans préposition).' },
          { type: 'mcq', prompt: 'Dans « Il parle à son professeur », « à son professeur » est :', choices: ['COD', 'COI', 'Sujet', 'CCT'], answer: 'COI', explain: 'Introduit par la préposition « à ».' },
          { type: 'mcq', prompt: 'Comment trouve-t-on le sujet d’un verbe ?', choices: ['En posant « quand ? »', 'En encadrant par « C’est… qui »', 'En cherchant un adjectif', 'En lisant la fin'], answer: 'En encadrant par « C’est… qui »', explain: '« C’est Léa qui mange. »' },
          { type: 'mcq', prompt: 'Dans « Elle se souvient de ce voyage », « de ce voyage » est :', choices: ['COD', 'COI', 'Complément du nom', 'CCL'], answer: 'COI', explain: 'Se souvenir de quoi ? → COI.' }
        ]
      },
      {
        id: 'f5_passe_simple',
        title: 'Passé simple et imparfait',
        summary: 'Alterner premier plan (actions) et arrière-plan (descriptions).',
        xpReward: 70,
        sheet: {
          points: [
            '1er groupe au passé simple : -ai, -as, -a, -âmes, -âtes, -èrent.',
            'Imparfait : toujours -ais, -ais, -ait, -ions, -iez, -aient.'
          ],
          formula: 'Habitude/décor → Imparfait  |  Action soudaine → Passé simple',
          example: '« Il pleuvait (imp.) quand l’éclair tomba (PS). »'
        },
        questions: [
          { type: 'mcq', prompt: 'Quelle forme est au passé simple (il) ?', choices: ['il parlait', 'il parla', 'il parlera', 'il parle'], answer: 'il parla', explain: '1er groupe, 3e personne du singulier : -a.' },
          { type: 'input', prompt: 'Conjugue « finir » à l’imparfait avec « nous ».', answer: 'finissions', explain: 'Radical finiss- + -ions = finissions.' },
          { type: 'mcq', prompt: 'Complète : « Soudain, la porte … »', choices: ['s’ouvrait', 's’ouvrit', 's’ouvrira', 's’ouvre'], answer: 's’ouvrit', explain: '« Soudain » annonce une action brève → passé simple.' },
          { type: 'mcq', prompt: 'Terminaison de « ils » au passé simple (1er groupe) :', choices: ['-aient', '-èrent', '-ont', '-ent'], answer: '-èrent', explain: 'Ex : ils marchèrent, ils chantèrent.' }
        ]
      },
      {
        id: 'f5_poesie',
        title: 'Poésie et comparaisons',
        summary: 'Vers, strophes, rimes et différence comparaison / métaphore.',
        xpReward: 70,
        sheet: {
          points: [
            'Un vers de 12 syllabes s’appelle un alexandrin.',
            'Comparaison : utilise un outil comparatif (comme, tel, pareil à...).',
            'Métaphore : rapprochement sans outil de comparaison.'
          ],
          formula: 'Comparaison = A + comme + B  |  Métaphore = A est B (sans « comme »)',
          example: '« Fort comme un lion » (comparaison) vs « Ce lion sur le terrain » (métaphore).'
        },
        questions: [
          { type: 'mcq', prompt: 'Un vers de 12 syllabes est un :', choices: ['Décasyllabe', 'Octosyllabe', 'Alexandrin', 'Haïku'], answer: 'Alexandrin', explain: 'L’alexandrin compte 12 syllabes.' },
          { type: 'mcq', prompt: '« Ses yeux sont des étoiles » est une :', choices: ['Comparaison', 'Métaphore', 'Hyperbole', 'Anaphore'], answer: 'Métaphore', explain: 'Aucun outil comparatif (« comme ») n’est présent.' },
          { type: 'mcq', prompt: 'Schéma de rimes ABAB :', choices: ['Plates', 'Croisées', 'Embrassées', 'Libres'], answer: 'Croisées', explain: 'Les rimes alternent une ligne sur deux.' },
          { type: 'mcq', prompt: 'Une strophe de 4 vers s’appelle un :', choices: ['Tercet', 'Distique', 'Quatrain', 'Sonnet'], answer: 'Quatrain', explain: 'Quatrain = 4 vers.' }
        ]
      }
    ],
    '4e': [
      {
        id: 'f4_figures',
        title: 'Figures de style indispensables',
        summary: 'Métaphore, personnification, hyperbole, antithèse et anaphore.',
        xpReward: 80,
        sheet: {
          points: [
            'Personnification : donner des traits humains à un objet ou un élément naturel.',
            'Hyperbole : exagération volontaire (ex : « mourir de rire »).',
            'Anaphore : répétition d’un mot en début de vers ou de phrase.',
            'Antithèse : rapprochement de deux mots opposés.'
          ],
          formula: 'Repère l’effet recherché (émotion, insistance, contraste, image).',
          example: '« Le vent hurle sa colère » → personnification.'
        },
        questions: [
          { type: 'mcq', prompt: '« Je meurs de faim ! » est une :', choices: ['Litote', 'Hyperbole', 'Antithèse', 'Oxymore'], answer: 'Hyperbole', explain: 'C’est une exagération volontaire.' },
          { type: 'mcq', prompt: '« La ville s’endort doucement » est une :', choices: ['Personnification', 'Anaphore', 'Comparaison', 'Assonance'], answer: 'Personnification', explain: 'Dormir est une action humaine attribuée à la ville.' },
          { type: 'mcq', prompt: '« Obscure clarté » associe deux contraires collés. C’est un :', choices: ['Pléonasme', 'Oxymore', 'Euphémisme', 'Allégorie'], answer: 'Oxymore', explain: 'Deux termes opposés dans le même groupe.' },
          { type: 'mcq', prompt: 'Répéter « Moi, je... » au début de trois phrases est une :', choices: ['Anaphore', 'Métaphore', 'Litote', 'Ironie'], answer: 'Anaphore', explain: 'Répétition en tête de phrase ou de vers.' }
        ]
      },
      {
        id: 'f4_subjonctif',
        title: 'Le subjonctif présent',
        summary: 'Exprimer le doute, la volonté, la nécessité ou le souhait.',
        xpReward: 80,
        sheet: {
          points: [
            'On emploie souvent le subjonctif après « il faut que », « bien que », « avant que », « je veux que ».',
            'Terminaisons régulières : -e, -es, -e, -ions, -iez, -ent.'
          ],
          formula: 'Il faut que + verbe au subjonctif',
          example: 'Il faut que tu fasses attention, que nous soyons prêts.'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « Il faut que tu … à l’heure. »', choices: ['est', 'sois', 'sera', 'étais'], answer: 'sois', explain: '« Il faut que » entraîne le subjonctif : sois.' },
          { type: 'mcq', prompt: 'Quelle conjonction appelle le subjonctif ?', choices: ['Parce que', 'Bien que', 'Lorsque', 'Puisque'], answer: 'Bien que', explain: '« Bien que » exprime la concession et exige le subjonctif.' },
          { type: 'input', prompt: 'Conjugue « faire » au subjonctif présent avec « je » (sans « que »).', answer: 'fasse', explain: 'Subjonctif de faire : que je fasse.' },
          { type: 'mcq', prompt: 'Le subjonctif sert à exprimer :', choices: ['Une certitude absolue', 'Un souhait, doute ou ordre indirect', 'Une action future sûre', 'Une simple description'], answer: 'Un souhait, doute ou ordre indirect', explain: 'C’est le mode de l’incertitude et de la subjectivité.' }
        ]
      },
      {
        id: 'f4_argumenter',
        title: 'Argumenter et connecteurs logiques',
        summary: 'Structurer thèse, arguments, exemples et connecteurs.',
        xpReward: 80,
        sheet: {
          points: [
            'Thèse = l’opinion défendue.',
            'Arguments = les idées qui justifient la thèse.',
            'Exemples = faits concrets qui illustrent un argument.'
          ],
          formula: 'Thèse → Connecteur → Argument → Exemple concret',
          example: 'De plus (ajout), cependant (opposition), donc (conséquence), car (cause).'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel connecteur exprime la conséquence ?', choices: ['Cependant', 'Donc', 'Car', 'Malgré'], answer: 'Donc', explain: '« Donc » introduit le résultat d’une idée.' },
          { type: 'mcq', prompt: 'Quel connecteur exprime la cause ?', choices: ['Ainsi', 'Parce que', 'Pourtant', 'En outre'], answer: 'Parce que', explain: '« Parce que » donne la raison.' },
          { type: 'mcq', prompt: '« Cependant » exprime :', choices: ['L’ajout', 'La conclusion', 'L’opposition', 'Le temps'], answer: 'L’opposition', explain: 'Synonyme de « toutefois », « néanmoins ».' },
          { type: 'mcq', prompt: 'Dans un texte argumentatif, l’opinion défendue s’appelle :', choices: ['La thèse', 'La strophe', 'Le récit', 'La rime'], answer: 'La thèse', explain: 'C’est la position principale de l’auteur.' }
        ]
      }
    ],
    '3e': [
      {
        id: 'f3_reecriture',
        title: 'Accords et réécriture (Brevet)',
        summary: 'Maîtriser l’accord du participe passé et les changements de temps/sujet.',
        xpReward: 90,
        sheet: {
          points: [
            'Avec « être », le participe passé s’accorde avec le sujet.',
            'Avec « avoir », il ne s’accorde jamais avec le sujet — seulement avec le COD s’il est placé avant le verbe.'
          ],
          formula: 'Être → accord avec Sujet  |  Avoir → accord avec COD placé AVANT',
          example: '« Les fleurs que j’ai cueillies » (COD « que » = les fleurs, avant le verbe).'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « Elles sont … hier. »', choices: ['arrivé', 'arrivée', 'arrivés', 'arrivées'], answer: 'arrivées', explain: 'Auxiliaire être → accord féminin pluriel avec « Elles ».' },
          { type: 'mcq', prompt: 'Complète : « Les livres que j’ai … sont passionnants. »', choices: ['lu', 'lus', 'lue', 'lues'], answer: 'lus', explain: 'COD « que » (= les livres, masc. pl.) placé avant « avoir ».' },
          { type: 'mcq', prompt: 'Complète : « Ils ont … leurs devoirs. »', choices: ['terminé', 'terminés', 'terminée', 'terminées'], answer: 'terminé', explain: 'COD « leurs devoirs » placé APRÈS le verbe : pas d’accord.' },
          { type: 'mcq', prompt: 'Dans « Se parler », le participe passé « parlé » est :', choices: ['Variable', 'Invariable', 'Au féminin', 'Au pluriel'], answer: 'Invariable', explain: 'On parle À quelqu’un (COI), jamais de COD.' }
        ]
      },
      {
        id: 'f3_concordance',
        title: 'Propositions subordonnées',
        summary: 'Relative, complétive et circonstancielle (cause, but, concession).',
        xpReward: 90,
        sheet: {
          points: [
            'Subordonnée relative : introduite par un pronom relatif (qui, que, dont, où), complète un nom.',
            'Subordonnée conjonctive complétive : souvent COD du verbe (ex : « Je pense que... »).',
            'Circonstancielle : précise le temps, la cause, le but ou la concession.'
          ],
          formula: 'Pronom relatif (qui/que/dont/où) + nom antécédent → Relative',
          example: '« Le livre que tu lis est captivant » → « que tu lis » complète « le livre ».'
        },
        questions: [
          { type: 'mcq', prompt: 'Dans « Le film que j’ai vu », « que j’ai vu » est une subordonnée :', choices: ['Relative', 'Circonstancielle de but', 'Indépendante', 'Infinitive'], answer: 'Relative', explain: 'Introduite par le pronom relatif « que », elle complète « le film ».' },
          { type: 'mcq', prompt: '« Bien qu’il pleuve, nous sortons » exprime :', choices: ['La cause', 'La concession', 'Le but', 'La conséquence'], answer: 'La concession', explain: '« Bien que » oppose deux faits.' },
          { type: 'mcq', prompt: 'Quel mot n’est PAS un pronom relatif ?', choices: ['qui', 'dont', 'où', 'car'], answer: 'car', explain: '« car » est une conjonction de coordination.' },
          { type: 'mcq', prompt: '« Afin que » introduit une idée de :', choices: ['But', 'Cause', 'Temps', 'Comparaison'], answer: 'But', explain: 'Synonyme de « pour que ».' }
        ]
      },
      {
        id: 'f3_argumentatif',
        title: 'Sujet de réflexion (Brevet)',
        summary: 'Méthode en 4 étapes : intro, paragraphes argumentés, nuance, conclusion.',
        xpReward: 90,
        sheet: {
          points: [
            'Introduction : accroche, reformulation du sujet, problématique.',
            'Développement : 2 ou 3 paragraphes (1 idée = 1 argument + 1 exemple précis).',
            'Conclusion : bilan bref et ouverture.'
          ],
          formula: 'Intro → Thèse (2 arg.) → Nuance/Limites → Conclusion',
          example: 'Toujours citer un exemple réel, historique ou littéraire précis.'
        },
        questions: [
          { type: 'mcq', prompt: 'Que contient obligatoirement une introduction ?', choices: ['Tous les exemples', 'La problématique', 'La morale finale', 'Un dialogue'], answer: 'La problématique', explain: 'Elle annonce la question à laquelle le devoir répond.' },
          { type: 'mcq', prompt: 'Un bon paragraphe argumenté associe :', choices: ['Une rime et un verbe', 'Un argument et un exemple précis', 'Trois titres', 'Des abréviations'], answer: 'Un argument et un exemple précis', explain: 'L’exemple rend l’argument concret et convaincant.' },
          { type: 'mcq', prompt: 'À quoi sert la nuance (« cependant », « toutefois ») ?', choices: ['À se contredire', 'À montrer qu’on réfléchit aux limites', 'À finir plus vite', 'À faire une blague'], answer: 'À montrer qu’on réfléchit aux limites', explain: 'Elle rend la réflexion plus mature et complète.' },
          { type: 'mcq', prompt: 'Quel registre de langue faut-il utiliser au Brevet ?', choices: ['Familier', 'Courant ou soutenu', 'SMS', 'Argotique'], answer: 'Courant ou soutenu', explain: 'Un écrit scolaire exige un vocabulaire précis et soigné.' }
        ]
      }
    ]
  }
};
