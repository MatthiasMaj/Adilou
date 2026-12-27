window.Adilou = window.Adilou || {};

window.Adilou.Config = {
  LEVELS: [
    {
      id: 'PS',
      shortName: 'PS',
      name: 'Petite Section',
      age: '3-4 ans',
      cycle: 'maternelle',
      color: '#ec4899',
      emoji: '🐣',
      autoSpeak: true,
      description: 'Couleurs, formes, chiffres de 1 à 5 et animaux.'
    },
    {
      id: 'MS',
      shortName: 'MS',
      name: 'Moyenne Section',
      age: '4-5 ans',
      cycle: 'maternelle',
      color: '#f97316',
      emoji: '🐥',
      autoSpeak: true,
      description: 'Lettres, syllabes frappées, chiffres jusqu’à 10 et suites.'
    },
    {
      id: 'GS',
      shortName: 'GS',
      name: 'Grande Section',
      age: '5-6 ans',
      cycle: 'maternelle',
      color: '#eab308',
      emoji: '🦋',
      autoSpeak: true,
      description: 'Sons d’attaque, petits mots, additions visuelles et saisons.'
    },
    {
      id: 'CP',
      shortName: 'CP',
      name: 'CP',
      age: '6-7 ans',
      cycle: 'cycle2',
      color: '#22c55e',
      emoji: '🌱',
      autoSpeak: false,
      description: 'Syllabes, sons complexes, calcul jusqu’à 20 et l’heure pile.'
    },
    {
      id: 'CE1',
      shortName: 'CE1',
      name: 'CE1',
      age: '7-8 ans',
      cycle: 'cycle2',
      color: '#14b8a6',
      emoji: '🐬',
      autoSpeak: false,
      description: 'Verbes et noms, présent, tables ×2 à ×5 et calcul mental.'
    },
    {
      id: 'CE2',
      shortName: 'CE2',
      name: 'CE2',
      age: '8-9 ans',
      cycle: 'cycle2',
      color: '#3b82f6',
      emoji: '🦊',
      autoSpeak: false,
      description: 'Classes de mots, futur, tables ×2 à ×9, périmètres et système solaire.'
    },
    {
      id: 'CM1',
      shortName: 'CM1',
      name: 'CM1',
      age: '9-10 ans',
      cycle: 'cycle3',
      color: '#8b5cf6',
      emoji: '🦅',
      autoSpeak: false,
      description: 'Homophones, passé composé, fractions, divisions et géographie.'
    },
    {
      id: 'CM2',
      shortName: 'CM2',
      name: 'CM2',
      age: '10-11 ans',
      cycle: 'cycle3',
      color: '#6366f1',
      emoji: '🚀',
      autoSpeak: false,
      description: 'Analyse de phrases, décimaux, pourcentages, aires et histoire.'
    }
  ],

  SUBJECTS: [
    {
      id: 'francais',
      name: 'La Maison des Mots',
      icon: '🏠',
      color: '#ef4444',
      bg: '#fee2e2',
      subtitles: {
        maternelle: 'Couleurs, Lettres & Sons',
        cycle2: 'Lecture, Grammaire & Conjugaison',
        cycle3: 'Français, Orthographe & Verbes'
      }
    },
    {
      id: 'maths',
      name: 'La Tour des Nombres',
      icon: '🔭',
      color: '#3b82f6',
      bg: '#dbeafe',
      subtitles: {
        maternelle: 'Compter & Formes',
        cycle2: 'Calcul, Tables & Heure',
        cycle3: 'Fractions, Décimaux & Géométrie'
      }
    },
    {
      id: 'decouverte',
      name: 'La Serre Découverte',
      icon: '🌿',
      color: '#22c55e',
      bg: '#dcfce7',
      subtitles: {
        maternelle: 'Animaux & Saisons',
        cycle2: 'Nature, Espace & Temps',
        cycle3: 'Sciences, Histoire & Géo'
      }
    },
    {
      id: 'logique',
      name: 'Le Labo Malice',
      icon: '🧩',
      color: '#8b5cf6',
      bg: '#ede9fe',
      subtitles: {
        maternelle: 'Intrus, Suites & Mémory',
        cycle2: 'Suites Logiques & Mémory',
        cycle3: 'Énigmes, Logique & Mémory'
      }
    }
  ],

  AVATARS: [
    { id: 'explorateur', name: 'Explorateur', emoji: '🧭', bg: '#ffedd5', hat: 'explorer' },
    { id: 'astronaute', name: 'Astronaute', emoji: '🧑‍🚀', bg: '#dbeafe', hat: 'star' },
    { id: 'jardinier', name: 'Jardinier', emoji: '🌻', bg: '#dcfce7', hat: 'leaf' },
    { id: 'artiste', name: 'Artiste', emoji: '🎨', bg: '#fce7f3', hat: 'beret' },
    { id: 'magicien', name: 'Magicien', emoji: '🧙', bg: '#ede9fe', hat: 'wizard' },
    { id: 'pirate', name: 'Pirate', emoji: '🏴‍☠️', bg: '#fef3c7', hat: 'bandana' }
  ],

  KINGDOM_RANKS: [
    { min: 0, max: 3, name: 'Campement d’Adilou', emoji: '⛺' },
    { min: 4, max: 9, name: 'Petit Hameau', emoji: '🏡' },
    { min: 10, max: 17, name: 'Bourg Animé', emoji: '🏘️' },
    { min: 18, max: 26, name: 'Belle Cité', emoji: '🏰' },
    { min: 27, max: 35, name: 'Grand Royaume', emoji: '👑' },
    { min: 36, max: 40, name: 'Empire Légendaire', emoji: '🌟' }
  ],

  KINGDOM_BUILDINGS: [
    {
      id: 'chateau', name: 'Château Royal', emoji: '🏰', category: 'Coeur du village',
      cx: 20, cz: 11, baseY: 4, radius: 3,
      desc: 'Le cœur battant du Royaume d’Adilou.',
      levels: [
        { name: 'Campement d’Adilou', cost: 0, minStars: 0, unlocksNpc: 'Adilou le Renard & Maire Lucas' },
        { name: 'Mairie en bois', cost: 25, minStars: 0, unlocksNpc: 'Bannière dorée & lanternes' },
        { name: 'Manoir de pierre', cost: 50, minStars: 6, unlocksNpc: 'Garde Royal Arthur' },
        { name: 'Citadelle Royale', cost: 90, minStars: 15, unlocksNpc: 'Donjon & tours en diamant' }
      ]
    },
    {
      id: 'place', name: 'Place Centrale', emoji: '⛲', category: 'Coeur du village',
      cx: 20, cz: 20, baseY: 4, radius: 2,
      desc: 'Le carrefour joyeux où tous les habitants se retrouvent.',
      levels: [
        { name: 'Puits du Village', cost: 15, minStars: 0, unlocksNpc: 'Zoé la Fleuriste' },
        { name: 'Fontaine Fleurie', cost: 30, minStars: 2, unlocksNpc: 'Chiot Filou' },
        { name: 'Place du Marché', cost: 55, minStars: 8, unlocksNpc: 'Étal coloré & lanternes' },
        { name: 'Monument des Champions', cost: 95, minStars: 16, unlocksNpc: 'Statue dorée & jet d’eau' }
      ]
    },
    {
      id: 'maison_nord', name: 'Maison du Nord', emoji: '🏡', category: 'Habitations',
      cx: 10, cz: 13, baseY: 4, radius: 2,
      desc: 'Une maison chaleureuse pour accueillir tes habitants.',
      levels: [
        { name: 'Cabane en Bois', cost: 15, minStars: 0, unlocksNpc: 'Maya l’Exploratrice' },
        { name: 'Maison à Colombages', cost: 30, minStars: 3, unlocksNpc: 'Chaton Moustache' },
        { name: 'Villa en Briques', cost: 55, minStars: 8, unlocksNpc: 'Cheminée fumante & jardin' },
        { name: 'Manoir Fleuri', cost: 85, minStars: 14, unlocksNpc: 'Terrasse dorée & véranda' }
      ]
    },
    {
      id: 'maison_sud', name: 'Maison du Sud', emoji: '🥖', category: 'Artisanat',
      cx: 20, cz: 30, baseY: 4, radius: 2,
      desc: 'L’atelier où naissent de bons gâteaux et de belles idées.',
      levels: [
        { name: 'Atelier Charpentier', cost: 15, minStars: 0, unlocksNpc: 'Léo le Boulanger' },
        { name: 'Boulangerie Fumante', cost: 30, minStars: 3, unlocksNpc: 'Four en briques & fumée' },
        { name: 'Grande Auberge', cost: 55, minStars: 8, unlocksNpc: 'Balcon & enseignes lumineuses' },
        { name: 'Palais des Artistes', cost: 85, minStars: 14, unlocksNpc: 'Dôme festif & mosaïques' }
      ]
    },
    {
      id: 'bibliotheque', name: 'Bibliothèque', emoji: '📚', category: 'Français',
      cx: 9, cz: 21, baseY: 4, radius: 2,
      desc: 'Le repaire des histoires, des lettres et des poèmes.',
      levels: [
        { name: 'Kiosque à Livres', cost: 20, minStars: 0, unlocksNpc: 'Clara la Lectrice' },
        { name: 'Bibliothèque Briques', cost: 40, minStars: 4, unlocksNpc: 'Étagères pleines de livres' },
        { name: 'Tour des Contes', cost: 65, minStars: 10, unlocksNpc: 'Hibou Sage' },
        { name: 'Académie Magique', cost: 100, minStars: 18, unlocksNpc: 'Toit céleste & flèche d’or' }
      ]
    },
    {
      id: 'observatoire', name: 'Observatoire', emoji: '🔭', category: 'Maths',
      cx: 31, cz: 13, baseY: 4, radius: 2,
      desc: 'Ici on calcule les distances jusqu’aux étoiles !',
      levels: [
        { name: 'Tour de Pierre', cost: 20, minStars: 0, unlocksNpc: 'Théo l’Astronome' },
        { name: 'Tour Horloge', cost: 40, minStars: 4, unlocksNpc: 'Cadran doré lumineux' },
        { name: 'Observatoire Vitré', cost: 65, minStars: 10, unlocksNpc: 'Coupole de verre bleue' },
        { name: 'Grande Flèche Céleste', cost: 100, minStars: 18, unlocksNpc: 'Astrolabe d’or en rotation' }
      ]
    },
    {
      id: 'moulin', name: 'Moulin à Vent', emoji: '🌾', category: 'Logique',
      cx: 11, cz: 29, baseY: 4, radius: 2,
      desc: 'Ses grandes ailes tournent avec la brise du village.',
      levels: [
        { name: 'Petite Grange', cost: 18, minStars: 0, unlocksNpc: 'Noé le Meunier & Mouton' },
        { name: 'Moulin à Vent Animé', cost: 35, minStars: 3, unlocksNpc: 'Mouton Coton & ailes 3D' },
        { name: 'Grand Moulin Pierre', cost: 60, minStars: 9, unlocksNpc: 'Haute tour & double étage' },
        { name: 'Moulin Doré Géant', cost: 90, minStars: 16, unlocksNpc: 'Ailes géantes dorées' }
      ]
    },
    {
      id: 'serre', name: 'Serre Royale', emoji: '🌿', category: 'Découverte',
      cx: 29, cz: 21, baseY: 4, radius: 2,
      desc: 'Un écrin de nature, d’arbres rares et de cascades.',
      levels: [
        { name: 'Jardin de Bouleau', cost: 18, minStars: 0, unlocksNpc: 'Jade la Botaniste' },
        { name: 'Serre Vitrée', cost: 35, minStars: 3, unlocksNpc: 'Verrière & fleurs rares' },
        { name: 'Jardin à Cascade', cost: 60, minStars: 9, unlocksNpc: 'Source d’eau & arches' },
        { name: 'Palais de Cristal', cost: 90, minStars: 16, unlocksNpc: 'Dôme diamant & lanternes' }
      ]
    },
    {
      id: 'port', name: 'Port & Phare', emoji: '⛵', category: 'Aventure',
      cx: 30, cz: 30, baseY: 3, radius: 3,
      desc: 'Le départ des bateaux vers les océans lointains.',
      levels: [
        { name: 'Ponton & Barque', cost: 25, minStars: 2, unlocksNpc: 'Capitaine Sam' },
        { name: 'Port & Voilier', cost: 45, minStars: 5, unlocksNpc: 'Mouette Éclair & voilier' },
        { name: 'Phare Lumineux', cost: 75, minStars: 12, unlocksNpc: 'Phare rayé & faisceau 3D' },
        { name: 'Grand Port Explorateur', cost: 110, minStars: 20, unlocksNpc: 'Quai d’or & phare géant' }
      ]
    },
    {
      id: 'tour_guet', name: 'Belvédère Colline', emoji: '🎈', category: 'Merveille',
      cx: 20, cz: 4, baseY: 6, radius: 2,
      desc: 'Perché tout en haut de la colline pour voir tout le Royaume !',
      levels: [
        { name: 'Belvédère Colline', cost: 30, minStars: 4, unlocksNpc: 'Inès la Vigie' },
        { name: 'Tour de Guet', cost: 55, minStars: 8, unlocksNpc: 'Flamme & toit fortifié' },
        { name: 'Quai Montgolfière', cost: 85, minStars: 14, unlocksNpc: 'Montgolfière 3D flottante' },
        { name: 'Citadelle Céleste', cost: 130, minStars: 22, unlocksNpc: 'Petit Dragon Ignis' }
      ]
    }
  ],

  STICKERS: [
    { id: 'premier_pas', name: 'Premier Pas', emoji: '🎉', desc: 'Termine ta 1re aventure' },
    { id: 'amateur_mots', name: 'Ami des Mots', emoji: '📚', desc: 'Termine 1 session Français' },
    { id: 'as_nombres', name: 'As des Nombres', emoji: '🔢', desc: 'Termine 1 session Maths' },
    { id: 'curieux_nature', name: 'Explorateur Nature', emoji: '🌍', desc: 'Termine 1 session Découverte' },
    { id: 'genie_malice', name: 'Esprit Malicieux', emoji: '🧠', desc: 'Termine 1 session Logique' },
    { id: 'score_parfait', name: 'Sans Faute !', emoji: '💎', desc: 'Obtiens 3 étoiles dans une session' },
    { id: 'graine_plantee', name: 'Première Pierre', emoji: '🧱', desc: 'Construis ou améliore un bâtiment du Royaume' },
    { id: 'fleur_eclot', name: 'Merveille Nv.4', emoji: '🏰', desc: 'Améliore un bâtiment au niveau 4' },
    { id: 'compagnon_jardin', name: 'Village Vivant', emoji: '🧑‍🌾', desc: 'Accueille 5 habitants dans ton Royaume' },
    { id: 'decor_jardin', name: 'Architecte', emoji: '🏛️', desc: 'Construis 3 bâtiments différents' },
    { id: 'pop_ballons', name: 'Chasseur d’Étoiles', emoji: '🎈', desc: 'Marque 100 pts à Attrape-Étoiles' },
    { id: 'super_ballons', name: 'Roi des Nuages', emoji: '👑', desc: 'Marque 250 pts à Attrape-Étoiles' },
    { id: 'artiste_en_herbe', name: 'Petit Picasso', emoji: '🎨', desc: 'Ouvre l’Atelier de Peinture' },
    { id: 'petit_batisseur', name: 'Petit Bâtisseur', emoji: '🧱', desc: 'Construis dans AdilouCraft 3D' },
    { id: 'trois_aventures', name: 'Aventurier', emoji: '🧭', desc: 'Termine 3 aventures' },
    { id: 'cinq_aventures', name: 'Voyageur', emoji: '🚀', desc: 'Termine 5 aventures' },
    { id: 'dix_aventures', name: 'Super Héros', emoji: '🦸', desc: 'Termine 10 aventures' },
    { id: 'collection_etoiles_10', name: 'Pluie d’Étoiles', emoji: '🌟', desc: 'Gagne 10 étoiles au total' },
    { id: 'collection_etoiles_25', name: 'Constellation', emoji: '✨', desc: 'Gagne 25 étoiles au total' },
    { id: 'collection_soleils_100', name: 'Grand Soleil', emoji: '☀️', desc: 'Possède 100 soleils' },
    { id: 'multi_monde', name: 'Touche-à-Tout', emoji: '🌈', desc: 'Essaie les 4 maisons du village' },
    { id: 'maternelle_star', name: 'Bébé Génie', emoji: '🐣', desc: 'Termine une session PS, MS ou GS' },
    { id: 'cycle2_star', name: 'Champion Lecteur', emoji: '🐬', desc: 'Termine une session CP, CE1 ou CE2' },
    { id: 'cycle3_star', name: 'Grand Savant', emoji: '🦉', desc: 'Termine une session CM1 ou CM2' },
    { id: 'vacances_3j', name: '3 Défis du Jour', emoji: '⚡', desc: 'Réussis 3 Défis du Jour' },
    { id: 'vacances_7j', name: '7 Défis du Jour', emoji: '🔥', desc: 'Réussis 7 Défis du Jour' },
    { id: 'vacances_14j', name: 'Maître des Défis', emoji: '🏅', desc: 'Réussis 14 Défis du Jour' },
    { id: 'etoiles_50', name: 'Super Galaxie', emoji: '🌠', desc: 'Gagne 50 étoiles au total' },
    { id: 'etoiles_100', name: 'Légende d’Adilou', emoji: '🏆', desc: 'Gagne 100 étoiles au total' },
    { id: 'super_lecteur', name: 'Super Lecteur', emoji: '📖', desc: '5 sessions en Français' },
    { id: 'roi_calcul', name: 'Roi du Calcul', emoji: '🧮', desc: '5 sessions en Maths' },
    { id: 'savant_monde', name: 'Curieux du Monde', emoji: '🗺️', desc: '5 sessions en Découverte' },
    { id: 'maitre_memory', name: 'As de la Logique', emoji: '🧩', desc: '5 sessions en Logique' },
    { id: 'grand_jardinier', name: 'Grand Bâtisseur', emoji: '👑', desc: 'Atteins 10 niveaux de bâtiments' },
    { id: 'vingt_aventures', name: 'Globe-Trotter', emoji: '✈️', desc: 'Termine 20 aventures' },
    { id: 'collectionneur', name: 'Collectionneur', emoji: '🎁', desc: 'Débloque 15 autocollants' },
    { id: 'premier_puzzle', name: 'Premier Puzzle', emoji: '🧩', desc: 'Assemble ton 1er puzzle' },
    { id: 'maitre_puzzle', name: 'Maître du Puzzle', emoji: '🖼️', desc: 'Assemble 5 puzzles différents' },
    { id: 'champion_puzzle', name: 'Défi Géant', emoji: '👑', desc: 'Termine un puzzle de 70 ou 100 pièces' },
    { id: 'architecte_3d', name: 'Architecte 3D', emoji: '🏰', desc: 'Réussis 3 défis dans AdilouCraft 3D' }
  ],

  MASCOT_LINES: {
    welcome: [
      'Coucou {name} ! Où veux-tu aller aujourd’hui ?',
      'Super de te revoir {name} ! Choisis une maison pour gagner des étoiles !',
      'Coucou {name} ! Prêt pour tes défis en {levelName} ? On apprend et on s’amuse ensemble !'
    ],
    correct: [
      'Bravo ! Tu as trouvé !',
      'Génial ! Quel champion !',
      'Ouiiii ! Bien joué !',
      'Fantastique ! Continue comme ça !',
      'Superbe réponse !'
    ],
    retry: [
      'Pas tout à fait ! Regarde mon indice et réessaie.',
      'Oups, presque ! Tu peux y arriver, essaie encore !',
      'Courage ! Je te donne un petit coup de pouce.'
    ]
  },

  getLevel(id) {
    return this.LEVELS.find(l => l.id === id) || this.LEVELS[0];
  },

  getSubject(id) {
    return this.SUBJECTS.find(s => s.id === id) || this.SUBJECTS[0];
  },

  getAvatar(id) {
    return this.AVATARS.find(a => a.id === id) || this.AVATARS[0];
  },

  getKingdomBuilding(id) {
    return this.KINGDOM_BUILDINGS.find(b => b.id === id) || null;
  },

  getKingdomRank(totalLevels) {
    return this.KINGDOM_RANKS.find(r => totalLevels >= r.min && totalLevels <= r.max) || this.KINGDOM_RANKS[this.KINGDOM_RANKS.length - 1];
  }
};
