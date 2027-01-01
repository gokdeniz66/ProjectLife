import type { EventTexts } from '../../../types';

export const shadow: EventTexts = {
  envelope: { t: 'De envelop van {{c}}', d: '{{c}} schuift een envelop onder een krant door. Je ziet het hoekje van een bankbiljet. {{amt}}. "Alleen een garage een weekje uitlenen. Niet vragen waarvoor."', c: {
    take: ['De krant oppakken.', 'De garage is een week lang verboden terrein in je eigen leven. Daarna is hij leeg, en jij rijker.'],
    ask: ['"Voor anderhalf keer zoveel."', '{{c}} fluit tussen {{c_his}} tanden en legt er iets bij.', '{{c}} pakt de krant terug. "Je wordt duur."'],
    no: ['De krant terugschuiven.', '"Je bent veranderd," zegt {{c}}. Je hoopt het.'] } },
  fake_art: { t: 'Een onbekend meesterwerk', d: '{{c}} trekt een laken van een schilderij. Het is prachtig. Het is ook van vorige maand. "Er is een koper die heel graag wil geloven," zegt {{c_he}}.', c: {
    sell: ['Meespelen als expert.', 'Je praat twintig minuten over de lichtval. Je bijna-tranen zijn echt. De koper ook.', 'De koper ruikt aan het doek. "Acryl," zegt ze. "In 1743. Knap."'],
    keep: ['Het schilderij zelf ophangen.', 'Het hangt boven je bank. Iedereen vindt het prachtig en niemand vraagt iets.'],
    expert: ['Alleen de lijst verkopen.', 'De lijst blijkt echt te zijn. {{c}} lacht tot {{c_he}} moet zitten.'] } },
  rival_drink: { t: 'Dezelfde bar', d: 'Je hebt net besteld als de deur opengaat. {{r}}, van de andere kant. De barman haalt heel rustig de glazen van de toog. Er is één kruk vrij, naast jou.', c: {
    sit: ['De kruk naar achteren schuiven.', 'Jullie praten over jullie moeders. Er wordt niets besloten en er verandert iets.', 'Het gesprek gaat goed tot iemand een naam noemt. Dan gaat het heel snel.'],
    leave: ['Afrekenen en gaan.', 'De hele straat weet het voor je thuis bent.'],
    pay: ['{{r_his}} drankje betalen en vertrekken.', 'Aan de deur kijk je om. {{r}} tilt het glas een centimeter op.'] } },
  young_recruit: { t: 'Zestien, zegt {{n_he}}', d: '{{n}} staat al drie dagen op de hoek te wachten tot iemand kijkt. {{n_He}} heeft te grote schoenen en een antwoord op alles. "Ik kan alles. Echt alles. Geef me een kans."', c: {
    send: ['{{n_him}} geld geven en naar school sturen.', '"Als ik je hier nog eens zie, heb je een probleem." {{n}} kijkt alsof je {{n_him}} iets hebt afgepakt. Dat heb je ook.'],
    use: ['{{n_him}} een klusje geven.', '{{n}} doet het perfect. {{n_He}} doet alles perfect, en dat maakt je misselijk.'],
    scare: ['{{n_him}} bang maken.', 'Je zegt niets, je gaat alleen heel dichtbij staan. De volgende dag is de hoek leeg.'] } },
  recruit_later: { t: 'Op de hoek, jaren later', d: 'Een bestelbusje stopt. "Loodgietersbedrijf {{n}}", staat erop. Iemand met goede schoenen stapt uit en kijkt je lang aan. "U heeft me ooit weggestuurd. Ik was woedend."', c: {
    coffee: ['Vragen of er tijd is voor koffie.', '{{n}} laat foto\'s van twee kinderen zien. Van alles wat je ooit deed, is dit misschien het beste.'],
    hide: ['Knikken en doorlopen.', '"Dank u!" roept {{n}} je na. Je steekt je hand op zonder om te kijken, want je gezicht doet raar.'] } },
  recruit_falls: { t: 'Bloemen bij de hoek', d: 'Er liggen bloemen op de hoek waar {{n}} altijd stond, en een paar te grote schoenen. Het was een klusje. Het was jouw klusje.', c: {
    visit: ['Naar de moeder gaan.', 'Ze weet precies wie je bent. Ze laat je toch binnen. Je zult nooit vergeten wat ze zei, en het was zacht.'],
    money: ['Anoniem geld sturen.', 'Het komt ongeopend terug.'],
    business: ['"Zo gaat dat."', 'Je zegt het hardop. Je mensen knikken. \'s Nachts tel je schoenen.'] } },
  crown: { t: 'De stoel aan het hoofd', d: 'De baas wordt oud en vergeetachtig. Gisteren noemde hij je bij de naam van zijn dode broer. {{c}} buigt zich naar je toe: "Ze wachten allemaal tot iemand iets doet. Ze kijken naar jou."', c: {
    take: ['Gaan zitten.', 'Je zegt niets. Je schuift alleen de stoel naar achteren en gaat zitten. Eén voor één doen ze hun pet af.', 'Je was niet de enige met dat plan. Je wordt wakker op een parkeerplaats in een andere stad.'],
    loyal: ['Achter de oude man gaan staan.', 'Hij legt zijn hand op de jouwe. Hij weet het dus nog wel. Alles.'],
    out: ['Gebruikmaken van de verwarring en gaan.', 'Terwijl iedereen naar de stoel kijkt, kijk jij naar de deur.'] } },
  double_life: { t: 'Bloed op een manchet', d: '{{p}} staat bij de wasmachine met jouw overhemd. Er zit een vlek op die niet van wijn is. "Je zei dat je op kantoor was," zegt {{p_he}}. "Je hebt geen kantoor."', c: {
    truth: ['Alles vertellen.', '{{p}} gaat op de rand van het bad zitten en luistert tot het water koud is. "Goed," zegt {{p_he}}. "Dan weten we dat."', '{{p}} doet een stap achteruit. Maar één stap. Je voelt hem jarenlang.'],
    lie: ['"Het is verf."', '{{p}} draait de machine aan op negentig graden en vraagt niets meer. Dat is niet hetzelfde als geloven.'],
    promise: ['Beloven dat je stopt.', '"Wanneer?" vraagt {{p}}. Je noemt een datum. {{p}} schrijft hem op de kalender, in potlood.'] } },
  promise_due: { t: 'De datum op de kalender', d: 'Hij staat er nog, in potlood. Vandaag. {{p}} zegt niets en zet twee koppen koffie neer in plaats van één.', c: {
    keep: ['Je belofte houden.', '{{p}} gumt de datum uit en schrijft er met pen "vrij" overheen.'],
    more: ['"Nog één jaar."', '{{p}} gumt de datum uit. Er komt niets voor in de plaats.'] } },
  kid_finds: { t: 'Onder de reservewielen', d: '{{k}} zocht de pomp in de garage. Nu staat {{k_he}} daar met een tas vol bankbiljetten en een gezicht dat ineens tien jaar ouder is.', c: {
    truth: ['De waarheid vertellen.', '{{k}} stelt vier vragen. Op de vierde heb je geen antwoord.'],
    lie: ['"Dat is van iemand anders."', '{{k}} zet de tas terug op precies dezelfde plek. {{k_He}} heeft het liegen van jou.'],
    stop: ['"Dit was de laatste keer. Ik zweer het."', '"Zweer op iets echts," zegt {{k}}. Je zweert op {{k_him}}. Nu moet je wel.'] } },
  detective: { t: 'Rechercheur {{d}}', d: 'In het park gaat iemand naast je zitten en voert de eenden. "{{d}}," zegt {{d_he}}. "Recherche. Ik volg u al twee jaar. U bent eigenlijk best aardig. Dat maakt het zo jammer."', c: {
    chat: ['Mee eenden voeren.', 'Jullie spelen een uur lang schaak zonder bord. Jij geeft niets weg. {{d}} glimlacht erom.', 'Je vertelt niets. Dat denk je. {{d}} schrijft één woord op.'],
    deal: ['Iets aanbieden in ruil voor rust.', 'Jullie ontmoeten elkaar voortaan op dinsdag. Niemand mag dit weten. Niemand.'],
    cold: ['Opstaan en weglopen.', '"Tot snel!" roept {{d}}. De eenden ook, op hun manier.'] } },
  informant_risk: { t: 'De verkeerde dinsdag', d: 'Je komt binnen en het gesprek stopt. {{c}} schuift een foto over tafel. Het park. De eenden. Jij, en iemand met een lange jas. "Leg eens uit."', c: {
    bluff: ['Lachen. Hard.', '"Die? Die probeert me al jaren om te praten. Laat maar dromen." Het blijft één seconde te lang stil. Dan lacht iedereen.', 'Je lacht. Niemand lacht mee.'],
    flee: ['De achterdeur. Nu. Niet terugkijken.', 'Een trein, een andere naam op de bel. Je leven past in een rugzak. Het is jouw leven.'] } },
  luxury_police: { t: 'De showroom', d: 'Hij is zwart en laag en hij ruikt naar winnen. Je kunt hem contant betalen. Dat is precies het probleem. De verkoper vraagt niets, en dat zegt alles.', c: {
    buy: ['Kopen.', 'De hele buurt ziet je. De hele buurt. Ook de man in de grijze auto.'],
    quiet: ['Doorlopen en de bus nemen.', 'In de bus weet niemand wat je waard bent. Dat is in jouw vak het hoogste compliment.'],
    mother: ['Er een dak van laten maken voor je ouders.', 'Ze vragen hoe je dat betaalt. Je zegt: overuren. Ze knikken en kijken naar de grond, en dan naar het dak.'] } },
  wounded: { t: 'Achterbank', d: '{{c}} ligt op je achterbank en praat steeds zachter. De bekleding wordt donker. Het ziekenhuis is zes minuten rijden. In ziekenhuizen stellen ze vragen.', c: {
    hospital: ['Naar het ziekenhuis, en blijven.', 'Je zit vier uur op een plastic stoel en beantwoordt vragen. {{c}} haalt het. {{c_He}} weet wie er zat.'],
    vet: ['Naar een dierenarts die je iets schuldig is.', 'Ze zweert, ze hecht, ze wil je nooit meer zien. {{c}} blaft de hele terugweg van opluchting.', 'Ze doet wat ze kan. Om vijf uur doet ze het licht uit en legt een hand op je schouder.'],
    leave: ['Stoppen bij een bushalte.', 'Je rijdt weg. Je kijkt één keer in de spiegel. Dat was één keer te veel.'] } },
  tax_of_street: { t: 'De bakker betaalt niet', d: 'De bakker legt zijn handen op de toonbank. Er zit meel op. "Ik heb het niet deze maand. Mijn vrouw is ziek." Achter je wachten twee van je mannen.', c: {
    collect: ['"Dan volgende week dubbel."', 'Hij knikt. Hij geeft je een brood mee, uit gewoonte. Je gooit het weg.'],
    skip: ['Een brood kopen en betalen.', 'Je mannen zeggen niets tot in de auto, en daarna ook niet. De bakker zet voortaan altijd iets voor je apart.'],
    protect: ['De medicijnen regelen.', 'Binnen een week weet de hele straat het. Angst is duur, dankbaarheid blijft langer.'] } },
  hit_attempt: { t: 'Een auto die te langzaam rijdt', d: 'Je staat op de stoep met een ijsje. De auto rijdt te langzaam en het raam gaat omlaag. Alles wordt heel scherp: de kleur van het ijs, de lach van iemand naast je.', c: {
    duck: ['Plat op de grond.', 'Glas, alarmen, stilte. Je voelt overal. Alles zit er nog. Het ijsje niet.', 'Je hoorde niets. Je voelde alleen een duw. Het plafond van een ambulance heeft vierenzestig gaatjes.'],
    shield: ['Voor degene naast je gaan staan.', 'Je wordt wakker met een vol ziekenhuis op de gang. Ze willen allemaal even je hand vasthouden.'] } },
  empire_lonely: { t: 'Uitzicht op alles', d: 'Vanaf hier zie je elke straat die van jou is. De lichtjes, de haven, de snelweg. Je telefoon ligt op tafel. Er is niemand die je gewoon kunt bellen.', c: {
    legit: ['Langzaam alles legaal maken.', 'Advocaten, stempels, bloemenwinkels. Je wordt de saaiste baas van het land. Het is heerlijk.'],
    more: ['Nog één stuk van de stad.', 'Het lichtje aan de overkant is nu ook van jou. Het schijnt precies hetzelfde.'],
    call: ['Toch iemand bellen. Familie.', 'Hij gaat lang over. "Ben jij het echt?" Je praat tot de lichtjes uitgaan.'] } },
  old_associate: { t: 'Een stem van toen', d: 'Je hebt een hypotheek, een heg en een abonnement op de krant. Dan belt {{c}}, na jaren stilte. "Ik weet dat je eruit bent. Ik heb je nog één keer nodig."', c: {
    meet: ['Gaan.', 'Het was alsof je een oude jas aantrok. Hij paste nog. Dat is precies waar je bang voor was.'],
    refuse: ['"Bel me nooit meer."', 'Je hangt op, gaat naar buiten en knipt de heg. Scheef, want je handen trillen.'],
    police: ['De politie waarschuwen.', 'Het is het juiste. Je laat die week het licht op de gang aan.'],
    ask: ['"Waarvoor?"', 'Het is lang stil. Dan hoor je iets wat je van {{c}} nog nooit hebt gehoord.'] } },
  old_associate_truth: { t: 'Geen klus', d: '{{c}} huilt. Het is geen klus. Het is een dochter, een ziekenhuis, een rekening en niemand anders om te bellen. "Ik weet dat ik niets te vragen heb."', c: {
    help: ['Betalen.', 'In de hal van het ziekenhuis geven jullie elkaar een hand. {{c_His}} dochter vraagt wie je bent. "Een goed mens," zegt {{c}}.'],
    drive: ['Er elke week naartoe rijden.', 'Jullie zwijgen in de auto, veertig kilometer heen, veertig terug. Het is het beste gesprek dat jullie ooit hadden.'],
    no: ['"Ik kan dit niet."', '"Begrijp ik," zegt {{c}}. Je hoort dat het waar is.'] } },
  snitch_revenge: { t: 'Voetstappen', d: 'Ze lopen al drie straten achter je, precies in jouw tempo. Je wist dat deze avond zou komen. Je had gehoopt op later.', c: {
    run: ['Rennen.', 'Een supermarkt, een magazijn, een bus die net wegrijdt. De chauffeur kijkt in de spiegel en geeft gas.', 'De straat loopt dood. Je had hier moeten opgroeien om dat te weten.'],
    talk: ['Je omdraaien.', '"Ik was ook ooit twintig en bang," zeg je. Het mes gaat weer dicht. Waarom weet je niet. Je vraagt het niet.', 'Je draait je om. Hij had niet verwacht dat te moeten zien. Hij doet het toch.'],
    police: ['Een politiebureau binnenlopen.', 'Je krijgt een kamer, een ander slot en een folder. De voetstappen blijven nog een tijdje in je hoofd.'] } },
  past_at_work: { t: 'Zoekresultaat één', d: '{{b}} heeft je naam opgezocht. Het staat op {{b_his}} scherm, met foto. Je jaren van toen. "Dit staat niet op je cv," zegt {{b_he}}.', c: {
    admit: ['"Klopt. Vraag maar."', '{{b}} vraagt. Een uur lang. Dan: "Mijn broer heeft ook gezeten. Hij kreeg nooit een kans." {{b_He}} sluit het scherm.', '"Ik waardeer het," zegt {{b}}. "Maar de klanten." Je pakt je jas.'],
    deny: ['"Dat is iemand anders."', '{{b}} kijkt naar de foto, naar jou, en besluit het te geloven.', '{{b}} draait het scherm naar je toe. Het is een heel duidelijke foto.'] } },
  victim_letter: { t: 'Een brief zonder dreigement', d: 'Het is het handschrift van iemand die lang over elk woord heeft nagedacht. "U heeft mij iets afgenomen. Ik wil geen geld. Ik wil weten waarom."', c: {
    meet: ['Afspreken. Aankijken.', 'Een kale kamer, een bemiddelaar, twee glazen water. Je zegt waarom. Het is geen goede reden. Ze knikt. "Dank u. Nu kan ik stoppen met raden."'],
    write: ['Terugschrijven.', 'Je hebt er zestien versies voor nodig. Je gebruikt het woord "ik" vaker dan je zou willen.'],
    burn: ['De brief verbranden.', 'De zinnen branden. Je kende ze al uit je hoofd.'] } },
  youth_talk: { t: 'Klas 3B', d: 'Achtentwintig paar ogen. Een ervan kijkt precies zoals jij toen keek: verveeld, slim en boos. De docent zegt: "Dit is iemand die echt weet hoe het is."', c: {
    tell: ['Het hele verhaal vertellen.', 'Ook wat het kostte. Vooral wat het kostte. Na afloop blijft die ene zitten tot iedereen weg is.'],
    soft: ['Een nette versie.', 'Ze klappen beleefd. Die ene kijkt weer uit het raam.'],
    no: ['Op het laatste moment afzeggen.', 'Je zit in de auto op het schoolplein tot de bel gaat.'] } },
  second_chance_boss: { t: 'Iemand die niet naar je verleden vraagt', d: 'Je hebt veertig brieven geschreven. {{b}} heeft een aannemersbedrijf en handen als schoppen. "Ik heb ook gezeten," zegt {{b_he}}. "Maandag, zes uur. Kom je te laat, dan hoef je niet meer te komen."', c: {
    yes: ['Er om half zes staan.', '{{b}} kijkt op {{b_his}} horloge, zegt niets, en gooit je een helm toe.'],
    test: ['Zeggen dat je meer kunt dan sjouwen.', '"Bewijs maar." Je leest een bouwtekening sneller dan de opzichter. Je slaat een trede over.', '"Iedereen begint met sjouwen," zegt {{b}}. "Ook ik." De deur gaat weer dicht.'],
    no: ['"Ik red mezelf wel."', '"Dat zei ik ook," zegt {{b}}, en geeft je toch een kaartje.'] } },
  pr_first_night: { t: 'De eerste nacht', d: 'De deur maakt een geluid dat je nooit meer vergeet. In het bovenste bed ligt {{i}}. "Regel één," zegt een stem in het donker. "Iedereen doet hier alsof hij slaapt."', c: {
    talk: ['"Wat is regel twee?"', '"Dat is er maar één," zegt {{i}}. Jullie praten tot het ochtendgeluid.'],
    silent: ['Zwijgen en luisteren.', 'Je leert de geluiden. Sleutels, water, iemand die fluit. Je slaapt niet.'],
    cry: ['Huilen in je kussen.', 'Boven je hangt na een tijdje een hand naar beneden met een zakdoek. Niemand zegt er ooit iets over.'] } },
  pr_table: { t: 'De verkeerde tafel', d: 'Je dienblad, je soep, één vrije plek. De hele eetzaal wordt iets stiller. Nu pas zie je dat die plek niet vrij is, maar leeg. Dat is iets anders.', c: {
    sit: ['Toch gaan zitten.', 'Je eet je soep. Hij is verschrikkelijk. "Hij is verschrikkelijk," zeg je. Iemand grinnikt. Je hebt een tafel.', 'De soep belandt eerst op je schoot, en daarna jij op de grond.'],
    alone: ['Staand bij de muur eten.', 'Het kan. Je rug is veilig en je soep is koud.'],
    kitchen: ['Je aanmelden voor de keuken.', 'Nu heb je altijd een plek, een mes van plastic en de macht over de porties.'] } },
  pr_visit: { t: 'Bezoekuur', d: 'Achter het glas zit {{o}} met nette kleren aan en een plastic tasje op schoot. {{o_He}} heeft duidelijk in de bus geoefend wat {{o_he}} wilde zeggen en is het nu kwijt.', c: {
    smile: ['Zeggen dat het goed gaat.', '{{o}} gelooft het niet en is je er dankbaar voor.'],
    honest: ['Eerlijk zijn.', 'Jullie leggen allebei een hand tegen het glas. Het is een cliché tot je het zelf doet.'],
    refuse: ['Weigeren te komen.', 'De bewaker zegt dat {{o_he}} het hele uur is blijven zitten.'] } },
  pr_debt: { t: 'Iets in een sok', d: '{{i}} duwt je een sok in de handen. Zwaar. "Celinspectie over drie minuten. Hou dit voor me. Alsjeblieft." Je hoort de eerste deur al opengaan.', c: {
    hide: ['Het verstoppen.', 'Ze zoeken overal behalve waar je kijkt. {{i}} zegt later: "Jij hebt nu iemand, hier."'],
    guard: ['Het aan de bewaker geven.', 'Je krijgt een streepje achter je naam. Je eet een maand lang alleen.'],
    pay: ['Het doorspoelen en {{i_his}} schuld betalen.', '{{i}} is eerst woedend, dan stil, dan voor het eerst in jaren zonder angst.'] } },
  pr_library: { t: 'Kar met boeken', d: 'De bibliotheek is een kar met een piepend wiel. {{m}} duwt hem al negentien jaar. "Ik heb hier nog nooit iemand een slecht boek gegeven," zegt {{m_he}}. "Wat zoek je?"', c: {
    law: ['"Iets over de wet."', 'Je leest je eigen zaak terug en begrijpt hem voor het eerst. Je schrijft brieven voor de halve gang.'],
    poems: ['"Iets om hier niet te zijn."', '{{m}} geeft je gedichten. Je lacht erom. In maart kun je er zes uit je hoofd.'],
    warm: ['"Het is hier gewoon warm."', '{{m}} knikt en legt toch een boek naast je neer. Je leest de achterkant. Dan de voorkant.'] } },
  pr_fight: { t: 'Op de luchtplaats', d: '{{r}} blokkeert het zonnige hoekje. "Dit is van mij," zegt {{r_he}}. Iedereen schuift een stap achteruit en vormt, heel toevallig, een kring.', c: {
    hit: ['Als eerste slaan.', 'Het duurt vier seconden. De isoleercel duurt vier dagen. Het hoekje is van jou.', 'Je ziet de lucht. Die is vandaag heel blauw.'],
    word: ['"Hoe laat is hij van jou? Dan neem ik de rest."', '{{r}} knippert. "Tot drie." Jullie hebben een rooster. Het is het eerste rooster van de luchtplaats.', 'Het was een goed grapje. {{r}} houdt niet van grapjes.'],
    walk: ['In de schaduw gaan staan.', 'Het is er koud. Je denkt aan een datum.'] } },
  pr_escape: { t: 'Drie tikken', d: 'Drie tikken op de buis. {{i}} fluistert: "Vannacht. De wasserij. Er is plek voor één erbij." Jaren van je leven staan aan de andere kant van een muur.', c: {
    go: ['Meegaan.', 'Kou, rennen, een veld zonder einde. Dan de zon, en nergens een muur. Je bent vrij, en nooit meer helemaal.', 'Het zoeklicht is heel wit. Ze tellen er twee jaar bij op.'],
    stay: ['"Ik zit mijn tijd uit."', 'Je hoort de sirene om vier uur. Je trekt de deken over je hoofd en telt schapen over muren.'],
    tell: ['Het melden.', 'Je krijgt een jaar terug. Je slaapt voortaan met je gezicht naar de deur.'] } },
  pr_funeral: { t: 'Een telefoon van vijf minuten', d: 'De maatschappelijk werker komt zelf naar je cel. Dat is nooit goed. "Uw {{o_rel}} is gevallen. Het gaat, maar..." Je hebt vijf minuten bellen per week. Je had ze al gebruikt.', c: {
    call: ['Smeken om vijf minuten extra.', '{{o}} neemt op en zegt als eerste: "Eet je wel?" Je houdt de hoorn vast tot hij piept.'],
    write: ['Een brief schrijven.', 'Zes kantjes, aan twee kanten. {{o}} laat hem voorlezen door de buurvrouw. Elke dag.'],
    nothing: ['Niets doen. Wat kun je hier?', 'Je kijkt naar de muur. De muur kijkt terug, zoals altijd.'] } },
  pr_dog: { t: 'Hond op de gang', d: 'Een proefproject: gedetineerden trainen afgekeurde honden tot hulphond. Ze brengen een bruine hond binnen die voor iedereen wegkruipt. Hij kruipt weg onder jouw bed.', c: {
    train: ['Op de grond gaan liggen en wachten.', 'Het duurt drie weken voor hij uit je hand eet. Negen maanden later doet hij het licht aan voor een jongen in een rolstoel. Je krijgt een foto.'],
    pass: ['"Ik kan niet voor iets zorgen."', 'Hij gaat naar de cel hiernaast. Je hoort hem \'s nachts dromen.'] } },
  pr_parole: { t: 'Drie mensen, één stempel', d: 'Een lange tafel. Je dossier ligt open op een bladzijde die je niet kunt lezen. "Vertel ons," zegt de voorzitter, "waarom wij u moeten geloven."', c: {
    regret: ['Over je spijt praten.', 'Je zegt niet wat ze willen horen. Je zegt wat waar is. Het stempel klinkt als een deur, de goede kant op.', '"We horen u," zegt de voorzitter. Het stempel is rood.'],
    plan: ['Een uitgewerkt plan op tafel leggen.', 'Een kamer, een opleiding, een telefoonnummer. "Dit is concreet," zegt iemand verrast.', '"Plannen hebben ze allemaal," zegt de linker, en klapt de map dicht.'],
    angry: ['"Geloof wat je wilt."', 'De gang applaudisseert als je terugkomt. Dat applaus duurt nog jaren.'] } },
  pr_offer: { t: 'Bescherming', d: '{{i}} gaat naast je zitten op de bank in de sportzaal. "Je bent alleen. Dat zien ze. Bij ons ben je niet alleen." Het is geen dreigement. Het klinkt alleen zo.', c: {
    join: ['"Goed."', 'Die avond ligt er een extra deken op je bed en een last op je schouders.'],
    no: ['"Ik ben hier om weg te gaan."', '{{i}} knikt langzaam. Er zit iets van jaloezie in.'],
    ally: ['"Vrienden, ja. Lid, nee."', 'Het is een smal pad. Je loopt het met je handen zichtbaar.', '"Zo werkt dat niet," zegt {{i}}. Dat blijkt de volgende dag.'] } },
  pr_window: { t: 'Een vierkant lucht', d: 'Als je op het bed gaat staan, zie je een vierkant lucht ter grootte van een boek. Vandaag trekt er een vliegtuig een streep doorheen.', c: {
    list: ['Een lijst maken van wat je straks gaat doen.', 'Nummer één: een deur openen. Van binnenuit.'],
    pushups: ['Opdrukken tot het licht uitgaat.', 'Honderd. Dan honderdtien. Je lichaam is het enige wat hier van jou is.'],
    sleep: ['Weer gaan liggen.', 'De streep verwaait.'] } },
  fugitive_night: { t: 'Je gezicht op tv', d: 'Een pension zonder naam. Op de televisie in de hoek kijkt je eigen gezicht je aan, met een telefoonnummer eronder. De vrouw achter de balie kijkt naar het scherm, en dan heel langzaam naar jou.', c: {
    surrender: ['Zelf het nummer bellen.', 'Ze sturen iemand met een thermoskan. "U klinkt moe," zegt hij. Je bent nog nooit zo moe geweest.'],
    border: ['De grens over, vannacht.', 'Een vissersboot, een andere naam, een andere taal. Je belt nooit naar huis. Dat is de prijs.', 'De boot was er. De politieboot ook.'] } },
};
