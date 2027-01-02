import type { EventTexts } from '../../../types';

const doing = 'Je stopt de foto in je binnenzak. Daar blijft hij de hele avond tegen je ribben drukken.';
const refuse = '"Dan vraag ik iemand anders," zegt hij. Hij rekent jouw koffie ook af.';
const warnWin = 'Eén telefoontje, geen naam. De volgende ochtend staat het huis leeg en brandt er nog één lamp.';
const warnLose = 'Het huis staat op tijd leeg. Maar iemand heeft jouw stem herkend.';
const fakeWin = 'Een krantenbericht, een lege kist en een nieuwe naam in een ander land. Je wordt betaald voor iemand die nu ergens ontbijt.';
const fakeLose = 'Je opdrachtgever laat je een foto zien van gisteren. Daarop staat je slachtoffer, springlevend, met een ijsje.';

export const hitman: EventTexts = {
  hit_snitch: { t: 'De verklikker', d: 'Een foto schuift over de tafel: een jongen die vorig jaar nog met jullie meeat. "Hij praat met de politie," zegt de man tegenover je. {{amt}}. Hij schenkt je koffie bij alsof het over het weer gaat.', c: {
    do: ['De foto aannemen.', doing], refuse: ['"Zoek een ander."', refuse], warn: ['Hem waarschuwen.', warnWin, warnLose], fake: ['Zijn dood in scène zetten.', fakeWin, fakeLose] } },
  hit_debtor: { t: 'De wanbetaler', d: 'Je treft hem in zijn keuken, tussen de boodschappen. "Eén maand," zegt hij. "Alsjeblieft. Eén maand nog." Er staan drie borden op tafel. Voor hem krijg je {{amt}}.', c: {
    do: ['De opdracht houden.', 'Je zegt niets en trekt de deur achter je dicht. Je weet nu waar hij woont. Hij weet wat dat betekent.'],
    refuse: ['Hem laten gaan.', '"Ga," zeg je. Hij laat de boodschappen staan. Aan je opdrachtgever vertel je dat je de verkeerde man bent voor dit werk.'],
    warn: ['Hem de nachttrein geven.', 'Je legt drie treinkaartjes op het aanrecht. Als je omkijkt, is hij al jassen aan het pakken.', 'De trein vertrekt met drie mensen erin. Op het perron staat iemand die hen ook zocht, en die nu jou ziet.'],
    fake: ['Zijn dood in scène zetten.', fakeWin, fakeLose] } },
  hit_rival: { t: 'De rivaal', d: 'De rechterhand van een andere bende. Hij draagt altijd witte schoenen en eet elke donderdag bij zijn moeder. {{amt}}. "Zonder hem vallen ze uit elkaar," zegt je opdrachtgever. "Met hem vallen wij uit elkaar."', c: {
    do: ['De foto aannemen.', doing], refuse: ['"Dit wordt oorlog. Zonder mij."', refuse], warn: ['Hem waarschuwen.', warnWin, warnLose], fake: ['Zijn dood in scène zetten.', fakeWin, fakeLose] } },
  hit_cop: { t: 'De agent', d: 'Hij nam jarenlang geld aan en wil nu ineens met schone handen met pensioen. {{amt}}. "Denk goed na," zegt de man tegenover je. "Voor een agent staan ze allemaal op. Ook voor een slechte."', c: {
    do: ['De foto aannemen.', doing], refuse: ['"Aan een agent begin ik niet."', refuse], warn: ['Hem waarschuwen.', warnWin, warnLose], fake: ['Zijn dood in scène zetten.', fakeWin, fakeLose] } },
  hit_witness: { t: 'De kroongetuige', d: 'Morgen om tien uur gaat hij praten, en daarna zit de halve stad vast. Twee wagens voor de deur, licht in elke kamer. {{amt}}. Er is geen tijd om na te denken, en dat is precies waarom ze jou bellen.', c: {
    do: ['Vannacht nog.', 'Je kijkt op de klok. Nog negen uur.'], refuse: ['Ophangen.', 'Om tien uur praat hij. Je hoort het op de radio, aan de ontbijttafel.'],
    warn: ['Zijn bewakers tippen.', 'Om drie uur rijden er vier auto\'s weg, elk een andere kant op. In één ervan zit iemand die morgen gewoon praat.', 'Ze brengen hem op tijd weg. Maar een van die bewakers werkt ook voor iemand anders.'],
    fake: ['Zijn dood in scène zetten.', fakeWin, fakeLose] } },
  hit_don: { t: 'De laatste tafel', d: 'De oudste baas van allemaal. Hij voert elke ochtend de duiven en weet de naam van elk kind in de straat. {{amt}}. Niemand heeft dit ooit gedaan en daarna nog lang geleefd. De man tegenover je drinkt zijn koffie niet op.', c: {
    do: ['De foto aannemen.', 'Je hand trilt niet. Dat is misschien nog het ergste.'], refuse: ['De foto terugschuiven.', '"Verstandig," zegt hij. Het klinkt opgelucht.'],
    warn: ['De oude man waarschuwen.', 'Hij knikt, strooit het laatste brood uit en is de volgende dag weg. De duiven wachten nog een week.', 'Hij luistert, bedankt je en vertelt het lachend door aan tafel. Aan de verkeerde tafel.'],
    fake: ['Zijn dood in scène zetten.', 'Een begrafenis met veertig auto\'s en een kist vol stenen. Ergens aan zee leert een oude man vissen.', fakeLose] } },
  hit_known: { t: 'Een bekend gezicht', d: 'De foto ligt met de achterkant naar boven. Je draait hem om. Het is {{t}}. Jullie deelden ooit een fiets, een geheim, een zomer. "Ken je {{t_him}}?" vraagt de man tegenover je. {{amt}}.', c: {
    do: ['"Nee. Nooit gezien."', 'Je eigen stem klinkt van heel ver. De foto past niet in je zak. Niets past nog.'],
    refuse: ['Opstaan en weglopen.', 'Je loopt tot het licht wordt. Of iemand anders ja zei, hoor je pas later. Of nooit.'],
    warn: ['Meteen {{t}} bellen.', '"Pak je spullen," zeg je. Het blijft even stil. "Ben jij het?" vraagt {{t}}. Dan hoor je een koffer opengaan.', '{{t}} haalt de grens. Maar jouw nummer staat in een telefoon die verkeerd terechtkomt.'],
    fake: ['{{t}} laten verdwijnen op papier.', 'Je staat op een begrafenis en moet echt huilen. Een maand later komt er een kaart zonder afzender. Er staat alleen een fiets op.', '{{t}} is veilig. Jij niet: je opdrachtgever wist allang dat jullie elkaar kenden. Het was een test.'] } },
  hit_prep: { t: 'Het raam aan de overkant', d: 'Je zit in een donkere kamer en kijkt naar een verlicht raam. {{target}} zet thee, zoekt een bril, lacht om iets op tv. Hoe langer je kijkt, hoe meer het een mens wordt.', c: {
    wait: ['Nog een week kijken.', 'Je kent nu elke gewoonte. Je kent ook het deuntje dat door het open raam komt. Dat had je liever niet gehad.'],
    tonight: ['Vannacht.', 'Hoe korter je kijkt, hoe minder je weet. Je zet je telefoon uit.'],
    off: ['Het gordijn dichtdoen en gaan.', 'Je laat de sleutel op tafel liggen. Op straat haal je voor het eerst die week diep adem.'] } },
  hit_go: { t: 'Kwart over drie', d: 'De stad is leeg. Een gang, een deur, een streep licht eronder. {{target}}. Je hoort een klok tikken en weet niet of het de jouwe is.', c: {
    do: ['De deur openen.', 'Daarna is het stil. Buiten springt een straatlantaarn uit. {{amt}} ligt de volgende dag in een kluisje, en jij staat een uur onder de douche.', 'Er gaat een alarm af, en dan nog een. Achter de deur stond niet wie je verwachtte.'],
    cannot: ['Je omdraaien.', 'Je hand ligt al op de klink. Dan laat je los. Iemand zal nooit weten hoe dichtbij het was.'] } },
  hit_escape: { t: 'Alle lichten aan', d: 'Ramen gaan open. Ergens huilt iemand, en dat geluid ken je straks uit je hoofd. Aan beide kanten van de straat komt blauw licht dichterbij.', c: {
    run: ['Rennen.', 'Schuttingen, een sloot, een kapel die nooit op slot gaat. Tegen de ochtend zijn ze weg. Jij bent er nog, min of meer.', 'Je haalt de hoek. Achter de hoek staan er zes.'],
    client: ['Je opdrachtgever bellen.', 'Een bestelbus met een open deur. "Dit gaat je geld kosten," zegt de chauffeur. Meer zegt hij niet.', 'De telefoon gaat vier keer over. Dan zegt een vriendelijke stem dat dit nummer niet bestaat.'],
    wait: ['Op de stoeprand gaan zitten.', 'Je legt je handen open op je knieën. De jongste agent huilt. Jij niet.'] } },
  hit_dream: { t: 'Weer dezelfde gang', d: 'Elke nacht dezelfde gang, dezelfde deur, dezelfde streep licht. Je wordt wakker met je hand op een klink die er niet is. Het is tien over drie. Het is altijd tien over drie.', c: {
    lie: ['Blijven liggen en wachten op de ochtend.', 'Je telt de auto\'s die voorbijkomen. Bij elke auto houd je je adem in.'],
    help: ['Met iemand praten, zonder alles te zeggen.', '"Ik heb iets gedaan," zeg je. Ze vraagt niet wat. Ze schuift de tissues dichterbij.'],
    drink: ['Iets inschenken.', 'De gang wordt waziger. De deur niet.'],
    stop: ['Hier moet het ophouden.', 'Je gooit je telefoon van een brug. Je slaapt die nacht vier uur, en dat is meer dan in maanden.'] } },
  hit_child: { t: 'Aan de deur', d: 'Er staat iemand van een jaar of twintig op je stoep, met een verkreukelde foto. "Ik heet {{k}}," zegt {{k_he}}. "Ik was acht toen mijn vader niet meer thuiskwam. Iemand gaf me jouw naam."', c: {
    truth: ['De waarheid vertellen.', '{{k}} luistert tot het einde. Dan zegt {{k_he}}: "Nu weet ik het tenminste." {{k_He}} laat de foto op je drempel liggen.', '{{k}} luistert tot het einde en haalt dan een telefoon tevoorschijn. Die stond al die tijd aan.'],
    deny: ['"Je hebt de verkeerde voor je."', '{{k}} kijkt je heel lang aan. "Oké," zegt {{k_he}}. Jullie weten het allebei.'],
    money: ['Een envelop halen.', '{{k}} kijkt in de envelop en geeft geen antwoord. Halverwege het tuinpad begint {{k_he}} te huilen, met het geld nog in {{k_his}} hand.'],
    police: ['Samen naar het politiebureau lopen.', 'Het is twintig minuten lopen. Jullie zeggen niets. Bij de deur houdt {{k}} hem voor je open.'] } },
  hit_manhunt: { t: 'Zwarte banden om hun mouw', d: 'Duizend agenten lopen achter een kist. De volgende ochtend staan ze op elke brug, in elk café, bij iedereen die jou ooit groette. Op tv zeggen ze dat ze niet zullen stoppen.', c: {
    hide: ['Verdwijnen tot het stil wordt.', 'Maanden in een huisje zonder adres. Je familie krijgt alleen een bericht dat je leeft.'],
    alibi: ['Zelf het bureau binnenlopen met een verhaal.', 'Ze vragen het je elf keer. Je vertelt het elf keer hetzelfde. Om middernacht geven ze je je jas terug.', 'De twaalfde keer vertel je het net iets anders. De rechercheur legt zijn pen neer.'],
    buy: ['Iemand betalen om het dossier kwijt te raken.', 'Een map valt achter een kast. Het kost je een kapitaal, en het voelt niet als genoeg.'] } },
  hit_hunted: { t: 'De hele stad weet het', d: 'De bakker groet niet meer. Op je deurmat ligt een dode duif. Veertig families hielden van die oude man, en ze hebben samen één naam gekregen: die van jou.', c: {
    vanish: ['Een nieuwe naam, een ander land.', 'Je nieuwe naam past als een geleende jas. Op feestdagen kijk je naar een telefoon die niet gaat.'],
    stand: ['Blijven en ze opwachten.', 'Ze komen met vijf. Het wordt een lange nacht. Daarna durft niemand je naam nog hardop te zeggen.', 'Ze komen met vijf. Je hoort de laatste niet.'],
    deal: ['De familie de helft van je zwarte geld aanbieden.', 'Zijn weduwe telt het niet eens. "Zorg dat ik je nooit meer zie," zegt ze. Dat is genade, hier.', 'Ze nemen het geld aan. Dan doet iemand de deur op slot.'] } },
  hit_thanks: { t: 'Kaart zonder afzender', d: 'Een ansichtkaart met een vreemde postzegel. Op de achterkant staat met een onhandig handschrift: "We hebben een dochter gekregen. Dankzij jou." Geen naam. Die heb je niet nodig.', c: {
    read: ['Hem op de koelkast hangen.', 'Bezoek vraagt van wie hij is. "Van iemand die leeft," zeg je.'],
    burn: ['Hem verbranden, voor hun veiligheid.', 'Je leest hem nog drie keer. Dan kijk je hoe de hoekjes omkrullen.'] } },
};
