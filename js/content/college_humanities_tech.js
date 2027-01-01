window.Adilou = window.Adilou || {};
window.Adilou.CollegeContent = window.Adilou.CollegeContent || {};

window.Adilou.CollegeContent.hg = {
  id: 'hg',
  name: 'Histoire-Géo',
  icon: '🌍',
  color: '#0ea5e9',
  lightBg: '#f0f9ff',
  desc: 'Repères chronologiques, grandes civilisations, géographie et EMC.',
  levels: {
    '6e': [
      {
        id: 'hg6_neolithique',
        title: 'Préhistoire et révolution néolithique',
        summary: 'Du mode de vie nomade (chasse-cueillette) à la sédentarisation.',
        xpReward: 60,
        sheet: {
          points: [
            'Au Paléolithique, les humains sont nomades (chasseurs-cueilleurs).',
            'Au Néolithique (~10 000 av. J.-C.), ils inventent l’agriculture, l’élevage et deviennent sédentaires.'
          ],
          formula: 'Agriculture + Élevage → Villages permanents (sédentarisation)',
          example: 'L’apparition des premiers villages entraîne l’invention de la poterie et de l’écriture vers −3 300.'
        },
        questions: [
          { type: 'mcq', prompt: 'Qu’est-ce qui change tout au Néolithique ?', choices: ['L’aviation', 'L’agriculture et l’élevage', 'L’imprimerie', 'L’électricité'], answer: 'L’agriculture et l’élevage', explain: 'Les humains produisent désormais leur nourriture.' },
          { type: 'mcq', prompt: 'Un peuple qui se déplace sans cesse est :', choices: ['Sédentaire', 'Nomade', 'Urbain', 'Industriel'], answer: 'Nomade', explain: 'Contraire de sédentaire.' },
          { type: 'mcq', prompt: 'Vers quelle date apparaît l’écriture ?', choices: ['-3 300 av. J.-C.', '1492', '1789', '1945'], answer: '-3 300 av. J.-C.', explain: 'Elle marque la fin de la Préhistoire et le début de l’Antiquité.' },
          { type: 'mcq', prompt: 'La sédentarisation signifie :', choices: ['Habiter un lieu fixe', 'Partir en mer', 'Vivre en grotte mobile', 'Écrire'], answer: 'Habiter un lieu fixe', explain: 'Premiers villages durables.' }
        ]
      },
      {
        id: 'hg6_rome',
        title: 'Cités grecques et Rome antique',
        summary: 'Démocratie à Athènes et naissance de l’Empire romain.',
        xpReward: 60,
        sheet: {
          points: [
            'À Athènes au Ve siècle av. J.-C., les citoyens participent aux lois (démocratie directe).',
            'L’Empire romain s’étend autour de la Méditerranée (« Mare Nostrum »).'
          ],
          formula: 'Démocratie = pouvoir au peuple (dêmos + kratos)',
          example: 'La Gaule est conquise par Jules César au Ier siècle av. J.-C.'
        },
        questions: [
          { type: 'mcq', prompt: 'Dans quelle cité grecque naît la démocratie ?', choices: ['Sparte', 'Athènes', 'Rome', 'Carthage'], answer: 'Athènes', explain: 'Les citoyens votaient les lois sur la Pnyx.' },
          { type: 'mcq', prompt: 'Comment les Romains surnommaient-ils la Méditerranée ?', choices: ['Mare Nostrum', 'Océan Bleu', 'Mer du Nord', 'Lac Blanc'], answer: 'Mare Nostrum', explain: 'Qui signifie « Notre mer ».' },
          { type: 'mcq', prompt: 'Quel chef romain conquiert la Gaule ?', choices: ['Jules César', 'Napoléon', 'Charlemagne', 'Périclès'], answer: 'Jules César', explain: 'Victoire à Alésia en 52 av. J.-C.' },
          { type: 'mcq', prompt: 'Qui était citoyen à Athènes ?', choices: ['Tous les habitants', 'Les hommes libres nés de parents athéniens', 'Les esclaves', 'Les étrangers'], answer: 'Les hommes libres nés de parents athéniens', explain: 'Femmes, esclaves et métèques étaient exclus.' }
        ]
      },
      {
        id: 'hg6_ville',
        title: 'Habiter une métropole',
        summary: 'Comprendre la répartition de la population sur Terre.',
        xpReward: 60,
        sheet: {
          points: [
            'Plus de la moitié de l’humanité vit aujourd’hui en ville.',
            'Les grands foyers de peuplement sont l’Asie de l’Est, l’Asie du Sud et l’Europe.'
          ],
          formula: 'Métropole = grande ville concentrant population, emplois et services',
          example: 'Les quartiers résidentiels s’étendent en périphérie (étalement urbain).'
        },
        questions: [
          { type: 'mcq', prompt: 'Une très grande ville qui concentre pouvoirs et emplois est une :', choices: ['Métropole', 'Prairie', 'Steppe', 'Forêt'], answer: 'Métropole', explain: 'Ex : Paris, Tokyo, New York.' },
          { type: 'mcq', prompt: 'Quel continent concentre le plus grand foyer de peuplement ?', choices: ['Asie', 'Océanie', 'Antarctique', 'Amérique du Sud'], answer: 'Asie', explain: 'Notamment Inde et Chine.' },
          { type: 'mcq', prompt: 'Le déplacement quotidien domicile-travail est :', choices: ['Une migration pendulaire', 'Un exode', 'Une croisière', 'Une famine'], answer: 'Une migration pendulaire', explain: 'Comme le balancier d’une pendule.' },
          { type: 'mcq', prompt: 'Un bidonville traduit souvent :', choices: ['Une forte inégalité urbaine', 'Un parc naturel', 'Un quartier d’affaires', 'Un aéroport'], answer: 'Une forte inégalité urbaine', explain: 'Habitats précaires sans accès complet aux services.' }
        ]
      }
    ],
    '5e': [
      {
        id: 'hg5_moyenage',
        title: 'Le Moyen Âge féodal',
        summary: 'Seigneurs, chevaliers, paysans et essor des villes.',
        xpReward: 70,
        sheet: {
          points: [
            'La société féodale est divisée en trois ordres : ceux qui prient, ceux qui combattent, ceux qui travaillent.',
            'Les paysans travaillent la terre du seigneur en échange de sa protection.'
          ],
          formula: 'Seigneur (protection) ⇄ Paysans (impôts, corvées)',
          example: 'Au XIIe siècle, les cathédrales gothiques symbolisent la richesse des villes.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quelle groupe est le plus nombreux au Moyen Âge ?', choices: ['Les rois', 'Les paysans', 'Les évêques', 'Les chevaliers'], answer: 'Les paysans', explain: 'Environ 90% de la population.' },
          { type: 'mcq', prompt: 'Un fief est :', choices: ['Une terre donnée par un seigneur à son vassal', 'Un bateau', 'Un impôt moderne', 'Une école'], answer: 'Une terre donnée par un seigneur à son vassal', explain: 'En échange de fidélité et d’aide militaire.' },
          { type: 'mcq', prompt: 'L’art gothique se reconnaît à :', choices: ['Ses vitraux immenses et arcs brisés', 'Ses pyramides', 'Ses temples grecs', 'Ses gratte-ciel'], answer: 'Ses vitraux immenses et arcs brisés', explain: 'Ex : Notre-Dame de Paris.' },
          { type: 'mcq', prompt: 'L’année 1492 marque la fin du Moyen Âge avec :', choices: ['L’arrivée de Christophe Colomb en Amérique', 'La chute de Rome', 'La Révolution française', 'L’invention du vélo'], answer: 'L’arrivée de Christophe Colomb en Amérique', explain: 'Début des Temps modernes.' }
        ]
      },
      {
        id: 'hg5_renaissance',
        title: 'Humanisme et Renaissance',
        summary: 'Renouveau des arts, des sciences et invention de l’imprimerie.',
        xpReward: 70,
        sheet: {
          points: [
            'Vers 1450, Gutenberg met au point l’imprimerie à caractères mobiles.',
            'L’humanisme place l’être humain et la raison au cœur de la pensée.'
          ],
          formula: 'Imprimerie (1450) → Diffusion rapide des idées humanistes',
          example: 'Léonard de Vinci incarne à la fois l’artiste et le savant.'
        },
        questions: [
          { type: 'mcq', prompt: 'Qui perfectionne l’imprimerie en Europe vers 1450 ?', choices: ['Gutenberg', 'Jules César', 'Louis XIV', 'Pasteur'], answer: 'Gutenberg', explain: 'Permet de diffuser des livres en grand nombre.' },
          { type: 'mcq', prompt: 'Quel courant intellectuel naît à la Renaissance ?', choices: ['L’humanisme', 'La féodalité', 'Le néolithique', 'La guerre froide'], answer: 'L’humanisme', explain: 'Valorise le savoir, l’esprit critique et l’Antiquité.' },
          { type: 'mcq', prompt: 'Qui a peint la Joconde ?', choices: ['Léonard de Vinci', 'Picasso', 'Monet', 'Van Gogh'], answer: 'Léonard de Vinci', explain: 'Chef-d’œuvre de la Renaissance italienne.' },
          { type: 'mcq', prompt: 'Quel astronome défend l’héliocentrisme (Terre tourne autour du Soleil) ?', choices: ['Copernic / Galilée', 'Napoléon', 'Charlemagne', 'Ramsès II'], answer: 'Copernic / Galilée', explain: 'Révolution scientifique majeure.' }
        ]
      },
      {
        id: 'hg5_ressources',
        title: 'L’eau et les ressources mondiales',
        summary: 'Inégalités d’accès à l’eau potable et développement durable.',
        xpReward: 70,
        sheet: {
          points: [
            'L’eau douce représente moins de 3% de l’eau sur Terre.',
            'L’agriculture consomme la plus grande part de l’eau douce mondiale.'
          ],
          formula: 'Développement durable = Économique + Social + Environnemental',
          example: 'Les conflits d’usage apparaissent entre agriculture, tourisme et villes.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel secteur consomme le plus d’eau douce dans le monde ?', choices: ['L’agriculture', 'Les piscines privées', 'Les ordinateurs', 'Les trains'], answer: 'L’agriculture', explain: 'Environ 70% des prélèvements mondiaux.' },
          { type: 'mcq', prompt: 'Environ quelle part de l’eau sur Terre est de l’eau douce ?', choices: ['Moins de 3%', '25%', '50%', '90%'], answer: 'Moins de 3%', explain: 'Plus de 97% est de l’eau salée.' },
          { type: 'mcq', prompt: 'Le développement durable cherche à concilier :', choices: ['Économie, social et environnement', 'Vitesse et pollution', 'Uniquement le profit', 'Rien'], answer: 'Économie, social et environnement', explain: 'Pour préserver les générations futures.' },
          { type: 'mcq', prompt: 'Une région en « stress hydrique » souffre d’un :', choices: ['Manque d’eau douce disponible', 'Excès de neige', 'Trop grand vent', 'Manque de soleil'], answer: 'Manque d’eau douce disponible', explain: 'Ex : zones arides ou surconsommées.' }
        ]
      }
    ],
    '4e': [
      {
        id: 'hg4_revolution',
        title: 'La Révolution française (1789)',
        summary: 'De la prise de la Bastille à la Déclaration des droits de l’homme.',
        xpReward: 80,
        sheet: {
          points: [
            '14 juillet 1789 : prise de la Bastille, symbole de l’absolutisme royal.',
            '26 août 1789 : adoption de la Déclaration des Droits de l’Homme et du Citoyen (DDHC).'
          ],
          formula: '1789 : Fin de la monarchie absolue → Souveraineté nationale',
          example: '« Les hommes naissent et demeurent libres et égaux en droits. »'
        },
        questions: [
          { type: 'input', prompt: 'En quelle année a lieu la prise de la Bastille ?', answer: '1789', explain: 'Le 14 juillet 1789.' },
          { type: 'mcq', prompt: 'Que signifie DDHC ?', choices: ['Déclaration des Droits de l’Homme et du Citoyen', 'Direction des Domaines', 'Décret du Commerce', 'Droit des Chevaliers'], answer: 'Déclaration des Droits de l’Homme et du Citoyen', explain: 'Adoptée le 26 août 1789.' },
          { type: 'mcq', prompt: 'En 1789, la société française était divisée en :', choices: ['2 classes', '3 ordres (Clergé, Noblesse, Tiers-État)', '5 castes', '10 régions'], answer: '3 ordres (Clergé, Noblesse, Tiers-État)', explain: 'Le Tiers-État représentait ~98% de la population.' },
          { type: 'mcq', prompt: 'En quelle année la Première République est-elle proclamée ?', choices: ['1789', '1792', '1815', '1848'], answer: '1792', explain: 'Le 21 septembre 1792.' }
        ]
      },
      {
        id: 'hg4_industrie',
        title: 'Le XIXe siècle industriel',
        summary: 'Machine à vapeur, chemin de fer, urbanisation et monde ouvrier.',
        xpReward: 80,
        sheet: {
          points: [
            'Charbon et machine à vapeur transforment les ateliers en grandes usines.',
            'L’exode rural fait exploser la population des villes industrielles.'
          ],
          formula: 'Charbon + Vapeur → Usines + Train → Urbanisation',
          example: 'Les conditions de travail difficiles font naître les premiers syndicats.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quelle énergie alimente la 1re révolution industrielle ?', choices: ['Le charbon', 'Le solaire', 'Le nucléaire', 'L’éolien'], answer: 'Le charbon', explain: 'Permet de faire fonctionner les machines à vapeur.' },
          { type: 'mcq', prompt: 'Quitter la campagne pour travailler en ville s’appelle :', choices: ['L’exode rural', 'La féodalité', 'Le tourisme', 'La réforme'], answer: 'L’exode rural', explain: 'Attiré par les emplois des usines.' },
          { type: 'mcq', prompt: 'Quel moyen de transport révolutionne les échanges au XIXe ?', choices: ['Le chemin de fer', 'La fusée', 'L’avion de ligne', 'Le métro volant'], answer: 'Le chemin de fer', explain: 'Permet de déplacer marchandises et voyageurs rapidement.' },
          { type: 'mcq', prompt: 'En 1848, la France abolit définitivement :', choices: ['L’école', 'L’esclavage', 'Le train', 'Les impôts'], answer: 'L’esclavage', explain: 'Décret porté par Victor Schœlcher.' }
        ]
      },
      {
        id: 'hg4_mondialisation',
        title: 'La mondialisation',
        summary: 'Conteneurs, grands ports et interdépendance économique.',
        xpReward: 80,
        sheet: {
          points: [
            'La mondialisation multiplie les échanges de marchandises, de capitaux et d’informations.',
            'Plus de 80% des marchandises échangées voyagent par voie maritime (porte-conteneurs).'
          ],
          formula: 'Production mondiale → Transport maritime (conteneurs) → Consommation',
          example: 'Rotterdam et Shanghai figurent parmi les plus grands ports du monde.'
        },
        questions: [
          { type: 'mcq', prompt: 'Par quel mode circulent l’essentiel des marchandises mondiales ?', choices: ['Avion', 'Voie maritime (porte-conteneurs)', 'Camion seul', 'Vélo'], answer: 'Voie maritime (porte-conteneurs)', explain: 'Environ 80% du volume du commerce mondial.' },
          { type: 'mcq', prompt: 'L’acronyme FTN désigne :', choices: ['Firme Transnationale', 'Frontière Terrestre', 'Fête Nationale', 'Filière Thermique'], answer: 'Firme Transnationale', explain: 'Entreprise présente dans plusieurs pays.' },
          { type: 'mcq', prompt: 'La mondialisation profite surtout :', choices: ['À tous exactement pareil', 'Aux grandes métropoles et littoraux', 'Uniquement aux déserts', 'Aux pôles'], answer: 'Aux grandes métropoles et littoraux', explain: 'Les territoires enclavés restent parfois à l’écart.' },
          { type: 'mcq', prompt: 'Un grand port relié aux axes maritimes mondiaux est un :', choices: ['Hub / façade maritime', 'Villages isolés', 'Désert', 'Parc national'], answer: 'Hub / façade maritime', explain: 'Lieu de connexion majeur.' }
        ]
      }
    ],
    '3e': [
      {
        id: 'hg3_gm',
        title: 'Première et Seconde Guerres mondiales',
        summary: 'Dates clés (1914-1918, 1939-1945), guerres totales et génocides.',
        xpReward: 90,
        sheet: {
          points: [
            '1914-1918 : Première Guerre mondiale (tranchées, Verdun 1916, armistice du 11 novembre 1918).',
            '1939-1945 : Seconde Guerre mondiale (Shoah, Résistance, capitulation allemande du 8 mai 1945).'
          ],
          formula: '11 nov. 1918 (armistice 1GM)   |   8 mai 1945 (victoire Europe 2GM)',
          example: 'L’ONU est créée en 1945 pour préserver la paix internationale.'
        },
        questions: [
          { type: 'input', prompt: 'En quelle année se termine la Seconde Guerre mondiale ?', answer: '1945', explain: '8 mai 1945 en Europe, septembre 1945 dans le Pacifique.' },
          { type: 'mcq', prompt: 'Que commémore-t-on le 11 novembre ?', choices: ['L’armistice de 1918', 'La Révolution française', 'La Libération de 1945', 'La création de l’UE'], answer: 'L’armistice de 1918', explain: 'Fin des combats de la Première Guerre mondiale.' },
          { type: 'mcq', prompt: 'Quelle organisation est fondée en 1945 pour maintenir la paix ?', choices: ['L’ONU', 'La Ligue', 'L’Empire', 'Le G7'], answer: 'L’ONU', explain: 'Organisation des Nations Unies.' },
          { type: 'mcq', prompt: 'Une « guerre totale » mobilise :', choices: ['Uniquement des soldats', 'Toute la société (civils, usines, propagande)', 'Seulement la marine', 'Un seul pays'], answer: 'Toute la société (civils, usines, propagande)', explain: 'Ex : 1914-1918 et 1939-1945.' }
        ]
      },
      {
        id: 'hg3_gf',
        title: 'La Guerre froide et l’Europe',
        summary: 'Monde bipolaire (1947-1991), mur de Berlin et construction européenne.',
        xpReward: 90,
        sheet: {
          points: [
            'De 1947 à 1991, États-Unis et URSS s’opposent idéologiquement sans conflit armé direct.',
            'La chute du mur de Berlin (9 novembre 1989) annonce la fin de la Guerre froide.'
          ],
          formula: '1957 : Traité de Rome (CEE)  |  1989 : Mur de Berlin  |  1992 : UE (Maastricht)',
          example: 'La création de l’Europe vise à garantir la paix et la coopération économique.'
        },
        questions: [
          { type: 'input', prompt: 'En quelle année tombe le mur de Berlin ?', answer: '1989', explain: 'Le 9 novembre 1989.' },
          { type: 'mcq', prompt: 'Quelles deux superpuissances s’opposent durant la Guerre froide ?', choices: ['France et Espagne', 'États-Unis et URSS', 'Chine et Inde', 'Brésil et Japon'], answer: 'États-Unis et URSS', explain: 'Bloc occidental vs bloc soviétique.' },
          { type: 'mcq', prompt: 'Quel traité crée la Communauté économique européenne en 1957 ?', choices: ['Traité de Rome', 'Traité de Verdun', 'Traité de Paris', 'Pacte de Varsovie'], answer: 'Traité de Rome', explain: 'Signé par 6 pays fondateurs dont la France.' },
          { type: 'mcq', prompt: 'Quelle monnaie commune entre en circulation en 2002 ?', choices: ['Le Franc', 'L’Euro', 'Le Dollar', 'La Livre'], answer: 'L’Euro', explain: 'Adoptée dans la zone euro.' }
        ]
      },
      {
        id: 'hg3_emc',
        title: 'République et citoyenneté (EMC)',
        summary: 'Valeurs républicaines, laïcité et fonctionnement du vote.',
        xpReward: 90,
        sheet: {
          points: [
            'La devise de la France est « Liberté, Égalité, Fraternité ».',
            'La laïcité garantit la liberté de conscience et la neutralité de l’État.'
          ],
          formula: 'Pouvoir législatif (Parlement) | Exécutif (Gouvernement) | Judiciaire (Justice)',
          example: 'En France, on vote au suffrage universel dès 18 ans.'
        },
        questions: [
          { type: 'input', prompt: 'À partir de quel âge peut-on voter en France ?', answer: '18', explain: 'La majorité électorale est fixée à 18 ans.' },
          { type: 'mcq', prompt: 'La loi de 1905 établit :', choices: ['La laïcité (séparation Églises/État)', 'Le code de la route', 'L’euro', 'Le Brevet'], answer: 'La laïcité (séparation Églises/État)', explain: 'Liberté de croire ou ne pas croire.' },
          { type: 'mcq', prompt: 'Qui vote les lois en France ?', choices: ['Le Parlement (Assemblée + Sénat)', 'La police', 'Les maires', 'La presse'], answer: 'Le Parlement (Assemblée + Sénat)', explain: 'C’est le pouvoir législatif.' },
          { type: 'mcq', prompt: 'Quel principe garantit l’égalité devant la loi ?', choices: ['La République', 'Le privilège', 'La censure', 'La royauté'], answer: 'La République', explain: 'Principe fondamental inscrit dans la Constitution.' }
        ]
      }
    ]
  }
};

