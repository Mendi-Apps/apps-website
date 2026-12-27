/* The words of /faq/fr/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Questions fréquentes',
    description: 'Comment utiliser les applications Garmin de M. Mendelson, étape par étape et en images.'
  },
  top: { pick: 'Choisissez une question, et la réponse s’affiche juste en dessous.' },
  controls: { play: 'Lecture', pause: 'Pause', again: 'Recommencer', distance: 'Distance parcourue' },
  pacer: {
    title: 'Comment utiliser Pacer Data Field ?',
    intro: 'Indiquez votre distance et le temps visé, et Pacer affiche l’allure à tenir pour y arriver. Départ trop lent ? Il recalcule aussitôt.',
    sports: 'Il n’est pas réservé à la course à pied. Pacer fonctionne pour toute activité qui mesure la distance, comme le vélo, la marche ou la randonnée, et affiche l’allure ou la vitesse à l’écran.',
    race: {
      label: 'Exemple : une course de 10 km en 50:00',
      alt: 'Une montre avec Pacer au 5e km, après 26:00. Il prévoit 52:00, affiche +2:00 en rouge et demande 4:48 au km.',
      says: [
        'Vous partez tranquillement, à 5:12 au km.',
        'La moitié en 26:00. À 4:48 au km à partir d’ici, c’est encore jouable.',
        'Vous accélérez à 4:40, et l’écart se réduit.',
        'C’est passé au vert : vous êtes de nouveau dans les temps.',
        'Continuez ainsi et vous finirez en avance sur votre objectif.',
        'Terminé en 49:20, soit 40 secondes d’avance. Votre résultat reste à l’écran.'
      ]
    },
    steps: {
      title: 'Configurez-le en 4 étapes',
      install: {
        title: 'Installez-le',
        text: 'Les deux boutons ouvrent la boutique Connect IQ et donnent le même Pacer : prenez celui que vous préférez. Laissez ensuite votre montre se synchroniser.',
        trial: '{h} heures gratuites. Ensuite, c’est vous qui décidez.',
        buy: 'Avec le paiement officiel de Garmin.',
        alt: 'L’application passe du téléphone à la montre.'
      },
      goal: {
        title: 'Fixez votre objectif',
        text: 'Sur votre téléphone, ouvrez Pacer dans l’application Connect IQ et touchez <b>Réglages</b>. La distance se saisit en mètres : pour 10 km, tapez 10000. Le temps se saisit en heures, minutes et secondes. Vous pouvez aussi y passer de l’allure à la vitesse.',
        alt: 'Les réglages sur le téléphone : distance cible 10000, 0 heure, 50 minutes et 0 seconde.'
      },
      add: {
        title: 'Donnez-lui son propre écran',
        text: 'Sur votre montre, choisissez l’activité voulue, par exemple Course à pied, et créez un écran de données rien que pour Pacer, avec un seul champ :',
        path: { hold: 'Maintenez MENU enfoncé', run: 'Course à pied', settings: 'Paramètres de course à pied', one: '1 champ', iq: 'Champs Connect IQ' },
        note: 'Faites de même pour chaque activité dans laquelle vous voulez utiliser Pacer. Les noms changent un peu d’une montre à l’autre. Sur une Instinct 2, choisissez la disposition à deux champs.',
        alt: 'Les menus de la montre, l’un après l’autre, jusqu’à Pacer Data Field.'
      },
      go: {
        title: 'C’est parti',
        text: 'Démarrez votre activité et faites défiler jusqu’à l’écran de Pacer. Suivez ensuite l’allure qu’il demande.',
        alt: 'La montre passe d’un autre écran de données à celui de Pacer.'
      }
    },
    parts: {
      title: 'Ce que chaque chiffre vous dit',
      alt: 'L’écran de Pacer au 5e km de l’exemple.',
      dist: ['Distance', 'Ce que vous avez déjà parcouru.'],
      own: ['Votre allure', 'Alterne entre votre allure moyenne ({avg}) et celle du moment ({now}).'],
      left: ['Ce qu’il vous reste', 'La distance restante, et votre temps final si vous gardez votre allure moyenne.'],
      need: ['L’allure à tenir', 'D’ici à l’arrivée. C’est celle qu’il faut suivre.'],
      gap: ['En avance ou en retard', 'L’écart prévu avec votre objectif à l’arrivée. Vert avec − : vous êtes en avance. Rouge avec + : vous êtes en retard.'],
      time: ['Temps', 'Votre temps depuis le départ.'],
      hr: ['L’arc coloré', 'Votre fréquence cardiaque et sa zone, sur les montres rondes à écran couleur. Vous pouvez le désactiver dans les réglages.']
    }
  },
  'split-pacer-pro': {
    title: 'Comment utiliser Split Pacer Pro ?',
    intro: 'Fixez un objectif pour l’arrivée et jusqu’à 4 points de passage en route, chacun avec son temps. L’écran affiche l’allure à tenir jusqu’au prochain point, et le temps prévu à l’arrivée. Du temps perdu dans une côte ? Tout est recalculé aussitôt.',
    sports: 'Il n’est pas réservé à la course à pied. Split Pacer Pro fonctionne pour toute activité qui mesure la distance, comme le vélo, la marche ou la randonnée, et affiche l’allure ou la vitesse à l’écran.',
    race: {
      label: 'Exemple : 10 km en 50:00, avec des points de passage à 3 km et à 6 km',
      alt: 'Une montre avec Split Pacer Pro à 4,5 km, entre les points de passage de 3 km et de 6 km. Il prévoit 30:30 à 6 km, affiche +0:30 en rouge et demande 4:45 au km. En bas, l’arrivée : 50:50, avec 50 secondes de retard.',
      says: [
        'Vous partez vite, à 4:55 au km.',
        'Premier point de passage, avec 15 secondes d’avance. Le suivant s’affiche tout seul.',
        'La côte vous ralentit à 5:25. Votre avance fond, puis vous prenez du retard.',
        'En haut de la côte, 1 minute de retard. Il faut maintenant tenir 4:45 au km jusqu’à l’arrivée.',
        'Dans la descente, vous courez à 4:40, et l’écart se réduit.',
        'C’est passé au vert : vous êtes de nouveau dans les temps.',
        'Terminé en 49:40, soit 20 secondes d’avance. Votre résultat reste à l’écran.'
      ]
    },
    steps: {
      title: 'Configurez-le en 5 étapes',
      install: {
        title: 'Installez-le',
        text: 'Les deux boutons ouvrent la boutique Connect IQ et donnent le même Split Pacer Pro. L’essai gratuit est proposé sur moins de montres : si la vôtre n’y est pas, prenez l’autre bouton. Laissez ensuite votre montre se synchroniser.',
        alt: 'L’application passe du téléphone à la montre.'
      },
      goal: {
        title: 'Fixez l’arrivée',
        text: 'Sur votre téléphone, ouvrez Split Pacer Pro dans l’application Connect IQ et touchez <b>Réglages</b>. L’objectif final vient en premier. La distance se saisit en mètres, même si votre montre affiche des miles : pour 10 km, tapez 10000. Le temps se saisit en heures, minutes et secondes.',
        alt: 'Les réglages sur le téléphone : distance finale 10000, 0 heure, 50 minutes et 0 seconde.'
      },
      splits: {
        title: 'Ajoutez vos points de passage',
        text: 'Plus bas, choisissez combien vous en voulez (ce sont les « fractions » des réglages), puis donnez à chacun une distance et un temps, du plus proche au plus éloigné. Les deux se comptent depuis le départ : 3 km en 15:00, 6 km en 30:00.',
        note: 'Certaines montres acceptent jusqu’à 2 points de passage. Vous préférez saisir une allure plutôt qu’un temps ? C’est possible sur la plupart des montres : il s’agit de votre allure moyenne depuis le départ, au km. En fin de liste, vous pouvez afficher la vitesse à la place de l’allure.',
        alt: 'Les réglages sur le téléphone : 2 fractions, 3000 mètres en 15 minutes et 6000 mètres en 30 minutes.'
      },
      add: {
        title: 'Donnez-lui son propre écran',
        text: 'Sur votre montre, choisissez l’activité voulue, par exemple Course à pied, et créez un écran de données rien que pour Split Pacer Pro, avec un seul champ :',
        note: 'Faites de même pour chaque activité dans laquelle vous voulez l’utiliser. Les noms changent un peu d’une montre à l’autre. Sur une Instinct 2, choisissez la disposition à deux champs.',
        alt: 'Les menus de la montre, l’un après l’autre, jusqu’à Split Pacer Pro.'
      },
      go: {
        title: 'C’est parti',
        text: 'Démarrez votre activité, faites défiler jusqu’à l’écran de Split Pacer Pro et suivez l’allure qu’il demande. À chaque point de passage, votre résultat s’affiche en haut et le point suivant apparaît tout seul.',
        note: 'Sur la plupart des montres, vous retrouvez ensuite vos temps de passage dans Garmin Connect.',
        alt: 'La montre défile jusqu’à Split Pacer Pro. À 3 km, le premier point est passé en 14:45, et celui de 6 km apparaît.'
      }
    },
    parts: {
      title: 'Ce que chaque chiffre vous dit',
      alt: 'L’écran de Split Pacer Pro à 4,5 km dans l’exemple.',
      seg: ['Le tronçon en cours', 'Là où il commence et là où il se termine.'],
      last: ['Votre dernier point de passage', 'Sa distance, votre temps à cet endroit et l’écart avec votre objectif.'],
      gap: ['En avance ou en retard', 'L’écart prévu avec votre objectif à la fin de ce tronçon. Vert avec − : vous êtes en avance. Rouge avec + : vous êtes en retard.'],
      need: ['L’allure à tenir', 'D’ici à la fin de ce tronçon. C’est celle qu’il faut suivre. Si vous voyez --, le temps fixé pour ce point de passage est déjà écoulé.'],
      now: ['Votre allure du moment', 'En vert quand elle suffit, en rouge quand elle est trop lente.'],
      eta: ['Votre temps à ce point', 'Votre temps total quand vous y arriverez, si vous gardez votre allure moyenne.'],
      time: ['Temps', 'Votre temps depuis le départ.'],
      dist: ['Distance', 'Ce que vous avez déjà parcouru. La barre se remplit jusqu’à la fin du tronçon.'],
      hr: ['L’arc coloré', 'Votre fréquence cardiaque et sa zone, sur les montres rondes à écran couleur. Vous pouvez le désactiver dans les réglages.'],
      finish: ['L’arrivée', 'À gauche, sa distance et l’allure à tenir pour atteindre votre objectif. À droite, votre avance ou votre retard à l’arrivée, et votre temps final. Après le dernier point de passage, c’est l’arrivée qui prend la place principale.'],
      note: 'Certaines montres, comme celles sans écran couleur, affichent moins de chiffres. Fiez-vous alors au signe : − pour l’avance, + pour le retard.'
    }
  }
};
