/* The words of /faq/es/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Preguntas frecuentes',
    description: 'Cómo usar las apps de Garmin de M. Mendelson, paso a paso y con imágenes.'
  },
  controls: { play: 'Reproducir', pause: 'Pausar', again: 'Volver a empezar', distance: 'Distancia recorrida' },
  pacer: {
    title: '¿Cómo se usa Pacer Data Field?',
    intro: 'Dile la distancia y el tiempo que quieres hacer, y Pacer te muestra el ritmo que necesitas para lograrlo. ¿Una salida lenta? Lo recalcula al instante.',
    sports: 'No es solo para correr. Pacer funciona en cualquier actividad que mida la distancia, como ir en bici, caminar o hacer senderismo, y muestra el ritmo o la velocidad en la pantalla.',
    race: {
      label: 'Ejemplo: 10 km corriendo en 50:00',
      alt: 'Un reloj con Pacer en el km 5, a los 26:00. Prevé 52:00, muestra +2:00 en rojo y pide 4:48 por km.',
      says: [
        'Empiezas con calma, a 5:12 por km.',
        'La mitad en 26:00. A 4:48 por km desde aquí, todavía llegas.',
        'Aceleras a 4:40 y la diferencia se reduce.',
        'Ya está en verde: vuelves a estar dentro de tu objetivo.',
        'Sigue así y terminarás antes de tu objetivo.',
        'Terminado en 49:20, 40 segundos más rápido que tu objetivo. El resultado se queda en la pantalla.'
      ]
    },
    steps: {
      title: 'Configúralo en 4 pasos',
      install: {
        title: 'Instálalo',
        text: 'Los dos botones abren la tienda Connect IQ y te dan el mismo Pacer, así que elige el que prefieras. Después, deja que el reloj se sincronice.',
        trial: '{h} horas gratis. Después, tú decides.',
        buy: 'Con el pago oficial de Garmin.',
        alt: 'La app pasa del teléfono al reloj.'
      },
      goal: {
        title: 'Define tu objetivo',
        text: 'En el teléfono, abre Pacer en la app Connect IQ y toca <b>Ajustes</b>. La distancia va en metros: 10 km son 10000. El tiempo va en horas, minutos y segundos. Ahí también puedes cambiar de ritmo a velocidad.',
        alt: 'Los ajustes en el teléfono: distancia objetivo 10000, 0 horas, 50 minutos y 0 segundos.'
      },
      add: {
        title: 'Dale su propia pantalla',
        text: 'En el reloj, elige la actividad que quieras, por ejemplo Carrera, y crea una pantalla de datos solo para Pacer, con un único campo:',
        path: { hold: 'Mantén pulsado MENU', run: 'Carrera', settings: 'Ajustes de carrera', one: '1 campo', iq: 'Campos de Connect IQ' },
        note: 'Haz lo mismo en cada actividad en la que quieras usar Pacer. Los nombres cambian un poco de un reloj a otro. En un Instinct 2, elige el diseño de dos campos.',
        alt: 'Los menús del reloj, uno tras otro, hasta llegar a Pacer Data Field.'
      },
      go: {
        title: 'Empieza',
        text: 'Inicia la actividad y desplázate hasta la pantalla de Pacer. Después, solo tienes que seguir el ritmo que te pide.',
        alt: 'El reloj pasa de otra pantalla de datos a la de Pacer.'
      }
    },
    parts: {
      title: 'Qué te dice cada número',
      alt: 'La pantalla de Pacer en el km 5 del ejemplo.',
      dist: ['Distancia', 'Lo que ya has recorrido.'],
      own: ['Tu ritmo', 'Alterna entre tu ritmo medio ({avg}) y el de este momento ({now}).'],
      left: ['Lo que falta', 'La distancia que te queda y tu tiempo final si mantienes el ritmo medio.'],
      need: ['El ritmo que necesitas', 'De aquí a la meta. Este es el que debes seguir.'],
      gap: ['Por delante o por detrás', 'Cuánto te separará de tu objetivo al terminar. Verde con − significa por delante; rojo con +, por detrás.'],
      time: ['Tiempo', 'El tiempo que llevas.'],
      hr: ['El arco de colores', 'Tu frecuencia cardíaca y su zona, en relojes redondos con pantalla a color. Puedes desactivarlo en los ajustes.']
    }
  }
};
