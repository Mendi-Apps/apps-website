/* The words of /faq/pt/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Perguntas frequentes',
    description: 'Como usar os apps Garmin de M. Mendelson, passo a passo e com imagens.'
  },
  top: { pick: 'Escolha uma pergunta, e a resposta abre logo abaixo.' },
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
  },
  'split-pacer-pro': {
    title: 'Como usar o Split Pacer Pro?',
    intro: 'Defina a meta da chegada e até 4 parciais no caminho, cada uma com o seu tempo. A tela mostra o ritmo necessário até a próxima parcial e com que tempo você deve chegar. Perdeu tempo em uma subida? Tudo é recalculado na hora.',
    sports: 'Não é só para corrida. O Split Pacer Pro funciona em qualquer atividade que meça distância, como ciclismo, caminhada ou trilha, e mostra ritmo ou velocidade na tela.',
    race: {
      label: 'Exemplo: 10 km em 50:00, com parciais no km 3 e no km 6',
      alt: 'Um relógio com o Split Pacer Pro no km 4,5, entre as parciais do km 3 e do km 6. Ele prevê 30:30 no km 6, mostra +0:30 em vermelho e pede 4:45 por km. Embaixo, a chegada: 50:50, 50 segundos atrás da meta.',
      says: [
        'Você começa rápido, a 4:55 por km.',
        'Primeira parcial, com 15 segundos de folga. A próxima entra sozinha.',
        'A subida derruba o seu ritmo para 5:25. A folga acaba, e você fica para trás.',
        'Fim da subida, com 1 minuto de atraso. Agora é preciso fazer 4:45 por km até a chegada.',
        'Na descida você corre a 4:40, e a diferença diminui.',
        'Ficou verde: você está de novo dentro da meta.',
        'Pronto: 49:40, 20 segundos mais rápido que a meta. O resultado fica na tela.'
      ]
    },
    steps: {
      title: 'Configure em 5 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e levam ao mesmo Split Pacer Pro. O teste grátis está disponível para menos relógios; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        alt: 'O app vai do celular para o relógio.'
      },
      goal: {
        title: 'Defina a chegada',
        text: 'No celular, abra o Split Pacer Pro no app Connect IQ e toque em <b>Configurações</b>. A meta final vem primeiro. A distância é em metros, mesmo que o seu relógio mostre milhas: 10 km são 10000. O tempo é em horas, minutos e segundos.',
        alt: 'As configurações no celular: distância final 10000, 0 horas, 50 minutos e 0 segundos.'
      },
      splits: {
        title: 'Adicione as parciais',
        text: 'Mais abaixo, escolha quantas parciais você quer e informe a distância e o tempo de cada uma, da mais curta para a mais longa. Os dois contam desde a largada: 3 km em 15:00, 6 km em 30:00.',
        note: 'Alguns relógios só aceitam até 2 parciais. Se preferir informar um ritmo em vez de um tempo, a maioria dos relógios tem essa opção: é o seu ritmo médio desde a largada, por km. No fim da lista, você pode trocar o ritmo da tela pela velocidade.',
        alt: 'As configurações no celular: 2 parciais, 3000 metros em 15 minutos e 6000 metros em 30 minutos.'
      },
      add: {
        title: 'Reserve uma tela para ele',
        text: 'No relógio, escolha a atividade que quiser, como Corrida, e crie uma tela de dados só para o Split Pacer Pro, com um único campo:',
        note: 'Repita em cada atividade em que quiser usá-lo. Os nomes mudam um pouco de um relógio para outro. No Instinct 2, escolha o layout de dois campos.',
        alt: 'Os menus do relógio, um depois do outro, até o Split Pacer Pro.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade, role até a tela do Split Pacer Pro e siga o ritmo que ele pede. Quando você completa uma parcial, o resultado vai para o topo da tela e a próxima entra sozinha.',
        note: 'Na maioria dos relógios, o Garmin Connect mostra depois o seu tempo em cada parcial.',
        alt: 'O relógio rola até o Split Pacer Pro. No km 3, a primeira parcial termina em 14:45, e entra a do km 6.'
      }
    },
    parts: {
      title: 'O que cada número mostra',
      alt: 'A tela do Split Pacer Pro no km 4,5 do exemplo.',
      seg: ['O trecho atual', 'Onde ele começa e onde termina.'],
      last: ['Sua última parcial', 'A distância dela, o seu tempo ali e a diferença para a meta.'],
      gap: ['À frente ou atrás', 'Quanto tempo antes ou depois da meta você deve chegar ao fim deste trecho. Verde com − quer dizer à frente; vermelho com +, atrás.'],
      need: ['O ritmo necessário', 'Daqui até o fim deste trecho. É este que você deve seguir. Se aparecer --, o tempo que você definiu para esta parcial já acabou.'],
      now: ['Seu ritmo agora', 'Verde quando é suficiente, vermelho quando está lento demais.'],
      eta: ['Seu tempo nesta parcial', 'O tempo total que você terá ao chegar lá, se mantiver o ritmo médio.'],
      time: ['Tempo', 'O seu tempo até agora.'],
      dist: ['Distância', 'Quanto você já percorreu. A barra se completa no fim do trecho.'],
      hr: ['O arco colorido', 'Sua frequência cardíaca e a zona em que ela está, em relógios redondos com tela colorida. Dá para desligar nas configurações.'],
      finish: ['A chegada', 'À esquerda, a distância e o ritmo necessário para cumprir a meta. À direita, a vantagem ou o atraso previsto na chegada e o seu tempo final. Depois da última parcial, a chegada ocupa o lugar principal.'],
      note: 'Alguns relógios, como os que não têm tela colorida, mostram menos números. Neles, guie-se pelo sinal: − é à frente, + é atrás.'
    }
  }
};
