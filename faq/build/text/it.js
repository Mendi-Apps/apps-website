/* The words of /faq/it/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Domande frequenti',
    description: 'Come usare le app Garmin di M. Mendelson, passo dopo passo e con immagini.'
  },
  top: { pick: 'Scegli una domanda e la risposta si apre subito sotto.' },
  controls: { play: 'Riproduci', pause: 'Metti in pausa', again: 'Ricomincia', distance: 'Distanza percorsa' },
  groups: { apps: 'Tutte le app', 'watch-faces': 'Quadranti', 'data-fields': 'Campi dati' },
  general: {
    'not-showing': {
      title: 'Ho installato un’app, ma non compare sull’orologio. Che cosa faccio?',
      has: 'Quadranti, campi dati e la scritta «IQ!» sullo schermo',
      intro: 'Installarla non basta per vederla sullo schermo. Prima l’app deve arrivare sull’orologio, poi scegli tu dove usarla.',
      cards: {
        sync: {
          title: 'È arrivata sull’orologio?',
          text: 'Un’app aspetta la sincronizzazione successiva. Apri l’app Connect IQ con l’orologio vicino al telefono, tocca <b>Mio dispositivo</b> e poi <b>My Watch Faces</b> o <b>My Data Fields</b>. La tua app dovrebbe essere in quell’elenco.',
          note: 'Hai più di un orologio? Controlla che lì sia selezionato quello giusto.',
          alt: 'L’app viene installata sul telefono. Poi l’orologio si sincronizza e la riceve.'
        },
        face: {
          title: 'Un quadrante: sceglilo sull’orologio',
          text: 'Compare solo quando lo scegli come quadrante dell’orologio. Con Route Silhouette, per esempio:',
          note: 'Alcuni orologi hanno posto solo per pochi quadranti: forse devi prima rimuoverne uno.',
          alt: 'Sull’orologio: tieni premuto MENU, apri Quadrante orologio, vai a Route Silhouette e scegli Applica.'
        },
        field: {
          title: 'Un campo dati: dagli una pagina',
          text: 'Non è un’app da aprire. Si vede durante un’attività, in una pagina che aggiungi tu. Con Pacer, per esempio:',
          note: 'Garmin permette di usare fino a 2 campi dati Connect IQ alla volta.',
          alt: 'Sull’orologio: tieni premuto MENU, apri le impostazioni di un’attività, aggiungi una pagina dati con 1 campo e scegli Pacer.'
        },
        iq: {
          title: 'Mostra «IQ!»',
          text: 'Garmin lo mostra quando l’orologio aspetta un aggiornamento o quando qualcosa nell’app è andato storto. Aggiorna l’orologio. Se resta lì, rimuovi l’app dall’app Connect IQ, sincronizza, installala di nuovo e sincronizza un’altra volta.',
          note: 'È tornato? Dimmelo: nella pagina dell’app sullo store Connect IQ, tocca l’opzione per segnalare un problema e scrivi quale orologio hai.',
          alt: 'L’orologio mostra IQ!. Dopo un aggiornamento, il quadrante c’è.'
        }
      },
      list: {
        empty: ['C’è, ma senza percorso o senza partita', 'L’orologio va ancora collegato a Strava o alle tue squadre. Ecco [che cosa fare in Route Silhouette](#route-silhouette-trouble) e [in Football Matches](#football-matches-code).'],
        asks: ['C’è, ma chiede un codice di kzl.io', 'La prova gratuita è finita. Ecco [come risolvere i problemi con un acquisto o una prova gratuita](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Come cambio l’aspetto e le opzioni di un’app?',
      has: 'Sul telefono o direttamente sull’orologio',
      intro: 'Sul telefono si può sempre. I quadranti, nella maggior parte degli orologi, si possono cambiare anche direttamente dall’orologio.',
      start: 'START',
      customize: 'Personalizza',
      cards: {
        phone: {
          title: 'Sul telefono',
          text: 'Nell’app Connect IQ, tocca <b>Mio dispositivo</b> e poi <b>My Watch Faces</b> o <b>My Data Fields</b>. Scegli l’app, tocca <b>Impostazioni</b>, cambia quello che vuoi e tocca <b>Salva</b>.',
          alt: 'Sul telefono, il colore del percorso passa da rosso a bianco. Poi cambia sull’orologio.'
        },
        watch: {
          title: 'Direttamente sull’orologio',
          text: 'Vale solo per i quadranti, sulla maggior parte degli orologi:',
          note: 'Se lì non trovi Personalizza, usa il telefono.',
          alt: 'Sull’orologio: tieni premuto MENU, apri Quadrante orologio, premi START, scegli Personalizza e imposta il bianco come colore del percorso.'
        }
      },
      list: {
        same: ['Ho cambiato qualcosa e non è successo niente', 'Tocca <b>Salva</b> prima di uscire dalle impostazioni e tieni il telefono vicino all’orologio. Un campo dati cambia la prossima volta che apri l’attività.'],
        each: ['A che cosa serve ogni opzione?', 'Lo trovi alla fine della risposta su ogni app, una per una:']
      }
    },
    'trial-or-not': {
      title: 'Quale pulsante dello store devo scegliere, «{try}» o «{gpay}»?',
      has: 'Con prova gratuita (Kiezel Pay) o senza (Garmin Pay)',
      intro: 'L’app è la stessa con tutti e due, e paghi una volta sola, senza abbonamento. Cambia chi gestisce il pagamento: Kiezel Pay o Garmin.',
      list: {
        trial: ['Prova gratuita', '{h} ore. Poi decidi tu.', 'Non c’è. Paghi e l’app è tua.'],
        where: ['Dove paghi', 'Su [kzl.io/code](https://kzl.io/code), dal telefono o dal computer. Il codice da scrivere lì te lo mostra l’orologio.', 'Direttamente nello store Connect IQ, con il tuo account Garmin.'],
        ways: ['Modi di pagare', 'Carte e PayPal, più altre opzioni che dipendono dal tuo Paese. Qui la scelta è più ampia.', 'Visa, Mastercard, American Express e Discover, nei Paesi in cui Garmin vende app.'],
        memory: ['Orologi con poca memoria', 'L’app contiene anche la parte che gestisce la licenza, e questa occupa memoria. Per questo, su questi orologi può essere un po’ più semplice o non essere disponibile per questa via.', 'Alla licenza pensa lo store, quindi l’app ha tutta la memoria per sé. Per questo è disponibile per qualche orologio in più.'],
        again: ['Installarla di nuovo', 'Non paghi due volte. Sbloccala su [kzl.io/unlock](https://kzl.io/unlock) con l’email che hai usato per pagare.', 'Non paghi due volte. Funziona su qualsiasi orologio compatibile del tuo account Garmin.'],
        back: ['Rimborso', 'Entro 30 giorni, tramite [l’assistenza di Kiezel Pay](https://kiezelpay.com/contact).', 'Entro 48 ore, nell’app Connect IQ.']
      },
      notes: [
        'Garmin Pay è anche il nome del servizio per pagare nei negozi avvicinando l’orologio. Per comprare un’app non ti serve averlo attivo sull’orologio.',
        'Hai ancora dubbi? Prendi quello che ti è più comodo: l’app è la stessa. Se il tuo orologio non c’è in una delle due pagine, prova l’altra. E se l’hai già comprata, ecco [come risolvere i problemi con un acquisto o una prova gratuita](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Come risolvo i problemi con un acquisto o una prova gratuita?',
      has: 'Codici, pagamenti, ricevute e rimborsi',
      intro: 'Cerca il caso che ti riguarda. Alcune risposte dipendono dal pulsante che hai usato nello store: «{try}» passa da Kiezel Pay, «{gpay}» da Garmin.',
      list: {
        over: ['L’orologio mostra un codice di kzl.io', 'Le tue {h} ore gratuite sono finite. Per tenere l’app, apri [kzl.io/code](https://kzl.io/code), scrivi il codice che vedi sull’orologio e paga lì. Tieni l’orologio collegato al telefono e l’app si sblocca da sola entro 5 minuti. Non la vuoi? Rimuovila e basta. Non ricevi mai addebiti automatici.'],
        expired: ['Il codice non funziona', 'Ogni codice dura un’ora. Riavvia l’orologio per averne uno nuovo e controlla di aver scritto quello che vedi adesso sullo schermo.'],
        other: ['Preferisco pagare nell’altro modo', 'Installa di nuovo l’app con l’altro pulsante dello store e rimuovi la prima. Qui trovi [i due modi a confronto](#trial-or-not).'],
        paid: ['Ho già pagato, ma l’orologio chiede ancora un codice', 'Apri [kzl.io/unlock](https://kzl.io/unlock) e scrivi il codice che vedi sull’orologio e l’email che hai usato per pagare. Deve essere la stessa. Era un pacchetto di app (bundle)? Guarda [come sbloccare le app del pacchetto](#bundle).'],
        none: ['Ho pagato nello store e non ho ricevuto nessun codice', 'Non ti serve. Con «{gpay}» l’app è già sbloccata. Se a mostrare un codice è Route Silhouette o Football Matches, non riguarda il pagamento: serve a [collegare Strava](#route-silhouette-strava) o a [scegliere le tue squadre](#football-matches-teams).'],
        receipt: ['Mi serve un vecchio acquisto o la sua ricevuta', 'Con Kiezel Pay li trovi su [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Con Garmin, apri l’app Connect IQ, tocca la tua foto del profilo e poi la cronologia degli acquisti.'],
        back: ['Voglio un rimborso', 'Con Kiezel Pay, scrivi alla [loro assistenza](https://kiezelpay.com/contact) entro 30 giorni. Con Garmin hai 48 ore: nella cronologia degli acquisti scegli l’app, segnala un problema e chiedi il rimborso.'],
        free: ['Quali app sono gratuite?', '{free}. Non hanno niente da sbloccare.']
      }
    },
    bundle: {
      title: 'Ho comprato un pacchetto di app (bundle), ma l’orologio mi chiede ancora di comprare. Che cosa faccio?',
      has: 'Come sbloccare ogni app con il tuo acquisto su Kiezel Pay',
      intro: 'Non devi pagare altro. Ogni app del pacchetto ha la sua prova gratuita di {h} ore e, quando finisce, l’orologio mostra un codice. È quello il momento di sbloccare l’app, una volta sola, con l’acquisto che hai già fatto.',
      cards: {
        code: {
          title: 'Apri l’indirizzo che vedi sull’orologio',
          text: 'È [kzl.io/code](https://kzl.io/code). Aprilo sul telefono o sul computer.',
          alt: 'La prova gratuita di un’app finisce e l’orologio mostra l’indirizzo kzl.io/code e un codice.'
        },
        choose: {
          title: 'Scegli «Already Purchased»',
          text: 'Non scrivere il codice in questa prima pagina, perché porta a un nuovo acquisto. Tocca <b>Already Purchased</b> (già acquistato).',
          alt: 'Sul telefono la pagina chiede un codice e un dito tocca Already Purchased.'
        },
        unlock: {
          title: 'Scrivi la tua email e il codice',
          text: 'Usa l’email con cui hai comprato il pacchetto e il codice che vedi adesso sull’orologio. Poi tocca <b>Unlock</b> (sblocca).',
          alt: 'Sul telefono l’email e il codice sono già scritti e un dito tocca Unlock.'
        },
        open: {
          title: 'Aspetta che l’app si sblocchi',
          text: 'Ci vogliono al massimo 5 minuti. Tieni l’orologio collegato al telefono e il telefono collegato a internet.',
          note: 'Il codice è ancora lì? Se è un campo dati, esci dall’attività e riaprila.',
          alt: 'Il codice sparisce dallo schermo dell’orologio e l’app ritorna.'
        }
      },
      list: {
        each: ['Devo farlo con tutte le app?', 'Sì, una volta con ognuna, quando te lo chiede. L’email è sempre la stessa e il codice è quello che mostra quell’app. Se il tuo pacchetto comprende anche le app che pubblicherò in futuro, con loro funziona allo stesso modo.'],
        none: ['Una delle app non mostra nessun codice', 'Allora non c’è niente da fare. O è ancora in prova gratuita, o è già sbloccata.'],
        expired: ['La pagina non accetta il codice', 'Ogni codice dura un’ora. Riavvia l’orologio per averne uno nuovo.'],
        email: ['La pagina dice che non l’ho comprata', 'Controlla che l’email sia quella che ha ricevuto la ricevuta del pacchetto e che questa app ne faccia parte. Se è tutto giusto, scrivi all’[assistenza di Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['Lo store mi chiede di pagare prima di installare', 'Quella è la versione «{gpay}», che si paga a Garmin. Il tuo pacchetto è di Kiezel Pay: installa l’app con il pulsante «{try}».']
      }
    },
    internet: {
      title: 'Perché un’app chiede il permesso di usare internet?',
      has: 'A che cosa serve e quali app ne fanno a meno',
      intro: 'Perché le serve qualcosa che non si trova sull’orologio. La connessione passa dal telefono, e i motivi sono solo tre.',
      list: {
        license: ['Per gestire la licenza', 'Tutte le app installate con «{try}» ne hanno bisogno, per contare le ore di prova e per sbloccarsi quando paghi.'],
        data: ['Per portarti qualcosa da internet', 'Il tuo percorso da Strava, il risultato di una partita o la prossima alta o bassa marea su un quadrante. Tracker usa internet per mostrare la tua attività a chi ti segue.'],
        usage: ['Per inviare qualche dato di utilizzo', 'Cose come il modello di orologio su cui gira l’app. Ecco [quali dati vengono raccolti](#usage-data).'],
        offline: ['Alcune non lo chiedono proprio', 'Con «{gpay}» sono {offline}.']
      }
    },
    'usage-data': {
      title: 'Le app raccolgono dati su come le uso?',
      has: 'Che cosa viene raccolto e che cosa non lo è mai',
      intro: 'Sì, pochi: per esempio il modello dell’orologio, la lingua e l’anno di nascita e il genere indicati nel tuo profilo Garmin. Mai il tuo nome, la tua email o il tuo account Garmin. Non vengono mai venduti né usati per la pubblicità. L’informativa sulla privacy spiega tutto, anche come chiederne la cancellazione.',
      read: 'Leggi l’informativa sulla privacy'
    }
  },
  pacer: {
    title: 'Come si usa Pacer Data Field?',
    intro: 'Indica la distanza e il tempo che vuoi fare, e Pacer ti mostra il passo che serve per riuscirci. Partenza lenta? Lo ricalcola subito.',
    sports: 'Non serve solo per correre. Pacer funziona in qualsiasi attività che misuri la distanza, come ciclismo, camminata o escursionismo, e mostra il passo o la velocità sullo schermo.',
    race: {
      label: 'Esempio: 10 km di corsa in 50:00',
      alt: 'Un orologio con Pacer al 5º km, dopo 26:00. Prevede 52:00, mostra +2:00 in rosso e chiede 4:48 al km.',
      says: [
        'Parti con calma, a 5:12 al km.',
        'Metà percorso in 26:00. A 4:48 al km da qui in poi, ce la fai ancora.',
        'Acceleri a 4:40 e il distacco si riduce.',
        'È diventato verde: sei di nuovo in linea con l’obiettivo.',
        'Continua così e finirai in anticipo.',
        'Finito in 49:20, con 40 secondi di anticipo sull’obiettivo. Il risultato resta sullo schermo.'
      ]
    },
    steps: {
      title: 'Configuralo in 4 passaggi',
      install: {
        title: 'Installalo',
        text: 'Entrambi i pulsanti aprono lo store Connect IQ e ti danno lo stesso Pacer. La prova gratuita è disponibile per meno orologi: se il tuo non c’è, usa l’altro pulsante. Poi lascia che l’orologio si sincronizzi.',
        trial: '{h} ore gratis. Poi decidi tu.',
        buy: 'Con il pagamento ufficiale di Garmin.',
        alt: 'L’app passa dal telefono all’orologio.'
      },
      goal: {
        title: 'Imposta il tuo obiettivo',
        text: 'Sul telefono, apri Pacer nell’app Connect IQ e tocca <b>Impostazioni</b>. La distanza va in metri: 10 km sono 10000. Il tempo va in ore, minuti e secondi. Da lì puoi anche passare dal passo alla velocità.',
        alt: 'Le impostazioni sul telefono: distanza obiettivo 10000, 0 ore, 50 minuti e 0 secondi.'
      },
      add: {
        title: 'Dagli una pagina tutta sua',
        text: 'Sull’orologio, scegli l’attività che vuoi, per esempio Corsa, e crea una pagina dati solo per Pacer, con un unico campo:',
        path: { hold: 'Tieni premuto MENU', run: 'Corsa', settings: 'Impostazioni corsa', one: '1 campo', iq: 'Campi Connect IQ' },
        note: 'Fai lo stesso per ogni attività in cui vuoi usare Pacer. I nomi cambiano un po’ da un orologio all’altro. Su un Instinct 2, scegli il layout a due campi.',
        alt: 'I menu dell’orologio, uno dopo l’altro, fino a Pacer Data Field.'
      },
      go: {
        title: 'Si parte',
        text: 'Avvia l’attività e scorri fino alla pagina di Pacer. Poi segui il passo che ti chiede.',
        alt: 'L’orologio passa da un’altra pagina dati a quella di Pacer.'
      }
    },
    parts: {
      title: 'Che cosa ti dice ogni numero',
      alt: 'La pagina di Pacer al 5º km dell’esempio.',
      dist: ['Distanza', 'Quanta strada hai già fatto.'],
      own: ['Il tuo passo', 'Alterna il passo medio ({avg}) e quello attuale ({now}).'],
      left: ['Quanto manca', 'La distanza che resta e il tuo tempo finale se mantieni il passo medio.'],
      need: ['Il passo che serve', 'Da qui all’arrivo. È quello da seguire.'],
      gap: ['In vantaggio o in ritardo', 'La differenza prevista all’arrivo rispetto all’obiettivo. Verde con − vuol dire in vantaggio; rosso con +, in ritardo.'],
      time: ['Tempo', 'Il tuo tempo finora.'],
      hr: ['L’arco colorato', 'La tua frequenza cardiaca e la sua zona, sulla maggior parte degli orologi rotondi con schermo a colori. Puoi disattivarlo nelle impostazioni.']
    }
  },
  'split-pacer-pro': {
    title: 'Come si usa Split Pacer Pro?',
    intro: 'Imposta un obiettivo per il traguardo e fino a 4 intertempi lungo il percorso. Lo schermo ti mostra il passo che serve fino al prossimo intertempo e con che tempo arriveresti al traguardo. Hai perso tempo in salita? Lo ricalcola subito.',
    sports: 'Non serve solo per correre. Split Pacer Pro funziona in qualsiasi attività che misuri la distanza, come ciclismo, camminata o escursionismo, e mostra il passo o la velocità sullo schermo.',
    race: {
      label: 'Esempio: 10 km in 50:00, con intertempi al 3º e al 6º km',
      alt: 'Un orologio con Split Pacer Pro a 4,5 km, tra l’intertempo del 3º km e quello del 6º. Prevede 30:30 al 6º km, mostra +0:30 in rosso e chiede 4:45 al km. Sotto, il traguardo: 50:50, con 50 secondi di ritardo.',
      says: [
        'Parti forte, a 4:55 al km.',
        'Primo intertempo, con 15 secondi di anticipo. Il successivo compare da solo.',
        'La salita ti rallenta a 5:25. Il vantaggio sfuma e finisci in ritardo.',
        'In cima alla salita, 1 minuto di ritardo. Da qui al traguardo servono 4:45 al km.',
        'In discesa corri a 4:40 e il distacco si riduce.',
        'È diventato verde: sei di nuovo in linea con l’obiettivo.',
        'Finito in 49:40, con 20 secondi di anticipo sull’obiettivo. Il risultato resta sullo schermo.'
      ]
    },
    steps: {
      title: 'Configuralo in 5 passaggi',
      install: {
        title: 'Installalo',
        text: 'Entrambi i pulsanti aprono lo store Connect IQ e ti danno lo stesso Split Pacer Pro. La prova gratuita è disponibile per meno orologi: se il tuo non c’è, usa l’altro pulsante. Poi lascia che l’orologio si sincronizzi.',
        alt: 'L’app passa dal telefono all’orologio.'
      },
      goal: {
        title: 'Imposta il traguardo',
        text: 'Sul telefono, apri Split Pacer Pro nell’app Connect IQ e tocca <b>Impostazioni</b>. Per primo trovi l’obiettivo finale. La distanza va in metri anche se il tuo orologio mostra le miglia: 10 km sono 10000. Il tempo va in ore, minuti e secondi.',
        alt: 'Le impostazioni sul telefono: distanza finale 10000, 0 ore, 50 minuti e 0 secondi.'
      },
      splits: {
        title: 'Aggiungi gli intertempi',
        text: 'Più in basso, scegli quanti intertempi vuoi (nell’app si chiamano «splits») e per ognuno inserisci distanza e tempo, dal più vicino al più lontano. Si contano entrambi dalla partenza: 3 km in 15:00, 6 km in 30:00.',
        note: 'Alcuni orologi accettano al massimo 2 intertempi. Se preferisci inserire un passo invece di un tempo, quasi tutti gli orologi hanno un’opzione apposita: è il tuo passo medio dalla partenza, al km. In fondo all’elenco puoi passare dal passo alla velocità.',
        alt: 'Le impostazioni sul telefono: 2 intertempi, 3000 metri in 15 minuti e 6000 metri in 30 minuti.'
      },
      add: {
        title: 'Dagli una pagina tutta sua',
        text: 'Sull’orologio, scegli l’attività che vuoi, per esempio Corsa, e crea una pagina dati solo per Split Pacer Pro, con un unico campo:',
        note: 'Fai lo stesso per ogni attività in cui vuoi usarlo. I nomi cambiano un po’ da un orologio all’altro. Su un Instinct 2, scegli il layout a due campi.',
        alt: 'I menu dell’orologio, uno dopo l’altro, fino a Split Pacer Pro.'
      },
      go: {
        title: 'Si parte',
        text: 'Avvia l’attività, scorri fino alla pagina di Split Pacer Pro e segui il passo che ti chiede. Quando completi un tratto, il risultato si sposta in alto e il tratto successivo compare da solo.',
        note: 'Con la maggior parte degli orologi, dopo l’attività ritrovi i tuoi intertempi anche in Garmin Connect.',
        alt: 'L’orologio scorre fino a Split Pacer Pro. Al 3º km si chiude il primo tratto, in 14:45, e compare quello del 6º km.'
      }
    },
    parts: {
      title: 'Che cosa ti dice ogni numero',
      alt: 'La pagina di Split Pacer Pro a 4,5 km dell’esempio.',
      seg: ['Il tratto in corso', 'Dove comincia e dove finisce.'],
      last: ['Il tuo ultimo intertempo', 'La distanza, il tuo tempo in quel punto e la differenza rispetto all’obiettivo.'],
      gap: ['In vantaggio o in ritardo', 'La differenza prevista rispetto all’obiettivo alla fine di questo tratto. Verde con − vuol dire in vantaggio; rosso con +, in ritardo.'],
      need: ['Il passo che serve', 'Da qui alla fine di questo tratto. È quello da seguire. Se vedi --, il tempo che avevi impostato per questo tratto è già scaduto.'],
      now: ['Il tuo passo in questo momento', 'Verde quando basta, rosso quando è troppo lento.'],
      eta: ['Il tuo tempo a fine tratto', 'Il tempo totale con cui ci arriverai, se mantieni il passo medio.'],
      time: ['Tempo', 'Il tuo tempo finora.'],
      dist: ['Distanza', 'Quanta strada hai già fatto. La barra si riempie fino alla fine del tratto.'],
      hr: ['L’arco colorato', 'La tua frequenza cardiaca e la sua zona, sugli orologi rotondi con schermo a colori. Puoi disattivarlo nelle impostazioni.'],
      finish: ['Il traguardo', 'A sinistra, la distanza e il passo che serve per centrare l’obiettivo. A destra, il vantaggio o il ritardo previsto e il tuo tempo finale. Dopo l’ultimo intertempo, il traguardo passa in primo piano.'],
      note: 'Alcuni orologi, come quelli senza schermo a colori, mostrano meno numeri. In quel caso guarda il segno: − vuol dire in vantaggio, + in ritardo.'
    }
  },
  'live-time-predictor': {
    title: 'Come si usa Live Time Predictor?',
    intro: 'Ti mostra il tempo finale previsto per un massimo di 5 distanze, tutte insieme, mentre sei ancora per strada. Oggi può essere giornata da record? Lo vedrai arrivare.',
    sports: 'Non serve solo per correre. Live Time Predictor funziona in qualsiasi attività che misuri la distanza, come ciclismo, camminata o escursionismo.',
    race: {
      label: 'Esempio: 10 km di corsa, con un record personale di 52:00',
      alt: 'Un orologio con Live Time Predictor al km 6, in 31:30. I 5 km sono in verde, completati in 26:30. Prevede 52:30 per 10 km, 1:18:45 per 15 km, 1:50:45 per 21,1 km e 3:41:31 per 42,2 km.',
      says: [
        'Parti con calma. Continuando così, per fare 10 km ci vogliono circa 55 minuti.',
        'Acceleri a 5:00 al km e tutte le previsioni cominciano a scendere.',
        '5 km in 26:30. Diventa verde e il tuo tempo resta lì.',
        'Il tempo dei 10 km continua a scendere. Ora è sotto i 53 minuti.',
        '10 km in 52:00: proprio il tuo record.',
        'Continua così ed è un nuovo record.',
        '10 km in 51:30, il tuo miglior tempo di sempre. Le distanze più lunghe mostrano dove ti porterebbe questo passo.'
      ]
    },
    steps: {
      title: 'Configuralo in 4 passaggi',
      install: {
        title: 'Installalo',
        text: 'Il pulsante apre lo store Connect IQ. Live Time Predictor è gratis. Poi lascia che l’orologio si sincronizzi.',
        alt: 'L’app passa dal telefono all’orologio.'
      },
      distances: {
        title: 'Scegli le distanze',
        text: 'Di serie trovi 5, 10, 15, 21,1 e 42,2 km. Se ti vanno bene, salta questo passaggio. Per cambiarle, sul telefono apri Live Time Predictor nell’app Connect IQ e tocca <b>Impostazioni</b>. Scegli quante ne vuoi sullo schermo, al massimo 5, e scrivi ognuna in metri.',
        note: 'Puoi impostare anche fino a 3 avvisi: ogni tot minuti o metri, l’orologio vibra e mostra il messaggio che hai scritto, per esempio per ricordarti di bere.',
        alt: 'Le impostazioni sul telefono: 5 distanze sullo schermo, di 5000, 10000, 15000, 21097 e 42195 metri.'
      },
      add: {
        title: 'Dagli una pagina tutta sua',
        text: 'Sull’orologio, scegli l’attività che vuoi, per esempio Corsa, e crea una pagina dati solo per Live Time Predictor, con un unico campo:',
        note: 'Fai lo stesso per ogni attività in cui vuoi usarlo. I nomi cambiano un po’ da un orologio all’altro. Su un Instinct 2, scegli il layout a due campi.',
        alt: 'I menu dell’orologio, uno dopo l’altro, fino a Live Time Predictor.'
      },
      go: {
        title: 'Si parte',
        text: 'Avvia l’attività e scorri fino alla pagina di Live Time Predictor. Le previsioni ti accompagnano fino alla fine.',
        alt: 'L’orologio passa da un’altra pagina dati a quella di Live Time Predictor.'
      }
    },
    parts: {
      title: 'Che cosa ti dice ogni numero',
      alt: 'La pagina di Live Time Predictor al km 6 dell’esempio.',
      dist: ['Distanza', 'Quanta strada hai già fatto.'],
      own: ['Il tuo passo medio', 'Verde quando in questo momento vai più veloce della media, rosso quando vai più piano.'],
      reached: ['Una distanza già raggiunta', 'Diventa verde, e il tempo che hai fatto resta sullo schermo.'],
      next: ['Le prossime distanze', 'Il tuo tempo per ognuna, se mantieni il passo medio.'],
      time: ['Tempo', 'Il tuo tempo finora.']
    }
  },
  tracker: {
    title: 'Come si usa Tracker Data Field?',
    intro: 'Amici e familiari seguono la tua attività ovunque si trovino, da qualsiasi telefono o computer. Non servono app né account, solo una pagina e il tuo Track ID.',
    sports: 'Non serve solo per correre. Tracker funziona in qualsiasi attività che misuri la distanza, come ciclismo, camminata o escursionismo.',
    race: {
      label: 'Esempio: che cosa vede chi ti segue mentre corri 10 km',
      alt: 'Un telefono con la pagina che apre chi ti segue, a 4,81 km dell’esempio: 25:00, passo medio di 5:11 al km, stato In registrazione e prossimo aggiornamento tra 5:00.',
      says: [
        'Parti. Ogni 5 minuti l’orologio invia i tuoi numeri.',
        'Il primo aggiornamento: 0,95 km in 5:00.',
        'Tu vai avanti, e la pagina fa il conto alla rovescia fino al prossimo.',
        'Dopo 25 minuti, chi ti segue vede 4,81 km a 5:11 al km.',
        'Non serve fare niente. I numeri cambiano da soli.',
        'Finito: 10 km in 50:30. Lo sa già anche chi ti segue.'
      ]
    },
    steps: {
      title: 'Configuralo in 5 passaggi',
      install: {
        title: 'Installalo',
        text: 'Entrambi i pulsanti aprono lo store Connect IQ e ti danno lo stesso Tracker. Alcuni orologi si trovano solo con uno dei due: se il tuo non c’è, usa l’altro pulsante. Poi lascia che l’orologio si sincronizzi.',
        alt: 'L’app passa dal telefono all’orologio.'
      },
      add: {
        title: 'Dagli una pagina tutta sua',
        text: 'Sull’orologio, scegli l’attività che vuoi, per esempio Corsa, e crea una pagina dati solo per Tracker, con un unico campo:',
        note: 'Fai lo stesso per ogni attività in cui vuoi usarlo. I nomi cambiano un po’ da un orologio all’altro. Su un Instinct 2, scegli il layout a due campi.',
        alt: 'I menu dell’orologio, uno dopo l’altro, fino a Tracker Data Field.'
      },
      share: {
        title: 'Condividi il tuo Track ID',
        text: 'Apri l’attività e scorri fino alla pagina di Tracker. Il codice che vedi è il tuo Track ID. Mandalo a chi vuole seguirti, insieme all’indirizzo <b>apps.mmendelson.com/tracker</b>. Resta lo stesso in ogni attività, quindi lo fai una volta sola.',
        note: 'Ne vuoi uno nuovo? Sul telefono, apri Tracker nell’app Connect IQ, tocca Impostazioni e attiva l’opzione per generare un nuovo Track ID. La tua prossima attività lo riceve e l’opzione si disattiva da sola, così quello nuovo resta.',
        alt: 'L’orologio mostra Track Id: 7K2QX. Il codice arriva a un amico in un messaggio, con l’indirizzo della pagina.'
      },
      follow: {
        title: 'Amici e familiari lo inseriscono',
        text: 'Aprono la pagina, scrivono il tuo Track ID e toccano <b>{track}</b>. Tutto qui. Da quel momento la pagina si aggiorna da sola ogni 5 minuti.',
        note: 'Quando avvii un’attività, i primi numeri possono metterci fino a 10 minuti a comparire.',
        alt: 'Nella pagina, un amico scrive 7K2QX e tocca Segui. Arrivano i numeri dell’attività, che cambiano ogni 5 minuti.'
      },
      go: {
        title: 'Si parte',
        text: 'Avvia l’attività e porta con te il telefono, collegato all’orologio e a internet. È il telefono a inviare i tuoi numeri.',
        note: 'Alla fine, aspetta circa 5 minuti tra lo stop e il salvataggio, così chi ti segue riceve i numeri definitivi. Può vederli per 24 ore al massimo.',
        alt: 'L’orologio scorre da un’altra pagina dati a quella con il Track ID.'
      }
    },
    parts: {
      title: 'Che cosa vede chi ti segue',
      alt: 'I numeri della pagina a 4,81 km dell’esempio.',
      next: ['Prossimo aggiornamento', 'Quanto manca perché la pagina porti da sola numeri nuovi.'],
      clock: ['Ora sull’orologio', 'Quando l’orologio ha inviato questi numeri. Se sei in un altro fuso orario, è la tua ora, non quella di chi ti segue.'],
      elapsed: ['Tempo trascorso', 'Da quanto tempo ti stai muovendo, senza contare le pause.'],
      pace: ['Passo e velocità', 'La tua media dalla partenza.'],
      dist: ['Distanza', 'Quanta strada hai già fatto.'],
      heart: ['Frequenza cardiaca', 'La tua media dalla partenza.'],
      laps: ['Giri', 'Il giro in cui ti trovi. Se l’orologio ne segna uno a ogni km, è anche il km che stai facendo.'],
      status: ['Stato', 'Se l’attività è in corso, in pausa o finita.'],
      note: 'Più in basso, la pagina dice anche che orologio hai e che sport stai facendo.'
    }
  },
  'live-predictor-premium': {
    title: 'Come si usa Live Predictor Premium?',
    intro: 'Scegli fino a 5 obiettivi, ognuno una distanza o un tempo. Lo schermo ti mostra il tuo tempo per ogni distanza e fin dove arrivi in ogni tempo, in base a come stai andando finora.',
    sports: 'Non serve solo per correre. Live Predictor Premium funziona in qualsiasi attività che misuri la distanza, come ciclismo, camminata o escursionismo, e mostra il passo o la velocità sullo schermo.',
    race: {
      label: 'Esempio: 5 km, 30 minuti e 10 km nella stessa corsa',
      alt: 'Un orologio con Live Predictor Premium a 5,4 km, in 28:06. I 5 km sono in verde, completati in 26:10. Prevede 5,77 km in 30 minuti e 52:02 per 10 km.',
      says: [
        'Parti con calma. Continuando così, per fare 10 km ci vogliono circa 53 minuti.',
        'Acceleri a 4:50 al km e migliorano tutti e tre.',
        'Il tuo primo obiettivo: 5 km in 26:10. Diventa verde e resta lì.',
        'Il prossimo è un tempo. Fin dove arrivi in 30 minuti?',
        '5,79 km. Raggiunto anche questo.',
        'Restano solo i 10 km, e il tempo continua a scendere.',
        '10 km in 50:20. I tre risultati restano sullo schermo.'
      ]
    },
    steps: {
      title: 'Configuralo in 4 passaggi',
      install: {
        title: 'Installalo',
        text: 'Entrambi i pulsanti aprono lo store Connect IQ e ti danno lo stesso Live Predictor Premium. Alcuni orologi si trovano solo con uno dei due: se il tuo non c’è, usa l’altro pulsante. Poi lascia che l’orologio si sincronizzi.',
        alt: 'L’app passa dal telefono all’orologio.'
      },
      targets: {
        title: 'Scegli gli obiettivi',
        text: 'Sul telefono, apri Live Predictor Premium nell’app Connect IQ e tocca <b>Impostazioni</b>. Scegli quanti obiettivi vuoi, poi scrivi ogni distanza in metri. Preferisci un tempo? Attiva l’opzione sopra quella distanza e inserisci ore, minuti e secondi.',
        note: 'Alcuni orologi accettano al massimo 3 obiettivi. Quasi tutti hanno anche fino a 3 avvisi: ogni tot minuti o metri, l’orologio vibra e mostra il messaggio che hai scritto, per esempio per ricordarti di bere. Da lì puoi anche passare dal passo alla velocità.',
        alt: 'Le impostazioni sul telefono: 3 obiettivi, cioè 5000 metri, 30 minuti e 10000 metri.'
      },
      add: {
        title: 'Dagli una pagina tutta sua',
        text: 'Sull’orologio, scegli l’attività che vuoi, per esempio Corsa, e crea una pagina dati solo per Live Predictor Premium, con un unico campo:',
        note: 'Fai lo stesso per ogni attività in cui vuoi usarlo. I nomi cambiano un po’ da un orologio all’altro. Su un Instinct 2, scegli il layout a due campi.',
        alt: 'I menu dell’orologio, uno dopo l’altro, fino a Live Predictor Premium.'
      },
      go: {
        title: 'Si parte',
        text: 'Avvia l’attività e scorri fino alla pagina di Live Predictor Premium. Le previsioni ti accompagnano fino alla fine.',
        alt: 'L’orologio passa da un’altra pagina dati a quella di Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Che cosa ti dice ogni numero',
      alt: 'La pagina di Live Predictor Premium a 5,4 km dell’esempio.',
      dist: ['Distanza', 'Quanta strada hai già fatto.'],
      own: ['Il tuo passo', 'La tua media ({avg}). Verde quando in questo momento vai più veloce della media, rosso quando vai più piano. Nelle impostazioni puoi mettere al suo posto il passo attuale ({now}), oppure tutti e due a turno.'],
      reached: ['Un obiettivo già raggiunto', 'Diventa verde, e il tuo risultato resta sullo schermo.'],
      byTime: ['Un tempo ancora da raggiungere', 'Fin dove arrivi in quel tempo, se mantieni il passo medio.'],
      byDistance: ['Una distanza ancora da raggiungere', 'Il tuo tempo per quella distanza, se mantieni il passo medio.'],
      time: ['Tempo', 'Il tuo tempo finora.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Come si usa Live Pace Speed Calculator?',
    intro: 'Imposta fino a 5 obiettivi, ognuno con una distanza e un tempo. Lo schermo ti mostra il passo che serve per ognuno da qui in poi, e il colore ti dice se stai andando abbastanza veloce.',
    sports: 'Non serve solo per correre. Live Pace Speed Calculator funziona in qualsiasi attività che misuri la distanza, come ciclismo, camminata o escursionismo, e mostra il passo o la velocità sullo schermo.',
    race: {
      label: 'Esempio: 5 km in 26:00, e 10 km in 52:00 o addirittura in 50:00',
      alt: 'Un orologio con Live Pace Speed Calculator al km 7, in 35:52. I 5 km sono in verde, completati in 25:40. Per fare 10 km in 52:00 chiede 5:22 al km, in bianco. Per fare 10 km in 50:00 chiede 4:42 al km, in rosso.',
      says: [
        'Parti a 5:20 al km. Tutti e tre gli obiettivi chiedono di più, quindi sono in rosso.',
        'Acceleri a 4:50. Ora basta per tutti, e diventano bianchi.',
        '5 km in 25:40. Il primo obiettivo diventa verde, con il tuo tempo.',
        'A 5:06 al km ce la fai per i 52:00. Per i 50:00 non basta.',
        'I 50 minuti scadono a 9,77 km. Quell’obiettivo resta in rosso.',
        'L’altro è ancora possibile.',
        '10 km in 51:10. Due obiettivi su tre.'
      ]
    },
    steps: {
      title: 'Configuralo in 4 passaggi',
      install: {
        title: 'Installalo',
        text: 'Entrambi i pulsanti aprono lo store Connect IQ e ti danno lo stesso Live Pace Speed Calculator. Alcuni orologi si trovano solo con uno dei due: se il tuo non c’è, usa l’altro pulsante. Poi lascia che l’orologio si sincronizzi.',
        alt: 'L’app passa dal telefono all’orologio.'
      },
      goals: {
        title: 'Imposta gli obiettivi',
        text: 'Sul telefono, apri Live Pace Speed Calculator nell’app Connect IQ e tocca <b>Impostazioni</b>. Scegli quanti obiettivi vuoi, al massimo 5, poi dai a ognuno una distanza, in metri, e un tempo, in ore, minuti e secondi.',
        note: 'Due obiettivi possono avere la stessa distanza: un tempo alla tua portata e uno da sogno. Da lì puoi anche passare dal passo alla velocità.',
        alt: 'Le impostazioni sul telefono: 3 obiettivi, cioè 5000 metri in 26 minuti, 10000 metri in 52 minuti e 10000 metri in 50 minuti.'
      },
      add: {
        title: 'Dagli una pagina tutta sua',
        text: 'Sull’orologio, scegli l’attività che vuoi, per esempio Corsa, e crea una pagina dati solo per Live Pace Speed Calculator, con un unico campo:',
        note: 'Fai lo stesso per ogni attività in cui vuoi usarlo. I nomi cambiano un po’ da un orologio all’altro. Su un Instinct 2, scegli il layout a due campi.',
        alt: 'I menu dell’orologio, uno dopo l’altro, fino a Live Pace Speed Calculator.'
      },
      go: {
        title: 'Si parte',
        text: 'Avvia l’attività, scorri fino alla pagina di Live Pace Speed Calculator e segui il passo dell’obiettivo che vuoi raggiungere.',
        alt: 'L’orologio passa da un’altra pagina dati a quella di Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Che cosa ti dice ogni numero',
      alt: 'La pagina di Live Pace Speed Calculator al km 7 dell’esempio.',
      dist: ['Distanza', 'Quanta strada hai già fatto.'],
      own: ['Il tuo passo', 'Alterna la tua media ({avg}) e il passo attuale ({now}). Rosso quando vai più piano della tua media.'],
      reached: ['Un obiettivo già raggiunto', 'Diventa verde e mostra il tuo tempo.'],
      enough: ['Un obiettivo in bianco', 'Il passo che serve da qui in poi. Bianco vuol dire che in questo momento vai abbastanza veloce. La riga sopra alterna la distanza e il tempo dell’obiettivo.'],
      faster: ['Un obiettivo in rosso', 'Devi andare più veloce di adesso. Se il tempo scade prima che tu ci arrivi, resta rosso e mostra fin dove eri.'],
      time: ['Tempo', 'Il tuo tempo finora.']
    }
  },
  'football-matches': {
    title: 'Come si usa il quadrante Football Matches?',
    intro: 'Scegli le tue squadre una volta sola, e l’orologio ti mostra la prossima partita, il risultato in diretta e chi ha segnato.',
    also: 'Segui club e nazionali, fino a 200 squadre.',
    race: {
      label: 'Esempio: il giorno della partita',
      alt: 'Un orologio con il quadrante Football Matches alle 17:40: Harbor 2–1 Oakvale, in diretta, 86º minuto, ultimo gol di Costa.',
      slider: 'Tempo',
      says: [
        'Prima della partita vedi chi gioca e quando.',
        'Mezz’ora prima comincia il conto alla rovescia.',
        'Calcio d’inizio. Vedi il minuto, il risultato e chi ha segnato.',
        'Intervallo.',
        'Secondo tempo. Il risultato si aggiorna più o meno ogni 5 minuti.',
        'È finita, e il risultato finale resta per circa mezz’ora.',
        'Poi arriva la tua prossima partita, con l’ultimo risultato sopra.'
      ]
    },
    steps: {
      title: 'Configuralo in 4 passaggi',
      install: {
        title: 'Installalo',
        text: 'Entrambi i pulsanti aprono lo store Connect IQ e ti danno lo stesso quadrante. La prova gratuita è disponibile per meno orologi: se il tuo non c’è, usa l’altro pulsante. Poi lascia che l’orologio si sincronizzi.',
        then: 'Se non è ancora sullo schermo dell’orologio, sceglilo da lì:',
        alt: 'Sul telefono viene installato il quadrante. Poi l’orologio si sincronizza e lo riceve.'
      },
      code: {
        title: 'Ottieni il codice',
        text: 'La prima volta, l’orologio mostra un codice di 5 caratteri. Tieni il telefono vicino, collegato all’orologio e a internet. Può volerci qualche minuto.',
        alt: 'L’orologio aspetta il codice e poi lo mostra: ZA8MG.'
      },
      teams: {
        title: 'Scegli le tue squadre',
        text: 'Dal telefono o dal computer, apri {page}, scrivi il codice e seleziona le squadre che segui. Se due giocano nello stesso momento, l’orologio mostra quella più in alto nel tuo elenco: mettile nell’ordine che preferisci.',
        note: 'Vuoi cambiare squadre più avanti? Apri la stessa pagina e scrivi lo stesso codice. Se non ce l’hai più, lo trovi nelle impostazioni dell’app.',
        alt: 'Nella pagina si scrive il codice, si selezionano due squadre, si mettono in ordine ed è fatta.'
      },
      go: {
        title: 'Tutto qui',
        text: 'In pochi minuti l’orologio mostra la prossima partita. Nei giorni di partita cambia da solo, quindi non c’è niente da aprire o avviare.',
        note: 'Le notizie arrivano tramite il telefono, quindi tienilo vicino e connesso a internet.',
        alt: 'Il codice sull’orologio lascia il posto alla prossima partita: Harbor contro Oakvale, oggi alle 16:00.'
      }
    },
    parts: {
      title: 'Che cosa c’è sullo schermo',
      alt: 'Un orologio con il quadrante Football Matches durante una partita, con tutto quello che mostra.',
      date: ['La data e l’ora', 'Nelle impostazioni puoi aggiungere i secondi.'],
      data: ['Due numeri tuoi', 'Frequenza cardiaca e batteria, finché non ne scegli altri nelle impostazioni.'],
      tag: ['Che cosa succede ora', '{live} mentre si gioca. Nella mezz’ora prima compare {soon}.'],
      minute: ['Il minuto', 'Da quanto si gioca o quanto manca al calcio d’inizio. Resta vuoto quando non c’è un minuto ufficiale, come nell’intervallo.'],
      state: ['La competizione', 'E la fase della partita. Prima c’è l’ora del calcio d’inizio, dopo c’è {end}.'],
      score: ['Il risultato', 'La squadra di casa è a sinistra.'],
      goal: ['L’ultimo gol', 'Chi ha segnato e quando, se la notizia lo riporta.']
    }
  },
  'route-silhouette': {
    title: 'Come si usa Route Silhouette?',
    intro: 'Vai a correre, in bici o a fare un’escursione, e il disegno del tuo percorso compare sul quadrante, con distanza, passo e tempo. Arriva da Strava, da solo.',
    also: 'Ci sono due versioni, una gratuita e una Premium. Si configurano allo stesso modo, quindi questa risposta vale per tutte e due.',
    race: {
      label: 'Esempio: dalla tua attività al tuo quadrante',
      alt: 'Un orologio con Route Silhouette: il disegno di un percorso in rosso, 8.20 km, passo 5:30 e tempo 45.06.',
      slider: 'Esempio',
      says: [
        'Esci come al solito e registra l’attività.',
        'Salvala, e va su Strava.',
        'L’orologio la cerca da solo. Di solito bastano pochi minuti, al massimo un’ora.',
        'Eccolo: il tuo percorso, con distanza, passo e tempo.'
      ]
    },
    versions: {
      title: 'Gratuita o Premium?',
      free: ['Quella gratuita', [
        'Il tuo percorso, con la distanza, il passo o la velocità, e il tempo.',
        'Un solo layout, e i colori li scegli tu.'
      ]],
      premium: ['Premium', [
        'Tre layout, con o senza un’immagine sullo sfondo.',
        'Più cose da mostrare: frequenza cardiaca, batteria, passi, la prossima alta o bassa marea e altri numeri della tua giornata.',
        'Scegli tu quale attività resta sullo schermo e che cosa vederne.'
      ]],
      note: 'Sono due app separate. Se passi dall’una all’altra, in quella nuova devi ottenere un codice e collegare di nuovo Strava.'
    },
    steps: {
      title: 'Configuralo in 4 passaggi',
      install: {
        title: 'Installalo',
        text: 'Il primo pulsante è la versione gratuita. Gli altri due ti danno la stessa Premium. Se il tuo orologio non c’è in quello con la prova gratuita, usa l’ultimo. Poi lascia che l’orologio si sincronizzi.',
        then: 'Se non è ancora sullo schermo dell’orologio, sceglilo da lì:',
        free: 'La versione gratuita.',
        trial: 'Premium. {h} ore gratis. Poi decidi tu.',
        buy: 'Premium. Con il pagamento ufficiale di Garmin.',
        alt: 'Sul telefono viene installato il quadrante. Poi l’orologio si sincronizza e lo riceve.'
      },
      code: {
        title: 'Ottieni il codice',
        text: 'La prima volta, l’orologio chiede un codice e lo mostra entro 5 minuti. Ha 4 caratteri. Tieni il telefono vicino e connesso a internet.',
        note: 'Un codice dura un’ora. Poi l’orologio ne mostra uno nuovo, quindi usa sempre quello che vedi sullo schermo.',
        alt: 'L’orologio aspetta il codice e poi lo mostra: K7P2.'
      },
      strava: {
        title: 'Collega Strava',
        text: 'Dal telefono o dal computer, apri {page}, scrivi il codice e tocca <b>Next</b>. Accedi a Strava, lascia le caselle selezionate e autorizza. Hai finito quando leggi <b>Paired Successfully</b>.',
        note: 'Le tue attività devono arrivare su Strava da sole. Se ancora non succede, collega prima Strava nell’app Garmin Connect.',
        alt: 'Nella pagina si scrive il codice. Poi Strava chiede l’autorizzazione, e l’orologio è collegato.'
      },
      go: {
        title: 'Aspetta il percorso',
        text: 'La tua ultima attività con GPS compare in circa 10 minuti. Da lì in poi, ogni nuova attività arriva da sola, di solito in pochi minuti e sempre entro un’ora circa.',
        alt: 'Il quadrante ancora senza dati, poi con il percorso, 8.20 km, passo 5:30 e tempo 45.06.'
      }
    },
    parts: {
      title: 'Che cosa c’è sullo schermo',
      alt: 'Un orologio con la versione gratuita di Route Silhouette, con tutto quello che mostra.',
      route: ['Il tuo percorso', 'Il disegno della tua ultima attività con una mappa.'],
      dist: ['Distanza', 'In chilometri o miglia.'],
      pace: ['Passo', 'La tua media. Se preferisci, puoi mostrare la velocità.'],
      time: ['Tempo', 'Quanto tempo hai passato in movimento, in minuti e secondi. Con le ore diventa così: 1:00.40.'],
      clock: ['L’ora e la data', 'I secondi compaiono quando alzi il polso.'],
      note: 'Questa è la versione gratuita. Premium mostra le stesse cose e altre ancora, nel layout che scegli tu.'
    },
    trouble: {
      title: 'Se il percorso non compare o ci mette troppo',
      intro: 'Controlla un punto alla volta, partendo dal più semplice.',
      list: {
        map: ['L’attività è su Strava, con una mappa?', 'L’orologio la prende da lì. Un’attività senza mappa, come una sul tapis roulant, non ha percorso, quindi l’orologio tiene l’ultima che ce l’aveva.'],
        phone: ['Il telefono è vicino?', 'L’orologio cerca il percorso tramite il telefono, e solo mentre Route Silhouette è il quadrante in uso. Controlla che l’orologio sia collegato e che il telefono sia connesso a internet.'],
        hour: ['È passata un’ora?', 'Di solito bastano pochi minuti, ma può volerci anche un’ora.'],
        activity: ['In Premium, è impostata per seguire le tue attività?', 'Nelle impostazioni, <b>{activity}</b> deve essere su <b>{latest}</b>. Altrimenti resta quella che hai scelto.'],
        code: ['Sull’orologio c’è un codice di 4 caratteri?', 'Allora Strava non è collegato. Apri {page}, scrivi il codice che vedi adesso sullo schermo e lascia le caselle selezionate in Strava.'],
        stopped: ['Funzionava e poi ha smesso?', 'Apri {page} e tocca <b>Reconnect with Strava</b>. Per questo non serve un codice. Se l’orologio ne mostra uno nuovo, scrivilo lì.'],
        kzl: ['Chiede un codice di kzl.io?', 'Quello è un altro codice: la tua prova gratuita di Premium è finita. Ecco [come risolvere i problemi con un acquisto o una prova gratuita](#purchase-and-trial).'],
        help: ['Ancora niente?', 'Scrivimi. Nella pagina dell’app sullo store Connect IQ, tocca l’opzione per segnalare un problema e scrivi quale orologio hai.']
      }
    }
  },
  'which-data-field': {
    title: 'Quale campo dati fa per me?',
    has: 'A che cosa serve ognuno, uno accanto all’altro',
    intro: 'Parti da quello che vuoi sapere durante l’attività. Funzionano tutti ovunque si misuri una distanza, non solo nella corsa.',
    free: 'Gratis',
    when: 'Usalo quando',
    how: 'Come si usa',
    groups: {
      finish: 'Quando arriverò?',
      pace: 'A che passo devo andare?',
      fans: 'Gli altri possono seguirmi?'
    },
    apps: {
      'live-time-predictor': ['Il tempo finale previsto per un massimo di 5 distanze insieme, se mantieni il passo medio.', 'non hai un tempo in mente e vuoi solo vedere dove ti porta il passo di oggi.'],
      'live-predictor-premium': ['Fa lo stesso, e in più ti dice fin dove arrivi in un tempo stabilito. Può mostrare anche la velocità e il passo attuale.', 'il tuo obiettivo è un tempo, come un test di 12 minuti o un’ora in bici, oppure vuoi queste cose in più.'],
      pacer: ['Una distanza e un tempo da fare. Ti mostra il passo che serve da qui in poi e quanto sei in vantaggio o in ritardo.', 'hai un solo obiettivo: arrivare in un certo tempo.'],
      'split-pacer-pro': ['Un obiettivo per il traguardo e fino a 4 intertempi lungo il percorso, ognuno con il suo tempo o il suo passo.', 'il tuo passo cambia strada facendo, come su un percorso collinare, o hai un piano per ogni tratto.'],
      'live-pace-speed-calculator': ['Fino a 5 obiettivi uno accanto all’altro, ognuno con il passo che serve. A colpo d’occhio vedi per quali vai abbastanza veloce.', 'hai più di un obiettivo in mente, come un tempo sicuro e uno da sogno.'],
      tracker: ['Una pagina in cui chiunque abbia il tuo codice vede la distanza, il tempo e il passo, aggiornati ogni 5 minuti.', 'amici e familiari vogliono seguire la tua attività da lontano.']
    },
    notes: { finish: 'Live Predictor Premium fa tutto quello che fa Live Time Predictor, quindi te ne serve solo uno dei due.' }
  },
  settings: {
    title: 'A che cosa serve ogni impostazione',
    intro: 'Sul telefono, apri {name} nell’app Connect IQ e tocca <b>Impostazioni</b>. Qui le trovi nello stesso ordine, ognuna con il valore preimpostato. Una modifica vale dalla prossima volta che apri l’attività sull’orologio.',
    faceIntro: 'Sul telefono, apri {name} nell’app Connect IQ e tocca <b>Impostazioni</b>. Nella maggior parte degli orologi puoi cambiarle anche da lì: tieni premuto MENU, scegli <b>{face}</b>, premi START e poi <b>{customize}</b>. Qui le trovi nello stesso ordine, ognuna con il valore preimpostato.',
    on: 'Attivato',
    off: 'Disattivato',
    upTo: { 3: 'Lo stesso per 2 e 3.', 4: 'Lo stesso per 2, 3 e 4.', 5: 'Lo stesso per 2, 3, 4 e 5.' },
    drink: 'Bevi',
    same: {
      unit: 'Come l’orologio mostra a che andatura vai.',
      invert: 'Nero su bianco, invece di bianco su nero.',
      heart: 'Un arco colorato lungo il bordo dello schermo, con la frequenza cardiaca e la sua zona. C’è solo sugli schermi rotondi a colori.',
      window: 'Il passo attuale è la media degli ultimi secondi, e qui decidi quanti. Con più secondi è più stabile, con meno reagisce più in fretta.',
      rotate: 'Utile quando hai più obiettivi di quanti ne entrino sullo schermo. Una volta completati tutti quelli che vedi, il primo lascia il posto al successivo del tuo elenco.',
      count: 'Quanti ne vedi alla volta. Con meno, i numeri sono più grandi.',
      alert: 'L’orologio vibra e mostra un messaggio a intervalli regolari, per esempio per ricordarti di bere. Puoi averne fino a 3.',
      message: 'Che cosa dice l’avviso. Compare accanto alla parola {time}, quindi scrivi poco.',
      each: 'Se il numero successivo conta minuti o metri.',
      every: 'Ogni quanto torna l’avviso. In minuti, 15 vuol dire ogni 15 minuti. In metri, 5000 vuol dire ogni 5 km.',
      lasts: 'Per quanti secondi il messaggio resta sullo schermo.'
    },
    pacer: {
      distance: 'Quanta strada farai, in metri. 10 km sono 10000.',
      time: 'Il tempo che vuoi fare. Per 50 minuti: 0, 50 e 0.',
      swap: 'Il passo medio e quello attuale si alternano sullo schermo. Qui decidi per quanti secondi resta ognuno.',
      summary: 'Quando salvi l’attività, Garmin Connect conserva anche il tuo obiettivo, il tempo finale e il passo medio.',
      laps: 'Utile quando l’orologio e i cartelli del percorso non coincidono. Premi il tasto Lap quando passi davanti a un cartello, e la distanza sale al prossimo giro intero. Disattiva i giri automatici nell’attività, altrimenti fanno la stessa cosa.',
      near: 'Se attivi anche questa, il tasto Lap ti porta al giro intero più vicino, in più o in meno. Aiuta quando l’orologio è un po’ in anticipo sui cartelli.',
      lap: 'Quanto distano i cartelli tra loro. 1000 vuol dire uno ogni chilometro.',
      countdown: 'Mostra il tempo che resta fino al tuo obiettivo, invece della distanza che manca.',
      note: 'Alcuni orologi hanno meno impostazioni. I più vecchi hanno solo la distanza e il tempo.'
    },
    'split-pacer-pro': {
      distance: 'Quanta strada farai, in metri. 10 km sono 10000.',
      usePace: 'Come imposti l’obiettivo finale. Disattivato: con il tempo qui sotto. Attivato: con il passo.',
      time: 'Il tempo che vuoi fare, se il tuo obiettivo è un tempo. Per 50 minuti: 0, 50 e 0.',
      pace: 'Il tuo passo medio al chilometro dalla partenza all’arrivo, se il tuo obiettivo è un passo.',
      count: 'Quanti intertempi vuoi prima del traguardo. Con 0 c’è solo il traguardo. Su alcuni orologi si arriva al massimo a 2.',
      split: 'A che distanza dalla partenza si trova l’intertempo, in metri. Comincia dal più vicino.',
      splitUsePace: 'Come imposti l’obiettivo di questo intertempo. Disattivato: con un tempo. Attivato: con un passo.',
      splitGoal: 'Quando vuoi arrivarci, sempre contando dalla partenza: un tempo o un passo medio. Conta solo quello che hai scelto qui sopra.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect salva un grafico di ogni previsione, dalla partenza all’arrivo. Attivala per conservare solo i tuoi tempi finali.',
      distance: 'La distanza di cui vuoi sapere il tempo finale, in metri. 10 km sono 10000. Non le usi tutte e 5? Lascia le altre come sono.',
      rotate: 'Utile quando hai più distanze di quante ne entrino sullo schermo. Una volta completate tutte quelle che vedi, la prima lascia il posto alla successiva del tuo elenco.'
    },
    tracker: {
      id: 'Il codice che condividi, lo stesso che vedi sull’orologio. Se c’è scritto <b>undefined</b>, apri una volta un’attività con Tracker e torna qui.',
      newId: 'La tua prossima attività riceve un nuovo Track ID. Poi l’opzione si disattiva da sola, così quello nuovo resta.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect salva un grafico di ogni previsione, dalla partenza all’arrivo. Attivala per conservare solo i tuoi risultati finali.',
      useTime: 'Che tipo di obiettivo è. Disattivato: una distanza, e vedi quando ci arrivi. Attivato: un tempo, e vedi fin dove arrivi.',
      distance: 'L’obiettivo, quando è una distanza. Va in metri, quindi 10 km sono 10000.',
      time: 'L’obiettivo, quando è un tempo. Per mezz’ora: 0, 30 e 0.',
      window: 'Il passo attuale è la media degli ultimi secondi, e qui decidi quanti. È quello che rende il tuo passo verde o rosso. Con più secondi è più stabile, con meno reagisce più in fretta.',
      after: 'Quanti secondi passano prima che comincino i grafici in Garmin Connect. Il valore preimpostato è 10 o 60, a seconda del pulsante che hai usato nello store.',
      mode: 'Che cosa vedi come tuo passo: la media ({avg}), quello attuale ({now}) o tutti e due a turno.',
      swap: 'Quando si alternano, per quanti secondi resta ognuno.',
      noTotal: 'Garmin Connect salva anche un grafico con tempo e distanza insieme. Attivala per farne a meno.',
      nothing: 'A Garmin Connect non arriva niente. Sull’orologio tutto funziona allo stesso modo.',
      note: 'Alcuni orologi hanno meno impostazioni: al massimo 3 obiettivi e nessun avviso.'
    },
    'football-matches': {
      code: 'Il codice che l’orologio ha mostrato la prima volta. Con questo puoi cambiare le tue squadre quando vuoi, su {page}. Il codice in sé non si può cambiare.',
      competition: 'Il campionato o la coppa, sia della prossima partita sia di quella in corso.',
      venue: 'Lo stadio della prossima partita, quando si sa.',
      kickoff: 'A che ora comincia la tua prossima partita.',
      teams: 'I nomi completi delle squadre. Disattivala per vedere solo le tre lettere.',
      seconds: 'Mostra i secondi accanto all’ora, finché guardi l’orologio.',
      format: 'Come è impostato l’orologio, oppure sempre 24 ore o sempre AM e PM.',
      previous: 'L’ultimo risultato resta sullo schermo, sopra la prossima partita.',
      sides: 'I due numeri sotto la data. Puoi scegliere passi, calorie, il meteo, la prossima alta o bassa marea e altri. L’elenco dipende da che cosa misura il tuo orologio.',
      note: 'Gli schermi più piccoli hanno meno spazio, quindi alcuni orologi non hanno i nomi completi o la partita precedente.'
    },
    'route-silhouette': {
      title: 'A che cosa serve ogni impostazione della versione gratuita',
      premium: 'Qui non c’è niente da impostare. È l’indirizzo della versione Premium nello store.',
      seconds: 'Mostra i secondi accanto all’ora, finché guardi l’orologio.',
      background: 'Il colore dietro a tutto.',
      numbers: 'Il colore dell’ora, della data e dei numeri.',
      route: 'Il colore del disegno.',
      units: 'Se la distanza, il passo e la velocità sono in chilometri o in miglia.',
      show: 'Quale dei due vedi accanto al tempo della tua attività.'
    },
    'premium-route-silhouette': {
      title: 'A che cosa serve ogni impostazione di Premium',
      layout: 'Come è organizzato lo schermo.',
      activity: 'Quale attività vedi. Segui sempre l’ultima, resta su quella che c’è adesso o mostrane una scelta da te con un link.',
      link: 'L’indirizzo dell’attività che hai scelto, per l’opzione qui sopra. Incolla il link di una delle tue attività su Strava. Si può fare solo sul telefono.',
      fields: 'Che cosa mostra ogni numero accanto al percorso. Può riguardare l’attività, come distanza, passo e tempo, o la tua giornata, come i passi, la frequenza cardiaca e la prossima alta o bassa marea.',
      bottom: 'I tre numeri in basso, dallo stesso elenco. Scegli <b>{none}</b> per lasciarne uno vuoto.',
      separators: 'Le linee sottili tra le parti dello schermo.',
      show: 'Quale dei due vedi dove c’è scritto <b>{paceSpeed}</b>.',
      seconds: 'Mostra i secondi accanto all’ora, finché guardi l’orologio.',
      always: 'Che cosa resta quando lo schermo si attenua, sugli orologi con schermo sempre acceso. L’ora c’è sempre.',
      route: 'Il colore del disegno.',
      numbers: 'Il colore dell’ora e dei numeri.',
      labels: 'Il colore delle parole piccole, come {body}, e delle unità di misura.',
      accent: 'Il colore dei dettagli, come la data.',
      low: 'Per gli orologi senza schermo AMOLED. Quando non lo guardi, tieni il quadrante intero oppure solo il percorso e l’ora.',
      background: 'L’immagine dietro a tutto. Quelle che cominciano con Auto passano dal giorno alla notte seguendo il sole.',
      note: 'Alcuni orologi hanno meno impostazioni. Le immagini, per esempio, richiedono un orologio con più memoria.'
    },
    'live-pace-speed-calculator': {
      count: 'Quanti obiettivi vedi alla volta. Con meno, i numeri sono più grandi. Il valore preimpostato è 3 o 5, a seconda del pulsante che hai usato nello store.',
      goal: 'Un obiettivo è una distanza, in metri, e il tempo in cui vuoi completarla.',
      rotate: 'Utile quando hai più obiettivi di quanti ne entrino sullo schermo. Una volta conclusi tutti quelli che vedi, il primo lascia il posto al successivo del tuo elenco.',
      window: 'Il passo attuale è la media degli ultimi secondi, e qui decidi quanti. È quello che rende un obiettivo bianco o rosso. Con più secondi è più stabile, con meno reagisce più in fretta.',
      swap: 'Per quanti secondi resta ognuno quando due si alternano: il passo medio e quello attuale, oppure la distanza e il tempo di un obiettivo.'
    }
  }
};
