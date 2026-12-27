/* The words of /faq/pt/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Perguntas frequentes',
    description: 'Como usar os apps Garmin de M. Mendelson, passo a passo e com imagens.'
  },
  controls: { play: 'Reproduzir', pause: 'Pausar', again: 'Recomeçar', distance: 'Distância percorrida' },
  pacer: {
    title: 'Como usar o Pacer Data Field?',
    intro: 'Informe a distância e o tempo que você quer fazer, e o Pacer mostra o ritmo necessário para chegar lá. Começou devagar? Ele recalcula na hora.',
    sports: 'Não é só para corrida. O Pacer funciona em qualquer atividade que meça distância, como ciclismo, caminhada ou trilha, e mostra ritmo ou velocidade na tela.',
    race: {
      label: 'Exemplo: corrida de 10 km em 50:00',
      alt: 'Um relógio com o Pacer no km 5, aos 26:00. Ele prevê 52:00, mostra +2:00 em vermelho e pede 4:48 por km.',
      says: [
        'Você começa leve, a 5:12 por km.',
        'Metade em 26:00. Correndo a 4:48 por km daqui em diante, ainda dá.',
        'Você acelera para 4:40, e a diferença diminui.',
        'Ficou verde: você está de novo dentro da meta.',
        'Continue assim e você termina com folga.',
        'Pronto: 49:20, 40 segundos mais rápido que a meta. O resultado fica na tela.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e levam ao mesmo Pacer, então escolha o que preferir. Depois, deixe o relógio sincronizar.',
        trial: '{h} horas grátis. Depois, você decide.',
        buy: 'Com o pagamento oficial da Garmin.',
        alt: 'O app vai do celular para o relógio.'
      },
      goal: {
        title: 'Defina sua meta',
        text: 'No celular, abra o Pacer no app Connect IQ e toque em <b>Configurações</b>. A distância é em metros: 10 km são 10000. O tempo é em horas, minutos e segundos. Ali você também pode trocar o ritmo pela velocidade.',
        alt: 'As configurações no celular: distância alvo 10000, 0 horas, 50 minutos e 0 segundos.'
      },
      add: {
        title: 'Reserve uma tela para ele',
        text: 'No relógio, escolha a atividade que quiser, como Corrida, e crie uma tela de dados só para o Pacer, com um único campo:',
        path: { hold: 'Segure MENU', run: 'Corrida', settings: 'Configurações de corrida', one: '1 campo', iq: 'Campos Connect IQ' },
        note: 'Repita em cada atividade em que quiser usar o Pacer. Os nomes mudam um pouco de um relógio para outro. No Instinct 2, escolha o layout de dois campos.',
        alt: 'Os menus do relógio, um depois do outro, até o Pacer Data Field.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade e role até a tela do Pacer. Depois, é só seguir o ritmo que ele pede.',
        alt: 'O relógio passa de outra tela de dados para a do Pacer.'
      }
    },
    parts: {
      title: 'O que cada número mostra',
      alt: 'A tela do Pacer no km 5 do exemplo.',
      dist: ['Distância', 'Quanto você já percorreu.'],
      own: ['Seu ritmo', 'Alterna entre o seu ritmo médio ({avg}) e o do momento ({now}).'],
      left: ['Quanto falta', 'A distância que resta e o seu tempo final, se você mantiver o ritmo médio.'],
      need: ['O ritmo necessário', 'Daqui até o fim. É este que você deve seguir.'],
      gap: ['À frente ou atrás', 'Quanto tempo antes ou depois da meta você deve terminar. Verde com − quer dizer à frente; vermelho com +, atrás.'],
      time: ['Tempo', 'O seu tempo até agora.'],
      hr: ['O arco colorido', 'Sua frequência cardíaca e a zona em que ela está, em relógios redondos com tela colorida. Dá para desligar nas configurações.']
    }
  }
};
