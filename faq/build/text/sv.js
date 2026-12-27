/* The words of /faq/sv/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Vanliga frågor',
    description: 'Så använder du Garmin-apparna från M. Mendelson, steg för steg och med bilder.'
  },
  top: { pick: 'Välj en fråga, så öppnas svaret direkt under den.' },
  controls: { play: 'Spela upp', pause: 'Pausa', again: 'Börja om', distance: 'Tillryggalagd distans' },
  pacer: {
    title: 'Hur använder jag Pacer Data Field?',
    intro: 'Ange din distans och din måltid, så visar Pacer vilket tempo du behöver hålla för att klara det. Gick du ut för lugnt? Tempot räknas om direkt.',
    sports: 'Inte bara för löpning. Pacer fungerar i alla aktiviteter som mäter distans, till exempel cykling, promenader eller vandring, med tempo eller hastighet på skärmen.',
    race: {
      label: 'Exempel: 10 km löpning på 50:00',
      alt: 'En klocka med Pacer vid 5 km, efter 26:00. Den beräknade sluttiden är 52:00, det står +2:00 i rött och tempot som behövs är 4:48 per km.',
      says: [
        'Du börjar lugnt, i 5:12 per km.',
        'Halvvägs på 26:00. Med 4:48 per km härifrån klarar du det fortfarande.',
        'Du ökar till 4:40 och knappar in på måltiden.',
        'Nu är det grönt: du ligger rätt till igen.',
        'Fortsätt så, så går du i mål under din måltid.',
        'Klar på 49:20, 40 sekunder under måltiden. Resultatet stannar kvar på skärmen.'
      ]
    },
    steps: {
      title: 'Kom igång i 4 steg',
      install: {
        title: 'Installera',
        text: 'Båda knapparna öppnar Connect IQ-butiken och ger dig samma Pacer, så välj den du vill. Vänta sedan tills klockan har synkroniserats.',
        trial: '{h} timmar gratis. Sedan bestämmer du själv.',
        buy: 'Med Garmins officiella betallösning.',
        alt: 'Appen går från telefonen till klockan.'
      },
      goal: {
        title: 'Ställ in ditt mål',
        text: 'Öppna Pacer i Connect IQ-appen på telefonen och tryck på <b>Inställningar</b>. Distansen anges i meter, så 10 km är 10000. Tiden anges i timmar, minuter och sekunder. Där kan du också byta från tempo till hastighet.',
        alt: 'Inställningarna på telefonen: måldistans 10000, 0 timmar, 50 minuter och 0 sekunder.'
      },
      add: {
        title: 'Ge Pacer en egen sida',
        text: 'Välj den aktivitet du vill ha på klockan, till exempel Löpning, och skapa en datasida bara för Pacer, med ett enda fält:',
        path: { hold: 'Håll in MENU', run: 'Löpning', settings: 'Löpinställningar', one: '1 fält', iq: 'Connect IQ-fält' },
        note: 'Gör samma sak för varje aktivitet där du vill ha Pacer. Namnen skiljer sig lite mellan olika klockor. På en Instinct 2 väljer du layouten med två fält.',
        alt: 'Klockans menyer, en efter en, fram till Pacer Data Field.'
      },
      go: {
        title: 'Sätt igång',
        text: 'Starta aktiviteten och bläddra till sidan med Pacer. Följ sedan tempot som Pacer ber om.',
        alt: 'Klockan bläddrar från en annan datasida till den med Pacer.'
      }
    },
    parts: {
      title: 'Vad varje siffra säger',
      alt: 'Sidan med Pacer vid 5 km i exemplet.',
      dist: ['Distans', 'Så långt har du kommit.'],
      own: ['Ditt tempo', 'Växlar mellan ditt snittempo ({avg}) och ditt tempo just nu ({now}).'],
      left: ['Kvar', 'Distansen som återstår, och din sluttid om du håller snittempot.'],
      need: ['Tempot du behöver', 'Härifrån till mål. Det är det här du ska följa.'],
      gap: ['Före eller efter', 'Hur långt före eller efter din måltid du väntas gå i mål. Grönt med − betyder före, rött med + betyder efter.'],
      time: ['Tid', 'Din tid hittills.'],
      hr: ['Den färgade bågen', 'Din puls och vilken zon den ligger i, på runda klockor med färgskärm. Du kan stänga av bågen i inställningarna.']
    }
  },
  'split-pacer-pro': {
    title: 'Hur använder jag Split Pacer Pro?',
    intro: 'Ställ in ett slutmål och upp till 4 delmål på vägen, vart och ett med sin egen tid. Skärmen visar vilket tempo du behöver hålla till nästa delmål och vilken sluttid du är på väg mot. Tappade du tid i en uppförsbacke? Allt räknas om direkt.',
    sports: 'Inte bara för löpning. Split Pacer Pro fungerar i alla aktiviteter som mäter distans, till exempel cykling, promenader eller vandring, med tempo eller hastighet på skärmen.',
    race: {
      label: 'Exempel: 10 km på 50:00, med delmål vid 3 km och 6 km',
      alt: 'En klocka med Split Pacer Pro vid 4,5 km, mellan delmålen vid 3 km och 6 km. Den beräknade tiden vid 6 km är 30:30, det står +0:30 i rött och tempot som behövs är 4:45 per km. Under det står målet: 50:50, 50 sekunder efter.',
      says: [
        'Du går ut snabbt, i 4:55 per km.',
        'Första delmålet, 15 sekunder före. Nästa dyker upp av sig självt.',
        'I uppförsbacken går det långsammare, 5:25. Försprånget tar slut och du hamnar efter.',
        'Uppe på krönet, 1 minut efter. Nu behöver du hålla 4:45 per km ända in i mål.',
        'Nedför springer du i 4:40 och knappar in på måltiden.',
        'Nu är det grönt: du ligger rätt till igen.',
        'Klar på 49:40, 20 sekunder under måltiden. Resultatet stannar kvar på skärmen.'
      ]
    },
    steps: {
      title: 'Kom igång i 5 steg',
      install: {
        title: 'Installera',
        text: 'Båda knapparna öppnar Connect IQ-butiken och ger dig samma Split Pacer Pro. Den kostnadsfria testversionen finns till färre klockor, så om din inte är med använder du den andra knappen. Vänta sedan tills klockan har synkroniserats.',
        alt: 'Appen går från telefonen till klockan.'
      },
      goal: {
        title: 'Ställ in slutmålet',
        text: 'Öppna Split Pacer Pro i Connect IQ-appen på telefonen och tryck på <b>Inställningar</b>. Slutmålet kommer först. Distansen anges i meter även om klockan visar miles, så 10 km är 10000. Tiden anges i timmar, minuter och sekunder.',
        alt: 'Inställningarna på telefonen: slutdistans 10000, 0 timmar, 50 minuter och 0 sekunder.'
      },
      splits: {
        title: 'Lägg till dina delmål',
        text: 'Längre ner väljer du hur många delmål du vill ha (i appen heter de ”splits”) och anger distans och tid för vart och ett, från det kortaste till det längsta. Båda räknas från starten: 3 km på 15:00, 6 km på 30:00.',
        note: 'Vissa klockor klarar högst 2 delmål. Vill du hellre ange ett tempo än en tid? Det går på de flesta klockor: det är ditt snittempo från starten, per km. Längst ner i listan kan du byta från tempo till hastighet på skärmen.',
        alt: 'Inställningarna på telefonen: 2 delmål, 3000 meter på 15 minuter och 6000 meter på 30 minuter.'
      },
      add: {
        title: 'Ge Split Pacer Pro en egen sida',
        text: 'Välj den aktivitet du vill ha på klockan, till exempel Löpning, och skapa en datasida bara för Split Pacer Pro, med ett enda fält:',
        note: 'Gör samma sak för varje aktivitet där du vill ha Split Pacer Pro. Namnen skiljer sig lite mellan olika klockor. På en Instinct 2 väljer du layouten med två fält.',
        alt: 'Klockans menyer, en efter en, fram till Split Pacer Pro.'
      },
      go: {
        title: 'Sätt igång',
        text: 'Starta aktiviteten, bläddra till sidan med Split Pacer Pro och följ tempot som visas där. När du når ett delmål flyttas resultatet högst upp och nästa delmål dyker upp av sig självt.',
        note: 'Med de flesta klockor kan du sedan se dina mellantider i Garmin Connect.',
        alt: 'Klockan bläddrar till Split Pacer Pro. Vid 3 km är det första delmålet klart, på 14:45, och det vid 6 km dyker upp.'
      }
    },
    parts: {
      title: 'Vad varje siffra säger',
      alt: 'Sidan med Split Pacer Pro vid 4,5 km i exemplet.',
      seg: ['Delsträckan du är på', 'Var den börjar och var den slutar.'],
      last: ['Ditt senaste delmål', 'Distansen, din tid där och skillnaden mot planen.'],
      gap: ['Före eller efter', 'Hur långt före eller efter planen du väntas ligga när den här delsträckan är slut. Grönt med − betyder före, rött med + betyder efter.'],
      need: ['Tempot du behöver', 'Härifrån till slutet av delsträckan. Det är det här du ska följa. Står det --, har tiden du satte för delmålet redan gått ut.'],
      now: ['Ditt tempo just nu', 'Grönt när det räcker, rött när det går för långsamt.'],
      eta: ['Din tid vid delmålet', 'Din totala tid när du kommer dit, om du håller snittempot.'],
      time: ['Tid', 'Din tid hittills.'],
      dist: ['Distans', 'Så långt har du kommit. Stapeln fylls på fram till slutet av delsträckan.'],
      hr: ['Den färgade bågen', 'Din puls och vilken zon den ligger i, på runda klockor med färgskärm. Du kan stänga av bågen i inställningarna.'],
      finish: ['Målet', 'Till vänster ser du distansen och tempot du behöver för att klara slutmålet. Till höger ser du hur långt före eller efter du väntas ligga, och din sluttid. Efter det sista delmålet tar målet över huvudplatsen.'],
      note: 'Vissa klockor, till exempel de utan färgskärm, visar färre siffror. Titta då bara på tecknet: − är före, + är efter.'
    }
  }
};
