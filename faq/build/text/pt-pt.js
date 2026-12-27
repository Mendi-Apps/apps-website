/* The words of /faq/pt-pt/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Perguntas frequentes',
    description: 'Como utilizar as aplicações Garmin de M. Mendelson, passo a passo e com imagens.'
  },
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
  }
};
