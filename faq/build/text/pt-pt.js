/* The words of /faq/pt-pt/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Perguntas frequentes',
    description: 'Como utilizar as aplicações Garmin de M. Mendelson, passo a passo e com imagens.'
  },
  top: { pick: 'Escolha uma pergunta e a resposta abre-se logo abaixo.' },
  controls: { play: 'Reproduzir', pause: 'Colocar em pausa', again: 'Recomeçar', distance: 'Distância percorrida' },
  groups: { apps: 'Todas as aplicações', 'watch-faces': 'Mostradores', 'data-fields': 'Campos de dados' },
  general: {
    'not-showing': {
      title: 'Instalei uma aplicação, mas não aparece no relógio. O que faço?',
      has: 'Mostradores, campos de dados e o “IQ!” no ecrã',
      intro: 'Instalar a aplicação não basta para a ver no ecrã. Primeiro, tem de chegar ao relógio; depois, pode escolher onde a quer usar.',
      cards: {
        sync: {
          title: 'Chegou ao relógio?',
          text: 'Uma aplicação espera pela próxima sincronização. Abra a aplicação Connect IQ com o relógio perto do telemóvel, toque no seu dispositivo e depois nos seus mostradores ou nos seus campos de dados. A sua aplicação deve estar nessa lista.',
          note: 'Tem mais do que um relógio? Veja se é o certo que está selecionado.',
          alt: 'A aplicação é instalada no telemóvel. Depois, o relógio sincroniza e recebe-a.'
        },
        face: {
          title: 'Um mostrador: escolha-o no relógio',
          text: 'Só aparece quando o escolhe como mostrador do relógio. Com o Route Silhouette, por exemplo:',
          note: 'Alguns relógios só aceitam poucos mostradores, por isso pode ter de remover um primeiro.',
          alt: 'No relógio: mantenha MENU premido, abra Mostrador de relógio, vá até ao Route Silhouette e escolha Aplicar.'
        },
        field: {
          title: 'Um campo de dados: dê-lhe um ecrã',
          text: 'Não é uma aplicação que se abre. Fica dentro de uma atividade, num ecrã que adiciona. Com o Pacer, por exemplo:',
          note: 'A Garmin permite usar até 2 campos de dados Connect IQ ao mesmo tempo.',
          alt: 'No relógio: mantenha MENU premido, abra as definições de uma atividade, adicione um ecrã de dados com 1 campo e escolha o Pacer.'
        },
        iq: {
          title: 'Aparece “IQ!”',
          text: 'A Garmin mostra isto quando o relógio está à espera de uma atualização ou quando algo correu mal com a aplicação. Atualize o relógio. Se continuar lá, remova-a na aplicação Connect IQ, sincronize, instale-a de novo e sincronize mais uma vez.',
          note: 'Voltou a acontecer? Diga-me: na página da aplicação, na loja Connect IQ, use a opção para comunicar um problema e indique qual é o seu relógio.',
          alt: 'O relógio mostra IQ!. Depois de uma atualização, o mostrador aparece.'
        }
      },
      list: {
        empty: ['Aparece, mas sem percurso ou sem jogo', 'Ainda falta ligar o relógio ao Strava ou escolher as suas equipas. Veja [o que fazer no Route Silhouette](#route-silhouette-trouble) e [no Football Matches](#football-matches-code).'],
        asks: ['Aparece, mas pede um código do kzl.io', 'O teste grátis terminou. Veja [como resolver um problema com a compra ou o teste grátis](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Como mudo o aspeto e as opções de uma aplicação?',
      has: 'No telemóvel ou diretamente no relógio',
      intro: 'No telemóvel dá sempre. Na maioria dos relógios, os mostradores também se podem mudar diretamente no relógio.',
      start: 'START',
      customize: 'Personalizar',
      cards: {
        phone: {
          title: 'No telemóvel',
          text: 'Na aplicação Connect IQ, toque no seu dispositivo e depois nos seus mostradores ou nos seus campos de dados. Escolha a aplicação, toque em <b>Definições</b>, mude o que quiser e guarde.',
          alt: 'No telemóvel, a cor do percurso passa de vermelho para branco. Depois, muda no relógio.'
        },
        watch: {
          title: 'Diretamente no relógio',
          text: 'Só os mostradores têm isto, na maioria dos relógios:',
          note: 'Se não aparecer Personalizar, use o telemóvel.',
          alt: 'No relógio: mantenha MENU premido, abra Mostrador de relógio, prima START, escolha Personalizar e mude a cor do percurso para branco.'
        }
      },
      list: {
        same: ['Mudei uma opção e não aconteceu nada', 'Guarde antes de sair das definições e deixe o telemóvel perto do relógio. Um campo de dados só muda da próxima vez que abrir a atividade.'],
        each: ['O que faz cada opção?', 'Está no fim da resposta sobre cada aplicação, uma a uma:']
      }
    },
    'trial-or-not': {
      title: 'Que botão da loja devo escolher, “{try}” ou “{gpay}”?',
      has: 'Com teste grátis (Kiezel Pay) ou sem teste (Garmin Pay)',
      intro: 'A aplicação é a mesma com qualquer um dos dois, e paga uma só vez, sem subscrição. O que muda é quem trata do pagamento: o Kiezel Pay ou a Garmin.',
      list: {
        trial: ['Teste grátis', '{h} horas. Depois, a decisão é sua.', 'Não há. Paga, e a aplicação é sua.'],
        where: ['Onde paga', 'Em [kzl.io/code](https://kzl.io/code), no telemóvel ou no computador. O código que tem de escrever lá aparece no relógio.', 'Na própria loja Connect IQ, com a sua conta Garmin.'],
        ways: ['Formas de pagamento', 'Cartões e PayPal, além de outras opções que dependem do seu país. É aqui que há mais escolha.', 'Visa, Mastercard, American Express e Discover, nos países onde a Garmin vende aplicações.'],
        memory: ['Relógios com pouca memória', 'A aplicação inclui também a parte que trata da licença, e isso ocupa memória. Por isso, nestes relógios pode ser um pouco mais simples ou não estar disponível desta forma.', 'Quem trata da licença é a loja, e a aplicação fica com toda a memória para si. É por isso que está disponível em mais alguns relógios.'],
        again: ['Instalar de novo', 'Não paga duas vezes. Desbloqueie em [kzl.io/unlock](https://kzl.io/unlock), com o e-mail que usou para pagar.', 'Não paga duas vezes. Funciona em qualquer relógio compatível da sua conta Garmin.'],
        back: ['Reembolso', 'No prazo de 30 dias, através do [apoio do Kiezel Pay](https://kiezelpay.com/contact).', 'No prazo de 48 horas, na aplicação Connect IQ.']
      },
      notes: [
        'Garmin Pay é também o nome da carteira que serve para pagar nas lojas por aproximação. Não precisa dela no relógio para comprar uma aplicação.',
        'Ainda tem dúvidas? Escolha o que lhe der mais jeito: a aplicação é a mesma. Se o seu relógio não estiver numa das páginas, experimente a outra. E, se já comprou, veja [como resolver um problema com a compra ou o teste grátis](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Como resolvo um problema com a compra ou o teste grátis?',
      has: 'Códigos, pagamentos, recibos e reembolsos',
      intro: 'Procure o que lhe está a acontecer. Algumas respostas dependem do botão que usou na loja: “{try}” é com o Kiezel Pay e “{gpay}” é com a Garmin.',
      list: {
        over: ['O relógio mostra um código do kzl.io', 'As suas {h} horas grátis terminaram. Para ficar com a aplicação, abra [kzl.io/code](https://kzl.io/code), escreva o código que está no relógio e pague aí. Mantenha o relógio ligado ao telemóvel, e a aplicação desbloqueia-se sozinha em 5 minutos, no máximo. Não a quer? Basta removê-la. Nunca lhe é cobrado nada automaticamente.'],
        expired: ['O código não funciona', 'Cada código dura uma hora. Reinicie o relógio para receber um novo e confirme que escreveu o que está agora no ecrã.'],
        other: ['Prefiro pagar da outra forma', 'Instale de novo a aplicação com o outro botão da loja e remova a primeira. Veja aqui [a comparação entre os dois](#trial-or-not).'],
        paid: ['Já paguei, mas o relógio continua a pedir um código', 'Abra [kzl.io/unlock](https://kzl.io/unlock) e escreva o código que está no relógio e o e-mail que usou para pagar. Tem de ser o mesmo e-mail. Foi um pacote de aplicações (bundle)? Veja [como desbloquear as aplicações do pacote](#bundle).'],
        none: ['Paguei na loja e não recebi nenhum código', 'Não precisa de código. Com “{gpay}”, a aplicação já vem desbloqueada. Se for o Route Silhouette ou o Football Matches a mostrar um código, não tem que ver com o pagamento: serve para [ligar o Strava](#route-silhouette-strava) ou para [escolher as suas equipas](#football-matches-teams).'],
        receipt: ['Quero ver uma compra antiga ou o recibo', 'Com o Kiezel Pay, está em [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Com a Garmin, abra a aplicação Connect IQ, toque na sua fotografia de perfil e abra o histórico de compras.'],
        back: ['Quero o meu dinheiro de volta', 'Com o Kiezel Pay, escreva para [o apoio deles](https://kiezelpay.com/contact) no prazo de 30 dias. Com a Garmin, tem 48 horas: no histórico de compras da aplicação Connect IQ, escolha a aplicação, comunique um problema e peça o reembolso.'],
        free: ['Que aplicações são grátis?', '{free}. Não têm nada para desbloquear.']
      }
    },
    bundle: {
      title: 'Comprei um pacote de aplicações (bundle), mas o relógio continua a pedir-me que compre. O que faço?',
      has: 'Como desbloquear cada aplicação com a sua compra no Kiezel Pay',
      intro: 'Não tem de pagar mais nada. Cada aplicação do pacote traz o seu próprio teste grátis de {h} horas e, quando este termina, o relógio mostra um código. É nessa altura que desbloqueia a aplicação, uma única vez, com a compra que já fez.',
      cards: {
        code: {
          title: 'Abra o endereço que está no relógio',
          text: 'É [kzl.io/code](https://kzl.io/code). Abra-o no telemóvel ou no computador.',
          alt: 'O teste grátis de uma aplicação termina, e o relógio mostra o endereço kzl.io/code e um código.'
        },
        choose: {
          title: 'Escolha “Already Purchased”',
          text: 'Não escreva o código nesta primeira página, porque ela leva a uma nova compra. Toque em <b>Already Purchased</b> (já comprei).',
          alt: 'No telemóvel, a página pede um código, e um dedo toca em Already Purchased.'
        },
        unlock: {
          title: 'Escreva o seu e-mail e o código',
          text: 'Use o e-mail com que comprou o pacote e o código que está agora no relógio. Depois, toque em <b>Unlock</b> (desbloquear).',
          alt: 'No telemóvel, o e-mail e o código estão preenchidos, e um dedo toca em Unlock.'
        },
        open: {
          title: 'Espere que a aplicação desbloqueie',
          text: 'Demora, no máximo, 5 minutos. Mantenha o relógio ligado ao telemóvel e o telemóvel ligado à Internet.',
          note: 'O código ainda lá está? Se for um campo de dados, saia da atividade e volte a abri-la.',
          alt: 'O código sai do ecrã do relógio, e a aplicação volta.'
        }
      },
      list: {
        each: ['Tenho de fazer isto com todas as aplicações?', 'Sim, uma vez com cada uma, quando ela pedir. O e-mail é sempre o mesmo, e o código é o que essa aplicação mostra. Se o seu pacote inclui as aplicações que eu vier a lançar, com elas é igual.'],
        none: ['Uma das aplicações não mostra nenhum código', 'Então não há nada a fazer. Ou ainda está no teste grátis, ou já está desbloqueada.'],
        expired: ['A página não aceita o código', 'Cada código dura uma hora. Reinicie o relógio para receber um novo.'],
        email: ['A página diz que não comprei', 'Confirme que o e-mail é o que recebeu o recibo do pacote e que esta aplicação faz parte dele. Se estiver tudo certo, escreva para [o apoio do Kiezel Pay](https://kiezelpay.com/contact).'],
        store: ['A loja pede-me que pague antes de instalar', 'Essa é a versão “{gpay}”, que é paga à Garmin. O seu pacote é do Kiezel Pay: instale a aplicação com o botão “{try}”.']
      }
    },
    internet: {
      title: 'Porque é que uma aplicação pede autorização para usar a Internet?',
      has: 'Para que serve e quais não precisam dela',
      intro: 'Porque precisa de algo que não está no relógio. A ligação passa pelo telemóvel, e só há três motivos.',
      list: {
        license: ['Para tratar da sua licença', 'Todas as aplicações instaladas com “{try}” precisam dela, para contar o tempo do teste grátis e para se desbloquearem quando paga.'],
        data: ['Para ir buscar algo à Internet', 'O seu percurso do Strava, o resultado de um jogo ou a próxima maré alta ou baixa num mostrador. O Tracker usa a Internet para mostrar a sua atividade a quem a acompanha.'],
        usage: ['Para enviar um pequeno registo de utilização', 'Coisas como o modelo de relógio em que a aplicação está. Veja [o que é recolhido](#usage-data).'],
        offline: ['Algumas nem sequer a pedem', 'Com “{gpay}”, são estas: {offline}.']
      }
    },
    'usage-data': {
      title: 'As aplicações recolhem dados sobre a forma como as uso?',
      has: 'O que é recolhido e o que nunca é',
      intro: 'Sim, alguns: por exemplo, o modelo do relógio, o idioma e o ano de nascimento e o género que estão no seu perfil Garmin. Nunca o seu nome, o seu e-mail nem a sua conta Garmin. Nunca são vendidos nem usados para publicidade. A política de privacidade explica tudo, incluindo como pedir que sejam apagados.',
      read: 'Ler a política de privacidade'
    }
  },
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
        text: 'Os dois botões abrem a loja Connect IQ e dão-lhe o mesmo Pacer. A versão de teste gratuita está disponível para menos relógios; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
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
      own: ['O seu ritmo', 'Alterna entre o seu ritmo médio ({avg}) e o atual ({now}).'],
      left: ['O que falta', 'A distância que resta e o seu tempo final, se mantiver o ritmo médio.'],
      need: ['O ritmo necessário', 'Daqui até ao fim. É este que deve seguir.'],
      gap: ['À frente ou atrás', 'Quanto tempo antes ou depois do objetivo deverá terminar. Verde com − quer dizer à frente; vermelho com +, atrás.'],
      time: ['Tempo', 'O seu tempo até agora.'],
      hr: ['O arco colorido', 'A sua frequência cardíaca e a zona em que está, na maioria dos relógios redondos com ecrã a cores. Pode desligá-lo nas definições.']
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
  },
  'live-time-predictor': {
    title: 'Como utilizar o Live Time Predictor?',
    intro: 'Mostra o seu tempo final em até 5 distâncias ao mesmo tempo, enquanto ainda vai a caminho. Será hoje o dia de um recorde? Vai vê-lo chegar.',
    sports: 'Não serve só para correr. O Live Time Predictor funciona em qualquer atividade que meça a distância, como andar de bicicleta, caminhar ou fazer trilhos.',
    race: {
      label: 'Exemplo: corrida de 10 km, com um recorde pessoal de 52:00',
      alt: 'Um relógio com o Live Time Predictor aos 6 km, em 31:30. Os 5 km estão a verde, feitos em 26:30. Prevê 52:30 para 10 km, 1:18:45 para 15 km, 1:50:45 para 21,1 km e 3:41:31 para 42,2 km.',
      says: [
        'Começa com calma. Se continuar assim, faz 10 km em cerca de 55 minutos.',
        'Acelera para 5:00 por km, e todas as previsões começam a descer.',
        '5 km em 26:30. Fica verde, e o seu tempo mantém-se ali.',
        'A previsão para 10 km continua a descer. Já está abaixo dos 53 minutos.',
        '10 km em 52:00: igual ao seu recorde.',
        'Continue assim, e é um novo recorde.',
        '10 km em 51:30, o seu melhor tempo de sempre. As distâncias maiores mostram o que este ritmo lhe daria.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'O botão abre a loja Connect IQ. O Live Time Predictor é grátis. Depois, deixe o relógio sincronizar.',
        alt: 'A aplicação passa do telemóvel para o relógio.'
      },
      distances: {
        title: 'Escolha as distâncias',
        text: 'De origem, vem com 5, 10, 15, 21,1 e 42,2 km. Se é isso que quer, salte este passo. Para as mudar, abra o Live Time Predictor na aplicação Connect IQ, no telemóvel, e toque em <b>Definições</b>. Escolha quantas quer no ecrã, até 5, e escreva cada uma em metros.',
        note: 'Também pode criar até 3 alertas: de tantos em tantos minutos ou metros, o relógio vibra e mostra a mensagem que escreveu, por exemplo, um lembrete para beber água.',
        alt: 'As definições no telemóvel: 5 distâncias no ecrã, de 5000, 10000, 15000, 21097 e 42195 metros.'
      },
      add: {
        title: 'Dê-lhe um ecrã próprio',
        text: 'No relógio, escolha a atividade que quiser, por exemplo Corrida, e crie um ecrã de dados só para o Live Time Predictor, com um único campo:',
        note: 'Repita em cada atividade em que o quiser usar. Os nomes mudam um pouco de relógio para relógio. No Instinct 2, escolha a disposição com dois campos.',
        alt: 'Os menus do relógio, um a seguir ao outro, até ao Live Time Predictor.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade e percorra os ecrãs até ao do Live Time Predictor. As previsões vão consigo até ao fim.',
        alt: 'O relógio passa de outro ecrã de dados para o do Live Time Predictor.'
      }
    },
    parts: {
      title: 'O que mostra cada número',
      alt: 'O ecrã do Live Time Predictor aos 6 km do exemplo.',
      dist: ['Distância', 'O que já percorreu.'],
      own: ['O seu ritmo médio', 'Verde quando, neste momento, vai mais depressa do que a sua média; vermelho quando vai mais devagar.'],
      reached: ['Uma distância já alcançada', 'Fica verde, e o seu tempo nesse ponto mantém-se no ecrã.'],
      next: ['As próximas distâncias', 'O seu tempo em cada uma, se mantiver o ritmo médio.'],
      time: ['Tempo', 'O seu tempo até agora.']
    }
  },
  tracker: {
    title: 'Como utilizar o Tracker Data Field?',
    intro: 'A família e os amigos acompanham a sua atividade a partir de qualquer lugar, em qualquer telemóvel ou computador. Não precisam de aplicação nem de conta, só de uma página e do seu Track ID.',
    sports: 'Não serve só para correr. O Tracker funciona em qualquer atividade que meça a distância, como andar de bicicleta, caminhar ou fazer trilhos.',
    race: {
      label: 'Exemplo: o que a família e os amigos veem enquanto corre 10 km',
      alt: 'Um telemóvel com a página que a família e os amigos abrem, aos 4,81 km do exemplo: 25:00, ritmo médio de 5:11 por km, estado “A gravar” e a próxima atualização dentro de 5:00.',
      says: [
        'Começa. A cada 5 minutos, o relógio envia os seus números.',
        'A primeira atualização: 0,95 km em 5:00.',
        'Continua, e a página faz a contagem decrescente até à próxima.',
        'Aos 25 minutos, a família e os amigos veem 4,81 km a 5:11 por km.',
        'Não têm de fazer nada. Os números mudam sozinhos.',
        'Feito: 10 km em 50:30. A família e os amigos também já sabem.'
      ]
    },
    steps: {
      title: 'Configure em 5 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e dão-lhe o mesmo Tracker. Alguns relógios só estão num dos dois; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        alt: 'A aplicação passa do telemóvel para o relógio.'
      },
      add: {
        title: 'Dê-lhe um ecrã próprio',
        text: 'No relógio, escolha a atividade que quiser, por exemplo Corrida, e crie um ecrã de dados só para o Tracker, com um único campo:',
        note: 'Repita em cada atividade em que o quiser usar. Os nomes mudam um pouco de relógio para relógio. No Instinct 2, escolha a disposição com dois campos.',
        alt: 'Os menus do relógio, um a seguir ao outro, até ao Tracker Data Field.'
      },
      share: {
        title: 'Partilhe o seu Track ID',
        text: 'Abra a atividade e percorra os ecrãs até ao do Tracker. O código que lá está é o seu Track ID. Envie-o a quem quiser, com o endereço <b>apps.mmendelson.com/tracker</b>. É sempre o mesmo em todas as atividades, por isso só faz isto uma vez.',
        note: 'Quer um novo? No telemóvel, abra o Tracker na aplicação Connect IQ, toque em Definições e ligue a opção para gerar um novo Track ID. A sua próxima atividade recebe-o, e a opção desliga-se sozinha, para que o novo se mantenha.',
        alt: 'O relógio mostra Track Id: 7K2QX. O código segue para um amigo numa mensagem, com o endereço da página.'
      },
      follow: {
        title: 'A família e os amigos escrevem-no na página',
        text: 'Abrem a página, escrevem o seu Track ID e tocam em <b>{track}</b>. É só isso. A partir daí, a página atualiza-se sozinha a cada 5 minutos.',
        note: 'Quando inicia uma atividade, os primeiros números podem demorar até 10 minutos a aparecer.',
        alt: 'Na página, um amigo escreve 7K2QX e toca em “Acompanhar”. Os números da atividade chegam e mudam a cada 5 minutos.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade e leve o telemóvel consigo, ligado ao relógio e à Internet. É o telemóvel que envia os seus números.',
        note: 'No fim, espere cerca de 5 minutos entre parar e guardar, para a família e os amigos receberem os números finais. Podem vê-los durante 24 horas, no máximo.',
        alt: 'O relógio passa de outro ecrã de dados para o que tem o Track ID.'
      }
    },
    parts: {
      title: 'O que a família e os amigos veem',
      alt: 'Os números da página aos 4,81 km do exemplo.',
      next: ['Próxima atualização', 'Quanto falta para a página trazer sozinha novos números.'],
      clock: ['Hora no relógio', 'Quando o relógio enviou estes números. Se estiver noutro fuso horário, é a sua hora, não a deles.'],
      elapsed: ['Tempo decorrido', 'Há quanto tempo está em atividade, sem contar as pausas.'],
      pace: ['Ritmo e velocidade', 'A sua média desde o início.'],
      dist: ['Distância', 'O que já percorreu.'],
      heart: ['Frequência cardíaca', 'A sua média desde o início.'],
      laps: ['Voltas', 'A volta em que vai. Se o relógio marcar uma a cada km, é também o km em que vai.'],
      status: ['Estado', 'Se a atividade está a decorrer, em pausa ou terminada.'],
      note: 'Mais abaixo, a página diz também que relógio tem e que desporto está a fazer.'
    }
  },
  'live-predictor-premium': {
    title: 'Como utilizar o Live Predictor Premium?',
    intro: 'Escolha até 5 objetivos. Cada um pode ser uma distância ou um tempo. O ecrã mostra o seu tempo em cada distância e até onde chega em cada tempo, com base no que fez até agora.',
    sports: 'Não serve só para correr. O Live Predictor Premium funciona em qualquer atividade que meça a distância, como andar de bicicleta, caminhar ou fazer trilhos, e mostra o ritmo ou a velocidade no ecrã.',
    race: {
      label: 'Exemplo: 5 km, 30 minutos e 10 km na mesma corrida',
      alt: 'Um relógio com o Live Predictor Premium aos 5,4 km, em 28:06. Os 5 km estão a verde, feitos em 26:10. Prevê 5,77 km em 30 minutos e 52:02 para 10 km.',
      says: [
        'Começa com calma. Se continuar assim, faz 10 km em cerca de 53 minutos.',
        'Acelera para 4:50 por km, e os três melhoram.',
        'O seu primeiro objetivo: 5 km em 26:10. Fica verde e mantém-se ali.',
        'O próximo é um tempo. Até onde chega em 30 minutos?',
        '5,79 km. Esse também está feito.',
        'Só faltam os 10 km, e o tempo continua a descer.',
        '10 km em 50:20. Os três resultados mantêm-se no ecrã.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e dão-lhe o mesmo Live Predictor Premium. Alguns relógios só estão num dos dois; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        alt: 'A aplicação passa do telemóvel para o relógio.'
      },
      targets: {
        title: 'Escolha os seus objetivos',
        text: 'No telemóvel, abra o Live Predictor Premium na aplicação Connect IQ e toque em <b>Definições</b>. Escolha quantos objetivos quer e escreva cada distância em metros. Prefere um tempo? Ligue a opção que está por cima dessa distância e indique as horas, os minutos e os segundos.',
        note: 'Alguns relógios só aceitam até 3 objetivos. A maioria tem também até 3 alertas: de tantos em tantos minutos ou metros, o relógio vibra e mostra a mensagem que escreveu, por exemplo, um lembrete para beber água. Aí também pode trocar o ritmo pela velocidade.',
        alt: 'As definições no telemóvel: 3 objetivos, que são 5000 metros, 30 minutos e 10000 metros.'
      },
      add: {
        title: 'Dê-lhe um ecrã próprio',
        text: 'No relógio, escolha a atividade que quiser, por exemplo Corrida, e crie um ecrã de dados só para o Live Predictor Premium, com um único campo:',
        note: 'Repita em cada atividade em que o quiser usar. Os nomes mudam um pouco de relógio para relógio. No Instinct 2, escolha a disposição com dois campos.',
        alt: 'Os menus do relógio, um a seguir ao outro, até ao Live Predictor Premium.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade e percorra os ecrãs até ao do Live Predictor Premium. As previsões vão consigo até ao fim.',
        alt: 'O relógio passa de outro ecrã de dados para o do Live Predictor Premium.'
      }
    },
    parts: {
      title: 'O que mostra cada número',
      alt: 'O ecrã do Live Predictor Premium aos 5,4 km do exemplo.',
      dist: ['Distância', 'O que já percorreu.'],
      own: ['O seu ritmo', 'A sua média ({avg}). Verde quando, neste momento, vai mais depressa do que ela; vermelho quando vai mais devagar. Nas definições, pode pôr aqui o ritmo atual ({now}) ou os dois à vez.'],
      reached: ['Um objetivo já alcançado', 'Fica verde, e o seu resultado mantém-se no ecrã.'],
      byTime: ['Um tempo por alcançar', 'Até onde chega nesse tempo, se mantiver o ritmo médio.'],
      byDistance: ['Uma distância por alcançar', 'O seu tempo nessa distância, se mantiver o ritmo médio.'],
      time: ['Tempo', 'O seu tempo até agora.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Como utilizar o Live Pace Speed Calculator?',
    intro: 'Defina até 5 objetivos, cada um com uma distância e um tempo. O ecrã mostra o ritmo que cada um exige a partir daqui, e a cor diz-lhe se vai suficientemente depressa.',
    sports: 'Não serve só para correr. O Live Pace Speed Calculator funciona em qualquer atividade que meça a distância, como andar de bicicleta, caminhar ou fazer trilhos, e mostra o ritmo ou a velocidade no ecrã.',
    race: {
      label: 'Exemplo: 5 km em 26:00, e 10 km em 52:00 ou até em 50:00',
      alt: 'Um relógio com o Live Pace Speed Calculator aos 7 km, em 35:52. Os 5 km estão a verde, feitos em 25:40. Para 10 km em 52:00, pede 5:22 por km, a branco. Para 10 km em 50:00, pede 4:42 por km, a vermelho.',
      says: [
        'Começa a 5:20 por km. Os três objetivos exigem mais, por isso estão a vermelho.',
        'Acelera para 4:50. Agora chega para todos, e ficam brancos.',
        '5 km em 25:40. O primeiro objetivo fica verde, com o seu tempo.',
        'A 5:06 por km, consegue os 52:00. Para os 50:00, não chega.',
        'Os 50 minutos esgotam-se aos 9,77 km. Esse objetivo continua a vermelho.',
        'O outro continua ao seu alcance.',
        '10 km em 51:10. Dois objetivos em três.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e dão-lhe o mesmo Live Pace Speed Calculator. Alguns relógios só estão num dos dois; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        alt: 'A aplicação passa do telemóvel para o relógio.'
      },
      goals: {
        title: 'Defina os seus objetivos',
        text: 'No telemóvel, abra o Live Pace Speed Calculator na aplicação Connect IQ e toque em <b>Definições</b>. Escolha quantos objetivos quer, até 5, e dê a cada um uma distância, em metros, e um tempo, em horas, minutos e segundos.',
        note: 'Dois objetivos podem ter a mesma distância: um tempo que sabe que faz e outro de sonho. Aí também pode trocar o ritmo pela velocidade.',
        alt: 'As definições no telemóvel: 3 objetivos, que são 5000 metros em 26 minutos, 10000 metros em 52 minutos e 10000 metros em 50 minutos.'
      },
      add: {
        title: 'Dê-lhe um ecrã próprio',
        text: 'No relógio, escolha a atividade que quiser, por exemplo Corrida, e crie um ecrã de dados só para o Live Pace Speed Calculator, com um único campo:',
        note: 'Repita em cada atividade em que o quiser usar. Os nomes mudam um pouco de relógio para relógio. No Instinct 2, escolha a disposição com dois campos.',
        alt: 'Os menus do relógio, um a seguir ao outro, até ao Live Pace Speed Calculator.'
      },
      go: {
        title: 'Comece',
        text: 'Inicie a atividade, percorra os ecrãs até ao do Live Pace Speed Calculator e siga o ritmo do objetivo que quer cumprir.',
        alt: 'O relógio passa de outro ecrã de dados para o do Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'O que mostra cada número',
      alt: 'O ecrã do Live Pace Speed Calculator aos 7 km do exemplo.',
      dist: ['Distância', 'O que já percorreu.'],
      own: ['O seu ritmo', 'Alterna entre a sua média ({avg}) e o ritmo atual ({now}). Vermelho quando vai mais devagar do que a sua média.'],
      reached: ['Um objetivo já alcançado', 'Fica verde e mostra o seu tempo.'],
      enough: ['Um objetivo a branco', 'O ritmo que exige daqui para a frente. Branco quer dizer que, neste momento, vai suficientemente depressa. A linha de cima alterna entre a distância e o tempo do objetivo.'],
      faster: ['Um objetivo a vermelho', 'Precisa de ir mais depressa do que vai agora. Se o tempo se esgotar antes de lá chegar, fica vermelho e mostra até onde chegou.'],
      time: ['Tempo', 'O seu tempo até agora.']
    }
  },
  'football-matches': {
    title: 'Como utilizar o mostrador Football Matches?',
    intro: 'Escolha as suas equipas uma só vez, e o relógio mostra o próximo jogo delas, o resultado em direto e quem marcou.',
    also: 'Acompanhe clubes e seleções, até 200 no total.',
    race: {
      label: 'Exemplo: o dia de um jogo',
      alt: 'Um relógio com o mostrador Football Matches às 17:40: Harbor 2–1 Oakvale, em direto, minuto 86, último golo de Costa.',
      slider: 'Tempo',
      says: [
        'Antes do jogo, vê quem joga e quando.',
        'Meia hora antes, começa a contagem decrescente.',
        'Pontapé de saída. Vê o minuto, o resultado e quem marcou.',
        'Intervalo.',
        'Segunda parte. O resultado atualiza-se mais ou menos a cada 5 minutos.',
        'Terminou, e o resultado final fica cerca de meia hora.',
        'Depois vem o seu próximo jogo, com o último resultado por cima.'
      ]
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'Os dois botões abrem a loja Connect IQ e dão-lhe o mesmo mostrador. O teste grátis está disponível para menos relógios; se o seu não aparecer, use o outro botão. Depois, deixe o relógio sincronizar.',
        then: 'Se ainda não estiver no ecrã do relógio, escolha-o aí:',
        alt: 'No telemóvel, o mostrador é instalado. Depois, o relógio sincroniza e recebe-o.'
      },
      code: {
        title: 'Obtenha o seu código',
        text: 'Da primeira vez, o relógio mostra um código com 5 caracteres. Mantenha o telemóvel por perto, ligado ao relógio e à Internet. Pode demorar alguns minutos.',
        alt: 'O relógio espera pelo código e depois mostra-o: ZA8MG.'
      },
      teams: {
        title: 'Escolha as suas equipas',
        text: 'No telemóvel ou no computador, abra {page}, escreva o código e marque as equipas que acompanha. Se duas delas jogarem à mesma hora, o relógio mostra a que está mais acima na sua lista, por isso ordene-as como preferir.',
        note: 'Quer mudar de equipas mais tarde? Abra a mesma página e escreva o mesmo código. Se já não o tiver, está nas definições da aplicação.',
        alt: 'Na página, escreve-se o código, marcam-se duas equipas, ordenam-se, e está feito.'
      },
      go: {
        title: 'Está pronto',
        text: 'Em poucos minutos, o relógio mostra o próximo jogo. Nos dias de jogo, muda sozinho: não há nada para abrir nem para iniciar.',
        note: 'As novidades chegam pelo telemóvel, por isso mantenha-o por perto e com Internet.',
        alt: 'O código no relógio dá lugar ao próximo jogo: Harbor contra Oakvale, hoje às 16:00.'
      }
    },
    parts: {
      title: 'O que está no ecrã',
      alt: 'Um relógio com o mostrador Football Matches durante um jogo, com tudo o que ele mostra.',
      date: ['A data e a hora', 'Pode juntar os segundos nas definições.'],
      data: ['Dois números seus', 'Frequência cardíaca e bateria, até escolher outros nas definições.'],
      tag: ['O que está a acontecer', '{live} enquanto se joga. Na meia hora anterior, aparece {soon}.'],
      minute: ['O minuto', 'Há quanto tempo dura o jogo ou quanto falta para o pontapé de saída. Fica vazio quando não há minuto oficial, como no intervalo.'],
      state: ['A competição', 'E a fase do jogo. Antes, aparece a hora do pontapé de saída; depois, {end}.'],
      score: ['O resultado', 'A equipa da casa fica à esquerda.'],
      goal: ['O último golo', 'Quem marcou e quando, se essa informação chegar.']
    }
  },
  'route-silhouette': {
    title: 'Como utilizar o Route Silhouette?',
    intro: 'Vá correr, andar de bicicleta ou caminhar, e o desenho do seu percurso aparece no mostrador, com a distância, o ritmo e o tempo. Vem do Strava, sozinho.',
    also: 'Há duas versões, uma grátis e a Premium. Configuram-se da mesma maneira, por isso esta resposta serve para as duas.',
    race: {
      label: 'Exemplo: da sua atividade para o seu mostrador',
      alt: 'Um relógio com o Route Silhouette: o desenho de um percurso a vermelho, 8.20 km, ritmo 5:30 e tempo 45.06.',
      slider: 'Exemplo',
      says: [
        'Saia como de costume e grave a sua atividade.',
        'Guarde-a, e ela segue para o Strava.',
        'O relógio procura-a sozinho. Costuma demorar alguns minutos e, no máximo, uma hora.',
        'Aí está: o seu percurso, com a distância, o ritmo e o tempo.'
      ]
    },
    versions: {
      title: 'Grátis ou Premium?',
      free: ['A versão grátis', [
        'O seu percurso, com a distância, o ritmo ou a velocidade, e o tempo.',
        'Uma disposição, e as cores são à sua escolha.'
      ]],
      premium: ['Premium', [
        'Três disposições, com ou sem imagem de fundo.',
        'Mais para mostrar: frequência cardíaca, bateria, passos, a próxima maré alta ou baixa e outros números do seu dia.',
        'Escolhe que atividade fica no ecrã e o que quer ver dela.'
      ]],
      note: 'São duas aplicações separadas. Se passar de uma para a outra, obtenha um código e volte a ligar o Strava na nova.'
    },
    steps: {
      title: 'Configure em 4 passos',
      install: {
        title: 'Instale',
        text: 'O primeiro botão é a versão grátis. Os outros dois dão-lhe a mesma Premium. Se o seu relógio não estiver no do teste grátis, use o último. Depois, deixe o relógio sincronizar.',
        then: 'Se ainda não estiver no ecrã do relógio, escolha-o aí:',
        free: 'A versão grátis.',
        trial: 'Premium. {h} horas grátis. Depois, a decisão é sua.',
        buy: 'Premium. Com o pagamento oficial da Garmin.',
        alt: 'No telemóvel, o mostrador é instalado. Depois, o relógio sincroniza e recebe-o.'
      },
      code: {
        title: 'Obtenha o seu código',
        text: 'Da primeira vez, o relógio pede um código e mostra-o em 5 minutos, no máximo. Tem 4 caracteres. Mantenha o telemóvel por perto e com Internet.',
        note: 'Um código dura uma hora. Depois, o relógio mostra um novo, por isso use sempre o que está no ecrã.',
        alt: 'O relógio espera pelo código e depois mostra-o: K7P2.'
      },
      strava: {
        title: 'Ligue o Strava',
        text: 'No telemóvel ou no computador, abra {page}, escreva o código e toque em <b>Next</b>. Inicie sessão no Strava, deixe as caixas marcadas e autorize. Está feito quando aparecer <b>Paired Successfully</b>.',
        note: 'As suas atividades têm de chegar ao Strava sozinhas. Se ainda não chegam, ligue primeiro o Strava na aplicação Garmin Connect.',
        alt: 'Na página, escreve-se o código. Depois, o Strava pede autorização, e o relógio fica ligado.'
      },
      go: {
        title: 'Espere pelo percurso',
        text: 'A sua última atividade com GPS aparece em cerca de 10 minutos. A partir daí, cada nova atividade chega sozinha, normalmente em poucos minutos e sempre em cerca de uma hora, no máximo.',
        alt: 'O mostrador ainda sem dados e, depois, com o percurso, 8.20 km, ritmo 5:30 e tempo 45.06.'
      }
    },
    parts: {
      title: 'O que está no ecrã',
      alt: 'Um relógio com a versão grátis do Route Silhouette, com tudo o que ela mostra.',
      route: ['O seu percurso', 'O desenho da sua última atividade com mapa.'],
      dist: ['Distância', 'Em quilómetros ou milhas.'],
      pace: ['Ritmo', 'A sua média. Pode mostrar a velocidade em vez do ritmo.'],
      time: ['Tempo', 'Quanto tempo esteve em movimento, em minutos e segundos. Com horas, aparece assim: 1:00.40.'],
      clock: ['A hora e a data', 'Os segundos aparecem quando levanta o pulso.'],
      note: 'Esta é a versão grátis. A Premium mostra o mesmo e mais, na disposição que escolher.'
    },
    trouble: {
      title: 'Se o percurso não aparecer ou demorar demasiado',
      intro: 'Veja um ponto de cada vez, a começar pelo mais simples.',
      list: {
        map: ['A atividade está no Strava, com mapa?', 'É de lá que o relógio a vai buscar. Uma atividade sem mapa, como na passadeira, não tem percurso, por isso o relógio mantém a última que tinha.'],
        phone: ['O telemóvel está por perto?', 'O relógio procura o percurso através do telemóvel, e só enquanto o Route Silhouette for o mostrador em uso. Confirme que o relógio está ligado e que o telemóvel tem Internet.'],
        hour: ['Já passou uma hora?', 'Costumam ser poucos minutos, mas pode demorar esse tempo.'],
        activity: ['No Premium, está definido para seguir as suas atividades?', 'Nas definições, <b>{activity}</b> tem de estar em <b>{latest}</b>. Se não estiver, fica na que escolheu.'],
        code: ['Há um código com 4 caracteres no relógio?', 'Então, o Strava não está ligado. Abra {page}, escreva o código que está agora no ecrã e deixe as caixas marcadas no Strava.'],
        stopped: ['Funcionava e deixou de funcionar?', 'Abra {page} e toque em <b>Reconnect with Strava</b>. Para isso, não precisa de código. Se o relógio mostrar um novo, escreva-o aí.'],
        kzl: ['Pede um código do kzl.io?', 'Esse é outro código: o seu teste grátis do Premium terminou. Veja [como resolver um problema com a compra ou o teste grátis](#purchase-and-trial).'],
        help: ['Ainda nada?', 'Escreva-me. Na página da aplicação, na loja Connect IQ, use a opção para comunicar um problema e indique qual é o seu relógio.']
      }
    }
  },
  'which-data-field': {
    title: 'Que campo de dados devo usar?',
    has: 'Para que serve cada um, lado a lado',
    intro: 'Comece pelo que quer saber durante a atividade. Todos funcionam em tudo o que meça a distância, não só na corrida.',
    free: 'Grátis',
    when: 'Use-o quando',
    how: 'Como utilizar',
    groups: {
      finish: 'Quando vou terminar?',
      pace: 'A que ritmo tenho de ir?',
      fans: 'Os outros podem acompanhar-me?'
    },
    apps: {
      'live-time-predictor': ['O seu tempo final em até 5 distâncias ao mesmo tempo, se mantiver o ritmo médio.', 'não tem um tempo em mente e só quer ver onde chega com o ritmo de hoje.'],
      'live-predictor-premium': ['O mesmo e, além disso, até onde chega num tempo definido. Também pode mostrar a velocidade e o ritmo atual.', 'o seu objetivo é um tempo, como um teste de 12 minutos ou uma hora de bicicleta, ou quer esses extras.'],
      pacer: ['Uma distância e um tempo a cumprir. Mostra o ritmo de que precisa a partir daqui e quanto vai à frente ou atrás.', 'tem um só objetivo: terminar em determinado tempo.'],
      'split-pacer-pro': ['Um objetivo para a meta e até 4 parciais pelo caminho, cada uma com o seu tempo ou ritmo.', 'o seu ritmo muda pelo caminho, como num percurso com subidas, ou tem um plano para cada parte.'],
      'live-pace-speed-calculator': ['Até 5 objetivos lado a lado, com o ritmo que cada um exige. Vê num instante para quais vai suficientemente depressa.', 'tem mais do que um objetivo em mente, como um tempo seguro e outro de sonho.'],
      tracker: ['Uma página onde qualquer pessoa com o seu código vê a distância, o tempo e o ritmo, atualizados a cada 5 minutos.', 'a família e os amigos querem acompanhar a sua atividade à distância.']
    },
    notes: { finish: 'O Live Predictor Premium faz tudo o que o Live Time Predictor faz, por isso só precisa de um dos dois.' }
  },
  settings: {
    title: 'O que faz cada definição',
    intro: 'No telemóvel, abra o {name} na aplicação Connect IQ e toque em <b>Definições</b>. Aparecem aqui pela mesma ordem, com o valor que vem de origem. Uma alteração conta a partir da próxima vez que abrir a atividade no relógio.',
    faceIntro: 'No telemóvel, abra o {name} na aplicação Connect IQ e toque em <b>Definições</b>. Na maioria dos relógios, também as pode mudar aí: mantenha MENU premido, escolha <b>{face}</b>, prima START e depois <b>{customize}</b>. Aparecem aqui pela mesma ordem, com o valor que vem de origem.',
    on: 'Ligado',
    off: 'Desligado',
    upTo: { 3: 'O mesmo para o 2 e o 3.', 4: 'O mesmo para o 2, o 3 e o 4.', 5: 'O mesmo para o 2, o 3, o 4 e o 5.' },
    drink: 'Beber',
    same: {
      unit: 'Como o relógio mostra a que velocidade vai.',
      invert: 'Preto sobre branco, em vez de branco sobre preto.',
      heart: 'Um arco colorido à volta do ecrã, com a sua frequência cardíaca e a zona em que está. Só existe nos ecrãs redondos a cores.',
      window: 'O ritmo atual é a média dos últimos segundos, e aqui escolhe quantos. Com mais segundos, fica mais estável; com menos, reage mais depressa.',
      rotate: 'Útil quando tem mais objetivos do que os que cabem no ecrã. Depois de cumprir todos os que vê, o primeiro dá lugar ao seguinte da sua lista.',
      count: 'Quantos vê ao mesmo tempo. Com menos, os números ficam maiores.',
      alert: 'O relógio vibra e mostra uma mensagem de tempos a tempos, por exemplo, como lembrete para beber água. Pode ter até 3.',
      message: 'O que o alerta diz. Aparece ao lado da palavra {time}, por isso escreva pouco.',
      each: 'Se o número seguinte conta minutos ou metros.',
      every: 'De quanto em quanto tempo o alerta volta. Em minutos, 15 é a cada 15 minutos. Em metros, 5000 é a cada 5 km.',
      lasts: 'Quantos segundos a mensagem fica no ecrã.'
    },
    pacer: {
      distance: 'Que distância vai fazer, em metros. 10 km são 10000.',
      time: 'O tempo que quer fazer. Para 50 minutos, é 0, 50 e 0.',
      swap: 'O ritmo médio e o atual alternam no ecrã. Aqui escolhe quantos segundos fica cada um.',
      summary: 'Quando guarda a atividade, o Garmin Connect fica com o seu objetivo, o tempo final e o ritmo médio.',
      laps: 'Útil quando o relógio e as placas do percurso não coincidem. Prima o botão Lap ao passar por uma placa, e a distância sobe para a volta completa seguinte. Desligue as voltas automáticas na atividade, porque fazem o mesmo.',
      near: 'Com esta opção também ligada, o botão Lap passa para a volta completa mais próxima, para cima ou para baixo. Ajuda quando o relógio vai um pouco à frente das placas.',
      lap: 'A distância entre as placas. 1000 é uma por quilómetro.',
      countdown: 'Mostra o tempo que falta até ao seu objetivo, em vez da distância que falta.',
      note: 'Alguns relógios têm menos definições. Os mais antigos só têm a distância e o tempo.'
    },
    'split-pacer-pro': {
      distance: 'Que distância vai fazer, em metros. 10 km são 10000.',
      usePace: 'Como define o objetivo para a meta. Desligado, é o tempo que está abaixo. Ligado, é o ritmo.',
      time: 'O tempo que quer fazer, quando o objetivo é um tempo. Para 50 minutos, é 0, 50 e 0.',
      pace: 'O seu ritmo médio por quilómetro, da partida à meta, quando o objetivo é um ritmo.',
      count: 'Quantas parciais quer até à meta. Com 0, há só a meta. Em alguns relógios, o máximo é 2.',
      split: 'A que distância da partida fica a parcial, em metros. Comece pela mais próxima.',
      splitUsePace: 'Como define o objetivo desta parcial. Desligado, é um tempo. Ligado, é um ritmo.',
      splitGoal: 'Quando quer lá chegar, sempre a contar da partida: um tempo ou um ritmo médio. Só conta o que escolheu acima.'
    },
    'live-time-predictor': {
      record: 'O Garmin Connect guarda um gráfico de cada previsão, do início ao fim. Ligue esta opção para guardar só os seus tempos finais.',
      distance: 'A distância em que quer saber o seu tempo final, em metros. 10 km são 10000. Não usa as 5? Deixe as outras como estão.',
      rotate: 'Útil quando tem mais distâncias do que as que cabem no ecrã. Depois de completar todas as que vê, a primeira dá lugar à seguinte da sua lista.'
    },
    tracker: {
      id: 'O código que partilha, o mesmo que vê no relógio. Se disser <b>undefined</b>, abra uma vez uma atividade com o Tracker e volte aqui.',
      newId: 'A sua próxima atividade recebe um novo Track ID. Depois, esta opção desliga-se sozinha, para que o novo se mantenha.'
    },
    'live-predictor-premium': {
      record: 'O Garmin Connect guarda um gráfico de cada previsão, do início ao fim. Ligue esta opção para guardar só os seus resultados finais.',
      useTime: 'O que é este objetivo. Desligado, é uma distância, e vê quando lá chega. Ligado, é um tempo, e vê até onde chega.',
      distance: 'O objetivo, quando é uma distância. É em metros: 10 km são 10000.',
      time: 'O objetivo, quando é um tempo. Para meia hora, é 0, 30 e 0.',
      window: 'O ritmo atual é a média dos últimos segundos, e aqui escolhe quantos. É o que deixa o seu ritmo a verde ou a vermelho. Com mais segundos, fica mais estável; com menos, reage mais depressa.',
      after: 'Quantos segundos passam até começarem os gráficos no Garmin Connect. De origem, vem com 10 ou 60, consoante o botão que usou na loja.',
      mode: 'O que vê como o seu ritmo: a média ({avg}), o atual ({now}) ou os dois à vez.',
      swap: 'Quando os dois alternam, quantos segundos fica cada um.',
      noTotal: 'O Garmin Connect guarda também um gráfico do tempo e da distância juntos. Ligue esta opção para o deixar de fora.',
      nothing: 'Nada segue para o Garmin Connect. No relógio, tudo funciona da mesma forma.',
      note: 'Alguns relógios têm menos definições: até 3 objetivos e sem alertas.'
    },
    'football-matches': {
      code: 'O código que o relógio mostrou da primeira vez. Com ele, pode mudar as suas equipas quando quiser, em {page}. O código em si não se pode mudar.',
      competition: 'O campeonato ou a taça, tanto no próximo jogo como no que está a decorrer.',
      venue: 'O estádio do próximo jogo, quando se sabe qual é.',
      kickoff: 'Quando começa o seu próximo jogo.',
      teams: 'Os nomes completos das equipas. Desligue esta opção para ver só as três letras.',
      seconds: 'Mostra os segundos ao lado da hora, enquanto está a olhar para o relógio.',
      format: 'O formato que o relógio usa, ou sempre 24 horas, ou sempre AM e PM.',
      previous: 'O último resultado fica no ecrã, por cima do próximo jogo.',
      sides: 'Os dois números por baixo da data. Escolha passos, calorias, o tempo que faz, a próxima maré alta ou baixa e outros. A lista depende do que o seu relógio mede.',
      note: 'Os ecrãs mais pequenos têm menos espaço, por isso alguns relógios não têm os nomes completos ou o jogo anterior.'
    },
    'route-silhouette': {
      title: 'O que faz cada definição da versão grátis',
      premium: 'Aqui não há nada para definir. É o endereço da versão Premium na loja.',
      seconds: 'Mostra os segundos ao lado da hora, enquanto está a olhar para o relógio.',
      background: 'A cor que está por trás de tudo.',
      numbers: 'A cor da hora, da data e dos números.',
      route: 'A cor do desenho.',
      units: 'Se a distância, o ritmo e a velocidade aparecem em quilómetros ou em milhas.',
      show: 'Qual dos dois vê ao lado do tempo da sua atividade.'
    },
    'premium-route-silhouette': {
      title: 'O que faz cada definição do Premium',
      layout: 'Como o ecrã está organizado.',
      activity: 'Que atividade vê. Siga sempre a mais recente, fique na que está lá agora ou mostre uma que escolha com um link.',
      link: 'O endereço da atividade que escolheu, para a opção acima. Cole o link de uma das suas próprias atividades do Strava. Só se pode fazer no telemóvel.',
      fields: 'O que mostra cada número ao lado do percurso. Pode ser sobre a atividade, como a distância, o ritmo e o tempo, ou sobre o seu dia, como os passos, a frequência cardíaca e a próxima maré alta ou baixa.',
      bottom: 'Os três números em baixo, da mesma lista. Escolha <b>{none}</b> para deixar um de fora.',
      separators: 'As linhas finas entre as partes do ecrã.',
      show: 'Qual dos dois vê onde diz <b>{paceSpeed}</b>.',
      seconds: 'Mostra os segundos ao lado da hora, enquanto está a olhar para o relógio.',
      always: 'O que fica quando o ecrã escurece, nos relógios com ecrã sempre ligado. A hora está sempre lá.',
      route: 'A cor do desenho.',
      numbers: 'A cor da hora e dos números.',
      labels: 'A cor das palavras pequenas, como {body}, e das unidades.',
      accent: 'A cor dos detalhes, como a data.',
      low: 'Para relógios sem ecrã AMOLED. Quando não está a olhar, fica o mostrador inteiro ou só o percurso e a hora.',
      background: 'A imagem que está por trás de tudo. As que começam por Auto mudam entre o dia e a noite com o sol.',
      note: 'Alguns relógios têm menos definições. As imagens, por exemplo, precisam de um relógio com mais memória.'
    },
    'live-pace-speed-calculator': {
      count: 'Quantos objetivos vê ao mesmo tempo. Com menos, os números ficam maiores. De origem, vem com 3 ou 5, consoante o botão que usou na loja.',
      goal: 'Um objetivo é uma distância, em metros, e o tempo em que a quer fazer.',
      rotate: 'Útil quando tem mais objetivos do que os que cabem no ecrã. Quando todos os que vê estiverem concluídos, o primeiro dá lugar ao seguinte da sua lista.',
      window: 'O ritmo atual é a média dos últimos segundos, e aqui escolhe quantos. É o que deixa um objetivo a branco ou a vermelho. Com mais segundos, fica mais estável; com menos, reage mais depressa.',
      swap: 'Quantos segundos fica cada um quando dois alternam: o ritmo médio e o atual, ou a distância e o tempo de um objetivo.'
    }
  }
};
