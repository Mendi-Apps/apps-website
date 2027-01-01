/* The words of /faq/sv/, and nothing else: see en.js. */
'use strict';
module.exports = {
  page: {
    h1: 'Vanliga frågor',
    description: 'Så använder du Garmin-apparna från M. Mendelson, steg för steg och med bilder.'
  },
  top: { pick: 'Välj en fråga, så öppnas svaret direkt under den.' },
  controls: { play: 'Spela upp', pause: 'Pausa', again: 'Börja om', distance: 'Tillryggalagd distans' },
  groups: { apps: 'Alla appar', 'watch-faces': 'Urtavlor', 'data-fields': 'Datafält' },
  general: {
    'not-showing': {
      title: 'Jag har installerat en app, men den syns inte på klockan. Vad gör jag?',
      has: 'Urtavlor, datafält och ”IQ!” på skärmen',
      intro: 'Den hamnar inte på skärmen bara för att den är installerad. Först måste appen komma över till klockan, och sedan väljer du var du vill använda den.',
      cards: {
        sync: {
          title: 'Har den kommit till klockan?',
          text: 'En app väntar på nästa synkronisering. Ha klockan nära telefonen, öppna Connect IQ-appen, tryck på din klocka och sedan på listan med urtavlor eller datafält. Din app ska finnas på den listan.',
          note: 'Har du mer än en klocka? Kontrollera att rätt klocka är vald där.',
          alt: 'Appen installeras på telefonen. Sedan synkroniserar klockan och har den.'
        },
        face: {
          title: 'En urtavla: välj den',
          text: 'Den syns först när du väljer den som urtavla. Med Route Silhouette, till exempel:',
          note: 'Vissa klockor har bara plats för några få urtavlor, så du kan behöva ta bort en först.',
          alt: 'På klockan: håll MENU nedtryckt, öppna Urtavla, gå till Route Silhouette och välj Verkställ.'
        },
        field: {
          title: 'Ett datafält: ge det en egen datasida',
          text: 'Det är ingen app som du öppnar. Det finns inne i en aktivitet, på en sida som du själv lägger till. Med Pacer, till exempel:',
          note: 'Garmin låter dig använda upp till 2 Connect IQ-datafält åt gången.',
          alt: 'På klockan: håll MENU nedtryckt, öppna inställningarna för en aktivitet, lägg till en datasida med 1 fält och välj Pacer.'
        },
        iq: {
          title: 'Det står ”IQ!”',
          text: 'Det visar Garmin när klockan väntar på en uppdatering eller när något gick fel med appen. Uppdatera klockan. Står det kvar tar du bort appen i Connect IQ-appen, synkroniserar, installerar den igen och synkroniserar en gång till.',
          note: 'Kom det tillbaka? Hör av dig till mig: välj alternativet för att rapportera ett problem på appens sida i Connect IQ-butiken och skriv vilken klocka du har.',
          alt: 'Klockan visar IQ!. Efter en uppdatering är urtavlan på plats.'
        }
      },
      list: {
        empty: ['Den syns, men utan rutt eller match', 'Klockan behöver fortfarande kopplas till Strava eller till dina lag. Se [vad du gör i Route Silhouette](#route-silhouette-trouble) och [i Football Matches](#football-matches-code).'],
        asks: ['Den syns, men ber om en kod från kzl.io', 'Den kostnadsfria testperioden är slut. Se [hur du löser ett problem med ett köp eller en testperiod](#purchase-and-trial).']
      }
    },
    'look-and-options': {
      title: 'Hur ändrar jag utseendet och inställningarna i en app?',
      has: 'På telefonen eller direkt på klockan',
      intro: 'På telefonen går det alltid. Med urtavlor kan du på de flesta klockor också göra det direkt på klockan.',
      start: 'START',
      customize: 'Anpassa',
      cards: {
        phone: {
          title: 'På telefonen',
          text: 'I Connect IQ-appen: tryck på din klocka och sedan på listan med urtavlor eller datafält. Välj appen, tryck på <b>Inställningar</b>, ändra det du vill och spara.',
          alt: 'På telefonen ändras ruttens färg från rött till vitt. Sedan ändras den på klockan.'
        },
        watch: {
          title: 'Direkt på klockan',
          text: 'Det här finns bara för urtavlor, på de flesta klockor:',
          note: 'Finns det inget som heter Anpassa där använder du telefonen.',
          alt: 'På klockan: håll MENU nedtryckt, öppna Urtavla, tryck på START, välj Anpassa och ändra ruttens färg till vitt.'
        }
      },
      list: {
        same: ['Jag ändrade något och ingenting hände', 'Spara ändringen innan du lämnar inställningarna och ha telefonen nära klockan. Ett datafält ändras nästa gång du öppnar aktiviteten.'],
        each: ['Vad gör varje inställning?', 'Det står sist i svaret om varje app, en i taget:']
      }
    },
    'trial-or-not': {
      title: 'Vilken butiksknapp ska jag välja, ”{try}” eller ”{gpay}”?',
      has: 'Med kostnadsfri testperiod (Kiezel Pay) eller utan (Garmin Pay)',
      intro: 'Du får samma app med båda, och du betalar bara en gång, utan prenumeration. Skillnaden är vem som sköter betalningen: Kiezel Pay eller Garmin.',
      list: {
        trial: ['Kostnadsfri testperiod', '{h} timmar. Sedan bestämmer du själv.', 'Finns inte här. Du betalar och appen är din.'],
        where: ['Var du betalar', 'På [kzl.io/code](https://kzl.io/code), på telefonen eller datorn. Klockan visar koden som du ska skriva där.', 'I själva Connect IQ-butiken, med ditt Garmin-konto.'],
        ways: ['Betalningssätt', 'Kort och PayPal samt andra alternativ som beror på vilket land du är i. Här finns det fler att välja på.', 'Visa, Mastercard, American Express och Discover, i de länder där Garmin säljer appar.'],
        memory: ['Klockor med lite minne', 'Appen har också med sig det som sköter din licens, och det tar plats i minnet. På sådana klockor kan den därför vara lite enklare eller inte gå att få på det här sättet.', 'Butiken sköter licensen, så appen har hela minnet för sig själv. Därför finns den till några fler klockor.'],
        again: ['Installera den igen', 'Du betalar inte två gånger. Lås upp den på [kzl.io/unlock](https://kzl.io/unlock) med e-postadressen som du använde när du betalade.', 'Du betalar inte två gånger. Den fungerar på alla kompatibla klockor på ditt Garmin-konto.'],
        back: ['Pengarna tillbaka', 'Inom 30 dagar, från [Kiezel Pays kundtjänst](https://kiezelpay.com/contact).', 'Inom 48 timmar, i Connect IQ-appen.']
      },
      notes: [
        'Garmin Pay är också namnet på plånboken som du blippar med i butiker. Du behöver inte ha den på klockan för att köpa en app.',
        'Fortfarande osäker? Ta den som passar dig bäst: appen är densamma. Är din klocka inte med på den ena sidan provar du den andra. Och har du redan köpt den kan du se [hur du löser ett problem med ett köp eller en testperiod](#purchase-and-trial).'
      ]
    },
    'purchase-and-trial': {
      title: 'Hur löser jag ett problem med ett köp eller en kostnadsfri testperiod?',
      has: 'Koder, betalningar, kvitton och återbetalning',
      intro: 'Leta upp det som stämmer in på dig. Vissa svar beror på vilken knapp du använde till butiken: ”{try}” är med Kiezel Pay och ”{gpay}” är med Garmin.',
      list: {
        over: ['Klockan visar en kod från kzl.io', 'Dina {h} kostnadsfria timmar är slut. Vill du behålla appen öppnar du [kzl.io/code](https://kzl.io/code), skriver koden på klockan och betalar där. Håll klockan ansluten till telefonen, så låses appen upp av sig själv inom 5 minuter. Vill du inte ha den? Ta bara bort appen. Du debiteras aldrig automatiskt.'],
        expired: ['Koden fungerar inte', 'Varje kod gäller i en timme. Starta om klockan för att få en ny och kontrollera att du skrev den som står på skärmen nu.'],
        other: ['Jag vill hellre betala på det andra sättet', 'Installera appen igen med den andra butiksknappen och ta bort den första. Här kan du [jämföra de två](#trial-or-not).'],
        paid: ['Jag har redan betalat, men den ber fortfarande om en kod', 'Öppna [kzl.io/unlock](https://kzl.io/unlock) och skriv koden på klockan och e-postadressen som du använde när du betalade. Det måste vara samma adress. Var det ett paket med appar (bundle)? Se [hur du låser upp apparna i det](#bundle).'],
        none: ['Jag betalade i butiken och fick ingen kod', 'Du behöver ingen. Med ”{gpay}” är appen upplåst från början. Om det är Route Silhouette eller Football Matches som visar en kod handlar det inte om betalning: den är till för att [koppla Strava](#route-silhouette-strava) eller [välja dina lag](#football-matches-teams).'],
        receipt: ['Jag behöver hitta ett gammalt köp eller kvittot', 'Med Kiezel Pay finns det på [kiezelpay.com/purchase-history](https://kiezelpay.com/purchase-history). Med Garmin öppnar du Connect IQ-appen och trycker på din profilbild och sedan på köphistoriken.'],
        back: ['Jag vill ha pengarna tillbaka', 'Med Kiezel Pay skriver du till [deras kundtjänst](https://kiezelpay.com/contact) inom 30 dagar. Med Garmin har du 48 timmar på dig: leta upp appen i köphistoriken i Connect IQ-appen, rapportera ett problem och begär pengarna tillbaka.'],
        free: ['Vilka appar är gratis?', '{free}. I dem finns det inget att låsa upp.']
      }
    },
    bundle: {
      title: 'Jag har köpt ett paket med appar (bundle), men klockan ber mig fortfarande att köpa. Vad gör jag?',
      has: 'Så låser du upp varje app med ditt köp hos Kiezel Pay',
      intro: 'Du behöver inte betala något mer. Varje app i paketet har sin egen kostnadsfria testperiod på {h} timmar, och när den är slut visar klockan en kod. Det är då du låser upp appen, bara en gång, med köpet som du redan har gjort.',
      cards: {
        code: {
          title: 'Öppna adressen som står på klockan',
          text: 'Den är [kzl.io/code](https://kzl.io/code). Öppna den på telefonen eller datorn.',
          alt: 'En apps kostnadsfria testperiod tar slut, och klockan visar adressen kzl.io/code och en kod.'
        },
        choose: {
          title: 'Välj ”Already Purchased”',
          text: 'Skriv inte koden på den här första sidan, för den leder till ett nytt köp. Tryck på <b>Already Purchased</b> (redan köpt).',
          alt: 'På telefonen ber sidan om en kod, och ett finger trycker på Already Purchased.'
        },
        unlock: {
          title: 'Skriv din e-postadress och koden',
          text: 'Använd e-postadressen som du köpte paketet med och koden som står på klockan just nu. Tryck sedan på <b>Unlock</b> (lås upp).',
          alt: 'På telefonen är e-postadressen och koden ifyllda, och ett finger trycker på Unlock.'
        },
        open: {
          title: 'Vänta tills appen är upplåst',
          text: 'Det tar upp till 5 minuter. Håll klockan ansluten till telefonen och telefonen ansluten till internet.',
          note: 'Är koden kvar? Om det är ett datafält går du ur aktiviteten och öppnar den igen.',
          alt: 'Koden försvinner från klockans skärm och appen är tillbaka.'
        }
      },
      list: {
        each: ['Måste jag göra det här med alla appar?', 'Ja, en gång med varje app, när den ber om det. E-postadressen är alltid densamma och koden är den som just den appen visar. Om ditt paket även omfattar appar som jag släpper senare gör du likadant med dem.'],
        none: ['En av apparna visar ingen kod', 'Då behöver du inte göra något. Antingen pågår den kostnadsfria testperioden fortfarande, eller så är appen redan upplåst.'],
        expired: ['Sidan godtar inte koden', 'Varje kod gäller i en timme. Starta om klockan för att få en ny.'],
        email: ['Sidan säger att jag inte har köpt den', 'Kontrollera att det är e-postadressen som fick kvittot på paketet och att appen ingår i det. Om allt stämmer skriver du till [Kiezel Pays kundtjänst](https://kiezelpay.com/contact).'],
        store: ['Butiken vill att jag betalar innan jag installerar', 'Det är versionen ”{gpay}”, som betalas till Garmin. Ditt paket är från Kiezel Pay: installera appen med knappen ”{try}”.']
      }
    },
    internet: {
      title: 'Varför ber en app om lov att använda internet?',
      has: 'Vad det används till och vilka som inte behöver det',
      intro: 'För att den behöver något som inte finns på klockan. Anslutningen går via telefonen, och det finns bara tre skäl.',
      list: {
        license: ['För att sköta din licens', 'Alla appar som är installerade med ”{try}” behöver det för att räkna ner testperioden och låsas upp när du betalar.'],
        data: ['För att hämta något åt dig från nätet', 'Din rutt från Strava, ställningen i en match eller nästa hög- eller lågvatten på en urtavla. Tracker använder internet för att visa din aktivitet för dem som följer dig.'],
        usage: ['För att skicka lite information om användningen', 'Till exempel vilken klocka appen finns på. Se [vad som samlas in](#usage-data).'],
        offline: ['Vissa ber inte om det alls', 'Med ”{gpay}” är det {offline}.']
      }
    },
    'usage-data': {
      title: 'Samlar apparna in data om hur jag använder dem?',
      has: 'Vad som samlas in och vad som aldrig gör det',
      intro: 'Ja, lite: till exempel vilken klockmodell du har, klockans språk samt födelseår och kön från din Garmin-profil. Aldrig ditt namn, din e-postadress eller ditt Garmin-konto. Uppgifterna säljs aldrig och används aldrig för reklam. Integritetspolicyn förklarar allt, även hur du begär att de raderas.',
      read: 'Läs integritetspolicyn'
    }
  },
  pacer: {
    title: 'Hur använder jag Pacer Data Field?',
    intro: 'Ange din distans och ditt tidsmål, så visar Pacer vilket tempo du behöver hålla för att klara det. Gick du ut för lugnt? Tempot räknas om direkt.',
    sports: 'Inte bara för löpning. Pacer fungerar i alla aktiviteter som mäter distans, till exempel cykling, promenader eller vandring, med tempo eller hastighet på skärmen.',
    race: {
      label: 'Exempel: 10 km löpning på 50:00',
      alt: 'En klocka med Pacer vid 5 km, efter 26:00. Den beräknade sluttiden är 52:00, det står +2:00 i rött och tempot som behövs är 4:48 per km.',
      says: [
        'Du börjar lugnt, i 5:12 per km.',
        'Halvvägs på 26:00. Med 4:48 per km härifrån klarar du det fortfarande.',
        'Du ökar till 4:40 och knappar in på tidsmålet.',
        'Nu är det grönt: du ligger rätt till igen.',
        'Fortsätt så, så slår du ditt tidsmål.',
        'Klar på 49:20, 40 sekunder snabbare än målet. Resultatet stannar kvar på skärmen.'
      ]
    },
    steps: {
      title: 'Kom igång i 4 steg',
      install: {
        title: 'Installera',
        text: 'Båda knapparna öppnar Connect IQ-butiken och ger dig samma Pacer. Den kostnadsfria testversionen finns till färre klockor, så om din inte är med använder du den andra knappen. Vänta sedan tills klockan har synkroniserats.',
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
      gap: ['Före eller efter', 'Hur långt före eller efter ditt tidsmål du väntas gå i mål. Grönt med − betyder före, rött med + betyder efter.'],
      time: ['Tid', 'Din tid hittills.'],
      hr: ['Den färgade bågen', 'Din puls och vilken zon den ligger i, på de flesta runda klockor med färgskärm. Du kan stänga av bågen i inställningarna.']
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
        'Nedför springer du i 4:40 och knappar in på tidsmålet.',
        'Nu är det grönt: du ligger rätt till igen.',
        'Klar på 49:40, 20 sekunder snabbare än målet. Resultatet stannar kvar på skärmen.'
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
  },
  'live-time-predictor': {
    title: 'Hur använder jag Live Time Predictor?',
    intro: 'Det visar din sluttid på upp till 5 distanser på samma gång, medan du fortfarande är på väg. Kan det bli rekord i dag? Du ser det komma.',
    sports: 'Inte bara för löpning. Live Time Predictor fungerar i alla aktiviteter som mäter distans, till exempel cykling, promenader eller vandring.',
    race: {
      label: 'Exempel: 10 km löpning, när ditt rekord är 52:00',
      alt: 'En klocka med Live Time Predictor vid 6 km, på 31:30. 5 km är grön, avklarad på 26:30. Den räknar med 52:30 för 10 km, 1:18:45 för 15 km, 1:50:45 för 21,1 km och 3:41:31 för 42,2 km.',
      says: [
        'Du börjar lugnt. Fortsätter du så här tar 10 km ungefär 55 minuter.',
        'Du ökar till 5:00 per km, och alla prognoser börjar sjunka.',
        '5 km på 26:30. Raden blir grön och din tid står kvar.',
        '10 km fortsätter att sjunka. Nu är den under 53 minuter.',
        '10 km på 52:00: samma som ditt rekord.',
        'Fortsätt så här, så blir det nytt rekord.',
        '10 km på 51:30, din bästa tid hittills. De längre distanserna visar vad det här tempot skulle ge dig.'
      ]
    },
    steps: {
      title: 'Kom igång i 4 steg',
      install: {
        title: 'Installera',
        text: 'Knappen öppnar Connect IQ-butiken. Live Time Predictor är gratis. Vänta sedan tills klockan har synkroniserats.',
        alt: 'Appen går från telefonen till klockan.'
      },
      distances: {
        title: 'Välj dina distanser',
        text: 'Från början är det 5, 10, 15, 21,1 och 42,2 km. Är det de du vill ha hoppar du över det här steget. För att ändra dem öppnar du Live Time Predictor i Connect IQ-appen på telefonen och trycker på <b>Inställningar</b>. Välj hur många du vill ha på skärmen, högst 5, och skriv var och en i meter.',
        note: 'Du kan också ha upp till 3 påminnelser: med så många minuter eller meter emellan som du väljer vibrerar klockan och visar meddelandet du har skrivit, till exempel en påminnelse om att dricka.',
        alt: 'Inställningarna på telefonen: 5 distanser på skärmen, på 5000, 10000, 15000, 21097 och 42195 meter.'
      },
      add: {
        title: 'Ge Live Time Predictor en egen sida',
        text: 'Välj den aktivitet du vill ha på klockan, till exempel Löpning, och skapa en datasida bara för Live Time Predictor, med ett enda fält:',
        note: 'Gör samma sak för varje aktivitet där du vill ha Live Time Predictor. Namnen skiljer sig lite mellan olika klockor. På en Instinct 2 väljer du layouten med två fält.',
        alt: 'Klockans menyer, en efter en, fram till Live Time Predictor.'
      },
      go: {
        title: 'Sätt igång',
        text: 'Starta aktiviteten och bläddra till sidan med Live Time Predictor. Prognoserna följer dig hela vägen.',
        alt: 'Klockan bläddrar från en annan datasida till den med Live Time Predictor.'
      }
    },
    parts: {
      title: 'Vad varje siffra säger',
      alt: 'Sidan med Live Time Predictor vid 6 km i exemplet.',
      dist: ['Distans', 'Så långt har du kommit.'],
      own: ['Ditt snittempo', 'Grönt när du är snabbare än det just nu, rött när du är långsammare.'],
      reached: ['En distans som du har nått', 'Den blir grön, och din tid där står kvar på skärmen.'],
      next: ['Distanserna som är kvar', 'Din tid på var och en om du håller ditt snittempo.'],
      time: ['Tid', 'Din tid hittills.']
    }
  },
  tracker: {
    title: 'Hur använder jag Tracker Data Field?',
    intro: 'Familj och vänner kan följa din aktivitet var de än är, på vilken telefon eller dator som helst. De behöver varken app eller konto, bara en webbsida och ditt Track ID.',
    sports: 'Inte bara för löpning. Tracker fungerar i alla aktiviteter som mäter distans, till exempel cykling, promenader eller vandring.',
    race: {
      label: 'Exempel: vad din hejarklack ser medan du springer 10 km',
      alt: 'En telefon med sidan som din hejarklack öppnar, vid 4,81 km i exemplet: 25:00, snittempo på 5:11 per km, status ”Spelar in” och nästa uppdatering om 5:00.',
      says: [
        'Du startar. Var 5:e minut skickar klockan dina siffror.',
        'Den första uppdateringen: 0,95 km på 5:00.',
        'Du fortsätter, och sidan räknar ner till nästa.',
        'Efter 25 minuter ser din hejarklack 4,81 km i 5:11 per km.',
        'De behöver inte göra något. Siffrorna ändras av sig själva.',
        'Klart: 10 km på 50:30. Det vet din hejarklack också.'
      ]
    },
    steps: {
      title: 'Kom igång i 5 steg',
      install: {
        title: 'Installera',
        text: 'Båda knapparna öppnar Connect IQ-butiken och ger dig samma Tracker. Några få klockor finns bara bakom den ena, så om din inte är med använder du den andra knappen. Vänta sedan tills klockan har synkroniserats.',
        alt: 'Appen går från telefonen till klockan.'
      },
      add: {
        title: 'Ge Tracker en egen sida',
        text: 'Välj den aktivitet du vill ha på klockan, till exempel Löpning, och skapa en datasida bara för Tracker, med ett enda fält:',
        note: 'Gör samma sak för varje aktivitet där du vill ha Tracker. Namnen skiljer sig lite mellan olika klockor. På en Instinct 2 väljer du layouten med två fält.',
        alt: 'Klockans menyer, en efter en, fram till Tracker Data Field.'
      },
      share: {
        title: 'Dela ditt Track ID',
        text: 'Öppna aktiviteten och bläddra till sidan med Tracker. Koden där är ditt Track ID. Skicka den till din hejarklack tillsammans med adressen <b>apps.mmendelson.com/tracker</b>. Den är densamma i alla aktiviteter, så det här gör du bara en gång.',
        note: 'Vill du ha ett nytt? Öppna Tracker i Connect IQ-appen på telefonen, tryck på Inställningar och slå på alternativet för att skapa ett nytt Track ID. Din nästa aktivitet får det, och inställningen stängs av av sig själv, så du behåller det nya.',
        alt: 'Klockan visar Track Id: 7K2QX. Koden skickas till en vän i ett meddelande, tillsammans med sidans adress.'
      },
      follow: {
        title: 'Din hejarklack skriver in det',
        text: 'De öppnar sidan, skriver ditt Track ID och trycker på <b>{track}</b>. Det är allt. Därefter uppdateras sidan av sig själv var 5:e minut.',
        note: 'När du startar en aktivitet kan det ta upp till 10 minuter innan de första siffrorna syns.',
        alt: 'På sidan skriver en vän 7K2QX och trycker på ”Följ”. Aktivitetens siffror kommer in och ändras var 5:e minut.'
      },
      go: {
        title: 'Sätt igång',
        text: 'Starta aktiviteten och ta med dig telefonen, ansluten till både klockan och internet. Det är telefonen som skickar dina siffror.',
        note: 'När du är klar väntar du ungefär 5 minuter mellan att stoppa och att spara, så att din hejarklack får de slutliga siffrorna. De kan se dem i upp till 24 timmar.',
        alt: 'Klockan bläddrar från en annan datasida till den med ditt Track ID.'
      }
    },
    parts: {
      title: 'Vad din hejarklack ser',
      alt: 'Siffrorna på sidan vid 4,81 km i exemplet.',
      next: ['Nästa uppdatering', 'Hur lång tid det är kvar tills sidan hämtar nya siffror av sig själv.'],
      clock: ['Tid på klockan', 'När klockan skickade siffrorna. Är du i en annan tidszon är det här din tid, inte deras.'],
      elapsed: ['Förfluten tid', 'Hur länge du har hållit på, utan pauserna.'],
      pace: ['Tempo och hastighet', 'Ditt genomsnitt sedan starten.'],
      dist: ['Distans', 'Så långt har du kommit.'],
      heart: ['Puls', 'Ditt genomsnitt sedan starten.'],
      laps: ['Varv', 'Varvet du är på. Om klockan markerar ett för varje km är det också den km du är på.'],
      status: ['Status', 'Om du är i gång, har pausat eller är klar.'],
      note: 'Längre ner står också vilken klocka du har och vilken sport du håller på med.'
    }
  },
  'live-predictor-premium': {
    title: 'Hur använder jag Live Predictor Premium?',
    intro: 'Välj upp till 5 mål, vart och ett en distans eller en tid. Skärmen visar din tid på varje distans och hur långt du kommer på varje tid, utifrån hur det har gått hittills.',
    sports: 'Inte bara för löpning. Live Predictor Premium fungerar i alla aktiviteter som mäter distans, till exempel cykling, promenader eller vandring, med tempo eller hastighet på skärmen.',
    race: {
      label: 'Exempel: 5 km, 30 minuter och 10 km i samma löprunda',
      alt: 'En klocka med Live Predictor Premium vid 5,4 km, på 28:06. 5 km är grön, avklarad på 26:10. Den räknar med 5,77 km på 30 minuter och 52:02 för 10 km.',
      says: [
        'Du börjar lugnt. Fortsätter du så här tar 10 km ungefär 53 minuter.',
        'Du ökar till 4:50 per km, och alla tre blir bättre.',
        'Ditt första mål: 5 km på 26:10. Det blir grönt och står kvar.',
        'Nästa är en tid. Hur långt kommer du på 30 minuter?',
        '5,79 km. Det målet är också klart.',
        'Bara 10 km är kvar, och tiden fortsätter att sjunka.',
        '10 km på 50:20. Alla tre resultaten står kvar på skärmen.'
      ]
    },
    steps: {
      title: 'Kom igång i 4 steg',
      install: {
        title: 'Installera',
        text: 'Båda knapparna öppnar Connect IQ-butiken och ger dig samma Live Predictor Premium. Några få klockor finns bara bakom den ena, så om din inte är med använder du den andra knappen. Vänta sedan tills klockan har synkroniserats.',
        alt: 'Appen går från telefonen till klockan.'
      },
      targets: {
        title: 'Välj dina mål',
        text: 'Öppna Live Predictor Premium i Connect IQ-appen på telefonen och tryck på <b>Inställningar</b>. Välj hur många mål du vill ha och skriv sedan varje distans i meter. Vill du hellre ha en tid? Slå på reglaget ovanför den distansen och skriv timmar, minuter och sekunder.',
        note: 'Vissa klockor klarar upp till 3 mål. De flesta har också upp till 3 påminnelser: med så många minuter eller meter emellan som du väljer vibrerar klockan och visar meddelandet du har skrivit, till exempel en påminnelse om att dricka. Där kan du även byta från tempo till hastighet.',
        alt: 'Inställningarna på telefonen: 3 mål, nämligen 5000 meter, 30 minuter och 10000 meter.'
      },
      add: {
        title: 'Ge Live Predictor Premium en egen sida',
        text: 'Välj den aktivitet du vill ha på klockan, till exempel Löpning, och skapa en datasida bara för Live Predictor Premium, med ett enda fält:',
        note: 'Gör samma sak för varje aktivitet där du vill ha Live Predictor Premium. Namnen skiljer sig lite mellan olika klockor. På en Instinct 2 väljer du layouten med två fält.',
        alt: 'Klockans menyer, en efter en, fram till Live Predictor Premium.'
      },
      go: {
        title: 'Sätt igång',
        text: 'Starta aktiviteten och bläddra till sidan med Live Predictor Premium. Prognoserna följer dig hela vägen.',
        alt: 'Klockan bläddrar från en annan datasida till den med Live Predictor Premium.'
      }
    },
    parts: {
      title: 'Vad varje siffra säger',
      alt: 'Sidan med Live Predictor Premium vid 5,4 km i exemplet.',
      dist: ['Distans', 'Så långt har du kommit.'],
      own: ['Ditt tempo', 'Ditt genomsnitt ({avg}). Grönt när du är snabbare än det just nu, rött när du är långsammare. I inställningarna kan du i stället välja ditt tempo just nu ({now}) eller båda växelvis.'],
      reached: ['Ett mål som du har nått', 'Det blir grönt, och ditt resultat står kvar på skärmen.'],
      byTime: ['En tid som är kvar', 'Hur långt du kommer på den tiden om du håller ditt snittempo.'],
      byDistance: ['En distans som är kvar', 'Din tid där om du håller ditt snittempo.'],
      time: ['Tid', 'Din tid hittills.']
    }
  },
  'live-pace-speed-calculator': {
    title: 'Hur använder jag Live Pace Speed Calculator?',
    intro: 'Ställ in upp till 5 mål, vart och ett med en distans och en tid. Skärmen visar vilket tempo varje mål kräver från där du är nu, och färgen talar om ifall du är tillräckligt snabb.',
    sports: 'Inte bara för löpning. Live Pace Speed Calculator fungerar i alla aktiviteter som mäter distans, till exempel cykling, promenader eller vandring, med tempo eller hastighet på skärmen.',
    race: {
      label: 'Exempel: 5 km på 26:00 och 10 km på 52:00 eller kanske till och med 50:00',
      alt: 'En klocka med Live Pace Speed Calculator vid 7 km, på 35:52. 5 km är grön, avklarad på 25:40. För 10 km på 52:00 krävs 5:22 per km, i vitt. För 10 km på 50:00 krävs 4:42 per km, i rött.',
      says: [
        'Du börjar i 5:20 per km. Alla tre målen kräver mer, så de är röda.',
        'Du ökar till 4:50. Nu räcker det till alla, och de blir vita.',
        '5 km på 25:40. Det första målet blir grönt och visar din tid.',
        'I 5:06 per km klarar du 52:00. Till 50:00 räcker det inte.',
        'De 50 minuterna är slut vid 9,77 km. Det målet förblir rött.',
        'Det andra går fortfarande att nå.',
        '10 km på 51:10. Två mål av tre.'
      ]
    },
    steps: {
      title: 'Kom igång i 4 steg',
      install: {
        title: 'Installera',
        text: 'Båda knapparna öppnar Connect IQ-butiken och ger dig samma Live Pace Speed Calculator. Några få klockor finns bara bakom den ena, så om din inte är med använder du den andra knappen. Vänta sedan tills klockan har synkroniserats.',
        alt: 'Appen går från telefonen till klockan.'
      },
      goals: {
        title: 'Ställ in dina mål',
        text: 'Öppna Live Pace Speed Calculator i Connect IQ-appen på telefonen och tryck på <b>Inställningar</b>. Välj hur många mål du vill ha, högst 5, och ge vart och ett en distans i meter och en tid i timmar, minuter och sekunder.',
        note: 'Två mål kan ha samma distans: en tid som du är säker på och en som du drömmer om. Där kan du även byta från tempo till hastighet.',
        alt: 'Inställningarna på telefonen: 3 mål, nämligen 5000 meter på 26 minuter, 10000 meter på 52 minuter och 10000 meter på 50 minuter.'
      },
      add: {
        title: 'Ge Live Pace Speed Calculator en egen sida',
        text: 'Välj den aktivitet du vill ha på klockan, till exempel Löpning, och skapa en datasida bara för Live Pace Speed Calculator, med ett enda fält:',
        note: 'Gör samma sak för varje aktivitet där du vill ha Live Pace Speed Calculator. Namnen skiljer sig lite mellan olika klockor. På en Instinct 2 väljer du layouten med två fält.',
        alt: 'Klockans menyer, en efter en, fram till Live Pace Speed Calculator.'
      },
      go: {
        title: 'Sätt igång',
        text: 'Starta aktiviteten, bläddra till sidan med Live Pace Speed Calculator och följ tempot för det mål du siktar på.',
        alt: 'Klockan bläddrar från en annan datasida till den med Live Pace Speed Calculator.'
      }
    },
    parts: {
      title: 'Vad varje siffra säger',
      alt: 'Sidan med Live Pace Speed Calculator vid 7 km i exemplet.',
      dist: ['Distans', 'Så långt har du kommit.'],
      own: ['Ditt tempo', 'Växlar mellan ditt genomsnitt ({avg}) och ditt tempo just nu ({now}). Rött när du är långsammare än ditt genomsnitt.'],
      reached: ['Ett mål som du har nått', 'Det blir grönt och visar din tid.'],
      enough: ['Ett vitt mål', 'Tempot som det kräver härifrån. Vitt betyder att du är tillräckligt snabb just nu. Raden ovanför växlar mellan målets distans och tid.'],
      faster: ['Ett rött mål', 'Du behöver vara snabbare än du är nu. Tar tiden slut innan du är framme förblir det rött och visar hur långt du kom.'],
      time: ['Tid', 'Din tid hittills.']
    }
  },
  'football-matches': {
    title: 'Hur använder jag urtavlan Football Matches?',
    intro: 'Välj dina lag en gång, så visar klockan deras nästa match, ställningen live och vem som gjorde mål.',
    also: 'Följ klubbar och landslag, upp till 200 sammanlagt.',
    race: {
      label: 'Exempel: en matchdag',
      alt: 'En klocka med urtavlan Football Matches kl. 17:40: Harbor 2–1 Oakvale, live, 86:e minuten, senaste mål av Costa.',
      slider: 'Tid',
      says: [
        'Före matchen ser du vilka som spelar härnäst och när.',
        'En halvtimme innan börjar nedräkningen.',
        'Avspark. Du får minuten, ställningen och vem som gjorde mål.',
        'Halvtid.',
        'Andra halvlek. Ställningen uppdateras ungefär var 5:e minut.',
        'Matchen är slut, och slutresultatet står kvar i ungefär en halvtimme.',
        'Sedan kommer din nästa match, med det senaste resultatet ovanför.'
      ]
    },
    steps: {
      title: 'Kom igång i 4 steg',
      install: {
        title: 'Installera',
        text: 'Båda knapparna öppnar Connect IQ-butiken och ger dig samma urtavla. Den kostnadsfria testversionen finns till färre klockor, så om din inte är med använder du den andra knappen. Vänta sedan tills klockan har synkroniserats.',
        then: 'Syns den inte på klockan än väljer du den där:',
        alt: 'Urtavlan installeras på telefonen. Sedan synkroniserar klockan och har den.'
      },
      code: {
        title: 'Hämta din kod',
        text: 'Första gången visar klockan en kod med 5 tecken. Ha telefonen i närheten, ansluten till både klockan och internet. Det kan ta några minuter.',
        alt: 'Klockan väntar på sin kod och visar den sedan: ZA8MG.'
      },
      teams: {
        title: 'Välj dina lag',
        text: 'Öppna {page} på telefonen eller datorn, skriv koden och markera lagen du följer. Om två av dem spelar samtidigt visar klockan det som står högst på din lista, så lägg dem i den ordning du vill.',
        note: 'Vill du byta lag senare? Öppna samma sida och skriv samma kod. Har du inte kvar den står den i appens inställningar.',
        alt: 'På sidan skrivs koden, två lag markeras och ordnas, och sedan är det klart.'
      },
      go: {
        title: 'Klart',
        text: 'Inom några minuter visar klockan nästa match. På matchdagar ändras den av sig själv, så du behöver inte öppna eller starta något.',
        note: 'Nyheterna kommer via telefonen, så ha den i närheten och uppkopplad.',
        alt: 'Koden på klockan ersätts av nästa match: Harbor mot Oakvale, i dag kl. 16:00.'
      }
    },
    parts: {
      title: 'Vad som visas på skärmen',
      alt: 'En klocka med urtavlan Football Matches under en match, med allt som den visar.',
      date: ['Datum och klockslag', 'Du kan lägga till sekunderna i inställningarna.'],
      data: ['Två av dina egna siffror', 'Puls och batteri, tills du väljer andra i inställningarna.'],
      tag: ['Vad som händer just nu', '{live} medan de spelar. Den sista halvtimmen före matchen står det {soon}.'],
      minute: ['Minuten', 'Hur långt matchen har kommit eller hur lång tid det är kvar till avspark. Rutan är tom när det inte finns någon officiell minut, till exempel i halvtid.'],
      state: ['Tävlingen', 'Och vilken del av matchen det är. Före matchen står tiden för avspark här, och efteråt {end}.'],
      score: ['Ställningen', 'Hemmalaget står till vänster.'],
      goal: ['Det senaste målet', 'Vem som gjorde mål och när, om uppgiften finns.']
    }
  },
  'route-silhouette': {
    title: 'Hur använder jag Route Silhouette?',
    intro: 'Ge dig ut och spring, cykla eller vandra, så hamnar ruttens form på din urtavla, med distans, tempo och tid. Den kommer från Strava, helt av sig själv.',
    also: 'Det finns två versioner, en gratis och Premium. De ställs in på samma sätt, så det här svaret gäller för båda.',
    race: {
      label: 'Exempel: från din aktivitet till urtavlan',
      alt: 'En klocka med Route Silhouette: formen på en rutt i rött, 8.20 km, tempo 5:30 och tid 45.06.',
      slider: 'Exempel',
      says: [
        'Ge dig ut som vanligt och spela in aktiviteten.',
        'Spara den, så skickas den till Strava.',
        'Klockan letar efter den av sig själv. Det tar oftast några minuter och högst en timme.',
        'Där är den: din rutt, med distans, tempo och tid.'
      ]
    },
    versions: {
      title: 'Gratis eller Premium?',
      free: ['Gratisversionen', [
        'Din rutt, med distans, tempo eller hastighet och tid.',
        'En layout, och du väljer färgerna.'
      ]],
      premium: ['Premium', [
        'Tre layouter, med eller utan bild i bakgrunden.',
        'Mer att visa: puls, batteri, steg, nästa hög- eller lågvatten och andra siffror från din dag.',
        'Du väljer vilken aktivitet som ligger kvar på skärmen och vad du ser av den.'
      ]],
      note: 'Det är två olika appar. Byter du från den ena till den andra behöver du hämta en kod och koppla Strava igen i den nya.'
    },
    steps: {
      title: 'Kom igång i 4 steg',
      install: {
        title: 'Installera',
        text: 'Den första knappen är gratisversionen. De andra två ger dig samma Premium. Finns din klocka inte med på den med kostnadsfri testperiod använder du den sista. Vänta sedan tills klockan har synkroniserats.',
        then: 'Syns den inte på klockan än väljer du den där:',
        free: 'Gratisversionen.',
        trial: 'Premium. {h} timmar gratis. Sedan bestämmer du själv.',
        buy: 'Premium. Med Garmins officiella betallösning.',
        alt: 'Urtavlan installeras på telefonen. Sedan synkroniserar klockan och har den.'
      },
      code: {
        title: 'Hämta din kod',
        text: 'Första gången begär klockan en kod och visar den inom 5 minuter. Den har 4 tecken. Ha telefonen i närheten och uppkopplad.',
        note: 'En kod gäller i en timme. Efter det visar klockan en ny, så använd alltid den som står på skärmen.',
        alt: 'Klockan väntar på sin kod och visar den sedan: K7P2.'
      },
      strava: {
        title: 'Koppla Strava',
        text: 'Öppna {page} på telefonen eller datorn, skriv koden och tryck på <b>Next</b>. Logga in på Strava, låt rutorna vara ikryssade och ge tillåtelsen. Det är klart när du ser <b>Paired Successfully</b>.',
        note: 'Dina aktiviteter måste komma till Strava av sig själva. Gör de inte det än kopplar du först Strava i Garmin Connect-appen.',
        alt: 'På sidan skrivs koden. Sedan ber Strava om tillåtelse, och klockan är ihopkopplad.'
      },
      go: {
        title: 'Vänta på din rutt',
        text: 'Din senaste aktivitet med GPS dyker upp efter ungefär 10 minuter. Därefter kommer varje ny av sig själv, oftast efter några minuter och alltid inom ungefär en timme.',
        alt: 'Urtavlan utan data än, och sedan med rutten, 8.20 km, tempo 5:30 och tid 45.06.'
      }
    },
    parts: {
      title: 'Vad som visas på skärmen',
      alt: 'En klocka med gratisversionen av Route Silhouette, med allt som den visar.',
      route: ['Din rutt', 'Formen på din senaste aktivitet som har en karta.'],
      dist: ['Distans', 'I kilometer eller miles.'],
      pace: ['Tempo', 'Ditt genomsnitt. Du kan visa hastighet i stället.'],
      time: ['Tid', 'Hur länge du var i rörelse, i minuter och sekunder. Med timmar ser det ut så här: 1:00.40.'],
      clock: ['Klockslag och datum', 'Sekunderna visas när du lyfter handleden.'],
      note: 'Det här är gratisversionen. Premium visar samma sak och mer därtill, i den layout du väljer.'
    },
    trouble: {
      title: 'Om rutten inte syns eller dröjer för länge',
      intro: 'Ta dem en i taget och börja med det enklaste.',
      list: {
        map: ['Finns aktiviteten på Strava, med en karta?', 'Det är därifrån klockan hämtar den. En aktivitet utan karta, till exempel på löpband, har ingen rutt, så klockan behåller den senaste som hade en.'],
        phone: ['Är telefonen i närheten?', 'Klockan letar efter rutten via telefonen, och bara medan Route Silhouette är den urtavla du använder. Kontrollera att klockan är ansluten och att telefonen är uppkopplad.'],
        hour: ['Har det gått en timme?', 'Det tar oftast några minuter, men det kan ta så lång tid.'],
        activity: ['Är Premium inställt på att följa dina aktiviteter?', 'I inställningarna måste <b>{activity}</b> stå på <b>{latest}</b>. Annars ligger den kvar på den du har valt.'],
        code: ['Står det en kod med 4 tecken på klockan?', 'Då är Strava inte kopplat. Öppna {page}, skriv koden som står på skärmen nu och låt rutorna vara ikryssade i Strava.'],
        stopped: ['Fungerade det förut men inte nu?', 'Öppna {page} och tryck på <b>Reconnect with Strava</b>. Du behöver ingen kod för det. Visar klockan en ny skriver du in den där.'],
        kzl: ['Ber den om en kod från kzl.io?', 'Det är en annan kod: din kostnadsfria testperiod med Premium är slut. Se [hur du löser ett problem med ett köp eller en testperiod](#purchase-and-trial).'],
        help: ['Fortfarande ingenting?', 'Skriv till mig. Välj alternativet för att rapportera ett problem på appens sida i Connect IQ-butiken och skriv vilken klocka du har.']
      }
    }
  },
  'which-data-field': {
    title: 'Vilket datafält ska jag använda?',
    has: 'Vad vart och ett är bra för, sida vid sida',
    intro: 'Utgå från vad du vill veta under aktiviteten. Alla fungerar i allt som mäter distans, inte bara löpning.',
    free: 'Gratis',
    when: 'Använd det när',
    how: 'Så använder du det',
    groups: {
      finish: 'När går jag i mål?',
      pace: 'Hur snabb behöver jag vara?',
      fans: 'Kan andra följa mig?'
    },
    apps: {
      'live-time-predictor': ['Din sluttid på upp till 5 distanser på samma gång, om du håller ditt snittempo.', 'du inte har något tidsmål utan bara vill se vart dagens tempo tar dig.'],
      'live-predictor-premium': ['Samma sak, och även hur långt du kommer på en viss tid. Det kan visa hastighet och ditt tempo just nu.', 'ditt mål är en tid, till exempel ett 12-minuterstest eller en timmes cykling, eller om du vill ha de extra möjligheterna.'],
      pacer: ['En distans och ett tidsmål. Det visar vilket tempo du behöver hålla härifrån och hur långt före eller efter du ligger.', 'du har ett enda mål: att gå i mål på en viss tid.'],
      'split-pacer-pro': ['Ett slutmål och upp till 4 delmål på vägen, vart och ett med sin egen tid eller sitt eget tempo.', 'ditt tempo ändras längs vägen, till exempel på en kuperad bana, eller du har en plan för varje del.'],
      'live-pace-speed-calculator': ['Upp till 5 mål sida vid sida, med tempot som vart och ett kräver. Du ser direkt vilka du är tillräckligt snabb för.', 'du har mer än ett mål i sikte, till exempel en säker tid och en drömtid.'],
      tracker: ['En webbsida där alla som har din kod ser din distans, din tid och ditt tempo, uppdaterat var 5:e minut.', 'familj och vänner vill följa din aktivitet på avstånd.']
    },
    notes: { finish: 'Live Predictor Premium gör allt som Live Time Predictor gör, så du behöver bara ett av de två.' }
  },
  settings: {
    title: 'Vad varje inställning gör',
    intro: 'Öppna {name} i Connect IQ-appen på telefonen och tryck på <b>Inställningar</b>. Här står de i samma ordning, med värdet som var och en har från början. En ändring gäller från och med nästa gång du öppnar aktiviteten på klockan.',
    faceIntro: 'Öppna {name} i Connect IQ-appen på telefonen och tryck på <b>Inställningar</b>. På de flesta klockor kan du också ändra dem direkt där: håll MENU nedtryckt, välj <b>{face}</b>, tryck på START och sedan på <b>{customize}</b>. Här står de i samma ordning, med värdet som var och en har från början.',
    on: 'På',
    off: 'Av',
    upTo: { 3: 'Samma för 2 och 3.', 4: 'Samma för 2, 3 och 4.', 5: 'Samma för 2, 3, 4 och 5.' },
    drink: 'Drick',
    same: {
      unit: 'Hur klockan visar hur snabb du är.',
      invert: 'Svart på vitt i stället för vitt på svart.',
      heart: 'En färgad båge runt skärmen, med din puls och vilken zon den ligger i. Bara runda färgskärmar har den.',
      window: 'Ditt tempo just nu är genomsnittet av de senaste sekunderna, och här väljer du hur många. Fler sekunder gör det jämnare, färre får det att reagera snabbare.',
      rotate: 'Bra när du har fler mål än vad som får plats på skärmen. När du har klarat alla du ser lämnar det första plats åt nästa på din lista.',
      count: 'Hur många du ser samtidigt. Med färre blir siffrorna större.',
      alert: 'Klockan vibrerar och visar ett meddelande med jämna mellanrum, till exempel för att påminna dig om att dricka. Du kan ha upp till 3.',
      message: 'Det som står i påminnelsen. Det visas bredvid ordet {time}, så håll det kort.',
      each: 'Om nästa siffra är minuter eller meter.',
      every: 'Hur ofta påminnelsen kommer tillbaka. I minuter är 15 var 15:e minut. I meter är 5000 var 5:e km.',
      lasts: 'Hur många sekunder meddelandet ligger kvar på skärmen.'
    },
    pacer: {
      distance: 'Hur långt du ska, i meter. 10 km är 10000.',
      time: 'Ditt tidsmål. För 50 minuter är det 0, 50 och 0.',
      swap: 'Ditt snittempo och ditt tempo just nu växlar på skärmen. Här väljer du hur många sekunder vart och ett visas.',
      summary: 'När du sparar aktiviteten sparar Garmin Connect även ditt mål, din sluttid och ditt snittempo.',
      laps: 'Bra när klockan och skyltarna längs banan inte stämmer överens. Tryck på Lap-knappen när du passerar en skylt, så avrundas distansen upp till nästa hela varv. Stäng av automatiska varv i aktiviteten, annars gör de samma sak.',
      near: 'När även den här är på avrundar Lap-knappen till närmaste hela varv, uppåt eller nedåt. Det hjälper när klockans distans ligger lite före skyltarna.',
      lap: 'Hur långt det är mellan skyltarna. 1000 är en varje kilometer.',
      countdown: 'Visar hur lång tid det är kvar till ditt tidsmål, i stället för distansen som är kvar.',
      note: 'Vissa klockor har färre inställningar. De äldsta har bara distansen och tiden.'
    },
    'split-pacer-pro': {
      distance: 'Hur långt du ska, i meter. 10 km är 10000.',
      usePace: 'Hur du anger slutmålet. Av: tiden nedan gäller. På: tempot gäller.',
      time: 'Din sluttid, när målet är en tid. För 50 minuter är det 0, 50 och 0.',
      pace: 'Ditt snittempo per kilometer från start till mål, när målet är ett tempo.',
      count: 'Hur många delmål du vill ha på vägen till målet. Med 0 finns bara slutmålet. Vissa klockor klarar högst 2.',
      split: 'Hur långt från starten delmålet ligger, i meter. Lägg det närmaste först.',
      splitUsePace: 'Hur du anger det här delmålet. Av: det är en tid. På: det är ett tempo.',
      splitGoal: 'När du vill vara där, alltid räknat från starten: en tid eller ett snittempo. Bara det du valde ovanför gäller.'
    },
    'live-time-predictor': {
      record: 'Garmin Connect sparar ett diagram över varje prognos, från start till mål. Slå på det här för att bara spara dina sluttider.',
      distance: 'Vid vilken distans du vill veta din sluttid, i meter. 10 km är 10000. Använder du inte alla 5? Låt de andra vara som de är.',
      rotate: 'Bra när du har fler distanser än vad som får plats på skärmen. När du har klarat alla du ser lämnar den första plats åt nästa på din lista.'
    },
    tracker: {
      id: 'Koden som du delar, samma som du ser på klockan. Står det <b>undefined</b> öppnar du en aktivitet med Tracker en gång och kommer tillbaka hit.',
      newId: 'Din nästa aktivitet får ett nytt Track ID. Sedan stängs inställningen av av sig själv, så du behåller det nya.'
    },
    'live-predictor-premium': {
      record: 'Garmin Connect sparar ett diagram över varje prognos, från start till mål. Slå på det här för att bara spara dina slutresultat.',
      useTime: 'Vad det här målet är. Av: det är en distans, och du ser när du är framme. På: det är en tid, och du ser hur långt du kommer.',
      distance: 'Målet, när det är en distans. Det anges i meter, så 10 km är 10000.',
      time: 'Målet, när det är en tid. För en halvtimme är det 0, 30 och 0.',
      window: 'Ditt tempo just nu är genomsnittet av de senaste sekunderna, och här väljer du hur många. Det avgör om ditt tempo blir grönt eller rött. Fler sekunder gör det jämnare, färre får det att reagera snabbare.',
      after: 'Hur många sekunder det dröjer innan diagrammen i Garmin Connect börjar. Från början är det 10 eller 60, beroende på vilken knapp du använde till butiken.',
      mode: 'Vad du ser som ditt tempo: ditt genomsnitt ({avg}), ditt tempo just nu ({now}) eller båda växelvis.',
      swap: 'När båda visas växelvis, hur många sekunder vart och ett visas.',
      noTotal: 'Garmin Connect sparar också ett diagram med din tid och distans tillsammans. Slå på det här för att utelämna det.',
      nothing: 'Ingenting skickas till Garmin Connect. På klockan fungerar allt som vanligt.',
      note: 'Vissa klockor har färre inställningar: upp till 3 mål och inga påminnelser.'
    },
    'football-matches': {
      code: 'Koden som klockan visade första gången. Med den kan du byta lag när du vill, på {page}. Själva koden går inte att ändra.',
      competition: 'Ligan eller cupen, både för nästa match och för den som spelas nu.',
      venue: 'Arenan för nästa match, när den är känd.',
      kickoff: 'När din nästa match börjar.',
      teams: 'Lagens fullständiga namn. Stäng av det för att se deras tre bokstäver.',
      seconds: 'Visar sekunderna bredvid klockslaget, så länge du tittar på klockan.',
      format: 'Följ det som klockan använder, eller visa alltid 24 timmar eller AM och PM.',
      previous: 'Det senaste resultatet ligger kvar på skärmen, ovanför nästa match.',
      sides: 'De två siffrorna under datumet. Välj steg, kalorier, väder, nästa hög- eller lågvatten och annat. Listan beror på vad din klocka mäter.',
      note: 'Mindre skärmar har mindre plats, så vissa klockor har inte de fullständiga namnen eller den förra matchen.'
    },
    'route-silhouette': {
      title: 'Vad varje inställning i gratisversionen gör',
      premium: 'Här finns inget att ställa in. Det är adressen till Premiumversionen i butiken.',
      seconds: 'Visar sekunderna bredvid klockslaget, så länge du tittar på klockan.',
      background: 'Färgen bakom allt.',
      numbers: 'Färgen på klockslaget, datumet och siffrorna.',
      route: 'Färgen på ruttens form.',
      units: 'Om distansen, tempot och hastigheten visas i kilometer eller miles.',
      show: 'Vilken av dem du ser bredvid aktivitetens tid.'
    },
    'premium-route-silhouette': {
      title: 'Vad varje inställning i Premium gör',
      layout: 'Hur skärmen är upplagd.',
      activity: 'Vilken aktivitet du ser. Alltid den senaste, den som finns där nu eller en som du väljer med en länk.',
      link: 'Adressen till aktiviteten du har valt, för alternativet ovan. Klistra in länken till en av dina egna Strava-aktiviteter. Det går bara på telefonen.',
      fields: 'Vad varje siffra bredvid rutten visar. Det kan handla om aktiviteten, som distans, tempo och tid, eller om din dag, som steg, puls och nästa hög- eller lågvatten.',
      bottom: 'De tre siffrorna längst ner, från samma lista. Välj <b>{none}</b> för att utelämna en av dem.',
      separators: 'De tunna linjerna mellan skärmens delar.',
      show: 'Vilken av dem du ser där det står <b>{paceSpeed}</b>.',
      seconds: 'Visar sekunderna bredvid klockslaget, så länge du tittar på klockan.',
      always: 'Vad som ligger kvar när skärmen tonas ned, på klockor där skärmen alltid är på. Klockslaget syns alltid.',
      route: 'Färgen på ruttens form.',
      numbers: 'Färgen på klockslaget och siffrorna.',
      labels: 'Färgen på de små orden, som {body}, och på enheterna.',
      accent: 'Färgen på detaljerna, till exempel datumet.',
      low: 'För klockor utan AMOLED-skärm. När du inte tittar på klockan kan du behålla hela urtavlan eller bara rutten och klockslaget.',
      background: 'Bilden bakom allt. De som börjar med Auto växlar mellan dag och natt med solen.',
      note: 'Vissa klockor har färre inställningar. Bilderna kräver till exempel en klocka med mer minne.'
    },
    'live-pace-speed-calculator': {
      count: 'Hur många mål du ser samtidigt. Med färre blir siffrorna större. Från början är det 3 eller 5, beroende på vilken knapp du använde till butiken.',
      goal: 'Ett mål är en distans i meter och tiden du vill klara den på.',
      rotate: 'Bra när du har fler mål än vad som får plats på skärmen. När du är klar med alla du ser lämnar det första plats åt nästa på din lista.',
      window: 'Ditt tempo just nu är genomsnittet av de senaste sekunderna, och här väljer du hur många. Det avgör om ett mål blir vitt eller rött. Fler sekunder gör det jämnare, färre får det att reagera snabbare.',
      swap: 'Hur många sekunder var och en visas när två växlar: ditt snittempo och ditt tempo just nu eller ett måls distans och tid.'
    }
  }
};