window.Adilou.CollegeContent.anglais = {
  id: 'anglais',
  name: 'Anglais',
  icon: 'EN',
  color: '#8b5cf6',
  lightBg: '#f5f3ff',
  desc: 'Grammaire essentielle, temps verbaux, vocabulaire courant et expression.',
  levels: {
    '6e': [
      {
        id: 'en6_present',
        title: 'Présent simple & verbe BE',
        summary: 'Se présenter, parler de ses habitudes et ne pas oublier le -s.',
        xpReward: 60,
        sheet: {
          points: [
            'BE : I am, you are, he/she/it is, we/you/they are.',
            'Au présent simple, ajoute toujours -s à he / she / it.'
          ],
          formula: 'He plays   |   She doesn’t play   |   Does he play?',
          example: '« She likes music and plays football on Wednesdays. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « She … to school by bus. »', choices: ['go', 'goes', 'going', 'is go'], answer: 'goes', explain: '3e personne du singulier au présent simple : -es.' },
          { type: 'mcq', prompt: 'Complète : « They … happy today. »', choices: ['is', 'am', 'are', 'be'], answer: 'are', explain: 'With « they », the verb BE is « are ».' },
          { type: 'input', prompt: 'Traduis en anglais : « livre ».', answer: 'book', explain: '« un livre » = a book.' },
          { type: 'mcq', prompt: 'Forme négative correcte :', choices: ['He don’t like cats.', 'He doesn’t like cats.', 'He not like cats.', 'He doesn’t likes cats.'], answer: 'He doesn’t like cats.', explain: 'With he/she/it: doesn’t + base verbale.' }
        ]
      },
      {
        id: 'en6_havegot',
        title: 'HAVE GOT et la famille',
        summary: 'Exprimer la possession et décrire sa famille.',
        xpReward: 60,
        sheet: {
          points: [
            'I/you/we/they have got — he/she/it has got.',
            'Négation : haven’t got / hasn’t got.'
          ],
          formula: 'Have you got a pet? — Yes, I have.',
          example: '« Tom has got a sister and two brothers. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « Lucas … got a blue bike. »', choices: ['have', 'has', 'is', 'are'], answer: 'has', explain: '3e personne du singulier : has got.' },
          { type: 'input', prompt: 'Comment dit-on « sœur » en anglais ?', answer: 'sister', explain: 'Sister = sœur, brother = frère.' },
          { type: 'mcq', prompt: 'Comment dit-on « chien » ?', choices: ['cat', 'dog', 'bird', 'fish'], answer: 'dog', explain: 'Dog = chien.' },
          { type: 'mcq', prompt: '« I … got any homework. » (négatif)', choices: ['haven’t', 'hasn’t', 'don’t', 'not'], answer: 'haven’t', explain: 'Avec I : haven’t got.' }
        ]
      },
      {
        id: 'en6_school',
        title: 'L’école et l’heure',
        summary: 'Vocabulaire de la classe et dire l’heure simplement.',
        xpReward: 60,
        sheet: {
          points: [
            'Half past = et demie. Quarter past = et quart. Quarter to = moins le quart.',
            'Matières : Maths, French, History, Science, PE.'
          ],
          formula: 'It’s half past eight = 8h30',
          example: '« My favourite subject is Science. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Que signifie « It’s quarter past nine » ?', choices: ['8h45', '9h15', '9h30', '9h45'], answer: '9h15', explain: 'Quarter past = et quart.' },
          { type: 'input', prompt: 'Traduis « stylo » en anglais.', answer: 'pen', explain: 'A pen = un stylo.' },
          { type: 'mcq', prompt: 'Que signifie « library » (faux ami) ?', choices: ['Librairie', 'Bibliothèque', 'École', 'Bureau'], answer: 'Bibliothèque', explain: 'Une librairie se dit « bookshop ».' },
          { type: 'mcq', prompt: '« Half past two » correspond à :', choices: ['1h30', '2h15', '2h30', '2h45'], answer: '2h30', explain: 'Half past = et demie.' }
        ]
      }
    ],
    '5e': [
      {
        id: 'en5_preterit',
        title: 'Le prétérit simple',
        summary: 'Raconter une action passée terminée (verbes réguliers en -ed et irréguliers).',
        xpReward: 70,
        sheet: {
          points: [
            'Verbes réguliers : base verbale + -ed (ex : played, watched).',
            'Questions/négations : did / didn’t + base verbale.'
          ],
          formula: 'Yesterday, I went (irr.) / I played (rég.) / I didn’t go.',
          example: '« Last summer, we visited London. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Prétérit du verbe « go » :', choices: ['goed', 'went', 'gone', 'going'], answer: 'went', explain: 'Go est irrégulier : go → went → gone.' },
          { type: 'mcq', prompt: 'Forme correcte : « Did you … the film? »', choices: ['watched', 'watch', 'watching', 'watches'], answer: 'watch', explain: 'Après « did », toujours la base verbale.' },
          { type: 'input', prompt: 'Prétérit régulier du verbe « play ».', answer: 'played', explain: 'Base verbale + -ed.' },
          { type: 'mcq', prompt: 'Quel mot annonce souvent le prétérit ?', choices: ['Yesterday', 'Tomorrow', 'Now', 'Next week'], answer: 'Yesterday', explain: 'Action passée datée et terminée.' }
        ]
      },
      {
        id: 'en5_comparatif',
        title: 'Comparatifs de supériorité',
        summary: 'Comparer deux choses avec -er / more et than.',
        xpReward: 70,
        sheet: {
          points: [
            'Adjectif court (1 syllabe) : adj + -er + than (bigger than, faster than).',
            'Adjectif long : more + adj + than (more interesting than).'
          ],
          formula: 'Court : -er than   |   Long : more ... than',
          example: '« Good → better than » (irrégulier !).'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « A plane is … than a train. »', choices: ['more fast', 'faster', 'fastest', 'fast'], answer: 'faster', explain: 'Fast est court : faster than.' },
          { type: 'mcq', prompt: 'Comparatif de « good » :', choices: ['gooder', 'more good', 'better', 'best'], answer: 'better', explain: 'Comparatif irrégulier de good.' },
          { type: 'mcq', prompt: 'Complète : « This book is … than the movie. »', choices: ['interestinger', 'more interesting', 'most interesting', 'interesting'], answer: 'more interesting', explain: 'Adjectif long : more + adjectif.' },
          { type: 'input', prompt: 'Quel mot suit un comparatif (ex: taller … me) ?', answer: 'than', explain: 'On utilise toujours « than » (pas « then »).' }
        ]
      },
      {
        id: 'en5_future',
        title: 'Futur avec WILL et BE GOING TO',
        summary: 'Parler de ses projets et prédictions.',
        xpReward: 70,
        sheet: {
          points: [
            'BE GOING TO : projet déjà décidé.',
            'WILL : décision instantanée ou prédiction.'
          ],
          formula: 'I am going to travel.   |   I will help you!',
          example: '« Look at those dark clouds, it is going to rain. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « Next year, I … visit Spain. » (projet)', choices: ['am going to', 'went', 'goes', 'did'], answer: 'am going to', explain: 'Intention/projet prévu.' },
          { type: 'mcq', prompt: 'Après « will », on met toujours :', choices: ['Le verbe + -ing', 'Le verbe + -ed', 'La base verbale', 'To + verbe'], answer: 'La base verbale', explain: 'Ex : She will come.' },
          { type: 'mcq', prompt: 'Contraction de « will not » :', choices: ['willn’t', 'won’t', 'don’t', 'wouldn’t'], answer: 'won’t', explain: 'Forme irrégulière à connaître.' },
          { type: 'mcq', prompt: '« Wait, I … open the door! » (spontané)', choices: ['will', 'went', 'was', 'did'], answer: 'will', explain: 'Décision prise sur le moment.' }
        ]
      }
    ],
    '4e': [
      {
        id: 'en4_present_perf',
        title: 'Le present perfect',
        summary: 'Relier le passé et le présent (expériences, bilans).',
        xpReward: 80,
        sheet: {
          points: [
            'Formation : have / has + participe passé.',
            'S’emploie souvent avec ever, never, already, yet, for, since.'
          ],
          formula: 'Have you ever been to London? — I have never visited it.',
          example: '« She has lived in Lyon since 2020. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « Have you … tried sushi? »', choices: ['ever', 'yesterday', 'ago', 'tomorrow'], answer: 'ever', explain: 'Ever = déjà (dans une question sur l’expérience).' },
          { type: 'mcq', prompt: 'Formation correcte du present perfect :', choices: ['did + BV', 'have/has + participe passé', 'was + ing', 'will + BV'], answer: 'have/has + participe passé', explain: 'Ex : I have finished.' },
          { type: 'mcq', prompt: 'Quelle préposition indique un point de départ précis (2020) ?', choices: ['for', 'since', 'during', 'from'], answer: 'since', explain: 'Since + date/point de départ ; For + durée.' },
          { type: 'mcq', prompt: 'Complète : « He … finished his homework. »', choices: ['have', 'has', 'is', 'does'], answer: 'has', explain: '3e personne du singulier : has.' }
        ]
      },
      {
        id: 'en4_modals',
        title: 'Les modaux (must, can, should)',
        summary: 'Obligation, capacité, permission et conseil.',
        xpReward: 80,
        sheet: {
          points: [
            'MUST = obligation forte. MUSTN’T = interdiction.',
            'SHOULD = conseil (« tu devrais »).',
            'CAN = capacité ou permission.'
          ],
          formula: 'Modal + base verbale (sans « to », sans « -s »)',
          example: '« You mustn’t use your phone during the test. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Pour donner un conseil (« tu devrais dormir ») :', choices: ['must', 'should', 'can', 'did'], answer: 'should', explain: 'Should exprime le conseil.' },
          { type: 'mcq', prompt: 'Pour exprimer une interdiction stricte :', choices: ['should', 'mustn’t', 'can', 'will'], answer: 'mustn’t', explain: 'Mustn’t = il est interdit de.' },
          { type: 'mcq', prompt: 'Forme correcte :', choices: ['She cans swim.', 'She can swim.', 'She can to swim.', 'She can swims.'], answer: 'She can swim.', explain: 'Les modaux sont invariables et suivis de la base verbale.' },
          { type: 'mcq', prompt: 'Que signifie « You don’t have to come » ?', choices: ['C’est interdit', 'Tu n’es pas obligé', 'Tu dois venir', 'Tu viens hier'], answer: 'Tu n’es pas obligé', explain: 'Absence d’obligation.' }
        ]
      },
      {
        id: 'en4_relative',
        title: 'Pronoms relatifs (who, which, where)',
        summary: 'Enrichir ses phrases en anglais.',
        xpReward: 80,
        sheet: {
          points: [
            'WHO : pour une personne.',
            'WHICH : pour une chose ou un animal.',
            'WHERE : pour un lieu.'
          ],
          formula: 'The girl who…  |  The phone which…  |  The city where…',
          example: '« London is the city where I met my best friend. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « The actor … plays Batman is famous. »', choices: ['which', 'who', 'where', 'when'], answer: 'who', explain: 'Antécédent humain → who.' },
          { type: 'mcq', prompt: 'Complète : « The house … I grew up is blue. »', choices: ['who', 'which', 'where', 'whose'], answer: 'where', explain: 'Antécédent de lieu → where.' },
          { type: 'mcq', prompt: 'Complète : « The book … I bought is great. »', choices: ['who', 'which', 'where', 'whom'], answer: 'which', explain: 'Antécédent objet → which.' },
          { type: 'mcq', prompt: 'Quel pronom désigne un lieu ?', choices: ['Who', 'Which', 'Where', 'What'], answer: 'Where', explain: 'Where = où.' }
        ]
      }
    ],
    '3e': [
      {
        id: 'en3_passive',
        title: 'La voix passive',
        summary: 'Mettre l’accent sur l’action ou l’objet subissant l’action.',
        xpReward: 90,
        sheet: {
          points: [
            'Formation : BE (conjugué au temps voulu) + participe passé (+ by).',
            'Ex : « Shakespeare wrote Hamlet » → « Hamlet was written by Shakespeare ».'
          ],
          formula: 'BE + Participe passé (+ by agent)',
          example: '« English is spoken in many countries. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « The Eiffel Tower … built in 1889. »', choices: ['is', 'was', 'were', 'did'], answer: 'was', explain: 'Passé singulier : was built.' },
          { type: 'mcq', prompt: 'Complète : « French is … in Canada. »', choices: ['speak', 'spoke', 'spoken', 'speaking'], answer: 'spoken', explain: 'Participe passé de speak.' },
          { type: 'mcq', prompt: 'Quelle préposition introduit l’auteur de l’action au passif ?', choices: ['by', 'for', 'at', 'in'], answer: 'by', explain: 'Ex : painted by Picasso.' },
          { type: 'mcq', prompt: 'Passif correct de « People make cars here » :', choices: ['Cars make here.', 'Cars are made here.', 'Cars made here.', 'Cars is made here.'], answer: 'Cars are made here.', explain: 'Présent pluriel : are made.' }
        ]
      },
      {
        id: 'en3_cond',
        title: 'Conditionnel (If clauses 1 & 2)',
        summary: 'Exprimer une condition probable ou imaginaire.',
        xpReward: 90,
        sheet: {
          points: [
            'Type 1 (probable) : If + présent, will + BV.',
            'Type 2 (imaginaire) : If + prétérit, would + BV.'
          ],
          formula: 'If it rains, I will stay.  |  If I won, I would travel.',
          example: '« If I had a robot, I would clean my room easily. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Complète : « If you study, you … pass. »', choices: ['will', 'would', 'did', 'were'], answer: 'will', explain: 'Type 1 : If + présent → will + BV.' },
          { type: 'mcq', prompt: 'Complète : « If I were rich, I … buy a boat. »', choices: ['will', 'would', 'can', 'am'], answer: 'would', explain: 'Type 2 (imaginaire) : would + BV.' },
          { type: 'mcq', prompt: 'Ne jamais mettre « will » dans la partie avec :', choices: ['then', 'if', 'and', 'so'], answer: 'if', explain: 'Toujours le présent ou le prétérit après « if ».' },
          { type: 'mcq', prompt: 'Que signifie « unless » ?', choices: ['À moins que', 'Parce que', 'Toujours', 'Déjà'], answer: 'À moins que', explain: 'Équivalent de « if ... not ».' }
        ]
      },
      {
        id: 'en3_oral',
        title: 'Structurer un exposé oral (Brevet)',
        summary: 'Connecteurs d’expression pour présenter un sujet avec fluidité.',
        xpReward: 90,
        sheet: {
          points: [
            'Introduire : First of all, Today I’m going to talk about…',
            'Opposer / Ajouter : However, Moreover, On the other hand…',
            'Conclure : To sum up, In my opinion, Finally…'
          ],
          formula: 'First of all → Moreover / However → To conclude',
          example: '« Moreover, this invention helps protect the environment. »'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel connecteur signifie « cependant » ?', choices: ['Moreover', 'However', 'First of all', 'Because'], answer: 'However', explain: 'Exprime l’opposition.' },
          { type: 'mcq', prompt: 'Quel connecteur sert à conclure ?', choices: ['To sum up', 'Firstly', 'Next', 'Also'], answer: 'To sum up', explain: '« Pour résumer / conclure ».' },
          { type: 'mcq', prompt: 'Que signifie « Moreover » ?', choices: ['De plus', 'Jamais', 'Parfois', 'Hier'], answer: 'De plus', explain: 'Permet d’ajouter un argument.' },
          { type: 'mcq', prompt: 'Pour donner son avis :', choices: ['In my opinion', 'Yesterday evening', 'Turn left', 'Good night'], answer: 'In my opinion', explain: '« À mon avis ».' }
        ]
      }
    ]
  }
};

