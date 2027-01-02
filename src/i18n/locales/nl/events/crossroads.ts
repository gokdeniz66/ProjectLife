import type { EventTexts } from '../../../types';

export const crossroads: EventTexts = {
  x_path: { t: 'Drie deuren', d: 'Halfvijf, de bel. Links de bibliotheek, waar het licht nog brandt. Rechts je vrienden, die al roepen. En aan de overkant, tegen een auto zonder kenteken, iemand die jouw naam kent.', c: {
    books: ['Naar de bibliotheek.', 'Je blijft tot sluitingstijd. En de dag erna weer. Na een maand leggen ze jouw stoel klaar.'],
    people: ['Naar je vrienden.', 'Jullie doen niets bijzonders, urenlang. Later weet je dat dit het bijzondere was.'],
    street: ['De straat oversteken.', 'Je krijgt een telefoon en een envelop. "Niks vragen," zegt hij. Je vraagt niks. Vanaf nu hoor je ergens bij.'] } },
  x_work: { t: 'Maandagochtend', d: 'De stad gaat naar haar werk en jij kijkt toe vanachter het raam. Op je scherm staan twee vacatures. De ene is {{job}}, voor {{amt}} per jaar. De andere kan morgen beginnen.', c: {
    aim: ['Solliciteren op de eerste: {{job}}.', 'Drie gesprekken, één overhemd. Dan een telefoontje: je bent het geworden.', 'Het wordt iemand anders. Je vult die maandag de schappen in een winkel, en dat is ook werk.'],
    sure: ['Morgen beginnen.', 'Om zes uur sta je voor de deur. Iemand geeft je een schort, een sleutel en een kop koffie.'],
    school: ['Terug naar school.', 'Je zit weer in een klas, met een nieuwe pen. Je bent niet de oudste. Bijna wel.'],
    none: ['Het raam opendoen en nog even wachten.', 'De dagen worden lang en van jou. De post laat je liggen.'] } },
  x_crew: { t: 'De achterkamer', d: 'De rolluiken zijn dicht. Om de tafel zit {{gang}}, en er is een stoel voor jou vrij. "Dus," zegt iemand. "Wat wordt het?"', c: {
    job: ['Eén grote klus.', 'Er wordt een kaart uitgerold. Iedereen buigt naar voren, jij als eerste.'],
    trade: ['Iets vasts: {{racket}}.', 'Het geld komt nu elke maand, in tassen. Slapen doe je wat minder.'],
    chair: ['De stoel aan het hoofd van de tafel nemen.', 'Je gaat zitten. Niemand zegt er iets van. Zo snel kan het gaan.', 'De stoel was niet vrij. Je wordt wakker op een parkeerplaats, met een kapotte rib en een duidelijk antwoord.'],
    out: ['Zeggen dat je wilt stoppen.', 'Het wordt stil. Iemand zet de radio uit.'] } },
  x_love: { t: 'De laatste trein', d: 'Vertraging, perron zeven. Naast je zit {{n}}, met een boek dat jij ook las. De trein komt eindelijk binnen. Jullie staan geen van beiden op.', c: {
    stay: ['Blijven zitten.', 'Jullie missen hem, en de volgende ook. Om drie uur \'s nachts delen jullie een zak chips uit de automaat. Daarna deel je bijna alles.', 'Jullie praten tot het licht wordt. Dan haalt iemand {{n_him}} op, met een kus.'],
    number: ['Je nummer in het boek schrijven.', 'Drie weken niets. Dan een bericht: "Bladzijde 212. Ik ben net bij jou."', 'Je hoort nooit meer iets. Misschien leest {{n_he}} langzaam.'],
    train: ['De trein nemen.', 'Je zwaait door het raam. {{hometown}} schuift voorbij en je bent niet ongelukkig.'] } },
  x_family: { t: 'Zondag, half elf', d: 'Regen tegen het raam, twee koppen koffie. {{p}} legt de krant weg en kijkt je aan. "Waar gaan wij eigenlijk naartoe?"', c: {
    ring: ['De ring pakken, die al weken in je jas zit.', '{{p}} lacht, huilt en zegt ja, in die volgorde.', '"Niet zo," zegt {{p}} zacht. "Niet omdat ik het vroeg." De ring gaat terug in je jas.'],
    child: ['"Met zijn drieën, of meer."', 'In de lente ligt er een zwart-witfoto op de koelkast, met een stip erop.', 'Het lukt niet, die winter. Jullie praten er \'s avonds over, met het licht uit.'],
    us: ['"Nergens. Het is hier goed."', '{{p}} schenkt koffie bij. De regen houdt op en jullie merken het niet.'] } },
  x_money: { t: 'Meer dan genoeg', d: 'Je kijkt twee keer naar het bedrag op je rekening. Het is voor het eerst meer dan je nodig hebt. Er ligt {{amt}} om iets mee te doen.', c: {
    home: ['Een eigen huis: {{home}}.', 'De sleutel is zwaarder dan je dacht. Je eet de eerste avond op de grond, tussen de dozen.'],
    market: ['{{amt}} beleggen.', 'Een klik, en het is weg. Of eigenlijk: het is aan het werk.'],
    shop: ['Voor jezelf beginnen.', 'Je naam staat op de gevel. Op de eerste dag komen er vier klanten. Je weet hun namen nog.'],
    trip: ['Een grote reis, nu het nog kan.', 'Drie maanden, elf landen, één rugzak. Je komt bruin en berooid thuis, en je zou het zo weer doen.'] } },
};
