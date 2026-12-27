/* The words of /faq/fr/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Questions fréquentes',
    description: 'Comment utiliser les applications Garmin de M. Mendelson, étape par étape et en images.'
  },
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
  }
};
