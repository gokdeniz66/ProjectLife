import type { EventTexts } from '../../../types';

export const bonds: EventTexts = {
  train_stranger: { t: 'Spoor 4', d: 'De trein heeft veertig minuten vertraging. Naast je leest {{n}} precies het boek dat jij vorige week uit had. {{n_He}} zit op de bladzijde waar jij moest huilen.', c: {
    speak: ['"Niet verder lezen in het openbaar."', '{{n}} leest verder, huilt, lacht en mist met opzet de trein.', '"Sorry?" zegt {{n}} en haalt een oortje uit. Je wijst naar het boek en verliest de draad van je zin.'],
    note: ['Je nummer op een kaartje schrijven.', 'Drie dagen niets. Dan: "Ik ben bij hoofdstuk 30. Hoe durf je."', 'Je ziet het kaartje als boekenlegger verdwijnen. Er komt nooit een bericht.'],
    nothing: ['Niets zeggen.', 'De trein komt. Je stapt in een andere coupé. Je denkt er vaker aan dan je toegeeft.'] } },
  setup_dinner: { t: 'Toevallig een plek over', d: '{{f}} heeft je uitgenodigd voor een etentje. Er staan vier borden. Twee zijn voor {{f}} en {{f_his}} partner. Dan gaat de bel, en daar staat {{n}}.', c: {
    stay: ['Het een kans geven.', 'Jullie wassen samen af, heel langzaam. {{f}} doet alsof {{f_he}} slaapt op de bank.', '{{n}} praat anderhalf uur over hypotheken.'],
    honest: ['Hardop zeggen dat dit een val is.', '{{n}} lacht zo hard dat de spanning breekt. Jullie worden vrienden, precies niet volgens plan.'],
    escape: ['Een noodgeval verzinnen.', 'Je hond is ziek. Je hebt geen hond. {{f}} weet dat.'] } },
  old_flame: { t: 'Nog steeds dezelfde lach', d: 'In de rij bij de bakker hoor je een lach die je uit duizenden herkent. Het is {{n}}. Er zijn jaren voorbij, en in één seconde ook niet.', c: {
    coffee: ['Samen koffie drinken.', 'Twee uur, drie koppen, één oude foto op {{n_his}} telefoon. Je loopt lichter naar huis.'],
    more: ['Zeggen dat je nog vaak aan {{n_him}} denkt.', '"Waarom zei je dat toen niet?" zegt {{n}}. Jullie halen de schade in.', '{{n}} laat {{n_his}} ring zien, een beetje verlegen. Te laat is ook een antwoord.'],
    wave: ['Zwaaien en doorlopen.', 'Je vergeet het brood.'] } },
  temptation: { t: 'De hotelbar', d: 'Een congres, een late avond, een pianist die niemand hoort. {{n}} legt een hand op je arm en haalt hem niet weg. Thuis slaapt {{p}}.', c: {
    kiss: ['Blijven.', 'In de lift kijk je niet in de spiegel. Om zes uur \'s ochtends stuur je {{p}}: "Lekker geslapen!"'],
    leave: ['Je jas pakken.', 'Je belt {{p}} wakker om niets te zeggen. "Is er iets?" "Nee. Ik wilde je stem horen."'],
    tellp: ['Gaan, en het thuis vertellen.', '{{p}} is een tijdje stil. "Dank je dat ik dat mag weten." Het maakt iets sterker, geen idee hoe.'] } },
  affair_out: { t: 'Het bonnetje', d: '{{p}} legt een hotelbon op tafel. Twee ontbijten. {{p_He}} zegt niets en wacht tot jij begint.', c: {
    truth: ['Alles vertellen.', 'Het wordt een nacht zonder slaap en een jaar vol gesprekken. {{p}} blijft. Het vertrouwen komt terug in millimeters.', '{{p}} luistert tot het einde. Dan pakt {{p_he}} een tas.'],
    deny: ['Zeggen dat het van een collega is.', '{{p}} knikt langzaam. Jullie weten allebei dat jullie nu allebei liegen.', '{{p}} schuift een tweede bon over tafel.'],
    leave: ['Zeggen dat je weggaat.', 'Je hoort jezelf het zeggen en weet niet of het moed is of het tegenovergestelde.'] } },
  partner_habit: { t: 'De tube tandpasta', d: '{{p}} knijpt in het midden. Al jaren. Je hebt het nooit gezegd. Vanochtend, kwart voor acht, is het ineens het enige waar je aan kunt denken.', c: {
    laugh: ['Er een gedicht over schrijven.', 'Het hangt nu boven de wastafel. {{p}} knijpt expres nog steeds in het midden.'],
    fight: ['Er nu iets van zeggen.', 'Binnen vier minuten gaat het over iets uit een ander jaar.'],
    list: ['Twee tubes kopen.', 'Soms is liefde vooral een kwestie van logistiek.'] } },
  partner_abroad: { t: 'De baan van {{p_his}} leven', d: '{{p}} komt thuis met een fles en een gezicht dat twee dingen tegelijk wil zeggen. {{p_He}} heeft een aanbod. In een andere tijdzone.', c: {
    along: ['Meegaan.', 'Je leert groente bestellen in een taal die je niet spreekt. Jullie hebben alleen elkaar, en dat blijkt genoeg.'],
    distance: ['Een relatie op afstand.', 'Jullie vallen elke avond in slaap met een scherm op het kussen. Na een jaar staat {{p_he}} weer voor de deur.', 'De gesprekken worden korter. Dan zijn het berichten. Dan is het stil.'],
    stay: ['Vragen of {{p_he}} blijft.', '{{p}} blijft. Soms zie je {{p_him}} naar vliegtuigen kijken.'] } },
  proposal_received: { t: 'In de regen, bij de friettent', d: '{{p}} had een restaurant geboekt, maar dat bleek dicht. Nu staan jullie onder een afdakje met friet. {{p}} zoekt iets in {{p_his}} jaszak en gaat door de knieën. In een plas.', c: {
    yes: ['"Ja."', 'De man van de friettent klapt. Jullie krijgen gratis mayonaise en een leven samen.'],
    time: ['"Mag ik erover nadenken?"', '{{p}} staat op met een natte knie. "Natuurlijk," zegt {{p_he}}, en eet {{p_his}} friet niet op.'],
    no: ['"Nee. Het spijt me."', 'De regen is ineens heel hard te horen.'] } },
  ex_returns: { t: 'Een bekend nummer', d: '"Ik was aan het opruimen en vond je trui," schrijft {{x}}. Het is elf uur \'s avonds en het gaat duidelijk niet over de trui.', c: {
    open: ['Afspreken als oude vrienden.', 'Jullie lachen om wie jullie toen waren. De trui past niet meer. Dat is goed.'],
    again: ['Het opnieuw proberen.', 'Dezelfde mensen, betere versies. Deze keer praten jullie wel.', 'Na drie weken weet je weer precies waarom.'],
    closed: ['"Gooi maar weg."', 'Je legt je telefoon neer en slaapt beter dan je had verwacht.'] } },
  hidden_money: { t: 'De la in het bureau', d: '{{p}} zocht een pen. Nu zit {{p_he}} op de vloer tussen de aanmaningen, met de oudste in {{p_his}} hand. Die is van twee jaar geleden.', c: {
    truth: ['Alles vertellen.', 'Je noemt het hele bedrag. Het is voor het eerst dat je het hardop zegt. {{p}} pakt een rekenmachine en een fles wijn.'],
    hide: ['"Dat is allang geregeld."', '{{p}} wil je zo graag geloven dat je er misselijk van wordt.'],
    help: ['Vragen of jullie het samen kunnen doen.', 'Jullie verkopen de auto en een kast. Het lucht meer op dan alles wat je met dat geld gekocht hebt.'],
    split: ['Voorstellen de rekeningen te scheiden.', 'Het is verstandig. {{p}} tekent zonder je aan te kijken.'] } },
  anniversary: { t: 'De datum', d: 'Er staat een cadeautje op de ontbijttafel. {{p}} glimlacht. In je hoofd loopt een kalender achteruit, steeds sneller. Het is jullie trouwdag.', c: {
    forgot: ['Toegeven dat je het vergeten was.', 'Je rent naar het tankstation voor bloemen. Er hangt een prijsje aan. {{p}} houdt de prijs, gooit de bloemen weg.'],
    first: ['{{p_him}} meenemen naar waar het begon.', 'De zaak is nu een telefoonwinkel. Jullie eten er een broodje tussen de hoesjes.'],
    letter: ['Een brief voorlezen die je al had geschreven.', 'Je was het niet vergeten. Je was alleen zenuwachtig. {{p}} leest hem daarna elk jaar.'] } },
  silent_dinner: { t: 'Twee vorken', d: 'Je hoort het bestek. Je hoort de koelkast. Je probeert te bedenken wanneer {{p}} en jij voor het laatst iets zeiden wat geen planning was.', c: {
    ask: ['"Ben je gelukkig?"', '{{p}} legt {{p_his}} vork neer. Om twee uur \'s nachts zitten jullie er nog, met koude borden en warme handen.', '"Natuurlijk," zegt {{p}}, te snel. De koelkast slaat af.'],
    tv: ['De televisie aanzetten.', 'Iemand op het scherm vertelt een grap. Jullie lachen allebei, niet naar elkaar.'],
    dance: ['Opstaan en muziek aanzetten.', '"Nu?" "Nu." Jullie dansen op sokken tussen de tafel en het aanrecht.'] } },
  child_wish: { t: 'Een derde tandenborstel', d: 'Jullie liggen in het donker. "Denk jij er weleens aan?" vraagt {{p}}. Je weet precies waaraan.', c: {
    yes: ['"Elke dag, eigenlijk."', '{{p}} doet het licht aan om te zien of je het meent. Je meent het.'],
    later: ['"Later. Nu nog niet."', '"Later," herhaalt {{p}}, en draait zich om. Het woord blijft in de kamer hangen.'],
    never: ['"Ik wil het niet. Nooit."', 'Het is eerlijk. Eerlijk en zwaar. {{p}} ligt tot vier uur wakker.'],
    adopt: ['"Er zijn al kinderen die iemand zoeken."', 'Twee jaar formulieren. Dan een kind op de drempel, met één rugzak en een heel stil gezicht. En daarna steeds minder stil.'] } },
  surprise_pregnancy: { t: 'Twee streepjes', d: '{{p}} komt de badkamer uit en zegt niets. {{p_He}} houdt alleen iets omhoog. Dit stond in geen enkel plan.', c: {
    joy: ['{{p_him}} optillen.', 'Jullie dansen door de gang en stoten een plant om. Die plant heet voortaan "de eerste getuige".'],
    panic: ['Eerlijk zeggen dat je bang bent.', '"Ik ook," zegt {{p}}. Jullie gaan op de badrand zitten, twee bange mensen die straks met meer zijn.'],
    not: ['Samen besluiten dat het nu niet kan.', 'Het is een stille week. Jullie houden elkaars hand vast in een wachtkamer en praten er later zelden over.'] } },
  sleepless: { t: 'Nacht 143', d: '{{k}} huilt. Het is vier uur. Je hebt je trui binnenstebuiten aan en je weet niet meer of het dinsdag is.', c: {
    walk: ['Rondjes lopen door de kamer.', 'Ronde tachtig. {{k}} zucht, en wordt zwaar tegen je schouder. Je durft niet te gaan zitten.'],
    drive: ['Een stuk gaan rijden.', 'Jullie rijden langs de haven tot de zon opkomt. {{k}} slaapt. Jij bijna ook.'],
    other: ['Doen alsof je slaapt.', 'Naast je zucht iemand en staat op. Er zal over gesproken worden.'] } },
  kid_question: { t: 'Achterbankfilosofie', d: 'Jullie staan in de file. Op de achterbank vraagt {{k}}: "Ga jij ook dood?" De auto voor jullie remt.', c: {
    honest: ['"Ja. Maar nog heel lang niet."', '"Oké," zegt {{k}}. En na een minuut: "Mag ik dan jouw fiets?"'],
    story: ['Er een verhaal van maken.', 'Je vertelt over sterren en oude olifanten. {{k}} corrigeert je twee keer.'],
    later: ['"Daar praten we later over."', '{{k}} kijkt uit het raam en vraagt het niet nog een keer.'] } },
  kid_bullied: { t: 'De natte gymtas', d: '{{k}} zegt dat {{k_his}} gymtas in de sloot is gevallen. Voor de derde keer. {{k_He}} kijkt je niet aan als {{k_he}} het zegt.', c: {
    school: ['Naar school gaan.', 'Je zit op een stoel die voor een achtjarige is gemaakt en gaat niet weg voor er een plan ligt.'],
    parents: ['Bij de ouders van de ander aanbellen.', 'Ze schrikken oprecht. Een uur later staat er een jongen met een droge gymtas en een rood hoofd.', 'De vader is twee koppen groter en noemt {{k}} een watje. Je zegt iets terug wat de buurt nog weken bespreekt.'],
    own: ['Vertellen hoe het bij jou was.', 'Je vertelt alles. Ook het deel waarin je bang was. {{k}} schuift dichterbij. "Jij ook?"'] } },
  kid_play: { t: 'Derde rij, lege stoel', d: 'De voorstelling van {{k}} begint om vier uur. Je overleg ook. {{k}} heeft één zin en oefent hem al een maand aan het ontbijt.', c: {
    go: ['Weglopen uit het overleg.', '{{k}} zegt {{k_his}} zin, ziet jou, en zegt hem voor de zekerheid nog een keer.'],
    miss: ['Blijven werken.', 'Je krijgt een filmpje. Je ziet hoe {{k}} de zaal afzoekt voor {{k_he}} begint.'],
    late: ['Te laat binnenkomen.', 'Je haalt het applaus. {{k}} vraagt of je {{k_his}} zin hebt gehoord. Je zegt ja.'] } },
  teen_door: { t: 'De dichte deur', d: 'Achter de deur van {{k}} klinkt al drie weken dezelfde muziek. Het eten komt half op terug. "Niks," is het antwoord op alles.', c: {
    knock: ['Kloppen en op de vloer gaan zitten.', 'Na twintig minuten gaat de muziek zachter. Na een uur gaat de deur open.', 'Je zit een uur op de gang. De deur blijft dicht, maar je hoort dat {{k}} weet dat je er zat.'],
    rules: ['Om negen uur alle schermen in.', 'Je hebt nu de telefoon van {{k}} en verder niets van {{k_him}}.'],
    food: ['Een tosti onder de deur door schuiven.', 'De volgende dag ligt er een briefje. "dank je. was lekker."'] } },
  teen_police: { t: 'Of u even wilt komen', d: 'De politie belt om kwart over één. {{k}} zit op het bureau. Niets ernstigs, zeggen ze. Een fiets, een weddenschap, een vijver.', c: {
    calm: ['Gaan, en in de auto pas praten.', 'Jullie rijden drie rondjes om de wijk voor jullie naar huis gaan. Er wordt veel gezegd.'],
    punish: ['Een maand huisarrest.', '{{k}} haat je met een overtuiging die alleen pubers hebben.'],
    own_past: ['Vertellen wat jij op die leeftijd deed.', 'Je vertelt het hele verhaal. Ook het einde. {{k}} zegt de hele weg naar huis niets en pakt dan je hand.'],
    night: ['{{k_him}} er een nacht laten zitten.', 'De les komt aan. De afstand ook.'] } },
  kid_talent: { t: 'De leraar wil u spreken', d: '"{{k}} heeft iets," zegt de muziekdocent, en hij zegt het alsof het een diagnose is. "Maar dan moet u wel nu beslissen."', c: {
    push: ['Elke dag oefenen, ook op zondag.', 'De toonladders worden perfect. {{k}} zingt niet meer onder de douche.'],
    let: ['{{k}} zelf laten kiezen.', '{{k}} kiest voor twee keer per week en één keer trommelen op de pannen.'],
    invest: ['De beste lessen betalen.', 'Het kost een vakantie. {{k}} schrijft de naam van de nieuwe lerares met een hartje op de kalender.'] } },
  kid_success: { t: 'De grote zaal', d: 'Op het affiche staat {{k}}, groter dan jij ooit ergens hebt gestaan. Het licht gaat uit. Je herkent de manier waarop {{k_he}} ademhaalt voor het begint.', c: {
    front: ['Op de eerste rij zitten.', 'Na het slotakkoord zoekt {{k}} één gezicht. Het jouwe. Alle jaren passen in die blik.'],
    wings: ['Vanuit de coulissen kijken.', 'Je houdt {{k_his}} jas vast. Dat was altijd al jouw rol en je had geen betere gewild.'] } },
  leaves_home: { t: 'Dozen in de gang', d: '{{k}} gaat op zichzelf. Alles past in één busje, wat je pijnlijk weinig vindt voor al die jaren. Op de muur staan nog de streepjes van hoe groot {{k_he}} was.', c: {
    help: ['Helpen sjouwen.', 'Je hangt een lamp op, maakt een kraan en vindt redenen om te blijven. Om elf uur zeggen ze lief dat je mag gaan.'],
    cry: ['Huilen bij het busje.', '"Het is vier straten verderop," zegt {{k}}. Dat is ook ver.'],
    gym: ['De kamer meteen ombouwen.', 'Het wordt een werkkamer. De streepjes laat je staan.'] } },
  child_money: { t: '"Ik zou het niet vragen als..."', d: '{{k}} draait eromheen, drinkt {{k_his}} koffie op en zegt het dan toch. Er is {{amt}} nodig. Het is geen paniek. Nog niet.', c: {
    give: ['Het geven.', '{{k}} omhelst je iets langer dan normaal. Het geld is weg. Dit niet.'],
    lend: ['Het uitlenen, op papier.', 'Jullie tekenen allebei. Het voelt formeel, en ook een beetje als een compliment.'],
    no: ['Nee zeggen.', '"Ik snap het," zegt {{k}}. De koffie daarna duurt vier minuten.'] } },
  child_repays: { t: 'De laatste termijn', d: '{{k}} legt een envelop neer. Daarin zit alles, tot op de laatste cent, en het papiertje dat jullie toen ondertekenden.', c: {
    accept: ['Het aannemen.', 'Je telt het niet na. {{k}} merkt dat, en dat was de bedoeling.'],
    tear: ['Het papiertje verscheuren en het geld teruggeven.', '"Voor de kleine," zeg je. {{k}} heeft nog geen kleine. {{k_He}} wordt rood. O.'] } },
  child_distant: { t: 'De kaart zonder afzender', d: 'Je verjaardag. {{k}} stuurt een kaart met alleen een naam erop. Vorig jaar stond er nog "groetjes".', c: {
    drive: ['In de auto stappen en aanbellen.', '{{k}} doet open en zegt niets. Dan: "Je bent nat. Kom binnen." Zo simpel was het dus.', 'De gordijnen bewegen. De deur niet.'],
    letter: ['Een brief schrijven zonder verwijten.', 'Je gooit vijf versies weg. In de zesde staat alleen wat jij fout deed. Er komt antwoord.'],
    wait: ['Wachten tot {{k}} belt.', 'Je telefoon ligt de hele avond met het scherm omhoog.'] } },
  dad_secret: { t: 'Een naam die je niet kent', d: 'Je {{o_rel}} schuift een oude foto over tafel. Een kind met jouw ogen, maar jij bent het niet. "Ik had het je eerder moeten vertellen."', c: {
    meet: ['"Waar woont die nu?"', '{{o}} heeft het adres al die jaren in {{o_his}} portemonnee gehad.'],
    angry: ['Opstaan en vertrekken.', 'Je rijdt drie uur zonder bestemming. Alles in je jeugd heeft ineens een tweede betekenis.'],
    hear: ['Vragen hoe het toen was.', 'Je hoort over iemand van tweeëntwintig die bang was. Je had nooit bedacht dat je {{o_rel}} dat ooit was.'] } },
  half_sib: { t: 'Dezelfde handen', d: '{{b}} staat op het perron met een bosje tulpen en jouw manier van staan. Jullie weten niet of jullie moeten zwaaien.', c: {
    talk: ['Gewoon beginnen met praten.', 'Jullie blijken allebei bang voor duiven te zijn. Om middernacht worden jullie het café uit gezet.'],
    polite: ['Een korte kop koffie.', 'Beleefd, voorzichtig, twee suikerklontjes. De deur staat op een kier.'] } },
  sibling_loan: { t: 'Een verzoek van {{b}}', d: '{{b}} belt nooit op donderdag. Vandaag wel. {{b_He}} heeft {{amt}} nodig en liever niet te veel vragen.', c: {
    give: ['Overmaken, zonder vragen.', '"Je hebt geen idee," zegt {{b}}. {{b_His}} stem breekt. Je vraagt het nog steeds niet.'],
    terms: ['Lenen, met een datum erbij.', '{{b}} zucht en zet de datum in {{b_his}} agenda.'],
    no: ['Nee zeggen.', 'Het wordt een lange stilte, en dan de toon van een verbroken verbinding.'] } },
  sibling_pays: { t: 'Precies op tijd', d: '{{b}} staat voor de deur met een envelop en een taart. "Met rente," zegt {{b_he}}. "Ik ben geen klaploper."', c: {
    take: ['De envelop aannemen.', 'De rekening is vereffend. Op de taart staat "schuld" in slagroom.'],
    dinner: ['De helft samen opmaken.', 'Het beste restaurant van {{hometown}}. Jullie halen herinneringen op waarvan de ober moet huilen.'] } },
  parent_care: { t: 'De pan op het vuur', d: 'De buurvrouw van je {{o_rel}} belt. Er stond een pan op het gas, droog en rood. {{o}} wist niet meer waarvoor. "Dit is de derde keer," zegt ze.', c: {
    home: ['{{o_him}} in huis nemen.', 'Je leeft op het ritme van een ander. Soms vraagt {{o_he}} wie je bent. Soms weet {{o_he}} precies wie je bent, en dat zijn de beste dagen.'],
    facility: ['Een goed verzorgingshuis zoeken.', 'De kamer is licht en het is er warm. {{o}} vraagt bij het afscheid wanneer je {{o_him}} komt ophalen.'],
    visit: ['Elke dag langsgaan.', 'Je hebt twee huizen, twee koelkasten en nul avonden. Het houdt nog een paar jaar.'] } },
  christmas: { t: 'Kerst, 19.40 uur', d: 'Het gourmetstel walmt. {{o}} zegt iets over politiek. Iemand legt heel langzaam {{o_his}} vorkje neer. De hele tafel houdt de adem in.', c: {
    peace: ['Het gesprek naar vroeger sturen.', '"Weet je nog, die tent?" Binnen een minuut lacht iedereen. Je hebt Kerst gered.', '"Weet je nog, die tent?" Dat blijkt precies het verkeerde verhaal.'],
    wine: ['Nog een fles opentrekken.', 'Alles wordt zachter, ook de randen van de kamer.'],
    walkout: ['Je jas pakken.', 'Buiten is het stil en koud en heerlijk. Je eet kerstdiner bij het tankstation.'] } },
  recipe: { t: 'Het recept', d: 'Je {{o_rel}} maakt het gerecht dat je als kind elke zondag at. Er staat nergens op papier hoe het moet. "Tot het goed ruikt," zegt {{o_he}}.', c: {
    cook: ['Naast {{o_him}} gaan staan en meekoken.', 'Je verbrandt je vingers en leert een geluid herkennen: zo klinkt het als de uien klaar zijn.'],
    film: ['Alles filmen.', 'Je hebt veertig minuten beeld van twee oude handen. Je weet nu al dat je dit ooit heel vaak gaat kijken.'],
    busy: ['"Volgende keer, ik moet door."', '"Volgende keer," zegt {{o}}, en geeft je een bakje mee.'] } },
  friend_couch: { t: 'Alleen voor een paar nachten', d: '{{f}} staat op je stoep met een sporttas en een cactus. De relatie is voorbij en het huis ook. "Alleen voor een paar nachten. Echt."', c: {
    key: ['Een sleutel geven.', 'Het worden zeven maanden. De cactus staat er nog steeds. Jullie ook.'],
    week: ['Eén week, daarna zoeken jullie iets.', '{{f}} vindt op dag zes een kamer. Jullie dragen samen de cactus naar boven.'],
    no: ['Zeggen dat het niet uitkomt.', '{{f}} knikt en vraagt of de cactus dan mag blijven.'] } },
  friend_pays_back: { t: 'De cactus bloeit', d: '{{f}} schuift een envelop over tafel. Het gaat goed, heel goed zelfs. "Zeven maanden huur," zegt {{f_he}}. "Plus wat het me eigenlijk waard was." Er zit {{amt}} in.', c: {
    accept: ['Het aannemen.', 'Jullie bestellen het duurste op de kaart en het smaakt naar een oude bank.'],
    refuse: ['Het terugschuiven.', '"Betaal de volgende maar," zeg je. {{f}} begrijpt dat je niet het eten bedoelt.'] } },
  old_friend_back: { t: 'Zo lang geleden', d: 'Een bericht van een naam die je in geen jaren zag: {{f}}. "Ik liep langs onze oude school en moest aan je denken. Besta jij nog?"', c: {
    meet: ['"Morgen, zelfde bankje?"', 'Het bankje is vervangen. Jullie niet, blijkt. Na vijf minuten ben je weer twaalf.'],
    heart: ['Een hartje sturen.', 'Er komt een hartje terug. Dat was het dan weer, voor de komende tien jaar.'],
    ignore: ['Niet antwoorden.', 'Je leest het bericht elke paar maanden opnieuw. Dan is het te laat om nog te antwoorden.'] } },
  friend_business: { t: 'Op een bierviltje', d: '{{f}} heeft het hele plan op een bierviltje getekend. Een eigen studio, jullie twee. "Ik heb de ideeën, jij hebt het hoofd. Twaalfduizend elk en we beginnen maandag."', c: {
    in: ['De helft inleggen.', 'Jullie lijsten het bierviltje in en hangen het boven de deur.'],
    silent: ['Stil een bedrag erin steken.', 'Je krijgt elk kwartaal een mail vol uitroeptekens. Of dat goed is, weet je niet.'],
    no: ['Vrienden blijven, geen partners.', '{{f}} vouwt het viltje op. "Je krijgt er spijt van." Het is half een grapje.'] } },
  silent_return: { t: 'Over die investering', d: '{{f}} belt. De studio wordt deels verkocht en jouw stukje is nu {{amt}} waard. "Uitbetalen, of laten staan?"', c: {
    cash: ['Uitbetalen.', 'Je koopt iets kleins en onzinnigs en zet de rest weg.'],
    keep: ['Laten staan.', 'Een jaar later belt {{f}} gillend. Je hoort de kurken.', 'Een jaar later belt {{f}} niet.'] } },
  partner_betrayal: { t: 'Regel 41', d: 'De boekhouder wijst naar regel 41. Er gaat al maanden geld naar een bedrijf dat niemand kent, met het adres van {{f}}. Jullie bierviltje hangt nog boven de deur.', c: {
    sue: ['Naar de rechter stappen.', 'Je wint alles, behalve de jaren. In de gang van de rechtbank kijkt {{f}} naar de grond.', 'De papieren zijn slim opgesteld. Door {{f}}, destijds. Jij had getekend zonder te lezen.'],
    talk: ['De deur dichtdoen en vragen waarom.', 'Het was een schuld, en schaamte. {{f}} huilt. Jullie maken een regeling, en langzaam weer een vriendschap.', '{{f}} lacht het weg en is de volgende dag verdwenen, met de klanten.'],
    buyout: ['{{f_him}} uitkopen en alleen verder.', 'Jullie tekenen zwijgend. {{f}} haalt het bierviltje van de muur en legt het op jouw bureau.'] } },
  friend_wedding_speech: { t: 'Mag ik even de aandacht', d: 'Iemand tikt tegen een glas en iedereen kijkt naar jou. {{f}} trouwt vandaag en jij hebt beloofd iets te zeggen. Je briefje is nat geworden.', c: {
    heart: ['Het briefje wegleggen en gewoon praten.', 'Je vertelt één klein verhaal. {{f}} huilt, de ober huilt, de dj zet per ongeluk een sirene aan.', 'Je verliest halverwege je stem. {{f}} staat op en maakt de zin voor je af.'],
    joke: ['Dat ene verhaal vertellen.', 'De zaal ligt plat. Zelfs de schoonmoeder slaat op tafel.', 'De zaal wordt stil. De schoonmoeder vraagt: "Welk bubbelbad?"'],
    pass: ['De microfoon doorgeven.', 'Een oom neemt het over. Zevenendertig minuten.'] } },
  lost_friend_fix: { t: 'Het nummer staat er nog', d: 'Je telefoon stelt een naam voor: {{f}}. Jullie spreken elkaar niet meer. Je moet even nadenken waarom ook alweer, en dat zegt iets.', c: {
    first: ['Als eerste bellen.', '"Ik dacht dat jij nooit zou bellen," zegt {{f}}. "Ik ook niet," zeg jij. Dan lachen jullie allebei te hard.', 'Hij gaat over. En over. Je spreekt iets in en wist het weer.'],
    pride: ['Wachten tot {{f_he}} belt.', 'Jullie zijn allebei ontzettend goed in wachten.'],
    gift: ['Iets van vroeger opsturen.', 'Een cassettebandje, zonder briefje. Een week later ligt er een cassettespeler in je brievenbus.'] } },
  friend_ill: { t: 'Geen goed nieuws', d: '{{f}} vertelt het tussen twee happen door, alsof het over het weer gaat. Het is serieus. "Doe nou niet zo raar," zegt {{f_he}}. "Ik ben het gewoon."', c: {
    every: ['Mee naar elke behandeling.', 'Jullie kijken op een ziekenhuisbed alle afleveringen van de slechtste serie ooit gemaakt.'],
    list: ['Vragen wat {{f_he}} nog wil doen.', 'Jullie leren jodelen. Jullie rijden naar zee in pyjama. Het was een uitstekende lijst.'],
    avoid: ['Niet weten wat te zeggen, en dus niets zeggen.', 'Dagen worden weken. Elke keer dat je wilt bellen, is het nog iets langer geleden.'] } },
};
