import type { EventTexts } from '../../../types';

export const underworld: EventTexts = {
  uw_port: { t: 'Nacht in de Rotterdamse haven', d: 'Het hek heeft een gat. Binnen staan de containers zes hoog, als een stad zonder ramen. Jij en twee anderen moeten de tassen vinden en naar buiten krijgen. Ergens rijdt een witte bestelbus met een zwaailicht erop rondjes.', c: {
    run: ['Pakken en rennen.', 'Je longen branden nog als iemand je een envelop door een autoraampje geeft. Hij vraagt niet hoe je heet.', 'Een drone hangt stil boven je hoofd. Dan gaan alle lampen van de kade tegelijk aan.'],
    wait: ['In de container blijven tot het rustig is.', 'Veertien uur in het donker, met één fles water voor drie man. Als de deur opengaat, betaalt het dubbel zo goed als rennen.', 'De lucht raakt op. Jullie slaan met vuisten op de wand tot iemand de deur openmaakt. Het is de douane, en je bent nog nooit zo blij geweest met een uniform.'],
    leave: ['De tassen laten staan en weggaan.', 'Je loopt terug door het gat in het hek. De telefoon in je zak begint te trillen, en houdt niet meer op.'] } },
  uw_port_next: { t: 'Je vervanger', d: 'Op je vaste hoek staat vanavond {{j}}. Zestien, witte gympen, en precies de blik die jij had. "Ze zeiden dat jij te bekend wordt," zegt {{j_he}}.', c: {
    up: ['Zeggen dat je meer kunt dan sjouwen.', 'De man achter in de auto kijkt je lang aan. "Oké. Dan ga jij ze voortaan uitkiezen." Je bent een trede hoger. Het ruikt er hetzelfde.', '"Jongens zoals jij zijn er genoeg," zegt hij, en het raampje gaat dicht. Hij heeft gelijk. Dat is het ergste.'],
    warn: ['{{j}} vertellen hoe het afloopt.', 'Je vertelt over de drone, de kou en de envelop die elke keer dunner werd. {{j_He}} zegt niets. Maar {{j_he}} gaat wel naar huis.'],
    out: ['Je schouders ophalen en weggaan.', 'Er zijn genoeg anderen. Voor het eerst is dat een opluchting.'] } },
  uw_port_debt: { t: 'De rekening', d: '"Die tassen hadden een eigenaar," zegt de stem aan de telefoon. "Nu heb jij een schuld." Hij noemt de straat waar je ouders wonen. Gewoon, om te laten horen dat hij die weet.', c: {
    again: ['Nog één nacht gaan.', '"Goed zo." Het gat in het hek zit nog op dezelfde plek.'],
    pay: ['Betalen.', 'Je legt alles wat je hebt op een motorkap. Hij telt het twee keer en laat je dan staan.'],
    tell: ['Het thuis vertellen en samen naar de politie gaan.', 'Er zit een rechercheur aan de keukentafel. Ze heeft dit vaker gehoord, zegt ze, en bijna nooit op tijd. Jij bent op tijd.', 'Ze hoorden het eerder dan de politie. Je staat met een gebarsten lip voor de spiegel en zegt dat je gevallen bent.'] } },
  uw_mule: { t: 'Makkelijk geld', d: 'Een jongen met een duur horloge heeft alleen even je pas nodig. "Twee dagen. Er komt iets binnen, er gaat iets uit. Twaalfhonderd voor jou." Hij lacht alsof jullie elkaar al jaren kennen.', c: {
    yes: ['Je pas geven.', 'Twee dagen later zit de pas weer in je brievenbus, met twaalf briefjes van honderd. Je vraagt je af waarom het zo makkelijk was. Dat is een goede vraag.'],
    no: ['Weigeren.', '"Jij je zin." Hij loopt door naar de volgende op het schoolplein, met dezelfde lach.'],
    report: ['Het melden bij je bank.', 'De vrouw aan de lijn is even stil. "U bent de eerste die belt," zegt ze.'] } },
  uw_mule_bank: { t: 'Uw rekening is geblokkeerd', d: 'Aan de deur staan twee agenten, en in je hand heb je een brief van de bank. Via jouw rekening is een oudere vrouw haar spaargeld kwijtgeraakt. Jouw naam staat erbij. Alleen jouw naam.', c: {
    honest: ['Zeggen wat je hebt gedaan.', 'Je betaalt terug wat je kunt. Je hebt nu een strafblad, en de bank wil je acht jaar lang niets meer lenen.'],
    name: ['Vertellen van wie je het geld kreeg.', 'Ze kenden hem al, maar niemand durfde. De bank wil nog steeds niets van je weten. De agent geeft je een hand.', 'Je zegt zijn naam. Twee dagen later weet hij dat. Hij wacht bij je fiets, zonder te lachen.'],
    deny: ['Zeggen dat je pas gestolen is.', 'Ze schrijven het op. Ze geloven het niet, maar kunnen ook niet bewijzen dat het niet klopt. De bank hoeft niets te bewijzen.', 'Op de beelden sta jij zelf, lachend, met je eigen pas.'] } },

  uw_corrupt: { t: 'Hij wil meer', d: 'Je {{who}} zit in zijn auto, met de motor aan. Hij heeft een nieuw horloge en wallen onder zijn ogen. "Mijn vrouw stelt vragen. Mijn baas ook. Het moet nu {{amt}} zijn, anders stop ik. Of ik ga praten."', c: {
    pay: ['Betalen.', 'Hij telt het niet na. Jullie weten allebei dat dit niet de laatste keer is.'],
    press: ['Hem eraan herinneren wat jij van hem weet.', 'Je zegt niets wat je kunt navertellen. Hij knikt en rijdt weg zonder zijn lichten aan te doen.', 'Hij knikt. Hij rijdt niet naar huis, maar naar het bureau. Met een map op de bijrijdersstoel.'],
    end: ['Jullie afspraak beëindigen.', 'Hij ademt uit alsof hij een jaar zijn adem inhield. Je ziet hem nooit meer.', 'Hij is niet blij. Een week later staat er een onbekende auto in je straat, met twee mannen die nooit uitstappen.'] } },
  uw_phones: { t: 'Alles teruggelezen', d: 'Het staat op elke voorpagina: de politie heeft jullie versleutelde telefoons gekraakt. Jaren aan berichten. Elke klus, elke grap, elke naam. {{f}} stuurt één woord: "Weg." Dat bericht lezen ze dus ook.', c: {
    dump: ['Alles wat je hebt laten verdwijnen.', 'Wat overblijft is een bijnaam zonder gezicht. Ze weten dat jij het bent. Ze kunnen het alleen niet opschrijven.', 'Je was te laat. De rechercheur legt een stapel papier op tafel en leest voor. Je herkent je eigen grappen.'],
    contest: ['Je advocaat het bewijs laten aanvechten.', '"Mochten ze dit eigenlijk wel lezen?" vraagt hij aan iedereen die het horen wil. Het wordt een zaak van jaren, en jij bent het middelpunt.'],
    run: ['Vannacht nog verdwijnen.', 'Je neemt één tas mee. In de la ligt de telefoon nog te trillen.'] } },
  uw_crown: { t: 'Iemand praat', d: '{{c}} is opgepakt en eet sinds gisteren beter dan de andere gevangenen. In het dossier heet {{c_he}} nu "de kroongetuige". {{c_He}} krijgt strafkorting voor elke naam, en {{c_he}} kent alle namen van {{gang}}.', c: {
    settle: ['Goed zorgen voor het gezin van {{c}}.', 'Er wordt een hypotheek afgelost en niemand weet door wie. {{c}} weet het ineens allemaal niet meer zo precies.', 'Het geld komt terug in een bewijszakje. "{{c}} heeft dit keurig gemeld," zegt de rechercheur.'],
    first: ['Zelf gaan praten, voordat er niets meer te vertellen is.', 'Achttien dagen in een kamer zonder klok. Je vertelt alles. Je straf wordt gehalveerd, en van je oude leven blijft niets over.'],
    run: ['Onderduiken voordat ze komen.', 'Om zes uur \'s ochtends trappen ze een deur in waar jij niet meer achter ligt.'],
    face: ['Het op een rechtszaak laten aankomen.', '"Het woord van iemand die er beter van wordt," zegt je advocaat. Je zit rechtop als ze komen.'] } },
  uw_stash: { t: 'De muur is open', d: 'Je verstopplek is leeg. Het behang hangt erbij en iemand heeft netjes de schroeven op een rijtje gelegd. {{amt}}, weg. Maar drie mensen wisten ervan. Jij bent er één van.', c: {
    hunt: ['Uitzoeken wie de andere twee heeft gesproken.', 'Het ligt nog in zijn kofferbak, met het elastiekje er nog om. Hij zegt dat hij het wilde terugbrengen.', 'Je klopt aan bij de verkeerde deur. Ze slaan eerst en stellen daarna pas vragen.'],
    let: ['Het laten gaan.', 'Wat niemand mag weten, kun je ook nergens aangeven.'] } },

  uw_blast: { t: 'Half vijf', d: 'Een scooter stopt voor je huis. De motor blijft draaien. Iemand zet iets neer bij de deur, heel voorzichtig, zoals je melk neerzet. Dan geeft hij gas. Je denkt aan {{rival}}, en dan denk je niets meer.', c: {
    look: ['Naar het raam lopen.', 'Je ziet het licht voor je het hoort. Dan is het raam overal. Je voordeur ligt aan de overkant van de straat.'],
    wake: ['Iedereen naar achteren.', 'Je duwt iedereen naar de achterste kamer. Het huis schudt, de lampen gaan uit, alle autoalarmen gaan tegelijk af. Iedereen is er nog.'],
    shout: ['Naar buiten rennen.', 'Hij ziet jou komen en laat alles vallen: de scooter, de tas, de moed. Het ding ligt te sissen op de stoep en gaat niet af.', 'Je hand ligt al op de klink. Dan is er geen deur meer, en vlieg je achterstevoren door je eigen gang.'] } },
  uw_blast_after: { t: 'Glas in de hele straat', d: 'Om zeven uur staat de buurt in badjas achter een rood-wit lint. Een buurvrouw veegt haar stoep, en die van jou niet. Dit was een waarschuwing van {{rival}}. De volgende is dat niet meer.', c: {
    family: ['Je naasten ergens anders onderbrengen.', 'Een huisje op een park, onder een andere naam. Niemand vraagt hoe lang het duurt. Dat is erger dan wanneer ze het wel vroegen.'],
    pay: ['Betalen om het te laten stoppen.', 'Iemand komt een tas halen. Hij veegt zijn voeten op de plek waar je deurmat lag.'],
    hit: ['Terugslaan.', 'De week daarna is het bij {{rival}} ineens heel stil. Jij slaapt niet beter.', 'Ze stonden al op je te wachten. Natuurlijk stonden ze dat.'],
    police: ['De politie vertellen wie het was.', 'Er komt een camera aan je gevel en een wagen in je straat. In jouw wereld weet iedereen binnen een dag waarom.'] } },
  uw_mayor: { t: 'Brief van de burgemeester', d: 'Op je dichtgetimmerde deur zit een brief met het wapen van {{town}}. Vanwege het gevaar voor de buurt gaat je huis drie maanden dicht. Je hebt tot vanmiddag vijf uur.', c: {
    accept: ['Je koffers pakken.', 'Een man van de gemeente draait er een nieuw slot in. Drie maanden slaap je op andermans banken.'],
    court: ['Naar de rechter stappen.', '"Dit huis heeft niets gedaan," zegt je advocaat. De rechter glimlacht heel even. De sleutel komt met de post terug.', 'De rechter kijkt naar de foto van de straat vol glas en is er snel uit. Je betaalt ook nog de kosten.'],
    move: ['Meteen verhuizen naar {{city}}.', 'In {{city}} groet de buurman je met een bos tulpen. Hij heeft je naam nog niet opgezocht.'] } },

  uw_deal: { t: 'Een grote partij', d: 'Een loods op een bedrijventerrein, tl-licht dat knippert, twee mannen die jij niet kent. Je leverancier geeft je de handel mee op krediet: {{amt}}. "Je betaalt als het verkocht is," zegt hij. "Maar je betaalt altijd."', c: {
    check: ['Alles rustig laten nakijken voor je tekent.', 'Het duurt drie uur en niemand zegt iets. Alles klopt. Minder winst, want rust kost ook geld.', 'De bovenste laag klopte. De rest was bedrijfsafval. De mannen zijn weg, en hun telefoon staat uit.'],
    crew: ['Je eigen mensen meenemen.', 'Met acht man sterk wordt er opeens heel beleefd geteld. De buit wordt verdeeld op de parkeerplaats.', 'Je mensen letten op de deur. Niemand lette op de dozen. Er zit zand in.'],
    trust: ['Een hand geven en vertrouwen.', 'Dat had heel anders kunnen lopen. Het liep zo: bijna het dubbele.', 'Hij had een goede handdruk. Meer had hij niet. In de dozen zit zand.'],
    off: ['Weglopen.', 'Je zegt dat je gevoel niet goed is. De mannen kijken elkaar aan, een tel te lang.'] } },
  uw_rip: { t: 'Zand', d: 'Je bent opgelicht, en dat is jouw probleem. Je leverancier belt zelf. Hij is niet boos, en dat is het enge. "Vervelend voor je," zegt hij. "{{amt}}. Vrijdag."', c: {
    pay: ['Alles betalen.', 'Je geeft geld voor niets. Hij geeft je een klap op je schouder en biedt je de volgende partij aan.'],
    split: ['De helft bieden.', 'Hij lacht, voor het eerst. "Jij durft." Hij neemt de helft en schrijft de rest op iemand anders.', 'Hij luistert tot je klaar bent. Dan knikt hij naar de man achter je.'],
    hunt: ['Op zoek gaan naar de oplichters.', 'In een vakantiepark op de Veluwe zitten ze te barbecueën van jouw geld. Er wordt geschoten, er wordt gerend, en jij rijdt weg met de tas.', 'Ze hadden je verwacht. Je komt thuis zonder het geld en met een schuld die nog gewoon openstaat.'],
    refuse: ['Niet betalen.', 'Het blijft stil aan de andere kant. "Dat is een keuze," zegt hij dan, en hij hangt op.'] } },

  uw_wrong: { t: 'De verkeerde naam', d: 'De radio staat aan terwijl je koffiezet. Een man, tweeënveertig, leraar. Zelfde auto, zelfde jas, zelfde straat. Hij bracht elke ochtend zijn dochter naar school. De man die je zocht woont twee deuren verder.', c: {
    silent: ['De radio uitzetten.', 'De opdrachtgever wil zijn geld terug en zegt dat zulke dingen gebeuren. De koffie staat er \'s avonds nog. Je weet nu hoe een leraar heet.'],
    money: ['Een envelop door de brievenbus van zijn gezin duwen.', 'Je staat in de regen voor een huis met een kinderfiets in de tuin. De envelop is dik. Het voelt als het kleinste wat je ooit hebt gedaan.'],
    police: ['Naar het bureau lopen.', 'De agent achter de balie denkt dat je iets komt aangeven. Dat klopt ook.'] } },
  uw_wrong_back: { t: 'Dezelfde ogen', d: 'In de supermarkt staat {{k}} achter de kassa. Op het naambordje staat de achternaam die jij al jaren uit je hoofd kent. {{k_He}} vraagt of je een bonuskaart hebt.', c: {
    walk: ['Betalen en weglopen.', '"Fijne dag nog!" roept {{k}} je na. Je zit een uur in de auto voordat je kunt rijden.'],
    help: ['Anoniem {{k_his}} studie betalen.', 'Een fonds dat niet bestaat schrijft een brief. {{k}} stuurt een bedankje naar een postbus. Je leest het één keer.'],
    tell: ['Zeggen wie je bent.', 'Je zegt het zacht, naast de kauwgom. {{k}} huilt niet. {{k_He}} pakt de telefoon en blijft je aankijken tot ze er zijn.'] } },

  ebi_glass: { t: 'Achter glas', d: 'In Vught krijg je één keer per maand bezoek. {{p}} zit aan de andere kant van een ruit zo dik als een boek. Jullie praten via een hoorn, en iemand luistert mee. Dat staat zelfs op een bordje.', c: {
    hand: ['Je hand tegen het glas leggen.', '{{p}} legt {{p_his}} hand ertegenaan. Het glas is koud. Het helpt toch.'],
    strong: ['Doen alsof het goed gaat.', 'Je vertelt een mop over het eten. {{p}} lacht op het goede moment en niet met {{p_his}} ogen.'],
    nomore: ['Zeggen dat {{p}} niet meer moet komen.', '{{p}} hangt de hoorn op en blijft nog een minuut zitten. Jij kijkt naar het bordje.'] } },
  ebi_hour: { t: 'Eén uur lucht', d: 'Eén uur per dag mag je naar buiten. Buiten is een betonnen bak met een hek als plafond. Boven het hek zit een vierkant stukje hemel, en soms een meeuw die zich vergist.', c: {
    run: ['Rondjes rennen.', 'Elf stappen, bocht, elf stappen. Na een maand weet je de naam van elke barst.'],
    sky: ['Op je rug gaan liggen en kijken.', 'Een wolk doet er vier minuten over. Je hebt nog nooit zo goed naar een wolk gekeken.'],
    stay: ['Binnenblijven.', 'De deur gaat open en weer dicht. Dat was de dag.'] } },
  ebi_voice: { t: 'Een stem in de buis', d: 'Je hebt al weken niemand gesproken. Dan hoor je \'s nachts een stem door de verwarmingsbuis. Hij vraagt niet wie je bent. Hij vraagt welke dag het is.', c: {
    answer: ['Antwoorden.', 'Jullie weten het geen van beiden zeker en praten tot het licht wordt. Over soep, vooral.'],
    silent: ['Niets zeggen.', 'Hier luistert alles mee. De stem vraagt het nog twee keer, en dan niet meer.'] } },
  ebi_visit: { t: 'Twee mannen zonder map', d: 'Ze stellen zich voor met alleen een voornaam. "Jij kent iedereen," zegt de oudste. "Halve straf, een nieuwe naam, een raam dat open kan. Je hoeft alleen maar te praten."', c: {
    talk: ['Gaan praten.', 'Je begint bij het begin. Het duurt weken. Als je klaar bent, mag je naar een andere gevangenis, en bestaat je bende alleen nog op papier.'],
    no: ['Zwijgen.', '"Jammer," zegt de jongste, en hij meent het. Een week later weet iedereen buiten dat jij niets hebt gezegd.'] } },
  ebi_move: { t: 'Een gewone gang', d: 'Je gaat naar een gewone gevangenis. In de gang lopen mensen. Ze praten door elkaar heen, iemand fluit, het ruikt naar gebakken uien. Je moet even tegen de muur staan.', c: {
    eat: ['Aanschuiven aan een tafel.', 'Iemand schuift een bord naar je toe zonder op te kijken. Het is de beste macaroni van je leven.'],
    quiet: ['Eerst even alleen kijken.', 'Je bent vergeten hoe het moet, zoveel gezichten. Ze geven je de tijd. Daar hebben ze er hier genoeg van.'] } },

  x_port: { t: 'Een gat in het hek', d: 'Een auto rijdt stapvoets met je mee. "Kun je rennen?" vraagt de bijrijder. Eén nacht in de haven van Rotterdam, tassen uit een container halen. Het is meer dan je in een half jaar verdient.', c: {
    go: ['Instappen.', 'De achterbank zit vol jongens die niets zeggen. Niemand is ouder dan twintig.'],
    no: ['Doorlopen.', 'De auto rijdt nog een stukje mee. Dan stopt hij bij de volgende jongen.'],
    account: ['Zeggen dat je alleen je bankpas wilt uitlenen.', '"Ook goed." Twee dagen, twaalfhonderd euro. Je hoefde er niet eens je schoenen voor aan te trekken.'] } },
  x_tools: { t: 'Iets voor de veiligheid', d: 'Je zaken worden groter en je voorhoofd wordt klammer. Aan tafel komen drie voorstellen langs. Alle drie kosten geld, en alle drie weten ze straks iets van jou.', c: {
    phones: ['Versleutelde telefoons voor iedereen.', '"Onkraakbaar," zegt de verkoper. Dat zei de vorige ook.'],
    cop: ['Een agent die af en toe wegkijkt.', 'Hij wil geen hand geven. Hij wil wel weten wanneer het geld komt.', 'Hij luistert, staat op en laat zijn koffie staan. Je weet niet of hij doorloopt naar huis.'],
    dock: ['Iemand die in de haven werkt.', 'Een pas, een rooster, een knikje. Meer is het niet. Het is genoeg.', 'Hij wordt wit en zegt dat hij twee kinderen heeft. Daarna zegt hij het ook tegen zijn baas.'],
    none: ['Niemand vertrouwen.', 'Je schuift de stoelen zelf aan. Het is goedkoper, en stiller.'] } },
  x_deal: { t: 'Grote handel', d: 'Via via krijg je een aanbod dat te groot is om over te slapen. Eén partij, op krediet, één nacht. Het is het soort deal waar mensen later fluisterend over vertellen. Goed of slecht.', c: {
    meet: ['Naar de afspraak gaan.', 'Een loods, een lamp die knippert. Iemand trekt de roldeur achter je dicht.'],
    no: ['Nee zeggen.', '"Dan vraag ik een ander." Dat doet hij ook. Je hoort nooit hoe het afliep, en dat is een soort antwoord.'] } },
};
