/* The words of /faq/it/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Domande frequenti',
    description: 'Come usare le app Garmin di M. Mendelson, passo dopo passo e con immagini.'
  },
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
  }
};
