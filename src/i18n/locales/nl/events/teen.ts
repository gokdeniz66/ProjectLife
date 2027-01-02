import type { EventTexts } from '../../../types';

export const teen: EventTexts = {
  skip_class: { t: 'Het lege winkelcentrum', d: 'Tijdens wiskunde trilt je telefoon. {{f}}: "Ze slopen morgen het oude winkelcentrum. Laatste kans. Ik sta bij de achterdeur." Je hebt vanmiddag nog drie uur les.', c: {
    go: ['Gaan.', 'Jullie rijden op een winkelkar door een dode roltrappenhal. Niemand mist je, behalve de presentielijst.', 'Er staat een bewaker. Hij belt niet de politie maar wel je {{o_rel}}, en dat is erger.'],
    refuse: ['Blijven en opletten.', '{{f}} stuurt een foto van een lege roltrap. Je haalt een acht en denkt aan de roltrap.'],
    tell: ['Het thuis vertellen.', 'Je {{o_rel}} belt de ouders van {{f}}. {{f_He}} weet meteen wie het was.'],
    early: ['Meegaan, maar op tijd weg.', 'Als iemand een ruit ingooit, pak je je tas. {{f}} noemt je laf. Een uur later staat er politie.'] } },
  first_kiss: { t: 'Onder het afdak', d: 'Het regent en jullie schuilen bij de fietsenstalling. {{n}} houdt ineens op met praten. {{n_His}} haar plakt aan {{n_his}} voorhoofd.', c: {
    kiss: ['Kussen.', 'Het is onhandig, te kort en het ruikt naar regenjas. Je zult het je hele leven onthouden.', 'Jullie neuzen botsen. Hard. Jullie lachen zo lang dat het moment voorbij is, maar ook weer niet.'],
    talk: ['Zeggen dat je dit fijn vindt.', '{{n}} schuift iets dichterbij. Verder gebeurt er niets en dat is genoeg.'],
    flee: ['Zeggen dat je naar huis moet.', 'Je fietst door de stortbui en vloekt tegen elk stoplicht.'] } },
  first_love: { t: 'Iemand wacht op je', d: '{{n}} staat na het laatste uur bij het hek met twee bekers warme chocolademelk. {{n_He}} heeft {{n_his}} zin duidelijk geoefend: "Wil je, eh, met mij?"', c: {
    yes: ['"Ja."', 'De chocolademelk is koud voor jullie eraan denken. Vanaf nu heet alles "wij".'],
    slow: ['"Zullen we eerst gewoon wandelen?"', 'Jullie lopen drie rondjes om het park. {{n}} zegt dat er geen haast bij is.'],
    no: ['"Ik zie je als vriend."', '{{n}} knikt te snel. Je drinkt allebei de bekers alleen leeg.'] } },
  house_party: { t: 'Ouders een weekend weg', d: 'Het huis van iemand die je nauwelijks kent trilt op zijn grondvesten. {{f}} duwt een beker in je hand. De keuken ruikt naar wodka en haarlak.', c: {
    drink: ['Meedrinken.', 'Je praat de hele nacht met iedereen over alles. De volgende dag weet je nog de helft.', 'Er bestaat een filmpje. Je hebt het zelf nooit durven bekijken.'],
    dance: ['Naar de huiskamer, dansen.', 'Iemand maakt ruimte. Dan maakt iedereen ruimte.', 'Je danst precies op het moment dat de muziek uitvalt.'],
    care: ['Bij {{f}} blijven, die te veel opheeft.', 'Je houdt een emmer vast en belt een taxi. {{f}} vergeet de avond, maar niet wie er zat.'],
    neighbours: ['De ouders bellen.', 'Het feest is om elf uur voorbij. Op maandag groet niemand je.'] } },
  friend_scars: { t: 'De mouwen van {{f}}', d: 'Het is dertig graden en {{f}} draagt een trui. Als {{f_he}} naar een boek reikt, zie je {{f_his}} arm. {{f_He}} ziet dat jij het ziet. "Niemand vertellen. Alsjeblieft."', c: {
    promise: ['Het beloven.', 'Je zwijgt. Het geheim weegt elke nacht een beetje meer.'],
    adult: ['Het toch aan iemand vertellen.', '{{f}} praat twee maanden niet met je. Maar {{f_he}} krijgt hulp, en dat was het punt.'],
    stay: ['Blijven tot {{f_he}} zelf wil praten.', 'Het duurt tot na middernacht. Dan belt {{f}} zelf, terwijl jij {{f_his}} hand vasthoudt.'] } },
  friend_scars_later: { t: 'Het telefoontje', d: 'De moeder van {{f}} belt vanuit het ziekenhuis. {{f}} leeft nog. "Wist jij hier iets van?"', c: {
    sit: ['Gaan, en blijven zitten.', 'Je zit elke middag naast het bed. Jullie praten eindelijk echt. Je leert dat een belofte ook fout kan zijn.'],
    guilt: ['"Nee."', 'Je hangt op en blijft lang naar de telefoon kijken. {{f}} redt het. Die "nee" blijft.'] } },
  friend_thanks: { t: 'Een oude schuld', d: '{{f}} tikt op een bruiloft tegen {{f_his}} glas, maar niet voor het bruidspaar. Daarna zoekt {{f_he}} je op. "Weet je dat ik hier sta door jou? Die zomer, weet je nog?"', c: {
    hug: ['{{f_him}} vasthouden.', 'Jullie staan daar terwijl de muziek gewoon doorgaat. Je huilt om iets wat jaren geleden goed afliep.'],
    shrug: ['"Dat had jij ook gedaan."', '"Misschien," zegt {{f}}. "Maar jij deed het."'] } },
  group_chat: { t: 'De groep zonder jou', d: 'Iemand laat je per ongeluk een groepschat zien. Hij heet naar jou. {{r}} post er elke dag een foto in, en er zijn 214 berichten.', c: {
    post: ['Er zelf een foto in zetten.', 'De slechtste die je hebt, met een onderschrift dat grappiger is dan al het andere. De groep valt binnen een week stil.', 'Ze maken er een sticker van. Nu heb je de groep alleen maar leven gegeven.'],
    leave: ['Je telefoon uitzetten.', 'Een week stilte. Je leest twee boeken en mist niets wat de moeite waard was.'],
    face: ['{{r}} aanspreken, zonder publiek.', '"Ik dacht niet dat je het wist," zegt {{r}}. {{r_He}} kijkt kleiner dan op het scherm en haalt alles weg.', '{{r}} lacht en neemt het gesprek op.'] } },
  side_job: { t: 'Eigen geld', d: 'Op de deur van de supermarkt hangt een briefje. De pannenkoekenboer zoekt ook iemand. Je broekzak is al weken leeg.', c: {
    super: ['Vakken vullen.', 'Je leert dat oude melk vooraan moet en dat de chef ook bang is voor zijn baas.'],
    kitchen: ['Afwassen bij de pannenkoekenboer.', 'Je handen ruiken permanent naar stroop. Het eerste loon voelt als een lot uit de loterij.'],
    free: ['Liever vrije tijd.', 'Arm maar uitgeslapen. Je leest, je slentert, je wordt iemand.'] } },
  phone_read: { t: 'Meegelezen', d: 'Je telefoon ligt anders dan je hem neerlegde. {{m}} staat bij het aanrecht en zegt iets wat ze alleen kan weten als ze je berichten heeft gelezen.', c: {
    rage: ['Ontploffen.', 'De deur valt zo hard dicht dat er kalk uit het plafond komt. Ze staat nog een tijd aan de andere kant.'],
    talk: ['Vragen waar ze bang voor was.', 'Ze vertelt over haar eigen zestiende jaar. Je wist niet dat ze dat ook had gehad.'],
    code: ['Zwijgen en je code veranderen.', 'Zes cijfers, en een afstand die geen van jullie benoemt.'] } },
  scooter: { t: 'Achterop', d: '{{f}} heeft de scooter van {{f_his}} broer geleend. Zonder dat die broer het weet. Het is laat, het asfalt glimt. "Spring achterop."', c: {
    ride: ['Achterop springen.', 'De stad is van jullie. Alle lichten staan op groen, echt allemaal.', 'De bocht, het grind, en dan de sterren op een plek waar ze niet horen. Je wordt wakker met een slang in je arm.'],
    helmet: ['Alleen met helm.', '{{f}} zucht en haalt er twee. Het ziet er niet uit en het is heerlijk.', 'Jullie schuiven onderuit. De helm heeft een kras waar jouw hoofd had gezeten.'],
    walk: ['Gaan lopen.', 'Het is een uur lopen en het begint te regenen. Je komt heel thuis.'] } },
  leaked_exam: { t: 'Het gelekte examen', d: 'Iemand verkoopt de toetsweek uit een rugzak, veertig euro per vak. De envelop lijkt echt. Je hebt nog niets geleerd.', c: {
    buy: ['Kopen.', 'Elke vraag komt je bekend voor. Je maakt met opzet twee fouten.', 'De docent had de vragen op het laatste moment omgewisseld. Jouw antwoorden passen perfect op een ander examen.'],
    study: ['Zelf gaan leren.', 'Twee nachten, drie pakken koekjes. Je snapt ineens waar het over ging.'],
    report: ['Het melden.', 'Het examen wordt verplaatst. Iedereen weet dat iemand gepraat heeft.'],
    resell: ['Inkopen en doorverkopen.', 'Je houdt er een maandsalaris aan over en een naam die rondgaat.', 'Je verkoopt het aan de zoon van de rector.'] } },
  friend_steals: { t: 'De jas van {{f}}', d: 'Het alarm gaat af als jullie de winkel uit lopen. {{f}} kijkt je aan en je ziet het meteen: de nieuwe jas onder de oude.', c: {
    cover: ['De bewaker aan de praat houden.', 'Je vraagt zo lang door over het retourbeleid dat hij jullie weg wuift.', 'Hij trapt er niet in. Jullie staan samen in een kamertje zonder ramen.'],
    back: ['"Leg terug. Nu."', '{{f}} doet het, woedend. Pas jaren later zegt {{f_he}} er iets over, en dat is "bedankt".'],
    join: ['Er zelf ook een pakken.', 'Jullie lopen naar buiten alsof jullie de winkel bezitten. Het werd te makkelijk.', 'Twee bewakers, één achterdeur, geen uitgang.'] } },
  band_audition: { t: 'Repetitieruimte 3', d: '{{n}} zoekt iemand voor een band. De ruimte ruikt naar natte hond en elektriciteit. "Laat maar horen."', c: {
    own: ['Iets van jezelf spelen.', 'Na twaalf maten valt de drummer in zonder te vragen. Zo begint het dus.', 'Het klonk beter in je slaapkamer. Dat zeggen ze ook, maar aardig.'],
    cover: ['Iets spelen wat iedereen kent.', 'Foutloos en een beetje saai. Je mag blijven.'],
    skip: ['Voor de deur omdraaien.', 'Je hoort ze door de muur spelen. Het is precies jouw muziek.'] } },
  scout: { t: 'De man met de pet', d: 'Na de wedstrijd wacht er een man met een pet en een visitekaartje van een profclub. "We volgen je al een jaar." {{v}} kijkt naar het kaartje en dan naar je schooltas.', c: {
    sign: ['Proefspelen en tekenen.', 'Je tekent met een pen die niet schrijft en dan met een die het wel doet. Alles wordt anders.', 'Na twee weken bellen ze. "Net niet." Je wist niet dat twee woorden zoveel konden wegen.'],
    school: ['Kiezen voor school.', 'Je speelt op zaterdag en je leert op zondag. Soms kijk je op tv naar iemand die jij had kunnen zijn.'],
    terms: ['School laten opnemen in het contract.', 'De man lacht, belt iemand en zegt: "Slim." Je krijgt allebei.', 'De man steekt zijn kaartje weer in zijn zak. "We zoeken spelers, geen advocaten."'] } },
  older_crowd: { t: 'De auto met de lage vering', d: 'Hij stopt elke dag op dezelfde hoek. {{c}} zit achter het stuur, een paar jaar ouder, altijd contant geld. "Jij bent toch die van verderop? Stap in, we rijden een rondje."', c: {
    hang: ['Instappen.', 'Ze lachen om je grappen en vragen nergens naar. Voor het eerst hoor je bij iets waar mensen voor opzij gaan.'],
    polite: ['"Andere keer misschien."', '{{c}} knikt. "Je weet me te vinden." Dat is zo.'],
    no: ['"Nee. En ook niet later."', 'Het wordt stil in de auto. Dan rijdt hij weg, langzaam.'] } },
  package: { t: 'Een pakketje', d: '{{c}} legt een tasje op je schoot. "Breng dit naar de andere kant van {{hometown}}. Niet kijken, niet vragen. Driehonderdvijftig." Het tasje is lichter dan je dacht.', c: {
    carry: ['Het wegbrengen.', 'Iemand doet een deur open, pakt het aan, doet de deur dicht. Het duurt vier seconden. Het geld brandt in je zak.', 'Op het station staat een hond. Hij gaat zitten, recht voor je. Je laat het tasje vallen en rent.'],
    ask: ['Vragen wat erin zit.', '"Als je dat vraagt, ben je niet de juiste," zegt {{c}}. Je bent opgelucht dat hij het zelf zei.'],
    refuse: ['Het tasje teruggeven.', '{{c}} kijkt je lang aan. "Respect," zegt {{c_he}}, en je hoort dat {{c_he}} het niet meent.'] } },
  package_more: { t: 'Aan tafel', d: '{{c}} neemt je mee naar de achterkamer van een café. Er wordt niet geschreeuwd, er wordt koffie geschonken. "Je bent betrouwbaar. Wij zorgen voor onze mensen. Jij voor ons."', c: {
    in: ['Gaan zitten.', 'Iemand schuift een stoel bij. Je hebt geen handtekening gezet en toch weet je dat je iets getekend hebt.'],
    freelance: ['"Losse klussen. Meer niet."', '{{c}} haalt zijn schouders op. Losse mensen worden ook los gelaten.'],
    out: ['Opstaan en stoppen.', 'Niemand houdt je tegen. Je loopt naar huis met je rug recht en je benen van rubber.'] } },
  mirror: { t: 'De spiegel', d: 'Je staat al een kwartier voor de spiegel in de badkamer. Alles wat vorig jaar nog vanzelf ging, zit nu scheef. Er wordt op de deur gebonsd.', c: {
    train: ['Gaan hardlopen.', 'De eerste keer haal je de hoek. In juni haal je de zee.'],
    starve: ['Maaltijden overslaan.', 'Je broek wordt wijder en je wereld smaller. Iemand op school vraagt of het wel gaat.'],
    friendtalk: ['Er met iemand over praten.', '"Jij ook?" zegt die. Jij ook. Iedereen ook, blijkt.'] } },
  climate_march: { t: 'De mars', d: 'De halve school staat op het plein met kartonnen borden. Iemand geeft je een megafoon omdat je toevallig vooraan staat.', c: {
    speech: ['Spreken.', 'Je weet niet waar het vandaan komt, maar het komt. Het staat \'s avonds op het nieuws.', 'De megafoon piept. Je zegt "eh" tegen vierhonderd mensen. Ze klappen toch.'],
    walk: ['De megafoon doorgeven en meelopen.', 'Je stem is schor van het meezingen en je zoekt op internet wat een petitie is.'],
    class: ['Terug naar de les.', 'Er zitten vier leerlingen. Je leert die dag wel iets.'] } },
  graffiti: { t: 'Blauw licht op beton', d: 'Jullie letters zijn bijna af, drie meter hoog onder het viaduct. Dan kleurt het beton blauw. {{f}} laat de spuitbus vallen.', c: {
    run: ['Rennen.', 'Over het spoor, door de struiken, over een hek. Jullie liggen in het gras en kunnen niet stoppen met lachen.', 'Het hek is hoger dan het leek. De agent wacht geduldig tot je beneden bent.'],
    stand: ['Blijven staan.', '"Het is wel mooi," zegt de agent, terwijl ze je naam opschrijft. Je schrobt drie zaterdagen.'],
    blame: ['Naar {{f}} wijzen.', '{{f}} zegt niets. Tegen jou nooit meer iets, om precies te zijn.'] } },
  accused: { t: 'Voor het bureau', d: 'Er is geld verdwenen uit de kas van de klas. De docent heeft jouw tas al op zijn bureau staan. "Wil je me iets vertellen?"', c: {
    calm: ['Rustig uitleggen waar je was.', 'Je noemt tijden, namen, een kassabon. De docent biedt zijn excuses aan voor de hele klas.', 'Je verhaal klopt, maar je stem trilt en hij hoort alleen dat.'],
    shout: ['Schreeuwen dat het belachelijk is.', 'Je had gelijk. Niemand herinnert zich dat deel.'],
    silent: ['Niets zeggen.', 'Het geld ligt een week later achter een kast. Niemand komt het je vertellen.'] } },
  dumped: { t: '"We moeten praten"', d: '{{p}} zit op de schommel in het park. {{p_He}} kijkt naar {{p_his}} schoenen. Je weet al wat er komt voordat het komt.', c: {
    beg: ['Smeken.', '{{p}} begint te huilen en zegt dat {{p_he}} het nog een keer wil proberen. Jullie weten allebei dat dit uitstel is.', '"Maak het niet moeilijker," zegt {{p}}. Dat had je al gedaan.'],
    dignity: ['"Oké. Bedankt dat je het zelf zegt."', 'Je loopt rustig weg, de hoek om, en dan niet meer rustig.'],
    song: ['Er een lied over schrijven.', 'Het is pathetisch en het is het beste wat je ooit gemaakt hebt.'] } },
  runaway: { t: 'Steentjes tegen het raam', d: 'Het is half twee. {{f}} staat in de tuin met een rugzak en een dikke lip. "Ik ga niet terug. Mag ik hier slapen?"', c: {
    hide: ['{{f_him}} binnenlaten en zwijgen.', 'Drie nachten slaapt {{f}} onder je bureau. Dan vindt je {{o_rel}} een vreemde tandenborstel.'],
    parents: ['Je {{o_rel}} wakker maken.', '{{o}} vraagt niets, zet thee en maakt het logeerbed op. Het wordt drie maanden.'],
    money: ['{{f_him}} geld geven voor de trein.', 'Je kijkt {{f_him}} na tot de straat leeg is. Je had meer moeten doen, denk je. Dat denk je lang.'] } },
  rumour: { t: 'Het gerucht', d: 'Je komt de kantine in en het geluid zakt. Blijkbaar heb je dit weekend iets gedaan waar je zelf niet bij was.', c: {
    laugh: ['Het nog mooier maken.', '"En daarna stal ik een paard." Binnen een dag gelooft niemand het eerste deel meer.', 'Je grap landt verkeerd. Nu gaat het gerucht ook over een paard.'],
    source: ['Uitzoeken wie ermee begon.', 'Het spoor loopt via zes mensen naar iemand die zich verveelde.'],
    home: ['Een week thuisblijven.', 'Als je terugkomt, gaat het over iemand anders. Je hebt de week voor niets verstopt gezeten.'] } },
  care_home: { t: 'Kamer 12', d: 'Maatschappelijke stage in het verzorgingshuis. Op kamer 12 zit {{g}}, die volgens het personeel "nergens zin in heeft". Er staat een schaakbord met een halve partij.', c: {
    listen: ['Vragen wie er aan zet is.', '"Al elf jaar jij," zegt {{g}}. {{g_He}} blijkt piloot, dief en dichter te zijn geweest, in die volgorde.'],
    cards: ['Een potje kaarten.', '{{g}} speelt vals en is beledigd dat je het ziet. Je komt volgende week weer.'],
    phone: ['De uren uitzitten op je telefoon.', '{{g}} kijkt naar buiten. Jij naar binnen. De klok tikt voor jullie allebei.'] } },
  mentor_letter: { t: 'Post van kamer 12', d: 'Een envelop met een bibberig handschrift. {{g}} schrijft dat je de enige was die vroeg wie er aan zet was. Er zit een cheque bij en één schaakstuk.', c: {
    read: ['De brief bewaren.', 'De koningin staat voortaan op je bureau. "Zij mag alle kanten op," stond er. "Jij ook."'],
    visit: ['Langsgaan en de partij afmaken.', '{{g}} wint. Natuurlijk wint {{g}}. Jullie spreken af voor een revanche.'] } },
  school_trip: { t: 'Vier dagen Parijs', d: 'Hotel Terminus, kamer 408. Om middernacht staat {{f}} met schoenen aan naast je bed. "De stad is nog wakker. Wij ook."', c: {
    sneak: ['Mee naar buiten.', 'Jullie eten om drie uur \'s nachts crêpes op een brug. Niemand heeft ooit iets beters gegeten.', 'Je docent zit in de lobby met een boek. Hij heeft duidelijk ervaring.'],
    tower: ['Morgen extra vroeg opstaan.', 'Je staat als eerste in de rij en hebt de hele stad voor jezelf, bedekt met mist.'],
    hotel: ['Binnen blijven praten.', 'Jullie kijken uit op een blinde muur en lossen in één nacht alles op.'] } },
  parent_ill: { t: 'De uitslag', d: 'Je {{o_rel}} vraagt of je even wilt gaan zitten. {{o_He}} schenkt thee in en morst. "Ze hebben iets gevonden. Het is behandelbaar, zeggen ze."', c: {
    care: ['Alles laten vallen en helpen.', 'Je leert koken, pillen tellen en doen alsof. {{o}} knapt op en vergeet nooit wie er was.'],
    away: ['Zo min mogelijk thuis zijn.', 'Je bent overal behalve daar. {{o}} zegt dat {{o_he}} het begrijpt, en dat maakt het erger.'],
    balance: ['Je dagen verdelen.', 'Maandag ziekenhuis, dinsdag je eigen leven. Je bent op beide plekken een beetje te laat.'] } },
  viral: { t: '1,2 miljoen keer bekeken', d: 'Je zette iets doms online voor je ging slapen. Je wordt wakker met een gloeiend hete telefoon. Vreemden in Brazilië kennen je naam.', c: {
    more: ['Er meteen nog een maken.', 'Het tweede filmpje is beter. Iemand in de trein vraagt om een foto.', 'Het tweede filmpje is niet grappig en dat laten ze je weten, in zestien talen.'],
    delete: ['Het verwijderen.', 'Stilte. Je merkt pas nu hoe hard het was.'],
    sell: ['De rechten verkopen.', 'Een frisdrankmerk betaalt je meer dan een maand werken. Je gezicht staat nu op een bus.'] } },
  fight_back: { t: 'Achter de gymzaal', d: 'Drie jongens staan om iemand heen. Het is {{n}} uit de parallelklas. {{n_His}} bril ligt al op de grond. Je kunt ook gewoon doorlopen.', c: {
    step: ['Ertussen gaan staan.', '"Zoek een hobby," zeg je, en tot je eigen verbazing werkt het.', 'Het levert je een blauw oog op en een vriend voor het leven.'],
    film: ['Filmen.', 'Je hebt bewijs. Je hebt ook {{n_his}} gezicht gezien toen {{n_he}} zag dat je filmde.'],
    teacher: ['Een docent halen.', 'Die rent. Jij rent mee. {{n}} knikt je toe.'] } },
  smoke: { t: 'De hoek bij de containers', d: 'Iedereen die iets voorstelt staat in de pauze bij de containers. Iemand houdt je een pakje voor, alsof het niets is.', c: {
    try: ['Aannemen.', 'Je hoest tot je tranen in je ogen hebt. In de winter hoest je niet meer. Dat is niet beter.'],
    pretend: ['Doen alsof.', 'Je blaast rook uit die je nooit hebt ingeademd. Niemand ziet het.'],
    no: ['"Nee, dank je."', 'Er valt een stilte van drie seconden. Dan gaat het gesprek gewoon verder. Dat was alles.'] } },
  exam_night: { t: 'De nacht voor het eindexamen', d: 'Morgen om negen uur. Je kamer ligt vol samenvattingen in drie kleuren. {{f}} stuurt: "slaap jij al?"', c: {
    cram: ['Doorgaan tot het licht wordt.', 'De eerste vraag gaat over bladzijde 212. Daar was je om vier uur.', 'Je weet alles nog, alleen niet in welke volgorde.'],
    sleep: ['Gaan slapen.', 'Je hoofd is helder en dat blijkt ook een vak te zijn.'],
    friend: ['Elkaar overhoren aan de telefoon.', 'Jullie vallen allebei in slaap met de lijn nog open.'] } },
  driving: { t: 'De examinator', d: 'Hij heeft een klembord en geen gezichtsuitdrukking. "Rijdt u maar weg." Je rechterbeen trilt.', c: {
    confident: ['Rijden alsof je het al jaren doet.', '"Vlot," zegt hij. Het klinkt als een compliment. Je bent geslaagd.', '"Vlot," zegt hij. Het klonk als een compliment. Je bent gezakt.'],
    careful: ['Alles drie keer controleren.', 'Je kijkt zo vaak in de spiegels dat hij ervan glimlacht. Geslaagd.', 'Je wacht tot de rotonde leeg is. Dat is hij op dinsdagmiddag nooit.'],
    bike: ['Afzien van het examen en gaan fietsen.', 'Je spaart een fortuin en krijgt kuiten van staal.'] } },
  concert: { t: 'De laatste kaartjes', d: 'Jullie favoriete band speelt één keer in {{hometown}}. {{f}} en jij staan buiten in de rij en het begint al te dreunen.', c: {
    front: ['Helemaal naar voren.', 'De zanger wijst jullie kant op. Je weet zeker dat het voor jou was. {{f}} ook.'],
    fence: ['Over het hek.', 'Twee seconden angst, twee uur geluk.', 'Je broek blijft hangen. Jij ook. Jullie horen het concert vanaf de parkeerplaats.'],
    give: ['Je kaartje geven aan een huilend meisje.', 'Je staat buiten in de regen te luisteren en voelt je vreemd genoeg de rijkste van de straat.'] } },
  career_day: { t: 'Wat wil je worden?', d: 'De decaan schuift haar bril omhoog. Op haar bureau staat een cactus en een bordje met "MOGELIJKHEDEN". Ze wacht met de pen in de aanslag.', c: {
    honest: ['Eerlijk zeggen wat je droomt.', 'Ze schrijft het op zonder te lachen. "Dan moeten we een plan maken," zegt ze.'],
    expected: ['Zeggen wat iedereen verwacht.', 'Iedereen is tevreden. Je leest het terug en herkent er niemand in.'],
    rich: ['"Rijk."', '"Dat is geen beroep," zegt ze. "Nog niet," zeg jij.'] } },
  sibling_secret: { t: 'Betrapt', d: 'Om vier uur \'s ochtends kom je {{b}} tegen op de trap, met schoenen in de hand en glitter in {{b_his}} haar. Boven gaat het licht aan.', c: {
    keep: ['"Ik was het, ik had dorst."', '{{b}} glipt langs je naar boven. Je hebt nu voor altijd iets tegoed.'],
    tell: ['Het aan je {{o_rel}} vertellen.', '{{b}} heeft een maand huisarrest en kijkt je een maand niet aan.'],
    price: ['Zwijgen, tegen betaling.', 'Je zakgeld verdubbelt tijdelijk. {{b}} noemt je "de belastingdienst".'] } },
};
