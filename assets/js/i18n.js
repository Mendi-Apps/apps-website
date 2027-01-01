(function () {
  'use strict';

  /* ── Translations ─────────────────────────────────────────────────────────── */
  var T = {
    de: {
      headerSubtitle: 'Entwickelt von M. Mendelson',
      navFeatured: 'Empfohlen',
      navDataFields: 'Datenfelder',
      navWatchFaces: 'Zifferblätter',
      navContact: 'Kontakt',
      navTracker: 'Live-Tracker',
      navRun: 'Lauf-Aggregator',
      searchPlaceholder: 'Apps suchen…',
      featuredDesc: 'Frische Auswahl und Publikumslieblinge — aktuell aus Live-Statistiken.',
      dataFieldsDesc: 'Leistungstools für Tempo, Vorhersage und Live-Tracking.',
      watchFacesDesc: 'Kreative Zifferblätter mit markanten visuellen Konzepten.',
      trackerWebDesc: 'Verfolge Athleten mit Garmin LiveTrack in Echtzeit: Live-Route, Metriken und dein Standort auf der Karte. Ein Klick, und Google Maps führt dich zum Athleten.',
      trackerWebBtn: 'Tracker öffnen →',
      runWebDesc: 'Finde deine nächsten Läufe an einem Ort.',
      runWebBtn: 'Aggregator öffnen →',
      contactTitle: 'Kontakt',
      contactText: 'Fragen, Feedback oder Funktionsideen? Ich freue mich, von Ihnen zu hören.',
      contactBtn: 'E-Mail senden',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'KOSTENLOS TESTEN',
      freeBadge: 'KOSTENLOS',
      moreVersions: 'Weitere Versionen ▾',
      liteVersion: 'Lite-Version',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Meilen-Version',
      pairLink: 'Uhr mit Strava verbinden',
      pairTeams: 'Teams auswählen',
      howTo: 'So funktioniert’s',
      faq: 'Häufige Fragen',
      searchNone: 'Keine App mit diesem Namen.',
      pairHint: 'Code auf der Uhr? Hier eingeben:',
      payAlt: 'Kostenlos testen & alternative Zahlungsmethoden unten',
      carouselPrev: 'Vorherige empfohlene App',
      carouselNext: 'Nächste empfohlene App',
      seeDetails: 'Details ansehen',
      slideOf: 'Folie {n} von {total} anzeigen',
      viewApp: '{title} anzeigen',
      langLabel: 'Sprache',
      appDesc: {
        'Route Silhouette': 'Für diese Strecke hast du geschwitzt. Jetzt trag sie am Handgelenk.',
        'Premium Route Silhouette': 'Deine Strecke verdient den großen Auftritt. Den Stil bestimmst du.',
        'Time Across The Galaxy': 'Die Uhrzeit aus einer weit, weit entfernten Galaxis, in der Landessprache.',
        'Solve for X': 'Die Uhrzeit ablesen war zu einfach. Lös erst die Gleichung.',
        'Dynamic Hours': 'Dein ganzer Tag zieht über dein Handgelenk, Stunde für Stunde.',
        'Football Matches': 'Im Meeting gefangen? Der Spielstand deines Teams ist am Handgelenk.',
        'Volty': 'Wenn der Akku schwächelt, leidet Volty mit. Pass gut auf ihn auf.',
        'Discomfort': 'Mit dieser Uhr stimmt etwas nicht. Viel Glück beim Ignorieren.',
        'Demotivation': 'Eine toxische Beziehung am Handgelenk. Und morgen kommst du wieder.',
        'Cutout': 'Eine Uhr wie eine Maschine, und dein ganzer Tag auf einen Blick.',
        'Meridian': 'Für alle, die hier leben, mit dem Herzen in einer anderen Zeitzone.',
        'Nightfield': 'Schon dunkel? Zeit für Nightfield, zu glänzen.',
        'Backsweep': 'Die Zeiger ziehen los, springen zurück und stehlen allen die Show.',
        'Sunwell': 'Nimm den Sonnenaufgang mit, zu jeder Stunde des Tages.',
        'Live Predictor Premium': 'Wisse, wie dein Rennen ausgeht, solange du das Ende noch ändern kannst.',
        'Live Time Predictor': 'Fällt heute dein Rekord? Finde es vor dem Ziel heraus.',
        'Pacer Data Field': 'Zu langsam gestartet? Pace und Tempo passen sich live an dein Ziel an.',
        'Split Pacer Pro': 'Zeit am Berg verloren? Die Split-Pace passt sich live an und du holst auf.',
        'Live Pace Speed Calculator': 'Bis zu fünf Ziele. Jede Pace passt sich live an deinen bisherigen Lauf an.',
        'Tracker Data Field': 'Deine Fans sind dabei, auch wenn sie zu Hause bleiben.'
      },
      momentumTags: {
        trending: '🔥 Trend Diese Woche',
        popular: '🏆 Beliebt und Weit Verbreitet',
        consistent: '💪 Aktiv Genutzt',
        discovered: '📈 Neu Entdeckt'
      },
      tooltips: {
        trending: {
          title: '🔥 Trend Diese Woche',
          message: 'Viele Athleten haben diese App zuletzt gewählt und sie zu einer der aktivsten Auswahlen dieser Woche gemacht.',
          note: 'Basierend auf aktuellen wöchentlichen Installationen.'
        },
        popular: {
          title: '🏆 Beliebt und Weit Verbreitet',
          message: 'Diese App hat ein großes langfristiges Publikum und starke wöchentliche Nutzung unter Athleten.',
          note: 'Spiegelt sowohl Gesamtinstallationen als auch aktive Athleten wider.'
        },
        consistent: {
          title: '💪 Aktiv Genutzt',
          message: 'Eine solide Gruppe von Athleten nutzt diese App diese Woche.',
          note: 'Basierend auf aktiven Nutzern der letzten 7 Tage.'
        },
        discovered: {
          title: '📈 Neu Entdeckt',
          message: 'Gewinnt in den letzten 7 Tagen neue Installationen.',
          note: 'Basierend auf aktuellen Installationen.'
        }
      },
      metrics: {
        totalDownloads: 'Gesamte Downloads:',
        installs7d: 'Installationen (7 Tage):',
        activeUsers: 'Aktive Nutzer (7 Tage):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — kostenlos testen' },
        new:      { badge: { emoji: '✨', word: 'Neu',    class: 'fresh'     }, headline: '✨ Neu gestartet' },
        installs: { badge: { emoji: '🔥', word: 'Im Trend',         class: 'trending'  }, headline: '🔥 Beliebt Diese Woche' },
        total:    { badge: { emoji: '🏆', word: 'Beliebt',          class: 'popular'   }, headline: '🏆 Aller-Zeiten-Favorit' },
        users:    { badge: { emoji: '💪', word: 'Regelmäßig',       class: 'consistent'}, headline: '💪 Athleten nutzen es weiterhin' },
        spotlight:{ badge: { emoji: '⭐', word: 'Im Rampenlicht',   class: 'trending'  }, headline: '⭐ Starke wöchentliche Installationen' },
        topDataField: { badge: { emoji: '📊', word: 'Favorit', class: 'popular' }, headline: '📊 Lieblings-Datenfeld' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favorit', class: 'popular' }, headline: '⌚ Lieblings-Watchface' }
      }
    },

    en: {
      headerSubtitle: 'Developed by M. Mendelson',
      navFeatured: 'Featured',
      navDataFields: 'Data Fields',
      navWatchFaces: 'Watch Faces',
      navContact: 'Contact',
      navTracker: 'Live Tracker',
      navRun: 'Run Aggregator',
      searchPlaceholder: 'Search apps…',
      featuredDesc: 'Fresh picks and crowd favorites — updated from live stats.',
      dataFieldsDesc: 'Performance tools for pacing, prediction and live tracking.',
      watchFacesDesc: 'Creative watch faces with distinctive visual concepts.',
      trackerWebDesc: 'Follow athletes with Garmin LiveTrack in real time: live route, metrics, and your location on the map. One tap, and Google Maps guides you to where the athlete is.',
      trackerWebBtn: 'Open Tracker →',
      runWebDesc: 'Find your next races in one place.',
      runWebBtn: 'Open Aggregator →',
      contactTitle: 'Contact',
      contactText: "Questions, feedback or feature ideas? I'd be glad to hear from you.",
      contactBtn: 'Send email',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'FREE TRIAL',
      freeBadge: 'FREE',
      moreVersions: 'More versions ▾',
      liteVersion: 'Lite version',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Miles version',
      pairLink: 'Connect your watch to Strava',
      pairTeams: 'Pick your teams',
      howTo: 'How to use it',
      faq: 'FAQ',
      searchNone: 'No app with that name.',
      pairHint: 'Code on your watch? Enter it here:',
      payAlt: 'Free trial & alternative payment methods below',
      carouselPrev: 'Previous featured app',
      carouselNext: 'Next featured app',
      seeDetails: 'See details',
      slideOf: 'Show slide {n} of {total}',
      viewApp: 'View {title}',
      langLabel: 'Language',
      appDesc: {
        'Route Silhouette': 'You sweated for this route. Now wear it on your wrist.',
        'Premium Route Silhouette': 'Your route deserves the spotlight. You choose the style.',
        'Time Across The Galaxy': 'What time is it in a galaxy far, far away? Read it in the local language.',
        'Solve for X': 'Telling the time got too easy. Solve the equation first.',
        'Dynamic Hours': 'Your whole day crosses your wrist, one hour at a time.',
        'Football Matches': 'Stuck in a meeting? Your team’s score is on your wrist.',
        'Volty': 'When the battery drops, Volty suffers too. Take good care of him.',
        'Discomfort': 'Something is wrong with this watch. Good luck ignoring it.',
        'Demotivation': 'A toxic relationship, right on your wrist. And you’ll be back tomorrow.',
        'Cutout': 'A watch that looks like a machine, with your whole day in view.',
        'Meridian': 'For those who live here with their heart in another time zone.',
        'Nightfield': 'Dark outside? This is its time to shine.',
        'Backsweep': 'The hands sweep out, swing back and steal the show.',
        'Sunwell': 'Take the sunrise with you, any time of day.',
        'Live Predictor Premium': 'See how your race will end while you can still change the ending.',
        'Live Time Predictor': 'Could today be a record? Find out before the finish line.',
        'Pacer Data Field': 'Started slow? Pace and speed adjust live so you still hit your goal.',
        'Split Pacer Pro': 'Lost time on the climb? The split’s pace adjusts live to win it back.',
        'Live Pace Speed Calculator': 'Up to five goals. The pace for each changes live with your run so far.',
        'Tracker Data Field': 'Your fans come along, even when they stay home.'
      },
      momentumTags: {
        trending: '🔥 Trending This Week',
        popular: '🏆 Popular and Widely Used',
        consistent: '💪 Actively Used',
        discovered: '📈 Newly Discovered'
      },
      tooltips: {
        trending: {
          title: '🔥 Trending This Week',
          message: 'Many athletes have chosen this app recently, making it one of the most active picks this week.',
          note: 'Based on fresh weekly installs.'
        },
        popular: {
          title: '🏆 Popular and Widely Used',
          message: 'This app has a large long-term audience and strong weekly usage among athletes.',
          note: 'Reflects both total installs and active athletes.'
        },
        consistent: {
          title: '💪 Actively Used',
          message: 'A solid group of athletes is using this app this week.',
          note: 'Based on active users over the last 7 days.'
        },
        discovered: {
          title: '📈 Newly Discovered',
          message: 'Picking up new installs over the last 7 days.',
          note: 'Based on recent installs.'
        }
      },
      metrics: {
        totalDownloads: 'Total Downloads:',
        installs7d: 'Installs (7 days):',
        activeUsers: 'Active Users (7 days):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — free trial' },
        new:      { badge: { emoji: '✨', word: 'New', class: 'fresh'     }, headline: '✨ Newly launched' },
        installs: { badge: { emoji: '🔥', word: 'Trending',       class: 'trending'  }, headline: '🔥 Popular This Week' },
        total:    { badge: { emoji: '🏆', word: 'Popular',        class: 'popular'   }, headline: '🏆 All-Time Favorite' },
        users:    { badge: { emoji: '💪', word: 'Consistent',     class: 'consistent'}, headline: '💪 Athletes keep using it' },
        spotlight:{ badge: { emoji: '⭐', word: 'Featured',       class: 'trending'  }, headline: '⭐ Strong weekly installs' },
        topDataField: { badge: { emoji: '📊', word: 'Favorite', class: 'popular' }, headline: '📊 Favorite Data Field' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favorite', class: 'popular' }, headline: '⌚ Favorite Watch Face' }
      }
    },

    es: {
      headerSubtitle: 'Desarrollado por M. Mendelson',
      navFeatured: 'Destacados',
      navDataFields: 'Campos de datos',
      navWatchFaces: 'Esferas',
      navContact: 'Contacto',
      navTracker: 'Rastreador en Vivo',
      navRun: 'Agregador de Carreras',
      searchPlaceholder: 'Buscar apps…',
      featuredDesc: 'Selecciones frescas y favoritos de la comunidad — actualizados con estadísticas en vivo.',
      dataFieldsDesc: 'Herramientas de rendimiento para ritmo, predicción y seguimiento en vivo.',
      watchFacesDesc: 'Esferas creativas con conceptos visuales distintivos.',
      trackerWebDesc: 'Sigue atletas con Garmin LiveTrack en tiempo real: ruta en vivo, métricas y tu ubicación en el mapa. Con un clic, Google Maps te guía hasta donde está el atleta.',
      trackerWebBtn: 'Abrir Rastreador →',
      runWebDesc: 'Encuentra tus próximas carreras en un solo lugar.',
      runWebBtn: 'Abrir Agregador →',
      contactTitle: 'Contacto',
      contactText: '¿Preguntas, comentarios o ideas de funciones? Me encantaría escucharte.',
      contactBtn: 'Enviar correo',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'PRUEBA GRATIS',
      freeBadge: 'GRATIS',
      moreVersions: 'Más versiones ▾',
      liteVersion: 'Versión Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Versión millas',
      pairLink: 'Conectar el reloj con Strava',
      pairTeams: 'Elegir tus equipos',
      howTo: 'Cómo se usa',
      faq: 'Preguntas frecuentes',
      searchNone: 'Ninguna app con ese nombre.',
      pairHint: '¿Un código en el reloj? Introdúcelo aquí:',
      payAlt: 'Prueba gratis y métodos de pago alternativos abajo',
      carouselPrev: 'App destacada anterior',
      carouselNext: 'Siguiente app destacada',
      seeDetails: 'Ver detalles',
      slideOf: 'Mostrar diapositiva {n} de {total}',
      viewApp: 'Ver {title}',
      langLabel: 'Idioma',
      appDesc: {
        'Route Silhouette': 'Esta ruta te costó sudor. Ahora, lúcela en la muñeca.',
        'Premium Route Silhouette': 'Tu ruta merece protagonismo. El estilo lo eliges tú.',
        'Time Across The Galaxy': '¿Qué hora es en una galaxia muy, muy lejana? Léela en el idioma local.',
        'Solve for X': 'Ver la hora era demasiado fácil. Primero, resuelve la ecuación.',
        'Dynamic Hours': 'El día entero pasa por tu muñeca, hora a hora.',
        'Football Matches': '¿Reunión interminable? El marcador de tu equipo está en tu muñeca.',
        'Volty': 'Cuando baja la batería, Volty sufre con ella. Cuídalo bien.',
        'Discomfort': 'Algo no encaja en este reloj. Suerte intentando ignorarlo.',
        'Demotivation': 'Una relación tóxica en tu propia muñeca. Y mañana volverás.',
        'Cutout': 'Un reloj con aire de máquina y todo tu día a la vista.',
        'Meridian': 'Para quien vive aquí con el corazón en otro huso horario.',
        'Nightfield': '¿Ya oscureció? Es su momento de brillar.',
        'Backsweep': 'Las agujas van, vuelven y se llevan todas las miradas.',
        'Sunwell': 'Llévate el amanecer a cualquier hora del día.',
        'Live Predictor Premium': 'Descubre cómo acabará la carrera cuando aún puedes cambiar el final.',
        'Live Time Predictor': '¿Hoy cae el récord? Descúbrelo antes de la meta.',
        'Pacer Data Field': '¿Saliste lento? Ritmo y velocidad se ajustan en vivo para lograr tu meta.',
        'Split Pacer Pro': '¿La subida te frenó? El ritmo del tramo cambia en vivo para recuperar.',
        'Live Pace Speed Calculator': 'Hasta cinco metas. Cada ritmo cambia en vivo con lo que llevas corrido.',
        'Tracker Data Field': 'Tu afición va contigo, aunque se quede en casa.'
      },
      momentumTags: {
        trending: '🔥 Tendencia Esta Semana',
        popular: '🏆 Popular y Ampliamente Usada',
        consistent: '💪 Usada Activamente',
        discovered: '📈 Recién Descubierta'
      },
      tooltips: {
        trending: {
          title: '🔥 Tendencia Esta Semana',
          message: 'Muchos atletas han elegido esta app recientemente, convirtiéndola en una de las más activas esta semana.',
          note: 'Basado en instalaciones semanales recientes.'
        },
        popular: {
          title: '🏆 Popular y Ampliamente Usada',
          message: 'Esta app tiene una gran audiencia a largo plazo y un fuerte uso semanal entre atletas.',
          note: 'Refleja tanto las instalaciones totales como los atletas activos.'
        },
        consistent: {
          title: '💪 Usada Activamente',
          message: 'Un grupo sólido de atletas está usando esta app esta semana.',
          note: 'Basado en usuarios activos de los últimos 7 días.'
        },
        discovered: {
          title: '📈 Recién Descubierta',
          message: 'Ganando nuevas instalaciones en los últimos 7 días.',
          note: 'Basado en instalaciones recientes.'
        }
      },
      metrics: {
        totalDownloads: 'Descargas totales:',
        installs7d: 'Instalaciones (7 días):',
        activeUsers: 'Usuarios activos (7 días):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — prueba gratis' },
        new:      { badge: { emoji: '✨', word: 'Lanzamiento', class: 'fresh'     }, headline: '✨ Nuevo lanzamiento' },
        installs: { badge: { emoji: '🔥', word: 'Tendencia',         class: 'trending'  }, headline: '🔥 Popular Esta Semana' },
        total:    { badge: { emoji: '🏆', word: 'Popular',           class: 'popular'   }, headline: '🏆 Favorito de Todos los Tiempos' },
        users:    { badge: { emoji: '💪', word: 'Constante',         class: 'consistent'}, headline: '💪 Los atletas siguen usándola' },
        spotlight:{ badge: { emoji: '⭐', word: 'Destacado',         class: 'trending'  }, headline: '⭐ Muchas instalaciones semanales' },
        topDataField: { badge: { emoji: '📊', word: 'Favorito', class: 'popular' }, headline: '📊 Campo de Datos Favorito' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favorita', class: 'popular' }, headline: '⌚ Esfera Favorita' }
      }
    },

    fr: {
      headerSubtitle: 'Développé par M. Mendelson',
      navFeatured: 'À la une',
      navDataFields: 'Champs de données',
      navWatchFaces: 'Cadrans',
      navContact: 'Contact',
      navTracker: 'Suivi en Direct',
      navRun: 'Agrégateur de Course',
      searchPlaceholder: 'Rechercher des apps…',
      featuredDesc: 'Sélections fraîches et favoris — mis à jour avec des statistiques en direct.',
      dataFieldsDesc: 'Outils de performance pour le rythme, la prédiction et le suivi en direct.',
      watchFacesDesc: 'Cadrans créatifs aux concepts visuels distinctifs.',
      trackerWebDesc: 'Suivez des athlètes avec Garmin LiveTrack en temps réel : parcours en direct, métriques et votre position sur la carte. En un clic, Google Maps vous guide jusqu\'à l\'athlète.',
      trackerWebBtn: 'Ouvrir le Traceur →',
      runWebDesc: 'Trouvez vos prochaines courses en un seul endroit.',
      runWebBtn: "Ouvrir l'Agrégateur →",
      contactTitle: 'Contact',
      contactText: 'Questions, retours ou idées de fonctionnalités ? Je serais ravi de vous entendre.',
      contactBtn: 'Envoyer un e-mail',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'ESSAI GRATUIT',
      freeBadge: 'GRATUIT',
      moreVersions: 'Plus de versions ▾',
      liteVersion: 'Version Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Version Miles',
      pairLink: 'Connecter la montre à Strava',
      pairTeams: 'Choisir vos équipes',
      howTo: 'Comment l’utiliser',
      faq: 'Questions fréquentes',
      searchNone: 'Aucune app avec ce nom.',
      pairHint: 'Un code sur votre montre ? Saisissez-le ici :',
      payAlt: 'Essai gratuit et autres moyens de paiement ci-dessous',
      carouselPrev: 'App en vedette précédente',
      carouselNext: 'Prochaine app en vedette',
      seeDetails: 'Voir les détails',
      slideOf: 'Afficher la diapositive {n} sur {total}',
      viewApp: 'Voir {title}',
      langLabel: 'Langue',
      appDesc: {
        'Route Silhouette': 'Vous avez sué sur ce parcours. Portez-le maintenant au poignet.',
        'Premium Route Silhouette': 'Votre parcours mérite les projecteurs. À vous de choisir le style.',
        'Time Across The Galaxy': 'L’heure d’une galaxie lointaine, très lointaine. Dans la langue du coin.',
        'Solve for X': 'Lire l’heure était trop facile. Résolvez d’abord l’équation.',
        'Dynamic Hours': 'Toute la journée défile à votre poignet, une heure à la fois.',
        'Football Matches': 'Réunion interminable ? Le score de votre équipe est à votre poignet.',
        'Volty': 'Quand la batterie baisse, Volty souffre avec elle. Prenez soin de lui.',
        'Discomfort': 'Quelque chose cloche sur cette montre. Bonne chance pour l’ignorer.',
        'Demotivation': 'Une relation toxique, à même le poignet. Et demain, vous y reviendrez.',
        'Cutout': 'Une montre aux airs de machine, et toute votre journée sous les yeux.',
        'Meridian': 'Pour ceux qui vivent ici, le cœur dans un autre fuseau.',
        'Nightfield': 'La nuit est tombée ? C’est son heure de briller.',
        'Backsweep': 'Les aiguilles partent, reviennent et volent la vedette.',
        'Sunwell': 'Emportez le lever du soleil à toute heure du jour.',
        'Live Predictor Premium': 'Sachez comment la course finira tant que vous pouvez changer la fin.',
        'Live Time Predictor': 'Un record aujourd’hui ? Découvrez-le avant l’arrivée.',
        'Pacer Data Field': 'Départ lent ? Allure et vitesse s’ajustent en direct à votre objectif.',
        'Split Pacer Pro': 'Retard en côte ? L’allure du segment s’ajuste en direct pour le combler.',
        'Live Pace Speed Calculator': 'Jusqu’à cinq objectifs. Chaque allure évolue en direct avec votre course.',
        'Tracker Data Field': 'Vos supporters vous accompagnent, même en restant à la maison.'
      },
      momentumTags: {
        trending: '🔥 Tendance Cette Semaine',
        popular: '🏆 Populaire et Largement Utilisée',
        consistent: '💪 Activement Utilisée',
        discovered: '📈 Nouvellement Découverte'
      },
      tooltips: {
        trending: {
          title: '🔥 Tendance Cette Semaine',
          message: "De nombreux athlètes ont choisi cette app récemment, en faisant l'un des choix les plus actifs cette semaine.",
          note: 'Basé sur les nouvelles installations hebdomadaires.'
        },
        popular: {
          title: '🏆 Populaire et Largement Utilisée',
          message: 'Cette app a un large public à long terme et une forte utilisation hebdomadaire parmi les athlètes.',
          note: 'Reflète à la fois les installations totales et les athlètes actifs.'
        },
        consistent: {
          title: '💪 Activement Utilisée',
          message: "Un groupe solide d'athlètes utilise cette app cette semaine.",
          note: 'Basé sur les utilisateurs actifs des 7 derniers jours.'
        },
        discovered: {
          title: '📈 Nouvellement Découverte',
          message: 'Gagne de nouvelles installations au cours des 7 derniers jours.',
          note: 'Basé sur les installations récentes.'
        }
      },
      metrics: {
        totalDownloads: 'Téléchargements totaux :',
        installs7d: 'Installations (7 jours) :',
        activeUsers: 'Utilisateurs actifs (7 jours) :'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — essai gratuit' },
        new:      { badge: { emoji: '✨', word: 'Lancement',  class: 'fresh'     }, headline: '✨ Nouveau lancement' },
        installs: { badge: { emoji: '🔥', word: 'Tendance',           class: 'trending'  }, headline: '🔥 Populaire Cette Semaine' },
        total:    { badge: { emoji: '🏆', word: 'Populaire',          class: 'popular'   }, headline: '🏆 Favori de Tous les Temps' },
        users:    { badge: { emoji: '💪', word: 'Régulier',           class: 'consistent'}, headline: "💪 Les athlètes continuent de l'utiliser" },
        spotlight:{ badge: { emoji: '⭐', word: 'En vedette',         class: 'trending'  }, headline: '⭐ Installations hebdomadaires élevées' },
        topDataField: { badge: { emoji: '📊', word: 'Favori', class: 'popular' }, headline: '📊 Champ de Données Favori' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favori', class: 'popular' }, headline: '⌚ Cadran Favori' }
      }
    },

    pt: {
      headerSubtitle: 'Desenvolvido por M. Mendelson',
      navFeatured: 'Destaques',
      navDataFields: 'Campos de Dados',
      navWatchFaces: 'Mostrador',
      navContact: 'Contato',
      navTracker: 'Rastreador ao Vivo',
      navRun: 'Agregador de Corridas',
      searchPlaceholder: 'Buscar apps…',
      featuredDesc: 'Seleções recentes e favoritos da comunidade — atualizados com dados em tempo real.',
      dataFieldsDesc: 'Ferramentas de desempenho para ritmo, previsão e rastreamento ao vivo.',
      watchFacesDesc: 'Mostradores criativos com conceitos visuais distintos.',
      trackerWebDesc: 'Acompanhe atletas com Garmin LiveTrack em tempo real: rota ao vivo, métricas e sua localização no mapa. Com um clique, o Google Maps te guia até onde o atleta está.',
      trackerWebBtn: 'Abrir Rastreador →',
      runWebDesc: 'Encontre suas próximas corridas em um só lugar.',
      runWebBtn: 'Abrir Agregador →',
      contactTitle: 'Contato',
      contactText: 'Perguntas, feedback ou ideias de funcionalidades? Ficaria feliz em ouvir você.',
      contactBtn: 'Enviar email',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'TESTE GRÁTIS',
      freeBadge: 'GRÁTIS',
      moreVersions: 'Mais versões ▾',
      liteVersion: 'Versão Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Versão em milhas',
      pairLink: 'Conectar o relógio ao Strava',
      pairTeams: 'Escolher seus times',
      howTo: 'Como usar',
      faq: 'Perguntas frequentes',
      searchNone: 'Nenhum app com esse nome.',
      pairHint: 'Apareceu um código no relógio? Digite aqui:',
      payAlt: 'Teste gratuito & formas de pagamento alternativas abaixo',
      carouselPrev: 'App em destaque anterior',
      carouselNext: 'Próximo app em destaque',
      seeDetails: 'Ver detalhes',
      slideOf: 'Mostrar slide {n} de {total}',
      viewApp: 'Ver {title}',
      langLabel: 'Idioma',
      appDesc: {
        'Route Silhouette': 'Você suou por essa rota. Agora, exiba no pulso.',
        'Premium Route Silhouette': 'Sua rota merece destaque. O estilo é você quem escolhe.',
        'Time Across The Galaxy': 'Que horas são em uma galáxia muito, muito distante? Leia no idioma de lá.',
        'Solve for X': 'Ver as horas ficou fácil demais. Resolva a equação primeiro.',
        'Dynamic Hours': 'O dia inteiro passa pelo seu pulso, uma hora de cada vez.',
        'Football Matches': 'Preso na reunião? O placar do seu time está no pulso.',
        'Volty': 'Quando a bateria cai, o Volty sofre junto. Cuide bem dele.',
        'Discomfort': 'Tem algo errado neste relógio. Boa sorte em ignorar.',
        'Demotivation': 'Um relacionamento tóxico, direto no seu pulso. E você vai voltar amanhã.',
        'Cutout': 'Um relógio com cara de máquina e o seu dia inteiro à vista.',
        'Meridian': 'Para quem vive aqui com o coração em outro fuso.',
        'Nightfield': 'Escureceu? É a hora dele brilhar.',
        'Backsweep': 'Os ponteiros vão, voltam e roubam a cena.',
        'Sunwell': 'Leve o nascer do sol para qualquer hora do dia.',
        'Live Predictor Premium': 'Saiba como a prova vai terminar enquanto ainda dá para mudar o final.',
        'Live Time Predictor': 'Será que hoje sai recorde? Descubra antes da chegada.',
        'Pacer Data Field': 'Começou devagar? Pace e velocidade se ajustam ao vivo para bater a meta.',
        'Split Pacer Pro': 'Perdeu tempo na subida? O pace do trecho se ajusta ao vivo para recuperar.',
        'Live Pace Speed Calculator': 'Até cinco metas. O pace de cada uma muda ao vivo com o que você já correu.',
        'Tracker Data Field': 'Sua torcida vai junto, mesmo quando fica em casa.'
      },
      momentumTags: {
        trending: '🔥 Em Alta Esta Semana',
        popular: '🏆 Popular e Amplamente Usado',
        consistent: '💪 Usado Ativamente',
        discovered: '📈 Recém-Descoberto'
      },
      tooltips: {
        trending: {
          title: '🔥 Em Alta Esta Semana',
          message: 'Muitos atletas escolheram este app recentemente, tornando-o um dos mais ativos esta semana.',
          note: 'Com base em instalações semanais recentes.'
        },
        popular: {
          title: '🏆 Popular e Amplamente Usado',
          message: 'Este app tem um grande público de longo prazo e forte uso semanal entre atletas.',
          note: 'Reflete tanto as instalações totais quanto atletas ativos.'
        },
        consistent: {
          title: '💪 Usado Ativamente',
          message: 'Um grupo sólido de atletas está usando este app esta semana.',
          note: 'Com base em usuários ativos dos últimos 7 dias.'
        },
        discovered: {
          title: '📈 Recém-Descoberto',
          message: 'Ganhando novas instalações nos últimos 7 dias.',
          note: 'Com base em instalações recentes.'
        }
      },
      metrics: {
        totalDownloads: 'Downloads totais:',
        installs7d: 'Instalações (7 dias):',
        activeUsers: 'Usuários ativos (7 dias):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — teste grátis' },
        new:      { badge: { emoji: '✨', word: 'Lançamento', class: 'fresh'     }, headline: '✨ Novo lançamento' },
        installs: { badge: { emoji: '🔥', word: 'Em alta',         class: 'trending'  }, headline: '🔥 Popular Esta Semana' },
        total:    { badge: { emoji: '🏆', word: 'Popular',         class: 'popular'   }, headline: '🏆 Favorito de Todos os Tempos' },
        users:    { badge: { emoji: '💪', word: 'Consistente',     class: 'consistent'}, headline: '💪 Atletas continuam usando' },
        spotlight:{ badge: { emoji: '⭐', word: 'Destaque',        class: 'trending'  }, headline: '⭐ Muitas instalações semanais' },
        topDataField: { badge: { emoji: '📊', word: 'Favorito', class: 'popular' }, headline: '📊 Campo de Dados Favorito' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favorito', class: 'popular' }, headline: '⌚ Mostrador Favorito' }
      }
    },
    it: {
      headerSubtitle: 'Sviluppato da M. Mendelson',
      navFeatured: 'In evidenza',
      navDataFields: 'Campi dati',
      navWatchFaces: 'Quadranti',
      navContact: 'Contatti',
      navTracker: 'Tracker live',
      navRun: 'Aggregatore gare',
      searchPlaceholder: 'Cerca app…',
      featuredDesc: 'Novità e preferiti della community — da statistiche aggiornate.',
      dataFieldsDesc: 'Strumenti per ritmo, previsioni e tracciamento in tempo reale.',
      watchFacesDesc: 'Quadranti originali con un carattere visivo distintivo.',
      trackerWebDesc: 'Segui gli atleti con Garmin LiveTrack in tempo reale: percorso, metriche e la tua posizione sulla mappa. Un tocco e Google Maps ti porta dove si trova l’atleta.',
      trackerWebBtn: 'Apri il tracker →',
      runWebDesc: 'Le tue prossime gare in un unico posto.',
      runWebBtn: 'Apri l’aggregatore →',
      contactTitle: 'Contatti',
      contactText: 'Domande, opinioni o idee? Mi fa piacere sentirti.',
      contactBtn: 'Invia una email',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'PROVA GRATUITA',
      freeBadge: 'GRATIS',
      moreVersions: 'Altre versioni ▾',
      liteVersion: 'Versione Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Versione in miglia',
      pairLink: 'Collega l’orologio a Strava',
      pairTeams: 'Scegli le tue squadre',
      howTo: 'Come si usa',
      faq: 'Domande frequenti',
      searchNone: 'Nessuna app con questo nome.',
      pairHint: 'Un codice sull’orologio? Inseriscilo qui:',
      payAlt: 'Prova gratuita e metodi di pagamento alternativi qui sotto',
      carouselPrev: 'App precedente',
      carouselNext: 'App successiva',
      seeDetails: 'Vedi i dettagli',
      slideOf: 'Mostra la slide {n} di {total}',
      viewApp: 'Apri {title}',
      langLabel: 'Lingua',
      appDesc: {
        'Route Silhouette': 'Hai sudato per questo percorso. Ora sfoggialo al polso.',
        'Premium Route Silhouette': 'Il tuo percorso merita i riflettori. Lo stile lo scegli tu.',
        'Time Across The Galaxy': 'Che ore sono in una galassia lontana lontana? Leggile nella lingua locale.',
        'Solve for X': 'Leggere l’ora era troppo facile. Prima risolvi l’equazione.',
        'Dynamic Hours': 'L’intera giornata scorre sul tuo polso, un’ora alla volta.',
        'Football Matches': 'Riunione infinita? Il risultato della tua squadra è al polso.',
        'Volty': 'Quando la batteria cala, Volty soffre con lei. Trattalo bene.',
        'Discomfort': 'C’è qualcosa che non va in questo orologio. Buona fortuna a ignorarlo.',
        'Demotivation': 'Una relazione tossica, direttamente al polso. E domani ci ricaschi.',
        'Cutout': 'Un orologio dall’anima meccanica e tutta la tua giornata in vista.',
        'Meridian': 'Per chi vive qui con il cuore in un altro fuso orario.',
        'Nightfield': 'Si è fatto buio? È il suo momento di brillare.',
        'Backsweep': 'Le lancette vanno, tornano e rubano la scena.',
        'Sunwell': 'Porta l’alba con te a qualsiasi ora del giorno.',
        'Live Predictor Premium': 'Scopri come finirà la gara finché puoi ancora cambiare il finale.',
        'Live Time Predictor': 'Oggi ci scappa il record? Scoprilo prima del traguardo.',
        'Pacer Data Field': 'Partenza lenta? Ritmo e velocità si adattano in tempo reale all’obiettivo.',
        'Split Pacer Pro': 'Ritardo in salita? Il ritmo del tratto cambia in tempo reale e recuperi.',
        'Live Pace Speed Calculator': 'Fino a 5 obiettivi. Ogni ritmo cambia in tempo reale con quanto hai corso.',
        'Tracker Data Field': 'I tuoi tifosi vengono con te, anche quando restano a casa.'
      },
      momentumTags: {
        trending: '🔥 Di tendenza questa settimana',
        popular: '🏆 Popolare e molto usata',
        consistent: '💪 Usata attivamente',
        discovered: '📈 Scoperta di recente'
      },
      tooltips: {
        trending: {
          title: '🔥 Di tendenza questa settimana',
          message: 'Molti atleti hanno scelto questa app di recente: una delle più attive della settimana.',
          note: 'In base alle installazioni della settimana.'
        },
        popular: {
          title: '🏆 Popolare e molto usata',
          message: 'Questa app ha un pubblico ampio e un uso settimanale solido.',
          note: 'Considera installazioni totali e atleti attivi.'
        },
        consistent: {
          title: '💪 Usata attivamente',
          message: 'Un gruppo solido di atleti la sta usando questa settimana.',
          note: 'In base agli utenti attivi degli ultimi 7 giorni.'
        },
        discovered: {
          title: '📈 Scoperta di recente',
          message: 'Sta guadagnando installazioni negli ultimi 7 giorni.',
          note: 'In base alle installazioni recenti.'
        }
      },
      metrics: {
        totalDownloads: 'Download totali:',
        installs7d: 'Installazioni (7 giorni):',
        activeUsers: 'Utenti attivi (7 giorni):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — prova gratuita' },
        new:      { badge: { emoji: '✨', word: 'Novità', class: 'fresh'     }, headline: '✨ Appena pubblicata' },
        installs: { badge: { emoji: '🔥', word: 'Di tendenza',    class: 'trending'  }, headline: '🔥 Popolare questa settimana' },
        total:    { badge: { emoji: '🏆', word: 'Popolare',       class: 'popular'   }, headline: '🏆 Preferita di sempre' },
        users:    { badge: { emoji: '💪', word: 'Costante',       class: 'consistent'}, headline: '💪 Gli atleti continuano a usarla' },
        spotlight:{ badge: { emoji: '⭐', word: 'In evidenza',    class: 'trending'  }, headline: '⭐ Molte installazioni settimanali' },
        topDataField: { badge: { emoji: '📊', word: 'Preferito', class: 'popular' }, headline: '📊 Campo dati preferito' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Preferito', class: 'popular' }, headline: '⌚ Quadrante preferito' }
      }
    },

    ru: {
      headerSubtitle: 'Разработано M. Mendelson',
      navFeatured: 'Избранное',
      navDataFields: 'Поля данных',
      navWatchFaces: 'Циферблаты',
      navContact: 'Контакты',
      navTracker: 'Живой трекер',
      navRun: 'Агрегатор забегов',
      searchPlaceholder: 'Поиск приложений…',
      featuredDesc: 'Новинки и выбор сообщества — по актуальной статистике.',
      dataFieldsDesc: 'Инструменты для темпа, прогноза и слежения в реальном времени.',
      watchFacesDesc: 'Оригинальные циферблаты с ярким визуальным характером.',
      trackerWebDesc: 'Следите за спортсменами через Garmin LiveTrack в реальном времени: маршрут, показатели и ваше положение на карте. Одно нажатие — и Google Maps ведёт вас к спортсмену.',
      trackerWebBtn: 'Открыть трекер →',
      runWebDesc: 'Все ближайшие забеги в одном месте.',
      runWebBtn: 'Открыть агрегатор →',
      contactTitle: 'Контакты',
      contactText: 'Вопросы, отзывы или идеи? Буду рад услышать.',
      contactBtn: 'Написать письмо',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'БЕСПЛАТНЫЙ ПЕРИОД',
      freeBadge: 'БЕСПЛАТНО',
      moreVersions: 'Другие версии ▾',
      liteVersion: 'Версия Lite',
      mirrorB: 'Зеркало B',
      mirrorC: 'Зеркало C',
      milesVersion: 'Версия в милях',
      pairLink: 'Подключить часы к Strava',
      pairTeams: 'Выбрать команды',
      howTo: 'Как пользоваться',
      faq: 'Частые вопросы',
      searchNone: 'Нет приложения с таким названием.',
      pairHint: 'Код на часах? Введите его здесь:',
      payAlt: 'Бесплатный период и другие способы оплаты ниже',
      carouselPrev: 'Предыдущее приложение',
      carouselNext: 'Следующее приложение',
      seeDetails: 'Подробнее',
      slideOf: 'Показать слайд {n} из {total}',
      viewApp: 'Открыть {title}',
      langLabel: 'Язык',
      appDesc: {
        'Route Silhouette': 'Вы пролили пот на этом маршруте. Теперь носите его на запястье.',
        'Premium Route Silhouette': 'Ваш маршрут достоин главной роли. А стиль выбираете вы.',
        'Time Across The Galaxy': 'Который час в далёкой-далёкой галактике? Узнайте на местном языке.',
        'Solve for X': 'Узнавать время стало слишком просто. Сначала решите уравнение.',
        'Dynamic Hours': 'Весь день проходит по вашему запястью, час за часом.',
        'Football Matches': 'Застряли на совещании? Счёт вашей команды у вас на запястье.',
        'Volty': 'Когда садится батарея, Volty страдает вместе с ней. Берегите его.',
        'Discomfort': 'С этими часами что-то не так. Удачи в попытках не замечать.',
        'Demotivation': 'Токсичные отношения прямо на запястье. И завтра вы вернётесь.',
        'Cutout': 'Часы с характером машины, и весь ваш день перед глазами.',
        'Meridian': 'Для тех, кто живёт здесь, а сердцем в другом часовом поясе.',
        'Nightfield': 'Стемнело? Настал его час блистать.',
        'Backsweep': 'Стрелки уходят, возвращаются и приковывают взгляд.',
        'Sunwell': 'Возьмите рассвет с собой на любое время дня.',
        'Live Predictor Premium': 'Узнайте, чем закончится забег, пока финал ещё можно изменить.',
        'Live Time Predictor': 'Будет ли сегодня рекорд? Узнайте ещё до финиша.',
        'Pacer Data Field': 'Медленный старт? Темп и скорость на ходу подстраиваются под вашу цель.',
        'Split Pacer Pro': 'Потеряли время на подъёме? Темп отрезка меняется на ходу, чтобы нагнать.',
        'Live Pace Speed Calculator': 'До пяти целей. Темп для каждой меняется на ходу с учётом уже пройденного.',
        'Tracker Data Field': 'Ваши болельщики с вами, даже когда остаются дома.'
      },
      momentumTags: {
        trending: '🔥 В тренде на этой неделе',
        popular: '🏆 Популярно и широко используется',
        consistent: '💪 Активно используется',
        discovered: '📈 Набирает популярность'
      },
      tooltips: {
        trending: {
          title: '🔥 В тренде на этой неделе',
          message: 'Многие спортсмены выбрали это приложение недавно — один из самых активных выборов недели.',
          note: 'По установкам за неделю.'
        },
        popular: {
          title: '🏆 Популярно и широко используется',
          message: 'У приложения большая аудитория и высокая недельная активность.',
          note: 'С учётом всех установок и активных спортсменов.'
        },
        consistent: {
          title: '💪 Активно используется',
          message: 'На этой неделе приложением пользуется устойчивая группа спортсменов.',
          note: 'По активным пользователям за 7 дней.'
        },
        discovered: {
          title: '📈 Набирает популярность',
          message: 'Новые установки за последние 7 дней.',
          note: 'По недавним установкам.'
        }
      },
      metrics: {
        totalDownloads: 'Всего загрузок:',
        installs7d: 'Установки (7 дней):',
        activeUsers: 'Активные пользователи (7 дней):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Премиум', class: 'premium'   }, headline: '💎 Премиум — бесплатный период' },
        new:      { badge: { emoji: '✨', word: 'Новинка', class: 'fresh'     }, headline: '✨ Новый релиз' },
        installs: { badge: { emoji: '🔥', word: 'В тренде',       class: 'trending'  }, headline: '🔥 Популярно на этой неделе' },
        total:    { badge: { emoji: '🏆', word: 'Популярное',     class: 'popular'   }, headline: '🏆 Фаворит всех времён' },
        users:    { badge: { emoji: '💪', word: 'Стабильное',     class: 'consistent'}, headline: '💪 Спортсмены продолжают пользоваться' },
        spotlight:{ badge: { emoji: '⭐', word: 'Избранное',      class: 'trending'  }, headline: '⭐ Много установок за неделю' },
        topDataField: { badge: { emoji: '📊', word: 'Фаворит', class: 'popular' }, headline: '📊 Любимое поле данных' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Фаворит', class: 'popular' }, headline: '⌚ Любимый циферблат' }
      }
    },

    nl: {
      headerSubtitle: 'Ontwikkeld door M. Mendelson',
      navFeatured: 'Uitgelicht',
      navDataFields: 'Gegevensvelden',
      navWatchFaces: 'Wijzerplaten',
      navContact: 'Contact',
      navTracker: 'Live Tracker',
      navRun: 'Hardloopkalender',
      searchPlaceholder: 'Apps zoeken…',
      featuredDesc: 'Nieuwe keuzes en publieksfavorieten — bijgewerkt met live statistieken.',
      dataFieldsDesc: 'Prestatietools voor tempo, voorspelling en live tracking.',
      watchFacesDesc: 'Creatieve wijzerplaten met uitgesproken visuele concepten.',
      trackerWebDesc: 'Volg atleten live met Garmin LiveTrack: live route, statistieken en jouw locatie op de kaart. Eén tik en Google Maps leidt je naar de atleet.',
      trackerWebBtn: 'Tracker openen →',
      runWebDesc: 'Vind je volgende wedstrijden op één plek.',
      runWebBtn: 'Kalender openen →',
      contactTitle: 'Contact',
      contactText: 'Vragen, feedback of ideeën voor functies? Ik hoor graag van je.',
      contactBtn: 'E-mail sturen',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'GRATIS PROBEREN',
      freeBadge: 'GRATIS',
      moreVersions: 'Meer versies ▾',
      liteVersion: 'Lite-versie',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Mijlenversie',
      pairLink: 'Horloge met Strava verbinden',
      pairTeams: 'Je teams kiezen',
      howTo: 'Zo gebruik je het',
      faq: 'Veelgestelde vragen',
      searchNone: 'Geen app met die naam.',
      pairHint: 'Code op je horloge? Voer hem hier in:',
      payAlt: 'Gratis proberen en andere betaalmethoden hieronder',
      carouselPrev: 'Vorige uitgelichte app',
      carouselNext: 'Volgende uitgelichte app',
      seeDetails: 'Details bekijken',
      slideOf: 'Dia {n} van {total} tonen',
      viewApp: '{title} bekijken',
      langLabel: 'Taal',
      appDesc: {
        'Route Silhouette': 'Voor deze route heb je gezweet. Draag hem nu om je pols.',
        'Premium Route Silhouette': 'Je route verdient de hoofdrol. De stijl bepaal jij.',
        'Time Across The Galaxy': 'De tijd in een sterrenstelsel hier ver, ver vandaan. In de taal van daar.',
        'Solve for X': 'Op de klok kijken werd te makkelijk. Los eerst de vergelijking op.',
        'Dynamic Hours': 'Je hele dag glijdt over je pols, uur na uur.',
        'Football Matches': 'Vast in een vergadering? De stand van je club staat op je pols.',
        'Volty': 'Zakt de batterij, dan lijdt Volty mee. Zorg goed voor hem.',
        'Discomfort': 'Er klopt iets niet aan dit horloge. Succes met negeren.',
        'Demotivation': 'Een toxische relatie, gewoon om je pols. En morgen ben je weer terug.',
        'Cutout': 'Een horloge als een machine, met je hele dag in beeld.',
        'Meridian': 'Voor wie hier woont, met het hart in een andere tijdzone.',
        'Nightfield': 'Is het donker? Dan is het zijn moment om te stralen.',
        'Backsweep': 'De wijzers gaan, keren terug en stelen de show.',
        'Sunwell': 'Neem de zonsopgang mee, op elk uur van de dag.',
        'Live Predictor Premium': 'Weet hoe je race afloopt, terwijl je het einde nog kunt veranderen.',
        'Live Time Predictor': 'Wordt het vandaag een record? Ontdek het vóór de finish.',
        'Pacer Data Field': 'Traag gestart? Tempo en snelheid passen zich live aan je doel aan.',
        'Split Pacer Pro': 'Tijdverlies bergop? Het tempo per deel past zich live aan om in te lopen.',
        'Live Pace Speed Calculator': 'Tot vijf doelen. Elk tempo verandert live mee met wat je al gelopen hebt.',
        'Tracker Data Field': 'Je supporters gaan mee, ook als ze thuisblijven.'
      },
      momentumTags: {
        trending: '🔥 Trending deze week',
        popular: '🏆 Populair en veel gebruikt',
        consistent: '💪 Actief gebruikt',
        discovered: '📈 Net ontdekt'
      },
      tooltips: {
        trending: {
          title: '🔥 Trending deze week',
          message: 'Veel atleten hebben deze app onlangs gekozen, waardoor hij deze week een van de meest actieve keuzes is.',
          note: 'Gebaseerd op recente wekelijkse installaties.'
        },
        popular: {
          title: '🏆 Populair en veel gebruikt',
          message: 'Deze app heeft een groot vast publiek en wordt wekelijks veel gebruikt door atleten.',
          note: 'Weerspiegelt zowel het totaal aantal installaties als actieve atleten.'
        },
        consistent: {
          title: '💪 Actief gebruikt',
          message: 'Een flinke groep atleten gebruikt deze app deze week.',
          note: 'Gebaseerd op actieve gebruikers in de afgelopen 7 dagen.'
        },
        discovered: {
          title: '📈 Net ontdekt',
          message: 'Krijgt nieuwe installaties in de afgelopen 7 dagen.',
          note: 'Gebaseerd op recente installaties.'
        }
      },
      metrics: {
        totalDownloads: 'Totaal aantal downloads:',
        installs7d: 'Installaties (7 dagen):',
        activeUsers: 'Actieve gebruikers (7 dagen):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — gratis proberen' },
        new:      { badge: { emoji: '✨', word: 'Nieuw', class: 'fresh'     }, headline: '✨ Net verschenen' },
        installs: { badge: { emoji: '🔥', word: 'Trending', class: 'trending'  }, headline: '🔥 Populair deze week' },
        total:    { badge: { emoji: '🏆', word: 'Populair', class: 'popular'   }, headline: '🏆 Favoriet aller tijden' },
        users:    { badge: { emoji: '💪', word: 'Constant', class: 'consistent'}, headline: '💪 Atleten blijven hem gebruiken' },
        spotlight:{ badge: { emoji: '⭐', word: 'Uitgelicht', class: 'trending'  }, headline: '⭐ Veel installaties per week' },
        topDataField: { badge: { emoji: '📊', word: 'Favoriet', class: 'popular' }, headline: '📊 Favoriet gegevensveld' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favoriet', class: 'popular' }, headline: '⌚ Favoriete wijzerplaat' }
      }
    },

    'pt-pt': {
      headerSubtitle: 'Desenvolvido por M. Mendelson',
      navFeatured: 'Destaques',
      navDataFields: 'Campos de Dados',
      navWatchFaces: 'Mostradores',
      navContact: 'Contacto',
      navTracker: 'Seguimento ao Vivo',
      navRun: 'Calendário de Corridas',
      searchPlaceholder: 'Pesquisar apps…',
      featuredDesc: 'Escolhas recentes e favoritos da comunidade — atualizados com estatísticas em tempo real.',
      dataFieldsDesc: 'Ferramentas de desempenho para ritmo, previsão e seguimento ao vivo.',
      watchFacesDesc: 'Mostradores criativos com conceitos visuais distintos.',
      trackerWebDesc: 'Acompanhe atletas com o Garmin LiveTrack em tempo real: percurso ao vivo, métricas e a sua localização no mapa. Com um toque, o Google Maps leva-o até ao atleta.',
      trackerWebBtn: 'Abrir Seguimento →',
      runWebDesc: 'Encontre as suas próximas corridas num só lugar.',
      runWebBtn: 'Abrir Calendário →',
      contactTitle: 'Contacto',
      contactText: 'Perguntas, sugestões ou ideias de funcionalidades? Terei todo o gosto em ouvi-lo.',
      contactBtn: 'Enviar email',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'TESTE GRÁTIS',
      freeBadge: 'GRÁTIS',
      moreVersions: 'Mais versões ▾',
      liteVersion: 'Versão Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Versão em milhas',
      pairLink: 'Ligar o relógio ao Strava',
      pairTeams: 'Escolher as suas equipas',
      howTo: 'Como utilizar',
      faq: 'Perguntas frequentes',
      searchNone: 'Nenhuma app com esse nome.',
      pairHint: 'Apareceu um código no relógio? Introduza-o aqui:',
      payAlt: 'Teste gratuito e formas de pagamento alternativas abaixo',
      carouselPrev: 'App em destaque anterior',
      carouselNext: 'App em destaque seguinte',
      seeDetails: 'Ver detalhes',
      slideOf: 'Mostrar diapositivo {n} de {total}',
      viewApp: 'Ver {title}',
      langLabel: 'Idioma',
      appDesc: {
        'Route Silhouette': 'Suou por esta rota. Agora, exiba-a no pulso.',
        'Premium Route Silhouette': 'A sua rota merece destaque. O estilo fica à sua escolha.',
        'Time Across The Galaxy': 'Que horas são numa galáxia muito, muito distante? Leia no idioma de lá.',
        'Solve for X': 'Ver as horas tornou-se demasiado fácil. Resolva primeiro a equação.',
        'Dynamic Hours': 'O dia inteiro passa pelo seu pulso, uma hora de cada vez.',
        'Football Matches': 'Preso numa reunião? O resultado da sua equipa está no pulso.',
        'Volty': 'Quando a bateria desce, o Volty sofre com ela. Cuide bem dele.',
        'Discomfort': 'Há algo de errado neste relógio. Boa sorte a ignorá-lo.',
        'Demotivation': 'Uma relação tóxica, mesmo no seu pulso. E amanhã vai voltar.',
        'Cutout': 'Um relógio com ar de máquina e o seu dia inteiro à vista.',
        'Meridian': 'Para quem vive aqui com o coração noutro fuso.',
        'Nightfield': 'Escureceu? É a hora de ele brilhar.',
        'Backsweep': 'Os ponteiros vão, voltam e roubam a cena.',
        'Sunwell': 'Leve o nascer do sol para qualquer hora do dia.',
        'Live Predictor Premium': 'Saiba como a prova vai acabar enquanto ainda pode mudar o final.',
        'Live Time Predictor': 'Será que hoje há recorde? Descubra antes da meta.',
        'Pacer Data Field': 'Começou devagar? Ritmo e velocidade ajustam-se em tempo real à sua meta.',
        'Split Pacer Pro': 'Perdeu tempo a subir? O ritmo do troço muda em tempo real para recuperar.',
        'Live Pace Speed Calculator': 'Até cinco metas. Cada ritmo muda em tempo real com o que já correu.',
        'Tracker Data Field': 'A sua claque vai consigo, mesmo quando fica em casa.'
      },
      momentumTags: {
        trending: '🔥 Em Destaque Esta Semana',
        popular: '🏆 Popular e Muito Utilizado',
        consistent: '💪 Utilizado Ativamente',
        discovered: '📈 Descoberto Recentemente'
      },
      tooltips: {
        trending: {
          title: '🔥 Em Destaque Esta Semana',
          message: 'Muitos atletas escolheram esta app recentemente, o que a torna uma das escolhas mais ativas desta semana.',
          note: 'Com base em instalações semanais recentes.'
        },
        popular: {
          title: '🏆 Popular e Muito Utilizado',
          message: 'Esta app tem um grande público de longa data e uma forte utilização semanal entre atletas.',
          note: 'Reflete tanto as instalações totais como os atletas ativos.'
        },
        consistent: {
          title: '💪 Utilizado Ativamente',
          message: 'Um grupo sólido de atletas está a utilizar esta app esta semana.',
          note: 'Com base nos utilizadores ativos dos últimos 7 dias.'
        },
        discovered: {
          title: '📈 Descoberto Recentemente',
          message: 'A ganhar novas instalações nos últimos 7 dias.',
          note: 'Com base em instalações recentes.'
        }
      },
      metrics: {
        totalDownloads: 'Transferências totais:',
        installs7d: 'Instalações (7 dias):',
        activeUsers: 'Utilizadores ativos (7 dias):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — teste grátis' },
        new:      { badge: { emoji: '✨', word: 'Novidade', class: 'fresh'     }, headline: '✨ Acabado de lançar' },
        installs: { badge: { emoji: '🔥', word: 'Em alta', class: 'trending'  }, headline: '🔥 Popular Esta Semana' },
        total:    { badge: { emoji: '🏆', word: 'Popular', class: 'popular'   }, headline: '🏆 Favorito de Sempre' },
        users:    { badge: { emoji: '💪', word: 'Consistente', class: 'consistent'}, headline: '💪 Os atletas continuam a usá-la' },
        spotlight:{ badge: { emoji: '⭐', word: 'Destaque', class: 'trending'  }, headline: '⭐ Muitas instalações semanais' },
        topDataField: { badge: { emoji: '📊', word: 'Favorito', class: 'popular' }, headline: '📊 Campo de Dados Favorito' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favorito', class: 'popular' }, headline: '⌚ Mostrador Favorito' }
      }
    },

    pl: {
      headerSubtitle: 'Autor: M. Mendelson',
      navFeatured: 'Polecane',
      navDataFields: 'Pola danych',
      navWatchFaces: 'Tarcze zegarka',
      navContact: 'Kontakt',
      navTracker: 'Śledzenie na żywo',
      navRun: 'Kalendarz biegów',
      searchPlaceholder: 'Szukaj aplikacji…',
      featuredDesc: 'Nowości i ulubieńcy społeczności — aktualizowane na podstawie bieżących statystyk.',
      dataFieldsDesc: 'Narzędzia do tempa, prognoz i śledzenia na żywo.',
      watchFacesDesc: 'Kreatywne tarcze zegarka o wyrazistych koncepcjach wizualnych.',
      trackerWebDesc: 'Śledź sportowców w czasie rzeczywistym z Garmin LiveTrack: trasa na żywo, statystyki i Twoja pozycja na mapie. Jedno dotknięcie, a Mapy Google poprowadzą Cię do sportowca.',
      trackerWebBtn: 'Otwórz tracker →',
      runWebDesc: 'Znajdź swoje kolejne biegi w jednym miejscu.',
      runWebBtn: 'Otwórz kalendarz →',
      contactTitle: 'Kontakt',
      contactText: 'Pytania, opinie lub pomysły na funkcje? Chętnie się z Tobą skontaktuję.',
      contactBtn: 'Wyślij e-mail',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'WYPRÓBUJ ZA DARMO',
      freeBadge: 'ZA DARMO',
      moreVersions: 'Więcej wersji ▾',
      liteVersion: 'Wersja Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Wersja w milach',
      pairLink: 'Połącz zegarek ze Stravą',
      pairTeams: 'Wybierz drużyny',
      howTo: 'Jak używać',
      faq: 'Częste pytania',
      searchNone: 'Brak aplikacji o tej nazwie.',
      pairHint: 'Kod na zegarku? Wpisz go tutaj:',
      payAlt: 'Darmowy okres próbny i inne metody płatności poniżej',
      carouselPrev: 'Poprzednia polecana aplikacja',
      carouselNext: 'Następna polecana aplikacja',
      seeDetails: 'Zobacz szczegóły',
      slideOf: 'Pokaż slajd {n} z {total}',
      viewApp: 'Zobacz {title}',
      langLabel: 'Język',
      appDesc: {
        'Route Silhouette': 'Ta trasa kosztowała Cię sporo potu. Teraz noś ją na nadgarstku.',
        'Premium Route Silhouette': 'Twoja trasa zasługuje na główną rolę. Styl wybierasz Ty.',
        'Time Across The Galaxy': 'Która godzina jest w odległej galaktyce? Sprawdź w tamtejszym języku.',
        'Solve for X': 'Sprawdzanie godziny stało się zbyt łatwe. Najpierw rozwiąż równanie.',
        'Dynamic Hours': 'Cały Twój dzień przesuwa się po nadgarstku, godzina po godzinie.',
        'Football Matches': 'Zebranie się dłuży? Wynik Twojej drużyny masz na nadgarstku.',
        'Volty': 'Gdy bateria słabnie, Volty cierpi razem z nią. Dbaj o niego.',
        'Discomfort': 'Z tym zegarkiem jest coś nie tak. Powodzenia w ignorowaniu tego.',
        'Demotivation': 'Toksyczny związek prosto na nadgarstku. I jutro znów do niego wrócisz.',
        'Cutout': 'Zegarek jak maszyna i cały Twój dzień na widoku.',
        'Meridian': 'Dla tych, którzy żyją tu, a sercem są w innej strefie czasowej.',
        'Nightfield': 'Zapadł zmrok? To jego czas, by zabłysnąć.',
        'Backsweep': 'Wskazówki idą, wracają i kradną całe show.',
        'Sunwell': 'Zabierz wschód słońca na każdą porę dnia.',
        'Live Predictor Premium': 'Zobacz, jak skończy się bieg, póki możesz jeszcze zmienić finał.',
        'Live Time Predictor': 'Czy dziś padnie rekord? Dowiedz się jeszcze przed metą.',
        'Pacer Data Field': 'Wolny start? Tempo i prędkość zmieniają się na żywo, by osiągnąć cel.',
        'Split Pacer Pro': 'Strata na podbiegu? Tempo odcinka zmienia się na żywo, by ją odrobić.',
        'Live Pace Speed Calculator': 'Do pięciu celów. Każde tempo zmienia się na żywo wraz z Twoim biegiem.',
        'Tracker Data Field': 'Twoi kibice są z Tobą, nawet gdy zostają w domu.'
      },
      momentumTags: {
        trending: '🔥 Popularne w tym tygodniu',
        popular: '🏆 Popularne i powszechnie używane',
        consistent: '💪 Aktywnie używane',
        discovered: '📈 Nowo odkryte'
      },
      tooltips: {
        trending: {
          title: '🔥 Popularne w tym tygodniu',
          message: 'Wielu sportowców wybrało ostatnio tę aplikację — to jeden z najaktywniejszych wyborów tego tygodnia.',
          note: 'Na podstawie świeżych tygodniowych instalacji.'
        },
        popular: {
          title: '🏆 Popularne i powszechnie używane',
          message: 'Ta aplikacja ma dużą, stałą grupę odbiorców i jest intensywnie używana co tydzień.',
          note: 'Uwzględnia łączną liczbę instalacji i aktywnych sportowców.'
        },
        consistent: {
          title: '💪 Aktywnie używane',
          message: 'Spora grupa sportowców korzysta z tej aplikacji w tym tygodniu.',
          note: 'Na podstawie aktywnych użytkowników z ostatnich 7 dni.'
        },
        discovered: {
          title: '📈 Nowo odkryte',
          message: 'Zyskuje nowe instalacje w ciągu ostatnich 7 dni.',
          note: 'Na podstawie ostatnich instalacji.'
        }
      },
      metrics: {
        totalDownloads: 'Łącznie pobrań:',
        installs7d: 'Instalacje (7 dni):',
        activeUsers: 'Aktywni użytkownicy (7 dni):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — darmowy okres próbny' },
        new:      { badge: { emoji: '✨', word: 'Nowość', class: 'fresh'     }, headline: '✨ Świeża premiera' },
        installs: { badge: { emoji: '🔥', word: 'Na czasie', class: 'trending'  }, headline: '🔥 Popularne w tym tygodniu' },
        total:    { badge: { emoji: '🏆', word: 'Popularne', class: 'popular'   }, headline: '🏆 Ulubieniec wszech czasów' },
        users:    { badge: { emoji: '💪', word: 'Stałe', class: 'consistent'}, headline: '💪 Sportowcy wciąż z niej korzystają' },
        spotlight:{ badge: { emoji: '⭐', word: 'Polecane', class: 'trending'  }, headline: '⭐ Dużo instalacji w tygodniu' },
        topDataField: { badge: { emoji: '📊', word: 'Ulubione', class: 'popular' }, headline: '📊 Ulubione pole danych' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Ulubione', class: 'popular' }, headline: '⌚ Ulubiona tarcza' }
      }
    },

    cs: {
      headerSubtitle: 'Vyvíjí M. Mendelson',
      navFeatured: 'Doporučené',
      navDataFields: 'Datová pole',
      navWatchFaces: 'Ciferníky',
      navContact: 'Kontakt',
      navTracker: 'Živé sledování',
      navRun: 'Kalendář běhů',
      searchPlaceholder: 'Hledat aplikace…',
      featuredDesc: 'Čerstvé tipy a oblíbené aplikace — aktualizované podle živých statistik.',
      dataFieldsDesc: 'Nástroje pro tempo, předpovědi a živé sledování.',
      watchFacesDesc: 'Kreativní ciferníky s výrazným vizuálním pojetím.',
      trackerWebDesc: 'Sledujte sportovce v reálném čase přes Garmin LiveTrack: živá trasa, metriky a vaše poloha na mapě. Jedním klepnutím vás Mapy Google navedou ke sportovci.',
      trackerWebBtn: 'Otevřít sledování →',
      runWebDesc: 'Najděte své další závody na jednom místě.',
      runWebBtn: 'Otevřít kalendář →',
      contactTitle: 'Kontakt',
      contactText: 'Dotazy, zpětná vazba nebo nápady na funkce? Rád se ozvu.',
      contactBtn: 'Poslat e-mail',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'ZKUŠEBNÍ VERZE ZDARMA',
      freeBadge: 'ZDARMA',
      moreVersions: 'Další verze ▾',
      liteVersion: 'Verze Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Verze v mílích',
      pairLink: 'Propojit hodinky se Stravou',
      pairTeams: 'Vybrat týmy',
      howTo: 'Jak se používá',
      faq: 'Časté dotazy',
      searchNone: 'Žádná aplikace s tímto názvem.',
      pairHint: 'Kód na hodinkách? Zadejte ho tady:',
      payAlt: 'Zkušební verze zdarma a další způsoby platby níže',
      carouselPrev: 'Předchozí doporučená aplikace',
      carouselNext: 'Další doporučená aplikace',
      seeDetails: 'Zobrazit podrobnosti',
      slideOf: 'Zobrazit snímek {n} z {total}',
      viewApp: 'Zobrazit {title}',
      langLabel: 'Jazyk',
      appDesc: {
        'Route Silhouette': 'Tahle trasa vás stála pot. Teď ji noste na zápěstí.',
        'Premium Route Silhouette': 'Vaše trasa si zaslouží hlavní roli. Styl vybíráte vy.',
        'Time Across The Galaxy': 'Kolik je hodin v jedné předaleké galaxii? Přečtěte si to v místním jazyce.',
        'Solve for X': 'Zjistit čas bylo moc snadné. Nejdřív vyřešte rovnici.',
        'Dynamic Hours': 'Celý den vám proběhne po zápěstí, hodinu po hodině.',
        'Football Matches': 'Uvízli jste na poradě? Skóre svého týmu máte na zápěstí.',
        'Volty': 'Když baterie klesá, Volty trpí s ní. Dobře se o něj starejte.',
        'Discomfort': 'Na těchhle hodinkách něco nesedí. Hodně štěstí při ignorování.',
        'Demotivation': 'Toxický vztah přímo na zápěstí. A zítra se zase vrátíte.',
        'Cutout': 'Hodinky, které vypadají jako stroj, a celý váš den na očích.',
        'Meridian': 'Pro ty, kdo žijí tady, ale srdcem jsou v jiném časovém pásmu.',
        'Nightfield': 'Setmělo se? Teď je jeho čas zazářit.',
        'Backsweep': 'Ručičky vyrazí, vrátí se a ukradnou si celou show.',
        'Sunwell': 'Vezměte si východ slunce na kteroukoli hodinu dne.',
        'Live Predictor Premium': 'Zjistěte, jak závod skončí, dokud se konec ještě dá změnit.',
        'Live Time Predictor': 'Padne dnes rekord? Zjistěte to ještě před cílem.',
        'Pacer Data Field': 'Pomalý start? Tempo a rychlost se naživo upravují, abyste splnili cíl.',
        'Split Pacer Pro': 'Ztráta v kopci? Tempo úseku se naživo upraví, abyste ji dohnali.',
        'Live Pace Speed Calculator': 'Až pět cílů. Tempo každého se mění naživo podle toho, co už máte za sebou.',
        'Tracker Data Field': 'Vaši fanoušci jsou s vámi, i když zůstanou doma.'
      },
      momentumTags: {
        trending: '🔥 Tento týden v kurzu',
        popular: '🏆 Oblíbené a hojně používané',
        consistent: '💪 Aktivně používané',
        discovered: '📈 Nově objevené'
      },
      tooltips: {
        trending: {
          title: '🔥 Tento týden v kurzu',
          message: 'Mnoho sportovců si tuto aplikaci nedávno vybralo, takže patří k nejaktivnějším volbám tohoto týdne.',
          note: 'Podle čerstvých týdenních instalací.'
        },
        popular: {
          title: '🏆 Oblíbené a hojně používané',
          message: 'Tato aplikace má velkou dlouhodobou základnu a silné týdenní využití mezi sportovci.',
          note: 'Zohledňuje celkové instalace i aktivní sportovce.'
        },
        consistent: {
          title: '💪 Aktivně používané',
          message: 'Tento týden aplikaci používá solidní skupina sportovců.',
          note: 'Podle aktivních uživatelů za posledních 7 dní.'
        },
        discovered: {
          title: '📈 Nově objevené',
          message: 'Získává nové instalace za posledních 7 dní.',
          note: 'Podle nedávných instalací.'
        }
      },
      metrics: {
        totalDownloads: 'Celkem stažení:',
        installs7d: 'Instalace (7 dní):',
        activeUsers: 'Aktivní uživatelé (7 dní):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — zkušební verze zdarma' },
        new:      { badge: { emoji: '✨', word: 'Novinka', class: 'fresh'     }, headline: '✨ Právě vydáno' },
        installs: { badge: { emoji: '🔥', word: 'V kurzu', class: 'trending'  }, headline: '🔥 Oblíbené tento týden' },
        total:    { badge: { emoji: '🏆', word: 'Oblíbené', class: 'popular'   }, headline: '🏆 Oblíbenec všech dob' },
        users:    { badge: { emoji: '💪', word: 'Stálice', class: 'consistent'}, headline: '💪 Sportovci ji stále používají' },
        spotlight:{ badge: { emoji: '⭐', word: 'Doporučené', class: 'trending'  }, headline: '⭐ Hodně instalací za týden' },
        topDataField: { badge: { emoji: '📊', word: 'Oblíbené', class: 'popular' }, headline: '📊 Oblíbené datové pole' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Oblíbený', class: 'popular' }, headline: '⌚ Oblíbený ciferník' }
      }
    },

    sk: {
      headerSubtitle: 'Vyvíja M. Mendelson',
      navFeatured: 'Odporúčané',
      navDataFields: 'Dátové polia',
      navWatchFaces: 'Ciferníky',
      navContact: 'Kontakt',
      navTracker: 'Živé sledovanie',
      navRun: 'Kalendár behov',
      searchPlaceholder: 'Hľadať aplikácie…',
      featuredDesc: 'Čerstvé tipy a obľúbené aplikácie — aktualizované podľa živých štatistík.',
      dataFieldsDesc: 'Nástroje na tempo, predpovede a živé sledovanie.',
      watchFacesDesc: 'Kreatívne ciferníky s výrazným vizuálnym poňatím.',
      trackerWebDesc: 'Sledujte športovcov v reálnom čase cez Garmin LiveTrack: živá trasa, metriky a vaša poloha na mape. Jedným ťuknutím vás Mapy Google navedú k športovcovi.',
      trackerWebBtn: 'Otvoriť sledovanie →',
      runWebDesc: 'Nájdite svoje ďalšie preteky na jednom mieste.',
      runWebBtn: 'Otvoriť kalendár →',
      contactTitle: 'Kontakt',
      contactText: 'Otázky, spätná väzba alebo nápady na funkcie? Rád sa vám ozvem.',
      contactBtn: 'Poslať e-mail',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'SKÚŠOBNÁ VERZIA ZDARMA',
      freeBadge: 'ZADARMO',
      moreVersions: 'Ďalšie verzie ▾',
      liteVersion: 'Verzia Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Verzia v míľach',
      pairLink: 'Prepojiť hodinky so Stravou',
      pairTeams: 'Vybrať tímy',
      howTo: 'Ako sa používa',
      faq: 'Časté otázky',
      searchNone: 'Žiadna aplikácia s týmto názvom.',
      pairHint: 'Kód na hodinkách? Zadajte ho tu:',
      payAlt: 'Skúšobná verzia zdarma a ďalšie spôsoby platby nižšie',
      carouselPrev: 'Predchádzajúca odporúčaná aplikácia',
      carouselNext: 'Ďalšia odporúčaná aplikácia',
      seeDetails: 'Zobraziť podrobnosti',
      slideOf: 'Zobraziť snímku {n} z {total}',
      viewApp: 'Zobraziť {title}',
      langLabel: 'Jazyk',
      appDesc: {
        'Route Silhouette': 'Táto trasa vás stála pot. Teraz ju noste na zápästí.',
        'Premium Route Silhouette': 'Vaša trasa si zaslúži hlavnú rolu. Štýl vyberáte vy.',
        'Time Across The Galaxy': 'Koľko je hodín v ďalekej, predalekej galaxii? Čítajte v tamojšom jazyku.',
        'Solve for X': 'Zistiť čas bolo príliš ľahké. Najprv vyriešte rovnicu.',
        'Dynamic Hours': 'Celý deň vám prejde po zápästí, hodinu po hodine.',
        'Football Matches': 'Uviazli ste na porade? Skóre svojho tímu máte na zápästí.',
        'Volty': 'Keď batéria klesá, Volty trpí s ňou. Dobre sa o neho starajte.',
        'Discomfort': 'Na týchto hodinkách niečo nesedí. Veľa šťastia pri ignorovaní.',
        'Demotivation': 'Toxický vzťah priamo na zápästí. A zajtra sa zase vrátite.',
        'Cutout': 'Hodinky, ktoré vyzerajú ako stroj, a celý váš deň na očiach.',
        'Meridian': 'Pre tých, čo žijú tu, ale srdcom sú v inom časovom pásme.',
        'Nightfield': 'Zotmelo sa? Teraz je jeho čas zažiariť.',
        'Backsweep': 'Ručičky vyrazia, vrátia sa a ukradnú si celú šou.',
        'Sunwell': 'Vezmite si východ slnka na ktorúkoľvek hodinu dňa.',
        'Live Predictor Premium': 'Zistite, ako sa preteky skončia, kým sa koniec ešte dá zmeniť.',
        'Live Time Predictor': 'Padne dnes rekord? Zistite to ešte pred cieľom.',
        'Pacer Data Field': 'Pomalý štart? Tempo a rýchlosť sa naživo upravujú, aby ste splnili cieľ.',
        'Split Pacer Pro': 'Strata v kopci? Tempo úseku sa naživo upraví, aby ste ju dohnali.',
        'Live Pace Speed Calculator': 'Až päť cieľov. Tempo každého sa mení naživo podľa toho, čo máte za sebou.',
        'Tracker Data Field': 'Vaši fanúšikovia idú s vami, aj keď zostanú doma.'
      },
      momentumTags: {
        trending: '🔥 Tento týždeň v kurze',
        popular: '🏆 Obľúbené a hojne používané',
        consistent: '💪 Aktívne používané',
        discovered: '📈 Novoobjavené'
      },
      tooltips: {
        trending: {
          title: '🔥 Tento týždeň v kurze',
          message: 'Mnoho športovcov si túto aplikáciu nedávno vybralo, takže patrí k najaktívnejším voľbám tohto týždňa.',
          note: 'Podľa čerstvých týždenných inštalácií.'
        },
        popular: {
          title: '🏆 Obľúbené a hojne používané',
          message: 'Táto aplikácia má veľkú dlhodobú základňu a silné týždenné využitie medzi športovcami.',
          note: 'Zohľadňuje celkové inštalácie aj aktívnych športovcov.'
        },
        consistent: {
          title: '💪 Aktívne používané',
          message: 'Tento týždeň aplikáciu používa solídna skupina športovcov.',
          note: 'Podľa aktívnych používateľov za posledných 7 dní.'
        },
        discovered: {
          title: '📈 Novoobjavené',
          message: 'Získava nové inštalácie za posledných 7 dní.',
          note: 'Podľa nedávnych inštalácií.'
        }
      },
      metrics: {
        totalDownloads: 'Celkom stiahnutí:',
        installs7d: 'Inštalácie (7 dní):',
        activeUsers: 'Aktívni používatelia (7 dní):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — skúšobná verzia zdarma' },
        new:      { badge: { emoji: '✨', word: 'Novinka', class: 'fresh'     }, headline: '✨ Práve vydané' },
        installs: { badge: { emoji: '🔥', word: 'V kurze', class: 'trending'  }, headline: '🔥 Obľúbené tento týždeň' },
        total:    { badge: { emoji: '🏆', word: 'Obľúbené', class: 'popular'   }, headline: '🏆 Obľúbenec všetkých čias' },
        users:    { badge: { emoji: '💪', word: 'Stálica', class: 'consistent'}, headline: '💪 Športovci ju stále používajú' },
        spotlight:{ badge: { emoji: '⭐', word: 'Odporúčané', class: 'trending'  }, headline: '⭐ Veľa inštalácií za týždeň' },
        topDataField: { badge: { emoji: '📊', word: 'Obľúbené', class: 'popular' }, headline: '📊 Obľúbené dátové pole' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Obľúbený', class: 'popular' }, headline: '⌚ Obľúbený ciferník' }
      }
    },

    sl: {
      headerSubtitle: 'Razvija M. Mendelson',
      navFeatured: 'Izpostavljeno',
      navDataFields: 'Podatkovna polja',
      navWatchFaces: 'Številčnice',
      navContact: 'Stik',
      navTracker: 'Sledenje v živo',
      navRun: 'Koledar tekov',
      searchPlaceholder: 'Išči aplikacije…',
      featuredDesc: 'Sveže izbire in priljubljene aplikacije — posodobljeno s statistiko v živo.',
      dataFieldsDesc: 'Orodja za tempo, napovedi in sledenje v živo.',
      watchFacesDesc: 'Ustvarjalne številčnice z izrazitimi vizualnimi zasnovami.',
      trackerWebDesc: 'Spremljajte športnike v realnem času z Garmin LiveTrack: pot v živo, meritve in vaša lokacija na zemljevidu. En dotik in Google Zemljevidi vas pripeljejo do športnika.',
      trackerWebBtn: 'Odpri sledenje →',
      runWebDesc: 'Poiščite svoje naslednje teke na enem mestu.',
      runWebBtn: 'Odpri koledar →',
      contactTitle: 'Stik',
      contactText: 'Vprašanja, povratne informacije ali ideje za funkcije? Z veseljem vam odgovorim.',
      contactBtn: 'Pošlji e-pošto',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'BREZPLAČNI PREIZKUS',
      freeBadge: 'BREZPLAČNO',
      moreVersions: 'Več različic ▾',
      liteVersion: 'Različica Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Različica v miljah',
      pairLink: 'Poveži uro s Stravo',
      pairTeams: 'Izberi ekipe',
      howTo: 'Navodila za uporabo',
      faq: 'Pogosta vprašanja',
      searchNone: 'Ni aplikacije s tem imenom.',
      pairHint: 'Koda na uri? Vnesite jo tukaj:',
      payAlt: 'Brezplačni preizkus in drugi načini plačila spodaj',
      carouselPrev: 'Prejšnja izpostavljena aplikacija',
      carouselNext: 'Naslednja izpostavljena aplikacija',
      seeDetails: 'Podrobnosti',
      slideOf: 'Pokaži diapozitiv {n} od {total}',
      viewApp: 'Odpri {title}',
      langLabel: 'Jezik',
      appDesc: {
        'Route Silhouette': 'Za to traso ste se pošteno prepotili. Zdaj jo nosite na zapestju.',
        'Premium Route Silhouette': 'Vaša trasa si zasluži glavno vlogo. Slog izberete vi.',
        'Time Across The Galaxy': 'Koliko je ura v galaksiji daleč, daleč stran? Berite v njihovem jeziku.',
        'Solve for X': 'Pogledati na uro je bilo prelahko. Najprej rešite enačbo.',
        'Dynamic Hours': 'Ves dan potuje čez vaše zapestje, uro za uro.',
        'Football Matches': 'Obtičali ste na sestanku? Rezultat vaše ekipe je na zapestju.',
        'Volty': 'Ko baterija pada, Volty trpi z njo. Dobro pazite nanj.',
        'Discomfort': 'S to uro je nekaj narobe. Srečno pri ignoriranju.',
        'Demotivation': 'Toksično razmerje, kar na zapestju. In jutri se boste vrnili.',
        'Cutout': 'Ura, ki je videti kot stroj, in ves vaš dan na očeh.',
        'Meridian': 'Za tiste, ki živijo tukaj, srce pa imajo v drugem časovnem pasu.',
        'Nightfield': 'Se je stemnilo? Zdaj je njegov čas, da zasije.',
        'Backsweep': 'Kazalci gredo, se vrnejo in ukradejo vso pozornost.',
        'Sunwell': 'Vzemite sončni vzhod s seboj ob kateri koli uri dneva.',
        'Live Predictor Premium': 'Izvedite, kako se bo tekma končala, dokler konec še lahko spremenite.',
        'Live Time Predictor': 'Bo danes padel rekord? Izvedite še pred ciljem.',
        'Pacer Data Field': 'Počasen začetek? Tempo in hitrost se v živo prilagajata vašemu cilju.',
        'Split Pacer Pro': 'Zaostanek v klancu? Tempo odseka se v živo prilagodi, da ga nadoknadite.',
        'Live Pace Speed Calculator': 'Do pet ciljev. Tempo za vsakega se spreminja v živo glede na pretečeno.',
        'Tracker Data Field': 'Vaši navijači gredo z vami, tudi ko ostanejo doma.'
      },
      momentumTags: {
        trending: '🔥 Priljubljeno ta teden',
        popular: '🏆 Priljubljeno in razširjeno',
        consistent: '💪 Aktivno v uporabi',
        discovered: '📈 Na novo odkrito'
      },
      tooltips: {
        trending: {
          title: '🔥 Priljubljeno ta teden',
          message: 'Veliko športnikov je nedavno izbralo to aplikacijo, zato je ena najbolj dejavnih izbir ta teden.',
          note: 'Na podlagi svežih tedenskih namestitev.'
        },
        popular: {
          title: '🏆 Priljubljeno in razširjeno',
          message: 'Ta aplikacija ima veliko dolgoletno občinstvo in močno tedensko uporabo med športniki.',
          note: 'Upošteva skupne namestitve in dejavne športnike.'
        },
        consistent: {
          title: '💪 Aktivno v uporabi',
          message: 'Ta teden aplikacijo uporablja lepa skupina športnikov.',
          note: 'Na podlagi dejavnih uporabnikov v zadnjih 7 dneh.'
        },
        discovered: {
          title: '📈 Na novo odkrito',
          message: 'Pridobiva nove namestitve v zadnjih 7 dneh.',
          note: 'Na podlagi nedavnih namestitev.'
        }
      },
      metrics: {
        totalDownloads: 'Skupaj prenosov:',
        installs7d: 'Namestitve (7 dni):',
        activeUsers: 'Dejavni uporabniki (7 dni):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — brezplačni preizkus' },
        new:      { badge: { emoji: '✨', word: 'Novo', class: 'fresh'     }, headline: '✨ Pravkar izdano' },
        installs: { badge: { emoji: '🔥', word: 'Vroče', class: 'trending'  }, headline: '🔥 Priljubljeno ta teden' },
        total:    { badge: { emoji: '🏆', word: 'Priljubljeno', class: 'popular'   }, headline: '🏆 Večni favorit' },
        users:    { badge: { emoji: '💪', word: 'Stalno', class: 'consistent'}, headline: '💪 Športniki jo še naprej uporabljajo' },
        spotlight:{ badge: { emoji: '⭐', word: 'Izpostavljeno', class: 'trending'  }, headline: '⭐ Veliko namestitev na teden' },
        topDataField: { badge: { emoji: '📊', word: 'Priljubljeno', class: 'popular' }, headline: '📊 Priljubljeno podatkovno polje' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Priljubljena', class: 'popular' }, headline: '⌚ Priljubljena številčnica' }
      }
    },
    hr: {
      headerSubtitle: 'Razvija M. Mendelson',
      navFeatured: 'Istaknuto',
      navDataFields: 'Podatkovna polja',
      navWatchFaces: 'Brojčanici',
      navContact: 'Kontakt',
      navTracker: 'Praćenje uživo',
      navRun: 'Kalendar utrka',
      searchPlaceholder: 'Traži aplikacije…',
      featuredDesc: 'Svježi odabiri i omiljene aplikacije — ažurirano prema statistici uživo.',
      dataFieldsDesc: 'Alati za tempo, predviđanje i praćenje uživo.',
      watchFacesDesc: 'Kreativni brojčanici s izrazitim vizualnim konceptima.',
      trackerWebDesc: 'Pratite sportaše u stvarnom vremenu uz Garmin LiveTrack: ruta uživo, metrike i vaša lokacija na karti. Jednim dodirom Google karte vode vas do sportaša.',
      trackerWebBtn: 'Otvori praćenje →',
      runWebDesc: 'Pronađite svoje sljedeće utrke na jednom mjestu.',
      runWebBtn: 'Otvori kalendar →',
      contactTitle: 'Kontakt',
      contactText: 'Pitanja, povratne informacije ili ideje za značajke? Rado ću vas čuti.',
      contactBtn: 'Pošalji e-poruku',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'BESPLATNA PROBA',
      freeBadge: 'BESPLATNO',
      moreVersions: 'Više verzija ▾',
      liteVersion: 'Lite verzija',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Verzija u miljama',
      pairLink: 'Poveži sat sa Stravom',
      pairTeams: 'Odaberi momčadi',
      howTo: 'Kako se koristi',
      faq: 'Česta pitanja',
      searchNone: 'Nema aplikacije s tim nazivom.',
      pairHint: 'Kod na satu? Unesite ga ovdje:',
      payAlt: 'Besplatna proba i drugi načini plaćanja u nastavku',
      carouselPrev: 'Prethodna istaknuta aplikacija',
      carouselNext: 'Sljedeća istaknuta aplikacija',
      seeDetails: 'Pogledaj detalje',
      slideOf: 'Prikaži slajd {n} od {total}',
      viewApp: 'Pogledaj {title}',
      langLabel: 'Jezik',
      appDesc: {
        'Route Silhouette': 'Oznojili ste se za ovu rutu. Sada je pokažite na zapešću.',
        'Premium Route Silhouette': 'Vaša ruta zaslužuje glavnu ulogu. Stil birate vi.',
        'Time Across The Galaxy': 'Koliko je sati u dalekoj, dalekoj galaksiji? Čitajte na njihovom jeziku.',
        'Solve for X': 'Gledanje na sat postalo je prelako. Prvo riješite jednadžbu.',
        'Dynamic Hours': 'Cijeli dan prolazi vašim zapešćem, sat po sat.',
        'Football Matches': 'Zapeli ste na sastanku? Rezultat vaše momčadi je na zapešću.',
        'Volty': 'Kad baterija pada, Volty pati s njom. Dobro pazite na njega.',
        'Discomfort': 'S ovim satom nešto nije u redu. Sretno s ignoriranjem.',
        'Demotivation': 'Toksična veza, ravno na zapešću. A sutra ćete se vratiti.',
        'Cutout': 'Sat koji izgleda kao stroj i cijeli vaš dan na vidiku.',
        'Meridian': 'Za one koji žive ovdje, a srce im je u drugoj vremenskoj zoni.',
        'Nightfield': 'Pao je mrak? Vrijeme je da zasja.',
        'Backsweep': 'Kazaljke idu, vraćaju se i kradu predstavu.',
        'Sunwell': 'Ponesite izlazak sunca u bilo koje doba dana.',
        'Live Predictor Premium': 'Saznajte kako će utrka završiti dok još možete promijeniti kraj.',
        'Live Time Predictor': 'Hoće li danas pasti rekord? Saznajte prije cilja.',
        'Pacer Data Field': 'Spor početak? Tempo i brzina uživo se prilagođavaju vašem cilju.',
        'Split Pacer Pro': 'Zaostatak na usponu? Tempo dionice uživo se prilagođava da ga nadoknadite.',
        'Live Pace Speed Calculator': 'Do pet ciljeva. Tempo za svaki mijenja se uživo prema već pretrčanom.',
        'Tracker Data Field': 'Vaši navijači idu s vama, čak i kad ostanu kod kuće.'
      },
      momentumTags: {
        trending: '🔥 Popularno ovaj tjedan',
        popular: '🏆 Popularno i široko korišteno',
        consistent: '💪 Aktivno korišteno',
        discovered: '📈 Novootkriveno'
      },
      tooltips: {
        trending: {
          title: '🔥 Popularno ovaj tjedan',
          message: 'Mnogi sportaši nedavno su odabrali ovu aplikaciju, pa je jedan od najaktivnijih izbora ovog tjedna.',
          note: 'Na temelju svježih tjednih instalacija.'
        },
        popular: {
          title: '🏆 Popularno i široko korišteno',
          message: 'Ova aplikacija ima veliku dugogodišnju publiku i snažnu tjednu upotrebu među sportašima.',
          note: 'Uzima u obzir ukupne instalacije i aktivne sportaše.'
        },
        consistent: {
          title: '💪 Aktivno korišteno',
          message: 'Solidna skupina sportaša koristi ovu aplikaciju ovaj tjedan.',
          note: 'Na temelju aktivnih korisnika u zadnjih 7 dana.'
        },
        discovered: {
          title: '📈 Novootkriveno',
          message: 'Bilježi nove instalacije u zadnjih 7 dana.',
          note: 'Na temelju nedavnih instalacija.'
        }
      },
      metrics: {
        totalDownloads: 'Ukupno preuzimanja:',
        installs7d: 'Instalacije (7 dana):',
        activeUsers: 'Aktivni korisnici (7 dana):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — besplatna proba' },
        new:      { badge: { emoji: '✨', word: 'Novo', class: 'fresh'     }, headline: '✨ Upravo objavljeno' },
        installs: { badge: { emoji: '🔥', word: 'U trendu', class: 'trending'  }, headline: '🔥 Popularno ovaj tjedan' },
        total:    { badge: { emoji: '🏆', word: 'Popularno', class: 'popular'   }, headline: '🏆 Omiljeno svih vremena' },
        users:    { badge: { emoji: '💪', word: 'Postojano', class: 'consistent'}, headline: '💪 Sportaši je i dalje koriste' },
        spotlight:{ badge: { emoji: '⭐', word: 'Istaknuto', class: 'trending'  }, headline: '⭐ Puno tjednih instalacija' },
        topDataField: { badge: { emoji: '📊', word: 'Omiljeno', class: 'popular' }, headline: '📊 Omiljeno podatkovno polje' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Omiljeni', class: 'popular' }, headline: '⌚ Omiljeni brojčanik' }
      }
    },

    hu: {
      headerSubtitle: 'Fejlesztő: M. Mendelson',
      navFeatured: 'Kiemelt',
      navDataFields: 'Adatmezők',
      navWatchFaces: 'Óralapok',
      navContact: 'Kapcsolat',
      navTracker: 'Élő követés',
      navRun: 'Versenynaptár',
      searchPlaceholder: 'Alkalmazások keresése…',
      featuredDesc: 'Friss ajánlatok és közönségkedvencek — élő statisztikák alapján frissítve.',
      dataFieldsDesc: 'Teljesítményeszközök tempóhoz, előrejelzéshez és élő követéshez.',
      watchFacesDesc: 'Kreatív óralapok egyedi vizuális koncepciókkal.',
      trackerWebDesc: 'Kövesd a sportolókat valós időben a Garmin LiveTrackkel: élő útvonal, adatok és a saját helyzeted a térképen. Egy koppintás, és a Google Térkép elvezet a sportolóhoz.',
      trackerWebBtn: 'Követés megnyitása →',
      runWebDesc: 'Találd meg a következő versenyeidet egy helyen.',
      runWebBtn: 'Naptár megnyitása →',
      contactTitle: 'Kapcsolat',
      contactText: 'Kérdésed, visszajelzésed vagy ötleted van? Örömmel hallok felőled.',
      contactBtn: 'E-mail küldése',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'INGYENES PRÓBA',
      freeBadge: 'INGYENES',
      moreVersions: 'További verziók ▾',
      liteVersion: 'Lite verzió',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Mérföldes verzió',
      pairLink: 'Óra összekapcsolása a Stravával',
      pairTeams: 'Csapatok kiválasztása',
      howTo: 'Használati útmutató',
      faq: 'Gyakori kérdések',
      searchNone: 'Nincs ilyen nevű alkalmazás.',
      pairHint: 'Kód az órán? Itt add meg:',
      payAlt: 'Ingyenes próba és további fizetési módok lent',
      carouselPrev: 'Előző kiemelt alkalmazás',
      carouselNext: 'Következő kiemelt alkalmazás',
      seeDetails: 'Részletek',
      slideOf: '{n}. dia a(z) {total} közül',
      viewApp: '{title} megtekintése',
      langLabel: 'Nyelv',
      appDesc: {
        'Route Silhouette': 'Megizzadtál ezért az útvonalért. Most viseld a csuklódon.',
        'Premium Route Silhouette': 'Az útvonalad főszerepet érdemel. A stílust te választod.',
        'Time Across The Galaxy': 'Hány óra van egy messzi-messzi galaxisban? Olvasd le az ottani nyelven.',
        'Solve for X': 'Túl könnyű lett megnézni az időt. Előbb oldd meg az egyenletet.',
        'Dynamic Hours': 'Az egész napod átvonul a csuklódon, óráról órára.',
        'Football Matches': 'Értekezleten ragadtál? A csapatod eredménye ott van a csuklódon.',
        'Volty': 'Ha merül az akku, Volty is szenved. Vigyázz rá.',
        'Discomfort': 'Valami nem stimmel ezzel az órával. Próbáld csak figyelmen kívül hagyni.',
        'Demotivation': 'Mérgező kapcsolat, egyenesen a csuklódon. És holnap úgyis visszajössz.',
        'Cutout': 'Gépnek is beillő óra, és az egész napod szem előtt.',
        'Meridian': 'Azoknak, akik itt élnek, de a szívük egy másik időzónában dobog.',
        'Nightfield': 'Besötétedett? Most jön az ő ideje ragyogni.',
        'Backsweep': 'A mutatók kilendülnek, visszatérnek, és ellopják a show-t.',
        'Sunwell': 'Vidd magaddal a napfelkeltét a nap bármely órájában.',
        'Live Predictor Premium': 'Tudd meg, hogyan ér véget a versenyed, amíg még változtathatsz rajta.',
        'Live Time Predictor': 'Ma megdől a rekordod? Tudd meg még a cél előtt.',
        'Pacer Data Field': 'Lassan indultál? A tempó és a sebesség élőben igazodik a célodhoz.',
        'Split Pacer Pro': 'Lassított az emelkedő? A szakasz tempója élőben változik, hogy behozd.',
        'Live Pace Speed Calculator': 'Akár öt cél. Mindegyik tempója élőben változik azzal, amit már lefutottál.',
        'Tracker Data Field': 'A szurkolóid veled tartanak, akkor is, ha otthon maradnak.'
      },
      momentumTags: {
        trending: '🔥 A hét slágere',
        popular: '🏆 Népszerű és széles körben használt',
        consistent: '💪 Aktívan használt',
        discovered: '📈 Frissen felfedezett'
      },
      tooltips: {
        trending: {
          title: '🔥 A hét slágere',
          message: 'Sok sportoló választotta mostanában ezt az alkalmazást, így a hét egyik legaktívabb választása.',
          note: 'Friss heti telepítések alapján.'
        },
        popular: {
          title: '🏆 Népszerű és széles körben használt',
          message: 'Ennek az alkalmazásnak nagy, hosszú távú közönsége van, és a sportolók hetente sokat használják.',
          note: 'Az összes telepítést és az aktív sportolókat is figyelembe veszi.'
        },
        consistent: {
          title: '💪 Aktívan használt',
          message: 'A héten sportolók szép csoportja használja ezt az alkalmazást.',
          note: 'Az elmúlt 7 nap aktív felhasználói alapján.'
        },
        discovered: {
          title: '📈 Frissen felfedezett',
          message: 'Új telepítéseket szerez az elmúlt 7 napban.',
          note: 'A legutóbbi telepítések alapján.'
        }
      },
      metrics: {
        totalDownloads: 'Összes letöltés:',
        installs7d: 'Telepítések (7 nap):',
        activeUsers: 'Aktív felhasználók (7 nap):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — ingyenes próba' },
        new:      { badge: { emoji: '✨', word: 'Új', class: 'fresh'     }, headline: '✨ Most jelent meg' },
        installs: { badge: { emoji: '🔥', word: 'Felkapott', class: 'trending'  }, headline: '🔥 A hét kedvence' },
        total:    { badge: { emoji: '🏆', word: 'Népszerű', class: 'popular'   }, headline: '🏆 Minden idők kedvence' },
        users:    { badge: { emoji: '💪', word: 'Állandó', class: 'consistent'}, headline: '💪 A sportolók továbbra is használják' },
        spotlight:{ badge: { emoji: '⭐', word: 'Kiemelt', class: 'trending'  }, headline: '⭐ Sok heti telepítés' },
        topDataField: { badge: { emoji: '📊', word: 'Kedvenc', class: 'popular' }, headline: '📊 Kedvenc adatmező' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Kedvenc', class: 'popular' }, headline: '⌚ Kedvenc óralap' }
      }
    },

    el: {
      headerSubtitle: 'Ανάπτυξη: M. Mendelson',
      navFeatured: 'Προτεινόμενα',
      navDataFields: 'Πεδία δεδομένων',
      navWatchFaces: 'Προσόψεις ρολογιού',
      navContact: 'Επικοινωνία',
      navTracker: 'Ζωντανή παρακολούθηση',
      navRun: 'Ημερολόγιο αγώνων',
      searchPlaceholder: 'Αναζήτηση εφαρμογών…',
      featuredDesc: 'Νέες επιλογές και αγαπημένα του κοινού — ενημερωμένα με ζωντανά στατιστικά.',
      dataFieldsDesc: 'Εργαλεία απόδοσης για ρυθμό, πρόβλεψη και ζωντανή παρακολούθηση.',
      watchFacesDesc: 'Δημιουργικές προσόψεις με ξεχωριστή οπτική ταυτότητα.',
      trackerWebDesc: 'Παρακολουθήστε αθλητές σε πραγματικό χρόνο με το Garmin LiveTrack: ζωντανή διαδρομή, στατιστικά και η θέση σας στον χάρτη. Με ένα πάτημα, οι Χάρτες Google σάς οδηγούν στον αθλητή.',
      trackerWebBtn: 'Άνοιγμα παρακολούθησης →',
      runWebDesc: 'Βρείτε τους επόμενους αγώνες σας σε ένα μέρος.',
      runWebBtn: 'Άνοιγμα ημερολογίου →',
      contactTitle: 'Επικοινωνία',
      contactText: 'Ερωτήσεις, σχόλια ή ιδέες για λειτουργίες; Θα χαρώ να τα ακούσω.',
      contactBtn: 'Αποστολή email',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'ΔΩΡΕΑΝ ΔΟΚΙΜΗ',
      freeBadge: 'ΔΩΡΕΑΝ',
      moreVersions: 'Περισσότερες εκδόσεις ▾',
      liteVersion: 'Έκδοση Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Έκδοση σε μίλια',
      pairLink: 'Σύνδεση ρολογιού με το Strava',
      pairTeams: 'Επιλογή ομάδων',
      howTo: 'Πώς χρησιμοποιείται',
      faq: 'Συχνές ερωτήσεις',
      searchNone: 'Καμία εφαρμογή με αυτό το όνομα.',
      pairHint: 'Κωδικός στο ρολόι; Πληκτρολογήστε τον εδώ:',
      payAlt: 'Δωρεάν δοκιμή και εναλλακτικοί τρόποι πληρωμής παρακάτω',
      carouselPrev: 'Προηγούμενη προτεινόμενη εφαρμογή',
      carouselNext: 'Επόμενη προτεινόμενη εφαρμογή',
      seeDetails: 'Λεπτομέρειες',
      slideOf: 'Εμφάνιση διαφάνειας {n} από {total}',
      viewApp: 'Προβολή {title}',
      langLabel: 'Γλώσσα',
      appDesc: {
        'Route Silhouette': 'Ιδρώσατε για αυτή τη διαδρομή. Τώρα φορέστε την στον καρπό σας.',
        'Premium Route Silhouette': 'Η διαδρομή σας αξίζει τον πρώτο ρόλο. Το στιλ το διαλέγετε εσείς.',
        'Time Across The Galaxy': 'Τι ώρα είναι σε έναν γαλαξία πολύ, πολύ μακριά; Μάθετε στη γλώσσα τους.',
        'Solve for X': 'Το να δείτε την ώρα έγινε πολύ εύκολο. Λύστε πρώτα την εξίσωση.',
        'Dynamic Hours': 'Όλη η μέρα περνά από τον καρπό σας, μία ώρα τη φορά.',
        'Football Matches': 'Κολλήσατε σε σύσκεψη; Το σκορ της ομάδας σας είναι στον καρπό σας.',
        'Volty': 'Όταν πέφτει η μπαταρία, ο Volty υποφέρει μαζί της. Να τον προσέχετε.',
        'Discomfort': 'Κάτι δεν πάει καλά σε αυτό το ρολόι. Καλή τύχη στο να το αγνοήσετε.',
        'Demotivation': 'Μια τοξική σχέση, κατευθείαν στον καρπό σας. Και αύριο θα ξαναγυρίσετε.',
        'Cutout': 'Ένα ρολόι με όψη μηχανής και όλη η μέρα σας μπροστά στα μάτια σας.',
        'Meridian': 'Για όσους ζουν εδώ με την καρδιά σε άλλη ζώνη ώρας.',
        'Nightfield': 'Νύχτωσε; Τώρα είναι η ώρα του να λάμψει.',
        'Backsweep': 'Οι δείκτες πάνε, γυρίζουν και κλέβουν την παράσταση.',
        'Sunwell': 'Πάρτε την ανατολή μαζί σας, όποια ώρα της μέρας κι αν είναι.',
        'Live Predictor Premium': 'Δείτε πώς θα λήξει ο αγώνας, όσο μπορείτε ακόμα να αλλάξετε το τέλος.',
        'Live Time Predictor': 'Θα γίνει ρεκόρ σήμερα; Μάθετέ το πριν τον τερματισμό.',
        'Pacer Data Field': 'Αργό ξεκίνημα; Ρυθμός και ταχύτητα προσαρμόζονται ζωντανά στον στόχο.',
        'Split Pacer Pro': 'Κόψατε στην ανηφόρα; Ο ρυθμός τμήματος αλλάζει ζωντανά για να προλάβετε.',
        'Live Pace Speed Calculator': 'Έως πέντε στόχοι. Ο ρυθμός καθενός αλλάζει ζωντανά με όσα έχετε τρέξει.',
        'Tracker Data Field': 'Οι υποστηρικτές σας έρχονται μαζί, ακόμα κι όταν μένουν σπίτι.'
      },
      momentumTags: {
        trending: '🔥 Δημοφιλές αυτή την εβδομάδα',
        popular: '🏆 Δημοφιλές και ευρέως χρησιμοποιούμενο',
        consistent: '💪 Σε ενεργή χρήση',
        discovered: '📈 Πρόσφατη ανακάλυψη'
      },
      tooltips: {
        trending: {
          title: '🔥 Δημοφιλές αυτή την εβδομάδα',
          message: 'Πολλοί αθλητές επέλεξαν πρόσφατα αυτή την εφαρμογή, καθιστώντας την μία από τις πιο ενεργές επιλογές της εβδομάδας.',
          note: 'Με βάση τις πρόσφατες εβδομαδιαίες εγκαταστάσεις.'
        },
        popular: {
          title: '🏆 Δημοφιλές και ευρέως χρησιμοποιούμενο',
          message: 'Αυτή η εφαρμογή έχει μεγάλο σταθερό κοινό και έντονη εβδομαδιαία χρήση από αθλητές.',
          note: 'Αντικατοπτρίζει τόσο τις συνολικές εγκαταστάσεις όσο και τους ενεργούς αθλητές.'
        },
        consistent: {
          title: '💪 Σε ενεργή χρήση',
          message: 'Μια σταθερή ομάδα αθλητών χρησιμοποιεί αυτή την εφαρμογή αυτή την εβδομάδα.',
          note: 'Με βάση τους ενεργούς χρήστες των τελευταίων 7 ημερών.'
        },
        discovered: {
          title: '📈 Πρόσφατη ανακάλυψη',
          message: 'Κερδίζει νέες εγκαταστάσεις τις τελευταίες 7 ημέρες.',
          note: 'Με βάση τις πρόσφατες εγκαταστάσεις.'
        }
      },
      metrics: {
        totalDownloads: 'Συνολικές λήψεις:',
        installs7d: 'Εγκαταστάσεις (7 ημέρες):',
        activeUsers: 'Ενεργοί χρήστες (7 ημέρες):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — δωρεάν δοκιμή' },
        new:      { badge: { emoji: '✨', word: 'Νέο', class: 'fresh'     }, headline: '✨ Μόλις κυκλοφόρησε' },
        installs: { badge: { emoji: '🔥', word: 'Ανεβαίνει', class: 'trending'  }, headline: '🔥 Δημοφιλές αυτή την εβδομάδα' },
        total:    { badge: { emoji: '🏆', word: 'Δημοφιλές', class: 'popular'   }, headline: '🏆 Διαχρονικό αγαπημένο' },
        users:    { badge: { emoji: '💪', word: 'Σταθερό', class: 'consistent'}, headline: '💪 Οι αθλητές συνεχίζουν να το χρησιμοποιούν' },
        spotlight:{ badge: { emoji: '⭐', word: 'Προτεινόμενο', class: 'trending'  }, headline: '⭐ Πολλές εγκαταστάσεις την εβδομάδα' },
        topDataField: { badge: { emoji: '📊', word: 'Αγαπημένο', class: 'popular' }, headline: '📊 Αγαπημένο πεδίο δεδομένων' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Αγαπημένη', class: 'popular' }, headline: '⌚ Αγαπημένη πρόσοψη' }
      }
    },

    da: {
      headerSubtitle: 'Udviklet af M. Mendelson',
      navFeatured: 'Udvalgte',
      navDataFields: 'Datafelter',
      navWatchFaces: 'Urskiver',
      navContact: 'Kontakt',
      navTracker: 'Live-sporing',
      navRun: 'Løbskalender',
      searchPlaceholder: 'Søg efter apps…',
      featuredDesc: 'Friske valg og publikumsfavoritter — opdateret med live-statistik.',
      dataFieldsDesc: 'Præstationsværktøjer til tempo, forudsigelse og live-sporing.',
      watchFacesDesc: 'Kreative urskiver med markante visuelle koncepter.',
      trackerWebDesc: 'Følg atleter i realtid med Garmin LiveTrack: live-rute, målinger og din placering på kortet. Ét tryk, og Google Maps fører dig hen til atleten.',
      trackerWebBtn: 'Åbn sporing →',
      runWebDesc: 'Find dine næste løb ét sted.',
      runWebBtn: 'Åbn kalenderen →',
      contactTitle: 'Kontakt',
      contactText: 'Spørgsmål, feedback eller idéer til funktioner? Jeg hører gerne fra dig.',
      contactBtn: 'Send e-mail',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'GRATIS PRØVEPERIODE',
      freeBadge: 'GRATIS',
      moreVersions: 'Flere versioner ▾',
      liteVersion: 'Lite-version',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Version i miles',
      pairLink: 'Forbind uret med Strava',
      pairTeams: 'Vælg dine hold',
      howTo: 'Sådan bruger du det',
      faq: 'Ofte stillede spørgsmål',
      searchNone: 'Ingen app med det navn.',
      pairHint: 'Kode på uret? Tast den ind her:',
      payAlt: 'Gratis prøveperiode og andre betalingsmetoder nedenfor',
      carouselPrev: 'Forrige udvalgte app',
      carouselNext: 'Næste udvalgte app',
      seeDetails: 'Se detaljer',
      slideOf: 'Vis slide {n} af {total}',
      viewApp: 'Se {title}',
      langLabel: 'Sprog',
      appDesc: {
        'Route Silhouette': 'Du har svedt for den rute. Nu skal den ses på dit håndled.',
        'Premium Route Silhouette': 'Din rute fortjener hovedrollen. Stilen vælger du selv.',
        'Time Across The Galaxy': 'Hvad er klokken i en galakse langt, langt borte? Læs den på deres sprog.',
        'Solve for X': 'Det blev for nemt at se, hvad klokken er. Løs ligningen først.',
        'Dynamic Hours': 'Hele din dag glider hen over håndleddet, én time ad gangen.',
        'Football Matches': 'Fanget i et møde? Stillingen for dit hold er på håndleddet.',
        'Volty': 'Når batteriet falder, lider Volty med. Pas godt på ham.',
        'Discomfort': 'Der er noget galt med det her ur. Held og lykke med at ignorere det.',
        'Demotivation': 'Et giftigt forhold, lige på håndleddet. Og du kommer igen i morgen.',
        'Cutout': 'Et ur, der ligner en maskine, og hele din dag i ét blik.',
        'Meridian': 'For dig, der bor her med hjertet i en anden tidszone.',
        'Nightfield': 'Er det blevet mørkt? Så er det nu, den skal skinne.',
        'Backsweep': 'Viserne går frem, springer tilbage og stjæler billedet.',
        'Sunwell': 'Tag solopgangen med dig, når som helst på dagen.',
        'Live Predictor Premium': 'Se, hvordan løbet ender, mens du stadig kan ændre slutningen.',
        'Live Time Predictor': 'Bliver det rekord i dag? Find ud af det før målstregen.',
        'Pacer Data Field': 'Startede du for langsomt? Tempo og fart justeres live, så du når dit mål.',
        'Split Pacer Pro': 'Tabt tid på bakken? Etapens tempo justeres live, så du henter den ind.',
        'Live Pace Speed Calculator': 'Op til fem mål. Tempoet for hvert ændrer sig live efter det, du har løbet.',
        'Tracker Data Field': 'Dine fans er med, også når de bliver hjemme.'
      },
      momentumTags: {
        trending: '🔥 Populær i denne uge',
        popular: '🏆 Populær og udbredt',
        consistent: '💪 Aktivt brugt',
        discovered: '📈 Nyopdaget'
      },
      tooltips: {
        trending: {
          title: '🔥 Populær i denne uge',
          message: 'Mange atleter har valgt denne app for nylig, så den er et af ugens mest aktive valg.',
          note: 'Baseret på nye ugentlige installationer.'
        },
        popular: {
          title: '🏆 Populær og udbredt',
          message: 'Denne app har et stort, fast publikum og høj ugentlig brug blandt atleter.',
          note: 'Afspejler både samlede installationer og aktive atleter.'
        },
        consistent: {
          title: '💪 Aktivt brugt',
          message: 'En solid gruppe atleter bruger denne app i denne uge.',
          note: 'Baseret på aktive brugere de seneste 7 dage.'
        },
        discovered: {
          title: '📈 Nyopdaget',
          message: 'Får nye installationer de seneste 7 dage.',
          note: 'Baseret på nylige installationer.'
        }
      },
      metrics: {
        totalDownloads: 'Downloads i alt:',
        installs7d: 'Installationer (7 dage):',
        activeUsers: 'Aktive brugere (7 dage):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — gratis prøveperiode' },
        new:      { badge: { emoji: '✨', word: 'Ny', class: 'fresh'     }, headline: '✨ Lige udgivet' },
        installs: { badge: { emoji: '🔥', word: 'Populær nu', class: 'trending'  }, headline: '🔥 Populær i denne uge' },
        total:    { badge: { emoji: '🏆', word: 'Populær', class: 'popular'   }, headline: '🏆 Alle tiders favorit' },
        users:    { badge: { emoji: '💪', word: 'Stabil', class: 'consistent'}, headline: '💪 Atleterne bliver ved med at bruge den' },
        spotlight:{ badge: { emoji: '⭐', word: 'Udvalgt', class: 'trending'  }, headline: '⭐ Mange ugentlige installationer' },
        topDataField: { badge: { emoji: '📊', word: 'Favorit', class: 'popular' }, headline: '📊 Foretrukket datafelt' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favorit', class: 'popular' }, headline: '⌚ Foretrukken urskive' }
      }
    },

    nb: {
      headerSubtitle: 'Utviklet av M. Mendelson',
      navFeatured: 'Utvalgte',
      navDataFields: 'Datafelt',
      navWatchFaces: 'Urskiver',
      navContact: 'Kontakt',
      navTracker: 'Live-sporing',
      navRun: 'Løpskalender',
      searchPlaceholder: 'Søk etter apper…',
      featuredDesc: 'Ferske valg og publikumsfavoritter — oppdatert med live-statistikk.',
      dataFieldsDesc: 'Prestasjonsverktøy for tempo, prognoser og live-sporing.',
      watchFacesDesc: 'Kreative urskiver med tydelige visuelle konsepter.',
      trackerWebDesc: 'Følg utøvere i sanntid med Garmin LiveTrack: live-rute, målinger og din posisjon på kartet. Ett trykk, så viser Google Maps vei til utøveren.',
      trackerWebBtn: 'Åpne sporing →',
      runWebDesc: 'Finn de neste løpene dine på ett sted.',
      runWebBtn: 'Åpne kalenderen →',
      contactTitle: 'Kontakt',
      contactText: 'Spørsmål, tilbakemeldinger eller ideer til funksjoner? Jeg hører gjerne fra deg.',
      contactBtn: 'Send e-post',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'GRATIS PRØVEPERIODE',
      freeBadge: 'GRATIS',
      moreVersions: 'Flere versjoner ▾',
      liteVersion: 'Lite-versjon',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Versjon i miles',
      pairLink: 'Koble klokken til Strava',
      pairTeams: 'Velg lagene dine',
      howTo: 'Slik bruker du det',
      faq: 'Ofte stilte spørsmål',
      searchNone: 'Ingen app med det navnet.',
      pairHint: 'Kode på klokken? Skriv den inn her:',
      payAlt: 'Gratis prøveperiode og andre betalingsmåter nedenfor',
      carouselPrev: 'Forrige utvalgte app',
      carouselNext: 'Neste utvalgte app',
      seeDetails: 'Se detaljer',
      slideOf: 'Vis lysbilde {n} av {total}',
      viewApp: 'Se {title}',
      langLabel: 'Språk',
      appDesc: {
        'Route Silhouette': 'Du svettet for denne ruten. Nå kan du vise den fram på håndleddet.',
        'Premium Route Silhouette': 'Ruten din fortjener hovedrollen. Stilen velger du selv.',
        'Time Across The Galaxy': 'Hva er klokken i en galakse langt, langt borte? Les den på språket der.',
        'Solve for X': 'Det ble for lett å se hva klokken er. Løs ligningen først.',
        'Dynamic Hours': 'Hele dagen glir over håndleddet ditt, én time om gangen.',
        'Football Matches': 'Fanget i et møte? Stillingen for laget ditt er på håndleddet.',
        'Volty': 'Når batteriet synker, lider Volty med det. Ta godt vare på ham.',
        'Discomfort': 'Noe er galt med denne klokken. Lykke til med å overse det.',
        'Demotivation': 'Et giftig forhold, rett på håndleddet. Og du kommer tilbake i morgen.',
        'Cutout': 'En klokke som ser ut som en maskin, og hele dagen din i ett blikk.',
        'Meridian': 'For deg som bor her med hjertet i en annen tidssone.',
        'Nightfield': 'Har det blitt mørkt? Da er det dens tur til å skinne.',
        'Backsweep': 'Viserne går, kommer tilbake og stjeler showet.',
        'Sunwell': 'Ta med deg soloppgangen, når som helst på dagen.',
        'Live Predictor Premium': 'Se hvordan løpet ender mens du fortsatt kan endre slutten.',
        'Live Time Predictor': 'Blir det rekord i dag? Finn det ut før målstreken.',
        'Pacer Data Field': 'Startet du for sakte? Tempo og fart justeres live så du når målet.',
        'Split Pacer Pro': 'Tapt tid i bakken? Etappens tempo justeres live så du tar den igjen.',
        'Live Pace Speed Calculator': 'Opptil fem mål. Tempoet for hvert endres live etter det du har løpt.',
        'Tracker Data Field': 'Heiagjengen din er med, også når de blir hjemme.'
      },
      momentumTags: {
        trending: '🔥 Populær denne uken',
        popular: '🏆 Populær og mye brukt',
        consistent: '💪 Aktivt i bruk',
        discovered: '📈 Nyoppdaget'
      },
      tooltips: {
        trending: {
          title: '🔥 Populær denne uken',
          message: 'Mange utøvere har valgt denne appen nylig, så den er et av ukens mest aktive valg.',
          note: 'Basert på ferske ukentlige installasjoner.'
        },
        popular: {
          title: '🏆 Populær og mye brukt',
          message: 'Denne appen har et stort, fast publikum og høy ukentlig bruk blant utøvere.',
          note: 'Gjenspeiler både totale installasjoner og aktive utøvere.'
        },
        consistent: {
          title: '💪 Aktivt i bruk',
          message: 'En solid gruppe utøvere bruker denne appen denne uken.',
          note: 'Basert på aktive brukere de siste 7 dagene.'
        },
        discovered: {
          title: '📈 Nyoppdaget',
          message: 'Får nye installasjoner de siste 7 dagene.',
          note: 'Basert på nylige installasjoner.'
        }
      },
      metrics: {
        totalDownloads: 'Nedlastinger totalt:',
        installs7d: 'Installasjoner (7 dager):',
        activeUsers: 'Aktive brukere (7 dager):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — gratis prøveperiode' },
        new:      { badge: { emoji: '✨', word: 'Ny', class: 'fresh'     }, headline: '✨ Nettopp lansert' },
        installs: { badge: { emoji: '🔥', word: 'Populær nå', class: 'trending'  }, headline: '🔥 Populær denne uken' },
        total:    { badge: { emoji: '🏆', word: 'Populær', class: 'popular'   }, headline: '🏆 Tidenes favoritt' },
        users:    { badge: { emoji: '💪', word: 'Stabil', class: 'consistent'}, headline: '💪 Utøverne fortsetter å bruke den' },
        spotlight:{ badge: { emoji: '⭐', word: 'Utvalgt', class: 'trending'  }, headline: '⭐ Mange ukentlige installasjoner' },
        topDataField: { badge: { emoji: '📊', word: 'Favoritt', class: 'popular' }, headline: '📊 Favorittdatafelt' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favoritt', class: 'popular' }, headline: '⌚ Favoritturskive' }
      }
    },

    sv: {
      headerSubtitle: 'Utvecklad av M. Mendelson',
      navFeatured: 'Utvalda',
      navDataFields: 'Datafält',
      navWatchFaces: 'Urtavlor',
      navContact: 'Kontakt',
      navTracker: 'Livespårning',
      navRun: 'Loppkalender',
      searchPlaceholder: 'Sök appar…',
      featuredDesc: 'Färska val och publikfavoriter — uppdaterade med livestatistik.',
      dataFieldsDesc: 'Prestationsverktyg för tempo, prognoser och livespårning.',
      watchFacesDesc: 'Kreativa urtavlor med tydliga visuella koncept.',
      trackerWebDesc: 'Följ idrottare i realtid med Garmin LiveTrack: liverutt, mätvärden och din position på kartan. Ett tryck, så visar Google Maps vägen till idrottaren.',
      trackerWebBtn: 'Öppna spårning →',
      runWebDesc: 'Hitta dina nästa lopp på ett ställe.',
      runWebBtn: 'Öppna kalendern →',
      contactTitle: 'Kontakt',
      contactText: 'Frågor, feedback eller idéer på funktioner? Jag hör gärna av dig.',
      contactBtn: 'Skicka e-post',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'GRATIS PROVPERIOD',
      freeBadge: 'GRATIS',
      moreVersions: 'Fler versioner ▾',
      liteVersion: 'Lite-version',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Version i miles',
      pairLink: 'Koppla klockan till Strava',
      pairTeams: 'Välj dina lag',
      howTo: 'Så använder du det',
      faq: 'Vanliga frågor',
      searchNone: 'Ingen app med det namnet.',
      pairHint: 'Kod på klockan? Skriv in koden här:',
      payAlt: 'Gratis provperiod och andra betalsätt nedan',
      carouselPrev: 'Föregående utvald app',
      carouselNext: 'Nästa utvalda app',
      seeDetails: 'Visa detaljer',
      slideOf: 'Visa bild {n} av {total}',
      viewApp: 'Visa {title}',
      langLabel: 'Språk',
      appDesc: {
        'Route Silhouette': 'Du har svettats för den här rutten. Bär den nu på handleden.',
        'Premium Route Silhouette': 'Din rutt förtjänar huvudrollen. Stilen väljer du själv.',
        'Time Across The Galaxy': 'Vad är klockan i en galax långt, långt borta? Läs den på deras språk.',
        'Solve for X': 'Det blev för lätt att se vad klockan är. Lös ekvationen först.',
        'Dynamic Hours': 'Hela dagen passerar över din handled, en timme i taget.',
        'Football Matches': 'Fast i ett möte? Ställningen i ditt lags match finns på handleden.',
        'Volty': 'När batteriet sjunker lider Volty med det. Ta väl hand om honom.',
        'Discomfort': 'Något är fel på den här klockan. Lycka till med att ignorera det.',
        'Demotivation': 'En giftig relation, direkt på handleden. Och i morgon är du tillbaka.',
        'Cutout': 'En klocka som ser ut som en maskin, med hela din dag i en blick.',
        'Meridian': 'För dig som bor här med hjärtat i en annan tidszon.',
        'Nightfield': 'Har det blivit mörkt? Då är det dags för den att glänsa.',
        'Backsweep': 'Visarna går, kommer tillbaka och stjäl showen.',
        'Sunwell': 'Ta med dig soluppgången, när som helst på dagen.',
        'Live Predictor Premium': 'Se hur loppet slutar medan du fortfarande kan ändra slutet.',
        'Live Time Predictor': 'Blir det rekord i dag? Ta reda på det före mållinjen.',
        'Pacer Data Field': 'Började du långsamt? Tempo och fart justeras live så att du når målet.',
        'Split Pacer Pro': 'Tappat tid i backen? Etappens tempo justeras live så att du tar igen den.',
        'Live Pace Speed Calculator': 'Upp till fem mål. Tempot för varje ändras live efter det du har sprungit.',
        'Tracker Data Field': 'Din hejarklack är med, även när den stannar hemma.'
      },
      momentumTags: {
        trending: '🔥 Populär den här veckan',
        popular: '🏆 Populär och flitigt använd',
        consistent: '💪 Aktivt använd',
        discovered: '📈 Nyupptäckt'
      },
      tooltips: {
        trending: {
          title: '🔥 Populär den här veckan',
          message: 'Många idrottare har valt den här appen nyligen, så den är ett av veckans mest aktiva val.',
          note: 'Baserat på färska veckoinstallationer.'
        },
        popular: {
          title: '🏆 Populär och flitigt använd',
          message: 'Den här appen har en stor, trogen publik och hög veckoanvändning bland idrottare.',
          note: 'Speglar både totala installationer och aktiva idrottare.'
        },
        consistent: {
          title: '💪 Aktivt använd',
          message: 'En stabil grupp idrottare använder den här appen den här veckan.',
          note: 'Baserat på aktiva användare de senaste 7 dagarna.'
        },
        discovered: {
          title: '📈 Nyupptäckt',
          message: 'Får nya installationer de senaste 7 dagarna.',
          note: 'Baserat på nyliga installationer.'
        }
      },
      metrics: {
        totalDownloads: 'Nedladdningar totalt:',
        installs7d: 'Installationer (7 dagar):',
        activeUsers: 'Aktiva användare (7 dagar):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — gratis provperiod' },
        new:      { badge: { emoji: '✨', word: 'Ny', class: 'fresh'     }, headline: '✨ Nyss släppt' },
        installs: { badge: { emoji: '🔥', word: 'Het', class: 'trending'  }, headline: '🔥 Populär den här veckan' },
        total:    { badge: { emoji: '🏆', word: 'Populär', class: 'popular'   }, headline: '🏆 Genom tiderna favorit' },
        users:    { badge: { emoji: '💪', word: 'Stabil', class: 'consistent'}, headline: '💪 Idrottarna fortsätter använda den' },
        spotlight:{ badge: { emoji: '⭐', word: 'Utvald', class: 'trending'  }, headline: '⭐ Många installationer per vecka' },
        topDataField: { badge: { emoji: '📊', word: 'Favorit', class: 'popular' }, headline: '📊 Favoritdatafält' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favorit', class: 'popular' }, headline: '⌚ Favoriturtavla' }
      }
    },

    fi: {
      headerSubtitle: 'Kehittäjä: M. Mendelson',
      navFeatured: 'Esittelyssä',
      navDataFields: 'Tietokentät',
      navWatchFaces: 'Kellotaulut',
      navContact: 'Yhteystiedot',
      navTracker: 'Live-seuranta',
      navRun: 'Juoksukalenteri',
      searchPlaceholder: 'Hae sovelluksia…',
      featuredDesc: 'Tuoreita valintoja ja yleisön suosikkeja — päivitetty reaaliaikaisilla tilastoilla.',
      dataFieldsDesc: 'Suorituskykytyökalut vauhtiin, ennusteisiin ja live-seurantaan.',
      watchFacesDesc: 'Luovia kellotauluja omaleimaisilla visuaalisilla konsepteilla.',
      trackerWebDesc: 'Seuraa urheilijoita reaaliajassa Garmin LiveTrackilla: reitti livenä, mittarit ja oma sijaintisi kartalla. Yksi napautus, ja Google Maps opastaa sinut urheilijan luo.',
      trackerWebBtn: 'Avaa seuranta →',
      runWebDesc: 'Löydä seuraavat juoksusi yhdestä paikasta.',
      runWebBtn: 'Avaa kalenteri →',
      contactTitle: 'Yhteystiedot',
      contactText: 'Kysymyksiä, palautetta tai ideoita ominaisuuksista? Kuulen mielelläni.',
      contactBtn: 'Lähetä sähköpostia',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'ILMAINEN KOKEILU',
      freeBadge: 'ILMAINEN',
      moreVersions: 'Lisää versioita ▾',
      liteVersion: 'Lite-versio',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Mailiversio',
      pairLink: 'Yhdistä kello Stravaan',
      pairTeams: 'Valitse joukkueet',
      howTo: 'Käyttöohje',
      faq: 'Usein kysyttyä',
      searchNone: 'Ei sovellusta tällä nimellä.',
      pairHint: 'Näkyykö kellossa koodi? Syötä se täällä:',
      payAlt: 'Ilmainen kokeilu ja muut maksutavat alla',
      carouselPrev: 'Edellinen esittelysovellus',
      carouselNext: 'Seuraava esittelysovellus',
      seeDetails: 'Näytä tiedot',
      slideOf: 'Näytä dia {n}/{total}',
      viewApp: 'Näytä {title}',
      langLabel: 'Kieli',
      appDesc: {
        'Route Silhouette': 'Hikoilit tämän reitin eteen. Kanna sitä nyt ranteessasi.',
        'Premium Route Silhouette': 'Reittisi ansaitsee pääosan. Tyylin valitset sinä.',
        'Time Across The Galaxy': 'Paljonko kello on kaukaisessa galaksissa? Lue se paikallisella kielellä.',
        'Solve for X': 'Kellon katsominen kävi liian helpoksi. Ratkaise ensin yhtälö.',
        'Dynamic Hours': 'Koko päiväsi kulkee ranteesi yli, tunti kerrallaan.',
        'Football Matches': 'Jumissa kokouksessa? Joukkueesi tulos on ranteessasi.',
        'Volty': 'Kun akku hupenee, Volty kärsii mukana. Pidä hänestä hyvää huolta.',
        'Discomfort': 'Tässä kellossa on jotain vialla. Onnea, jos yrität olla huomaamatta.',
        'Demotivation': 'Myrkyllinen suhde, suoraan ranteessasi. Ja huomenna palaat taas.',
        'Cutout': 'Kello, joka näyttää koneelta, ja koko päiväsi yhdellä silmäyksellä.',
        'Meridian': 'Sinulle, joka elät täällä mutta sydän on toisella aikavyöhykkeellä.',
        'Nightfield': 'Tuliko pimeä? Nyt on sen hetki loistaa.',
        'Backsweep': 'Viisarit menevät, palaavat ja varastavat shown.',
        'Sunwell': 'Ota auringonnousu mukaasi mihin aikaan päivästä tahansa.',
        'Live Predictor Premium': 'Näe, miten kisa päättyy, kun loppua voi vielä muuttaa.',
        'Live Time Predictor': 'Syntyykö tänään ennätys? Selvitä se ennen maaliviivaa.',
        'Pacer Data Field': 'Lähditkö hitaasti? Vauhti ja nopeus mukautuvat livenä tavoitteeseesi.',
        'Split Pacer Pro': 'Hidastiko mäki? Osuuden vauhti mukautuu livenä, jotta kirit ajan kiinni.',
        'Live Pace Speed Calculator': 'Jopa viisi tavoitetta. Kunkin vauhti muuttuu livenä jo juostun mukaan.',
        'Tracker Data Field': 'Kannustusjoukkosi on mukana, vaikka se jäisi kotiin.'
      },
      momentumTags: {
        trending: '🔥 Suosittu tällä viikolla',
        popular: '🏆 Suosittu ja laajalti käytetty',
        consistent: '💪 Aktiivisessa käytössä',
        discovered: '📈 Juuri löydetty'
      },
      tooltips: {
        trending: {
          title: '🔥 Suosittu tällä viikolla',
          message: 'Moni urheilija on valinnut tämän sovelluksen viime aikoina, joten se on viikon aktiivisimpia valintoja.',
          note: 'Perustuu tuoreisiin viikoittaisiin asennuksiin.'
        },
        popular: {
          title: '🏆 Suosittu ja laajalti käytetty',
          message: 'Tällä sovelluksella on suuri vakiintunut käyttäjäkunta ja runsaasti viikoittaista käyttöä.',
          note: 'Ottaa huomioon sekä kokonaisasennukset että aktiiviset urheilijat.'
        },
        consistent: {
          title: '💪 Aktiivisessa käytössä',
          message: 'Vakaa joukko urheilijoita käyttää tätä sovellusta tällä viikolla.',
          note: 'Perustuu viimeisten 7 päivän aktiivisiin käyttäjiin.'
        },
        discovered: {
          title: '📈 Juuri löydetty',
          message: 'Saa uusia asennuksia viimeisten 7 päivän aikana.',
          note: 'Perustuu viimeaikaisiin asennuksiin.'
        }
      },
      metrics: {
        totalDownloads: 'Latauksia yhteensä:',
        installs7d: 'Asennukset (7 päivää):',
        activeUsers: 'Aktiiviset käyttäjät (7 päivää):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — ilmainen kokeilu' },
        new:      { badge: { emoji: '✨', word: 'Uusi', class: 'fresh'     }, headline: '✨ Juuri julkaistu' },
        installs: { badge: { emoji: '🔥', word: 'Nouseva', class: 'trending'  }, headline: '🔥 Suosittu tällä viikolla' },
        total:    { badge: { emoji: '🏆', word: 'Suosittu', class: 'popular'   }, headline: '🏆 Kaikkien aikojen suosikki' },
        users:    { badge: { emoji: '💪', word: 'Vakaa', class: 'consistent'}, headline: '💪 Urheilijat käyttävät sitä yhä' },
        spotlight:{ badge: { emoji: '⭐', word: 'Esittelyssä', class: 'trending'  }, headline: '⭐ Paljon asennuksia viikossa' },
        topDataField: { badge: { emoji: '📊', word: 'Suosikki', class: 'popular' }, headline: '📊 Suosikkitietokenttä' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Suosikki', class: 'popular' }, headline: '⌚ Suosikkikellotaulu' }
      }
    },
    ja: {
      headerSubtitle: '開発：M. Mendelson',
      navFeatured: 'おすすめ',
      navDataFields: 'データフィールド',
      navWatchFaces: 'ウォッチフェイス',
      navContact: 'お問い合わせ',
      navTracker: 'ライブトラッカー',
      navRun: 'ランニング大会カレンダー',
      searchPlaceholder: 'アプリを検索…',
      featuredDesc: '新着と人気のアプリ — リアルタイムの統計で更新しています。',
      dataFieldsDesc: 'ペース、予測、ライブトラッキングのためのパフォーマンスツール。',
      watchFacesDesc: '個性的なビジュアルコンセプトのクリエイティブなウォッチフェイス。',
      trackerWebDesc: 'Garmin LiveTrack で選手をリアルタイムに追跡：ライブのルート、各種データ、地図上の現在地。ワンタップで Google マップが選手のいる場所まで案内します。',
      trackerWebBtn: 'トラッカーを開く →',
      runWebDesc: '次に走る大会をまとめて見つけよう。',
      runWebBtn: 'カレンダーを開く →',
      contactTitle: 'お問い合わせ',
      contactText: 'ご質問、ご意見、機能のアイデアなど、お気軽にお寄せください。',
      contactBtn: 'メールを送る',
      footer: '© 2026 M. Mendelson',
      freeTrial: '無料トライアル',
      freeBadge: '無料',
      moreVersions: 'ほかのバージョン ▾',
      liteVersion: 'Lite 版',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'マイル版',
      pairLink: '時計を Strava に接続',
      pairTeams: 'チームを選ぶ',
      howTo: '使い方',
      faq: 'よくある質問',
      searchNone: 'その名前のアプリはありません。',
      pairHint: '時計にコードが表示されましたか？入力はこちら：',
      payAlt: '無料トライアルとその他の支払い方法は下記へ',
      carouselPrev: '前のおすすめアプリ',
      carouselNext: '次のおすすめアプリ',
      seeDetails: '詳細を見る',
      slideOf: 'スライド {n}／{total} を表示',
      viewApp: '{title} を見る',
      langLabel: '言語',
      appDesc: {
        'Route Silhouette': '汗を流して走ったルート。今度は手首で見せよう。',
        'Premium Route Silhouette': '主役はあなたのルート。スタイルはお好みで。',
        'Time Across The Galaxy': 'はるか彼方の銀河系では、いま何時？ 現地の言葉で読もう。',
        'Solve for X': '時間を見るだけでは簡単すぎる。まずは方程式を解こう。',
        'Dynamic Hours': '一日のすべてが、1時間ずつ手首を流れていく。',
        'Football Matches': '会議が長引いても大丈夫。応援するチームのスコアは手首に。',
        'Volty': '電池が減ると、Voltyもつらくなる。大事にしてあげて。',
        'Discomfort': 'この時計、何かがおかしい。無視できるなら、どうぞ。',
        'Demotivation': '毒のある関係を、手首の上で。それでも明日、また戻ってくる。',
        'Cutout': '機械のような顔つきに、一日のすべてが見える。',
        'Meridian': '暮らしはここに、心は別の時間帯にある人へ。',
        'Nightfield': '暗くなった？ ここからが輝く時間。',
        'Backsweep': '針が進んで、戻って、主役の座をさらう。',
        'Sunwell': '日の出を、一日のどんな時間にも。',
        'Live Predictor Premium': 'まだ変えられるうちに、レースの結末を知ろう。',
        'Live Time Predictor': '今日は自己ベストが出る？ ゴールの前にわかる。',
        'Pacer Data Field': '出遅れた？ 目標に届くよう、ペースと速度がその場で変わる。',
        'Split Pacer Pro': '上りで遅れた？ 区間のペースがその場で変わり、取り戻せる。',
        'Live Pace Speed Calculator': '目標は5つまで。それぞれのペースが、ここまでの走りで変わり続ける。',
        'Tracker Data Field': '家にいても、応援団はいつも一緒。'
      },
      momentumTags: {
        trending: '🔥 今週の注目',
        popular: '🏆 人気・定番',
        consistent: '💪 よく使われています',
        discovered: '📈 注目の新顔'
      },
      tooltips: {
        trending: {
          title: '🔥 今週の注目',
          message: '最近多くのアスリートがこのアプリを選んでおり、今週もっとも勢いのあるアプリの一つです。',
          note: '直近1週間のインストール数に基づきます。'
        },
        popular: {
          title: '🏆 人気・定番',
          message: '長く使われている大勢のユーザーがいて、毎週アスリートによく使われています。',
          note: '累計インストール数とアクティブなアスリート数の両方を反映しています。'
        },
        consistent: {
          title: '💪 よく使われています',
          message: '今週もしっかりとした数のアスリートがこのアプリを使っています。',
          note: '過去7日間のアクティブユーザー数に基づきます。'
        },
        discovered: {
          title: '📈 注目の新顔',
          message: '過去7日間で新規インストールが増えています。',
          note: '最近のインストール数に基づきます。'
        }
      },
      metrics: {
        totalDownloads: '累計ダウンロード数：',
        installs7d: 'インストール数（7日間）：',
        activeUsers: 'アクティブユーザー（7日間）：'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'プレミアム', class: 'premium'   }, headline: '💎 プレミアム — 無料トライアルあり' },
        new:      { badge: { emoji: '✨', word: '新着', class: 'fresh'     }, headline: '✨ リリースしたばかり' },
        installs: { badge: { emoji: '🔥', word: '注目', class: 'trending'  }, headline: '🔥 今週の人気' },
        total:    { badge: { emoji: '🏆', word: '人気', class: 'popular'   }, headline: '🏆 不動の人気' },
        users:    { badge: { emoji: '💪', word: '定番', class: 'consistent'}, headline: '💪 使い続けられています' },
        spotlight:{ badge: { emoji: '⭐', word: 'おすすめ', class: 'trending'  }, headline: '⭐ 週間インストール多数' },
        topDataField: { badge: { emoji: '📊', word: '人気', class: 'popular' }, headline: '📊 人気のデータフィールド' },
        topWatchFace: { badge: { emoji: '⌚', word: '人気', class: 'popular' }, headline: '⌚ 人気のウォッチフェイス' }
      }
    },

    ko: {
      headerSubtitle: '개발: M. Mendelson',
      navFeatured: '추천',
      navDataFields: '데이터 필드',
      navWatchFaces: '워치 페이스',
      navContact: '문의',
      navTracker: '라이브 트래커',
      navRun: '러닝 대회 캘린더',
      searchPlaceholder: '앱 검색…',
      featuredDesc: '새로 나온 앱과 인기 앱 — 실시간 통계로 업데이트됩니다.',
      dataFieldsDesc: '페이스, 예측, 실시간 추적을 위한 퍼포먼스 도구.',
      watchFacesDesc: '개성 있는 시각 콘셉트의 크리에이티브 워치 페이스.',
      trackerWebDesc: 'Garmin LiveTrack으로 선수를 실시간으로 따라가세요: 실시간 경로, 각종 지표, 지도 위 내 위치. 한 번만 탭하면 Google 지도가 선수가 있는 곳까지 안내합니다.',
      trackerWebBtn: '트래커 열기 →',
      runWebDesc: '다음 대회를 한곳에서 찾아보세요.',
      runWebBtn: '캘린더 열기 →',
      contactTitle: '문의',
      contactText: '질문, 의견 또는 기능 아이디어가 있으신가요? 언제든 연락 주세요.',
      contactBtn: '이메일 보내기',
      footer: '© 2026 M. Mendelson',
      freeTrial: '무료 체험',
      freeBadge: '무료',
      moreVersions: '다른 버전 ▾',
      liteVersion: 'Lite 버전',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: '마일 버전',
      pairLink: '시계를 Strava에 연결',
      pairTeams: '팀 선택',
      howTo: '사용 방법',
      faq: '자주 묻는 질문',
      searchNone: '해당 이름의 앱이 없습니다.',
      pairHint: '시계에 코드가 표시되나요? 여기에 입력하세요:',
      payAlt: '무료 체험 및 기타 결제 방법은 아래에',
      carouselPrev: '이전 추천 앱',
      carouselNext: '다음 추천 앱',
      seeDetails: '자세히 보기',
      slideOf: '슬라이드 {n}/{total} 보기',
      viewApp: '{title} 보기',
      langLabel: '언어',
      appDesc: {
        'Route Silhouette': '땀 흘려 완주한 코스, 이제 손목에서 뽐내세요.',
        'Premium Route Silhouette': '주인공은 당신의 코스. 스타일은 직접 고르세요.',
        'Time Across The Galaxy': '멀고 먼 은하계는 지금 몇 시일까요? 그곳 언어로 읽어 보세요.',
        'Solve for X': '시간 확인이 너무 쉬워졌죠. 먼저 방정식부터 푸세요.',
        'Dynamic Hours': '하루가 한 시간씩, 손목 위를 지나갑니다.',
        'Football Matches': '회의에 갇혔나요? 응원하는 팀의 점수는 손목에 있습니다.',
        'Volty': '배터리가 줄면 Volty도 함께 힘들어합니다. 잘 돌봐 주세요.',
        'Discomfort': '이 시계, 뭔가 이상합니다. 무시할 수 있다면 해 보세요.',
        'Demotivation': '손목 위의 독이 되는 관계. 그래도 내일이면 또 돌아오실 겁니다.',
        'Cutout': '기계를 닮은 시계, 하루 전체가 한눈에 들어옵니다.',
        'Meridian': '몸은 여기에, 마음은 다른 시간대에 있는 당신에게.',
        'Nightfield': '어두워졌나요? 이제 빛날 시간입니다.',
        'Backsweep': '바늘이 갔다가 돌아오며 시선을 훔칩니다.',
        'Sunwell': '하루 중 언제라도, 해돋이를 곁에 두세요.',
        'Live Predictor Premium': '아직 결말을 바꿀 수 있을 때, 레이스의 끝을 미리 보세요.',
        'Live Time Predictor': '오늘 기록이 나올까요? 결승선 전에 알아보세요.',
        'Pacer Data Field': '출발이 느렸나요? 페이스와 속도가 목표에 맞춰 실시간으로 바뀝니다.',
        'Split Pacer Pro': '오르막에서 늦었나요? 구간 페이스가 실시간으로 바뀌어 만회를 돕습니다.',
        'Live Pace Speed Calculator': '목표는 최대 5개. 지금까지 달린 만큼 각 페이스가 실시간으로 바뀝니다.',
        'Tracker Data Field': '응원단이 집에 있어도, 늘 함께 달립니다.'
      },
      momentumTags: {
        trending: '🔥 이번 주 인기',
        popular: '🏆 인기 · 많이 쓰는 앱',
        consistent: '💪 꾸준히 사용 중',
        discovered: '📈 새롭게 주목'
      },
      tooltips: {
        trending: {
          title: '🔥 이번 주 인기',
          message: '최근 많은 선수가 이 앱을 선택해 이번 주 가장 활발한 앱 중 하나가 되었습니다.',
          note: '최근 주간 설치 수 기준입니다.'
        },
        popular: {
          title: '🏆 인기 · 많이 쓰는 앱',
          message: '오랫동안 많은 사용자를 확보했고 매주 선수들이 활발히 사용합니다.',
          note: '누적 설치 수와 활성 선수 수를 모두 반영합니다.'
        },
        consistent: {
          title: '💪 꾸준히 사용 중',
          message: '이번 주에도 상당수의 선수가 이 앱을 사용하고 있습니다.',
          note: '최근 7일간 활성 사용자 기준입니다.'
        },
        discovered: {
          title: '📈 새롭게 주목',
          message: '최근 7일간 새로운 설치가 늘고 있습니다.',
          note: '최근 설치 수 기준입니다.'
        }
      },
      metrics: {
        totalDownloads: '총 다운로드:',
        installs7d: '설치 수(7일):',
        activeUsers: '활성 사용자(7일):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: '프리미엄', class: 'premium'   }, headline: '💎 프리미엄 — 무료 체험' },
        new:      { badge: { emoji: '✨', word: '신규', class: 'fresh'     }, headline: '✨ 새로 출시' },
        installs: { badge: { emoji: '🔥', word: '인기 급상승', class: 'trending'  }, headline: '🔥 이번 주 인기' },
        total:    { badge: { emoji: '🏆', word: '인기', class: 'popular'   }, headline: '🏆 꾸준한 인기' },
        users:    { badge: { emoji: '💪', word: '꾸준함', class: 'consistent'}, headline: '💪 선수들이 계속 사용 중' },
        spotlight:{ badge: { emoji: '⭐', word: '추천', class: 'trending'  }, headline: '⭐ 주간 설치 다수' },
        topDataField: { badge: { emoji: '📊', word: '인기', class: 'popular' }, headline: '📊 인기 데이터 필드' },
        topWatchFace: { badge: { emoji: '⌚', word: '인기', class: 'popular' }, headline: '⌚ 인기 워치 페이스' }
      }
    },

    'zh-cn': {
      headerSubtitle: '开发者：M. Mendelson',
      navFeatured: '精选',
      navDataFields: '数据字段',
      navWatchFaces: '表盘',
      navContact: '联系',
      navTracker: '实时追踪',
      navRun: '跑步赛事日历',
      searchPlaceholder: '搜索应用…',
      featuredDesc: '新品与人气之选 — 根据实时统计更新。',
      dataFieldsDesc: '用于配速、预测和实时追踪的运动表现工具。',
      watchFacesDesc: '视觉概念独特的创意表盘。',
      trackerWebDesc: '通过 Garmin LiveTrack 实时追踪运动员：实时路线、各项数据，以及你在地图上的位置。轻点一下，Google 地图即可带你前往运动员所在位置。',
      trackerWebBtn: '打开追踪 →',
      runWebDesc: '一站找到你的下一场比赛。',
      runWebBtn: '打开日历 →',
      contactTitle: '联系',
      contactText: '有问题、反馈或功能建议？欢迎随时联系我。',
      contactBtn: '发送邮件',
      footer: '© 2026 M. Mendelson',
      freeTrial: '免费试用',
      freeBadge: '免费',
      moreVersions: '更多版本 ▾',
      liteVersion: '精简版',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: '英里版',
      pairLink: '将手表连接到 Strava',
      pairTeams: '选择球队',
      howTo: '使用方法',
      faq: '常见问题',
      searchNone: '没有这个名称的应用。',
      pairHint: '手表上显示代码了吗？在这里输入：',
      payAlt: '免费试用及其他付款方式见下方',
      carouselPrev: '上一个精选应用',
      carouselNext: '下一个精选应用',
      seeDetails: '查看详情',
      slideOf: '显示第 {n} 张，共 {total} 张',
      viewApp: '查看 {title}',
      langLabel: '语言',
      appDesc: {
        'Route Silhouette': '这条路线，你流过汗。现在，把它戴在手腕上。',
        'Premium Route Silhouette': '你的路线值得当主角。风格由你来定。',
        'Time Across The Galaxy': '在一个遥远、遥远的银河系，现在几点？用当地语言读。',
        'Solve for X': '看时间太容易了。先解个方程吧。',
        'Dynamic Hours': '一整天，一小时一小时地从你的手腕上走过。',
        'Football Matches': '困在会议里？你球队的比分就在手腕上。',
        'Volty': '电量一掉，Volty 也跟着难受。好好照顾它吧。',
        'Discomfort': '这块表有点不对劲。祝你能忍住不管。',
        'Demotivation': '一段有毒的关系，就在你的手腕上。明天你还会回来。',
        'Cutout': '一块像机器的表，一整天尽收眼底。',
        'Meridian': '献给人在这里、心在另一个时区的你。',
        'Nightfield': '天黑了？正是它发光的时候。',
        'Backsweep': '指针走出去，又折回来，抢尽风头。',
        'Sunwell': '一天中的任何时刻，都把日出带在身边。',
        'Live Predictor Premium': '趁结局还能改写，先看清比赛会怎样收场。',
        'Live Time Predictor': '今天能破纪录吗？冲线之前就知道。',
        'Pacer Data Field': '起步慢了？配速和速度会实时调整，助你达标。',
        'Split Pacer Pro': '上坡丢了时间？分段配速会实时调整，帮你追回来。',
        'Live Pace Speed Calculator': '最多五个目标。每个配速都随你已跑的成绩实时变化。',
        'Tracker Data Field': '你的啦啦队一路同行，哪怕他们待在家里。'
      },
      momentumTags: {
        trending: '🔥 本周热门',
        popular: '🏆 人气之选',
        consistent: '💪 活跃使用中',
        discovered: '📈 新晋发现'
      },
      tooltips: {
        trending: {
          title: '🔥 本周热门',
          message: '最近有很多运动员选择了这款应用，使其成为本周最活跃的选择之一。',
          note: '基于最近一周的安装量。'
        },
        popular: {
          title: '🏆 人气之选',
          message: '这款应用拥有大量长期用户，并且每周都被运动员频繁使用。',
          note: '综合累计安装量和活跃运动员数量。'
        },
        consistent: {
          title: '💪 活跃使用中',
          message: '本周有相当多的运动员在使用这款应用。',
          note: '基于过去 7 天的活跃用户。'
        },
        discovered: {
          title: '📈 新晋发现',
          message: '过去 7 天内新安装量持续增长。',
          note: '基于近期安装量。'
        }
      },
      metrics: {
        totalDownloads: '总下载量：',
        installs7d: '安装量（7 天）：',
        activeUsers: '活跃用户（7 天）：'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: '高级版', class: 'premium'   }, headline: '💎 高级版 — 可免费试用' },
        new:      { badge: { emoji: '✨', word: '新品', class: 'fresh'     }, headline: '✨ 全新上线' },
        installs: { badge: { emoji: '🔥', word: '热门', class: 'trending'  }, headline: '🔥 本周热门' },
        total:    { badge: { emoji: '🏆', word: '人气', class: 'popular'   }, headline: '🏆 历来最受欢迎' },
        users:    { badge: { emoji: '💪', word: '常用', class: 'consistent'}, headline: '💪 运动员持续使用' },
        spotlight:{ badge: { emoji: '⭐', word: '精选', class: 'trending'  }, headline: '⭐ 每周安装量高' },
        topDataField: { badge: { emoji: '📊', word: '最爱', class: 'popular' }, headline: '📊 最受欢迎的数据字段' },
        topWatchFace: { badge: { emoji: '⌚', word: '最爱', class: 'popular' }, headline: '⌚ 最受欢迎的表盘' }
      }
    },

    'zh-tw': {
      headerSubtitle: '開發者：M. Mendelson',
      navFeatured: '精選',
      navDataFields: '資料欄位',
      navWatchFaces: '錶面',
      navContact: '聯絡',
      navTracker: '即時追蹤',
      navRun: '路跑賽事行事曆',
      searchPlaceholder: '搜尋應用程式…',
      featuredDesc: '新品與人氣之選 — 依即時統計更新。',
      dataFieldsDesc: '用於配速、預測與即時追蹤的運動表現工具。',
      watchFacesDesc: '視覺概念獨特的創意錶面。',
      trackerWebDesc: '透過 Garmin LiveTrack 即時追蹤運動員：即時路線、各項數據，以及你在地圖上的位置。輕點一下，Google 地圖就會帶你前往運動員所在位置。',
      trackerWebBtn: '開啟追蹤 →',
      runWebDesc: '一次找到你的下一場比賽。',
      runWebBtn: '開啟行事曆 →',
      contactTitle: '聯絡',
      contactText: '有問題、意見或功能建議嗎？歡迎隨時與我聯絡。',
      contactBtn: '傳送電子郵件',
      footer: '© 2026 M. Mendelson',
      freeTrial: '免費試用',
      freeBadge: '免費',
      moreVersions: '更多版本 ▾',
      liteVersion: '精簡版',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: '英里版',
      pairLink: '將手錶連接到 Strava',
      pairTeams: '選擇球隊',
      howTo: '使用方法',
      faq: '常見問題',
      searchNone: '沒有這個名稱的應用程式。',
      pairHint: '手錶上顯示代碼了嗎？在這裡輸入：',
      payAlt: '免費試用與其他付款方式請見下方',
      carouselPrev: '上一個精選應用程式',
      carouselNext: '下一個精選應用程式',
      seeDetails: '查看詳細資訊',
      slideOf: '顯示第 {n} 張，共 {total} 張',
      viewApp: '查看 {title}',
      langLabel: '語言',
      appDesc: {
        'Route Silhouette': '這條路線，你流過汗。現在，把它戴在手腕上。',
        'Premium Route Silhouette': '你的路線值得當主角。風格由你決定。',
        'Time Across The Galaxy': '在一個遙遠、遙遠的銀河系，現在幾點？用當地語言讀。',
        'Solve for X': '看時間太容易了。先解個方程式吧。',
        'Dynamic Hours': '一整天，一小時一小時地從你的手腕上走過。',
        'Football Matches': '困在會議裡？你球隊的比分就在手腕上。',
        'Volty': '電量一掉，Volty 也跟著難受。好好照顧它吧。',
        'Discomfort': '這支錶有點不對勁。祝你忍得住不管它。',
        'Demotivation': '一段有毒的關係，就在你的手腕上。明天你還是會回來。',
        'Cutout': '一支像機器的錶，一整天盡收眼底。',
        'Meridian': '獻給人在這裡、心在另一個時區的你。',
        'Nightfield': '天黑了？正是它發光的時候。',
        'Backsweep': '指針走出去，又折回來，搶盡風頭。',
        'Sunwell': '一天中的任何時刻，都把日出帶在身邊。',
        'Live Predictor Premium': '趁結局還能改寫，先看清比賽會怎樣收場。',
        'Live Time Predictor': '今天能破紀錄嗎？衝線之前就知道。',
        'Pacer Data Field': '起步慢了？配速和速度會即時調整，助你達標。',
        'Split Pacer Pro': '上坡掉了時間？分段配速會即時調整，幫你追回來。',
        'Live Pace Speed Calculator': '最多五個目標。每個配速都隨你已跑的成績即時變化。',
        'Tracker Data Field': '你的啦啦隊一路同行，就算他們待在家裡。'
      },
      momentumTags: {
        trending: '🔥 本週熱門',
        popular: '🏆 人氣之選',
        consistent: '💪 活躍使用中',
        discovered: '📈 新發現'
      },
      tooltips: {
        trending: {
          title: '🔥 本週熱門',
          message: '最近有許多運動員選擇了這款應用程式，使它成為本週最活躍的選擇之一。',
          note: '依據最近一週的安裝量。'
        },
        popular: {
          title: '🏆 人氣之選',
          message: '這款應用程式擁有大量長期使用者，而且每週都被運動員頻繁使用。',
          note: '綜合累計安裝量與活躍運動員人數。'
        },
        consistent: {
          title: '💪 活躍使用中',
          message: '本週有相當多的運動員正在使用這款應用程式。',
          note: '依據過去 7 天的活躍使用者。'
        },
        discovered: {
          title: '📈 新發現',
          message: '過去 7 天新安裝量持續增加。',
          note: '依據近期安裝量。'
        }
      },
      metrics: {
        totalDownloads: '總下載次數：',
        installs7d: '安裝次數（7 天）：',
        activeUsers: '活躍使用者（7 天）：'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: '進階版', class: 'premium'   }, headline: '💎 進階版 — 可免費試用' },
        new:      { badge: { emoji: '✨', word: '新品', class: 'fresh'     }, headline: '✨ 全新上架' },
        installs: { badge: { emoji: '🔥', word: '熱門', class: 'trending'  }, headline: '🔥 本週熱門' },
        total:    { badge: { emoji: '🏆', word: '人氣', class: 'popular'   }, headline: '🏆 歷來最受歡迎' },
        users:    { badge: { emoji: '💪', word: '常用', class: 'consistent'}, headline: '💪 運動員持續使用' },
        spotlight:{ badge: { emoji: '⭐', word: '精選', class: 'trending'  }, headline: '⭐ 每週安裝量高' },
        topDataField: { badge: { emoji: '📊', word: '最愛', class: 'popular' }, headline: '📊 最受歡迎的資料欄位' },
        topWatchFace: { badge: { emoji: '⌚', word: '最愛', class: 'popular' }, headline: '⌚ 最受歡迎的錶面' }
      }
    },
    th: {
      headerSubtitle: 'พัฒนาโดย M. Mendelson',
      navFeatured: 'แนะนำ',
      navDataFields: 'ฟิลด์ข้อมูล',
      navWatchFaces: 'หน้าปัดนาฬิกา',
      navContact: 'ติดต่อ',
      navTracker: 'ติดตามสด',
      navRun: 'ปฏิทินงานวิ่ง',
      searchPlaceholder: 'ค้นหาแอป…',
      featuredDesc: 'แอปมาใหม่และแอปยอดนิยม — อัปเดตจากสถิติแบบเรียลไทม์',
      dataFieldsDesc: 'เครื่องมือเพิ่มสมรรถนะสำหรับเพซ การคาดการณ์ และการติดตามสด',
      watchFacesDesc: 'หน้าปัดสร้างสรรค์ที่มีแนวคิดด้านภาพโดดเด่น',
      trackerWebDesc: 'ติดตามนักกีฬาแบบเรียลไทม์ด้วย Garmin LiveTrack: เส้นทางสด ค่าสถิติ และตำแหน่งของคุณบนแผนที่ แตะครั้งเดียว Google Maps จะนำทางคุณไปหานักกีฬา',
      trackerWebBtn: 'เปิดการติดตาม →',
      runWebDesc: 'ค้นหางานวิ่งครั้งต่อไปได้ในที่เดียว',
      runWebBtn: 'เปิดปฏิทิน →',
      contactTitle: 'ติดต่อ',
      contactText: 'มีคำถาม ความคิดเห็น หรือไอเดียฟีเจอร์ใหม่ไหม ยินดีรับฟังเสมอ',
      contactBtn: 'ส่งอีเมล',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'ทดลองใช้ฟรี',
      freeBadge: 'ฟรี',
      moreVersions: 'เวอร์ชันอื่น ▾',
      liteVersion: 'เวอร์ชัน Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'เวอร์ชันไมล์',
      pairLink: 'เชื่อมต่อนาฬิกากับ Strava',
      pairTeams: 'เลือกทีม',
      howTo: 'วิธีใช้',
      faq: 'คำถามที่พบบ่อย',
      searchNone: 'ไม่มีแอปชื่อนี้',
      pairHint: 'มีรหัสบนนาฬิกาใช่ไหม ป้อนที่นี่:',
      payAlt: 'ทดลองใช้ฟรีและช่องทางชำระเงินอื่นด้านล่าง',
      carouselPrev: 'แอปแนะนำก่อนหน้า',
      carouselNext: 'แอปแนะนำถัดไป',
      seeDetails: 'ดูรายละเอียด',
      slideOf: 'แสดงสไลด์ {n} จาก {total}',
      viewApp: 'ดู {title}',
      langLabel: 'ภาษา',
      appDesc: {
        'Route Silhouette': 'เส้นทางนี้แลกมาด้วยเหงื่อ ตอนนี้ใส่อวดบนข้อมือได้เลย',
        'Premium Route Silhouette': 'เส้นทางของคุณควรได้เป็นพระเอก ส่วนสไตล์คุณเลือกเอง',
        'Time Across The Galaxy': 'ในกาแล็กซีอันไกลโพ้น ตอนนี้กี่โมงแล้ว อ่านเป็นภาษาของที่นั่นสิ',
        'Solve for X': 'การดูเวลามันง่ายเกินไป แก้สมการก่อนสิ',
        'Dynamic Hours': 'ทั้งวันของคุณเคลื่อนผ่านข้อมือ ทีละชั่วโมง',
        'Football Matches': 'ติดประชุมอยู่เหรอ สกอร์ทีมคุณอยู่บนข้อมือแล้ว',
        'Volty': 'แบตลดเมื่อไหร่ Volty ก็ทรมานไปด้วย ดูแลเขาดีๆ นะ',
        'Discomfort': 'นาฬิกาเรือนนี้มีอะไรผิดปกติ ขอให้โชคดีกับการมองข้าม',
        'Demotivation': 'ความสัมพันธ์เป็นพิษบนข้อมือคุณ แล้วพรุ่งนี้คุณก็จะกลับมาอีก',
        'Cutout': 'นาฬิกาหน้าตาเหมือนเครื่องจักร เห็นทั้งวันของคุณในแวบเดียว',
        'Meridian': 'สำหรับคนที่ตัวอยู่ที่นี่ แต่ใจอยู่อีกเขตเวลา',
        'Nightfield': 'มืดแล้วใช่ไหม ถึงเวลาที่มันจะเปล่งประกาย',
        'Backsweep': 'เข็มวิ่งไป วิ่งกลับ แล้วขโมยซีนไปเลย',
        'Sunwell': 'พกพระอาทิตย์ขึ้นติดตัวไปได้ทุกเวลาของวัน',
        'Live Predictor Premium': 'รู้ว่าการแข่งจะจบอย่างไร ตอนที่ยังเปลี่ยนตอนจบได้',
        'Live Time Predictor': 'วันนี้จะทำลายสถิติไหม รู้ได้ก่อนถึงเส้นชัย',
        'Pacer Data Field': 'เริ่มช้าไปเหรอ เพซและความเร็วปรับแบบเรียลไทม์ให้คุณถึงเป้า',
        'Split Pacer Pro': 'เสียเวลาช่วงขึ้นเนินเหรอ เพซของช่วงปรับแบบเรียลไทม์ให้คุณไล่ทัน',
        'Live Pace Speed Calculator': 'ตั้งได้ถึงห้าเป้า เพซของแต่ละเป้าเปลี่ยนสดๆ ตามที่คุณวิ่งมาแล้ว',
        'Tracker Data Field': 'กองเชียร์ไปกับคุณด้วย แม้ตัวจะอยู่ที่บ้าน'
      },
      momentumTags: {
        trending: '🔥 มาแรงสัปดาห์นี้',
        popular: '🏆 ยอดนิยมและใช้งานแพร่หลาย',
        consistent: '💪 ใช้งานอย่างต่อเนื่อง',
        discovered: '📈 เพิ่งถูกค้นพบ'
      },
      tooltips: {
        trending: {
          title: '🔥 มาแรงสัปดาห์นี้',
          message: 'นักกีฬาจำนวนมากเลือกแอปนี้เมื่อเร็ว ๆ นี้ จึงเป็นหนึ่งในตัวเลือกที่คึกคักที่สุดของสัปดาห์',
          note: 'อ้างอิงจากยอดติดตั้งรายสัปดาห์ล่าสุด'
        },
        popular: {
          title: '🏆 ยอดนิยมและใช้งานแพร่หลาย',
          message: 'แอปนี้มีผู้ใช้ระยะยาวจำนวนมาก และนักกีฬาใช้งานอย่างต่อเนื่องทุกสัปดาห์',
          note: 'สะท้อนทั้งยอดติดตั้งรวมและจำนวนนักกีฬาที่ใช้งานอยู่'
        },
        consistent: {
          title: '💪 ใช้งานอย่างต่อเนื่อง',
          message: 'สัปดาห์นี้มีนักกีฬากลุ่มใหญ่กำลังใช้แอปนี้',
          note: 'อ้างอิงจากผู้ใช้ที่ใช้งานในช่วง 7 วันที่ผ่านมา'
        },
        discovered: {
          title: '📈 เพิ่งถูกค้นพบ',
          message: 'มียอดติดตั้งใหม่เพิ่มขึ้นในช่วง 7 วันที่ผ่านมา',
          note: 'อ้างอิงจากยอดติดตั้งล่าสุด'
        }
      },
      metrics: {
        totalDownloads: 'ยอดดาวน์โหลดรวม:',
        installs7d: 'ยอดติดตั้ง (7 วัน):',
        activeUsers: 'ผู้ใช้ที่ใช้งาน (7 วัน):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'พรีเมียม', class: 'premium'   }, headline: '💎 พรีเมียม — ทดลองใช้ฟรี' },
        new:      { badge: { emoji: '✨', word: 'ใหม่', class: 'fresh'     }, headline: '✨ เพิ่งเปิดตัว' },
        installs: { badge: { emoji: '🔥', word: 'มาแรง', class: 'trending'  }, headline: '🔥 ยอดนิยมสัปดาห์นี้' },
        total:    { badge: { emoji: '🏆', word: 'ยอดนิยม', class: 'popular'   }, headline: '🏆 ขวัญใจตลอดกาล' },
        users:    { badge: { emoji: '💪', word: 'ต่อเนื่อง', class: 'consistent'}, headline: '💪 นักกีฬายังคงใช้งานอยู่' },
        spotlight:{ badge: { emoji: '⭐', word: 'แนะนำ', class: 'trending'  }, headline: '⭐ ยอดติดตั้งรายสัปดาห์สูง' },
        topDataField: { badge: { emoji: '📊', word: 'ยอดนิยม', class: 'popular' }, headline: '📊 ฟิลด์ข้อมูลยอดนิยม' },
        topWatchFace: { badge: { emoji: '⌚', word: 'ยอดนิยม', class: 'popular' }, headline: '⌚ หน้าปัดยอดนิยม' }
      }
    },

    he: {
      headerSubtitle: 'פותח על ידי M. Mendelson',
      navFeatured: 'מומלצים',
      navDataFields: 'שדות נתונים',
      navWatchFaces: 'פני שעון',
      navContact: 'יצירת קשר',
      navTracker: 'מעקב חי',
      navRun: 'לוח מרוצים',
      searchPlaceholder: 'חיפוש אפליקציות…',
      featuredDesc: 'בחירות חדשות ואהובי הקהל — מתעדכנים לפי נתונים בזמן אמת.',
      dataFieldsDesc: 'כלי ביצועים לקצב, לתחזית ולמעקב חי.',
      watchFacesDesc: 'פני שעון יצירתיים עם קונספט חזותי ייחודי.',
      trackerWebDesc: 'עקבו אחרי ספורטאים בזמן אמת עם Garmin LiveTrack: מסלול חי, נתונים והמיקום שלכם על המפה. בנגיעה אחת, Google Maps ינווט אתכם אל הספורטאי.',
      trackerWebBtn: 'פתיחת המעקב ←',
      runWebDesc: 'מצאו את המרוצים הבאים שלכם במקום אחד.',
      runWebBtn: 'פתיחת הלוח ←',
      contactTitle: 'יצירת קשר',
      contactText: 'שאלות, משוב או רעיונות לפיצ׳רים? אשמח לשמוע מכם.',
      contactBtn: 'שליחת דוא״ל',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'ניסיון חינם',
      freeBadge: 'חינם',
      moreVersions: 'גרסאות נוספות ▾',
      liteVersion: 'גרסת Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'גרסה במיילים',
      pairLink: 'חיבור השעון ל־Strava',
      pairTeams: 'בחירת קבוצות',
      howTo: 'איך משתמשים',
      faq: 'שאלות נפוצות',
      searchNone: 'אין אפליקציה בשם הזה.',
      pairHint: 'מופיע קוד בשעון? מזינים אותו כאן:',
      payAlt: 'ניסיון חינם ואמצעי תשלום נוספים בהמשך',
      carouselPrev: 'האפליקציה המומלצת הקודמת',
      carouselNext: 'האפליקציה המומלצת הבאה',
      seeDetails: 'לפרטים',
      slideOf: 'הצגת שקופית {n} מתוך {total}',
      viewApp: 'הצגת {title}',
      langLabel: 'שפה',
      appDesc: {
        'Route Silhouette': 'הזעתם על המסלול הזה. עכשיו תענדו אותו על היד.',
        'Premium Route Silhouette': 'למסלול שלכם מגיע להיות במרכז. את הסגנון בוחרים אתם.',
        'Time Across The Galaxy': 'מה השעה בגלקסיה רחוקה, רחוקה? קראו אותה בשפה המקומית.',
        'Solve for X': 'לראות מה השעה נהיה קל מדי. קודם תפתרו את המשוואה.',
        'Dynamic Hours': 'כל היום עובר לכם על היד, שעה אחרי שעה.',
        'Football Matches': 'תקועים בישיבה? התוצאה של הקבוצה שלכם על היד.',
        'Volty': 'כשהסוללה יורדת, Volty סובל איתה. תשמרו עליו.',
        'Discomfort': 'משהו לא בסדר בשעון הזה. בהצלחה בניסיון להתעלם.',
        'Demotivation': 'מערכת יחסים רעילה, ישר על היד. ומחר אתם תחזרו.',
        'Cutout': 'שעון שנראה כמו מכונה, וכל היום שלכם מול העיניים.',
        'Meridian': 'למי שגרים כאן והלב שלהם באזור זמן אחר.',
        'Nightfield': 'ירד החושך? זה הזמן שלו לזרוח.',
        'Backsweep': 'המחוגים הולכים, חוזרים וגונבים את ההצגה.',
        'Sunwell': 'קחו את הזריחה איתכם לכל שעה ביום.',
        'Live Predictor Premium': 'גלו איך המרוץ ייגמר כשעוד אפשר לשנות את הסוף.',
        'Live Time Predictor': 'היום יישבר שיא? תגלו עוד לפני קו הסיום.',
        'Pacer Data Field': 'התחלתם לאט? הקצב והמהירות מתעדכנים בזמן אמת כדי שתגיעו ליעד.',
        'Split Pacer Pro': 'איבדתם זמן בעלייה? הקצב של המקטע מתעדכן בזמן אמת כדי לסגור את הפער.',
        'Live Pace Speed Calculator': 'עד חמישה יעדים. הקצב של כל אחד משתנה בזמן אמת לפי מה שכבר רצתם.',
        'Tracker Data Field': 'האוהדים שלכם באים איתכם, גם כשהם נשארים בבית.'
      },
      momentumTags: {
        trending: '🔥 חם השבוע',
        popular: '🏆 פופולרי ונפוץ',
        consistent: '💪 בשימוש פעיל',
        discovered: '📈 התגלה לאחרונה'
      },
      tooltips: {
        trending: {
          title: '🔥 חם השבוע',
          message: 'ספורטאים רבים בחרו באפליקציה הזו לאחרונה, ולכן היא אחת הבחירות הפעילות ביותר השבוע.',
          note: 'מבוסס על התקנות שבועיות עדכניות.'
        },
        popular: {
          title: '🏆 פופולרי ונפוץ',
          message: 'לאפליקציה הזו קהל גדול וותיק ושימוש שבועי ער בקרב ספורטאים.',
          note: 'משקף גם את סך ההתקנות וגם את מספר הספורטאים הפעילים.'
        },
        consistent: {
          title: '💪 בשימוש פעיל',
          message: 'קבוצה יציבה של ספורטאים משתמשת באפליקציה הזו השבוע.',
          note: 'מבוסס על משתמשים פעילים ב־7 הימים האחרונים.'
        },
        discovered: {
          title: '📈 התגלה לאחרונה',
          message: 'צובר התקנות חדשות ב־7 הימים האחרונים.',
          note: 'מבוסס על התקנות אחרונות.'
        }
      },
      metrics: {
        totalDownloads: 'סך ההורדות:',
        installs7d: 'התקנות (7 ימים):',
        activeUsers: 'משתמשים פעילים (7 ימים):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'פרימיום', class: 'premium'   }, headline: '💎 פרימיום — ניסיון חינם' },
        new:      { badge: { emoji: '✨', word: 'חדש', class: 'fresh'     }, headline: '✨ הושק עכשיו' },
        installs: { badge: { emoji: '🔥', word: 'חם', class: 'trending'  }, headline: '🔥 פופולרי השבוע' },
        total:    { badge: { emoji: '🏆', word: 'פופולרי', class: 'popular'   }, headline: '🏆 אהוב מכל הזמנים' },
        users:    { badge: { emoji: '💪', word: 'עקבי', class: 'consistent'}, headline: '💪 ספורטאים ממשיכים להשתמש' },
        spotlight:{ badge: { emoji: '⭐', word: 'מומלץ', class: 'trending'  }, headline: '⭐ הרבה התקנות בשבוע' },
        topDataField: { badge: { emoji: '📊', word: 'אהוב', class: 'popular' }, headline: '📊 שדה הנתונים האהוב' },
        topWatchFace: { badge: { emoji: '⌚', word: 'אהוב', class: 'popular' }, headline: '⌚ פני השעון האהובים' }
      }
    },

    id: {
      headerSubtitle: 'Dikembangkan oleh M. Mendelson',
      navFeatured: 'Unggulan',
      navDataFields: 'Bidang Data',
      navWatchFaces: 'Tampilan Jam',
      navContact: 'Kontak',
      navTracker: 'Pelacak Langsung',
      navRun: 'Kalender Lomba Lari',
      searchPlaceholder: 'Cari aplikasi…',
      featuredDesc: 'Pilihan terbaru dan favorit pengguna — diperbarui dari statistik langsung.',
      dataFieldsDesc: 'Alat performa untuk pace, prediksi, dan pelacakan langsung.',
      watchFacesDesc: 'Tampilan jam kreatif dengan konsep visual yang khas.',
      trackerWebDesc: 'Ikuti atlet secara real-time dengan Garmin LiveTrack: rute langsung, metrik, dan lokasi Anda di peta. Sekali ketuk, Google Maps memandu Anda ke lokasi atlet.',
      trackerWebBtn: 'Buka Pelacak →',
      runWebDesc: 'Temukan lomba berikutnya di satu tempat.',
      runWebBtn: 'Buka Kalender →',
      contactTitle: 'Kontak',
      contactText: 'Punya pertanyaan, masukan, atau ide fitur? Senang mendengarnya.',
      contactBtn: 'Kirim email',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'UJI COBA GRATIS',
      freeBadge: 'GRATIS',
      moreVersions: 'Versi lain ▾',
      liteVersion: 'Versi Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Versi mil',
      pairLink: 'Hubungkan jam ke Strava',
      pairTeams: 'Pilih tim Anda',
      howTo: 'Cara menggunakan',
      faq: 'Pertanyaan umum',
      searchNone: 'Tidak ada aplikasi dengan nama itu.',
      pairHint: 'Ada kode di jam Anda? Masukkan di sini:',
      payAlt: 'Uji coba gratis & metode pembayaran lain di bawah',
      carouselPrev: 'Aplikasi unggulan sebelumnya',
      carouselNext: 'Aplikasi unggulan berikutnya',
      seeDetails: 'Lihat detail',
      slideOf: 'Tampilkan slide {n} dari {total}',
      viewApp: 'Lihat {title}',
      langLabel: 'Bahasa',
      appDesc: {
        'Route Silhouette': 'Rute ini hasil keringat Anda. Sekarang, pamerkan di pergelangan tangan.',
        'Premium Route Silhouette': 'Rute Anda layak jadi bintang utama. Gayanya, Anda yang pilih.',
        'Time Across The Galaxy': 'Jam berapa di galaksi nun jauh di sana? Baca dalam bahasa setempat.',
        'Solve for X': 'Melihat jam jadi terlalu mudah. Selesaikan dulu persamaannya.',
        'Dynamic Hours': 'Seluruh hari Anda melintas di pergelangan tangan, jam demi jam.',
        'Football Matches': 'Terjebak rapat? Skor tim Anda ada di pergelangan tangan.',
        'Volty': 'Saat baterai turun, Volty ikut menderita. Rawat dia baik-baik.',
        'Discomfort': 'Ada yang tidak beres di jam ini. Semoga berhasil mengabaikannya.',
        'Demotivation': 'Hubungan toksik, langsung di pergelangan tangan. Besok Anda pasti kembali.',
        'Cutout': 'Jam berwajah mesin, dengan seluruh hari Anda di depan mata.',
        'Meridian': 'Untuk Anda yang tinggal di sini, tetapi hatinya di zona waktu lain.',
        'Nightfield': 'Sudah gelap? Inilah saatnya ia bersinar.',
        'Backsweep': 'Jarumnya pergi, kembali, lalu mencuri perhatian.',
        'Sunwell': 'Bawa matahari terbit ke jam berapa pun dalam sehari.',
        'Live Predictor Premium': 'Ketahui akhir lomba Anda selagi akhirnya masih bisa diubah.',
        'Live Time Predictor': 'Hari ini pecah rekor? Cari tahu sebelum garis finis.',
        'Pacer Data Field': 'Start lambat? Pace dan kecepatan menyesuaikan langsung demi target Anda.',
        'Split Pacer Pro': 'Tertinggal di tanjakan? Pace segmen menyesuaikan langsung agar terkejar.',
        'Live Pace Speed Calculator': 'Hingga 5 target. Tiap pace berubah langsung sesuai lari Anda sejauh ini.',
        'Tracker Data Field': 'Pendukung Anda ikut serta, meski mereka tetap di rumah.'
      },
      momentumTags: {
        trending: '🔥 Sedang Tren Minggu Ini',
        popular: '🏆 Populer dan Banyak Dipakai',
        consistent: '💪 Aktif Digunakan',
        discovered: '📈 Baru Ditemukan'
      },
      tooltips: {
        trending: {
          title: '🔥 Sedang Tren Minggu Ini',
          message: 'Banyak atlet memilih aplikasi ini belakangan ini, menjadikannya salah satu pilihan paling aktif minggu ini.',
          note: 'Berdasarkan pemasangan mingguan terbaru.'
        },
        popular: {
          title: '🏆 Populer dan Banyak Dipakai',
          message: 'Aplikasi ini memiliki banyak pengguna jangka panjang dan penggunaan mingguan yang kuat di kalangan atlet.',
          note: 'Mencerminkan total pemasangan dan atlet aktif.'
        },
        consistent: {
          title: '💪 Aktif Digunakan',
          message: 'Sekelompok besar atlet menggunakan aplikasi ini minggu ini.',
          note: 'Berdasarkan pengguna aktif selama 7 hari terakhir.'
        },
        discovered: {
          title: '📈 Baru Ditemukan',
          message: 'Mendapat pemasangan baru dalam 7 hari terakhir.',
          note: 'Berdasarkan pemasangan terbaru.'
        }
      },
      metrics: {
        totalDownloads: 'Total unduhan:',
        installs7d: 'Pemasangan (7 hari):',
        activeUsers: 'Pengguna aktif (7 hari):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — uji coba gratis' },
        new:      { badge: { emoji: '✨', word: 'Baru', class: 'fresh'     }, headline: '✨ Baru diluncurkan' },
        installs: { badge: { emoji: '🔥', word: 'Tren', class: 'trending'  }, headline: '🔥 Populer Minggu Ini' },
        total:    { badge: { emoji: '🏆', word: 'Populer', class: 'popular'   }, headline: '🏆 Favorit Sepanjang Masa' },
        users:    { badge: { emoji: '💪', word: 'Konsisten', class: 'consistent'}, headline: '💪 Atlet terus menggunakannya' },
        spotlight:{ badge: { emoji: '⭐', word: 'Unggulan', class: 'trending'  }, headline: '⭐ Banyak pemasangan mingguan' },
        topDataField: { badge: { emoji: '📊', word: 'Favorit', class: 'popular' }, headline: '📊 Bidang Data Favorit' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Favorit', class: 'popular' }, headline: '⌚ Tampilan Jam Favorit' }
      }
    },

    ms: {
      headerSubtitle: 'Dibangunkan oleh M. Mendelson',
      navFeatured: 'Pilihan',
      navDataFields: 'Medan Data',
      navWatchFaces: 'Muka Jam',
      navContact: 'Hubungi',
      navTracker: 'Penjejak Langsung',
      navRun: 'Kalendar Larian',
      searchPlaceholder: 'Cari aplikasi…',
      featuredDesc: 'Pilihan terbaharu dan kegemaran ramai — dikemas kini daripada statistik langsung.',
      dataFieldsDesc: 'Alat prestasi untuk rentak, ramalan dan penjejakan langsung.',
      watchFacesDesc: 'Muka jam kreatif dengan konsep visual tersendiri.',
      trackerWebDesc: 'Ikuti atlet secara masa nyata dengan Garmin LiveTrack: laluan langsung, metrik dan lokasi anda pada peta. Sekali ketik, Google Maps membawa anda ke lokasi atlet.',
      trackerWebBtn: 'Buka Penjejak →',
      runWebDesc: 'Cari larian anda yang seterusnya di satu tempat.',
      runWebBtn: 'Buka Kalendar →',
      contactTitle: 'Hubungi',
      contactText: 'Ada soalan, maklum balas atau idea ciri? Saya gembira mendengarnya.',
      contactBtn: 'Hantar e-mel',
      footer: '© 2026 M. Mendelson',
      freeTrial: 'PERCUBAAN PERCUMA',
      freeBadge: 'PERCUMA',
      moreVersions: 'Versi lain ▾',
      liteVersion: 'Versi Lite',
      mirrorB: 'Mirror B',
      mirrorC: 'Mirror C',
      milesVersion: 'Versi batu',
      pairLink: 'Sambungkan jam ke Strava',
      pairTeams: 'Pilih pasukan anda',
      howTo: 'Cara penggunaan',
      faq: 'Soalan lazim',
      searchNone: 'Tiada aplikasi dengan nama itu.',
      pairHint: 'Ada kod pada jam anda? Masukkan di sini:',
      payAlt: 'Percubaan percuma & kaedah pembayaran lain di bawah',
      carouselPrev: 'Aplikasi pilihan sebelumnya',
      carouselNext: 'Aplikasi pilihan seterusnya',
      seeDetails: 'Lihat butiran',
      slideOf: 'Tunjukkan slaid {n} daripada {total}',
      viewApp: 'Lihat {title}',
      langLabel: 'Bahasa',
      appDesc: {
        'Route Silhouette': 'Laluan ini hasil peluh anda. Kini, tayangkan di pergelangan tangan.',
        'Premium Route Silhouette': 'Laluan anda layak jadi bintang utama. Gayanya, anda yang pilih.',
        'Time Across The Galaxy': 'Pukul berapa di galaksi nun jauh di sana? Baca dalam bahasa tempatan.',
        'Solve for X': 'Melihat waktu jadi terlalu mudah. Selesaikan persamaan dahulu.',
        'Dynamic Hours': 'Seluruh hari anda melintasi pergelangan tangan, jam demi jam.',
        'Football Matches': 'Tersangkut dalam mesyuarat? Skor pasukan anda ada di pergelangan tangan.',
        'Volty': 'Bila bateri susut, Volty turut menderita. Jaga dia baik-baik.',
        'Discomfort': 'Ada yang tak kena dengan jam ini. Semoga berjaya mengabaikannya.',
        'Demotivation': 'Hubungan toksik, terus di pergelangan tangan. Esok anda pasti kembali.',
        'Cutout': 'Jam berwajah mesin, dengan seluruh hari anda di depan mata.',
        'Meridian': 'Untuk anda yang tinggal di sini, tetapi hati di zon waktu lain.',
        'Nightfield': 'Sudah gelap? Inilah masanya untuk ia bersinar.',
        'Backsweep': 'Jarumnya pergi, kembali dan mencuri tumpuan.',
        'Sunwell': 'Bawa matahari terbit bersama anda pada bila-bila masa.',
        'Live Predictor Premium': 'Ketahui pengakhiran larian anda selagi ia masih boleh diubah.',
        'Live Time Predictor': 'Hari ini pecah rekod? Ketahui sebelum garisan penamat.',
        'Pacer Data Field': 'Mula perlahan? Rentak dan kelajuan dilaras secara langsung demi sasaran.',
        'Split Pacer Pro': 'Lambat di bukit? Rentak segmen dilaras secara langsung untuk mengejar.',
        'Live Pace Speed Calculator': 'Hingga lima sasaran. Rentak berubah secara langsung ikut larian anda.',
        'Tracker Data Field': 'Penyokong anda ikut serta, walaupun mereka di rumah.'
      },
      momentumTags: {
        trending: '🔥 Trending Minggu Ini',
        popular: '🏆 Popular dan Digunakan Meluas',
        consistent: '💪 Digunakan Secara Aktif',
        discovered: '📈 Baru Ditemui'
      },
      tooltips: {
        trending: {
          title: '🔥 Trending Minggu Ini',
          message: 'Ramai atlet memilih aplikasi ini baru-baru ini, menjadikannya antara pilihan paling aktif minggu ini.',
          note: 'Berdasarkan pemasangan mingguan terkini.'
        },
        popular: {
          title: '🏆 Popular dan Digunakan Meluas',
          message: 'Aplikasi ini mempunyai ramai pengguna jangka panjang dan penggunaan mingguan yang tinggi dalam kalangan atlet.',
          note: 'Mencerminkan jumlah pemasangan dan atlet aktif.'
        },
        consistent: {
          title: '💪 Digunakan Secara Aktif',
          message: 'Sekumpulan besar atlet menggunakan aplikasi ini minggu ini.',
          note: 'Berdasarkan pengguna aktif dalam 7 hari lepas.'
        },
        discovered: {
          title: '📈 Baru Ditemui',
          message: 'Menerima pemasangan baharu dalam 7 hari lepas.',
          note: 'Berdasarkan pemasangan terkini.'
        }
      },
      metrics: {
        totalDownloads: 'Jumlah muat turun:',
        installs7d: 'Pemasangan (7 hari):',
        activeUsers: 'Pengguna aktif (7 hari):'
      },
      featuredReasons: {
        premium:  { badge: { emoji: '💎', word: 'Premium', class: 'premium'   }, headline: '💎 Premium — percubaan percuma' },
        new:      { badge: { emoji: '✨', word: 'Baharu', class: 'fresh'     }, headline: '✨ Baru dilancarkan' },
        installs: { badge: { emoji: '🔥', word: 'Trending', class: 'trending'  }, headline: '🔥 Popular Minggu Ini' },
        total:    { badge: { emoji: '🏆', word: 'Popular', class: 'popular'   }, headline: '🏆 Kegemaran Sepanjang Zaman' },
        users:    { badge: { emoji: '💪', word: 'Konsisten', class: 'consistent'}, headline: '💪 Atlet terus menggunakannya' },
        spotlight:{ badge: { emoji: '⭐', word: 'Pilihan', class: 'trending'  }, headline: '⭐ Banyak pemasangan mingguan' },
        topDataField: { badge: { emoji: '📊', word: 'Kegemaran', class: 'popular' }, headline: '📊 Medan Data Kegemaran' },
        topWatchFace: { badge: { emoji: '⌚', word: 'Kegemaran', class: 'popular' }, headline: '⌚ Muka Jam Kegemaran' }
      }
    }

  };

  /* ── Language detection ───────────────────────────────────────────────────── */
  // The 28 locales of the Connect IQ Store listings — the same set as
  // run.mmendelson.com. The code is the URL prefix (/pt-pt/, /zh-tw/ …).
  var SUPPORTED = ['de', 'en', 'es', 'fr', 'it', 'pt', 'ru', 'nl', 'pt-pt', 'pl',
                   'cs', 'sk', 'sl', 'hr', 'hu', 'el', 'da', 'nb', 'sv', 'fi',
                   'ja', 'ko', 'zh-cn', 'zh-tw', 'th', 'he', 'id', 'ms'];
  // <html lang> for the codes that are not already a valid BCP-47 tag as-is.
  var HTML_LANG = { 'pt-pt': 'pt-PT', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' };
  var RTL = ['he'];

  function langFromPath() {
    var seg = (location.pathname.split('/')[1] || '').toLowerCase();
    return SUPPORTED.indexOf(seg) >= 0 ? seg : null;
  }

  // One BCP-47 tag → a site language, or null. Regional variants that are
  // languages of their own here are told apart by subtag (pt-PT, zh-TW); the
  // Store's Java codes iw/in and the Norwegian umbrella no/nn fold into
  // he/id/nb. Mirrors _langFromTag in run.mmendelson.com's app.js.
  function langFromTag(tag) {
    var p = String(tag || '').toLowerCase().replace(/_/g, '-').split('-');
    var b = p[0], sub = p.slice(1);
    function has(list) { for (var i = 0; i < sub.length; i++) { if (list.indexOf(sub[i]) >= 0) return true; } return false; }
    if (b === 'pt') return has(['pt', 'ao', 'mz', 'cv', 'gw', 'st', 'tl']) ? 'pt-pt' : 'pt';
    if (b === 'zh') return has(['hans']) ? 'zh-cn' : (has(['hant', 'tw', 'hk', 'mo']) ? 'zh-tw' : 'zh-cn');
    if (b === 'no' || b === 'nn') return 'nb';
    if (b === 'iw') return 'he';
    if (b === 'in') return 'id';
    return SUPPORTED.indexOf(b) >= 0 ? b : null;
  }

  function langFromBrowser() {
    var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
    for (var i = 0; i < prefs.length; i++) {
      var l = langFromTag(prefs[i]);
      if (l) return l;
    }
    return null;
  }

  var lang = langFromPath() || langFromBrowser() || 'en';

  /* Redirect root to detected language */
  var _p = location.pathname;
  if (_p === '/' || _p === '/index.html') {
    location.replace('/' + lang + '/' + location.search + location.hash);
    return;
  }

  /* ── Expose globals used by script.js ────────────────────────────────────── */
  var tr = T[lang] || T.en;
  window.currentLang = lang;
  window._T = tr;
  window.TOOLTIP_TEXT = tr.tooltips;
  window.FEATURED_REASON_COPY = tr.featuredReasons;

  /* ── What the highlights carousel says, and for how long ─────────────────── */
  /* An app has one description (appDesc), the same in its card, in the carousel and
     in /v2/. It is short enough to be read in one turn of the carousel. */
  window.carouselText = function (name) {
    return (tr.appDesc && tr.appDesc[name]) || '';
  };
  /* Length for the eye: a Chinese character counts 3 letters, a kana or a Korean
     syllable 2, and the marks written over a letter (Thai, Hebrew) nothing. */
  window.textLength = function (text) {
    var n = 0;
    String(text).normalize('NFC').replace(/[\s\S]/g, function (c) {
      if (/[\u0300-\u036f\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/.test(c)) return;
      n += /[\u4e00-\u9fff]/.test(c) ? 3 : /[\u3040-\u30ff\uac00-\ud7a3]/.test(c) ? 2 : 1;
    });
    return n;
  };
  /* How long a highlight stays: 1.3 s for the picture, the label and the name, and
     0.05 s a letter, never under 3.5 s nor over 5 s. A text that would need more
     than 5 s stops scripts/gen-index-pages.js: write it shorter. */
  window.CAROUSEL_TEXT_MAX = 74;
  window.carouselTime = function (text) {
    return Math.max(3500, Math.min(5000, 1300 + 50 * window.textLength(text)));
  };

  /* ── Apply static DOM translations ───────────────────────────────────────── */
  function resolve(key) {
    var parts = key.split('.');
    var v = tr;
    for (var i = 0; i < parts.length; i++) { v = v && v[parts[i]]; }
    return typeof v === 'string' ? v : null;
  }

  function applyTranslations() {
    document.documentElement.lang = HTML_LANG[lang] || lang;
    if (RTL.indexOf(lang) >= 0) document.documentElement.dir = 'rtl';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = resolve(el.getAttribute('data-i18n'));
      if (val === null) return;
      if (el.tagName === 'INPUT') { el.placeholder = val; }
      else { el.textContent = val; }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = resolve(el.getAttribute('data-i18n-aria'));
      if (val !== null) { el.setAttribute('aria-label', val); }
    });

    /* App descriptions via card data-name */
    document.querySelectorAll('.card[data-name]').forEach(function (card) {
      var name = card.getAttribute('data-name');
      var desc = tr.appDesc && tr.appDesc[name];
      if (desc) {
        var p = card.querySelector('p');
        if (p) { p.textContent = desc; }
      }
    });
  }

  /* ── Language selector ────────────────────────────────────────────────────── */
  function buildLangSelector() {
    var sel = document.querySelector('.lang-selector');
    if (!sel) return;

    /* Mark active and reorder: active language first */
    var dropdown = sel.querySelector('.lang-dropdown');
    var options = dropdown.querySelectorAll('.lang-option');
    options.forEach(function (a) {
      var code = a.getAttribute('href').replace(/\//g, '');
      a.classList.toggle('active', code === lang);
    });
    var activeOpt = dropdown.querySelector('.lang-option.active');
    if (activeOpt) dropdown.insertBefore(activeOpt, dropdown.firstChild);

    /* Update aria-label to translated string */
    sel.querySelector('.lang-btn').setAttribute('aria-label', tr.langLabel || 'Language');

    /* Toggle behaviour */
    sel.querySelector('.lang-btn').addEventListener('click', function () {
      sel.classList.toggle('open');
    });
    sel.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { sel.classList.remove('open'); });
  }

  /* ── Hamburger menu ──────────────────────────────────────────────────────── */
  function buildHamburger() {
    var btn = document.querySelector('.nav-hamburger');
    if (!btn) return;
    var nav = btn.closest('nav');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applyTranslations();
      buildLangSelector();
      buildHamburger();
    });
  } else {
    applyTranslations();
    buildLangSelector();
    buildHamburger();
  }
})();
