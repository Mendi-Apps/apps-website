/* The words of /faq/pt/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Perguntas frequentes',
    description: 'Como usar os apps Garmin de M. Mendelson, passo a passo e com imagens.'
  },
  top: { pick: 'Escolha uma pergunta, e a resposta abre logo abaixo.' },
  controls: { play: 'Reproduzir', pause: 'Pausar', again: 'Recomeçar', distance: 'Distância percorrida' },
  groups: { apps: 'Todos os apps', 'watch-faces': 'Mostradores', 'data-fields': 'Campos de dados' },
  general: {
    'not-showing': {
      title: 'Instalei um app, mas ele não aparece no relógio. O que eu faço?',
      has: 'Mostradores, campos de dados e o “IQ!” na tela',
      intro: 'Instalar não coloca o app na tela. Primeiro ele precisa chegar ao relógio, e depois você escolhe onde usar.',
      cards: {
        sync: {
          title: 'Ele chegou ao relógio?',
          text: 'O app espera a próxima sincronização. Abra o Connect IQ no celular, com o relógio por perto, toque em <b>Dispositivo</b> e depois em <b>Meus Mostradores do Relógio</b> ou <b>Meus Campos de Dados</b>. O seu app deve estar nessa lista.',
          note: 'Tem mais de um relógio? Confira se o certo está selecionado ali.',
          alt: 'O app é instalado no celular. Depois o relógio sincroniza e recebe o app.'
        },
        face: {
          title: 'Mostrador: escolha-o no relógio',
          text: 'Ele só aparece quando você o escolhe como mostrador. Com o Route Silhouette, por exemplo:',
          note: 'Alguns relógios aceitam poucos mostradores, então talvez seja preciso remover um antes.',
          alt: 'No relógio: segure MENU, abra Visor do relógio, vá até o Route Silhouette e escolha Aplicar.'
        },
        field: {
          title: 'Campo de dados: reserve uma tela para ele',
          text: 'Não é um app que você abre. Ele fica dentro de uma atividade, em uma tela que você adiciona. Com o Pacer, por exemplo:',
          note: 'A Garmin permite usar até 2 campos de dados do Connect IQ ao mesmo tempo.',
          alt: 'No relógio: segure MENU, abra as configurações de uma atividade, adicione uma tela de dados com 1 campo e escolha o Pacer.'
        },
        iq: {
          title: 'Aparece “IQ!”',
          text: 'A Garmin mostra isso quando o relógio está esperando uma atualização ou quando algo deu errado com o app. Atualize o relógio. Se continuar assim, remova o app pelo Connect IQ, sincronize, instale de novo e sincronize mais uma vez.',
          note: 'Voltou a acontecer? Me avise: na página do app na loja Connect IQ, use a opção de relatar um problema e diga qual é o seu relógio.',
          alt: 'O relógio mostra IQ!. Depois de uma atualização, o mostrador aparece.'
        }
      },
      list: {
        empty: ['Ele aparece, mas sem percurso ou sem partida', 'Ainda falta conectar o relógio ao Strava ou escolher os seus times. Veja [o que fazer no Route Silhouette](#route-silhouette-trouble) e [no Football Matches](#football-matches-code).'],
        asks: ['Ele aparece, mas pede um código do kzl.io', 'O teste grátis acabou. Veja [como resolver um problema com a compra ou o teste grátis](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Como mudo o visual e as opções de um app?',
      has: 'Pelo celular ou direto no relógio',
      intro: 'Pelo celular, sempre dá. Nos mostradores, na maioria dos relógios, também dá para mudar direto no relógio.',
      start: 'START',
      customize: 'Personalizar',
      cards: {
        phone: {
          title: 'Pelo celular',
          text: 'No app Connect IQ, toque em <b>Dispositivo</b> e depois em <b>Meus Mostradores do Relógio</b> ou <b>Meus Campos de Dados</b>. Escolha o app, toque em <b>Configurações</b>, mude o que quiser e toque em <b>Salvar</b>.',
          alt: 'No celular, a cor do percurso muda de vermelho para branco. Depois, muda no relógio.'
        },
        watch: {
          title: 'Direto no relógio',
          text: 'Só os mostradores têm isso, na maioria dos relógios:',
          note: 'Se não aparecer Personalizar, use o celular.',
          alt: 'No relógio: segure MENU, abra Visor do relógio, aperte START, escolha Personalizar e mude a cor do percurso para branco.'
        }
      },
      list: {
        same: ['Mudei, e nada aconteceu', 'Toque em <b>Salvar</b> antes de sair das configurações e deixe o celular perto do relógio. Um campo de dados só muda na próxima vez que você abre a atividade.'],
        each: ['O que cada opção faz?', 'Está no fim da resposta sobre cada app, uma por uma:']
      }
    },
    'trial-or-not': {
      title: 'Qual botão da loja eu escolho, “{try}” ou “{gpay}”?',
      has: 'Com teste grátis (Kiezel Pay) ou sem teste (Garmin Pay)',
      intro: 'O app é o mesmo com qualquer um dos dois, e você paga uma vez só, sem assinatura. O que muda é quem cuida do pagamento: o Kiezel Pay ou a Garmin.',
      list: {
        trial: ['Teste grátis', '{h} horas. Depois, você decide.', 'Não tem. Você paga, e o app é seu.'],
        where: ['Onde você paga', 'Em [kzl.io/code](https://kzl.io/code), no celular ou no computador. O relógio mostra o código que você digita lá.', 'Na própria loja Connect IQ, com a sua conta Garmin.'],
        ways: ['Formas de pagamento', 'Cartões, PayPal e outras opções, que dependem do seu país. Aqui a variedade é maior.', 'Visa, Mastercard, American Express e Discover, nos países em que a Garmin vende apps.'],
        memory: ['Relógios com pouca memória', 'O app também carrega a parte que cuida da licença, e isso ocupa memória. Por isso, nesses relógios ele pode ser um pouco mais simples ou não estar disponível desta forma.', 'Quem cuida da licença é a loja, então o app fica com toda a memória para ele. É por isso que está disponível em alguns relógios a mais.'],
        again: ['Instalar de novo', 'Você não paga duas vezes. Desbloqueie em [kzl.io/unlock](https://kzl.io/unlock), com o e-mail que usou para pagar.', 'Você não paga duas vezes. Funciona em qualquer relógio compatível da sua conta Garmin.'],
        back: ['Dinheiro de volta', 'Em até 30 dias, pelo [suporte do Kiezel Pay](https://kiezelpay.com/contact).', 'Em até 48 horas, pelo app Connect IQ.']
      },
      notes: [
        'Garmin Pay também é o nome da carteira que serve para pagar por aproximação nas lojas. Você não precisa dela no relógio para comprar um app.',
        'Ainda na dúvida? Escolha o que for melhor para você: o app é o mesmo. Se o seu relógio não estiver em uma das páginas, tente a outra. E, se você já comprou, veja [como resolver um problema com a compra ou o teste grátis](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Como resolvo um problema com a compra ou o teste grátis?',
      has: 'Códigos, pagamentos, recibos e reembolsos',
      intro: 'Procure o que está acontecendo com você. Algumas respostas dependem do botão que você usou na loja: “{try}” é com o Kiezel Pay, e “{gpay}” é com a Garmin.',
      list: {
        over: ['O relógio mostra um código do kzl.io', 'Suas {h} horas grátis acabaram. Para ficar com o app, abra [kzl.io/code](https://kzl.io/code), digite o código que está no relógio e pague lá. Deixe o relógio conectado ao celular, e o app se desbloqueia sozinho em até 5 minutos. Não quer ficar com ele? É só remover o app. Nada é cobrado automaticamente.'],
        expired: ['O código não funciona', 'Cada código vale por uma hora. Reinicie o relógio para receber um novo e confira se digitou o que está na tela agora.'],
        other: ['Prefiro pagar do outro jeito', 'Instale o app de novo pelo outro botão da loja e remova o primeiro. Veja [a comparação entre os dois](#trial-or-not).'],
        paid: ['Já paguei, mas o relógio continua pedindo um código', 'Abra [kzl.io/unlock](https://kzl.io/unlock) e digite o código do relógio e o e-mail que você usou para pagar. Tem que ser o mesmo e-mail. Foi um pacote de apps (bundle)? Veja [como desbloquear os apps dele](#bundle).'],
        none: ['Paguei na loja e não recebi código', 'Você não precisa de código. Com “{gpay}”, o app já vem desbloqueado. Se é o Route Silhouette ou o Football Matches que mostra um código, não tem a ver com pagamento: serve para [conectar o Strava](#route-silhouette-strava) ou [escolher os seus times](#football-matches-teams).'],
        receipt: ['Quero ver uma compra antiga ou o recibo dela', 'Com o Kiezel Pay, está em [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Com a Garmin, abra o app Connect IQ, toque na sua foto de perfil e abra o histórico de compras.'],
        back: ['Quero meu dinheiro de volta', 'Com o Kiezel Pay, escreva para [o suporte deles](https://kiezelpay.com/contact) em até 30 dias. Com a Garmin, o prazo é de 48 horas: no histórico de compras do app Connect IQ, escolha o app, relate um problema e peça o reembolso.'],
        free: ['Quais apps são grátis?', '{free}. Eles não têm nada para desbloquear.']
      }
    },
    bundle: {
      title: 'Comprei um pacote de apps (bundle), mas o relógio continua pedindo para comprar. O que faço?',
      has: 'Como desbloquear cada app com a sua compra no Kiezel Pay',
      intro: 'Você não precisa pagar mais nada. Cada app do pacote vem com o próprio teste grátis de {h} horas e, quando ele acaba, o relógio mostra um código. É nessa hora que você desbloqueia o app, uma única vez, com a compra que já fez.',
      cards: {
        code: {
          title: 'Abra o endereço que está no relógio',
          text: 'É [kzl.io/code](https://kzl.io/code). Abra no celular ou no computador.',
          alt: 'O teste grátis de um app acaba, e o relógio mostra o endereço kzl.io/code e um código.'
        },
        choose: {
          title: 'Escolha “Already Purchased”',
          text: 'Não digite o código nessa primeira página, porque ela leva a uma nova compra. Toque em <b>Already Purchased</b> (já comprei).',
          alt: 'No celular, a página pede um código, e um dedo toca em Already Purchased.'
        },
        unlock: {
          title: 'Digite seu e-mail e o código',
          text: 'Use o e-mail com que você comprou o pacote e o código que está no relógio agora. Depois, toque em <b>Unlock</b> (desbloquear).',
          alt: 'No celular, o e-mail e o código estão preenchidos, e um dedo toca em Unlock.'
        },
        open: {
          title: 'Espere o app desbloquear',
          text: 'Leva até 5 minutos. Deixe o relógio conectado ao celular, e o celular conectado à internet.',
          note: 'O código continua lá? Se for um campo de dados, saia da atividade e abra de novo.',
          alt: 'O código sai da tela do relógio, e o app volta.'
        }
      },
      list: {
        each: ['Preciso fazer isso com todos os apps?', 'Sim, uma vez com cada um, quando ele pedir. O e-mail é sempre o mesmo, e o código é o que aquele app mostra. Se o seu pacote inclui os apps que eu ainda vou lançar, com eles é igual.'],
        none: ['Um dos apps não mostra código', 'Então não há nada a fazer. Ou ele ainda está no teste grátis, ou já está desbloqueado.'],
        expired: ['A página não aceita o código', 'Cada código vale por uma hora. Reinicie o relógio para receber um novo.'],
        email: ['A página diz que eu não comprei', 'Confira se o e-mail é o mesmo que recebeu o recibo do pacote e se esse app faz parte dele. Se estiver tudo certo, escreva para [o suporte do Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['A loja pede para pagar antes de instalar', 'Essa é a versão “{gpay}”, que é paga à Garmin. O seu pacote é do Kiezel Pay: instale o app pelo botão “{try}”.']
      }
    },
    internet: {
      title: 'Por que um app pede permissão para usar a internet?',
      has: 'Para que serve e quais não precisam dela',
      intro: 'Porque ele precisa de algo que não está no relógio. A conexão passa pelo celular, e os motivos são só três.',
      list: {
        license: ['Para cuidar da sua licença', 'Todo app instalado com “{try}” precisa dela, para contar o tempo do teste grátis e se desbloquear quando você paga.'],
        data: ['Para buscar algo na internet', 'O seu percurso do Strava, o placar de uma partida ou a próxima maré alta ou baixa em um mostrador. O Tracker usa a internet para mostrar a sua atividade a quem acompanha você.'],
        usage: ['Para enviar um pequeno registro de uso', 'Coisas como o modelo de relógio em que o app está. Veja [o que é coletado](#usage-data).'],
        offline: ['Alguns nem pedem essa permissão', 'Com “{gpay}”, são estes: {offline}.']
      }
    },
    'usage-data': {
      title: 'Os apps coletam dados sobre como eu uso?',
      has: 'O que é coletado e o que nunca é',
      intro: 'Sim, um pouco: coisas como o modelo e o idioma do relógio, e o ano de nascimento e o gênero que estão no seu perfil Garmin. Nunca o seu nome, o seu e-mail ou a sua conta Garmin. Nada é vendido nem usado para anúncios. A política de privacidade explica tudo, inclusive como pedir a exclusão.',
      read: 'Ler a política de privacidade'
    }
  },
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
        text: 'Os dois botões abrem a loja Connect IQ e levam ao mesmo Pacer. O teste grátis está disponível para menos relógios; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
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
      own: ['Seu ritmo', 'Alterna entre o seu ritmo médio ({avg}) e o atual ({now}).'],
      left: ['Quanto falta', 'A distância que resta e o seu tempo final, se você mantiver o ritmo médio.'],
      need: ['O ritmo necessário', 'Daqui até o fim. É este que você deve seguir.'],
      gap: ['À frente ou atrás', 'Quanto tempo antes ou depois da meta você deve terminar. Verde com − quer dizer à frente; vermelho com +, atrás.'],
      time: ['Tempo', 'O seu tempo até agora.'],
      hr: ['O arco colorido', 'Sua frequência cardíaca e a zona em que ela está, na maioria dos relógios redondos com tela colorida. Dá para desligar nas configurações.']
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
  },
  'live-time-predictor': {
    title: 'Como usar o Live Time Predictor?',
    intro: 'Mostra o seu tempo final em até 5 distâncias de uma só vez, enquanto você ainda está no caminho. Será que hoje sai um recorde? Você vai saber antes de chegar.',
    sports: 'Não é só para corrida. O Live Time Predictor funciona em qualquer atividade que meça distância, como ciclismo, caminhada ou trilha.',
    race: {
      label: 'Exemplo: corrida de 10 km, com recorde pessoal de 52:00',
      alt: 'Um relógio com o Live Time Predictor no km 6, em 31:30. Os 5 km estão em verde, feitos em 26:30. A previsão é de 52:30 para 10 km, 1:18:45 para 15 km, 1:50:45 para 21,1 km e 3:41:31 para 42,2 km.',
      says: [
        'Você começa leve. Nesse ritmo, os 10 km levam uns 55 minutos.',
        'Você acelera para 5:00 por km, e todas as previsões começam a cair.',
        '5 km em 26:30. A linha fica verde, e o seu tempo fica ali.',
        'O tempo dos 10 km continua caindo. Já está abaixo de 53 minutos.',
        '10 km em 52:00: igual ao seu recorde.',
        'Continue assim, e o recorde é seu.',
        '10 km em 51:30, seu melhor tempo até hoje. As distâncias mais longas mostram o que esse ritmo renderia.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'O botão abre a loja Connect IQ. O Live Time Predictor é grátis. Depois, deixe o relógio sincronizar.',
        alt: 'O app vai do celular para o relógio.'
      },
      distances: {
        title: 'Escolha as suas distâncias',
        text: 'Ele vem com 5, 10, 15, 21,1 e 42,2 km. Se é isso que você quer, pule este passo. Para mudar, abra o Live Time Predictor no app Connect IQ do celular e toque em <b>Configurações</b>. Escolha quantas quer na tela, até 5, e informe cada uma em metros.',
        note: 'Você também pode criar até 3 alertas: de tantos em tantos minutos ou metros, o relógio vibra e mostra a mensagem que você escreveu, como um lembrete para beber água.',
        alt: 'As configurações no celular: 5 distâncias na tela, de 5000, 10000, 15000, 21097 e 42195 metros.'
      },
      add: {
        title: 'Reserve uma tela para ele',
        text: 'No relógio, escolha a atividade que quiser, como Corrida, e crie uma tela de dados só para o Live Time Predictor, com um único campo:',
        note: 'Repita em cada atividade em que quiser usá-lo. Os nomes mudam um pouco de um relógio para outro. No Instinct 2, escolha o layout de dois campos.',
        alt: 'Os menus do relógio, um depois do outro, até o Live Time Predictor.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade e role até a tela do Live Time Predictor. As previsões acompanham você até o fim.',
        alt: 'O relógio passa de outra tela de dados para a do Live Time Predictor.'
      }
    },
    parts: {
      title: 'O que cada número mostra',
      alt: 'A tela do Live Time Predictor no km 6 do exemplo.',
      dist: ['Distância', 'Quanto você já percorreu.'],
      own: ['Seu ritmo médio', 'Verde quando você está mais rápido que ele neste momento, vermelho quando está mais lento.'],
      reached: ['Uma distância já completada', 'Fica verde, e o seu tempo nela permanece na tela.'],
      next: ['As distâncias que faltam', 'O seu tempo em cada uma, se você mantiver o ritmo médio.'],
      time: ['Tempo', 'O seu tempo até agora.']
    }
  },
  tracker: {
    title: 'Como usar o Tracker Data Field?',
    intro: 'Sua família e seus amigos acompanham a sua atividade de onde estiverem, em qualquer celular ou computador. Eles não precisam de app nem de conta, só de uma página e do seu Track ID.',
    sports: 'Não é só para corrida. O Tracker funciona em qualquer atividade que meça distância, como ciclismo, caminhada ou trilha.',
    race: {
      label: 'Exemplo: o que a sua torcida vê enquanto você corre 10 km',
      alt: 'Um celular com a página que a sua torcida abre, com 4,81 km do exemplo: 25:00, ritmo médio de 5:11 por km, status Gravando e a próxima atualização em 5:00.',
      says: [
        'Você começa. A cada 5 minutos, o relógio envia os seus números.',
        'A primeira atualização: 0,95 km em 5:00.',
        'Você segue em frente, e a página faz a contagem para a próxima.',
        'Aos 25 minutos, a sua torcida vê 4,81 km a 5:11 por km.',
        'Ninguém precisa fazer nada. Os números mudam sozinhos.',
        'Pronto: 10 km em 50:30. A sua torcida também já sabe.'
      ]
    },
    steps: {
      title: 'Configure em 5 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e levam ao mesmo Tracker. Alguns relógios só estão em um deles; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        alt: 'O app vai do celular para o relógio.'
      },
      add: {
        title: 'Reserve uma tela para ele',
        text: 'No relógio, escolha a atividade que quiser, como Corrida, e crie uma tela de dados só para o Tracker, com um único campo:',
        note: 'Repita em cada atividade em que quiser usá-lo. Os nomes mudam um pouco de um relógio para outro. No Instinct 2, escolha o layout de dois campos.',
        alt: 'Os menus do relógio, um depois do outro, até o Tracker Data Field.'
      },
      share: {
        title: 'Compartilhe o seu Track ID',
        text: 'Abra a atividade e role até a tela do Tracker. O código que aparece ali é o seu Track ID. Envie-o para a sua torcida, junto com o endereço <b>apps.mmendelson.com/tracker</b>. Ele é o mesmo em todas as atividades, então você só faz isso uma vez.',
        note: 'Quer um novo? No app Connect IQ do celular, abra o Tracker, toque em Configurações e ative a opção de gerar um novo Track ID. Ele passa a valer na próxima atividade, e a opção se desativa sozinha, para que o novo permaneça.',
        alt: 'O relógio mostra Track Id: 7K2QX. O código vai para um amigo em uma mensagem, com o endereço da página.'
      },
      follow: {
        title: 'Sua torcida digita o código',
        text: 'Eles abrem a página, digitam o seu Track ID e tocam em <b>{track}</b>. É só isso. A partir daí, a página se atualiza sozinha a cada 5 minutos.',
        note: 'Quando você começa uma atividade, os primeiros números podem levar até 10 minutos para aparecer.',
        alt: 'Na página, um amigo digita 7K2QX e toca em Acompanhar. Os números da atividade chegam e mudam a cada 5 minutos.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade e leve o celular com você, conectado ao relógio e à internet. É o celular que envia os seus números.',
        note: 'No fim, espere uns 5 minutos entre parar e salvar, para a sua torcida receber os números finais. Eles ficam disponíveis por até 24 horas.',
        alt: 'O relógio passa de outra tela de dados para a do Track ID.'
      }
    },
    parts: {
      title: 'O que a sua torcida vê',
      alt: 'Os números da página com 4,81 km do exemplo.',
      next: ['Próxima atualização', 'Quanto falta para a página trazer números novos, sozinha.'],
      clock: ['Hora no relógio', 'Quando o relógio enviou esses números. Se você estiver em outro fuso, é o seu horário, não o deles.'],
      elapsed: ['Tempo decorrido', 'Há quanto tempo você está em atividade, sem contar as pausas.'],
      pace: ['Ritmo e velocidade', 'A sua média desde o início.'],
      dist: ['Distância', 'Quanto você já percorreu.'],
      heart: ['Frequência cardíaca', 'A sua média desde o início.'],
      laps: ['Voltas', 'A volta em que você está. Se o relógio marca uma a cada km, é também o km em que você está.'],
      status: ['Status', 'Se você está em movimento, em pausa ou já terminou.'],
      note: 'Abaixo disso, a página também mostra qual é o seu relógio e qual esporte você está praticando.'
    }
  },
  'live-predictor-premium': {
    title: 'Como usar o Live Predictor Premium?',
    intro: 'Escolha até 5 objetivos. Cada um pode ser uma distância ou um tempo. A tela mostra o seu tempo em cada distância, e até onde você chega em cada tempo, com base no que você fez até ali.',
    sports: 'Não é só para corrida. O Live Predictor Premium funciona em qualquer atividade que meça distância, como ciclismo, caminhada ou trilha, e mostra ritmo ou velocidade na tela.',
    race: {
      label: 'Exemplo: 5 km, 30 minutos e 10 km na mesma corrida',
      alt: 'Um relógio com o Live Predictor Premium com 5,4 km, em 28:06. Os 5 km estão em verde, feitos em 26:10. A previsão é de 5,77 km em 30 minutos e de 52:02 para 10 km.',
      says: [
        'Você começa leve. Nesse ritmo, os 10 km levam uns 53 minutos.',
        'Você acelera para 4:50 por km, e os três melhoram.',
        'Seu primeiro objetivo: 5 km em 26:10. Fica verde e continua ali.',
        'O próximo é um tempo. Até onde você chega em 30 minutos?',
        '5,79 km. Mais um concluído.',
        'Só faltam os 10 km, e o tempo continua caindo.',
        '10 km em 50:20. Os três resultados ficam na tela.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e levam ao mesmo Live Predictor Premium. Alguns relógios só estão em um deles; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        alt: 'O app vai do celular para o relógio.'
      },
      targets: {
        title: 'Escolha os seus objetivos',
        text: 'No celular, abra o Live Predictor Premium no app Connect IQ e toque em <b>Configurações</b>. Escolha quantos objetivos quer e informe cada distância em metros. Prefere um tempo? Ative a opção que fica acima daquela distância e informe as horas, os minutos e os segundos.',
        note: 'Alguns relógios aceitam até 3 objetivos. A maioria também tem até 3 alertas: de tantos em tantos minutos ou metros, o relógio vibra e mostra a mensagem que você escreveu, como um lembrete para beber água. Ali você também pode trocar o ritmo pela velocidade.',
        alt: 'As configurações no celular: 3 objetivos, que são 5000 metros, 30 minutos e 10000 metros.'
      },
      add: {
        title: 'Reserve uma tela para ele',
        text: 'No relógio, escolha a atividade que quiser, como Corrida, e crie uma tela de dados só para o Live Predictor Premium, com um único campo:',
        note: 'Repita em cada atividade em que quiser usá-lo. Os nomes mudam um pouco de um relógio para outro. No Instinct 2, escolha o layout de dois campos.',
        alt: 'Os menus do relógio, um depois do outro, até o Live Predictor Premium.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade e role até a tela do Live Predictor Premium. As previsões acompanham você até o fim.',
        alt: 'O relógio passa de outra tela de dados para a do Live Predictor Premium.'
      }
    },
    parts: {
      title: 'O que cada número mostra',
      alt: 'A tela do Live Predictor Premium com 5,4 km do exemplo.',
      dist: ['Distância', 'Quanto você já percorreu.'],
      own: ['Seu ritmo', 'A sua média ({avg}). Verde quando você está mais rápido que ela neste momento, vermelho quando está mais lento. Nas configurações, você pode escolher o ritmo atual ({now}) no lugar dela, ou os dois se alternando.'],
      reached: ['Um objetivo já alcançado', 'Fica verde, e o seu resultado permanece na tela.'],
      byTime: ['Um tempo que ainda não chegou', 'Até onde você chega nesse tempo, se mantiver o ritmo médio.'],
      byDistance: ['Uma distância que ainda falta', 'O seu tempo nela, se você mantiver o ritmo médio.'],
      time: ['Tempo', 'O seu tempo até agora.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Como usar o Live Pace Speed Calculator?',
    intro: 'Defina até 5 objetivos, cada um com uma distância e um tempo. A tela mostra o ritmo que cada um exige a partir de onde você está e diz, pela cor, se você está rápido o bastante.',
    sports: 'Não é só para corrida. O Live Pace Speed Calculator funciona em qualquer atividade que meça distância, como ciclismo, caminhada ou trilha, e mostra ritmo ou velocidade na tela.',
    race: {
      label: 'Exemplo: 5 km em 26:00 e 10 km em 52:00 ou até em 50:00',
      alt: 'Um relógio com o Live Pace Speed Calculator no km 7, em 35:52. Os 5 km estão em verde, feitos em 25:40. Para 10 km em 52:00, ele pede 5:22 por km, em branco. Para 10 km em 50:00, pede 4:42 por km, em vermelho.',
      says: [
        'Você começa a 5:20 por km. Os três objetivos pedem mais, por isso estão em vermelho.',
        'Você acelera para 4:50. Agora dá para todos, e eles ficam brancos.',
        '5 km em 25:40. O primeiro objetivo fica verde, com o seu tempo.',
        'A 5:06 por km, dá para os 52:00. Para os 50:00, não.',
        'Os 50 minutos acabam aos 9,77 km. Esse objetivo continua em vermelho.',
        'O outro continua de pé.',
        '10 km em 51:10. Dois objetivos em três.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e levam ao mesmo Live Pace Speed Calculator. Alguns relógios só estão em um deles; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        alt: 'O app vai do celular para o relógio.'
      },
      goals: {
        title: 'Defina os seus objetivos',
        text: 'No celular, abra o Live Pace Speed Calculator no app Connect IQ e toque em <b>Configurações</b>. Escolha quantos objetivos quer, até 5, e informe para cada um a distância, em metros, e o tempo, em horas, minutos e segundos.',
        note: 'Dois objetivos podem ter a mesma distância: um tempo garantido e outro dos sonhos. Ali você também pode trocar o ritmo pela velocidade.',
        alt: 'As configurações no celular: 3 objetivos, que são 5000 metros em 26 minutos, 10000 metros em 52 minutos e 10000 metros em 50 minutos.'
      },
      add: {
        title: 'Reserve uma tela para ele',
        text: 'No relógio, escolha a atividade que quiser, como Corrida, e crie uma tela de dados só para o Live Pace Speed Calculator, com um único campo:',
        note: 'Repita em cada atividade em que quiser usá-lo. Os nomes mudam um pouco de um relógio para outro. No Instinct 2, escolha o layout de dois campos.',
        alt: 'Os menus do relógio, um depois do outro, até o Live Pace Speed Calculator.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade, role até a tela do Live Pace Speed Calculator e siga o ritmo do objetivo que você quer cumprir.',
        alt: 'O relógio passa de outra tela de dados para a do Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'O que cada número mostra',
      alt: 'A tela do Live Pace Speed Calculator no km 7 do exemplo.',
      dist: ['Distância', 'Quanto você já percorreu.'],
      own: ['Seu ritmo', 'Alterna entre a sua média ({avg}) e o ritmo atual ({now}). Vermelho quando você está mais lento que a média.'],
      reached: ['Um objetivo já alcançado', 'Fica verde e mostra o seu tempo.'],
      enough: ['Um objetivo em branco', 'O ritmo que ele exige daqui em diante. Branco quer dizer que você está rápido o bastante neste momento. A linha de cima alterna entre a distância e o tempo do objetivo.'],
      faster: ['Um objetivo em vermelho', 'Você precisa ir mais rápido do que está indo agora. Se o tempo dele acabar antes de você chegar, ele fica vermelho e mostra até onde você foi.'],
      time: ['Tempo', 'O seu tempo até agora.']
    }
  },
  'football-matches': {
    title: 'Como usar o mostrador Football Matches?',
    intro: 'Escolha os seus times uma vez, e o relógio mostra a próxima partida, o placar ao vivo e quem marcou.',
    also: 'Siga clubes e seleções, até 200 no total.',
    race: {
      label: 'Exemplo: um dia de jogo',
      alt: 'Um relógio com o mostrador Football Matches às 17:40: Harbor 2–1 Oakvale, ao vivo, aos 86 minutos, último gol de Costa.',
      slider: 'Tempo',
      says: [
        'Antes do jogo, você vê quem joga e quando.',
        'Meia hora antes, começa a contagem regressiva.',
        'Começou o jogo. Você vê os minutos, o placar e quem marcou.',
        'Intervalo.',
        'Segundo tempo. O placar se atualiza a cada 5 minutos, mais ou menos.',
        'Fim de jogo, e o placar final fica na tela por cerca de meia hora.',
        'Depois vem a próxima partida, com o último resultado logo acima.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e levam ao mesmo mostrador. O teste grátis está disponível para menos relógios; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        then: 'Se ele ainda não estiver na tela do relógio, escolha-o ali:',
        alt: 'No celular, o mostrador é instalado. Depois o relógio sincroniza e recebe o mostrador.'
      },
      code: {
        title: 'Pegue o seu código',
        text: 'Na primeira vez, o relógio mostra um código de 5 caracteres. Deixe o celular por perto, conectado ao relógio e à internet. Pode levar alguns minutos.',
        alt: 'O relógio espera o código e depois o mostra: ZA8MG.'
      },
      teams: {
        title: 'Escolha os seus times',
        text: 'No celular ou no computador, abra {page}, digite o código e marque os times que você segue. Se dois deles jogarem ao mesmo tempo, o relógio mostra o que está mais acima na sua lista, então coloque-os na ordem que preferir.',
        note: 'Quer trocar os times depois? Abra a mesma página e digite o mesmo código. Se não o tiver mais, ele está nas configurações do app.',
        alt: 'Na página, o código é digitado, dois times são marcados e colocados em ordem, e pronto.'
      },
      go: {
        title: 'É só isso',
        text: 'Em alguns minutos, o relógio mostra a próxima partida. Em dia de jogo ele muda sozinho, então não há nada para abrir ou iniciar.',
        note: 'As notícias chegam pelo celular, então deixe-o por perto e com internet.',
        alt: 'O código no relógio dá lugar à próxima partida: Harbor contra Oakvale, hoje às 16:00.'
      }
    },
    parts: {
      title: 'O que aparece na tela',
      alt: 'Um relógio com o mostrador Football Matches durante uma partida, com tudo o que ele mostra.',
      date: ['A data e a hora', 'Dá para adicionar os segundos nas configurações.'],
      data: ['Dois números seus', 'Frequência cardíaca e bateria, até você escolher outros nas configurações.'],
      tag: ['O que está acontecendo', '{live} durante o jogo. Na meia hora antes, aparece {soon}.'],
      minute: ['Os minutos', 'Há quanto tempo o jogo começou ou quanto falta para começar. Fica vazio quando não há um minuto oficial, como no intervalo.'],
      state: ['A competição', 'E a fase do jogo. Antes dele, aparece o horário de início e, depois, {end}.'],
      score: ['O placar', 'O time da casa fica à esquerda.'],
      goal: ['O último gol', 'Quem marcou e quando, se a notícia trouxer.']
    }
  },
  'route-silhouette': {
    title: 'Como usar o Route Silhouette?',
    intro: 'Saia para correr, pedalar ou fazer uma trilha, e o desenho do seu percurso vai para o mostrador, com a distância, o ritmo e o tempo. Ele vem do Strava, sozinho.',
    also: 'Há duas versões, uma grátis e a Premium. A configuração é a mesma, então esta resposta vale para as duas.',
    race: {
      label: 'Exemplo: da sua atividade ao mostrador',
      alt: 'Um relógio com o Route Silhouette: o desenho de um percurso em vermelho, 8.20 km, ritmo 5:30 e tempo 45.06.',
      slider: 'Exemplo',
      says: [
        'Saia como sempre e grave a sua atividade.',
        'Salve, e ela vai para o Strava.',
        'O relógio procura por ela sozinho. Costuma levar alguns minutos, e no máximo uma hora.',
        'Aí está: o seu percurso, com a distância, o ritmo e o tempo.'
      ]
    },
    versions: {
      title: 'Grátis ou Premium?',
      free: ['A versão grátis', [
        'O seu percurso, com a distância, o ritmo ou a velocidade e o tempo.',
        'Um layout, com as cores que você escolher.'
      ]],
      premium: ['Premium', [
        'Três layouts, com ou sem imagem de fundo.',
        'Mais informações: frequência cardíaca, bateria, passos, a próxima maré alta ou baixa e outros números do seu dia.',
        'Você escolhe qual atividade fica na tela e o que vê dela.'
      ]],
      note: 'São dois apps separados. Se passar de um para o outro, pegue um código e conecte o Strava de novo no app novo.'
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'O primeiro botão é a versão grátis. Os outros dois levam ao mesmo Premium. Se o seu relógio não aparecer no que tem teste grátis, use o último. Depois, deixe o relógio sincronizar.',
        then: 'Se ele ainda não estiver na tela do relógio, escolha-o ali:',
        free: 'A versão grátis.',
        trial: 'Premium. {h} horas grátis. Depois, você decide.',
        buy: 'Premium. Com o pagamento oficial da Garmin.',
        alt: 'No celular, o mostrador é instalado. Depois o relógio sincroniza e recebe o mostrador.'
      },
      code: {
        title: 'Pegue o seu código',
        text: 'Na primeira vez, o relógio pede um código e o mostra em até 5 minutos. Ele tem 4 caracteres. Deixe o celular por perto e com internet.',
        note: 'Cada código vale por uma hora. Depois disso, o relógio mostra outro, então use sempre o que está na tela.',
        alt: 'O relógio espera o código e depois o mostra: K7P2.'
      },
      strava: {
        title: 'Conecte o Strava',
        text: 'No celular ou no computador, abra {page}, digite o código e toque em <b>Next</b>. Entre no Strava, deixe as caixas marcadas e autorize o acesso. Está tudo certo quando aparecer <b>Paired Successfully</b>.',
        note: 'As suas atividades precisam chegar ao Strava sozinhas. Se ainda não chegam, conecte o Strava no app Garmin Connect antes.',
        alt: 'Na página, o código é digitado. Depois o Strava pede a autorização, e o relógio fica conectado.'
      },
      go: {
        title: 'Espere o seu percurso',
        text: 'A sua última atividade com GPS aparece em uns 10 minutos. Daí em diante, cada nova atividade chega sozinha, em geral em alguns minutos e sempre em cerca de uma hora, no máximo.',
        alt: 'O mostrador ainda sem dados e depois com o percurso, 8.20 km, ritmo 5:30 e tempo 45.06.'
      }
    },
    parts: {
      title: 'O que aparece na tela',
      alt: 'Um relógio com a versão grátis do Route Silhouette, com tudo o que ela mostra.',
      route: ['O seu percurso', 'O desenho da sua última atividade que tem mapa.'],
      dist: ['Distância', 'Em quilômetros ou milhas.'],
      pace: ['Ritmo', 'A sua média. Se preferir, dá para mostrar a velocidade.'],
      time: ['Tempo', 'Quanto tempo você ficou em movimento, em minutos e segundos. Com horas, aparece assim: 1:00.40.'],
      clock: ['A hora e a data', 'Os segundos aparecem quando você levanta o pulso.'],
      note: 'Esta é a versão grátis. A Premium mostra o mesmo e mais, no layout que você escolher.'
    },
    trouble: {
      title: 'Se o percurso não aparecer ou demorar demais',
      intro: 'Siga um por um, começando pelo mais simples.',
      list: {
        map: ['A atividade está no Strava, com mapa?', 'É de lá que o relógio a busca. Uma atividade sem mapa, como na esteira, não tem percurso, então o relógio continua com a última que tinha.'],
        phone: ['O celular está por perto?', 'O relógio busca o percurso pelo celular, e só enquanto o Route Silhouette é o mostrador em uso. Confira se o relógio está conectado e se o celular tem internet.'],
        hour: ['Já passou uma hora?', 'Costuma levar alguns minutos, mas pode chegar a isso.'],
        activity: ['No Premium, ele está configurado para seguir as suas atividades?', 'Nas configurações, <b>{activity}</b> precisa estar em <b>{latest}</b>. Senão, ele fica na atividade que você escolheu.'],
        code: ['Há um código de 4 caracteres no relógio?', 'Então o Strava não está conectado. Abra {page}, digite o código que está na tela agora e deixe as caixas marcadas no Strava.'],
        stopped: ['Estava funcionando e parou?', 'Abra {page} e toque em <b>Reconnect with Strava</b>. Para isso, você não precisa de código. Se o relógio mostrar um novo, digite-o ali.'],
        kzl: ['Ele pede um código do kzl.io?', 'Esse é outro código: o seu teste grátis do Premium acabou. Veja [como resolver um problema com a compra ou o teste grátis](#purchase-and-trial).'],
        help: ['Nada ainda?', 'Me escreva. Na página do app na loja Connect IQ, use a opção de relatar um problema e diga qual é o seu relógio.']
      }
    }
  },
  'which-data-field': {
    title: 'Qual campo de dados devo usar?',
    has: 'Para que serve cada um, lado a lado',
    intro: 'Comece pelo que você quer saber durante a atividade. Todos funcionam em qualquer coisa que meça distância, não só na corrida.',
    free: 'Grátis',
    when: 'Use quando',
    how: 'Como usar',
    groups: {
      finish: 'Quando eu vou terminar?',
      pace: 'A que ritmo eu preciso ir?',
      fans: 'Alguém pode me acompanhar?'
    },
    apps: {
      'live-time-predictor': ['O seu tempo final em até 5 distâncias ao mesmo tempo, se você mantiver o ritmo médio.', 'você não tem um tempo como meta e só quer ver aonde o ritmo de hoje leva.'],
      'live-predictor-premium': ['O mesmo, e também até onde você chega em um tempo definido. Pode mostrar a velocidade e o ritmo atual.', 'o seu objetivo é um tempo, como um teste de 12 minutos ou um pedal de uma hora, ou você quer esses extras.'],
      pacer: ['Uma distância e um tempo como meta. Mostra o ritmo necessário a partir dali e quanto você está à frente ou atrás.', 'você tem uma meta só: terminar em um certo tempo.'],
      'split-pacer-pro': ['Uma meta para a chegada e até 4 parciais no caminho, cada uma com o seu tempo ou ritmo.', 'o seu ritmo muda ao longo do caminho, como em um percurso com subidas, ou você tem um plano para cada parte.'],
      'live-pace-speed-calculator': ['Até 5 objetivos lado a lado, com o ritmo que cada um exige. Você vê de relance para quais está rápido o bastante.', 'você tem mais de um objetivo em mente, como um tempo seguro e outro dos sonhos.'],
      tracker: ['Uma página em que qualquer pessoa com o seu código vê a sua distância, o seu tempo e o seu ritmo, atualizados a cada 5 minutos.', 'família e amigos querem acompanhar a sua atividade de longe.']
    },
    notes: { finish: 'O Live Predictor Premium faz tudo o que o Live Time Predictor faz, então você só precisa de um dos dois.' }
  },
  settings: {
    title: 'O que cada configuração faz',
    intro: 'No celular, abra o {name} no app Connect IQ e toque em <b>Configurações</b>. Elas aparecem aqui na mesma ordem, com o valor que vem de fábrica. Uma mudança vale a partir da próxima vez que você abrir a atividade no relógio.',
    faceIntro: 'No celular, abra o {name} no app Connect IQ e toque em <b>Configurações</b>. Na maioria dos relógios, também dá para mudar direto nele: segure MENU, escolha <b>{face}</b>, aperte START e depois <b>{customize}</b>. Elas aparecem aqui na mesma ordem, com o valor que vem de fábrica.',
    on: 'Ligado',
    off: 'Desligado',
    upTo: { 3: 'O mesmo para a 2 e a 3.', 4: 'O mesmo para a 2, a 3 e a 4.', 5: 'O mesmo para a 2, a 3, a 4 e a 5.' },
    drink: 'Beber água',
    same: {
      unit: 'Se o relógio mostra o ritmo ou a velocidade.',
      invert: 'Preto no branco, em vez de branco no preto.',
      heart: 'Um arco colorido em volta da tela, com a sua frequência cardíaca e a zona em que ela está. Só relógios redondos com tela colorida têm.',
      window: 'O ritmo atual é a média dos últimos segundos, e aqui você escolhe quantos. Com mais segundos, ele fica mais estável; com menos, reage mais rápido.',
      rotate: 'Útil quando você tem mais objetivos do que cabem na tela. Quando você completa todos os que estão à vista, o primeiro dá lugar ao próximo da lista.',
      count: 'Quantos você vê ao mesmo tempo. Com menos, os números ficam maiores.',
      alert: 'O relógio vibra e mostra uma mensagem de tempos em tempos, para lembrar você de beber água, por exemplo. Dá para ter até 3.',
      message: 'O que o alerta diz. Aparece ao lado da palavra {time}, então escreva algo curto.',
      each: 'Se o próximo número conta minutos ou metros.',
      every: 'De quanto em quanto o alerta se repete. Em minutos, 15 é a cada 15 minutos. Em metros, 5000 é a cada 5 km.',
      lasts: 'Quantos segundos a mensagem fica na tela.'
    },
    pacer: {
      distance: 'Quanto você vai percorrer, em metros. 10 km são 10000.',
      time: 'O tempo que você quer fazer. Para 50 minutos, é 0, 50 e 0.',
      swap: 'O ritmo médio e o atual se alternam na tela. Aqui você define quantos segundos cada um fica.',
      summary: 'Quando você salva a atividade, o Garmin Connect guarda junto a sua meta, o seu tempo final e o seu ritmo médio.',
      laps: 'Útil quando o relógio e as placas do percurso não batem. Aperte o botão Lap ao passar por uma placa, e a sua distância sobe para a próxima volta completa. Desligue as voltas automáticas na atividade, senão elas fazem o mesmo.',
      near: 'Com esta opção também ligada, o botão Lap leva você à volta completa mais próxima, para cima ou para baixo. Ajuda quando o relógio está um pouco à frente das placas.',
      lap: 'A distância entre as placas. 1000 é uma a cada quilômetro.',
      countdown: 'Mostra quanto tempo falta para o tempo da sua meta, em vez da distância que falta.',
      note: 'Alguns relógios têm menos configurações. Os mais antigos só têm a distância e o tempo.'
    },
    'split-pacer-pro': {
      distance: 'Quanto você vai percorrer, em metros. 10 km são 10000.',
      usePace: 'Como você define a meta da chegada. Desligado, é pelo tempo abaixo. Ligado, é pelo ritmo.',
      time: 'O tempo que você quer fazer, quando a meta é um tempo. Para 50 minutos, é 0, 50 e 0.',
      pace: 'O seu ritmo médio por quilômetro, da largada à chegada, quando a meta é um ritmo.',
      count: 'Quantas parciais você quer antes da chegada. Com 0, só existe a chegada. Em alguns relógios, vai até 2.',
      split: 'A que distância da largada fica a parcial, em metros. Coloque primeiro a mais próxima.',
      splitUsePace: 'Como você define a meta desta parcial. Desligado, é um tempo. Ligado, é um ritmo.',
      splitGoal: 'Quando você quer chegar ali, sempre contando desde a largada: um tempo ou um ritmo médio. Só vale o que você escolheu acima.'
    },
    'live-time-predictor': {
      record: 'O Garmin Connect guarda um gráfico de cada previsão, do início ao fim. Ligue para guardar só os tempos finais.',
      distance: 'Onde você quer saber o seu tempo final, em metros. 10 km são 10000. Não vai usar as 5? Deixe as outras como estão.',
      rotate: 'Útil quando você tem mais distâncias do que cabem na tela. Quando você completa todas as que estão à vista, a primeira dá lugar à próxima da lista.'
    },
    tracker: {
      id: 'O código que você compartilha, o mesmo que aparece no relógio. Se estiver escrito <b>undefined</b>, abra uma vez uma atividade com o Tracker e volte aqui.',
      newId: 'A sua próxima atividade recebe um novo Track ID. Depois esta opção se desliga sozinha, para que o novo permaneça.'
    },
    'live-predictor-premium': {
      record: 'O Garmin Connect guarda um gráfico de cada previsão, do início ao fim. Ligue para guardar só os resultados finais.',
      useTime: 'O que é este objetivo. Desligado, é uma distância, e você vê quando chega lá. Ligado, é um tempo, e você vê até onde chega.',
      distance: 'O objetivo, quando é uma distância. É em metros, então 10 km são 10000.',
      time: 'O objetivo, quando é um tempo. Para meia hora, é 0, 30 e 0.',
      window: 'O ritmo atual é a média dos últimos segundos, e aqui você escolhe quantos. É ele que deixa o seu ritmo verde ou vermelho. Com mais segundos, ele fica mais estável; com menos, reage mais rápido.',
      after: 'Quantos segundos se passam até os gráficos do Garmin Connect começarem. Vem com 10 ou 60, dependendo do botão que você usou na loja.',
      mode: 'O que aparece como o seu ritmo: a média ({avg}), o atual ({now}) ou os dois se alternando.',
      swap: 'Quando os dois se alternam, quantos segundos cada um fica.',
      noTotal: 'O Garmin Connect também guarda um gráfico do seu tempo e da sua distância juntos. Ligue para deixá-lo de fora.',
      nothing: 'Nada vai para o Garmin Connect. No relógio, tudo funciona igual.',
      note: 'Alguns relógios têm menos configurações: até 3 objetivos e nenhum alerta.'
    },
    'football-matches': {
      code: 'O código que o relógio mostrou na primeira vez. Com ele, você troca os seus times quando quiser, em {page}. O código em si não pode ser mudado.',
      competition: 'A liga ou a copa, na próxima partida e na que está sendo jogada.',
      venue: 'O estádio da próxima partida, quando já se sabe qual é.',
      kickoff: 'Quando começa a sua próxima partida.',
      teams: 'Os nomes completos dos times. Desligue para ver só as três letras.',
      seconds: 'Mostra os segundos ao lado da hora, enquanto você está olhando.',
      format: 'Siga o que o relógio usa ou mostre sempre 24 horas ou AM e PM.',
      previous: 'O último resultado fica na tela, acima da próxima partida.',
      sides: 'Os dois números abaixo da data. Escolha passos, calorias, o clima, a próxima maré alta ou baixa e outros. A lista depende do que o seu relógio mede.',
      note: 'Telas menores têm menos espaço, então alguns relógios não têm os nomes completos nem a partida anterior.'
    },
    'route-silhouette': {
      title: 'O que cada configuração da versão grátis faz',
      premium: 'Aqui não há nada para configurar. É o endereço da versão Premium na loja.',
      seconds: 'Mostra os segundos ao lado da hora, enquanto você está olhando.',
      background: 'A cor que fica atrás de tudo.',
      numbers: 'A cor da hora, da data e dos números.',
      route: 'A cor do desenho.',
      units: 'Se a distância, o ritmo e a velocidade aparecem em quilômetros ou em milhas.',
      show: 'Qual dos dois você vê ao lado do tempo da atividade.'
    },
    'premium-route-silhouette': {
      title: 'O que cada configuração do Premium faz',
      layout: 'Como a tela é organizada.',
      activity: 'Qual atividade você vê. Siga sempre a mais recente, fique na que está ali agora ou mostre uma que você escolhe por um link.',
      link: 'O endereço da atividade que você escolheu, para a opção acima. Cole o link de uma das suas próprias atividades do Strava. Só dá para fazer pelo celular.',
      fields: 'O que cada número ao lado do percurso mostra. Pode ser da atividade, como distância, ritmo e tempo, ou do seu dia, como passos, frequência cardíaca e a próxima maré alta ou baixa.',
      bottom: 'Os três números de baixo, com a mesma lista. Escolha <b>{none}</b> para deixar um de fora.',
      separators: 'As linhas finas entre as partes da tela.',
      show: 'Qual dos dois você vê onde estiver escrito <b>{paceSpeed}</b>.',
      seconds: 'Mostra os segundos ao lado da hora, enquanto você está olhando.',
      always: 'O que continua na tela quando ela escurece, em relógios com tela sempre ligada. A hora fica sempre.',
      route: 'A cor do desenho.',
      numbers: 'A cor da hora e dos números.',
      labels: 'A cor das palavras pequenas, como {body}, e das unidades.',
      accent: 'A cor dos detalhes, como a data.',
      low: 'Para relógios sem tela AMOLED. Quando você não está olhando, mantenha o mostrador completo ou só o percurso e a hora.',
      background: 'A imagem que fica atrás de tudo. As que começam com Auto mudam entre dia e noite, junto com o sol.',
      note: 'Alguns relógios têm menos configurações. As imagens, por exemplo, precisam de um relógio com mais memória.'
    },
    'live-pace-speed-calculator': {
      count: 'Quantos objetivos você vê ao mesmo tempo. Com menos, os números ficam maiores. Vem com 3 ou 5, dependendo do botão que você usou na loja.',
      goal: 'Um objetivo é uma distância, em metros, e o tempo em que você quer completá-la.',
      rotate: 'Útil quando você tem mais objetivos do que cabem na tela. Quando você conclui todos os que estão à vista, o primeiro dá lugar ao próximo da lista.',
      window: 'O ritmo atual é a média dos últimos segundos, e aqui você escolhe quantos. É ele que deixa um objetivo branco ou vermelho. Com mais segundos, ele fica mais estável; com menos, reage mais rápido.',
      swap: 'Quantos segundos cada um fica quando dois se alternam: o ritmo médio e o atual, ou a distância e o tempo de um objetivo.'
    }
  }
};
