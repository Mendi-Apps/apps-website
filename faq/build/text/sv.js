/* The words of /faq/sv/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Vanliga frågor',
    description: 'Så använder du Garmin-apparna från M. Mendelson, steg för steg och med bilder.'
  },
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
  }
};
