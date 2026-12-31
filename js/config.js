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
    { min: 0, max: 4, name: 'Campement d’Adilou', emoji: '⛺' },
    { min: 5, max: 12, name: 'Petit Hameau', emoji: '🏡' },
    { min: 13, max: 22, name: 'Village Animé', emoji: '🏘️' },
    { min: 23, max: 34, name: 'Bourg Florissant', emoji: '🏛️' },
    { min: 35, max: 46, name: 'Grand Royaume', emoji: '🏰' },
    { min: 47, max: 56, name: 'Royaume Légendaire', emoji: '👑' }
  ],

  KINGDOM_STYLES: [
    { id: 'plaines', name: 'Village des Plaines', emoji: '🌿', price: 0, desc: 'Chêne clair, pavés gris, crépi crème et tuiles chaudes.' },
    { id: 'taiga', name: 'Village de la Taïga', emoji: '🌲', price: 35, desc: 'Sapin sombre, pierre moussue et grands conifères.' },
    { id: 'neige', name: 'Village Alpin', emoji: '❄️', price: 45, desc: 'Chalets sombres, toits enneigés et lanternes chaleureuses.' },
    { id: 'desert', name: 'Village Oasis', emoji: '🏜️', price: 50, desc: 'Grès sculpté, toits-terrasses à voiles et palmiers.' },
    { id: 'cerisiers', name: 'Village Cerisiers', emoji: '🌸', price: 65, desc: 'Bois de cerisier, murs blancs, toits sombres et sakuras.' }
  ],

  KINGDOM_SEASONS: [
    { id: 'printemps', name: 'Printemps', emoji: '🌸', desc: 'Prairies vertes & pétales' },
    { id: 'ete', name: 'Été', emoji: '☀️', desc: 'Grand soleil & papillons' },
    { id: 'automne', name: 'Automne', emoji: '🍂', desc: 'Feuilles rousses & dorées' },
    { id: 'hiver', name: 'Hiver', emoji: '❄️', desc: 'Neige, glace & flocons' }
  ],

  KINGDOM_BUILDINGS: [
    {
      id: 'chateau', name: 'Hôtel de Ville', emoji: '🏛️', category: 'Cœur du village',
      cx: 0, cz: -17, baseY: 5, w: 11, d: 9, radius: 5,
      desc: 'La maison du maire et le cœur du village.',
      levels: [
        { name: 'Campement d’Adilou', cost: 0, minStars: 0, unlocksNpc: 'Adilou le Renard & Maire Lucas' },
        { name: 'Maison du Maire', cost: 25, minStars: 0, unlocksNpc: 'Porche en bois & bannières' },
        { name: 'Hôtel de Ville', cost: 50, minStars: 6, unlocksNpc: 'Garde Royal Arthur & clocher' },
        { name: 'Grand Manoir Royal', cost: 90, minStars: 15, unlocksNpc: 'Ailes & tour d’horloge' }
      ]
    },
    {
      id: 'place', name: 'Place & Puits', emoji: '⛲', category: 'Cœur du village',
      cx: 0, cz: 0, baseY: 3, w: 9, d: 9, radius: 4, producesCoins: true,
      desc: 'Le puits, la cloche et le marché où tout le monde se retrouve.',
      levels: [
        { name: 'Puits en pierre', cost: 15, minStars: 0, unlocksNpc: 'Zoé la Fleuriste' },
        { name: 'Puits & Cloche', cost: 30, minStars: 2, unlocksNpc: 'Chiot Filou' },
        { name: 'Place du Marché', cost: 55, minStars: 8, unlocksNpc: 'Étals en toile & lanternes' },
        { name: 'Grande Fontaine', cost: 95, minStars: 16, unlocksNpc: 'Halles & fontaine à étages' }
      ]
    },
    {
      id: 'maison_nord', name: 'Chaumière du Nord', emoji: '🏡', category: 'Habitations',
      cx: -14, cz: -13, baseY: 3, w: 9, d: 7, radius: 4,
      desc: 'Une maison à colombages avec jardinières fleuries.',
      levels: [
        { name: 'Petite Cabane', cost: 15, minStars: 0, unlocksNpc: 'Maya l’Exploratrice' },
        { name: 'Maison Colombages', cost: 30, minStars: 3, unlocksNpc: 'Chaton Moustache' },
        { name: 'Maison & Potager', cost: 55, minStars: 8, unlocksNpc: 'Clôture, potager & cheminée' },
        { name: 'Demeure à Étage', cost: 85, minStars: 14, unlocksNpc: 'Lucarnes & grand balcon' }
      ]
    },
    {
      id: 'maison_sud', name: 'Boulangerie', emoji: '🥖', category: 'Artisanat',
      cx: -2, cz: 16, baseY: 3, w: 9, d: 7, radius: 4, producesCoins: true,
      desc: 'Son four en briques fume tout au long de la journée !',
      levels: [
        { name: 'Four à Pain', cost: 15, minStars: 0, unlocksNpc: 'Léo le Boulanger' },
        { name: 'Boulangerie', cost: 30, minStars: 3, unlocksNpc: 'Auvent & cheminée fumante' },
        { name: 'Grande Boulangerie', cost: 55, minStars: 8, unlocksNpc: 'Étage & réserve de farine' },
        { name: 'Maison Gourmande', cost: 85, minStars: 14, unlocksNpc: 'Terrasse & enseigne dorée' }
      ]
    },
    {
      id: 'bibliotheque', name: 'Bibliothèque', emoji: '📚', category: 'Français',
      cx: 16, cz: -4, baseY: 3, w: 9, d: 9, radius: 4,
      desc: 'Des étagères remplies d’histoires, de contes et de cartes.',
      levels: [
        { name: 'Échoppe de Livres', cost: 20, minStars: 0, unlocksNpc: 'Clara la Lectrice' },
        { name: 'Bibliothèque Bois', cost: 40, minStars: 4, unlocksNpc: 'Pignons & grandes vitres' },
        { name: 'Grande Bibliothèque', cost: 65, minStars: 10, unlocksNpc: 'Hibou Sage' },
        { name: 'Académie des Lettres', cost: 100, minStars: 18, unlocksNpc: 'Dôme vitré & clocheton' }
      ]
    },
    {
      id: 'observatoire', name: 'Observatoire', emoji: '🔭', category: 'Maths',
      cx: 16, cz: -18, baseY: 5, w: 9, d: 9, radius: 4,
      desc: 'Une tour de pierre pour lire l’heure et observer les étoiles.',
      levels: [
        { name: 'Tour de Guet Bois', cost: 20, minStars: 0, unlocksNpc: 'Théo l’Astronome' },
        { name: 'Tour de Pierre', cost: 40, minStars: 4, unlocksNpc: 'Remparts & fanal' },
        { name: 'Tour Horloge', cost: 65, minStars: 10, unlocksNpc: 'Cadran doré lumineux' },
        { name: 'Grand Observatoire', cost: 100, minStars: 18, unlocksNpc: 'Coupole vitrée & lunette 3D' }
      ]
    },
    {
      id: 'moulin', name: 'Moulin à Vent', emoji: '🌾', category: 'Logique',
      cx: -20, cz: 6, baseY: 3, w: 9, d: 9, radius: 4, producesCoins: true,
      desc: 'Ses grandes ailes en bois tournent au vent pour moudre le blé.',
      levels: [
        { name: 'Grange en Bois', cost: 18, minStars: 0, unlocksNpc: 'Noé le Meunier & Mouton' },
        { name: 'Moulin à Ailes', cost: 35, minStars: 3, unlocksNpc: 'Ailes 3D & Mouton Coton' },
        { name: 'Grand Moulin Pierre', cost: 60, minStars: 9, unlocksNpc: 'Tour conique & sacs de blé' },
        { name: 'Moulin & Grenier', cost: 90, minStars: 16, unlocksNpc: 'Annexe & charrette' }
      ]
    },
    {
      id: 'serre', name: 'Serre & Herboriste', emoji: '🌿', category: 'Découverte',
      cx: 18, cz: 10, baseY: 3, w: 9, d: 7, radius: 4,
      desc: 'Un abri vitré rempli de plantes rares et de fleurs.',
      levels: [
        { name: 'Potager Clôturé', cost: 18, minStars: 0, unlocksNpc: 'Jade la Botaniste' },
        { name: 'Serre Vitrée', cost: 35, minStars: 3, unlocksNpc: 'Verrière & bacs fleuris' },
        { name: 'Grande Serre', cost: 60, minStars: 9, unlocksNpc: 'Arches & bassin intérieur' },
        { name: 'Pavillon Botanique', cost: 90, minStars: 16, unlocksNpc: 'Toit cathédrale vitré' }
      ]
    },
    {
      id: 'port', name: 'Port & Phare', emoji: '⛵', category: 'Aventure',
      cx: 23, cz: 23, baseY: 2, w: 11, d: 11, radius: 5, producesCoins: true,
      desc: 'Le quai des bateaux explorateurs et son grand phare rayé.',
      levels: [
        { name: 'Ponton & Barque', cost: 25, minStars: 2, unlocksNpc: 'Capitaine Sam' },
        { name: 'Quai & Voilier', cost: 45, minStars: 5, unlocksNpc: 'Mouette Éclair & voilier' },
        { name: 'Phare Rayé', cost: 75, minStars: 12, unlocksNpc: 'Phare & faisceau tournant' },
        { name: 'Grand Port', cost: 110, minStars: 20, unlocksNpc: 'Hangar naval & double quai' }
      ]
    },
    {
      id: 'tour_guet', name: 'Belvédère Colline', emoji: '🎈', category: 'Merveille',
      cx: -16, cz: -26, baseY: 6, w: 9, d: 9, radius: 4,
      desc: 'Posté tout en haut de la colline boisée pour surveiller la vallée.',
      levels: [
        { name: 'Feu & Vigie', cost: 30, minStars: 4, unlocksNpc: 'Inès la Vigie' },
        { name: 'Tour Fortifiée', cost: 55, minStars: 8, unlocksNpc: 'Créneaux & étendard' },
        { name: 'Quai Montgolfière', cost: 85, minStars: 14, unlocksNpc: 'Montgolfière 3D flottante' },
        { name: 'Bastion des Nuages', cost: 130, minStars: 22, unlocksNpc: 'Petit Dragon Ignis' }
      ]
    },
    {
      id: 'forge', name: 'Forge du Village', emoji: '⚒️', category: 'Artisanat',
      cx: -14, cz: 18, baseY: 3, w: 9, d: 7, radius: 4, producesCoins: true,
      desc: 'L’enclume résonne et le foyer rouge éclaire la rue.',
      levels: [
        { name: 'Enclume & Auvent', cost: 20, minStars: 0, unlocksNpc: 'Hector le Forgeron' },
        { name: 'Forge en Pierre', cost: 40, minStars: 3, unlocksNpc: 'Cheminée & foyer chaud' },
        { name: 'Grande Forge', cost: 65, minStars: 9, unlocksNpc: 'Soufflet & charrette' },
        { name: 'Maître Forgeron', cost: 95, minStars: 15, unlocksNpc: 'Atelier à étage & clocheton' }
      ]
    },
    {
      id: 'ferme', name: 'Ferme & Blé', emoji: '🌻', category: 'Campagne',
      cx: -24, cz: -6, baseY: 3, w: 11, d: 9, radius: 5, producesCoins: true,
      desc: 'Des rangées de blé irriguées, du foin et des poules en liberté.',
      levels: [
        { name: 'Champ & Enclos', cost: 18, minStars: 0, unlocksNpc: 'Bastien & Poule Cocotte' },
        { name: 'Ferme Irriguée', cost: 35, minStars: 2, unlocksNpc: 'Canal d’eau & Poule Plume' },
        { name: 'Grande Grange', cost: 60, minStars: 8, unlocksNpc: 'Silo & bottes de foin' },
        { name: 'Domaine Agricole', cost: 90, minStars: 14, unlocksNpc: 'Verger & grand enclos' }
      ]
    },
    {
      id: 'auberge', name: 'Auberge du Pont', emoji: '🏠', category: 'Rencontres',
      cx: 9, cz: 20, baseY: 3, w: 9, d: 7, radius: 4, producesCoins: true,
      desc: 'Tout près du pont en pierre, elle accueille les voyageurs.',
      levels: [
        { name: 'Taverne en Bois', cost: 22, minStars: 1, unlocksNpc: 'Lina l’Aubergiste' },
        { name: 'Auberge Colombages', cost: 42, minStars: 4, unlocksNpc: 'Terrasse & lanternes' },
        { name: 'Grande Auberge', cost: 68, minStars: 10, unlocksNpc: 'Étage & balcon fleuri' },
        { name: 'Relais des Voyageurs', cost: 98, minStars: 16, unlocksNpc: 'Pavillon & auvent rayé' }
      ]
    },
    {
      id: 'maison_est', name: 'Chaumière du Verger', emoji: '🍎', category: 'Habitations',
      cx: 27, cz: -10, baseY: 3, w: 9, d: 7, radius: 4,
      desc: 'Une coquette maison nichée parmi les arbres fruitiers.',
      levels: [
        { name: 'Cottage en Bois', cost: 18, minStars: 0, unlocksNpc: 'Sacha le Jardinier' },
        { name: 'Maison du Verger', cost: 34, minStars: 3, unlocksNpc: 'Petit banc & barrière' },
        { name: 'Villa & Pergola', cost: 58, minStars: 8, unlocksNpc: 'Tonnelle & jardin fleuri' },
        { name: 'Bastide des Collines', cost: 88, minStars: 14, unlocksNpc: 'Double toiture & cheminée' }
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
    { id: 'architecte_3d', name: 'Architecte 3D', emoji: '🏰', desc: 'Réussis 3 défis dans AdilouCraft 3D' },
    { id: 'lab_usine', name: 'Chef d’Usine', emoji: '🏭', desc: 'Réussis une mission dans L’Usine d’Adilou' },
    { id: 'lab_elec', name: 'Ingénieur Élec', emoji: '🔌', desc: 'Réussis un défi du Labo Électronique' },
    { id: 'lab_ia', name: 'Dompteur d’IA', emoji: '🧠', desc: 'Entraîne une IA dans L’Atelier IA' },
    { id: 'lab_rover', name: 'Pilote de Rover', emoji: '🤖', desc: 'Guide le Rover autonome vers sa balise' },
    { id: 'lab_cyber', name: 'Agent Cyber', emoji: '🔐', desc: 'Réussis une mission Chasse aux Bugs ou Cyber' },
    { id: 'lab_master', name: 'Génie du Futur', emoji: '🚀', desc: 'Réussis 10 missions dans le Labo des Inventeurs' }
  ],

  LAB_TIERS: [
    { id: 'gs_cp', label: 'GS / CP', emoji: '🐣', desc: 'Découverte visuelle & séquences' },
    { id: 'ce1_ce2', label: 'CE1 / CE2', emoji: '🦊', desc: 'Boucles, tri & circuits simples' },
    { id: 'cm1_cm2', label: 'CM1 / CM2', emoji: '🦅', desc: 'Conditions, binaire & capteurs' },
    { id: '6e_5e', label: '6ᵉ / 5ᵉ', emoji: '🧠', desc: 'Variables, portes logiques & IA' },
    { id: '4e_3e', label: '4ᵉ / 3ᵉ+', emoji: '🚀', desc: 'Code JS libre, microcontrôleur & PID' }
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
  },

  getKingdomStyle(id) {
    return this.KINGDOM_STYLES.find(s => s.id === id) || this.KINGDOM_STYLES[0];
  },

  getKingdomSeason(id) {
    return this.KINGDOM_SEASONS.find(s => s.id === id) || this.KINGDOM_SEASONS[0];
  },

  getDefaultLabTier(levelId) {
    if (['PS', 'MS', 'GS', 'CP'].includes(levelId)) return 'gs_cp';
    if (['CE1', 'CE2'].includes(levelId)) return 'ce1_ce2';
    return 'cm1_cm2';
  }
};
