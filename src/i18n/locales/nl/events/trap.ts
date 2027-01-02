import type { EventTexts } from '../../../types';

export const trap: EventTexts = {
  trap_raid: { t: 'Zes uur in de ochtend', d: 'Eerst houden de vogels op. Dan trilt de vloer, en iemand brult: "Politie! Openmaken!" De straat in {{city}} staat vol busjes zonder opschrift. De deur houdt het nog een paar seconden.', c: {
    flee: ['Vluchten, nu.', 'Je bent weg voor het hout breekt. Achter je hoor je ze elke kamer roepen: "Leeg! Leeg!" Dan roept iemand: "Daar!"', 'Je hebt één been buiten als er een hand om je enkel sluit.'],
    flush: ['Alles wegspoelen.', 'Als ze binnenkomen sta jij af te wassen. Ze keren het hele huis om en vinden een onbetaalde boete. Je voorraad is weg. Jij bent er nog.', 'De afvoer raakt verstopt. Zo klinkt dus het einde: gegorgel.'],
    surrender: ['Op je knieën, handen zichtbaar.', '"Verstandig," zegt een stem achter een masker. De buurvrouw staat in haar badjas op de stoep en schudt haar hoofd.'],
    blame: ['Iemand anders laten opdraaien.', 'Je was er die nacht niet. Hij wel. Hij kijkt niet boos als ze hem wegbrengen. Hij kijkt alsof hij het al wist.'] } },
  trap_rip: { t: 'Geen politie', d: 'Ze kloppen niet. Drie mannen met capuchons staan in de gang van je huis in {{city}}, en eentje draagt de ring van {{rival}}. "We komen het halen," zegt hij. "Jij mag kiezen hoe."', c: {
    door: ['De stalen deur dichtgooien.', 'Ze trappen een kwartier tegen staal. Dan wordt het licht, en lopen ze vloekend naar hun auto.', 'De deur houdt. Het raam ernaast niet.'],
    fight: ['Vechten.', 'Een lamp, een stoel, een hoop lawaai. Als het stil wordt, sta jij nog. Dat verhaal is voor de middag de hele stad door.', 'Je ziet de tweede niet. Je wordt wakker op de keukenvloer, en het huis is leeg.'],
    flee: ['Door het achterraam.', 'Je zit op een schuurtje te wachten tot ze klaar zijn. Ze nemen zelfs de koelkast mee.'],
    give: ['Alles afgeven.', '"Brave jongen," zegt hij, en hij geeft je een tik op je wang. Die tik voel je nog weken.'] } },
  trap_sting: { t: 'De grote koper', d: 'Een parkeerplaats langs de A2, zijn bestelbus, jouw hele voorraad. Hij kent alle juiste namen. Maar zijn schoenen kloppen niet. Te netjes. Je ziet hem kort aan zijn oor voelen.', c: {
    run: ['Rennen.', 'Je bent al over de vangrail als iemand "Nu!" roept. Overal gaan koplampen aan.', 'Het grasveld naast de parkeerplaats blijkt een sloot.'],
    bluff: ['Doen alsof je autobanden verkoopt.', 'Je praat vijf minuten over winterbanden. Hij weet het. Jij weet dat hij het weet. Hij kan er niets mee.', '"Mooi verhaal," zegt hij, en hij laat zijn penning zien.'],
    hands: ['Je handen laten zien.', '"Dank je," zegt hij, en hij meent het. "Ik heb thuis ook kinderen."'] } },
  chase_start: { t: 'Blauw achter je', d: 'Je longen branden en boven {{hometown}} hangt een helikopter. Een lichtbundel glijdt over de daken. Je hebt misschien tien seconden voor ze de hoek om komen.', c: {
    roofs: ['Omhoog, over de daken.', 'Dakpannen, een schoorsteen, een sprong waar je later nooit over praat. Het licht zoekt twee straten verderop.', 'Een dakpan geeft mee. Je landt in iemands hortensia en hinkt verder.'],
    car: ['De auto.', 'Rood licht, een tramhalte, een parkeergarage met twee uitgangen. In je spiegel wordt het donker.', 'Een paaltje dat er gisteren nog niet stond. Je stapt uit en rent verder.'],
    friend: ['Bij {{f}} aanbellen.', '{{f}} kijkt naar jou, naar de lucht, en doet het licht in de gang uit. "Schoenen uit," zegt {{f_he}}. Meer niet.', '"Nee," zegt {{f}} door de deur heen. "Nee. Niet hier." Je hoort het nachtslot.'] } },
  chase_end: { t: 'Zo stil als je kunt', d: 'Honden. Portieren. Een portofoon die jouw signalement voorleest: lengte, jas, leeftijd. Het klinkt als iemand die je vroeger hebt gekend.', c: {
    wait: ['Blijven zitten tot het ochtend is.', 'Je telt tot tienduizend. Om zeven uur fietsen er kinderen voorbij naar school. Je bent weg. Je kunt alleen nergens meer heen.', 'De hond vindt je als eerste. Hij kwispelt.'],
    train: ['Gewoon de eerste trein pakken.', 'Je zit tussen forenzen met een gratis krant voor je gezicht. Op de voorpagina staat een straat die je kent. Niemand kijkt op.', 'De conducteur vraagt om je kaartje. Achter hem staan twee mensen die niets vragen.'],
    stop: ['Stoppen. Het is genoeg.', 'Je gaat op een stoeprand zitten en wacht. Het duurt nog best lang voor ze je vinden.'] } },
  wanted_life: { t: 'Gezocht', d: 'Je foto was weer op tv, tussen een inbraak in {{city}} en een vermiste hond. Je slaapt met je schoenen aan. Elke bel is voor jou, ook als hij voor de buren is.', c: {
    hide: ['Onderduiken.', 'Een vakantiepark in de winter. Je kent alle geluiden van de verwarming. Niemand weet waar je bent, en dat is precies wat er mis is.', 'De beheerder kijkt ook tv.'],
    abroad: ['Naar het buitenland, voorgoed.', 'Een vrachtwagen, een nacht, een grens. Je nieuwe naam oefen je hardop tot hij niet meer raar klinkt. Thuis gaat de telefoon niet meer over.', 'Bij de grens vraagt iemand vriendelijk of je even wilt uitstappen.'],
    normal: ['Gewoon je leven leiden, met een pet op.', 'De caissière zegt dat je op iemand lijkt. "Dat hoor ik vaker," zeg je. Je hart slaat pas buiten weer verder.', 'Bij de bakker, met een halfje volkoren in je hand. Zo gewoon kan het gaan.'],
    turn: ['Jezelf aangeven.', 'Je drukt op de bel van een politiebureau. "Waar gaat het over?" vraagt de intercom. Je moet er bijna om lachen.'] } },
  wanted_over: { t: 'Van de lijst', d: 'Een advocaat belt je terug op een geleende telefoon. De zaak is dood: een getuige die niets meer weet, een dossier dat niet meer klopt. "Je kunt je schoenen uitdoen," zegt ze.', c: {
    walk: ['Zonder pet over straat.', 'Je loopt midden over de markt van {{hometown}}, met je gezicht in de zon. Een agent groet je. Je groet terug.'],
    call: ['Naar huis bellen.', '"Ik ben het." Aan de andere kant valt er iets kapot, en daarna hoor je alleen nog huilen. Het goede soort.'] } },
  trap_overdose: { t: 'Nummer veertien', d: 'Een vaste klant, elke dinsdag. {{n}}, {{n_age}} jaar. Zei altijd dankjewel. Vanochtend stond er een ambulance voor die deur, en die had geen haast meer.', c: {
    stop: ['Het huis sluiten. Vandaag nog.', 'Je zet de stroom uit en doet de deur op slot. De sleutel gooi je in het water. Het helpt niet, maar het moest.'],
    family: ['Geld door de brievenbus van de ouders doen.', 'Je hoort een hond blaffen en loopt te snel weg. Voor het eerst weet je hoe die straat eruitziet.'],
    silent: ['Het nummer wissen.', 'De volgende dinsdag kijk je toch naar de deur.'] } },
  trap_found: { t: 'De tweede sleutel', d: '{{p}} legt een sleutel op tafel die nergens in huis op past. "Ik ben je achterna gereden," zegt {{p_he}}. "Ik heb gezien wie daar naar binnen gaan." Stilte. "En hoe ze eruitkomen."', c: {
    truth: ['Alles vertellen.', '{{p}} zegt een hele tijd niets. Dan schuift {{p_he}} de sleutel terug. "Ik wil nooit meer weten waar die van is."', '{{p}} hoort het aan, staat op en gaat de kamer uit. Die avond eet je alleen.'],
    lie: ['"Dat is een opslag."', '"Oké," zegt {{p}}. Zo klinkt het als iemand ophoudt met vragen.'],
    stop: ['"Dan stop ik ermee."', '{{p}} rijdt met je mee als je de deur voor de laatste keer dichttrekt. Op de terugweg zingen jullie zachtjes met de radio mee.'] } },
  trap_taste: { t: 'De laatste rest', d: 'Het is laat en iedereen is naar huis. Op de tafel ligt nog een klein beetje. Niemand telt dat mee. Je bent al drie nachten moe.', c: {
    no: ['Het licht uitdoen en gaan.', 'Buiten ruikt het naar regen. Je wist niet dat je zo opgelucht kon zijn over niets.'],
    once: ['Eén keer.', 'Drie uur lang is alles makkelijk. Dan is het ochtend, en maak je er een grapje over. Het blijft bij die keer. Bijna.', 'Drie uur lang is alles makkelijk. Daarna is niets meer makkelijk zonder.'],
    rule: ['Een regel aan de muur hangen: wie proeft, vertrekt.', 'Je schrijft hem met dikke stift. Je weet heel goed voor wie.'] } },
  trap_cook: { t: 'De kok heeft een moeder', d: 'Je kok drinkt te veel en praat te hard. Gisteren in een café in {{hometown}} vertelde hij aan een vreemde wat hij voor werk doet. "Mijn moeder denkt dat ik in een bakkerij werk," zegt hij.', c: {
    pay: ['Hem zoveel geven dat hij zwijgt.', 'Hij telt het niet na. De volgende dag bezorgt hij je een taart. Hij kan echt bakken.'],
    scare: ['Hem laten schrikken.', 'Je zegt bijna niets. Je noemt alleen de straat van zijn moeder. Je hoort jezelf en vindt het geen prettig geluid.', 'Hij lacht te hard. Later die week zie je hem uit een auto stappen die te schoon is.'],
    send: ['Hem naar huis sturen, met een opleiding erbij.', '"Een echte bakkerij?" vraagt hij. Je betaalt het eerste jaar.'] } },
  trap_neighbour: { t: 'De overbuurvrouw', d: 'Ze heeft een schriftje. Daar schrijft ze kentekens in, met tijden erbij, in een keurig handschrift. "Druk hè, bij jullie," zegt ze over de heg.', c: {
    soup: ['Haar boodschappen dragen.', 'Ze vertelt twee uur over haar man. Aan het eind geeft ze je een pan soep. Het schriftje ligt bij het oud papier.', 'Ze bedankt je vriendelijk. Ze schrijft ook jouw schoenmaat op.'],
    pay: ['Een envelop in haar brievenbus.', 'De envelop wordt nooit genoemd. Het nieuwe tuinhek wel.'],
    move: ['Verhuizen naar een andere stad.', 'In één nacht is alles weg, ook de gordijnen. In de nieuwe straat heeft nog niemand een schriftje.'] } },
  rip_plan: { t: 'Het huis van {{rival}}', d: '{{city}}, een straat waar alle gordijnen dicht zijn behalve één. Daar verdient {{rival}} zijn geld. Er staat een jongen op de stoep die doet alsof hij op zijn telefoon kijkt.', c: {
    watch: ['Een week blijven kijken.', 'Je weet nu wanneer de jongen pizza haalt. Iedereen heeft een zwakke plek, en die van hem heeft ansjovis.'],
    crew: ['Je eigen mensen meenemen.', 'Vier auto\'s, acht mensen, één plan. Iedereen wil een deel, maar niemand hoeft het alleen te doen.'],
    now: ['Nu meteen naar binnen.', 'Je trekt je capuchon op. Je hart is er al.'],
    off: ['Omkeren.', 'Op de snelweg koop je een broodje. Het smaakt beter dan je had gedacht.'] } },
  rip_go: { t: 'Hun deur', d: '{{city}}, kwart voor vier. Achter de deur klinkt muziek en iemand lacht. Nu ben jij degene die niet klopt.', c: {
    in: ['Naar binnen.', '"Liggen!" Het werkt beter dan je dacht. Een jongen van een jaar of zeventien begint te huilen, en je zegt dat hij naar huis moet gaan.', 'De muziek stopt. Te snel. Ze zaten op je te wachten.'],
    off: ['Toch niet.', 'Je hand hing al in de lucht. Je hoort nog iemand lachen als je wegloopt.'] } },
  rip_loot: { t: 'Wat zij hadden', d: 'Een sporttas vol geld, en een kamer vol van iets dat jij ook verkoopt. Samen is het {{amt}} waard. Je hebt twee minuten en twee handen.', c: {
    money: ['Alles meenemen en meteen verkopen.', 'De auto hangt zwaar op zijn achterwielen. Niemand praat tot {{hometown}}.'],
    stock: ['Het geld mee, de rest naar je eigen huis.', 'Je eigen voorraadkast is ineens vol. Het ruikt er naar iemand anders.'],
    burn: ['Het geld mee, de rest in de gracht.', 'Het water schuimt even. Die nacht gaan een paar mensen in {{city}} eerder slapen. {{rival}} niet.'] } },
  rip_trouble: { t: 'Ze waren met meer', d: 'De lichten gaan aan. Zes man, misschien zeven. Die van {{rival}} met de ring knikt naar je alsof jullie een afspraak hadden.', c: {
    run: ['Terug door de deur.', 'Een schutting, een trampoline, een tuinkabouter. Je rent tot je niet meer weet in welke wijk je bent.', 'Je haalt de deur. De deur haalt jou ook.'],
    fight: ['Dan maar zo.', 'Je weet later niet meer hoe. Je weet alleen dat zij liggen, en dat je hand niet meer dicht kan.', 'Je slaat er één. De anderen kunnen tellen.'],
    sirens: ['Zelf 112 bellen en het hard zeggen.', '"Ja, een inbraak, zes man, schiet op." Iedereen kijkt elkaar aan. Dan rent iedereen.', 'Ze zijn er sneller dan je dacht. En jij bent de enige die nog op straat staat.'] } },
  x_trap: { t: 'Dichte gordijnen', d: 'Een leeg huis in {{town}}. De vorige eigenaar is vergeten dat hij het heeft. "Hier kun je iets beginnen," zegt iemand. "Of je haalt het weg bij {{rival}}. Die zit om de hoek."', c: {
    self: ['Het zelf opzetten, en zelf koken.', 'Je ruikt er weken naar. Maar elke vrijdag ligt er een stapel op tafel, en die is van jou.', 'Een flits, en dan overal rook. Je staat buiten in je sokken naar je eigen ramen te kijken.'],
    cook: ['Een kok zoeken en een uitkijk betalen.', 'Je hoeft er zelf bijna nooit te zijn. Dat is veilig, zolang iedereen zijn mond houdt.'],
    rip: ['Bij {{rival}} binnenvallen.', 'Je kijkt nog één keer naar het lege huis. Dan loop je de hoek om.'],
    no: ['De sleutel teruggeven.', '"Zonde," zegt hij. Je fietst naar huis en laat de gordijnen open.'] } },
};
