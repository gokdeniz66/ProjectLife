import type { EventTexts } from '../../../types';

const off = 'Je hangt op. Niemand weet ooit dat dit bijna gebeurd was.';
export const system: EventTexts = {
  sys_sibling_born: { t: 'Er is er nog een', d: 'In de wieg, in jouw oude dekentje, ligt iets kleins en roods. "Dit is {{b}}," zeggen ze. Iedereen kijkt naar jou om te zien wat je doet.', c: {
    hold: ['Vragen of je mag vasthouden.', 'Je zit heel stil met een kussen onder je arm. {{b}} grijpt je duim alsof het afgesproken is.'],
    return: ['Vragen wanneer het weer teruggaat.', 'Niet, blijkt. Je gaat buiten tegen een bal trappen.'],
    teach: ['Alvast uitleggen hoe het huis werkt.', 'De derde tree kraakt. De koekjes staan boven. {{b}} luistert met open mond.'] } },
  sys_after_school: { t: 'En nu?', d: 'Je bent achttien. Niemand belt meer om te vragen waar je bent. Op de keukentafel liggen folders, een oude rugzak en het telefoonnummer van iemand die nog personeel zoekt.', c: {
    university: ['Naar het hoger onderwijs.', 'Je vult formulieren in tot je naam nergens meer op slaat.'],
    vocational: ['Een vak leren.', 'Iets maken, iets repareren, iemand helpen. Je wilt dingen kunnen.'],
    retry: ['Alsnog je diploma halen, \'s avonds.', 'Je zit in de klas naast een oma en een taxichauffeur. Niemand vraagt waarom je hier bent.'],
    work: ['Meteen aan het werk.', 'Je eerste volle maandsalaris. Je kijkt drie keer of het echt van jou is.'],
    gap: ['Eerst een jaar weg.', 'Een eenrichtingsticket, een tentje en een lening. Je komt terug met een andere blik en zand in alles.'] } },
  sys_pick_study: { t: 'De keuze', d: 'De inschrijving sluit om middernacht. Het is kwart voor. De cursor knippert achter "Opleiding".', c: {
    ba_business: ['Bedrijfskunde.', 'In het eerste college zeggen ze dat een op de tien ooit directeur wordt. Iedereen kijkt om zich heen.'],
    ba_tech: ['Informatica.', 'De eerste week snap je niets. De tweede week wil je nooit meer iets anders.'],
    ba_arts: ['De kunstacademie.', 'Iedereen draagt zwart. Jij ook, na drie weken.'],
    ba_education: ['De lerarenopleiding.', 'Je staat voor dertig gezichten en vergeet je eigen naam. Het is heerlijk.'],
    law: ['Rechten.', 'De boeken kosten meer dan je fiets en wegen net zoveel.'],
    medicine: ['Geneeskunde.', 'Op dag drie sta je naast een snijtafel. De helft gaat even naar buiten. Jij blijft staan.'] } },
  sys_pick_trade: { t: 'Een vak', d: 'Drie open dagen, drie lokalen. In het ene ruikt het naar hout, in het andere naar ontsmettingsmiddel, in het derde zoemt iets.', c: {
    voc_trades: ['De bouw.', 'Aan het eind van de week staat er een muur die er maandag nog niet stond.'],
    voc_care: ['De zorg.', 'Je eerste patiënt knijpt in je hand en noemt je dokter. Je verbetert haar niet.'],
    voc_it: ['ICT.', 'Je zet hem uit en weer aan. Het blijkt een echt antwoord te zijn.'] } },
  sys_study_trouble: { t: 'Een gesprek met de studiebegeleider', d: 'Op haar scherm staan jouw cijfers voor {{program}}, in een kleur die ze zelf gekozen heeft. Rood. "Dit gaat zo niet," zegt ze vriendelijk.', c: {
    fight: ['Alles op alles zetten.', 'Je woont drie maanden in de bibliotheek. De schoonmaker groet je bij je voornaam. Je haalt het.', 'Je haalt het niet. De brief is twee zinnen lang.'],
    help: ['Bijles nemen.', 'Iemand legt het uit alsof het simpel is, en ineens is het dat ook.'],
    quit: ['Stoppen.', 'Je levert je pasje in en staat op een dinsdagochtend buiten, in de zon, met niets.'] } },
  sys_field_offer: { t: 'Waar je het voor deed', d: 'De inkt op je diploma is nog niet droog als de telefoon gaat. Ze zoeken iemand met precies jouw opleiding. Functie: {{job}}. Salaris: {{amt}} per jaar.', c: {
    take: ['Ja zeggen.', 'De eerste ochtend sta je een kwartier te vroeg voor de deur. Op een bordje staat jouw naam, goed gespeld.'],
    terms: ['Ja, maar voor meer.', 'Het blijft even stil aan de lijn. "Goed," zegt de stem. "Maar dan wel maandag beginnen."', '"Dan bellen we de volgende op de lijst," zegt de stem. Dat blijkt geen grapje.'],
    pass: ['Blijven doen wat je nu doet.', 'Je hangt op en voelt vooral rust. Het diploma loopt niet weg.'] } },
  sys_interview: { t: 'Het sollicitatiegesprek', d: 'Functie: {{job}}. Salaris: {{amt}} per jaar. Drie mensen aan een tafel, één glas water. "Vertel eens iets over jezelf."', c: {
    honest: ['Eerlijk zijn, ook over wat je niet kunt.', 'Ze kijken elkaar aan. "Maandag beginnen?"', '"Bedankt voor je openheid." Je weet al wat er in de mail komt te staan.'],
    charm: ['Ze aan het lachen krijgen.', 'Na tien minuten ben jij degene die vragen stelt. Je krijgt de baan, en iets meer dan er stond.', 'Je grap gaat over de oprichter. De oprichter zit links.'],
    bluff: ['Je cv een handje helpen.', '"Indrukwekkend." Je hebt de baan, een hoger salaris en een geheim.', '"Grappig," zegt de middelste. "Daar werkte ik in die jaren ook."'],
    leave: ['Opstaan en gaan.', 'Halverwege je eigen zin weet je dat je dit niet wilt. Het water is niet aangeraakt.'] } },
  sys_promotion: { t: 'De deur dicht, graag', d: '{{b}} wijst naar de stoel. "We hebben gekeken naar wat je doet. We willen dat je {{job}} wordt."', c: {
    accept: ['Aannemen.', 'Je belt iemand vanaf de parkeerplaats en krijgt bijna geen woord uit je keel.'],
    negotiate: ['Aannemen, maar voor meer geld.', '{{b}} schrijft een bedrag op een briefje en schuift het naar je toe. Het is hoger dan je durfde te vragen.', '{{b}} schuift de map weer dicht. "Dan kijken we volgend jaar nog eens."'],
    decline: ['Bedanken.', 'Je bent goed in wat je doet en om vijf uur thuis. {{b}} snapt er niets van.'] } },
  sys_fired: { t: 'Een doos met je spullen', d: '{{b}} heeft iemand van personeelszaken bij zich en een vel papier met jouw naam erboven. Je was {{job}}. De verleden tijd hangt al in de kamer.', c: {
    dignity: ['Iedereen een hand geven.', 'Een plant, een mok, jaren aan pennen. Bij de lift zegt iemand: "Dit verdien je niet."'],
    scene: ['Zeggen wat iedereen denkt.', 'Het is drie minuten stil op de hele afdeling. Ze hebben het er over tien jaar nog over.'],
    sue: ['Een advocaat bellen.', 'Ze hadden een stap overgeslagen in de procedure. Jij kreeg een half jaarsalaris.', 'De rechter vindt dat ze geduldig zijn geweest.'] } },
  sys_layoff: { t: 'Reorganisatie', d: 'Het woord valt om tien over negen in een zaal vol mensen. Jouw afdeling verdwijnt. Naast je zit {{k}}, met een pasgeboren kind thuis.', c: {
    package: ['De vertrekregeling tekenen.', 'Het bedrag is redelijk. De lege maandag erna is dat niet.'],
    place: ['Je plek aan {{k}} geven.', '{{k}} kan niet praten en houdt alleen je arm vast. Jaren later staat er nog elk jaar een kaart op de mat.'],
    stay: ['Vechten voor je baan.', 'Je wordt de enige van je afdeling. De kantine is nu erg ruim.', 'Je dossier was goed. Dat van een ander was goedkoper.'] } },
  sys_career_over: { t: 'De laatste keer', d: 'Je knie weet het al een jaar. De dokter zegt het vandaag hardop. Een carrière als {{job}} past niet meer in dit lichaam.', c: {
    speech: ['Afscheid nemen met publiek.', 'Ze staan op, allemaal. Je zwaait tot de lichten uitgaan.'],
    coach: ['Anderen gaan trainen.', 'Je schreeuwt nu langs de lijn. Het doet bijna net zo goed pijn.'],
    silent: ['Stilletjes verdwijnen.', 'Je kastje is leeg voor iemand het merkt. Thuis weet je niet waar je je handen moet laten.'] } },
  sys_retire: { t: 'Zevenenzestig', d: 'Er is taart met je naam erop, verkeerd gespeld. {{k}} houdt een toespraak. Je bent nog één middag {{job}}.', c: {
    party: ['Het groots vieren.', 'Je danst met de directeur en huilt op het toilet. Een perfecte laatste dag.'],
    quiet: ['Om vijf uur gewoon naar huis.', 'Je zet je wekker uit. Niet voor morgen. Voor altijd.'],
    goon: ['"Ik ga nog niet."', 'De taart gaat de vriezer in. Maandag zit je er weer.'] } },
  sys_biz_fail: { t: 'Het licht uit', d: 'De boekhouder heeft de cijfers van {{biz}} geprint, alsof ze op papier zouden meevallen. Dat doen ze niet.', c: {
    close: ['Sluiten en verkopen wat er nog is.', 'Je plakt zelf het briefje op de deur. "Bedankt voor alles." Iemand heeft er een hartje bij getekend.'],
    pour: ['Je laatste geld erin steken.', 'Je slaapt op kantoor en verandert alles. In het voorjaar komt de eerste winst sinds tijden.', 'Nu is het geld ook weg.'],
    staff: ['Eerst het personeel uitbetalen.', 'Je houdt zelf niets over. Op de laatste dag staan ze allemaal voor je te klappen.'] } },
  sys_debt: { t: 'De blauwe enveloppen', d: 'Ze liggen ongeopend in een la die niet meer dicht kan. Samen zijn ze {{amt}}. Er wordt aangebeld en je houdt je adem in.', c: {
    plan: ['Hulp zoeken bij de schuldhulp.', 'Een vrouw met een rekenmachine en engelengeduld maakt een plan. Je leeft van weinig, maar je slaapt weer.'],
    family: ['Familie om hulp vragen.', 'Het moeilijkste telefoongesprek van je leven duurt vier minuten. Ze helpen. Het blijft tussen jullie in hangen.'],
    ignore: ['De la dichtduwen.', 'De rente leest de brieven wel voor je.'],
    bankrupt: ['Je failliet laten verklaren.', 'Iemand loopt door je huis met stickers. Daarna heb je niets, ook geen schuld.'] } },
  sys_new_love: { t: 'Nog een drankje?', d: 'De ober zet de stoelen op de tafels. {{n}} en jij zijn de laatsten. Buiten regent het, en geen van jullie pakt een jas.', c: {
    again: ['"Wat doe je morgen?"', '{{n}} lacht. "Jou zien, blijkbaar." Zo ben je ineens met iemand.', '{{n}} kijkt op {{n_his}} telefoon. "Het was gezellig." Verleden tijd.'],
    friends: ['Zeggen dat je vooral vriendschap zoekt.', '{{n}} haalt opgelucht adem. "Ik ook, eigenlijk."'],
    no: ['De rekening vragen.', 'Jullie geven elkaar een hand. Een hand.'] } },
  sys_wedding: { t: 'De dag zelf', d: '{{p}} wacht aan het eind van het gangpad. Je hebt je mouwen al vier keer rechtgetrokken. Nu kan het nog op elke manier.', c: {
    big: ['Groots: tweehonderd gasten en een orkest.', 'Het kost {{amt}} en je weet er bijna niets meer van, behalve hoe {{p}} keek.'],
    small: ['Klein: een tuin, lampjes, twintig mensen.', 'Het begint te regenen tijdens de geloften. Niemand gaat naar binnen.'],
    registry: ['Snel: dinsdagochtend, twee getuigen.', 'Jullie eten friet in jullie nette kleren op een bankje. {{p}} heeft saus op {{p_his}} kraag.'],
    run: ['Niet doen.', 'Je hoort je eigen voetstappen, en dan de stilte erachter.'] } },
  sys_birth: { t: 'Kamer 9', d: 'Zeventien uur. Dan een geluid dat er eerst niet was. Een verpleegkundige legt iets warms en zwaars in je armen, met jouw oren.', c: {
    hold: ['Alleen maar kijken.', 'Je telt de vingers. Tien. Je telt ze nog een keer, omdat het mag.'],
    promise: ['Iets beloven, heel zachtjes.', 'Je zegt het zo zacht dat niemand het hoort. Maar je hebt het gezegd.'],
    afraid: ['Toegeven dat je doodsbang bent.', '"Mooi," zegt de verpleegkundige. "De goeien zijn dat allemaal."'] } },
  sys_grandchild: { t: 'Een nieuwe generatie', d: 'Om zes uur \'s ochtends belt {{k}}. Je hoort eerst alleen ademhalen. Dan: "{{g}} is er. Alles is goed."', c: {
    drive: ['Meteen in de auto stappen.', 'Je rijdt door rood, één keer. {{g}} slaapt op je borst en je rug doet pijn en je beweegt niet.'],
    knit: ['Iets maken met je eigen handen.', 'Het is scheef en te groot. {{k}} doet er nooit afstand van.'],
    advice: ['Advies geven over de voeding.', '"Dank je," zegt {{k}}, op de toon die jij vroeger tegen je eigen ouders gebruikte.'] } },
  sys_partner_leaves: { t: 'De koffer in de gang', d: '{{p}} staat in de gang, met {{p_his}} jas al aan. Het is geen ruzie meer. Daar is {{p_he}} te moe voor. "Ik kan dit niet meer."', c: {
    accept: ['De deur openhouden.', 'De auto start pas bij de derde poging. Je staat er nog lang nadat hij de straat uit is.'],
    therapy: ['Vragen om één laatste poging.', 'In een kamer met een tissuedoos zeggen jullie dingen die jaren te laat zijn, en net op tijd.', 'De therapeut vraagt wat jullie nog willen. Het is te lang stil.'],
    rage: ['Schreeuwen.', 'De buren horen alles. Je stem is de volgende dag weg, en {{p}} ook.'] } },
  sys_loss_parent: { t: 'Het telefoontje', d: 'Het is te vroeg voor goed nieuws. {{x}}, je {{x_rel}}, is vannacht overleden. In de keuken staat nog een kopje met een theezakje erin.', c: {
    speak: ['Spreken op de begrafenis.', 'Je vertelt over die ene zomer. Je stem houdt het tot de laatste zin.'],
    silent: ['Achteraan blijven staan.', 'Je hoort anderen over {{x_him}} praten en denkt: jullie kenden {{x_him}} niet zoals ik.'],
    house: ['Het huis leegruimen.', 'In een la vind je elke tekening die je ooit maakte, op volgorde van datum.'] } },
  sys_loss_partner: { t: 'De andere kant van het bed', d: '{{x}} is er niet meer. Het ging zoals dokters zeggen dat het gaat, en dat helpt niet. {{x_His}} jas hangt nog aan de kapstok.', c: {
    side: ['Aan {{x_his}} kant gaan slapen.', 'Het kussen ruikt er nog drie weken naar. Daarna alleen nog naar jou.'],
    family: ['De familie bij elkaar roepen.', 'Jullie eten {{x_his}} lievelingseten, iedereen maakt het verkeerd, en dat is precies goed.'],
    work: ['Zo snel mogelijk weer iets doen.', 'Je vult elke minuut. \'s Nachts is er toch altijd één over.'] } },
  sys_loss_child: { t: 'Wat niet kan', d: '{{x}} is dood. Er is geen zin die hierop hoort te volgen. Mensen brengen ovenschotels en weten niet waar ze moeten kijken.', c: {
    hold: ['Je vasthouden aan wie er nog is.', 'Jullie praten niet. Jullie zitten op de bank en houden elkaars hand vast tot het licht wordt.'],
    alone: ['Iedereen buitensluiten.', 'De gordijnen blijven dicht. Je weet niet meer welke maand het is.'],
    fund: ['Iets beginnen in {{x_his}} naam.', 'Er hangt nu een bordje op een school. Kinderen die {{x_him}} nooit gekend hebben, lopen eronderdoor.'] } },
  sys_loss_other: { t: 'Een rouwkaart', d: 'De envelop heeft een grijze rand. {{x}} is overleden. Je rekent uit wanneer jullie elkaar voor het laatst echt spraken.', c: {
    go: ['Naar het afscheid gaan.', 'Er hangen foto\'s. Op een daarvan sta jij, jonger dan je je kunt herinneren.'],
    letter: ['Een brief schrijven aan de familie.', 'Je schrijft op wat niemand anders weet. Ze lezen hem voor.'],
    miss: ['Niet gaan.', 'Je zegt dat het te druk is. Je zit de hele middag op een bankje.'] } },
  sys_diagnosis: { t: 'De dokter draait haar scherm', d: 'Ze wijst met een pen naar een vlek of een getal, dat weet je later niet meer. Alleen het woord blijft hangen: {{illness}}.', c: {
    treat: ['Meteen aan de behandeling.', 'Ze zijn er vroeg bij. Drie maanden later zegt ze: "Dit ziet er heel goed uit."', 'De behandeling is zwaar en het is nog niet klaar. Je leert de namen van alle verpleegkundigen.'],
    tell: ['Het eerst thuis vertellen.', 'Niemand weet wat te zeggen, dus iemand maakt soep. Je hoeft dit niet alleen te doen.'],
    deny: ['Het nog even voor je houden.', 'Je zet de folder achter de boeken. Je lichaam leest hem toch.'] } },
  sys_all_clear: { t: 'Schoon', d: 'De arts glimlacht al voor ze zit. "Er is niets meer te zien." Van {{illness}} blijft alleen een dik dossier over. Buiten is het gewoon een dinsdag.', c: {
    live: ['Niets meer uitstellen.', 'Je belt iemand, boekt iets en eet een ijsje. Het is november.'],
    thank: ['Taart brengen naar de afdeling.', 'De nachtzuster zegt dat bijna niemand ooit terugkomt om gedag te zeggen.'] } },
  sys_dark_time: { t: 'Grijs', d: 'Opstaan lukt pas om twee uur. De afwas staat er al dagen. Niets is er echt mis, en dat maakt het zo moeilijk uit te leggen. De naam van {{x}} staat boven aan je berichten.', c: {
    call: ['{{x}} bellen.', '"Ik kom eraan," zegt {{x}}, voor je je zin af hebt. {{x_He}} doet de afwas en blijft.'],
    doctor: ['Een afspraak maken bij de huisarts.', 'Je zegt het voor het eerst hardop. Ze knikt alsof je zegt dat je een gebroken arm hebt. Dat helpt meer dan alles.'],
    hide: ['Zeggen dat je het druk hebt.', 'Iedereen gelooft je. Het wordt een lange winter.'] } },
  sys_last_days: { t: 'Het licht op de muur', d: 'Het bed staat bij het raam, zodat je de bomen kunt zien. {{x}} zit naast je en heeft de stoel dichterbij geschoven. Jullie weten het allebei. Er is nog tijd voor één ding.', c: {
    say: ['Zeggen wat je altijd had willen zeggen.', 'Het is maar één zin. {{x}} knikt en knijpt in je hand. Hij was al bekend, en toch moest hij gezegd worden.'],
    forgive: ['Vergeven wie je nog niet had vergeven.', 'Je noemt een paar namen. Het wordt lichter in de kamer, al kan dat ook de zon zijn.'],
    window: ['Samen naar buiten kijken.', 'Er zit een merel in de tuin. {{x}} vertelt wat hij doet, ook als je je ogen dicht hebt.'],
    joke: ['Nog één grap maken.', '{{x}} lacht, en huilt, en lacht. Dat is het laatste wat je hoort, en het is een goed geluid.'] } },
  sys_last_alone: { t: 'Het licht op de muur', d: 'Het bed staat bij het raam, zodat je de bomen kunt zien. De stoel ernaast is leeg. Een verpleegkundige stopt je deken in en blijft even staan.', c: {
    nurse: ['Haar je verhaal vertellen.', 'Ze gaat zitten. Haar dienst is al een uur voorbij. "En toen?" vraagt ze steeds.'],
    letter: ['Iets opschrijven voor wie het vindt.', 'Je handschrift lijkt op dat uit je schooltijd. Je vouwt het papier acht keer dubbel.'],
    window: ['Naar buiten kijken.', 'Er zit een merel in de tuin. Hij heeft het druk. De wereld gaat door, en dat is vreemd genoeg een troost.'] } },
  sys_investigation: { t: 'Twee mensen aan de deur', d: 'Nette jassen, platte schoenen. "We hebben een paar vragen. Het is maar routine." Ze kijken langs je heen naar binnen.', c: {
    calm: ['Koffie aanbieden.', 'Na een half uur praten jullie over voetbal. Ze laten een kaartje achter en komen niet terug.', 'Je zegt één datum te veel. Er wordt iets opgeschreven.'],
    lawyer: ['"Praat u maar met mijn advocaat."', 'Duur, kort en doeltreffend. De jassen gaan weer weg.'],
    pause: ['Alles een tijdje stilleggen.', 'Je verkoopt iets, sluit iets en gaat vroeg naar bed. De auto aan de overkant rijdt na een maand weg.'],
    threaten: ['Laten merken wie je bent.', 'Je noemt de naam van iemands straat. De stilte duurt lang. Ze vertrekken.', 'Ze kijken elkaar aan en glimlachen. Dit hadden ze net nodig.'] } },
  sys_arrest: { t: 'Kamer zonder ramen', d: 'Het licht zoemt. Op tafel ligt een map met jouw naam en het woord "{{charge}}". De rechercheur schuift een bekertje water naar je toe.', c: {
    silent: ['Zwijgen.', 'Je telt de tegels op de muur. Honderdtwaalf. Ze weten niet meer dan toen je binnenkwam.'],
    confess: ['Bekennen.', 'Het komt eruit als water. De rechercheur zet de recorder uit en zegt: "Dit gaat schelen."'],
    lie: ['Een alibi verzinnen.', 'Het is zo saai dat het wel waar moet zijn.', 'Het is een goed verhaal. Jammer van de camera aan de overkant.'],
    crown: ['Kroongetuige worden.', 'Je vertelt alles, over iedereen, weken achter elkaar. Je straf wordt gehalveerd. Van je oude leven blijft alleen jij over, en zelfs dat niet onder je eigen naam.'],
    snitch: ['Namen noemen.', 'Je hoort jezelf praten. Elke naam is een deur die dichtgaat. Je straf wordt korter, je lijst met vijanden langer.'] } },
  sys_lawyer: { t: 'Wie staat er naast je?', d: 'De aanklacht is {{charge}}. De eis: {{years}}. Je mag één telefoontje plegen voor een advocaat.', c: {
    duty: ['De advocaat die je krijgt toegewezen.', 'Ze heeft vandaag nog vier andere zaken. Jouw dossier leest ze in de lift.'],
    good: ['Een goede advocaat ({{amt}}).', 'Hij stelt veel vragen en schrijft alles op. "Dit kunnen we gebruiken," zegt hij twee keer.'],
    top: ['De beste strafpleiter van het land ({{top}}).', 'Hij kent de rechter, de officier en de zwakke plek in elk dossier. De pers staat al op de stoep.'] } },
  sys_hearing: { t: 'Staat u op', d: 'De zaak: {{charge}}. De officier eist {{years}}. De rechter kijkt over haar bril. "Wat wilt u de rechtbank zelf vertellen?" Het wordt heel stil in de zaal.', c: {
    silent: ['"Ik beroep me op mijn zwijgrecht."', 'Zonder jouw verhaal past het hunne niet. Te weinig bewijs. Vrijspraak.', 'De rechter knikt en schrijft iets op. {{years}}. Je had ook niets kunnen zeggen wat dat veranderde.'],
    confess: ['Bekennen.', 'Het kost je drie zinnen. "Dat telt mee," zegt de rechter. {{short}}.'],
    lie: ['Liegen.', 'Je gelooft het zelf bijna. De rechter gelooft het helemaal. Vrijspraak.', 'De officier laat een filmpje zien. Jij staat erop, op het tijdstip dat je zei te slapen. {{more}}.'] } },
  sys_seize: { t: 'Pluk ze', d: 'Een vrouw met een rekenmachine zit tegenover je. "Misdaad mag niet lonen," zegt ze vriendelijk. De staat wil {{amt}} terug. Alles waar geen eerlijk verhaal bij hoort: het geld, en als dat niet genoeg is ook je huizen.', c: {
    hand: ['Alles afgeven.', 'Ze plakken stickers op je spullen, zelfs op de tv. Wat goed was witgewassen of verstopt, staat niet op haar lijst.'],
    fight: ['Je advocaat erop zetten.', 'Hij praat drie dagen over bonnetjes. Ze nemen minder dan de helft mee.', 'De rechtbank gelooft geen enkel bonnetje. Ze nemen alles mee.'],
    hide: ['Snel nog iets wegstoppen.', 'Eén telefoontje, één muur, één neef die niets vraagt. Een deel staat op geen enkele lijst.', 'Je neef blijkt wel vragen te stellen. Aan de politie. Alles is weg, en je straf wordt er niet korter van.'] } },
  sys_newname: { t: 'Een ander leven', d: 'Een vrouw schuift een paspoort over de tafel. Jouw foto, een andere naam: {{name}}. "U woont vanaf vandaag in {{town}}. Uw voornaam mag u houden. De rest van uw leven niet."', c: {
    alone: ['Alleen gaan.', 'Een flat in {{town}}, een bed, een pan. De buurvrouw vraagt waar je vandaan komt. Je hebt het antwoord geoefend.'],
    family: ['Je gezin meenemen.', 'In de auto oefenen jullie de nieuwe achternaam tot iedereen moet lachen. Achter je wordt een hele familie kleiner in de spiegel.'],
    stay: ['Weigeren en je eigen naam houden.', '"Dan kunnen wij u niet beschermen," zegt ze. Je loopt naar buiten als jezelf. Dat voelt goed, en dat is precies het probleem.'] } },
  sys_trial: { t: 'Staat u op', d: 'De zaak: {{charge}}. De eis: {{years}}. Op de publieke tribune zit iemand die je kent, en die kijkt naar de grond.', c: {
    guilty: ['Schuld bekennen.', '"Dat siert u," zegt de rechter. {{short}}. De hamer klinkt kleiner dan in films.'],
    duty: ['Vertrouwen op de toegewezen advocaat.', 'Ze heeft een vlek op haar toga en een geheugen als een archief. Vrijspraak.', 'Hij noemt je twee keer bij de verkeerde naam. {{years}}.'],
    expensive: ['De beste advocaat van {{hometown}} nemen ({{amt}}).', 'Hij stelt één vraag en de getuige valt stil. Vrijspraak. De rekening volgt.', 'Hij was elke cent waard en het was niet genoeg. De deur achter in de zaal gaat open. De verkeerde deur.'] } },
  sys_court: { t: 'Zaal 3', d: 'Geen camera\'s, geen publiek, alleen een rechter met een leesbril en een dossier van vier bladzijden. "{{charge}}. Wat heeft u daarover te zeggen?"', c: {
    sorry: ['Sorry zeggen en het menen.', 'Een boete en zestig uur bladeren harken in een oranje hesje. "Ik wil u hier niet meer zien," zegt de rechter.'],
    deny: ['Ontkennen.', 'Het dossier rammelt. Je loopt naar buiten, nog steeds met een rechte rug.', 'De rechter zet haar bril af. Dat is nooit een goed teken. De boete is stevig.'] } },
  sys_release: { t: 'De poort', d: 'Ze geven je je spullen terug in een plastic zak: een sleutel die nergens meer op past, een telefoon van jaren geleden. De poort schuift open. De lucht is zo groot.', c: {
    family: ['Naar huis.', 'Iemand staat op de parkeerplaats. Jullie zeggen niets. De verwarming in de auto staat veel te hoog en het is perfect.'],
    straight: ['Zweren dat je nooit teruggaat.', 'Je zegt het hardop, tegen niemand. Dan gooi je één telefoonnummer weg.'],
    crew: ['De auto met de getinte ramen instappen.', 'Er ligt een envelop op de achterbank. "Welkom thuis," zegt iemand. Je weet niet of dit thuis is.'],
    sea: ['Naar zee.', 'Twee bussen en een trein. Je staat tot je knieën in het water, met je broek nog aan.'] } },
  sys_leave_gang: { t: 'Eruit', d: 'Niemand stapt zomaar op bij {{gang}}. {{c}} roert lang in {{c_his}} koffie nadat je het gezegd hebt. "Weet je zeker dat je dit hardop wilde zeggen?"', c: {
    pay: ['Je vrijkopen.', 'Een tas op tafel. Ze tellen het twee keer. "Je hebt hier nooit gezeten," zegt {{c}}.'],
    talk: ['Uitleggen waarom.', 'Je praat over een leven met een wekker en een tuin. Het blijft lang stil. Dan steekt {{c}} {{c_his}} hand uit.', 'Ze laten je gaan. Maar niet voor ze duidelijk hebben gemaakt wat ze ervan vinden. Je wordt wakker op de spoedeisende hulp, vrij.'],
    vanish: ['Verdwijnen in de nacht.', 'Een andere stad, een andere kapper. Je kijkt nog jaren achterom in winkelruiten.'],
    stay: ['"Vergeet wat ik zei."', '{{c}} glimlacht. {{c_He}} vergeet het niet.'] } },
  sys_betrayal: { t: 'Lek', d: 'Er verdwijnt geld en er verschijnt politie op plekken waar die niets te zoeken heeft. Alles wijst één kant op. {{c}} komt binnen en doet {{c_his}} jas niet uit.', c: {
    confront: ['Het recht in {{c_his}} gezicht zeggen.', '{{c}} breekt. De rest ziet het, en schuift weer een beetje jouw kant op.', 'Een stoel valt om. Je ziet de lamp boven de tafel heen en weer zwaaien, en dan even niets.'],
    forgive: ['Vragen waarom.', '{{c_His}} dochter was ziek. Niemand had het gevraagd. Jij wel. Zo maak je iemand voor altijd loyaal.', '{{c}} bedankt je met tranen in {{c_his}} ogen. De volgende ochtend is de kluis leeg.'],
    share: ['De helft van je geld verdelen.', 'Iedereen zwijgt en telt. Loyaliteit heeft een prijs, en je hebt hem net betaald.'] } },
  sys_gang_war: { t: 'De nacht van {{rival}}', d: 'Een van jullie zaken staat in brand. Op de stoep ligt een kaartje: {{rival}}. Iedereen van {{gang}} kijkt naar jou.', c: {
    strike: ['Terugslaan, vannacht nog.', 'Bij zonsopgang zijn de straten van jullie. Niemand praat over wat het kostte.', 'Ze wisten dat jullie zouden komen. Je rijdt zelf naar het ziekenhuis, met één hand.'],
    talks: ['Een gesprek op neutraal terrein.', 'Een leeg restaurant, twee glazen, één kaart van de stad. Jullie trekken een lijn en houden je eraan.', 'Het terrein was niet neutraal.'],
    yield: ['Je terugtrekken.', 'Je geeft twee straten op en begraaft niemand. Sommigen noemen dat zwak.'] } },
  mission_plan: { t: 'Om de tafel', d: 'De klus: {{mission}}. Een lamp, een leeg vel papier en mensen die hun telefoon in een emmer hebben gelegd. "Zeg het maar," zegt iemand. "Hoe doen we dit?"', c: {
    patient: ['Maandenlang voorbereiden.', 'Je kent het ritme van de plek beter dan dat van je eigen huis.'],
    crew: ['De beste mensen erbij halen.', 'Iedereen aan tafel kan iets wat de rest niet kan. Dat helpt. Iedereen aan tafel kan ook praten.'],
    fast: ['Nu, voor iemand zich bedenkt.', 'Geen plan, alleen snelheid. Je hart loopt al voorop.'],
    off: ['Afblazen.', off] } },
  mission_guard: { t: 'Iemand nieuw', d: 'Op de avond zelf staat er een gezicht dat niet in het plan zat. Een nieuwe bewaker, jong, oplettend. Hij loopt niet de ronde die jullie kennen.', c: {
    wait: ['Een week wachten.', 'Na een week loopt ook hij de bekende ronde. Mensen zijn gewoontedieren.'],
    push: ['Toch doorgaan.', 'Je maag draait zich om. Je handen doen gewoon wat ze moeten doen.'],
    off: ['Terug naar huis.', off] } },
  mission_nerves: { t: 'Koude handen', d: '{{c}} zit naast je in de auto en krijgt {{c_his}} handschoenen niet aan. Ze trillen te erg. "Ik heb gedroomd dat het misging," zegt {{c_he}}.', c: {
    calm: ['Rustig blijven praten.', 'Je vertelt een slecht verhaal over een vistrip. Halverwege lacht {{c}}. De handschoenen passen weer.', 'Hoe rustiger jij praat, hoe harder {{c}} ademt. Jullie gaan toch.'],
    replace: ['Iemand anders laten instappen.', '{{c}} blijft achter op de stoep. {{c_He}} zwaait niet.'],
    off: ['"Dan gaan we niet."', 'Jullie rijden naar een wegrestaurant en eten patat. {{c}} vergeet dit nooit.'] } },
  mission_change: { t: 'Het klopt niet meer', d: 'De tip was oud. De plek is verbouwd en de helft van jullie plan slaat nergens meer op. Iemand vloekt zacht. Ze kijken naar jou.', c: {
    adapt: ['Ter plekke iets nieuws bedenken.', 'Je ziet het ineens: het is juist makkelijker geworden.', 'Je nieuwe plan heeft één gat. Je ziet het pas als iedereen al loopt.'],
    stick: ['Bij het oude plan blijven.', 'Een fout plan dat iedereen kent, is soms beter dan een goed plan dat niemand kent. Soms.'],
    off: ['Omkeren.', off] } },
  mission_witness: { t: 'Het meisje met de hond', d: 'Een tiener laat haar hond uit op het slechtst denkbare moment. Ze heeft jullie gezien. Ze heeft haar oortjes in, maar ze heeft jullie gezien.', c: {
    let: ['Haar laten lopen.', 'Je knikt. Zij knikt. De hond plast tegen het busje. Jullie gaan verder met een klok die nu sneller tikt.'],
    pay: ['Haar geld geven om het te vergeten.', '"Welk busje?" zegt ze, en ze loopt door.'],
    off: ['Stoppen. Niet met een kind erbij.', 'Je geeft het teken. Niemand protesteert.'] } },
  mission_go: { t: 'Nu', d: '{{mission}}. Alles wat gezegd moest worden is gezegd. Iemand telt af. Je hoort je eigen bloed.', c: {
    go: ['Gaan.', 'Vier minuten. Daarna een stilte die je nooit eerder zo hebt gehoord, en in die stilte ben je rijk.', 'Bij minuut twee gaat er iets mis, en bij minuut drie gaat alles mis. Sirenes, overal.'],
    off: ['Op het laatste moment: nee.', 'Je zegt één woord in de portofoon. Niemand praat op de terugweg.'] } },
  mission_escape: { t: 'Sirenes', d: 'Blauw licht kruipt over de gevels. De anderen rennen. Een van hen struikelt. Je hebt misschien tien seconden.', c: {
    run: ['Rennen.', 'Daken, een binnenplaats, een kelder die naar appels ruikt. Je zit er tot de ochtend. Dan is het stil, en ben je vrij.', 'Aan het eind van de steeg staat een hond, en daarachter een mens met een zaklamp.'],
    others: ['Teruggaan voor wie struikelde.', 'Hij komt weg. Jij niet. In de stad zullen ze dit nog lang over je vertellen.'],
    surrender: ['Je handen omhoog steken.', 'Je knielt op het natte asfalt. Het is bijna een opluchting.'] } },
  mission_split: { t: 'De verdeling', d: '{{amt}} op een keukentafel met een zeiltje met fruit erop. {{c}} kijkt niet naar het geld. {{c_He}} kijkt naar jou.', c: {
    equal: ['Iedereen gelijk.', 'Niemand zegt iets, maar iedereen gaat iets rechter zitten.'],
    greedy: ['Zelf het meeste houden.', 'Niemand protesteert. Je noteert wie het langst zweeg.', '{{c}} staat op, trekt {{c_his}} jas aan en zegt: "Dit onthoud ik." {{c_He}} houdt woord.'],
    anon: ['Het grootste deel anoniem weggeven.', 'Het kinderziekenhuis meldt een wonder. {{c}} verklaart je voor gek, en vertelt het aan iedereen.'] } },
  mission_race: { t: 'Achter het industrieterrein', d: 'Twee rijen koplampen, een krijtstreep op het asfalt en jouw stapel geld op een motorkap. "Alles op jezelf?" vraagt iemand. De anderen lachen. Jij niet.', c: {
    car: ['Alles in de auto steken.', 'Wekenlang ruiken je handen naar olie. Als je hem start, houden de gesprekken om je heen op.'],
    route: ['De route rijden tot je hem droomt.', 'Nacht na nacht, tot je elke bocht kent. Ook die ene waar iedereen remt.'],
    bluff: ['Ze laten denken dat je al gewonnen hebt.', 'Je zegt bijna niets en glimlacht. Om je heen beginnen ze aan zichzelf te twijfelen.', 'Je grap valt dood op het asfalt. Nu ben jij degene die slecht slaapt.'],
    off: ['Je terugtrekken.', 'Je inzet krijg je niet terug. Je rijdt naar huis, en stopt voor elk oranje licht.'] } },
  mission_race_go: { t: 'De streep', d: 'Motoren aan weerszijden. Iemand heft een zaklamp. Het wordt heel stil in je hoofd, zo stil dat je je eigen ademhaling hoort.', c: {
    go: ['Rijden.', 'Drie minuten waarin niets anders bestaat. Dan de streep, en niemand voor je. Ze tellen het geld uit op je eigen motorkap.', 'In de laatste bocht schuif je weg en rijdt iedereen je voorbij. Je inzet is weg. Dan kleurt de hemel achter je blauw.'],
    off: ['De motor uitzetten.', 'Je stapt uit. Iemand roept iets lelijks. Je leeft nog, en je loopt naar huis.'] } },
  mission_race_stop: { t: 'Blauw in je spiegel', d: 'Iedereen schiet een andere kant op. In je spiegel blijft één paar lichten hangen. Die heeft jou gekozen.', c: {
    gas: ['Doorrijden.', 'Een stoplicht, een brug, een lange donkere weg. Dan is je spiegel leeg, en trillen je benen pas echt.', 'De bocht komt sneller dan jij. Het laatste wat je hoort is glas. Daarna vraagt iemand heel rustig naar je naam.'],
    walk: ['De auto achterlaten en weglopen.', 'Je slentert langs twee agenten met je handen in je zakken. De auto zie je nooit meer terug.', '"Mooie avond voor een wandeling," zegt een agent. "Zijn dit toevallig jouw sleutels?"'],
    park: ['Stoppen en je raam openen.', '"Rijbewijs," zegt ze, en dan, zachter: "Weet je hoe vaak ik hier bij ouders aan de deur sta?"'] } },
};
