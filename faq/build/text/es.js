/* The words of /faq/es/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Preguntas frecuentes',
    description: 'Cómo usar las apps de Garmin de M. Mendelson, paso a paso y con imágenes.'
  },
  top: { pick: 'Elige una pregunta y la respuesta se abrirá justo debajo.' },
  controls: { play: 'Reproducir', pause: 'Pausar', again: 'Volver a empezar', distance: 'Distancia recorrida' },
  groups: { apps: 'Todas las apps', 'watch-faces': 'Esferas', 'data-fields': 'Campos de datos' },
  general: {
    'not-showing': {
      title: 'Instalé una app, pero no aparece en el reloj. ¿Qué hago?',
      has: 'Esferas, campos de datos y el “IQ!” en la pantalla',
      intro: 'Al instalarla, todavía no aparece en la pantalla. Primero tiene que llegar al reloj, y después tú eliges dónde usarla.',
      cards: {
        sync: {
          title: '¿Llegó al reloj?',
          text: 'La app espera a la próxima sincronización. Con el reloj cerca del teléfono, abre la app Connect IQ, entra en tu dispositivo y abre la lista de esferas o la de campos de datos. Tu app debería estar ahí.',
          note: '¿Tienes más de un reloj? Comprueba que esté seleccionado el correcto.',
          alt: 'La app se instala en el teléfono. Después, el reloj se sincroniza y ya la tiene.'
        },
        face: {
          title: 'Una esfera: elígela en el reloj',
          text: 'Solo aparece cuando la eliges como esfera del reloj. Con Route Silhouette, por ejemplo:',
          note: 'Algunos relojes admiten pocas esferas, así que puede que antes tengas que quitar una.',
          alt: 'En el reloj: mantén pulsado MENU, abre Pantalla para el reloj, ve hasta Route Silhouette y elige Aplicar.'
        },
        field: {
          title: 'Un campo de datos: dale una pantalla',
          text: 'No es una app que se abre. Vive dentro de una actividad, en una pantalla que tú añades. Con Pacer, por ejemplo:',
          note: 'Garmin permite usar hasta 2 campos de datos de Connect IQ a la vez.',
          alt: 'En el reloj: mantén pulsado MENU, abre los ajustes de una actividad, añade una pantalla de datos con 1 campo y elige Pacer.'
        },
        iq: {
          title: 'Aparece “IQ!”',
          text: 'Garmin lo muestra cuando el reloj está esperando una actualización o cuando algo falló en la app. Actualiza el reloj. Si sigue ahí, quita la app desde Connect IQ, sincroniza, vuelve a instalarla y sincroniza otra vez.',
          note: '¿Ha vuelto a aparecer? Cuéntamelo: en la página de la app en la tienda Connect IQ, usa la opción de informar de un problema y dime qué reloj tienes.',
          alt: 'El reloj muestra IQ!. Después de una actualización, la esfera aparece.'
        }
      },
      list: {
        empty: ['Está ahí, pero sin ruta o sin partido', 'Falta conectar el reloj con Strava o elegir tus equipos. Mira [qué hacer en Route Silhouette](#route-silhouette-trouble) y [en Football Matches](#football-matches-code).'],
        asks: ['Está ahí, pero pide un código de kzl.io', 'La prueba gratis se terminó. Mira [cómo resolver un problema con una compra o una prueba gratis](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: '¿Cómo cambio el aspecto y las opciones de una app?',
      has: 'Desde el teléfono o en el propio reloj',
      intro: 'Desde el teléfono se puede siempre. Las esferas, en la mayoría de los relojes, también se pueden cambiar en el propio reloj.',
      start: 'START',
      customize: 'Personalizar',
      cards: {
        phone: {
          title: 'Desde el teléfono',
          text: 'En la app Connect IQ, entra en tu dispositivo y abre la lista de esferas o la de campos de datos. Elige la app, toca <b>Ajustes</b>, cambia lo que quieras y guarda los cambios.',
          alt: 'En el teléfono, el color de la ruta cambia de rojo a blanco. Después, cambia en el reloj.'
        },
        watch: {
          title: 'En el propio reloj',
          text: 'Solo se puede con las esferas, en la mayoría de los relojes:',
          note: 'Si no aparece Personalizar, usa el teléfono.',
          alt: 'En el reloj: mantén pulsado MENU, abre Pantalla para el reloj, pulsa START, elige Personalizar y cambia el color de la ruta a blanco.'
        }
      },
      list: {
        same: ['Lo cambié y no pasó nada', 'Guarda los cambios antes de salir de los ajustes y deja el teléfono cerca del reloj. Un campo de datos cambia la próxima vez que abres la actividad.'],
        each: ['¿Qué hace cada opción?', 'Está al final de la respuesta de cada app, una por una:']
      }
    },
    'trial-or-not': {
      title: '¿Qué botón de la tienda elijo, “{try}” o “{gpay}”?',
      has: 'Con prueba gratis (Kiezel Pay) o sin ella (Garmin Pay)',
      intro: 'La app es la misma con cualquiera de los dos, y pagas una sola vez, sin suscripción. Lo que cambia es quién se encarga del pago: Kiezel Pay o Garmin.',
      list: {
        trial: ['Prueba gratis', '{h} horas. Después, tú decides.', 'No hay. Pagas, y la app es tuya.'],
        where: ['Dónde se paga', 'En [kzl.io/code](https://kzl.io/code), desde el teléfono o el ordenador. El reloj muestra el código que tienes que escribir ahí.', 'En la propia tienda Connect IQ, con tu cuenta de Garmin.'],
        ways: ['Formas de pago', 'Tarjetas, PayPal y otras opciones que dependen de tu país. Aquí es donde hay más.', 'Visa, Mastercard, American Express y Discover, en los países donde Garmin vende apps.'],
        memory: ['Relojes con poca memoria', 'La app también lleva dentro la parte que gestiona tu licencia, y eso ocupa memoria. Por eso, en estos relojes puede ser un poco más sencilla o no estar disponible de esta forma.', 'De la licencia se encarga la tienda, así que la app tiene toda la memoria para ella. Por eso está disponible en algunos relojes más.'],
        again: ['Volver a instalarla', 'No pagas dos veces. Desbloquéala en [kzl.io/unlock](https://kzl.io/unlock) con el correo que usaste para pagar.', 'No pagas dos veces. Funciona en cualquier reloj compatible de tu cuenta de Garmin.'],
        back: ['Devolución del dinero', 'En un plazo de 30 días, a través del [soporte de Kiezel Pay](https://kiezelpay.com/contact).', 'En un plazo de 48 horas, en la app Connect IQ.']
      },
      notes: [
        'Garmin Pay es también el nombre de la cartera con la que pagas acercando el reloj en las tiendas. No la necesitas en el reloj para comprar una app.',
        '¿Sigues con dudas? Elige lo que más te convenga: la app es la misma. Si tu reloj no está en una de las páginas, prueba con la otra. Y si ya la compraste, mira [cómo resolver un problema con una compra o una prueba gratis](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: '¿Cómo resuelvo un problema con una compra o una prueba gratis?',
      has: 'Códigos, pagos, recibos y reembolsos',
      intro: 'Busca lo que te está pasando. Algunas respuestas dependen del botón que usaste en la tienda: “{try}” es con Kiezel Pay, y “{gpay}” es con Garmin.',
      list: {
        over: ['El reloj muestra un código de kzl.io', 'Tus {h} horas gratis se terminaron. Para quedarte con la app, abre [kzl.io/code](https://kzl.io/code), escribe el código que aparece en el reloj y paga ahí. Deja el reloj conectado al teléfono y se desbloqueará solo en 5 minutos como máximo. ¿No la quieres? Solo tienes que quitarla. Nunca se te cobra nada automáticamente.'],
        expired: ['El código no funciona', 'Cada código dura una hora. Reinicia el reloj para que te dé uno nuevo y comprueba que escribiste el que está ahora en la pantalla.'],
        other: ['Prefiero pagar de la otra forma', 'Instala la app de nuevo con el otro botón de la tienda y quita la primera. Aquí tienes [la comparación entre las dos](#trial-or-not).'],
        paid: ['Ya pagué y me sigue pidiendo un código', 'Abre [kzl.io/unlock](https://kzl.io/unlock) y escribe el código del reloj y el correo que usaste para pagar. Tiene que ser el mismo correo. ¿Era un paquete de apps (bundle)? Mira [cómo desbloquear las apps del paquete](#bundle).'],
        none: ['Pagué en la tienda y no recibí ningún código', 'No te hace falta. Con “{gpay}”, la app ya viene desbloqueada. Si la que muestra un código es Route Silhouette o Football Matches, no tiene que ver con el pago: es para [conectar Strava](#route-silhouette-strava) o [elegir tus equipos](#football-matches-teams).'],
        receipt: ['Quiero ver una compra antigua o su recibo', 'Con Kiezel Pay, está en [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Con Garmin, abre la app Connect IQ, toca tu foto de perfil y entra en el historial de compras.'],
        back: ['Quiero que me devuelvan el dinero', 'Con Kiezel Pay, escribe a [su soporte](https://kiezelpay.com/contact) en un plazo de 30 días. Con Garmin tienes 48 horas: en el historial de compras de la app Connect IQ, elige la app, informa de un problema y solicita el reembolso.'],
        free: ['¿Qué apps son gratis?', '{free}. No tienen nada que desbloquear.']
      }
    },
    bundle: {
      title: 'Compré un paquete de apps (bundle), pero el reloj me sigue pidiendo que compre. ¿Qué hago?',
      has: 'Cómo desbloquear cada app con tu compra en Kiezel Pay',
      intro: 'No tienes que pagar nada más. Cada app del paquete trae su propia prueba gratis de {h} horas y, cuando termina, el reloj muestra un código. Ese es el momento de desbloquear la app, una sola vez, con la compra que ya hiciste.',
      cards: {
        code: {
          title: 'Abre la dirección que sale en el reloj',
          text: 'Es [kzl.io/code](https://kzl.io/code). Ábrela en el teléfono o en el ordenador.',
          alt: 'Termina la prueba gratis de una app, y el reloj muestra la dirección kzl.io/code y un código.'
        },
        choose: {
          title: 'Elige “Already Purchased”',
          text: 'No escribas el código en esta primera página, porque lleva a una compra nueva. Toca <b>Already Purchased</b> (ya lo compré).',
          alt: 'En el teléfono, la página pide un código, y un dedo toca Already Purchased.'
        },
        unlock: {
          title: 'Escribe tu correo y el código',
          text: 'Usa el correo con el que compraste el paquete y el código que sale ahora en el reloj. Después, toca <b>Unlock</b> (desbloquear).',
          alt: 'En el teléfono, el correo y el código ya están escritos, y un dedo toca Unlock.'
        },
        open: {
          title: 'Espera a que la app se desbloquee',
          text: 'Tarda 5 minutos como máximo. Deja el reloj conectado al teléfono, y el teléfono a internet.',
          note: '¿Sigue ahí el código? Si es un campo de datos, sal de la actividad y vuelve a abrirla.',
          alt: 'El código desaparece de la pantalla del reloj, y la app vuelve.'
        }
      },
      list: {
        each: ['¿Tengo que hacer esto con todas las apps?', 'Sí, una vez con cada una, cuando te lo pida. El correo es siempre el mismo, y el código es el que muestra esa app. Si tu paquete incluye las apps que lance más adelante, con ellas funciona igual.'],
        none: ['Una de las apps no muestra ningún código', 'Entonces no hay nada que hacer. O sigue en su prueba gratis, o ya está desbloqueada.'],
        expired: ['La página no acepta el código', 'Cada código dura una hora. Reinicia el reloj para recibir uno nuevo.'],
        email: ['La página dice que no la he comprado', 'Comprueba que el correo sea el que recibió el recibo del paquete y que esta app forme parte de él. Si todo está bien, escribe al [soporte de Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['La tienda me pide que pague antes de instalar', 'Esa es la versión “{gpay}”, que se paga a Garmin. Tu paquete es de Kiezel Pay: instala la app con el botón “{try}”.']
      }
    },
    internet: {
      title: '¿Por qué una app pide permiso para usar internet?',
      has: 'Para qué sirve y cuáles no lo necesitan',
      intro: 'Porque necesita algo que no está en el reloj. La conexión pasa por el teléfono, y solo hay tres motivos.',
      list: {
        license: ['Para gestionar tu licencia', 'Todas las apps instaladas con “{try}” lo necesitan, para medir el tiempo de la prueba gratis y para desbloquearse cuando pagas.'],
        data: ['Para traerte algo de internet', 'Tu ruta de Strava, el marcador de un partido o la próxima marea alta o baja en una esfera. Tracker usa internet para mostrar tu actividad a quienes te siguen.'],
        usage: ['Para enviar un pequeño registro de uso', 'Cosas como en qué reloj está la app. Mira [qué se recoge](#usage-data).'],
        offline: ['Algunas ni siquiera lo piden', 'Con “{gpay}”, son estas: {offline}.']
      }
    },
    'usage-data': {
      title: '¿Las apps recogen datos sobre cómo las uso?',
      has: 'Qué se recoge y qué no se recoge nunca',
      intro: 'Sí, unos pocos: cosas como el modelo y el idioma del reloj, y el año de nacimiento y el sexo que figuran en tu perfil de Garmin. Nunca tu nombre, tu correo ni tu cuenta de Garmin. Nada se vende ni se usa para anuncios. La política de privacidad lo explica todo, también cómo pedir que se borren.',
      read: 'Leer la política de privacidad'
    }
  },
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
        text: 'Los dos botones abren la tienda Connect IQ y te dan el mismo Pacer. La prueba gratis está disponible para menos relojes, así que, si el tuyo no aparece, usa el otro botón. Después, deja que el reloj se sincronice.',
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
      own: ['Tu ritmo', 'Alterna entre tu ritmo medio ({avg}) y el actual ({now}).'],
      left: ['Lo que falta', 'La distancia que te queda y tu tiempo final si mantienes el ritmo medio.'],
      need: ['El ritmo que necesitas', 'De aquí a la meta. Este es el que debes seguir.'],
      gap: ['Por delante o por detrás', 'Cuánto te separará de tu objetivo al terminar. Verde con − significa por delante; rojo con +, por detrás.'],
      time: ['Tiempo', 'El tiempo que llevas.'],
      hr: ['El arco de colores', 'Tu frecuencia cardíaca y su zona, en la mayoría de los relojes redondos con pantalla a color. Puedes desactivarlo en los ajustes.']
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
  },
  'live-time-predictor': {
    title: '¿Cómo se usa Live Time Predictor?',
    intro: 'Te muestra tu tiempo final en hasta 5 distancias a la vez, mientras todavía vas de camino. ¿Hoy cae un récord? Lo verás venir.',
    sports: 'No es solo para correr. Live Time Predictor funciona en cualquier actividad que mida la distancia, como ir en bici, caminar o hacer senderismo.',
    race: {
      label: 'Ejemplo: 10 km corriendo, con una mejor marca de 52:00',
      alt: 'Un reloj con Live Time Predictor en el km 6, en 31:30. Los 5 km están en verde, hechos en 26:30. Predice 52:30 para 10 km, 1:18:45 para 15 km, 1:50:45 para 21,1 km y 3:41:31 para 42,2 km.',
      says: [
        'Empiezas con calma. A este ritmo, los 10 km te llevan unos 55 minutos.',
        'Aceleras a 5:00 por km, y todas las predicciones empiezan a bajar.',
        '5 km en 26:30. Se pone en verde, y tu tiempo se queda ahí.',
        'El tiempo de los 10 km sigue bajando. Ya está por debajo de 53 minutos.',
        '10 km en 52:00: igual que tu mejor marca.',
        'Sigue así, y es récord.',
        '10 km en 51:30, tu mejor marca hasta ahora. Las distancias más largas te muestran lo que daría este ritmo.'
      ]
    },
    steps: {
      title: 'Configúralo en 4 pasos',
      install: {
        title: 'Instálalo',
        text: 'El botón abre la tienda Connect IQ. Live Time Predictor es gratis. Después, deja que el reloj se sincronice.',
        alt: 'La app pasa del teléfono al reloj.'
      },
      distances: {
        title: 'Elige tus distancias',
        text: 'Viene con 5, 10, 15, 21,1 y 42,2 km. Si es lo que quieres, salta este paso. Para cambiarlas, abre Live Time Predictor en la app Connect IQ del teléfono y toca <b>Ajustes</b>. Elige cuántas quieres en la pantalla, hasta 5, y escribe cada una en metros.',
        note: 'También puedes poner hasta 3 avisos: cada cierto tiempo o cierta distancia, el reloj vibra y muestra el mensaje que escribiste, por ejemplo un recordatorio para beber.',
        alt: 'Los ajustes en el teléfono: 5 distancias en la pantalla, de 5000, 10000, 15000, 21097 y 42195 metros.'
      },
      add: {
        title: 'Dale su propia pantalla',
        text: 'En el reloj, elige la actividad que quieras, por ejemplo Carrera, y crea una pantalla de datos solo para Live Time Predictor, con un único campo:',
        note: 'Haz lo mismo en cada actividad en la que quieras usarlo. Los nombres cambian un poco de un reloj a otro. En un Instinct 2, elige el diseño de dos campos.',
        alt: 'Los menús del reloj, uno tras otro, hasta llegar a Live Time Predictor.'
      },
      go: {
        title: 'Empieza',
        text: 'Inicia la actividad y desplázate hasta la pantalla de Live Time Predictor. Las predicciones te acompañan hasta el final.',
        alt: 'El reloj pasa de otra pantalla de datos a la de Live Time Predictor.'
      }
    },
    parts: {
      title: 'Qué te dice cada número',
      alt: 'La pantalla de Live Time Predictor en el km 6 del ejemplo.',
      dist: ['Distancia', 'Lo que ya has recorrido.'],
      own: ['Tu ritmo medio', 'Verde cuando en este momento vas más rápido que él, rojo cuando vas más lento.'],
      reached: ['Una distancia completada', 'Se pone en verde, y tu tiempo se queda en la pantalla.'],
      next: ['Las distancias que faltan', 'Tu tiempo en cada una si mantienes el ritmo medio.'],
      time: ['Tiempo', 'El tiempo que llevas.']
    }
  },
  tracker: {
    title: '¿Cómo se usa Tracker Data Field?',
    intro: 'Tu familia y tus amigos siguen tu actividad estén donde estén, desde cualquier teléfono u ordenador. No necesitan una app ni una cuenta, solo una página y tu Track ID.',
    sports: 'No es solo para correr. Tracker funciona en cualquier actividad que mida la distancia, como ir en bici, caminar o hacer senderismo.',
    race: {
      label: 'Ejemplo: lo que ven quienes te siguen mientras corres 10 km',
      alt: 'Un teléfono con la página que abren quienes te siguen, en el punto 4,81 km del ejemplo: 25:00, ritmo medio de 5:11 por km, estado Grabando y la próxima actualización en 5:00.',
      says: [
        'Empiezas. Cada 5 minutos, el reloj envía tus números.',
        'La primera actualización: 0,95 km en 5:00.',
        'Tú sigues, y la página hace la cuenta atrás hasta la siguiente.',
        'A los 25 minutos, ven 4,81 km a 5:11 por km.',
        'No tienen que hacer nada. Los números cambian solos.',
        'Terminaste: 10 km en 50:30. Ellos también lo saben ya.'
      ]
    },
    steps: {
      title: 'Configúralo en 5 pasos',
      install: {
        title: 'Instálalo',
        text: 'Los dos botones abren la tienda Connect IQ y te dan el mismo Tracker. Algunos relojes solo están en uno de ellos, así que, si el tuyo no aparece, usa el otro botón. Después, deja que el reloj se sincronice.',
        alt: 'La app pasa del teléfono al reloj.'
      },
      add: {
        title: 'Dale su propia pantalla',
        text: 'En el reloj, elige la actividad que quieras, por ejemplo Carrera, y crea una pantalla de datos solo para Tracker, con un único campo:',
        note: 'Haz lo mismo en cada actividad en la que quieras usarlo. Los nombres cambian un poco de un reloj a otro. En un Instinct 2, elige el diseño de dos campos.',
        alt: 'Los menús del reloj, uno tras otro, hasta llegar a Tracker Data Field.'
      },
      share: {
        title: 'Comparte tu Track ID',
        text: 'Abre la actividad y desplázate hasta la pantalla de Tracker. El código que aparece ahí es tu Track ID. Envíaselo a quienes te siguen, junto con la dirección <b>apps.mmendelson.com/tracker</b>. Es el mismo en todas las actividades, así que solo tienes que hacerlo una vez.',
        note: '¿Quieres uno nuevo? En la app Connect IQ del teléfono, abre Tracker, toca Ajustes y activa la opción de generar un Track ID nuevo. Tu próxima actividad lo recibe, y la opción se desactiva sola para que el nuevo se mantenga.',
        alt: 'El reloj muestra Track Id: 7K2QX. El código le llega a un amigo en un mensaje, con la dirección de la página.'
      },
      follow: {
        title: 'Ellos escriben el código',
        text: 'Abren la página, escriben tu Track ID y tocan <b>{track}</b>. Eso es todo. A partir de ahí, la página se actualiza sola cada 5 minutos.',
        note: 'Cuando empiezas una actividad, los primeros números pueden tardar hasta 10 minutos en aparecer.',
        alt: 'En la página, un amigo escribe 7K2QX y toca Seguir. Llegan los números de la actividad y cambian cada 5 minutos.'
      },
      go: {
        title: 'Empieza',
        text: 'Inicia la actividad y lleva el teléfono contigo, conectado al reloj y a internet. Es el teléfono el que envía tus números.',
        note: 'Al terminar, espera unos 5 minutos entre detener la actividad y guardarla, para que reciban tus números finales. Pueden verlos durante 24 horas como máximo.',
        alt: 'El reloj pasa de otra pantalla de datos a la del Track ID.'
      }
    },
    parts: {
      title: 'Lo que ven quienes te siguen',
      alt: 'Los números de la página en el punto 4,81 km del ejemplo.',
      next: ['Próxima actualización', 'Cuánto falta para que la página traiga números nuevos, ella sola.'],
      clock: ['Hora del reloj', 'Cuándo envió el reloj estos números. Si estás en otra zona horaria, es tu hora, no la suya.'],
      elapsed: ['Tiempo transcurrido', 'Cuánto llevas en marcha, sin contar las pausas.'],
      pace: ['Ritmo y velocidad', 'Tu media desde el principio.'],
      dist: ['Distancia', 'Lo que ya has recorrido.'],
      heart: ['Frecuencia cardíaca', 'Tu media desde el principio.'],
      laps: ['Vueltas', 'La vuelta en la que estás. Si el reloj marca una en cada km, es también el km en el que estás.'],
      status: ['Estado', 'Si estás en marcha, en pausa o ya terminaste.'],
      note: 'Debajo, la página también dice qué reloj tienes y qué deporte estás haciendo.'
    }
  },
  'live-predictor-premium': {
    title: '¿Cómo se usa Live Predictor Premium?',
    intro: 'Elige hasta 5 objetivos, cada uno una distancia o un tiempo. La pantalla muestra tu tiempo en cada distancia, y hasta dónde llegarás en cada tiempo, según lo que llevas hecho.',
    sports: 'No es solo para correr. Live Predictor Premium funciona en cualquier actividad que mida la distancia, como ir en bici, caminar o hacer senderismo, y muestra el ritmo o la velocidad en la pantalla.',
    race: {
      label: 'Ejemplo: 5 km, 30 minutos y 10 km en la misma carrera',
      alt: 'Un reloj con Live Predictor Premium en el punto 5,4 km, en 28:06. Los 5 km están en verde, hechos en 26:10. Predice 5,77 km en 30 minutos y 52:02 para 10 km.',
      says: [
        'Empiezas con calma. A este ritmo, los 10 km te llevan unos 53 minutos.',
        'Aceleras a 4:50 por km, y los tres mejoran.',
        'Tu primer objetivo: 5 km en 26:10. Se pone en verde y se queda ahí.',
        'El siguiente es un tiempo. ¿Hasta dónde llegarás en 30 minutos?',
        '5,79 km. Otro objetivo hecho.',
        'Solo quedan los 10 km, y el tiempo sigue bajando.',
        '10 km en 50:20. Los tres resultados se quedan en la pantalla.'
      ]
    },
    steps: {
      title: 'Configúralo en 4 pasos',
      install: {
        title: 'Instálalo',
        text: 'Los dos botones abren la tienda Connect IQ y te dan el mismo Live Predictor Premium. Algunos relojes solo están en uno de ellos, así que, si el tuyo no aparece, usa el otro botón. Después, deja que el reloj se sincronice.',
        alt: 'La app pasa del teléfono al reloj.'
      },
      targets: {
        title: 'Elige tus objetivos',
        text: 'En el teléfono, abre Live Predictor Premium en la app Connect IQ y toca <b>Ajustes</b>. Elige cuántos objetivos quieres y escribe cada distancia en metros. ¿Prefieres un tiempo? Activa la opción que está encima de esa distancia y escribe las horas, los minutos y los segundos.',
        note: 'Algunos relojes admiten hasta 3 objetivos. La mayoría también tiene hasta 3 avisos: cada cierto tiempo o cierta distancia, el reloj vibra y muestra el mensaje que escribiste, por ejemplo un recordatorio para beber. Ahí también puedes cambiar de ritmo a velocidad.',
        alt: 'Los ajustes en el teléfono: 3 objetivos, que son 5000 metros, 30 minutos y 10000 metros.'
      },
      add: {
        title: 'Dale su propia pantalla',
        text: 'En el reloj, elige la actividad que quieras, por ejemplo Carrera, y crea una pantalla de datos solo para Live Predictor Premium, con un único campo:',
        note: 'Haz lo mismo en cada actividad en la que quieras usarlo. Los nombres cambian un poco de un reloj a otro. En un Instinct 2, elige el diseño de dos campos.',
        alt: 'Los menús del reloj, uno tras otro, hasta llegar a Live Predictor Premium.'
      },
      go: {
        title: 'Empieza',
        text: 'Inicia la actividad y desplázate hasta la pantalla de Live Predictor Premium. Las predicciones te acompañan hasta el final.',
        alt: 'El reloj pasa de otra pantalla de datos a la de Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Qué te dice cada número',
      alt: 'La pantalla de Live Predictor Premium en el punto 5,4 km del ejemplo.',
      dist: ['Distancia', 'Lo que ya has recorrido.'],
      own: ['Tu ritmo', 'Tu media ({avg}). Verde cuando en este momento vas más rápido que ella, rojo cuando vas más lento. En los ajustes puedes poner en su lugar tu ritmo actual ({now}), o que se alternen los dos.'],
      reached: ['Un objetivo cumplido', 'Se pone en verde, y tu resultado se queda en la pantalla.'],
      byTime: ['Un tiempo que aún no ha llegado', 'Hasta dónde llegarás en ese tiempo si mantienes el ritmo medio.'],
      byDistance: ['Una distancia que falta', 'Tu tiempo en ella si mantienes el ritmo medio.'],
      time: ['Tiempo', 'El tiempo que llevas.']
    }
  },
  'live-pace-speed-calculator': {
    title: '¿Cómo se usa Live Pace Speed Calculator?',
    intro: 'Pon hasta 5 objetivos, cada uno con una distancia y un tiempo. La pantalla te muestra el ritmo que pide cada uno desde donde estás, y el color te dice si vas lo bastante rápido.',
    sports: 'No es solo para correr. Live Pace Speed Calculator funciona en cualquier actividad que mida la distancia, como ir en bici, caminar o hacer senderismo, y muestra el ritmo o la velocidad en la pantalla.',
    race: {
      label: 'Ejemplo: 5 km en 26:00 y 10 km en 52:00 o incluso en 50:00',
      alt: 'Un reloj con Live Pace Speed Calculator en el km 7, en 35:52. Los 5 km están en verde, hechos en 25:40. Para 10 km en 52:00 pide 5:22 por km, en blanco. Para 10 km en 50:00 pide 4:42 por km, en rojo.',
      says: [
        'Empiezas a 5:20 por km. Los tres objetivos piden más, por eso están en rojo.',
        'Aceleras a 4:50. Ahora alcanza para todos, y se ponen en blanco.',
        '5 km en 25:40. El primer objetivo se pone en verde, con tu tiempo.',
        'A 5:06 por km, vas bien para los 52:00. Para los 50:00 no alcanza.',
        'Los 50 minutos se acaban en el punto 9,77 km. Ese objetivo se queda en rojo.',
        'El otro sigue en pie.',
        '10 km en 51:10. Dos objetivos de tres.'
      ]
    },
    steps: {
      title: 'Configúralo en 4 pasos',
      install: {
        title: 'Instálalo',
        text: 'Los dos botones abren la tienda Connect IQ y te dan el mismo Live Pace Speed Calculator. Algunos relojes solo están en uno de ellos, así que, si el tuyo no aparece, usa el otro botón. Después, deja que el reloj se sincronice.',
        alt: 'La app pasa del teléfono al reloj.'
      },
      goals: {
        title: 'Pon tus objetivos',
        text: 'En el teléfono, abre Live Pace Speed Calculator en la app Connect IQ y toca <b>Ajustes</b>. Elige cuántos objetivos quieres, hasta 5, y pon para cada uno la distancia, en metros, y el tiempo, en horas, minutos y segundos.',
        note: 'Dos objetivos pueden tener la misma distancia: un tiempo seguro y otro con el que sueñas. Ahí también puedes cambiar de ritmo a velocidad.',
        alt: 'Los ajustes en el teléfono: 3 objetivos, que son 5000 metros en 26 minutos, 10000 metros en 52 minutos y 10000 metros en 50 minutos.'
      },
      add: {
        title: 'Dale su propia pantalla',
        text: 'En el reloj, elige la actividad que quieras, por ejemplo Carrera, y crea una pantalla de datos solo para Live Pace Speed Calculator, con un único campo:',
        note: 'Haz lo mismo en cada actividad en la que quieras usarlo. Los nombres cambian un poco de un reloj a otro. En un Instinct 2, elige el diseño de dos campos.',
        alt: 'Los menús del reloj, uno tras otro, hasta llegar a Live Pace Speed Calculator.'
      },
      go: {
        title: 'Empieza',
        text: 'Inicia la actividad, desplázate hasta la pantalla de Live Pace Speed Calculator y sigue el ritmo del objetivo que quieres cumplir.',
        alt: 'El reloj pasa de otra pantalla de datos a la de Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Qué te dice cada número',
      alt: 'La pantalla de Live Pace Speed Calculator en el km 7 del ejemplo.',
      dist: ['Distancia', 'Lo que ya has recorrido.'],
      own: ['Tu ritmo', 'Alterna entre tu media ({avg}) y tu ritmo actual ({now}). Rojo cuando vas más lento que tu media.'],
      reached: ['Un objetivo cumplido', 'Se pone en verde y muestra tu tiempo.'],
      enough: ['Un objetivo en blanco', 'El ritmo que pide de aquí en adelante. Blanco significa que en este momento vas lo bastante rápido. La línea de arriba alterna entre la distancia y el tiempo del objetivo.'],
      faster: ['Un objetivo en rojo', 'Tienes que ir más rápido que ahora. Si su tiempo se acaba antes de que llegues, se queda en rojo y muestra hasta dónde llegaste.'],
      time: ['Tiempo', 'El tiempo que llevas.']
    }
  },
  'football-matches': {
    title: '¿Cómo se usa la esfera Football Matches?',
    intro: 'Elige tus equipos una vez, y el reloj te muestra su próximo partido, el marcador en vivo y quién marcó.',
    also: 'Sigue a clubes y selecciones, hasta 200 en total.',
    race: {
      label: 'Ejemplo: un día de partido',
      alt: 'Un reloj con la esfera Football Matches a las 17:40: Harbor 2–1 Oakvale, en vivo, minuto 86, último gol de Costa.',
      slider: 'Tiempo',
      says: [
        'Antes del partido, ves quién juega y cuándo.',
        'Media hora antes empieza la cuenta atrás.',
        'Empieza el partido. Ves el minuto, el marcador y quién marcó.',
        'Descanso.',
        'Segundo tiempo. El marcador se actualiza cada 5 minutos, más o menos.',
        'Final del partido, y el resultado se queda una media hora.',
        'Después llega tu próximo partido, con el último resultado encima.'
      ]
    },
    steps: {
      title: 'Configúralo en 4 pasos',
      install: {
        title: 'Instálalo',
        text: 'Los dos botones abren la tienda Connect IQ y te dan la misma esfera. La prueba gratis está disponible para menos relojes, así que, si el tuyo no aparece, usa el otro botón. Después, deja que el reloj se sincronice.',
        then: 'Si todavía no está en la pantalla del reloj, elígela ahí:',
        alt: 'En el teléfono, se instala la esfera. Después, el reloj se sincroniza y ya la tiene.'
      },
      code: {
        title: 'Consigue tu código',
        text: 'La primera vez, el reloj muestra un código de 5 caracteres. Ten el teléfono cerca, conectado al reloj y a internet. Puede tardar unos minutos.',
        alt: 'El reloj espera su código y después lo muestra: ZA8MG.'
      },
      teams: {
        title: 'Elige tus equipos',
        text: 'En el teléfono o el ordenador, abre {page}, escribe el código y marca los equipos que sigues. Si dos de ellos juegan a la vez, el reloj muestra el que está más arriba en tu lista, así que ponlos en el orden que prefieras.',
        note: '¿Quieres cambiar de equipos más adelante? Abre la misma página y escribe el mismo código. Si ya no lo tienes, está en los ajustes de la app.',
        alt: 'En la página, se escribe el código, se marcan y se ordenan dos equipos, y listo.'
      },
      go: {
        title: 'Eso es todo',
        text: 'En unos minutos, el reloj muestra el próximo partido. Los días de partido cambia solo, así que no tienes que abrir ni iniciar nada.',
        note: 'Las novedades llegan a través del teléfono, así que tenlo cerca y con internet.',
        alt: 'El código del reloj deja paso al próximo partido: Harbor contra Oakvale, hoy a las 16:00.'
      }
    },
    parts: {
      title: 'Qué hay en la pantalla',
      alt: 'Un reloj con la esfera Football Matches durante un partido, con todo lo que muestra.',
      date: ['La fecha y la hora', 'Puedes añadir los segundos en los ajustes.'],
      data: ['Dos números tuyos', 'Frecuencia cardíaca y batería, hasta que elijas otros en los ajustes.'],
      tag: ['Qué está pasando', '{live} mientras juegan. En la media hora anterior dice {soon}.'],
      minute: ['El minuto', 'Cuánto lleva el partido o cuánto falta para que empiece. Queda vacío cuando no hay un minuto oficial, como en el descanso.'],
      state: ['La competición', 'Y la parte del partido. Antes, está la hora de inicio, y después, {end}.'],
      score: ['El marcador', 'El equipo local está a la izquierda.'],
      goal: ['El último gol', 'Quién marcó y cuándo, si la noticia lo trae.']
    }
  },
  'route-silhouette': {
    title: '¿Cómo se usa Route Silhouette?',
    intro: 'Sal a correr, a montar en bici o a hacer senderismo, y el dibujo de tu ruta aparece en la esfera del reloj, con la distancia, el ritmo y el tiempo. Llega solo, desde Strava.',
    also: 'Hay dos versiones, una gratis y la Premium. Se configuran igual, así que esta respuesta vale para las dos.',
    race: {
      label: 'Ejemplo: de tu actividad a la esfera del reloj',
      alt: 'Un reloj con Route Silhouette: el dibujo de una ruta en rojo, 8.20 km, ritmo 5:30 y tiempo 45.06.',
      slider: 'Ejemplo',
      says: [
        'Sal como siempre y graba tu actividad.',
        'Guárdala, y pasa a Strava.',
        'El reloj la busca solo. Suele tardar unos minutos, y como mucho una hora.',
        'Ahí está: tu ruta, con la distancia, el ritmo y el tiempo.'
      ]
    },
    versions: {
      title: '¿Gratis o Premium?',
      free: ['La gratis', [
        'Tu ruta, con la distancia, el ritmo o la velocidad, y el tiempo.',
        'Un diseño, con los colores que tú elijas.'
      ]],
      premium: ['Premium', [
        'Tres diseños, con o sin imagen de fondo.',
        'Más datos: frecuencia cardíaca, batería, pasos, la próxima marea alta o baja y otros números de tu día.',
        'Tú eliges qué actividad se queda en la pantalla y qué ves de ella.'
      ]],
      note: 'Son dos apps distintas. Si pasas de una a la otra, consigue un código y conecta Strava otra vez en la nueva.'
    },
    steps: {
      title: 'Configúralo en 4 pasos',
      install: {
        title: 'Instálalo',
        text: 'El primer botón es la versión gratis. Los otros dos te dan la misma Premium. Si tu reloj no aparece en el de la prueba gratis, usa el último. Después, deja que el reloj se sincronice.',
        then: 'Si todavía no está en la pantalla del reloj, elígela ahí:',
        free: 'La versión gratis.',
        trial: 'Premium. {h} horas gratis. Después, tú decides.',
        buy: 'Premium. Con el pago oficial de Garmin.',
        alt: 'En el teléfono, se instala la esfera. Después, el reloj se sincroniza y ya la tiene.'
      },
      code: {
        title: 'Consigue tu código',
        text: 'La primera vez, el reloj pide un código y lo muestra en 5 minutos como máximo. Tiene 4 caracteres. Ten el teléfono cerca y con internet.',
        note: 'Cada código dura una hora. Después, el reloj muestra uno nuevo, así que usa siempre el que está en la pantalla.',
        alt: 'El reloj espera su código y después lo muestra: K7P2.'
      },
      strava: {
        title: 'Conecta Strava',
        text: 'En el teléfono o el ordenador, abre {page}, escribe el código y toca <b>Next</b>. Inicia sesión en Strava, deja las casillas marcadas y autoriza el acceso. Cuando veas <b>Paired Successfully</b>, ya está.',
        note: 'Tus actividades tienen que llegar solas a Strava. Si todavía no llegan, conecta antes Strava en la app Garmin Connect.',
        alt: 'En la página, se escribe el código. Después, Strava pide la autorización, y el reloj queda vinculado.'
      },
      go: {
        title: 'Espera tu ruta',
        text: 'Tu última actividad con GPS aparece en unos 10 minutos. A partir de ahí, cada una nueva llega sola, normalmente en unos minutos y siempre en una hora, más o menos.',
        alt: 'La esfera todavía sin datos y después con la ruta, 8.20 km, ritmo 5:30 y tiempo 45.06.'
      }
    },
    parts: {
      title: 'Qué hay en la pantalla',
      alt: 'Un reloj con la versión gratis de Route Silhouette, con todo lo que muestra.',
      route: ['Tu ruta', 'El dibujo de tu última actividad que tiene mapa.'],
      dist: ['Distancia', 'En kilómetros o en millas.'],
      pace: ['Ritmo', 'Tu media. Si lo prefieres, puede mostrar la velocidad.'],
      time: ['Tiempo', 'El tiempo que estuviste en movimiento, en minutos y segundos. Con horas, se ve así: 1:00.40.'],
      clock: ['La hora y la fecha', 'Los segundos aparecen cuando levantas la muñeca.'],
      note: 'Esta es la versión gratis. Premium muestra lo mismo y más, con el diseño que elijas.'
    },
    trouble: {
      title: 'Si la ruta no aparece o tarda demasiado',
      intro: 'Ve punto por punto, empezando por lo más sencillo.',
      list: {
        map: ['¿Está la actividad en Strava, con mapa?', 'De ahí la toma el reloj. Una actividad sin mapa, como en una cinta de correr, no tiene ruta, así que el reloj se queda con la última que sí la tenía.'],
        phone: ['¿Tienes el teléfono cerca?', 'El reloj busca la ruta a través del teléfono, y solo mientras Route Silhouette es la esfera que estás usando. Comprueba que el reloj esté conectado y que el teléfono tenga internet.'],
        hour: ['¿Ya pasó una hora?', 'Suelen ser unos minutos, pero puede llegar a tardar eso.'],
        activity: ['En Premium, ¿está configurada para seguir tus actividades?', 'En los ajustes, <b>{activity}</b> tiene que estar en <b>{latest}</b>. Si no, se queda en la que elegiste.'],
        code: ['¿Hay un código de 4 caracteres en el reloj?', 'Entonces Strava no está conectado. Abre {page}, escribe el código que está ahora en la pantalla y deja las casillas marcadas en Strava.'],
        stopped: ['¿Funcionaba y dejó de hacerlo?', 'Abre {page} y toca <b>Reconnect with Strava</b>. Para eso no necesitas un código. Si el reloj muestra uno nuevo, escríbelo ahí.'],
        kzl: ['¿Pide un código de kzl.io?', 'Ese es otro código: tu prueba gratis de Premium se terminó. Mira [cómo resolver un problema con una compra o una prueba gratis](#purchase-and-trial).'],
        help: ['¿Todavía nada?', 'Escríbeme. En la página de la app en la tienda Connect IQ, usa la opción de informar de un problema y dime qué reloj tienes.']
      }
    }
  },
  'which-data-field': {
    title: '¿Qué campo de datos me conviene?',
    has: 'Para qué sirve cada uno, lado a lado',
    intro: 'Empieza por lo que quieres saber durante la actividad. Todos funcionan en cualquier cosa que mida la distancia, no solo al correr.',
    free: 'Gratis',
    when: 'Úsalo cuando',
    how: 'Cómo se usa',
    groups: {
      finish: '¿Cuándo voy a terminar?',
      pace: '¿A qué ritmo tengo que ir?',
      fans: '¿Pueden seguirme otras personas?'
    },
    apps: {
      'live-time-predictor': ['Tu tiempo final en hasta 5 distancias a la vez, si mantienes el ritmo medio.', 'no tienes un tiempo como objetivo y solo quieres ver adónde te lleva el ritmo de hoy.'],
      'live-predictor-premium': ['Lo mismo, y además hasta dónde llegarás en un tiempo fijo. Puede mostrar la velocidad y tu ritmo actual.', 'tu objetivo es un tiempo, como un test de 12 minutos o una hora en bici, o quieres esos extras.'],
      pacer: ['Una distancia y un tiempo como objetivo. Muestra el ritmo que necesitas desde ahí y cuánto vas por delante o por detrás.', 'tienes un solo objetivo: terminar en un tiempo determinado.'],
      'split-pacer-pro': ['Un objetivo para la meta y hasta 4 parciales por el camino, cada uno con su tiempo o su ritmo.', 'tu ritmo cambia por el camino, como en un recorrido con cuestas, o tienes un plan para cada parte.'],
      'live-pace-speed-calculator': ['Hasta 5 objetivos lado a lado, con el ritmo que pide cada uno. Ves de un vistazo para cuáles vas lo bastante rápido.', 'tienes más de un objetivo en mente, como un tiempo seguro y otro con el que sueñas.'],
      tracker: ['Una página donde cualquiera que tenga tu código ve tu distancia, tu tiempo y tu ritmo, actualizados cada 5 minutos.', 'tu familia y tus amigos quieren seguir tu actividad desde lejos.']
    },
    notes: { finish: 'Live Predictor Premium hace todo lo que hace Live Time Predictor, así que solo necesitas uno de los dos.' }
  },
  settings: {
    title: 'Qué hace cada ajuste',
    intro: 'En el teléfono, abre {name} en la app Connect IQ y toca <b>Ajustes</b>. Aquí aparecen en el mismo orden, con el valor que traen de fábrica. Un cambio cuenta a partir de la próxima vez que abras la actividad en el reloj.',
    faceIntro: 'En el teléfono, abre {name} en la app Connect IQ y toca <b>Ajustes</b>. En la mayoría de los relojes también puedes cambiarlos ahí mismo: mantén pulsado MENU, elige <b>{face}</b>, pulsa START y después <b>{customize}</b>. Aquí aparecen en el mismo orden, con el valor que traen de fábrica.',
    on: 'Activado',
    off: 'Desactivado',
    upTo: { 3: 'Lo mismo para la 2 y la 3.', 4: 'Lo mismo para la 2, la 3 y la 4.', 5: 'Lo mismo para la 2, la 3, la 4 y la 5.' },
    drink: 'Beber',
    same: {
      unit: 'Cómo muestra el reloj lo rápido que vas.',
      invert: 'Negro sobre blanco, en lugar de blanco sobre negro.',
      heart: 'Un arco de colores alrededor de la pantalla, con tu frecuencia cardíaca y su zona. Solo lo tienen las pantallas redondas a color.',
      window: 'El ritmo actual es la media de los últimos segundos, y aquí eliges cuántos. Con más segundos es más estable; con menos, reacciona antes.',
      rotate: 'Útil cuando tienes más objetivos de los que caben en la pantalla. Cuando completas todos los que ves, el primero deja su sitio al siguiente de tu lista.',
      count: 'Cuántos ves a la vez. Con menos, los números son más grandes.',
      alert: 'El reloj vibra y muestra un mensaje cada cierto tiempo, para recordarte que bebas, por ejemplo. Puedes tener hasta 3.',
      message: 'Lo que dice el aviso. Aparece junto a la palabra {time}, así que escribe algo corto.',
      each: 'Si el número siguiente cuenta minutos o metros.',
      every: 'Cada cuánto se repite el aviso. En minutos, 15 es cada 15 minutos. En metros, 5000 es cada 5 km.',
      lasts: 'Cuántos segundos se queda el mensaje en la pantalla.'
    },
    pacer: {
      distance: 'La distancia que vas a hacer, en metros. 10 km son 10000.',
      time: 'Tu tiempo objetivo. Para 50 minutos, es 0, 50 y 0.',
      swap: 'Tu ritmo medio y el actual se alternan en la pantalla. Aquí eliges cuántos segundos se queda cada uno.',
      summary: 'Cuando guardas la actividad, Garmin Connect guarda con ella tu objetivo, tu tiempo final y tu ritmo medio.',
      laps: 'Útil cuando el reloj y las señales del recorrido no coinciden. Pulsa el botón Lap al pasar por una señal, y tu distancia sube hasta la siguiente vuelta completa. Desactiva las vueltas automáticas en la actividad, o harán lo mismo.',
      near: 'Con esto también activado, el botón Lap te lleva a la vuelta completa más cercana, hacia arriba o hacia abajo. Ayuda cuando el reloj va un poco por delante de las señales.',
      lap: 'La separación entre las señales. 1000 es una en cada kilómetro.',
      countdown: 'Muestra cuánto falta para tu tiempo objetivo, en lugar de la distancia que queda.',
      note: 'Algunos relojes tienen menos ajustes. Los más antiguos solo tienen la distancia y el tiempo.'
    },
    'split-pacer-pro': {
      distance: 'La distancia que vas a hacer, en metros. 10 km son 10000.',
      usePace: 'Cómo pones tu objetivo para la meta. Desactivado, es el tiempo de abajo. Activado, es el ritmo.',
      time: 'Tu tiempo objetivo, cuando tu objetivo es un tiempo. Para 50 minutos, es 0, 50 y 0.',
      pace: 'Tu ritmo medio por kilómetro, de la salida a la meta, cuando tu objetivo es un ritmo.',
      count: 'Cuántos parciales quieres antes de la meta. Con 0, solo está la meta. En algunos relojes, llega hasta 2.',
      split: 'A qué distancia de la salida está el parcial, en metros. Pon primero el más cercano.',
      splitUsePace: 'Cómo pones el objetivo de este parcial. Desactivado, es un tiempo. Activado, es un ritmo.',
      splitGoal: 'Cuándo quieres llegar ahí, siempre contando desde la salida: un tiempo o un ritmo medio. Solo cuenta el que elegiste arriba.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect guarda un gráfico de cada predicción, de principio a fin. Actívalo para guardar solo tus tiempos finales.',
      distance: 'Dónde quieres saber tu tiempo final, en metros. 10 km son 10000. ¿No usas las 5? Deja las demás como están.',
      rotate: 'Útil cuando tienes más distancias de las que caben en la pantalla. Cuando completas todas las que ves, la primera deja su sitio a la siguiente de tu lista.'
    },
    tracker: {
      id: 'El código que compartes, el mismo que ves en el reloj. Si dice <b>undefined</b>, abre una vez una actividad con Tracker y vuelve aquí.',
      newId: 'Tu próxima actividad recibe un Track ID nuevo. Después, esta opción se desactiva sola para que el nuevo se mantenga.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect guarda un gráfico de cada predicción, de principio a fin. Actívalo para guardar solo tus resultados finales.',
      useTime: 'Qué es este objetivo. Desactivado, es una distancia, y ves cuándo llegarás. Activado, es un tiempo, y ves hasta dónde llegarás.',
      distance: 'El objetivo, cuando es una distancia. Va en metros, así que 10 km son 10000.',
      time: 'El objetivo, cuando es un tiempo. Para media hora, es 0, 30 y 0.',
      window: 'El ritmo actual es la media de los últimos segundos, y aquí eliges cuántos. Es lo que pone tu ritmo en verde o en rojo. Con más segundos es más estable; con menos, reacciona antes.',
      after: 'Cuántos segundos pasan hasta que empiezan los gráficos de Garmin Connect. Viene en 10 o en 60, según el botón que usaste en la tienda.',
      mode: 'Lo que ves como tu ritmo: tu media ({avg}), el actual ({now}) o los dos alternándose.',
      swap: 'Cuando los dos se alternan, cuántos segundos se queda cada uno.',
      noTotal: 'Garmin Connect guarda también un gráfico de tu tiempo y tu distancia juntos. Actívalo para dejarlo fuera.',
      nothing: 'Nada llega a Garmin Connect. En el reloj, todo funciona igual.',
      note: 'Algunos relojes tienen menos ajustes: hasta 3 objetivos y ningún aviso.'
    },
    'football-matches': {
      code: 'El código que tu reloj mostró la primera vez. Con él puedes cambiar de equipos cuando quieras, en {page}. El código en sí no se puede cambiar.',
      competition: 'La liga o la copa, en el próximo partido y en el que se está jugando.',
      venue: 'El estadio del próximo partido, cuando se conoce.',
      kickoff: 'Cuándo empieza tu próximo partido.',
      teams: 'Los nombres completos de los equipos. Desactívalo para ver solo sus tres letras.',
      seconds: 'Muestra los segundos junto a la hora, mientras la estás mirando.',
      format: 'Sigue lo que usa tu reloj, o muestra siempre 24 horas o AM y PM.',
      previous: 'El último resultado se queda en la pantalla, encima del próximo partido.',
      sides: 'Los dos números debajo de la fecha. Elige pasos, calorías, el tiempo que hace, la próxima marea alta o baja y otros. La lista depende de lo que mide tu reloj.',
      note: 'Las pantallas más pequeñas tienen menos espacio, así que algunos relojes no tienen los nombres completos ni el partido anterior.'
    },
    'route-silhouette': {
      title: 'Qué hace cada ajuste de la versión gratis',
      premium: 'Aquí no hay nada que ajustar. Es la dirección de la versión Premium en la tienda.',
      seconds: 'Muestra los segundos junto a la hora, mientras la estás mirando.',
      background: 'El color que va detrás de todo.',
      numbers: 'El color de la hora, la fecha y los números.',
      route: 'El color del dibujo.',
      units: 'Si la distancia, el ritmo y la velocidad van en kilómetros o en millas.',
      show: 'Cuál de los dos ves junto al tiempo de tu actividad.'
    },
    'premium-route-silhouette': {
      title: 'Qué hace cada ajuste de Premium',
      layout: 'Cómo se organiza la pantalla.',
      activity: 'Qué actividad ves. Sigue siempre la más reciente, quédate en la que está ahora o muestra una que elijas con un enlace.',
      link: 'La dirección de la actividad que elegiste, para la opción de arriba. Pega el enlace de una de tus propias actividades de Strava. Solo se puede hacer desde el teléfono.',
      fields: 'Lo que muestra cada número junto a la ruta. Puede ser de la actividad, como distancia, ritmo y tiempo, o de tu día, como pasos, frecuencia cardíaca y la próxima marea alta o baja.',
      bottom: 'Los tres números de abajo, de la misma lista. Elige <b>{none}</b> para quitar uno.',
      separators: 'Las líneas finas entre las partes de la pantalla.',
      show: 'Cuál de los dos ves donde dice <b>{paceSpeed}</b>.',
      seconds: 'Muestra los segundos junto a la hora, mientras la estás mirando.',
      always: 'Lo que se queda cuando la pantalla se atenúa, en los relojes con pantalla siempre activa. La hora está siempre.',
      route: 'El color del dibujo.',
      numbers: 'El color de la hora y de los números.',
      labels: 'El color de las palabras pequeñas, como {body}, y de las unidades.',
      accent: 'El color de los detalles, como la fecha.',
      low: 'Para relojes sin pantalla AMOLED. Cuando no la miras, deja la esfera completa o solo la ruta y la hora.',
      background: 'La imagen que va detrás de todo. Las que empiezan por Auto cambian entre el día y la noche, con el sol.',
      note: 'Algunos relojes tienen menos ajustes. Las imágenes, por ejemplo, necesitan un reloj con más memoria.'
    },
    'live-pace-speed-calculator': {
      count: 'Cuántos objetivos ves a la vez. Con menos, los números son más grandes. Viene en 3 o en 5, según el botón que usaste en la tienda.',
      goal: 'Un objetivo es una distancia, en metros, y el tiempo en que quieres hacerla.',
      rotate: 'Útil cuando tienes más objetivos de los que caben en la pantalla. Cuando completas todos los que ves, el primero deja su sitio al siguiente de tu lista.',
      window: 'El ritmo actual es la media de los últimos segundos, y aquí eliges cuántos. Es lo que pone un objetivo en blanco o en rojo. Con más segundos es más estable; con menos, reacciona antes.',
      swap: 'Cuántos segundos se queda cada uno cuando dos se alternan: tu ritmo medio y el actual, o la distancia y el tiempo de un objetivo.'
    }
  }
};
