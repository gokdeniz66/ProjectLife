import type { EventTexts } from '../../../types';

export const work: EventTexts = {
  job_or_crime: { t: 'Twee telefoontjes', d: 'Binnen een uur gaat je telefoon twee keer. De eerste biedt je een eerlijke baan voor een eerlijk loon. De tweede is {{c}}: "Waarom zou je een jaar werken voor wat wij in een maand doen?"', c: {
    legit: ['De eerlijke baan.', 'Op maandag krijg je een pasje met je foto erop. Je kijkt er serieus op. Dat ben je ook.'],
    illegal: ['Ja zeggen tegen {{c}}.', 'Het geld komt in een schoenendoos. De eerste nacht ligt hij onder je bed en slaap je geen minuut.'],
    negotiate: ['De eerste terugbellen en meer vragen.', '"Je hebt lef," zegt de stem. Je krijgt het.', 'Ze bellen later terug om te zeggen dat ze iemand anders hebben.'],
    neither: ['Allebei afzeggen.', 'Je kiest voor iets wat er nog niet is. Het is eng en het is van jou.'] } },
  stolen_idea: { t: 'Dia nummer zeven', d: '{{k}} klikt door naar dia zeven en daar staat jouw idee. Jouw woorden, zelfs jouw spelfout. De zaal knikt goedkeurend naar {{k_him}}.', c: {
    public: ['"Mag ik dat even toelichten? Het is van mij."', 'Je kent de cijfers uit je hoofd. {{k}} niet. Het wordt snel duidelijk.', 'Je klinkt verbitterd en {{k}} klinkt verbaasd. Verbaasd wint.'],
    private: ['{{k_him}} na afloop apart nemen.', '{{k}} wordt knalrood. In de notulen staat later jouw naam, vetgedrukt.'],
    swallow: ['Niets zeggen.', 'Je maakt in je hoofd de perfecte toespraak. Om half vier \'s nachts.'] } },
  boss_weekend: { t: 'Vrijdag, 16.52 uur', d: '{{b}} leunt tegen je bureau. Dat doet {{b_he}} alleen als het iets kost. "Jij hebt dit weekend toch niets bijzonders?"', c: {
    yes: ['"Nee hoor, zeg het maar."', 'Maandagochtend ligt het er, perfect. {{b}} ziet het. Je weekend is op.'],
    no: ['"Jawel. Ik ben vrij."', 'Er valt een stilte. Je gaat naar zee. De wereld vergaat niet.'],
    trade: ['"Prima, tegen dubbel tarief."', '{{b}} grijnst. "Goed. Maar dan wil ik het ook dubbel zo goed."', '"Laat maar," zegt {{b}}, en loopt naar het volgende bureau.'] } },
  big_mistake: { t: 'Verzonden', d: 'Je drukt op verzenden en ziet het een halve seconde later. Een nul te veel, naar de grootste klant. {{b}} zit twee deuren verder.', c: {
    own: ['Naar {{b}} lopen en het zeggen.', '{{b}} vloekt, belt en lost het op. "Goed dat je meteen kwam. De meesten doen dat niet."', '{{b}} waardeert je eerlijkheid. De klant niet.'],
    hide: ['Het stil proberen recht te zetten.', 'Het lukt. Je bent de enige die het weet, en je denkt er elke vrijdag aan.', 'Drie weken later vindt iemand het, met jouw naam en het tijdstip.'],
    blame: ['Laten doorschemeren dat {{k}} het deed.', '{{k}} krijgt de schuld. {{k_He}} weet wie het was. {{k_He}} zal het altijd weten.'] } },
  headhunter: { t: 'Een onbekend nummer', d: '"Ik bel over een vertrouwelijke kwestie," zegt een stem die naar dure koffie klinkt. De concurrent biedt {{amt}} per jaar meer. Je doet de deur van de vergaderkamer dicht.', c: {
    go: ['Overstappen.', 'Nieuw bureau, nieuwe namen, een plant die je moet verdienen. Je rug is weer recht.'],
    leverage: ['Er hier mee naar boven lopen.', 'Je noemt het bedrag. Er wordt gebeld. Je blijft, voor meer.', '"Dan wensen we je succes daar," zeggen ze. Je blijft, voor hetzelfde en met een rood hoofd.'],
    stay: ['Bedanken.', 'Je vertelt het niemand. Toch weet iedereen het tegen vrijdag.'] } },
  whistle: { t: 'De verkeerde map', d: 'Je opende de verkeerde map. Nu weet je dat {{b}} al jaren rapporten laat aanpassen. Er zijn mensen ziek van geworden. Je cursor staat op "Sluiten".', c: {
    blow: ['Naar buiten brengen.', 'Het staat op alle voorpagina\'s. Jij staat op straat. Een onbekende houdt je op straat aan en zegt alleen: "Mijn moeder was er een van. Dank je."'],
    hush: ['Laten merken dat je het weet.', 'Er staat een "bonus" op je rekening. Niemand zegt waarvoor.'],
    look: ['De map sluiten.', 'Je zoekt de bijsluiter van je eigen geweten. Hij is zoek.'] } },
  office_party: { t: 'De personeelsborrel', d: 'Om elf uur wordt er een karaokemachine binnengereden. {{b}} heeft {{b_his}} das om {{b_his}} hoofd. {{k}} schuift een microfoon jouw kant op.', c: {
    karaoke: ['Zingen.', 'Bij het refrein staat iedereen op een stoel. Je heet vanaf maandag "maestro".', 'Je kiest een nummer van acht minuten. Ze klappen uit beleefdheid en herkenning.'],
    early: ['Op tijd naar huis.', 'Je leest de volgende dag in de groepsapp wat je gemist hebt. Je bent vooral opgelucht.'],
    truth: ['{{b}} zeggen wat er echt moet veranderen.', '{{b}} wordt ineens nuchter. Maandag word je binnengeroepen. Met een notitieblok, niet met een doos.', '{{b}} wordt ineens nuchter. Jij helaas ook.'] } },
  intern: { t: 'De stagiair', d: '{{n}} is er drie dagen en heeft alleen nog koffie gehaald. Nu staat {{n_he}} naast je bureau met een schrift vol vragen en doet alsof {{n_he}} toevallig langsliep.', c: {
    teach: ['Een stoel pakken.', 'Je legt alles uit wat jij indertijd zelf had willen horen. {{n}} schrijft sneller dan jij praat.'],
    use: ['{{n_him}} je rotklussen geven.', 'Jouw bureau was nog nooit zo leeg en {{n_his}} ogen nog nooit zo dof.'],
    ignore: ['"Vraag het maar aan iemand anders."', '{{n}} klapt het schrift dicht en gaat koffie halen.'] } },
  intern_returns: { t: 'Van koffie naar directie', d: 'Op het podium van een congres staat {{n}}, in een pak dat past. "Wie mij alles geleerd heeft?" {{n_He}} wijst de zaal in. Naar jou.', c: {
    proud: ['Gaan staan.', 'Ze klappen, en jij kijkt achterom om te zien voor wie.'],
    favour: ['Na afloop over een klus beginnen.', '"Natuurlijk," zegt {{n}}. De factuur wordt binnen een week betaald.'] } },
  burnout_sign: { t: 'De sleutels in de koelkast', d: 'Je zoekt al een half uur je sleutels. Ze liggen in de koelkast. Gisteren stond je bij de supermarkt en wist je niet meer hoe je daar was gekomen.', c: {
    stop: ['Je ziekmelden.', 'De eerste week slaap je. De tweede hoor je weer vogels.'],
    coffee: ['Nog een kop koffie.', 'Je haalt elke deadline. Je handen trillen nu ook als je stilzit.'],
    four: ['Vier dagen gaan werken.', 'Minder geld, een vrije woensdag en een hobby waar niemand iets aan heeft.'] } },
  strike: { t: 'De vlag', d: 'Morgen legt iedereen het werk neer. {{k}} deelt hesjes uit. De directie heeft laten weten dat ze zullen kijken wie er wel komt.', c: {
    front: ['Vooraan lopen met de vlag.', 'Het regent, jullie zingen, en na negen dagen krijgen jullie gelijk en vijf procent.'],
    work: ['Gaan werken.', 'Je loopt door een haag van collega\'s. Niemand zegt iets, en dat is oorverdovend.'],
    soup: ['Soep brengen.', 'Veertig liter. Je naam staat later op het spandoek.'] } },
  job_medicine: { t: 'Kwart voor vijf, kamer 3', d: 'De specialist staat vast in het verkeer. De patiënt op kamer 3 heeft die tijd niet. Alle ogen gaan van de monitor naar jou.', c: {
    procedure: ['Het zelf doen.', 'Je handen weten het voor je hoofd het weet. De piep wordt weer een ritme. Op de gang ga je op de grond zitten.', 'Je deed alles goed. Soms is dat niet genoeg. Je vertelt het zelf aan de familie.'],
    senior: ['Via de telefoon laten meekijken.', 'Zijn stem is kalm, jouw handen ook. Samen halen jullie het net.'],
    hand: ['Blijven zitten en een hand vasthouden.', 'Je weet dat er niets meer te winnen is. Behalve dit.'] } },
  job_law: { t: 'De cliënt liegt', d: 'Vijf minuten voor de zitting zegt je cliënt: "Oké. Ik heb het wel gedaan." Hij lacht erbij. Buiten zit het slachtoffer op een bankje.', c: {
    win: ['Doen waarvoor je betaald wordt.', 'Je vindt de fout in het dossier. Vrijspraak. Hij wil je een high five geven.', 'De rechter kijkt naar hem en weet het. Je bent bijna opgelucht.'],
    drop: ['De zaak neerleggen.', 'Je kantoor is woedend. Je slaapt die nacht acht uur.'],
    settle: ['Een schikking forceren.', 'Niemand is tevreden. Dat heet bij jullie op kantoor een goede schikking.'] } },
  job_teaching: { t: 'Na de bel', d: 'De klas is leeg, op {{n}} na. {{n_He}} doet alsof {{n_he}} {{n_his}} tas inpakt. Al tien minuten. "Moet u altijd zo snel weg?"', c: {
    stay: ['Je jas weer ophangen.', 'Jullie praten tot de conciërge het licht uitdoet. Er verandert die middag iets, al weet geen van jullie dat nog.'],
    report: ['Het melden bij het zorgteam.', 'Iemand belt aan bij {{n}} thuis. Het was nodig, blijkt.'],
    bell: ['"Ja, sorry, ik heb een vergadering."', 'De vergadering gaat over betrokkenheid.'] } },
  pupil_letter: { t: 'Post op school', d: 'Een dikke envelop, doorgestuurd via drie adressen. {{n}} schrijft: "U weet het vast niet meer, maar op een dinsdag hing u uw jas weer op. Ik ben nu zelf docent."', c: {
    frame: ['De brief inlijsten.', 'Hij hangt op de wc, want daar leest iedereen hem.'],
    call: ['Meteen bellen.', '"Wist u dat nog?" vraagt {{n}}. Je weet het nog. Je had een vergadering.'] } },
  job_tech: { t: '03.12 uur: alles ligt plat', d: 'Je telefoon heeft veertien meldingen en ze zijn allemaal rood. Half het land kan niet pinnen. Het laatste stuk code was van jou.', c: {
    night: ['Inloggen en het alleen oplossen.', 'Om zes uur vind je het: één komma. Je wordt een legende met wallen.', 'Je lost één ding op en breekt er drie.'],
    team: ['Iedereen wakker bellen.', 'Zes mensen in pyjama op een scherm. Het duurt een uur en het wordt bijna gezellig.'],
    honest: ['Meteen melden dat het jouw fout was.', 'Je schrijft een verslag zonder smoesjes. Het wordt later lesmateriaal.'] } },
  job_police: { t: 'Derde verdieping, geen lift', d: 'Achter de deur klinkt geschreeuw en dan niets meer. De versterking is er over zes minuten. Een kinderfietsje ligt in het trappenhuis.', c: {
    door: ['Nu naar binnen.', 'Je draagt een meisje van vijf naar beneden. Ze laat je kraag niet los, ook niet voor de ambulance.', 'Je haalt haar eruit. Het mes zag je te laat. Op je ziekenhuisbed ligt de volgende dag een tekening van een politieauto.'],
    backup: ['Wachten op versterking.', 'De langste zes minuten van je loopbaan. Het loopt goed af. Je hoort die stilte nog lang.'],
    talk: ['Door de deur heen praten.', 'Je praat over voetbal, over honden, over morgen. Na een uur gaat het slot open.', 'Je praat een uur. Het helpt niet, en je blijft je eigen zinnen terughoren.'] } },
  job_build: { t: 'De steiger kraakt', d: 'Het waait te hard en de planning loopt achter. De opzichter wijst omhoog. {{k}} kijkt naar de steiger en slaat een kruisje.', c: {
    stop: ['Het werk stilleggen.', 'Een uur later waait er een plank af, precies waar {{k}} had gestaan. Niemand zegt iets. Iedereen knikt.'],
    go: ['Gewoon naar boven.', 'Het houdt. Er is een bonus, en knieën die pas \'s avonds trillen.', 'Het houdt niet.'],
    self: ['Alleen gaan, de rest beneden laten.', 'Je zet de laatste bouten in de wind. Je hoort jezelf hardop zingen.'] } },
  job_kitchen: { t: 'Tafel 9', d: 'Aan tafel 9 zit een vrouw alleen, met een notitieboekje. De ober wordt wit. "Dat is ze. Van de gids." De chef is ziek. Jij niet.', c: {
    special: ['Iets maken wat niet op de kaart staat.', 'Ze schrijft lang. Dan vraagt ze je naam, en hoe je die spelt.', 'Ze schrijft kort. "Moedig" blijkt in recensies geen compliment.'],
    menu: ['Gewoon de kaart, foutloos.', '"Degelijk," schrijft ze. Er is een wereld waarin dat goed nieuws is.'],
    speak: ['Haar vragen waarom ze altijd alleen eet.', 'Ze legt haar pen neer. Jullie praten tot sluitingstijd. Er komt nooit een recensie.'] } },
  job_retail: { t: 'Zelfscankassa 6', d: 'Een oude man heeft alles gescand behalve de kaas. Hij kijkt naar de kaas. Jij kijkt naar de kaas. Hij heeft een jas aan uit een ander tijdperk.', c: {
    pay: ['De kaas zelf betalen.', '"U was iets vergeten, dat heb ik voor u gedaan." Hij weet het. Hij salueert.'],
    rules: ['De regels volgen.', 'Er komt een formulier. Hij spelt zijn naam twee keer, heel netjes.'],
    turn: ['De andere kant op kijken.', 'Je vult met grote aandacht een bak paprika\'s bij.'] } },
  job_corporate: { t: 'Lijst van veertig', d: 'Er ligt een lijst met veertig namen op tafel. Eronder is ruimte voor jouw handtekening. Nummer zeventien is {{k}}. "Het is niets persoonlijks," zegt iemand.', c: {
    sign: ['Tekenen.', 'Je krijgt een bonus op de dag dat zij hun dozen inpakken. {{k}} kijkt je niet aan. Of juist wel.'],
    fight: ['Een ander plan voorleggen.', 'Je rekent de hele nacht. Het kan, met één directieauto minder en niemand op straat.', 'Ze luisteren beleefd. De lijst wordt eenenveertig namen lang, of bijna.'],
    first: ['Je eigen naam bovenaan zetten.', 'Je schuift de lijst terug. Het wordt heel stil. De volgende dag loop je langs de haven met een doos en een licht hoofd.'] } },
  job_acting: { t: 'Drie scripts', d: 'Je agent gooit drie scripts op tafel. Het ene heeft ontploffingen, het andere heeft stilte, het derde heeft een toneel en achtennegentig stoelen.', c: {
    blockbuster: ['De ontploffingen.', 'Er komt een actiefiguurtje van je. Het lijkt niet, maar het verkoopt.', 'De film flopt. Het actiefiguurtje ligt in de bak met afgeprijsd speelgoed.'],
    indie: ['De stilte.', 'Elf draaidagen, een geleende jas, één blik in de laatste scène. Je naam wordt voorgelezen uit een envelop.', 'Acht mensen zien de film. Een van hen schrijft je een brief van zes kantjes.'],
    theatre: ['De achtennegentig stoelen.', 'Elke avond hoor je iemand op rij drie huilen. Daar doe je het voor.'] } },
  job_music: { t: 'Het contract is 64 pagina\'s', d: 'De vrouw van de platenmaatschappij draait haar pen rond. "Iedereen tekent op pagina 64. Niemand leest pagina 31." In je zak zit een demo van gisternacht.', c: {
    contract: ['Pagina 31 lezen en dan tekenen.', 'Je streept twee regels door. Ze glimlacht. "Eindelijk." Binnen een jaar hangt je gezicht op stations.', 'Je snapte pagina 31 niet, maar je tekende wel. Je bent beroemd en blut.'],
    indie: ['Alles zelf blijven doen.', 'Je vouwt zelf de hoesjes. Je kent je fans bij naam, allemaal.'],
    song: ['De demo laten horen.', 'Ze zet haar koptelefoon af en zegt een tijdje niets. In juni zingt het hele land hem onder de douche.', '"Leuk," zegt ze. Je weet wat leuk betekent.'] } },
  job_sports: { t: 'De laatste minuut', d: 'Gelijkspel. Veertigduizend mensen. De bal ligt stil en iedereen kijkt wie hem pakt. Je hoort alleen je eigen adem.', c: {
    take: ['Hem zelf nemen.', 'Een geluid alsof de zee omvalt. Ze tillen je op. Je ziet de hemel en lichten en niets anders.', 'De lat. Het geluid van de lat hoor je nog in je slaap.'],
    pass: ['Hem aan de jongste geven.', 'Hij scoort en rent recht naar jou toe. De camera\'s missen het.'],
    needle: ['Vlak daarvoor: wat de dokter je aanbood.', 'Je was nog nooit zo snel. Je was ook nog nooit zo stil in de kleedkamer.'] } },
  doping_test: { t: 'Flesje B', d: 'Twee mensen in witte jassen wachten bij je kluisje. Flesje A was positief. Ze gaan nu flesje B openen. Je kent de uitslag al.', c: {
    confess: ['Het toegeven voor ze het openen.', 'De zaal met journalisten is klein en warm. Je leest het voor van een papiertje en mist geen woord.'],
    deny: ['Zeggen dat het een fout is.', 'Er blijkt geknoeid met het zegel. Je bent vrij. Je weet wat je weet.', 'Flesje B. Alle shirts met jouw naam worden die week teruggestuurd.'] } },
  job_politics: { t: 'De motie', d: 'Morgen wordt er gestemd. Het is slecht voor het land en goed voor de partij. Iedereen vindt dat je moet meestemmen. Je geweten stuurt een vraagteken.', c: {
    principle: ['Tegenstemmen, als enige.', 'Eén hand omhoog in een volle zaal. De volgende ochtend staan er bloemen bij je kantoor.', 'Ze zetten je achterin. Letterlijk. Vanaf daar zie je alles wel heel goed.'],
    deal: ['Je stem ruilen voor iets anders.', 'Iedereen krijgt wat. Er wordt een hand geschud die een beetje plakt.'],
    crowd: ['Het op televisie uitvechten.', 'Je zegt in twaalf seconden wat zij in een uur niet kunnen. Het land praat erover.', 'De microfoon stond al aan. Het land praat erover.'] } },
  fame_price: { t: 'In de struiken', d: 'Er zit iemand met een telelens in je heg. Morgen staat het overal: jij, in een oude joggingbroek, met de vuilnis. "Mag ik één lachje?" vraagt de heg.', c: {
    sue: ['Je advocaat bellen.', 'Je wint een bedrag en een hogere heg.'],
    post: ['Zelf de lelijkste foto plaatsen.', 'Het internet sluit je in de armen. Joggingbroeken raken uitverkocht.'],
    vanish: ['Een jaar verdwijnen.', 'In een dorp zonder bereik noemt de bakker je "die van het halfje bruin". Je slaapt als een kind.'] } },
  jobless_morning: { t: 'Maandag zonder wekker', d: 'Het is half elf. Buiten heeft iedereen ergens heen te gaan. Op je scherm staat voor de vierde keer deze week: "Helaas moeten wij u mededelen".', c: {
    routine: ['Een dagindeling maken en je eraan houden.', 'Opstaan om acht uur, drie brieven, een rondje lopen. Je merkt dat je weer rechtop loopt.'],
    anything: ['Het eerste aannemen wat er is.', 'Het is geen droom. Het is een rooster, een schort en weer geld op de vijfentwintigste.'],
    sofa: ['Blijven liggen.', 'De dagen krijgen dezelfde kleur als de bank.'] } },
  hot_tip: { t: 'Een zekerheidje', d: 'Je kapper, je zwager en een man in de sauna zeggen in één week hetzelfde: koop dit, nu. Je zou {{amt}} kunnen inleggen. De grafiek lijkt op een raket.', c: {
    all: ['Alles wat je daarvoor over hebt.', 'Je verkoopt op de top. Puur toeval. Je vertelt iedereen dat het inzicht was.', 'De raket bleek vuurwerk.'],
    small: ['Een klein beetje, voor het idee.', 'Je koopt van de winst een heel goede kaas.', 'Je verliest een weekendje weg en leert een woord: volatiel.'],
    no: ['Nee. Als de kapper het weet, is het te laat.', 'In het najaar is de kapper weer gewoon kapper.'] } },
  crash: { t: 'Rood', d: 'Op elk scherm in de stad staat dezelfde dalende lijn. Je beleggingen zijn sinds het ontbijt een derde minder waard. Je telefoon is warm van het kijken.', c: {
    hold: ['Niets doen.', 'Het moeilijkste wat er is. Je verwijdert de app en gaat de tuin in.'],
    sell: ['Alles verkopen.', 'Je redt wat er te redden valt. Het voelt als een brandtrap.'],
    buy: ['Juist nu bijkopen.', 'Je hand trilt als je bevestigt. Twee jaar later noemen ze je een visionair.', 'Het kon nog lager. Dat wist je nog niet.'] } },
  crash_after: { t: 'Het herstel', d: 'Je had de app weer geïnstalleerd zonder te kijken. Nu kijk je. De lijn is niet alleen terug, hij is voorbij waar hij was.', c: {
    smile: ['Glimlachen en laten staan.', 'Je vertelt het alleen aan de kat.'],
    cash: ['Verkopen zolang het goed is.', 'Je slaapt op een berg rust.'] } },
  tax_letter: { t: 'Een blauwe envelop', d: 'De aangifte moet voor middernacht binnen zijn. Er is één vakje waar je over twijfelt. Het gaat om ongeveer {{amt}}.', c: {
    honest: ['Het eerlijk invullen.', 'Je krijgt geld terug. Je kijkt drie keer of het klopt.', 'Je moet bijbetalen. Je geweten is schoon en je rekening ook.'],
    creative: ['Het creatief invullen.', 'Niemand ziet het. Je geeft jezelf een complimentje en een knoop in je maag.', 'Iemand ziet het. De brief die volgt is niet blauw maar wit, en dat is erger.'],
    expert: ['Er iemand voor betalen.', 'Ze drinkt thee, zucht twee keer en bespaart je meer dan ze kost.'] } },
  car_dies: { t: 'Op de vluchtstrook', d: 'Het begint met een lampje, dan een geur, dan stilte. De monteur veegt zijn handen af, lang genoeg om slecht nieuws te zijn. {{amt}}.', c: {
    repair: ['Betalen.', 'Hij rijdt weer. Hij kijkt je wel aan alsof hij dit nog eens gaat doen.'],
    self: ['Het zelf repareren.', 'Veertig video\'s en één zaterdag. Hij start. Je gilt zo hard dat de buren naar buiten komen.', 'Je houdt onderdelen over. Dat hoort niet.'],
    bike: ['Hem wegdoen en gaan fietsen.', 'Je haalt de file elke ochtend in en groet.'] } },
  dream_buy: { t: 'De etalage', d: 'Je loopt er al weken langs. Hij staat er nog. {{amt}}, en de verkoper groet je inmiddels. Je hebt het geld. Dat is het gevaarlijke.', c: {
    buy: ['Kopen.', 'Je rijdt of draagt of streelt het naar huis. De eerste maand kijk je er elke avond naar.'],
    walk: ['Doorlopen.', 'Een week later staat er iets anders. Je was het bijna al vergeten.'],
    someone: ['Iets kopen voor iemand anders.', 'Het gezicht bij het uitpakken gaat langer mee dan het cadeau.'] } },
  rich_strangers: { t: 'Nieuwe vrienden', d: 'Sinds je naam in de krant stond, heb je opvallend veel neven. Vandaag is er {{n}}, met een map en een aangrijpend verhaal.', c: {
    fund: ['Een fonds oprichten met heldere regels.', 'Je neven vallen af. Veertien studenten niet.'],
    suspicious: ['De deur dichthouden.', 'Je hebt gelijk en niemand om het tegen te zeggen.'],
    listen: ['Luisteren en investeren.', 'Het verhaal was echt, en het plan was goed. Je rijdt samen langs het eerste gebouw.', 'De map was van iemand anders. Het verhaal ook.'] } },
  empty_mansion: { t: 'Elf kamers', d: 'Je hoort je eigen voetstappen. Er is een kamer waar je al sinds maart niet bent geweest. Vanavond eet je een boterham boven de gootsteen, met uitzicht op een zwembad.', c: {
    invite: ['Iedereen uitnodigen die je kent.', 'Er staat een tent in de woonkamer en iemand heeft de lift gesloopt. Het is eindelijk een huis.'],
    buy: ['Er nog iets bij kopen.', 'Het wordt bezorgd op een dinsdag. Woensdag ben je eraan gewend.'],
    give: ['Het meeste weggeven.', 'In een wijk waar niemand je kent, gaat een bibliotheek open. Je komt er stiekem lezen.'] } },
  lottery: { t: 'Het lot op de koelkast', d: 'Je was vergeten dat je er een had. Het hangt onder een magneet in de vorm van een kaas. De trekking was gisteren.', c: {
    check: ['Kijken.', 'Je leest de nummers. Je leest ze nog eens. Je gaat op de keukenvloer zitten en belt je moeder, of wie daar het dichtst bij komt.', 'Twintig euro. Je koopt er een nieuw lot van en een ijsje.'],
    give: ['Het weggeven aan de krantenbezorger, zonder te kijken.', 'Hij belt de volgende ochtend bij je aan. Huilend. Hij wil delen. Je zegt nee en weet niet waarom.', 'Hij wint een koelkastmagneet. Jullie lachen er nog vaak om.'] } },
  biz_review: { t: 'Eén ster', d: '"Nooit weer. De eigenaar lachte niet." De recensie over {{biz}} is al vierduizend keer gedeeld. Je vinger hangt boven "Beantwoorden".', c: {
    reply: ['Antwoorden met humor.', '"U heeft gelijk. Ik oefen nu voor de spiegel." Er staat de volgende dag een rij.', 'Humor is lastig in tekst. Het worden achtduizend keer.'],
    fix: ['De klant bellen en het goedmaken.', 'Ze had een rotdag. Jij ook. Ze past de recensie aan naar vijf sterren en een hartje.'],
    ignore: ['Niets doen.', 'Het waait over. Niet helemaal.'] } },
  biz_offer: { t: 'Een lunch die niemand betaalt', d: 'Ze hebben alle drie hetzelfde horloge om. Ze willen {{biz}} overnemen voor {{amt}}. "Met alle respect voor wat u hier heeft neergezet."', c: {
    sell: ['Verkopen.', 'Je tekent acht keer. In de auto voel je iets wat op vrijheid lijkt, en op iets kwijt zijn.'],
    double: ['Opstaan en zeggen dat het te weinig is.', 'Ze laten je tot aan de deur komen. Dan: "Ga zitten."', 'Ze laten je tot aan de deur komen. Je hoort geen "ga zitten".'],
    keep: ['"Het is niet te koop."', 'Je loopt terug, doet het licht aan en zet de stoelen recht. Jouw stoelen.'] } },
  biz_employee: { t: 'De kas klopt niet', d: 'Er mist elke week een beetje bij {{biz}}. Op de camera is het {{n}}, je beste kracht. {{n_He}} kijkt voor {{n_he}} het doet heel even naar het plafond.', c: {
    chance: ['{{n_him}} vragen wat er aan de hand is.', 'Een deurwaarder, drie kinderen, te trots om iets te zeggen. Jullie maken een regeling. {{n}} werkt er over twintig jaar nog.', '{{n}} huilt, belooft alles, en is er maandag niet meer. De kas ook niet.'],
    fire: ['{{n_him}} ontslaan.', 'Het is correct afgehandeld. De koffie smaakt die middag nergens naar.'],
    police: ['Aangifte doen.', 'Twee agenten, een lunchpauze, een lege haak aan de kapstok.'] } },
  first_place: { t: 'Een eigen sleutel', d: 'De huurbaas noemt het "knus". Je kunt vanuit het bed de koelkast openen. Je {{o_rel}} staat in de deuropening en zoekt naar iets aardigs.', c: {
    attic: ['De zolderkamer nemen.', 'De eerste nacht hoor je elk geluid. De tweede nacht zijn het jouw geluiden.'],
    shared: ['Liever een kamer in een studentenhuis.', 'Zeven mensen, één pan, een schimmel met een naam. De beste jaren beginnen zo.'],
    stay: ['Toch nog even thuis blijven.', '{{o}} zegt niets, maar er staat die avond appeltaart.'] } },
  neighbours: { t: 'Bovenburen', d: 'Het is elf uur en boven je wordt er gedanst. Of verhuisd. Of een paard gehouden. De lamp schommelt op de maat.', c: {
    cake: ['Met een taart aanbellen.', '{{n}} schrikt zich een ongeluk en vraagt je binnen. Het was tapdansen.', '{{n}} neemt de taart aan en doet de deur dicht. Het dansen gaat door, nu met taart.'],
    broom: ['Met een bezem tegen het plafond.', 'Er wordt teruggeklopt. In ritme.'],
    join: ['Naar boven gaan en meedoen.', 'Om drie uur klopt iemand van beneden tegen het plafond.'] } },
  burst_pipe: { t: 'Waterballet', d: 'Je stapt uit bed in iets wat gisteren nog een vloer was. Er drijft een slof voorbij. De loodgieter noemt {{amt}} en noemt dat een vriendenprijs.', c: {
    plumber: ['Laten repareren.', 'Hij fluit, hij tikt ergens op en het is klaar. Je betaalde voor het weten waar.'],
    self: ['Zelf de kruipruimte in.', 'Je komt boven als een monster, maar een droog monster.', 'De buren beneden willen je ook even spreken.'],
    bucket: ['Er een emmer onder zetten.', 'De emmer wordt een bak. De bak wordt een badkuip. Het plafond krijgt een mening.'] } },
  wall_find: { t: 'Achter het behang', d: 'Bij het verbouwen valt er een blikken trommel uit de muur. Brieven uit een andere tijd, een ring, en een foto van twee mensen voor jouw voordeur.', c: {
    search: ['Uitzoeken van wie het was.', 'Haar kleindochter woont twee straten verder. Ze doet de ring om en hij past.'],
    keep: ['De ring verkopen.', 'De juwelier is enthousiast. De brieven leg je terug. Je leest ze niet.'],
    back: ['Er zelf iets bij doen en hem terugleggen.', 'Een foto, een briefje, de krant van vandaag. Over honderd jaar schrikt er iemand.'] } },
  childhood_home: { t: 'Het oude huis', d: 'Je rijdt om, zoals altijd, en vandaag staat er een bord in de tuin: te koop. De kozijnen zijn een andere kleur. De boom is er nog.', c: {
    ring: ['Aanbellen.', 'Ze laten je binnen. Op de deurpost van je oude kamer staan nog de streepjes met je naam.', 'Een jonge vrouw met een baby op haar arm zegt dat het nu niet uitkomt. Achter haar zie je jouw trap.'],
    buy: ['Het kopen.', 'De eerste avond zit je op de vloer van je oude kamer. Hij is kleiner. Jij ook, even.'],
    drive: ['Doorrijden.', 'In de spiegel wordt het huis kleiner, tot het precies zo groot is als je herinnering.'] } },
};
