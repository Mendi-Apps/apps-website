/* The words of /faq/fr/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Questions fréquentes',
    description: 'Comment utiliser les applications Garmin de M. Mendelson, étape par étape et en images.'
  },
  top: { pick: 'Choisissez une question, et la réponse s’affiche juste en dessous.' },
  controls: { play: 'Lecture', pause: 'Pause', again: 'Recommencer', distance: 'Distance parcourue' },
  groups: { apps: 'Toutes les applications', 'watch-faces': 'Cadrans', 'data-fields': 'Champs de données' },
  general: {
    'not-showing': {
      title: 'J’ai installé une application, mais elle n’apparaît pas sur ma montre. Que faire ?',
      has: 'Cadrans, champs de données et le « IQ! » à l’écran',
      intro: 'L’installer ne suffit pas pour la voir à l’écran. Elle doit d’abord arriver sur votre montre, puis c’est vous qui choisissez où l’utiliser.',
      cards: {
        sync: {
          title: 'Est-elle arrivée sur votre montre ?',
          text: 'Une application attend la prochaine synchronisation. Avec la montre près du téléphone, ouvrez l’application Connect IQ, touchez <b>Appareil</b>, puis <b>Mes cadrans</b> ou <b>Mes champs de données</b>. La vôtre devrait être dans cette liste.',
          note: 'Vous avez plusieurs montres ? Vérifiez que la bonne y est sélectionnée.',
          alt: 'L’application s’installe sur le téléphone. Ensuite, la montre se synchronise et la reçoit.'
        },
        face: {
          title: 'Un cadran : choisissez-le sur la montre',
          text: 'Il ne s’affiche qu’une fois choisi comme cadran de la montre. Avec Route Silhouette, par exemple :',
          note: 'Certaines montres n’acceptent que quelques cadrans : il faudra peut-être en supprimer un d’abord.',
          alt: 'Sur la montre : maintenez MENU enfoncé, ouvrez Cadran de montre, allez jusqu’à Route Silhouette et choisissez Appliquer.'
        },
        field: {
          title: 'Un champ de données : donnez-lui un écran',
          text: 'Ce n’est pas une application que l’on ouvre. Il s’affiche pendant une activité, sur un écran que vous ajoutez. Avec Pacer, par exemple :',
          note: 'Garmin permet d’utiliser jusqu’à 2 champs de données Connect IQ à la fois.',
          alt: 'Sur la montre : maintenez MENU enfoncé, ouvrez les réglages d’une activité, ajoutez un écran de données à 1 champ et choisissez Pacer.'
        },
        iq: {
          title: 'Elle affiche « IQ! »',
          text: 'Garmin l’affiche quand votre montre attend une mise à jour, ou quand l’application a rencontré un problème. Mettez votre montre à jour. S’il est toujours là, supprimez l’application dans Connect IQ, synchronisez, réinstallez-la, puis synchronisez encore une fois.',
          note: 'Il est revenu ? Dites-le-moi : sur la page de l’application dans la boutique Connect IQ, signalez un problème et indiquez quelle montre vous avez.',
          alt: 'La montre affiche IQ!. Après une mise à jour, le cadran est là.'
        }
      },
      list: {
        empty: ['Le cadran est là, mais sans parcours ou sans match', 'Il reste à connecter votre montre à Strava, ou à choisir vos équipes. Voyez [que faire dans Route Silhouette](#route-silhouette-trouble) et [dans Football Matches](#football-matches-code).'],
        asks: ['L’application est là, mais elle demande un code de kzl.io', 'L’essai gratuit est terminé. Voyez [comment résoudre un problème d’achat ou d’essai gratuit](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Comment changer l’apparence et les options d’une application ?',
      has: 'Depuis le téléphone, ou directement sur la montre',
      intro: 'Depuis le téléphone, c’est toujours possible. Pour les cadrans, sur la plupart des montres, vous pouvez aussi le faire directement sur la montre.',
      start: 'START',
      customize: 'Personnaliser',
      cards: {
        phone: {
          title: 'Depuis le téléphone',
          text: 'Dans l’application Connect IQ, touchez <b>Appareil</b>, puis <b>Mes cadrans</b> ou <b>Mes champs de données</b>. Choisissez l’application, touchez <b>Paramètres</b>, changez ce que vous voulez et touchez <b>Enregistrer</b>.',
          alt: 'Sur le téléphone, la couleur du parcours passe du rouge au blanc. Ensuite, elle change sur la montre.'
        },
        watch: {
          title: 'Directement sur la montre',
          text: 'Seuls les cadrans le permettent, sur la plupart des montres :',
          note: 'Si Personnaliser n’apparaît pas, passez par le téléphone.',
          alt: 'Sur la montre : maintenez MENU enfoncé, ouvrez Cadran de montre, appuyez sur START, choisissez Personnaliser et passez la couleur du parcours au blanc.'
        }
      },
      list: {
        same: ['J’ai changé une option, et rien ne s’est passé', 'Touchez <b>Enregistrer</b> avant de quitter les paramètres, et gardez le téléphone près de la montre. Un champ de données change la prochaine fois que vous ouvrez l’activité.'],
        each: ['À quoi sert chaque option ?', 'C’est à la fin de la réponse de chaque application, option par option :']
      }
    },
    'trial-or-not': {
      title: 'Quel bouton de la boutique choisir, « {try} » ou « {gpay} » ?',
      has: 'Avec un essai gratuit (Kiezel Pay) ou sans (Garmin Pay)',
      intro: 'L’application est la même dans les deux cas, et vous ne payez qu’une seule fois, sans abonnement. Ce qui change, c’est qui s’occupe du paiement : Kiezel Pay ou Garmin.',
      list: {
        trial: ['Essai gratuit', '{h} heures. Ensuite, c’est vous qui décidez.', 'Il n’y en a pas. Vous payez, et l’application est à vous.'],
        where: ['Où payer', 'Sur [kzl.io/code](https://kzl.io/code), depuis votre téléphone ou votre ordinateur. Votre montre affiche le code à y saisir.', 'Directement dans la boutique Connect IQ, avec votre compte Garmin.'],
        ways: ['Moyens de paiement', 'Cartes et PayPal, et d’autres options selon votre pays. C’est là que le choix est le plus large.', 'Visa, Mastercard, American Express et Discover, dans les pays où Garmin vend des applications.'],
        memory: ['Montres avec peu de mémoire', 'L’application contient aussi la partie qui gère votre licence, et cela prend de la mémoire. Sur ces montres, elle peut donc être un peu plus simple, ou ne pas être disponible sous cette forme.', 'C’est la boutique qui gère la licence : l’application garde toute la mémoire pour elle. C’est pourquoi elle est disponible sur quelques montres de plus.'],
        again: ['La réinstaller', 'Vous ne payez pas deux fois. Déverrouillez-la sur [kzl.io/unlock](https://kzl.io/unlock), avec l’adresse e-mail utilisée pour payer.', 'Vous ne payez pas deux fois. Elle fonctionne sur toutes les montres compatibles de votre compte Garmin.'],
        back: ['Remboursement', 'Dans les 30 jours, auprès de l’[assistance de Kiezel Pay](https://kiezelpay.com/contact).', 'Dans les 48 heures, dans l’application Connect IQ.']
      },
      notes: [
        'Garmin Pay est aussi le nom du portefeuille qui sert à payer sans contact dans les magasins. Vous n’en avez pas besoin sur votre montre pour acheter une application.',
        'Vous hésitez encore ? Prenez ce qui vous arrange : l’application est la même. Si votre montre n’est pas sur l’une des pages, essayez l’autre. Et si vous avez déjà acheté l’application, voyez [comment résoudre un problème d’achat ou d’essai gratuit](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Comment résoudre un problème d’achat ou d’essai gratuit ?',
      has: 'Codes, paiements, reçus et remboursements',
      intro: 'Cherchez ce qui vous arrive. Certaines réponses dépendent du bouton que vous avez utilisé dans la boutique : « {try} » passe par Kiezel Pay, et « {gpay} » par Garmin.',
      list: {
        over: ['Ma montre affiche un code de kzl.io', 'Vos {h} heures gratuites sont écoulées. Pour garder l’application, ouvrez [kzl.io/code](https://kzl.io/code), saisissez le code affiché sur votre montre et payez là. Gardez la montre connectée au téléphone : elle se déverrouille toute seule en 5 minutes au plus. Vous n’en voulez pas ? Supprimez simplement l’application. Rien n’est jamais débité automatiquement.'],
        expired: ['Le code ne fonctionne pas', 'Chaque code est valable une heure. Redémarrez votre montre pour en obtenir un nouveau, et vérifiez que vous avez saisi celui qui est à l’écran en ce moment.'],
        other: ['Je préfère payer de l’autre façon', 'Réinstallez l’application avec l’autre bouton de la boutique, et supprimez la première. Voici [la comparaison des deux](#trial-or-not).'],
        paid: ['J’ai déjà payé, mais la montre demande encore un code', 'Ouvrez [kzl.io/unlock](https://kzl.io/unlock) et saisissez le code affiché sur votre montre et l’adresse e-mail utilisée pour payer. Ce doit être la même adresse. C’était un lot d’applications (bundle) ? Voyez [comment déverrouiller celles du lot](#bundle).'],
        none: ['J’ai payé dans la boutique et je n’ai reçu aucun code', 'Vous n’en avez pas besoin. Avec « {gpay} », l’application est déjà déverrouillée. Si c’est Route Silhouette ou Football Matches qui affiche un code, cela n’a rien à voir avec le paiement : il sert à [connecter Strava](#route-silhouette-strava) ou à [choisir vos équipes](#football-matches-teams).'],
        receipt: ['Je cherche un ancien achat ou son reçu', 'Avec Kiezel Pay, c’est sur [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Avec Garmin, ouvrez l’application Connect IQ, touchez votre photo de profil, puis allez dans l’historique des achats.'],
        back: ['Je veux un remboursement', 'Avec Kiezel Pay, écrivez à [leur assistance](https://kiezelpay.com/contact) dans les 30 jours. Avec Garmin, vous avez 48 heures : dans l’historique des achats de l’application Connect IQ, choisissez l’application, signalez un problème et demandez un remboursement.'],
        free: ['Quelles applications sont gratuites ?', '{free}. Il n’y a rien à déverrouiller.']
      }
    },
    bundle: {
      title: 'J’ai acheté un lot d’applications (bundle), mais ma montre me demande encore d’acheter. Que faire ?',
      has: 'Comment déverrouiller chaque application avec votre achat Kiezel Pay',
      intro: 'Vous n’avez plus rien à payer. Chaque application du lot commence par son propre essai gratuit de {h} heures et, quand il se termine, la montre affiche un code. C’est à ce moment-là que vous déverrouillez l’application, une seule fois, avec l’achat que vous avez déjà fait.',
      cards: {
        code: {
          title: 'Ouvrez l’adresse affichée sur la montre',
          text: 'C’est [kzl.io/code](https://kzl.io/code). Ouvrez-la sur votre téléphone ou votre ordinateur.',
          alt: 'L’essai gratuit d’une application se termine, et la montre affiche l’adresse kzl.io/code et un code.'
        },
        choose: {
          title: 'Choisissez « Already Purchased »',
          text: 'Ne saisissez pas le code sur cette première page, car elle mène à un nouvel achat. Touchez <b>Already Purchased</b> (déjà acheté).',
          alt: 'Sur le téléphone, la page demande un code, et un doigt touche Already Purchased.'
        },
        unlock: {
          title: 'Saisissez votre e-mail et le code',
          text: 'Utilisez l’adresse e-mail avec laquelle vous avez acheté le lot et le code affiché en ce moment sur la montre. Touchez ensuite <b>Unlock</b> (déverrouiller).',
          alt: 'Sur le téléphone, l’e-mail et le code sont remplis, et un doigt touche Unlock.'
        },
        open: {
          title: 'Attendez que l’application se déverrouille',
          text: 'Cela prend 5 minutes au maximum. Gardez la montre connectée au téléphone, et le téléphone à Internet.',
          note: 'Le code est toujours là ? S’il s’agit d’un champ de données, quittez l’activité et rouvrez-la.',
          alt: 'Le code disparaît de l’écran de la montre, et l’application revient.'
        }
      },
      list: {
        each: ['Dois-je le faire pour chaque application ?', 'Oui, une fois pour chacune, quand elle le demande. L’e-mail est toujours le même, et le code est celui que cette application affiche. Si votre lot comprend les applications que je sortirai plus tard, c’est pareil pour elles.'],
        none: ['L’une des applications n’affiche pas de code', 'Alors, il n’y a rien à faire. Soit elle est encore en essai gratuit, soit elle est déjà déverrouillée.'],
        expired: ['La page n’accepte pas le code', 'Chaque code est valable une heure. Redémarrez la montre pour en obtenir un nouveau.'],
        email: ['La page dit que je n’ai rien acheté', 'Vérifiez que l’e-mail est bien celui qui a reçu le reçu du lot et que cette application en fait partie. Si tout est correct, écrivez à [l’assistance de Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['La boutique me demande de payer avant d’installer', 'C’est la version « {gpay} », qui se paie à Garmin. Votre lot vient de Kiezel Pay : installez l’application avec le bouton « {try} ».']
      }
    },
    internet: {
      title: 'Pourquoi une application demande-t-elle l’accès à Internet ?',
      has: 'À quoi il sert, et lesquelles s’en passent',
      intro: 'Parce qu’elle a besoin de quelque chose qui n’est pas sur votre montre. La connexion passe par votre téléphone, et il n’y a que trois raisons.',
      list: {
        license: ['Pour gérer votre licence', 'Toutes les applications installées avec « {try} » en ont besoin, pour mesurer la durée de l’essai gratuit et se déverrouiller quand vous payez.'],
        data: ['Pour aller chercher quelque chose sur Internet', 'Votre parcours depuis Strava, le score d’un match ou la prochaine marée haute ou basse sur un cadran. Tracker utilise Internet pour montrer votre activité à ceux qui vous suivent.'],
        usage: ['Pour envoyer un petit relevé d’utilisation', 'Par exemple, sur quelle montre se trouve l’application. Voyez [ce qui est collecté](#usage-data).'],
        offline: ['Certaines ne le demandent même pas', 'Avec « {gpay} », ce sont {offline}.']
      }
    },
    'usage-data': {
      title: 'Les applications collectent-elles des données sur mon utilisation ?',
      has: 'Ce qui est collecté, et ce qui ne l’est jamais',
      intro: 'Oui, un peu : par exemple le modèle de votre montre, sa langue, ainsi que l’année de naissance et le sexe indiqués dans votre profil Garmin. Jamais votre nom, votre adresse e-mail ni votre compte Garmin. Rien n’est vendu ni utilisé pour de la publicité. La politique de confidentialité explique tout, y compris comment demander leur suppression.',
      read: 'Lire la politique de confidentialité'
    }
  },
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
        text: 'Les deux boutons ouvrent la boutique Connect IQ et donnent le même Pacer. L’essai gratuit est proposé sur moins de montres : si la vôtre n’y est pas, prenez l’autre bouton. Laissez ensuite votre montre se synchroniser.',
        trial: '{h} heures gratuites. Ensuite, c’est vous qui décidez.',
        buy: 'Avec le paiement officiel de Garmin.',
        alt: 'L’application passe du téléphone à la montre.'
      },
      goal: {
        title: 'Fixez votre objectif',
        text: 'Sur votre téléphone, ouvrez Pacer dans l’application Connect IQ et touchez <b>Paramètres</b>. La distance se saisit en mètres : pour 10 km, tapez 10000. Le temps se saisit en heures, minutes et secondes. Vous pouvez aussi y passer de l’allure à la vitesse.',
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
      hr: ['L’arc coloré', 'Votre fréquence cardiaque et sa zone, sur la plupart des montres rondes à écran couleur. Vous pouvez le désactiver dans les paramètres.']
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
        text: 'Sur votre téléphone, ouvrez Split Pacer Pro dans l’application Connect IQ et touchez <b>Paramètres</b>. L’objectif final vient en premier. La distance se saisit en mètres, même si votre montre affiche des miles : pour 10 km, tapez 10000. Le temps se saisit en heures, minutes et secondes.',
        alt: 'Les réglages sur le téléphone : distance finale 10000, 0 heure, 50 minutes et 0 seconde.'
      },
      splits: {
        title: 'Ajoutez vos points de passage',
        text: 'Plus bas, choisissez combien vous en voulez (ce sont les « fractions » des paramètres), puis donnez à chacun une distance et un temps, du plus proche au plus éloigné. Les deux se comptent depuis le départ : 3 km en 15:00, 6 km en 30:00.',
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
      hr: ['L’arc coloré', 'Votre fréquence cardiaque et sa zone, sur les montres rondes à écran couleur. Vous pouvez le désactiver dans les paramètres.'],
      finish: ['L’arrivée', 'À gauche, sa distance et l’allure à tenir pour atteindre votre objectif. À droite, votre avance ou votre retard à l’arrivée, et votre temps final. Après le dernier point de passage, c’est l’arrivée qui prend la place principale.'],
      note: 'Certaines montres, comme celles sans écran couleur, affichent moins de chiffres. Fiez-vous alors au signe : − pour l’avance, + pour le retard.'
    }
  },
  'live-time-predictor': {
    title: 'Comment utiliser Live Time Predictor ?',
    intro: 'Il affiche votre temps final sur 5 distances au plus, toutes en même temps, alors que vous êtes encore en route. Un record aujourd’hui ? Vous le verrez venir.',
    sports: 'Il n’est pas réservé à la course à pied. Live Time Predictor fonctionne pour toute activité qui mesure la distance, comme le vélo, la marche ou la randonnée.',
    race: {
      label: 'Exemple : 10 km en courant, avec un record de 52:00',
      alt: 'Une montre avec Live Time Predictor au km 6, en 31:30. Les 5 km sont en vert, faits en 26:30. Il prévoit 52:30 pour 10 km, 1:18:45 pour 15 km, 1:50:45 pour 21,1 km et 3:41:31 pour 42,2 km.',
      says: [
        'Vous partez tranquillement. À cette allure, il faut environ 55 minutes pour 10 km.',
        'Vous accélérez à 5:00 au km, et toutes les prévisions se mettent à baisser.',
        '5 km en 26:30. La ligne passe au vert, et votre temps y reste.',
        'Le temps des 10 km baisse encore. Il est maintenant sous les 53 minutes.',
        '10 km en 52:00 : pareil que votre record.',
        'Continuez comme ça, et c’est un record.',
        '10 km en 51:30, votre meilleur temps à ce jour. Les distances plus longues montrent ce que donnerait cette allure.'
      ]
    },
    steps: {
      title: 'Configurez-le en 4 étapes',
      install: {
        title: 'Installez-le',
        text: 'Le bouton ouvre la boutique Connect IQ. Live Time Predictor est gratuit. Laissez ensuite votre montre se synchroniser.',
        alt: 'L’application passe du téléphone à la montre.'
      },
      distances: {
        title: 'Choisissez vos distances',
        text: 'Au départ, ce sont 5, 10, 15, 21,1 et 42,2 km. Si cela vous convient, sautez cette étape. Pour les changer, ouvrez Live Time Predictor dans l’application Connect IQ de votre téléphone et touchez <b>Paramètres</b>. Choisissez combien vous en voulez à l’écran, jusqu’à 5, et saisissez chacune en mètres.',
        note: 'Vous pouvez aussi régler jusqu’à 3 alertes : à intervalles réguliers, en minutes ou en mètres, votre montre vibre et affiche le message que vous avez écrit, par exemple un rappel pour boire.',
        alt: 'Les paramètres sur le téléphone : 5 distances à l’écran, de 5000, 10000, 15000, 21097 et 42195 mètres.'
      },
      add: {
        title: 'Donnez-lui son propre écran',
        text: 'Sur votre montre, choisissez l’activité voulue, par exemple Course à pied, et créez un écran de données rien que pour Live Time Predictor, avec un seul champ :',
        note: 'Faites de même pour chaque activité dans laquelle vous voulez l’utiliser. Les noms changent un peu d’une montre à l’autre. Sur une Instinct 2, choisissez la disposition à deux champs.',
        alt: 'Les menus de la montre, l’un après l’autre, jusqu’à Live Time Predictor.'
      },
      go: {
        title: 'C’est parti',
        text: 'Démarrez votre activité et faites défiler jusqu’à l’écran de Live Time Predictor. Les prévisions vous accompagnent jusqu’au bout.',
        alt: 'La montre passe d’un autre écran de données à celui de Live Time Predictor.'
      }
    },
    parts: {
      title: 'Ce que chaque chiffre vous dit',
      alt: 'L’écran de Live Time Predictor au km 6 de l’exemple.',
      dist: ['Distance', 'Ce que vous avez déjà parcouru.'],
      own: ['Votre allure moyenne', 'En vert quand vous allez plus vite qu’elle en ce moment, en rouge quand vous allez moins vite.'],
      reached: ['Une distance atteinte', 'Elle passe au vert, et votre temps reste à l’écran.'],
      next: ['Les distances à venir', 'Votre temps sur chacune, si vous gardez votre allure moyenne.'],
      time: ['Temps', 'Votre temps depuis le départ.']
    }
  },
  tracker: {
    title: 'Comment utiliser Tracker Data Field ?',
    intro: 'Votre famille et vos amis suivent votre activité où qu’ils soient, sur n’importe quel téléphone ou ordinateur. Pas besoin d’application ni de compte : une page et votre Track ID suffisent.',
    sports: 'Il n’est pas réservé à la course à pied. Tracker fonctionne pour toute activité qui mesure la distance, comme le vélo, la marche ou la randonnée.',
    race: {
      label: 'Exemple : ce que voient vos proches pendant que vous courez 10 km',
      alt: 'Un téléphone avec la page qu’ouvrent vos proches, à 4,81 km de l’exemple : 25:00, allure moyenne de 5:11 au km, état « Enregistrement en cours » et prochaine mise à jour dans 5:00.',
      says: [
        'C’est parti. Toutes les 5 minutes, votre montre envoie vos chiffres.',
        'La première mise à jour : 0,95 km en 5:00.',
        'Vous continuez, et la page fait le décompte jusqu’à la suivante.',
        'Au bout de 25 minutes, vos proches voient 4,81 km à 5:11 au km.',
        'Ils n’ont rien à faire. Les chiffres changent tout seuls.',
        'Terminé : 10 km en 50:30. Vos proches le savent aussi.'
      ]
    },
    steps: {
      title: 'Configurez-le en 5 étapes',
      install: {
        title: 'Installez-le',
        text: 'Les deux boutons ouvrent la boutique Connect IQ et donnent le même Tracker. Quelques montres ne sont proposées que par l’un des deux : si la vôtre n’y est pas, prenez l’autre bouton. Laissez ensuite votre montre se synchroniser.',
        alt: 'L’application passe du téléphone à la montre.'
      },
      add: {
        title: 'Donnez-lui son propre écran',
        text: 'Sur votre montre, choisissez l’activité voulue, par exemple Course à pied, et créez un écran de données rien que pour Tracker, avec un seul champ :',
        note: 'Faites de même pour chaque activité dans laquelle vous voulez l’utiliser. Les noms changent un peu d’une montre à l’autre. Sur une Instinct 2, choisissez la disposition à deux champs.',
        alt: 'Les menus de la montre, l’un après l’autre, jusqu’à Tracker Data Field.'
      },
      share: {
        title: 'Partagez votre Track ID',
        text: 'Ouvrez l’activité et faites défiler jusqu’à l’écran de Tracker. Le code affiché est votre Track ID. Envoyez-le à vos proches, avec l’adresse <b>apps.mmendelson.com/tracker</b>. Il reste le même d’une activité à l’autre : vous ne le faites donc qu’une fois.',
        note: 'Vous en voulez un nouveau ? Dans l’application Connect IQ de votre téléphone, ouvrez Tracker, touchez Paramètres et activez l’option qui génère un nouveau Track ID. Votre prochaine activité le reçoit, et l’option se désactive toute seule pour que le nouveau reste.',
        alt: 'La montre affiche Track Id: 7K2QX. Le code part vers un ami dans un message, avec l’adresse de la page.'
      },
      follow: {
        title: 'Vos proches le saisissent',
        text: 'Ils ouvrent la page, saisissent votre Track ID et touchent <b>{track}</b>. C’est tout. À partir de là, la page se met à jour toute seule toutes les 5 minutes.',
        note: 'Quand vous démarrez une activité, les premiers chiffres peuvent mettre jusqu’à 10 minutes à apparaître.',
        alt: 'Sur la page, un ami saisit 7K2QX et touche Suivre. Les chiffres de l’activité arrivent, et changent toutes les 5 minutes.'
      },
      go: {
        title: 'C’est parti',
        text: 'Démarrez votre activité et gardez le téléphone sur vous, connecté à la montre et à Internet. C’est lui qui envoie vos chiffres.',
        note: 'À la fin, attendez environ 5 minutes entre l’arrêt et l’enregistrement, pour que vos proches reçoivent vos chiffres définitifs. Ils peuvent les voir pendant 24 heures au plus.',
        alt: 'La montre passe d’un autre écran de données à celui du Track ID.'
      }
    },
    parts: {
      title: 'Ce que voient vos proches',
      alt: 'Les chiffres de la page à 4,81 km de l’exemple.',
      next: ['Prochaine mise à jour', 'Dans combien de temps la page affichera de nouveaux chiffres, toute seule.'],
      clock: ['Heure de la montre', 'L’heure à laquelle votre montre a envoyé ces chiffres. Si vous êtes dans un autre fuseau horaire, c’est votre heure, pas la leur.'],
      elapsed: ['Temps écoulé', 'Depuis combien de temps vous êtes en route, sans les pauses.'],
      pace: ['Allure et vitesse', 'Votre moyenne depuis le départ.'],
      dist: ['Distance', 'Ce que vous avez déjà parcouru.'],
      heart: ['Fréquence cardiaque', 'Votre moyenne depuis le départ.'],
      laps: ['Tours', 'Le tour en cours. Si votre montre en marque un à chaque km, c’est aussi le km où vous êtes.'],
      status: ['État', 'Si vous êtes en route, en pause ou si c’est terminé.'],
      note: 'En dessous, la page indique aussi quelle montre vous avez et quel sport vous pratiquez.'
    }
  },
  'live-predictor-premium': {
    title: 'Comment utiliser Live Predictor Premium ?',
    intro: 'Choisissez jusqu’à 5 cibles, chacune étant une distance ou un temps. L’écran affiche votre temps sur chaque distance, et jusqu’où vous irez dans chaque temps, d’après ce que vous avez déjà fait.',
    sports: 'Il n’est pas réservé à la course à pied. Live Predictor Premium fonctionne pour toute activité qui mesure la distance, comme le vélo, la marche ou la randonnée, et affiche l’allure ou la vitesse à l’écran.',
    race: {
      label: 'Exemple : 5 km, 30 minutes et 10 km dans la même course',
      alt: 'Une montre avec Live Predictor Premium à 5,4 km, en 28:06. Les 5 km sont en vert, faits en 26:10. Il prévoit 5,77 km en 30 minutes et 52:02 pour 10 km.',
      says: [
        'Vous partez tranquillement. À cette allure, il faut environ 53 minutes pour 10 km.',
        'Vous accélérez à 4:50 au km, et les trois s’améliorent.',
        'Votre première cible : 5 km en 26:10. Elle passe au vert et y reste.',
        'La suivante est un temps. Jusqu’où irez-vous en 30 minutes ?',
        '5,79 km. Encore une cible atteinte.',
        'Il ne reste que les 10 km, et le temps baisse encore.',
        '10 km en 50:20. Les trois résultats restent à l’écran.'
      ]
    },
    steps: {
      title: 'Configurez-le en 4 étapes',
      install: {
        title: 'Installez-le',
        text: 'Les deux boutons ouvrent la boutique Connect IQ et donnent le même Live Predictor Premium. Quelques montres ne sont proposées que par l’un des deux : si la vôtre n’y est pas, prenez l’autre bouton. Laissez ensuite votre montre se synchroniser.',
        alt: 'L’application passe du téléphone à la montre.'
      },
      targets: {
        title: 'Choisissez vos cibles',
        text: 'Sur votre téléphone, ouvrez Live Predictor Premium dans l’application Connect IQ et touchez <b>Paramètres</b>. Choisissez combien de cibles vous voulez, puis saisissez chaque distance en mètres. Vous préférez un temps ? Activez l’option au-dessus de cette distance, et saisissez les heures, les minutes et les secondes.',
        note: 'Certaines montres acceptent jusqu’à 3 cibles. La plupart ont aussi jusqu’à 3 alertes : à intervalles réguliers, en minutes ou en mètres, votre montre vibre et affiche le message que vous avez écrit, par exemple un rappel pour boire. Vous pouvez aussi y passer de l’allure à la vitesse.',
        alt: 'Les paramètres sur le téléphone : 3 cibles, à savoir 5000 mètres, 30 minutes et 10000 mètres.'
      },
      add: {
        title: 'Donnez-lui son propre écran',
        text: 'Sur votre montre, choisissez l’activité voulue, par exemple Course à pied, et créez un écran de données rien que pour Live Predictor Premium, avec un seul champ :',
        note: 'Faites de même pour chaque activité dans laquelle vous voulez l’utiliser. Les noms changent un peu d’une montre à l’autre. Sur une Instinct 2, choisissez la disposition à deux champs.',
        alt: 'Les menus de la montre, l’un après l’autre, jusqu’à Live Predictor Premium.'
      },
      go: {
        title: 'C’est parti',
        text: 'Démarrez votre activité et faites défiler jusqu’à l’écran de Live Predictor Premium. Les prévisions vous accompagnent jusqu’au bout.',
        alt: 'La montre passe d’un autre écran de données à celui de Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Ce que chaque chiffre vous dit',
      alt: 'L’écran de Live Predictor Premium à 5,4 km de l’exemple.',
      dist: ['Distance', 'Ce que vous avez déjà parcouru.'],
      own: ['Votre allure', 'Votre moyenne ({avg}). En vert quand vous allez plus vite qu’elle en ce moment, en rouge quand vous allez moins vite. Dans les paramètres, vous pouvez afficher à la place votre allure du moment ({now}), ou les deux en alternance.'],
      reached: ['Une cible atteinte', 'Elle passe au vert, et votre résultat reste à l’écran.'],
      byTime: ['Un temps à venir', 'Jusqu’où vous irez dans ce temps, si vous gardez votre allure moyenne.'],
      byDistance: ['Une distance à venir', 'Votre temps à cette distance, si vous gardez votre allure moyenne.'],
      time: ['Temps', 'Votre temps depuis le départ.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Comment utiliser Live Pace Speed Calculator ?',
    intro: 'Fixez jusqu’à 5 objectifs, chacun avec une distance et un temps. L’écran affiche l’allure que demande chaque objectif à partir de là où vous êtes, et la couleur vous dit si vous allez assez vite.',
    sports: 'Il n’est pas réservé à la course à pied. Live Pace Speed Calculator fonctionne pour toute activité qui mesure la distance, comme le vélo, la marche ou la randonnée, et affiche l’allure ou la vitesse à l’écran.',
    race: {
      label: 'Exemple : 5 km en 26:00, et 10 km en 52:00 ou même en 50:00',
      alt: 'Une montre avec Live Pace Speed Calculator au km 7, en 35:52. Les 5 km sont en vert, faits en 25:40. Pour 10 km en 52:00, il demande 5:22 au km, en blanc. Pour 10 km en 50:00, il demande 4:42 au km, en rouge.',
      says: [
        'Vous partez à 5:20 au km. Les trois objectifs demandent plus : ils sont en rouge.',
        'Vous accélérez à 4:50. Cela suffit maintenant pour les trois, et ils passent au blanc.',
        '5 km en 25:40. Le premier objectif passe au vert, avec votre temps.',
        'À 5:06 au km, vous tenez les 52:00. Pour les 50:00, cela ne suffit pas.',
        'Les 50 minutes s’achèvent à 9,77 km. Cet objectif reste en rouge.',
        'L’autre est toujours jouable.',
        '10 km en 51:10. Deux objectifs sur trois.'
      ]
    },
    steps: {
      title: 'Configurez-le en 4 étapes',
      install: {
        title: 'Installez-le',
        text: 'Les deux boutons ouvrent la boutique Connect IQ et donnent le même Live Pace Speed Calculator. Quelques montres ne sont proposées que par l’un des deux : si la vôtre n’y est pas, prenez l’autre bouton. Laissez ensuite votre montre se synchroniser.',
        alt: 'L’application passe du téléphone à la montre.'
      },
      goals: {
        title: 'Fixez vos objectifs',
        text: 'Sur votre téléphone, ouvrez Live Pace Speed Calculator dans l’application Connect IQ et touchez <b>Paramètres</b>. Choisissez combien d’objectifs vous voulez, jusqu’à 5, puis donnez à chacun une distance, en mètres, et un temps, en heures, minutes et secondes.',
        note: 'Deux objectifs peuvent avoir la même distance : un temps à votre portée, et un autre pour rêver. Vous pouvez aussi y passer de l’allure à la vitesse.',
        alt: 'Les paramètres sur le téléphone : 3 objectifs, à savoir 5000 mètres en 26 minutes, 10000 mètres en 52 minutes et 10000 mètres en 50 minutes.'
      },
      add: {
        title: 'Donnez-lui son propre écran',
        text: 'Sur votre montre, choisissez l’activité voulue, par exemple Course à pied, et créez un écran de données rien que pour Live Pace Speed Calculator, avec un seul champ :',
        note: 'Faites de même pour chaque activité dans laquelle vous voulez l’utiliser. Les noms changent un peu d’une montre à l’autre. Sur une Instinct 2, choisissez la disposition à deux champs.',
        alt: 'Les menus de la montre, l’un après l’autre, jusqu’à Live Pace Speed Calculator.'
      },
      go: {
        title: 'C’est parti',
        text: 'Démarrez votre activité, faites défiler jusqu’à l’écran de Live Pace Speed Calculator et suivez l’allure de l’objectif que vous visez.',
        alt: 'La montre passe d’un autre écran de données à celui de Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Ce que chaque chiffre vous dit',
      alt: 'L’écran de Live Pace Speed Calculator au km 7 de l’exemple.',
      dist: ['Distance', 'Ce que vous avez déjà parcouru.'],
      own: ['Votre allure', 'Alterne entre votre moyenne ({avg}) et votre allure du moment ({now}). En rouge quand vous allez moins vite que votre moyenne.'],
      reached: ['Un objectif atteint', 'Il passe au vert et affiche votre temps.'],
      enough: ['Un objectif en blanc', 'L’allure qu’il demande à partir de maintenant. Le blanc veut dire que vous allez assez vite en ce moment. La ligne au-dessus alterne entre la distance et le temps de l’objectif.'],
      faster: ['Un objectif en rouge', 'Il faut aller plus vite que maintenant. Si son temps s’achève avant que vous n’y arriviez, il reste en rouge et affiche la distance atteinte.'],
      time: ['Temps', 'Votre temps depuis le départ.']
    }
  },
  'football-matches': {
    title: 'Comment utiliser le cadran Football Matches ?',
    intro: 'Choisissez vos équipes une fois, et votre montre affiche leur prochain match, le score en direct et les buteurs.',
    also: 'Suivez des clubs et des équipes nationales, jusqu’à 200 en tout.',
    race: {
      label: 'Exemple : un jour de match',
      alt: 'Une montre avec le cadran Football Matches à 17:40 : Harbor 2–1 Oakvale, en direct, 86e minute, dernier but de Costa.',
      slider: 'Temps',
      says: [
        'Avant le match, vous voyez qui joue, et quand.',
        'Une demi-heure avant, le compte à rebours commence.',
        'Coup d’envoi. Vous avez la minute, le score et les buteurs.',
        'Mi-temps.',
        'Deuxième mi-temps. Le score se met à jour toutes les 5 minutes environ.',
        'C’est fini, et le score final reste environ une demi-heure.',
        'Puis vient votre prochain match, avec le dernier résultat au-dessus.'
      ]
    },
    steps: {
      title: 'Configurez-le en 4 étapes',
      install: {
        title: 'Installez-le',
        text: 'Les deux boutons ouvrent la boutique Connect IQ et donnent le même cadran. L’essai gratuit est proposé sur moins de montres : si la vôtre n’y est pas, prenez l’autre bouton. Laissez ensuite votre montre se synchroniser.',
        then: 'S’il n’est pas encore à l’écran de votre montre, choisissez-le :',
        alt: 'Sur le téléphone, le cadran s’installe. Ensuite, la montre se synchronise et le reçoit.'
      },
      code: {
        title: 'Obtenez votre code',
        text: 'La première fois, votre montre affiche un code à 5 caractères. Gardez le téléphone à proximité, connecté à la montre et à Internet. Cela peut prendre quelques minutes.',
        alt: 'La montre attend son code, puis l’affiche : ZA8MG.'
      },
      teams: {
        title: 'Choisissez vos équipes',
        text: 'Sur votre téléphone ou votre ordinateur, ouvrez {page}, saisissez le code et cochez les équipes que vous suivez. Si deux d’entre elles jouent en même temps, votre montre affiche celle qui est la plus haute dans votre liste : mettez-les donc dans l’ordre qui vous plaît.',
        note: 'Vous voulez changer d’équipes plus tard ? Ouvrez la même page et saisissez le même code. Si vous ne l’avez plus, il est dans les paramètres de l’application.',
        alt: 'Sur la page, le code est saisi, deux équipes sont cochées et mises dans l’ordre, et c’est fait.'
      },
      go: {
        title: 'C’est tout',
        text: 'En quelques minutes, votre montre affiche le prochain match. Les jours de match, elle change toute seule : il n’y a rien à ouvrir ni à lancer.',
        note: 'Les nouvelles passent par votre téléphone : gardez-le à proximité, avec Internet.',
        alt: 'Le code sur la montre laisse place au prochain match : Harbor contre Oakvale, aujourd’hui à 16:00.'
      }
    },
    parts: {
      title: 'Ce qu’il y a à l’écran',
      alt: 'Une montre avec le cadran Football Matches pendant un match, avec tout ce qu’il affiche.',
      date: ['La date et l’heure', 'Vous pouvez ajouter les secondes dans les paramètres.'],
      data: ['Deux chiffres rien que pour vous', 'Fréquence cardiaque et batterie, jusqu’à ce que vous en choisissiez d’autres dans les paramètres.'],
      tag: ['Ce qui se passe', '{live} pendant qu’ils jouent. Dans la demi-heure qui précède, c’est {soon}.'],
      minute: ['La minute', 'Le temps de jeu, ou le temps qui reste avant le coup d’envoi. Rien ne s’affiche quand il n’y a pas de minute officielle, comme à la mi-temps.'],
      state: ['La compétition', 'Et la phase du match. Avant, il y a l’heure du coup d’envoi, et après, {end}.'],
      score: ['Le score', 'L’équipe à domicile est à gauche.'],
      goal: ['Le dernier but', 'Qui a marqué, et quand, si l’information est disponible.']
    }
  },
  'route-silhouette': {
    title: 'Comment utiliser Route Silhouette ?',
    intro: 'Allez courir, faire du vélo ou randonner, et le dessin de votre parcours s’affiche sur le cadran de votre montre, avec sa distance, son allure et son temps. Il vient de Strava, tout seul.',
    also: 'Il existe deux versions, une gratuite et Premium. Elles se configurent de la même façon : cette réponse vaut donc pour les deux.',
    race: {
      label: 'Exemple : de votre activité au cadran de votre montre',
      alt: 'Une montre avec Route Silhouette : le dessin d’un parcours en rouge, 8.20 km, allure 5:30 et temps 45.06.',
      slider: 'Exemple',
      says: [
        'Sortez comme d’habitude et enregistrez votre activité.',
        'Sauvegardez-la, et elle part vers Strava.',
        'Votre montre la cherche toute seule. Il faut en général quelques minutes, et une heure au plus.',
        'Et voilà : votre parcours, avec sa distance, son allure et son temps.'
      ]
    },
    versions: {
      title: 'Gratuit ou Premium ?',
      free: ['La version gratuite', [
        'Votre parcours, avec sa distance, son allure ou sa vitesse, et son temps.',
        'Une seule disposition, et vous choisissez les couleurs.'
      ]],
      premium: ['Premium', [
        'Trois dispositions, avec ou sans image en arrière-plan.',
        'Plus de données : fréquence cardiaque, batterie, pas, prochaine marée haute ou basse et d’autres chiffres de votre journée.',
        'Vous choisissez quelle activité reste à l’écran, et ce que vous en voyez.'
      ]],
      note: 'Ce sont deux applications distinctes. Si vous passez de l’une à l’autre, demandez un code et connectez de nouveau Strava dans la nouvelle.'
    },
    steps: {
      title: 'Configurez-le en 4 étapes',
      install: {
        title: 'Installez-le',
        text: 'Le premier bouton, c’est la version gratuite. Les deux autres donnent la même version Premium. Si votre montre n’est pas sur celui de l’essai gratuit, prenez le dernier. Laissez ensuite votre montre se synchroniser.',
        then: 'S’il n’est pas encore à l’écran de votre montre, choisissez-le :',
        free: 'La version gratuite.',
        trial: 'Premium. {h} heures gratuites. Ensuite, c’est vous qui décidez.',
        buy: 'Premium. Avec le paiement officiel de Garmin.',
        alt: 'Sur le téléphone, le cadran s’installe. Ensuite, la montre se synchronise et le reçoit.'
      },
      code: {
        title: 'Obtenez votre code',
        text: 'La première fois, votre montre demande un code et l’affiche en 5 minutes au plus. Il a 4 caractères. Gardez le téléphone à proximité, avec Internet.',
        note: 'Un code est valable une heure. Ensuite, votre montre en affiche un nouveau : utilisez toujours celui qui est à l’écran.',
        alt: 'La montre attend son code, puis l’affiche : K7P2.'
      },
      strava: {
        title: 'Connectez Strava',
        text: 'Sur votre téléphone ou votre ordinateur, ouvrez {page}, saisissez le code et touchez <b>Next</b>. Connectez-vous à Strava, laissez les cases cochées et autorisez l’accès. C’est fait quand vous voyez <b>Paired Successfully</b>.',
        note: 'Vos activités doivent arriver toutes seules sur Strava. Si ce n’est pas encore le cas, connectez d’abord Strava dans l’application Garmin Connect.',
        alt: 'Sur la page, le code est saisi. Ensuite, Strava demande l’autorisation, et la montre est associée.'
      },
      go: {
        title: 'Attendez votre parcours',
        text: 'Votre dernière activité avec GPS s’affiche en 10 minutes environ. Ensuite, chaque nouvelle activité arrive toute seule, en général en quelques minutes, et toujours en une heure environ.',
        alt: 'Le cadran encore sans données, puis avec le parcours, 8.20 km, allure 5:30 et temps 45.06.'
      }
    },
    parts: {
      title: 'Ce qu’il y a à l’écran',
      alt: 'Une montre avec la version gratuite de Route Silhouette, avec tout ce qu’elle affiche.',
      route: ['Votre parcours', 'Le dessin de votre dernière activité avec une carte.'],
      dist: ['Distance', 'En kilomètres ou en miles.'],
      pace: ['Allure', 'Votre moyenne. Vous pouvez afficher la vitesse à la place.'],
      time: ['Temps', 'Votre temps en mouvement, en minutes et secondes. Avec des heures, cela donne 1:00.40.'],
      clock: ['L’heure et la date', 'Les secondes apparaissent quand vous levez le poignet.'],
      note: 'C’est la version gratuite. Premium affiche la même chose et davantage, dans la disposition de votre choix.'
    },
    trouble: {
      title: 'Si le parcours n’apparaît pas, ou met trop longtemps',
      intro: 'Suivez les points un par un, en commençant par le plus simple.',
      list: {
        map: ['L’activité est-elle sur Strava, avec une carte ?', 'C’est là que votre montre la prend. Une activité sans carte, comme sur un tapis de course, n’a pas de parcours : la montre garde donc la dernière qui en avait un.'],
        phone: ['Votre téléphone est-il à proximité ?', 'Votre montre cherche le parcours en passant par le téléphone, et seulement quand Route Silhouette est le cadran affiché. Vérifiez que la montre est connectée et que le téléphone a accès à Internet.'],
        hour: ['Cela fait-il déjà une heure ?', 'Il faut en général quelques minutes, mais cela peut aller jusque-là.'],
        activity: ['Avec Premium, est-il réglé pour suivre vos activités ?', 'Dans les paramètres, <b>{activity}</b> doit être sur <b>{latest}</b>. Sinon, il reste sur l’activité que vous avez choisie.'],
        code: ['La montre affiche-t-elle un code à 4 caractères ?', 'Alors Strava n’est pas connecté. Ouvrez {page}, saisissez le code qui est à l’écran en ce moment, et laissez les cases cochées dans Strava.'],
        stopped: ['Cela marchait avant, mais plus maintenant ?', 'Ouvrez {page} et touchez <b>Reconnect with Strava</b>. Il ne faut pas de code pour cela. Si votre montre en affiche un nouveau, saisissez-le là.'],
        kzl: ['Demande-t-il un code de kzl.io ?', 'C’est un autre code : votre essai gratuit de Premium est terminé. Voyez [comment résoudre un problème d’achat ou d’essai gratuit](#purchase-and-trial).'],
        help: ['Toujours rien ?', 'Écrivez-moi. Sur la page de l’application dans la boutique Connect IQ, signalez un problème et indiquez quelle montre vous avez.']
      }
    }
  },
  'which-data-field': {
    title: 'Quel champ de données choisir ?',
    has: 'À quoi sert chacun, côte à côte',
    intro: 'Partez de ce que vous voulez savoir pendant votre activité. Tous fonctionnent pour tout ce qui mesure la distance, pas seulement la course à pied.',
    free: 'Gratuit',
    when: 'À utiliser quand',
    how: 'Comment l’utiliser',
    groups: {
      finish: 'Quand vais-je arriver ?',
      pace: 'À quelle allure dois-je aller ?',
      fans: 'Peut-on me suivre à distance ?'
    },
    apps: {
      'live-time-predictor': ['Votre temps final sur 5 distances au plus, toutes en même temps, si vous gardez votre allure moyenne.', 'vous n’avez pas de temps visé et voulez juste voir où vous mène l’allure du jour.'],
      'live-predictor-premium': ['La même chose, et aussi jusqu’où vous irez dans un temps donné. Il peut afficher la vitesse et votre allure du moment.', 'votre cible est un temps, comme un test de 12 minutes ou une heure de vélo, ou ces options en plus vous intéressent.'],
      pacer: ['Une distance et un temps visé. Il affiche l’allure à tenir à partir de là, et votre avance ou votre retard.', 'vous avez un seul objectif : finir dans un temps précis.'],
      'split-pacer-pro': ['Un objectif pour l’arrivée et jusqu’à 4 points de passage en route, chacun avec son temps ou son allure.', 'votre allure change en route, comme sur un parcours vallonné, ou vous avez un plan pour chaque partie.'],
      'live-pace-speed-calculator': ['Jusqu’à 5 objectifs côte à côte, avec l’allure que demande chacun. Vous voyez d’un coup d’œil pour lesquels vous allez assez vite.', 'vous avez plusieurs objectifs en tête, comme un temps sûr et un temps de rêve.'],
      tracker: ['Une page où toute personne qui a votre code voit votre distance, votre temps et votre allure, mis à jour toutes les 5 minutes.', 'votre famille et vos amis veulent suivre votre activité à distance.']
    },
    notes: { finish: 'Live Predictor Premium fait tout ce que fait Live Time Predictor : un seul des deux suffit.' }
  },
  settings: {
    title: 'À quoi sert chaque réglage',
    intro: 'Sur votre téléphone, ouvrez {name} dans l’application Connect IQ et touchez <b>Paramètres</b>. Ils sont ici dans le même ordre, avec leur valeur d’origine. Un changement compte à partir de la prochaine ouverture de l’activité sur votre montre.',
    faceIntro: 'Sur votre téléphone, ouvrez {name} dans l’application Connect IQ et touchez <b>Paramètres</b>. Sur la plupart des montres, vous pouvez aussi les changer sur place : maintenez MENU enfoncé, choisissez <b>{face}</b>, appuyez sur START, puis choisissez <b>{customize}</b>. Ils sont ici dans le même ordre, avec leur valeur d’origine.',
    on: 'Activé',
    off: 'Désactivé',
    upTo: { 3: 'Pareil pour 2 et 3.', 4: 'Pareil pour 2, 3 et 4.', 5: 'Pareil pour 2, 3, 4 et 5.' },
    drink: 'Boire',
    same: {
      unit: 'La façon dont votre montre indique à quelle vitesse vous avancez.',
      invert: 'Noir sur blanc, au lieu de blanc sur noir.',
      heart: 'Un arc coloré autour de l’écran, avec votre fréquence cardiaque et sa zone. Seuls les écrans ronds en couleur l’ont.',
      window: 'Votre allure du moment est la moyenne des dernières secondes, et c’est ici que vous choisissez combien. Avec plus de secondes, elle est plus stable ; avec moins, elle réagit plus vite.',
      rotate: 'Utile quand vous avez plus de cibles que l’écran ne peut en montrer. Une fois toutes les cibles visibles atteintes, la première laisse sa place à la suivante de votre liste.',
      count: 'Combien vous en voyez en même temps. Avec moins, les chiffres sont plus grands.',
      alert: 'Votre montre vibre et affiche un message à intervalles réguliers, par exemple pour vous rappeler de boire. Vous pouvez en avoir jusqu’à 3.',
      message: 'Ce que dit l’alerte. Elle s’affiche à côté du mot {time} : faites court.',
      each: 'Si le nombre suivant compte des minutes ou des mètres.',
      every: 'À quelle fréquence l’alerte revient. En minutes, 15 veut dire toutes les 15 minutes. En mètres, 5000 veut dire tous les 5 km.',
      lasts: 'Combien de secondes le message reste à l’écran.'
    },
    pacer: {
      distance: 'La distance à parcourir, en mètres. 10 km, c’est 10000.',
      time: 'Votre temps visé. Pour 50 minutes, c’est 0, 50 et 0.',
      swap: 'Votre allure moyenne et celle du moment s’affichent en alternance. Voici combien de secondes chacune reste.',
      summary: 'Quand vous enregistrez l’activité, Garmin Connect garde avec elle votre objectif, votre temps final et votre allure moyenne.',
      laps: 'Utile quand votre montre et les panneaux du parcours ne sont pas d’accord. Appuyez sur le bouton Lap en passant devant un panneau, et votre distance avance jusqu’au prochain tour complet. Désactivez les tours automatiques dans l’activité, sinon ils font la même chose.',
      near: 'Avec cette option aussi, le bouton Lap vous amène au tour complet le plus proche, en avant ou en arrière. Utile quand votre montre a un peu d’avance sur les panneaux.',
      lap: 'La distance entre les panneaux. 1000, c’est un par kilomètre.',
      countdown: 'Affiche le temps qui reste jusqu’à votre temps visé, au lieu de la distance restante.',
      note: 'Certaines montres ont moins de réglages. Les plus anciennes n’ont que la distance et le temps.'
    },
    'split-pacer-pro': {
      distance: 'La distance à parcourir, en mètres. 10 km, c’est 10000.',
      usePace: 'La façon de fixer votre objectif pour l’arrivée. Désactivé, c’est le temps ci-dessous. Activé, c’est l’allure.',
      time: 'Votre temps visé, si votre objectif est un temps. Pour 50 minutes, c’est 0, 50 et 0.',
      pace: 'Votre allure moyenne au kilomètre, du départ à l’arrivée, si votre objectif est une allure.',
      count: 'Combien de points de passage vous voulez avant l’arrivée. Avec 0, il n’y a que l’arrivée. Sur certaines montres, c’est 2 au plus.',
      split: 'À quelle distance du départ se trouve le point de passage, en mètres. Commencez par le plus proche.',
      splitUsePace: 'La façon de fixer l’objectif de ce point de passage. Désactivé, c’est un temps. Activé, c’est une allure.',
      splitGoal: 'Quand vous voulez y être, toujours compté depuis le départ : un temps ou une allure moyenne. Seul compte celui que vous avez choisi au-dessus.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect enregistre un graphique de chaque prévision, du début à la fin. Activez cette option pour ne garder que vos temps finaux.',
      distance: 'La distance dont vous voulez connaître le temps final, en mètres. 10 km, c’est 10000. Vous n’utilisez pas les 5 ? Laissez les autres telles quelles.',
      rotate: 'Utile quand vous avez plus de distances que l’écran ne peut en montrer. Une fois toutes les distances visibles parcourues, la première laisse sa place à la suivante de votre liste.'
    },
    tracker: {
      id: 'Le code que vous partagez, le même que sur votre montre. S’il est écrit <b>undefined</b>, ouvrez une fois une activité avec Tracker, puis revenez ici.',
      newId: 'Votre prochaine activité reçoit un nouveau Track ID. Ensuite, l’option se désactive toute seule, pour que le nouveau reste.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect enregistre un graphique de chaque prévision, du début à la fin. Activez cette option pour ne garder que vos résultats finaux.',
      useTime: 'Ce qu’est cette cible. Désactivé, c’est une distance, et vous voyez quand vous y serez. Activé, c’est un temps, et vous voyez jusqu’où vous irez.',
      distance: 'La cible, quand c’est une distance. Elle se saisit en mètres : 10 km, c’est donc 10000.',
      time: 'La cible, quand c’est un temps. Pour une demi-heure, c’est 0, 30 et 0.',
      window: 'Votre allure du moment est la moyenne des dernières secondes, et c’est ici que vous choisissez combien. C’est elle qui fait passer votre allure au vert ou au rouge. Avec plus de secondes, elle est plus stable ; avec moins, elle réagit plus vite.',
      after: 'Combien de secondes passent avant que les graphiques de Garmin Connect ne commencent. Au départ, c’est 10 ou 60, selon le bouton que vous avez utilisé dans la boutique.',
      mode: 'Ce qui s’affiche comme votre allure : votre moyenne ({avg}), votre allure du moment ({now}), ou les deux en alternance.',
      swap: 'Quand les deux alternent, combien de secondes chacune reste.',
      noTotal: 'Garmin Connect enregistre aussi un graphique avec votre temps et votre distance ensemble. Activez cette option pour ne pas l’avoir.',
      nothing: 'Rien ne part vers Garmin Connect. Sur votre montre, tout fonctionne pareil.',
      note: 'Certaines montres ont moins de réglages : jusqu’à 3 cibles, et pas d’alertes.'
    },
    'football-matches': {
      code: 'Le code que votre montre a affiché la première fois. Il vous permet de changer d’équipes quand vous voulez, sur {page}. Le code lui-même ne peut pas être changé.',
      competition: 'Le championnat ou la coupe, pour le prochain match et pour celui en cours.',
      venue: 'Le stade du prochain match, quand il est connu.',
      kickoff: 'L’heure de votre prochain match.',
      teams: 'Les noms complets des équipes. Désactivez l’option pour voir leurs trois lettres.',
      seconds: 'Affiche les secondes à côté de l’heure, tant que vous la regardez.',
      format: 'Suivre ce qu’utilise votre montre, ou toujours afficher 24 heures ou AM et PM.',
      previous: 'Le dernier résultat reste à l’écran, au-dessus du prochain match.',
      sides: 'Les deux chiffres sous la date. Choisissez les pas, les calories, la météo, la prochaine marée haute ou basse et d’autres. La liste dépend de ce que mesure votre montre.',
      note: 'Les petits écrans ont moins de place : certaines montres n’ont donc pas les noms complets ou le match précédent.'
    },
    'route-silhouette': {
      title: 'À quoi sert chaque réglage de la version gratuite',
      premium: 'Rien à régler ici. C’est l’adresse de la version Premium dans la boutique.',
      seconds: 'Affiche les secondes à côté de l’heure, tant que vous la regardez.',
      background: 'La couleur derrière tout le reste.',
      numbers: 'La couleur de l’heure, de la date et des chiffres.',
      route: 'La couleur du dessin.',
      units: 'Si la distance, l’allure et la vitesse sont en kilomètres ou en miles.',
      show: 'Laquelle s’affiche à côté du temps de votre activité.'
    },
    'premium-route-silhouette': {
      title: 'À quoi sert chaque réglage de Premium',
      layout: 'La façon dont l’écran est organisé.',
      activity: 'L’activité affichée. Suivez toujours la dernière, gardez celle qui est là en ce moment, ou affichez celle de votre choix grâce à un lien.',
      link: 'L’adresse de l’activité choisie, pour l’option ci-dessus. Collez le lien d’une de vos propres activités Strava. Cela ne se fait que depuis le téléphone.',
      fields: 'Ce que montre chaque chiffre à côté du parcours. Il peut porter sur l’activité, comme la distance, l’allure et le temps, ou sur votre journée, comme les pas, la fréquence cardiaque et la prochaine marée haute ou basse.',
      bottom: 'Les trois chiffres du bas, dans la même liste. Choisissez <b>{none}</b> pour en retirer un.',
      separators: 'Les fines lignes entre les parties de l’écran.',
      show: 'Laquelle s’affiche partout où il est écrit <b>{paceSpeed}</b>.',
      seconds: 'Affiche les secondes à côté de l’heure, tant que vous la regardez.',
      always: 'Ce qui reste quand l’écran s’assombrit, sur les montres avec écran toujours actif. L’heure est toujours là.',
      route: 'La couleur du dessin.',
      numbers: 'La couleur de l’heure et des chiffres.',
      labels: 'La couleur des petits mots, comme {body}, et des unités.',
      accent: 'La couleur des détails, comme la date.',
      low: 'Pour les montres sans écran AMOLED. Quand vous ne la regardez pas, gardez le cadran entier, ou seulement le parcours et l’heure.',
      background: 'L’image derrière tout le reste. Celles qui commencent par Auto changent entre le jour et la nuit, avec le soleil.',
      note: 'Certaines montres ont moins de réglages. Les images, par exemple, demandent une montre avec plus de mémoire.'
    },
    'live-pace-speed-calculator': {
      count: 'Combien d’objectifs vous voyez en même temps. Avec moins, les chiffres sont plus grands. Au départ, c’est 3 ou 5, selon le bouton que vous avez utilisé dans la boutique.',
      goal: 'Un objectif, c’est une distance, en mètres, et le temps dans lequel vous voulez la faire.',
      rotate: 'Utile quand vous avez plus d’objectifs que l’écran ne peut en montrer. Une fois tous les objectifs visibles terminés, le premier laisse sa place au suivant de votre liste.',
      window: 'Votre allure du moment est la moyenne des dernières secondes, et c’est ici que vous choisissez combien. C’est elle qui fait passer un objectif au blanc ou au rouge. Avec plus de secondes, elle est plus stable ; avec moins, elle réagit plus vite.',
      swap: 'Combien de secondes chacun reste quand deux s’affichent en alternance : votre allure moyenne et celle du moment, ou la distance et le temps d’un objectif.'
    }
  }
};
