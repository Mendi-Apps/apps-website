/* The words of /faq/es/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Preguntas frecuentes',
    description: 'Cómo usar las apps de Garmin de M. Mendelson, paso a paso y con imágenes.'
  },
  top: { pick: 'Elige una pregunta y la respuesta se abrirá justo debajo.' },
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
  },
  'split-pacer-pro': {
    title: '¿Cómo se usa Split Pacer Pro?',
    intro: 'Pon un objetivo para la meta y hasta 4 parciales por el camino, cada uno con su tiempo. La pantalla te muestra el ritmo que necesitas hasta el próximo parcial y con qué tiempo llegarías a la meta. ¿Tiempo perdido en una subida? Lo recalcula al instante.',
    sports: 'No es solo para correr. Split Pacer Pro funciona en cualquier actividad que mida la distancia, como ir en bici, caminar o hacer senderismo, y muestra el ritmo o la velocidad en la pantalla.',
    race: {
      label: 'Ejemplo: 10 km en 50:00, con parciales en el km 3 y en el km 6',
      alt: 'Un reloj con Split Pacer Pro en el km 4,5, entre los parciales del km 3 y del km 6. Prevé 30:30 en el km 6, muestra +0:30 en rojo y pide 4:45 por km. Debajo, la meta: 50:50, con 50 segundos de retraso.',
      says: [
        'Empiezas rápido, a 4:55 por km.',
        'Primer parcial, con 15 segundos de ventaja. El siguiente aparece solo.',
        'La subida te frena a 5:25. Gastas la ventaja y te quedas por detrás.',
        'Fin de la subida, con 1 minuto de retraso. De aquí a la meta hay que ir a 4:45 por km.',
        'En la bajada corres a 4:40 y la diferencia se reduce.',
        'Ya está en verde: vuelves a estar dentro de tu objetivo.',
        'Terminado en 49:40, 20 segundos más rápido que tu objetivo. El resultado se queda en la pantalla.'
      ]
    },
    steps: {
      title: 'Configúralo en 5 pasos',
      install: {
        title: 'Instálalo',
        text: 'Los dos botones abren la tienda Connect IQ y te dan el mismo Split Pacer Pro. La prueba gratis está disponible para menos relojes, así que, si el tuyo no aparece, usa el otro botón. Después, deja que el reloj se sincronice.',
        alt: 'La app pasa del teléfono al reloj.'
      },
      goal: {
        title: 'Define la meta',
        text: 'En el teléfono, abre Split Pacer Pro en la app Connect IQ y toca <b>Ajustes</b>. Lo primero es la meta final. La distancia va en metros aunque tu reloj muestre millas: 10 km son 10000. El tiempo va en horas, minutos y segundos.',
        alt: 'Los ajustes en el teléfono: distancia final 10000, 0 horas, 50 minutos y 0 segundos.'
      },
      splits: {
        title: 'Añade tus parciales',
        text: 'Más abajo, elige cuántos parciales quieres y pon la distancia y el tiempo de cada uno, del más corto al más largo. Los dos se cuentan desde la salida: 3 km en 15:00, 6 km en 30:00.',
        note: 'Algunos relojes admiten como máximo 2 parciales. Si prefieres poner un ritmo en lugar de un tiempo, la mayoría de los relojes tienen esa opción: es tu ritmo medio desde la salida, por km. Al final de la lista puedes cambiar la pantalla de ritmo a velocidad.',
        alt: 'Los ajustes en el teléfono: 2 parciales, 3000 metros en 15 minutos y 6000 metros en 30 minutos.'
      },
      add: {
        title: 'Dale su propia pantalla',
        text: 'En el reloj, elige la actividad que quieras, por ejemplo Carrera, y crea una pantalla de datos solo para Split Pacer Pro, con un único campo:',
        note: 'Haz lo mismo en cada actividad en la que quieras usarlo. Los nombres cambian un poco de un reloj a otro. En un Instinct 2, elige el diseño de dos campos.',
        alt: 'Los menús del reloj, uno tras otro, hasta llegar a Split Pacer Pro.'
      },
      go: {
        title: 'Empieza',
        text: 'Inicia la actividad, desplázate hasta la pantalla de Split Pacer Pro y sigue el ritmo que te pide. Cuando completas un parcial, tu resultado pasa a la parte de arriba y el siguiente aparece solo.',
        note: 'En la mayoría de los relojes, Garmin Connect muestra después tu tiempo en cada parcial.',
        alt: 'El reloj se desplaza hasta Split Pacer Pro. En el km 3 termina el primer parcial, en 14:45, y aparece el del km 6.'
      }
    },
    parts: {
      title: 'Qué te dice cada número',
      alt: 'La pantalla de Split Pacer Pro en el km 4,5 del ejemplo.',
      seg: ['El tramo actual', 'Dónde empieza y dónde termina.'],
      last: ['Tu último parcial', 'Su distancia, tu tiempo en ese punto y la diferencia con el objetivo.'],
      gap: ['Por delante o por detrás', 'Cuánto te separará de tu objetivo al terminar este tramo. Verde con − significa por delante; rojo con +, por detrás.'],
      need: ['El ritmo que necesitas', 'De aquí al final de este tramo. Este es el que debes seguir. Si aparece --, el tiempo que pusiste para este parcial ya se ha agotado.'],
      now: ['Tu ritmo en este momento', 'Verde cuando es suficiente, rojo cuando vas demasiado lento.'],
      eta: ['Tu tiempo en este parcial', 'El tiempo total que llevarás al llegar allí si mantienes tu ritmo medio.'],
      time: ['Tiempo', 'El tiempo que llevas.'],
      dist: ['Distancia', 'Lo que ya has recorrido. La barra se llena hasta el final del tramo.'],
      hr: ['El arco de colores', 'Tu frecuencia cardíaca y su zona, en relojes redondos con pantalla a color. Puedes desactivarlo en los ajustes.'],
      finish: ['La meta', 'A la izquierda, la distancia y el ritmo que necesitas para cumplir tu objetivo. A la derecha, con cuánta ventaja o retraso llegarás, y tu tiempo final. Después del último parcial, la meta pasa a ocupar el lugar principal.'],
      note: 'Algunos relojes, como los que no tienen pantalla a color, muestran menos números. En ellos, guíate por el signo: − es por delante, + es por detrás.'
    }
  }
};