window.Adilou.CollegeContent.techno = {
  id: 'techno',
  name: 'Techno / Labo',
  icon: '⌘',
  color: '#14b8a6',
  lightBg: '#f0fdfa',
  desc: 'Algorithmique, électronique, IA, cybersécurité + accès direct au Labo des Inventeurs.',
  hasLabLauncher: true,
  levels: {
    '6e': [
      {
        id: 't6_algo',
        title: 'Séquences et algorithmes',
        summary: 'Écrire des instructions précises dans le bon ordre (comme un robot).',
        xpReward: 60,
        sheet: {
          points: [
            'Un algorithme est une suite finie d’instructions claires qui résout un problème.',
            'L’ordre des instructions change totalement le résultat.'
          ],
          formula: 'Entrées → Instructions ordonnées → Résultat',
          example: 'Un Rover suit chaque bloc l’un après l’autre sans deviner ce qu’on pense.'
        },
        questions: [
          { type: 'mcq', prompt: 'Un algorithme est :', choices: ['Une suite ordonnée d’instructions', 'Une image', 'Un câble électrique', 'Un jeu de hasard'], answer: 'Une suite ordonnée d’instructions', explain: 'Base de toute programmation.' },
          { type: 'mcq', prompt: 'Un ordinateur comprend directement :', choices: ['Le binaire (0 et 1)', 'Les blagues', 'Les gestes', 'Les émotions'], answer: 'Le binaire (0 et 1)', explain: 'Deux états électriques (éteint / allumé).' },
          { type: 'mcq', prompt: 'Une erreur dans un programme s’appelle :', choices: ['Un bug', 'Un pixel', 'Un fichier', 'Un octet'], answer: 'Un bug', explain: 'Corriger un bug s’appelle déboguer.' },
          { type: 'mcq', prompt: 'Pour répéter 4 fois « Avancer », on utilise :', choices: ['Une boucle', 'Une gomme', 'Un écran', 'Une prise'], answer: 'Une boucle', explain: 'Évite de copier-coller la même instruction.' }
        ]
      },
      {
        id: 't6_objet',
        title: 'Besoins, capteurs et actionneurs',
        summary: 'Distinguer ce qui mesure (capteur) de ce qui agit (actionneur).',
        xpReward: 60,
        sheet: {
          points: [
            'Un capteur transforme une grandeur physique en signal électrique (lumière, distance, température).',
            'Un actionneur réalise une action (moteur, LED, haut-parleur).'
          ],
          formula: 'Capteur → Microcontrôleur (cerveau) → Actionneur',
          example: 'Sur une lampe automatique : capteur de mouvement → circuit → LED.'
        },
        questions: [
          { type: 'mcq', prompt: 'Un thermomètre électronique est un :', choices: ['Capteur', 'Actionneur', 'Moteur', 'Câble'], answer: 'Capteur', explain: 'Il mesure la température.' },
          { type: 'mcq', prompt: 'Un moteur électrique est un :', choices: ['Capteur', 'Actionneur', 'Écran seul', 'Bouton'], answer: 'Actionneur', explain: 'Il produit un mouvement.' },
          { type: 'mcq', prompt: 'Dans un système automatisé, qui prend les décisions ?', choices: ['Le microcontrôleur / programme', 'La coque plastique', 'Le carton', 'La vis'], answer: 'Le microcontrôleur / programme', explain: 'Il lit les capteurs et pilote les actionneurs.' },
          { type: 'mcq', prompt: 'Une LED est un :', choices: ['Actionneur lumineux', 'Capteur de son', 'Interrupteur', 'Batterie'], answer: 'Actionneur lumineux', explain: 'Elle émet de la lumière.' }
        ]
      },
      {
        id: 't6_cyber',
        title: 'Hygiène numérique & mots de passe',
        summary: 'Protéger ses comptes et reconnaître les pièges courants.',
        xpReward: 60,
        sheet: {
          points: [
            'Un bon mot de passe est long, unique et mélange lettres, chiffres et symboles.',
            'Ne jamais partager ses identifiants ni cliquer sur un lien suspect.'
          ],
          formula: 'Longueur + Unicité + Double authentification = Sécurité',
          example: '« 123456 » est cassé en moins d’une seconde.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel mot de passe est le plus solide ?', choices: ['123456', 'azerty', 'K#9pL!m2_vQ7', 'lucas2014'], answer: 'K#9pL!m2_vQ7', explain: 'Long, aléatoire et varié.' },
          { type: 'mcq', prompt: 'Un faux e-mail qui demande ton mot de passe s’appelle :', choices: ['Du phishing (hameçonnage)', 'Une mise à jour', 'Un PDF', 'Un cookie'], answer: 'Du phishing (hameçonnage)', explain: 'Toujours vérifier l’expéditeur et l’URL.' },
          { type: 'mcq', prompt: 'Le cadenas HTTPS signifie surtout que :', choices: ['La connexion est chiffrée', 'Le site est gratuit', 'Il est rapide', 'Il est français'], answer: 'La connexion est chiffrée', explain: 'Les données ne circulent pas en clair.' },
          { type: 'mcq', prompt: 'Faut-il utiliser le même mot de passe partout ?', choices: ['Oui, plus simple', 'Non, jamais', 'Seulement pour l’école', 'Oui si court'], answer: 'Non, jamais', explain: 'Si un site fuit, tous les autres comptes seraient exposés.' }
        ]
      }
    ],
    '5e': [
      {
        id: 't5_boucles',
        title: 'Variables et conditions (Si / Sinon)',
        summary: 'Adapter le comportement d’un programme selon une mesure.',
        xpReward: 70,
        sheet: {
          points: [
            'Une variable est une boîte nommée qui stocke une valeur (ex : score = 0).',
            'Une condition « SI ... ALORS ... SINON » permet au programme de choisir un chemin.'
          ],
          formula: 'SI capteur < 10 ALORS tourner() SINON avancer()',
          example: 'Utilisé dans tous les robots autonomes et chaînes d’usine.'
        },
        questions: [
          { type: 'mcq', prompt: 'À quoi sert une variable en programmation ?', choices: ['Stocker une valeur modifiable', 'Couper l’écran', 'Dessiner un fil', 'Refroidir le PC'], answer: 'Stocker une valeur modifiable', explain: 'Ex : score, vitesse, température.' },
          { type: 'mcq', prompt: 'Quelle structure sert à faire un choix ?', choices: ['SI / ALORS / SINON', 'Copier / Coller', 'Zoom', 'Supprimer'], answer: 'SI / ALORS / SINON', explain: 'Structure conditionnelle de base.' },
          { type: 'mcq', prompt: 'Si score = 5 puis score = score + 3, alors score vaut :', choices: ['3', '5', '8', '15'], answer: '8', explain: '5 + 3 = 8.' },
          { type: 'mcq', prompt: 'Une boucle « TANT QUE » s’arrête quand :', choices: ['La condition devient fausse', 'On clique ailleurs', 'Le texte est rouge', 'Jamais'], answer: 'La condition devient fausse', explain: 'Attention aux boucles infinies !' }
        ]
      },
      {
        id: 't5_reseau',
        title: 'Réseaux informatiques',
        summary: 'Box, routeur, adresse IP et circulation des paquets.',
        xpReward: 70,
        sheet: {
          points: [
            'Chaque appareil connecté sur un réseau possède une adresse IP unique.',
            'Les données voyagent découpées en petits paquets routés d’équipement en équipement.'
          ],
          formula: 'Appareil → Switch / Wi-Fi → Routeur → Internet',
          example: 'Le DNS traduit un nom de site (ex : wikipedia.org) en adresse IP.'
        },
        questions: [
          { type: 'mcq', prompt: 'Qu’est-ce qui identifie un appareil sur un réseau ?', choices: ['Son adresse IP', 'Sa couleur', 'Son fond d’écran', 'Sa taille'], answer: 'Son adresse IP', explain: 'Comme une adresse postale numérique.' },
          { type: 'mcq', prompt: 'Quel service traduit « google.fr » en adresse IP ?', choices: ['DNS', 'PDF', 'USB', 'LED'], answer: 'DNS', explain: 'Domain Name System : l’annuaire du web.' },
          { type: 'mcq', prompt: 'Comment voyagent les fichiers sur Internet ?', choices: ['Découpés en paquets', 'En un seul bloc géant', 'Par câble unique', 'En papier'], answer: 'Découpés en paquets', explain: 'Réassemblés à l’arrivée.' },
          { type: 'mcq', prompt: 'Quel câble offre généralement la connexion la plus rapide ?', choices: ['Fibre optique', 'Ficelle', 'Câble audio', 'HDMI'], answer: 'Fibre optique', explain: 'Transmet la lumière à très haut débit.' }
        ]
      },
      {
        id: 't5_binaire',
        title: 'Bases du binaire (0 et 1)',
        summary: 'Convertir de petits nombres entre binaire et décimal.',
        xpReward: 70,
        sheet: {
          points: [
            'En binaire (base 2), chaque bit vaut une puissance de 2 : 8, 4, 2, 1.',
            '1 octet = 8 bits (256 valeurs possibles, de 0 à 255).'
          ],
          formula: '1010₂ = 8 + 0 + 2 + 0 = 10₁₀',
          example: '0101₂ = 4 + 1 = 5.'
        },
        questions: [
          { type: 'input', prompt: 'En décimal, combien vaut le binaire 101 ?', answer: '5', explain: '4 + 0 + 1 = 5.' },
          { type: 'input', prompt: 'Combien de bits contient 1 octet ?', answer: '8', explain: 'Par définition, 1 octet = 8 bits.' },
          { type: 'input', prompt: 'En décimal, combien vaut le binaire 111 ?', answer: '7', explain: '4 + 2 + 1 = 7.' },
          { type: 'mcq', prompt: 'Un octet permet de coder combien de valeurs différentes ?', choices: ['8', '16', '256', '1000'], answer: '256', explain: '2⁸ = 256 (de 0 à 255).' }
        ]
      }
    ],
    '4e': [
      {
        id: 't4_portes',
        title: 'Portes logiques (ET, OU, NON)',
        summary: 'Combiner des capteurs pour piloter des circuits intelligents.',
        xpReward: 80,
        sheet: {
          points: [
            'Porte ET (AND) : sortie 1 uniquement si TOUTES les entrées sont à 1.',
            'Porte OU (OR) : sortie 1 si AU MOINS UNE entrée est à 1.',
            'Porte NON (NOT) : inverse la valeur (0 → 1, 1 → 0).'
          ],
          formula: '1 ET 0 = 0   |   1 OU 0 = 1   |   NON 1 = 0',
          example: 'Alarme = (Fenêtre ouverte OU Porte ouverte) ET Alarme activée.'
        },
        questions: [
          { type: 'mcq', prompt: 'Combien vaut (1 ET 0) ?', choices: ['0', '1', '2', '-1'], answer: '0', explain: 'ET exige les deux entrées à 1.' },
          { type: 'mcq', prompt: 'Combien vaut (1 OU 0) ?', choices: ['0', '1', 'Indéfini', '-1'], answer: '1', explain: 'Une seule entrée à 1 suffit.' },
          { type: 'mcq', prompt: 'Combien vaut NON(0) ?', choices: ['0', '1', '2', 'Nul'], answer: '1', explain: 'La porte NON inverse l’état.' },
          { type: 'mcq', prompt: 'Combien vaut (1 ET (0 OU 1)) ?', choices: ['0', '1', '2', 'Erreur'], answer: '1', explain: '(0 OU 1)=1 puis (1 ET 1)=1.' }
        ]
      },
      {
        id: 't4_ia',
        title: 'Comprendre l’IA et les données',
        summary: 'Apprentissage supervisé, données d’entraînement et biais.',
        xpReward: 80,
        sheet: {
          points: [
            'Une IA apprend à partir d’exemples (jeu de données) plutôt que de règles figées.',
            'L’algorithme des k plus proches voisins (k-NN) classe un point selon ses voisins les plus proches.'
          ],
          formula: 'Données → Entraînement → Modèle → Prédiction',
          example: 'Des données biaisées donnent forcément des prédictions biaisées.'
        },
        questions: [
          { type: 'mcq', prompt: 'De quoi une IA a-t-elle besoin pour apprendre ?', choices: ['De données d’exemples', 'D’encre rouge', 'De pluie', 'D’un compas'], answer: 'De données d’exemples', explain: 'Plus les données sont variées et justes, meilleur est le modèle.' },
          { type: 'mcq', prompt: 'Dans k-NN, comment décide-t-on la classe d’un nouveau point ?', choices: ['Vote majoritaire des k voisins proches', 'Au hasard', 'Toujours la 1re ligne', 'Par taille'], answer: 'Vote majoritaire des k voisins proches', explain: 'Teste-le dans l’atelier IA du Labo !' },
          { type: 'mcq', prompt: 'Un modèle surentraîné (overfitting) :', choices: ['Apprend par cœur au lieu de généraliser', 'Devient infaillible', 'N’utilise aucun exemple', 'Marche sans électricité'], answer: 'Apprend par cœur au lieu de généraliser', explain: 'Il échoue sur de nouvelles données.' },
          { type: 'mcq', prompt: 'Un biais dans l’IA provient souvent :', choices: ['Des données déséquilibrées', 'De la couleur du clavier', 'Du câble HDMI', 'De l’heure'], answer: 'Des données déséquilibrées', explain: 'Il faut toujours vérifier et tester ses données.' }
        ]
      },
      {
        id: 't4_chain',
        title: 'Automatisation d’usine',
        summary: 'Tapis, capteurs de tri, bras robotisés et logique de flux.',
        xpReward: 80,
        sheet: {
          points: [
            'Une chaîne automatisée enchaîne transport, contrôle qualité et tri.',
            'Les capteurs détectent la pièce (couleur, taille, type) pour aiguiller la production.'
          ],
          formula: 'Entrée → Convoyeur → Capteur → Tri / Action → Sortie',
          example: 'Ouvre l’atelier Usine dans le Labo des Inventeurs pour tester tes chaînes.'
        },
        questions: [
          { type: 'mcq', prompt: 'Quel élément détecte la couleur d’un objet sur un tapis ?', choices: ['Un capteur', 'Un pied de table', 'Un fusible', 'Une batterie'], answer: 'Un capteur', explain: 'Envoie l’information au programme.' },
          { type: 'mcq', prompt: 'Optimiser une chaîne consiste à :', choices: ['Réduire erreurs et temps de trajet', 'Ralentir tous les tapis', 'Retirer les capteurs', 'Tout faire en double'], answer: 'Réduire erreurs et temps de trajet', explain: 'Flux fluide et tri fiable.' },
          { type: 'mcq', prompt: 'Un tapis roulant est un :', choices: ['Convoyeur (actionneur)', 'Capteur', 'Serveur DNS', 'Antivirus'], answer: 'Convoyeur (actionneur)', explain: 'Déplace les pièces.' },
          { type: 'mcq', prompt: 'Quel atelier d’Adilou simule ce fonctionnement ?', choices: ['L’Usine du Labo des Inventeurs', 'La peinture', 'Attrape-ballon', 'Le village'], answer: 'L’Usine du Labo des Inventeurs', explain: 'Accessible juste au-dessus.' }
        ]
      }
    ],
    '3e': [
      {
        id: 't3_chiffrement',
        title: 'Chiffrement et sécurité TLS',
        summary: 'Chiffrement symétrique (XOR, César) et protection sur Internet.',
        xpReward: 90,
        sheet: {
          points: [
            'Le chiffrement transforme un message lisible (texte clair) en texte chiffré grâce à une clé.',
            'TLS/HTTPS protège les échanges entre navigateur et serveur contre l’écoute clandestine.'
          ],
          formula: 'Clair ⊕ Clé = Chiffré   |   Chiffré ⊕ Clé = Clair (XOR)',
          example: 'Dans le chiffrement de César, chaque lettre est décalée d’un nombre fixe.'
        },
        questions: [
          { type: 'mcq', prompt: 'Si A décalé de +3 donne D, que donne B décalé de +3 ?', choices: ['D', 'E', 'F', 'C'], answer: 'E', explain: 'B → C → D → E.' },
          { type: 'mcq', prompt: 'L’avantage principal de TLS/HTTPS est :', choices: ['Confidentialité et intégrité des données', 'Augmenter la taille d’écran', 'Supprimer le Wi-Fi', 'Baisser la batterie'], answer: 'Confidentialité et intégrité des données', explain: 'Empêche un espion sur le réseau de lire les messages.' },
          { type: 'mcq', prompt: 'Que donne (1 XOR 1) en logique binaire ?', choices: ['0', '1', '2', '-1'], answer: '0', explain: 'XOR = 1 seulement si les deux bits sont différents.' },
          { type: 'mcq', prompt: 'La double authentification (2FA) ajoute :', choices: ['Une 2e preuve d’identité', 'Un 2e écran', 'Un 2e câble', 'Une pub'], answer: 'Une 2e preuve d’identité', explain: 'Ex : mot de passe + code sur téléphone.' }
        ]
      },
      {
        id: 't3_energie_tech',
        title: 'Chaîne d’énergie et rendement',
        summary: 'Alimenter, distribuer, convertir, transmettre l’énergie.',
        xpReward: 90,
        sheet: {
          points: [
            'Toute chaîne d’énergie suit 4 verbes : Alimenter → Distribuer → Convertir → Transmettre.',
            'Le rendement mesure la part d’énergie réellement utile (toujours ≤ 100%).'
          ],
          formula: 'Rendement η = E(utile) / E(absorbée) × 100%',
          example: 'Un moteur qui convertit 80 J sur 100 J reçus a un rendement de 80%.'
        },
        questions: [
          { type: 'input', prompt: 'Un appareil reçoit 200 J et fournit 150 J utiles. Quel est son rendement (%) ?', answer: '75', explain: '(150 ÷ 200) × 100 = 75%.' },
          { type: 'mcq', prompt: 'Quelle fonction assure une batterie ?', choices: ['Alimenter', 'Mesurer', 'Freiner', 'Refroidir'], answer: 'Alimenter', explain: 'Elle stocke et fournit l’énergie.' },
          { type: 'mcq', prompt: 'Les pertes d’énergie dans un moteur sont surtout sous forme de :', choices: ['Chaleur (frottements)', 'Lumière bleue', 'Eau', 'Air pur'], answer: 'Chaleur (frottements)', explain: 'Effet Joule et frottements mécaniques.' },
          { type: 'mcq', prompt: 'Le rendement d’un système réel peut-il dépasser 100% ?', choices: ['Oui', 'Non, jamais', 'Seulement la nuit', 'Avec un aimant'], answer: 'Non, jamais', explain: 'Principe de conservation de l’énergie.' }
        ]
      },
      {
        id: 't3_ia_pro',
        title: 'Réseaux de neurones & apprentissage',
        summary: 'Poids, seuil d’activation et réglage du taux d’apprentissage.',
        xpReward: 90,
        sheet: {
          points: [
            'Un neurone artificiel calcule une somme pondérée des entrées et applique une fonction d’activation.',
            'L’apprentissage ajuste progressivement les poids pour réduire l’erreur.'
          ],
          formula: 'y = activation(w₁·x₁ + w₂·x₂ + b)',
          example: 'Explore l’atelier IA du Labo des Inventeurs pour manipuler les poids en direct.'
        },
        questions: [
          { type: 'mcq', prompt: 'Que fait un algorithme lors de l’apprentissage d’un neurone ?', choices: ['Il ajuste les poids pour réduire l’erreur', 'Il change la taille du PC', 'Il éteint l’écran', 'Il efface les données'], answer: 'Il ajuste les poids pour réduire l’erreur', explain: 'Descente de gradient.' },
          { type: 'mcq', prompt: 'Si le taux d’apprentissage (lr) est beaucoup trop grand :', choices: ['Il oscille et rate la solution', 'Il apprend instantanément', 'Il ne consomme rien', 'Il devient humain'], answer: 'Il oscille et rate la solution', explain: 'Les pas sont trop grands autour du minimum.' },
          { type: 'mcq', prompt: 'Le terme « b » dans w·x + b s’appelle :', choices: ['Le biais', 'Le bug', 'Le pixel', 'Le bit'], answer: 'Le biais', explain: 'Permet de décaler le seuil de décision.' },
          { type: 'mcq', prompt: 'Un modèle IA doit toujours être évalué sur :', choices: ['Des données qu’il n’a jamais vues', 'Les mêmes données d’entraînement', 'Une image vide', 'Uniquement 1 exemple'], answer: 'Des données qu’il n’a jamais vues', explain: 'Jeu de test indépendant.' }
        ]
      }
    ]
  }
};
