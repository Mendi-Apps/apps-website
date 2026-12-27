/* The words of /faq/pt-pt/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Perguntas frequentes',
    description: 'Como utilizar as aplicações Garmin de M. Mendelson, passo a passo e com imagens.'
  },
  top: { pick: 'Escolha uma pergunta e a resposta abre-se logo abaixo.' },
  controls: { play: 'Reproduzir', pause: 'Colocar em pausa', again: 'Recomeçar', distance: 'Distância percorrida' },
  pacer: {
    title: 'Como utilizar o Pacer Data Field?',
    intro: 'Indique a distância e o tempo que quer fazer, e o Pacer mostra-lhe o ritmo de que precisa para lá chegar. Começou devagar? O ritmo é recalculado de imediato.',
    sports: 'Não serve só para correr. O Pacer funciona em qualquer atividade que meça a distância, como andar de bicicleta, caminhar ou fazer trilhos, e mostra o ritmo ou a velocidade no ecrã.',
    race: {
      label: 'Exemplo: corrida de 10 km em 50:00',
      alt: 'Um relógio com o Pacer ao quilómetro 5, aos 26:00. Prevê 52:00, mostra +2:00 a vermelho e pede 4:48 por km.',
      says: [
        'Começa com calma, a 5:12 por km.',
        'Metade em 26:00. A 4:48 por km daqui para a frente, ainda consegue.',
        'Acelera para 4:40 e a diferença diminui.',
        'Ficou verde: está de novo dentro do objetivo.',
        'Continue assim e termina com folga.',
        'Feito em 49:20, 40 segundos mais rápido do que o objetivo. O resultado fica no ecrã.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e dão-lhe o mesmo Pacer, por isso escolha o que preferir. Depois, deixe o relógio sincronizar.',
        trial: '{h} horas grátis. Depois, a decisão é sua.',
        buy: 'Com o pagamento oficial da Garmin.',
        alt: 'A aplicação passa do telemóvel para o relógio.'
      },
      goal: {
        title: 'Defina o seu objetivo',
        text: 'No telemóvel, abra o Pacer na aplicação Connect IQ e toque em <b>Definições</b>. A distância é em metros: 10 km são 10000. O tempo é em horas, minutos e segundos. Aí também pode trocar o ritmo pela velocidade.',
        alt: 'As definições no telemóvel: distância alvo 10000, 0 horas, 50 minutos e 0 segundos.'
      },
      add: {
        title: 'Dê-lhe um ecrã próprio',
        text: 'No relógio, escolha a atividade que quiser, por exemplo Corrida, e crie um ecrã de dados só para o Pacer, com um único campo:',
        path: { hold: 'Mantenha MENU premido', run: 'Corrida', settings: 'Definições de corrida', one: '1 campo', iq: 'Campos Connect IQ' },
        note: 'Repita em cada atividade em que quiser usar o Pacer. Os nomes mudam um pouco de relógio para relógio. No Instinct 2, escolha a disposição com dois campos.',
        alt: 'Os menus do relógio, um a seguir ao outro, até ao Pacer Data Field.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade e percorra os ecrãs até ao do Pacer. Depois, basta seguir o ritmo que ele pede.',
        alt: 'O relógio passa de outro ecrã de dados para o do Pacer.'
      }
    },
    parts: {
      title: 'O que mostra cada número',
      alt: 'O ecrã do Pacer ao quilómetro 5 do exemplo.',
      dist: ['Distância', 'O que já percorreu.'],
      own: ['O seu ritmo', 'Alterna entre o seu ritmo médio ({avg}) e o deste momento ({now}).'],
      left: ['O que falta', 'A distância que resta e o seu tempo final, se mantiver o ritmo médio.'],
      need: ['O ritmo necessário', 'Daqui até ao fim. É este que deve seguir.'],
      gap: ['À frente ou atrás', 'Quanto tempo antes ou depois do objetivo deverá terminar. Verde com − quer dizer à frente; vermelho com +, atrás.'],
      time: ['Tempo', 'O seu tempo até agora.'],
      hr: ['O arco colorido', 'A sua frequência cardíaca e a zona em que está, em relógios redondos com ecrã a cores. Pode desligá-lo nas definições.']
    }
  },
  'split-pacer-pro': {
    title: 'Como utilizar o Split Pacer Pro?',
    intro: 'Defina o seu objetivo para a meta e até 4 parciais pelo caminho, cada uma com o seu tempo. O ecrã mostra-lhe o ritmo de que precisa até à próxima parcial e o tempo com que deverá terminar. Perdeu tempo numa subida? O ritmo é recalculado de imediato.',
    sports: 'Não serve só para correr. O Split Pacer Pro funciona em qualquer atividade que meça a distância, como andar de bicicleta, caminhar ou fazer trilhos, e mostra o ritmo ou a velocidade no ecrã.',
    race: {
      label: 'Exemplo: 10 km em 50:00, com parciais aos 3 km e aos 6 km',
      alt: 'Um relógio com o Split Pacer Pro aos 4,5 km, entre as parciais dos 3 km e dos 6 km. Prevê 30:30 aos 6 km, mostra +0:30 a vermelho e pede 4:45 por km. Em baixo, a meta: 50:50, 50 segundos de atraso.',
      says: [
        'Começa depressa, a 4:55 por km.',
        'Primeira parcial, com 15 segundos de avanço. A seguinte entra sozinha.',
        'A subida abranda-o para 5:25. Gasta o avanço que tinha e fica para trás.',
        'Fim da subida, com 1 minuto de atraso. Até à meta são agora precisos 4:45 por km.',
        'Na descida corre a 4:40 e a diferença diminui.',
        'Ficou verde: está de novo dentro do objetivo.',
        'Feito em 49:40, 20 segundos mais rápido do que o objetivo. O resultado fica no ecrã.'
      ]
    },
    steps: {
      title: 'Configure em 5 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e dão-lhe o mesmo Split Pacer Pro. A versão de teste gratuita está disponível para menos relógios; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        alt: 'A aplicação passa do telemóvel para o relógio.'
      },
      goal: {
        title: 'Defina o objetivo final',
        text: 'No telemóvel, abra o Split Pacer Pro na aplicação Connect IQ e toque em <b>Definições</b>. O objetivo final vem primeiro. A distância é em metros, mesmo que o relógio mostre milhas: 10 km são 10000. O tempo é em horas, minutos e segundos.',
        alt: 'As definições no telemóvel: distância final 10000, 0 horas, 50 minutos e 0 segundos.'
      },
      splits: {
        title: 'Adicione as parciais',
        text: 'Mais abaixo, escolha quantas parciais quer e indique a distância e o tempo de cada uma, da mais curta para a mais longa. Ambos contam desde a partida: 3 km em 15:00, 6 km em 30:00.',
        note: 'Alguns relógios só aceitam até 2 parciais. Se preferir indicar um ritmo em vez de um tempo, a maioria dos relógios tem essa opção: é o seu ritmo médio desde a partida, por km. No fim da lista, pode trocar o ritmo do ecrã pela velocidade.',
        alt: 'As definições no telemóvel: 2 parciais, 3000 metros em 15 minutos e 6000 metros em 30 minutos.'
      },
      add: {
        title: 'Dê-lhe um ecrã próprio',
        text: 'No relógio, escolha a atividade que quiser, por exemplo Corrida, e crie um ecrã de dados só para o Split Pacer Pro, com um único campo:',
        note: 'Repita em cada atividade em que o quiser usar. Os nomes mudam um pouco de relógio para relógio. No Instinct 2, escolha a disposição com dois campos.',
        alt: 'Os menus do relógio, um a seguir ao outro, até ao Split Pacer Pro.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade, percorra os ecrãs até ao do Split Pacer Pro e siga o ritmo que ele pede. Quando completa uma parcial, o resultado passa para o topo do ecrã e a seguinte entra sozinha.',
        note: 'Na maioria dos relógios, o Garmin Connect mostra depois o seu tempo em cada parcial.',
        alt: 'O relógio passa para o ecrã do Split Pacer Pro. Aos 3 km, a primeira parcial termina em 14:45 e entra a dos 6 km.'
      }
    },
    parts: {
      title: 'O que mostra cada número',
      alt: 'O ecrã do Split Pacer Pro aos 4,5 km do exemplo.',
      seg: ['O segmento atual', 'Onde começa e onde acaba.'],
      last: ['A última parcial', 'A distância, o seu tempo nesse ponto e a diferença para o objetivo.'],
      gap: ['À frente ou atrás', 'Quanto tempo antes ou depois do objetivo deverá chegar ao fim deste segmento. Verde com − quer dizer à frente; vermelho com +, atrás.'],
      need: ['O ritmo necessário', 'Daqui até ao fim deste segmento. É este que deve seguir. Se aparecer --, o tempo que definiu para esta parcial já se esgotou.'],
      now: ['O seu ritmo neste momento', 'Verde quando é suficiente, vermelho quando é demasiado lento.'],
      eta: ['O seu tempo nesta parcial', 'O tempo total que terá ao chegar lá, se mantiver o ritmo médio.'],
      time: ['Tempo', 'O seu tempo até agora.'],
      dist: ['Distância', 'O que já percorreu. A barra enche até ao fim do segmento.'],
      hr: ['O arco colorido', 'A sua frequência cardíaca e a zona em que está, em relógios redondos com ecrã a cores. Pode desligá-lo nas definições.'],
      finish: ['A meta', 'À esquerda, a distância e o ritmo de que precisa para cumprir o objetivo. À direita, o avanço ou o atraso previsto na meta e o seu tempo final. Depois da última parcial, a meta passa para o lugar principal.'],
      note: 'Alguns relógios, como os que não têm ecrã a cores, mostram menos números. Nesses, guie-se pelo sinal: − é à frente, + é atrás.'
    }
  }
};
