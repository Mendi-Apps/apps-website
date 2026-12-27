/* The words of /faq/it/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Domande frequenti',
    description: 'Come usare le app Garmin di M. Mendelson, passo dopo passo e con immagini.'
  },
  top: { pick: 'Scegli una domanda e la risposta si apre subito sotto.' },
  controls: { play: 'Riproduci', pause: 'Metti in pausa', again: 'Ricomincia', distance: 'Distanza percorsa' },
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
        text: 'Entrambi i pulsanti aprono lo store Connect IQ e ti danno lo stesso Pacer, quindi scegli quello che preferisci. Poi lascia che l’orologio si sincronizzi.',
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
      own: ['Il tuo passo', 'Alterna il passo medio ({avg}) e quello di questo momento ({now}).'],
      left: ['Quanto manca', 'La distanza che resta e il tuo tempo finale se mantieni il passo medio.'],
      need: ['Il passo che serve', 'Da qui all’arrivo. È quello da seguire.'],
      gap: ['In vantaggio o in ritardo', 'La differenza prevista all’arrivo rispetto all’obiettivo. Verde con − vuol dire in vantaggio; rosso con +, in ritardo.'],
      time: ['Tempo', 'Il tuo tempo finora.'],
      hr: ['L’arco colorato', 'La tua frequenza cardiaca e la sua zona, sugli orologi rotondi con schermo a colori. Puoi disattivarlo nelle impostazioni.']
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
  }
};
