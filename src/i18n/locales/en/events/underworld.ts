import type { EventTexts } from '../../../types';

export const underworld: EventTexts = {
  uw_port: { t: 'A night in the port of Rotterdam', d: 'There is a hole in the fence. Inside, the containers are stacked six high, like a city without windows. You and two others have to find the bags and get them out. Somewhere a white van with a flashing light is driving in circles.', c: {
    run: ['Grab them and run.', 'Your lungs are still burning when someone hands you an envelope through a car window. He does not ask your name.', 'A drone hangs still above your head. Then every light on the quay comes on at once.'],
    wait: ['Stay in the container until it is quiet.', 'Fourteen hours in the dark, with one bottle of water between three. When the door opens, it pays better than running.', 'The air is running out. You pound the wall with your fists until somebody opens the door. It is customs, and you have never been so happy to see a uniform.'],
    leave: ['Leave the bags and go.', 'You walk back through the hole in the fence. The phone in your pocket starts to buzz, and does not stop.'] } },
  uw_port_next: { t: 'Your replacement', d: 'Tonight {{j}} is standing on your usual corner. Sixteen, white trainers, and exactly the look you once had. "They said you are getting too well known," {{j_he}} says.', c: {
    up: ['Say you are good for more than carrying.', 'The man in the back of the car looks at you for a long time. "Fine. From now on you pick them." You are one rung higher. It smells the same up here.', '"There are plenty of boys like you," he says, and the window closes. He is right. That is the worst part.'],
    warn: ['Tell {{j}} how this ends.', 'You talk about the drone, the cold and the envelope that got thinner every time. {{j_He}} says nothing. But {{j_he}} does go home.'],
    out: ['Shrug and walk away.', 'There are plenty of others. For the first time that is a relief.'] } },
  uw_port_debt: { t: 'The bill', d: '"Those bags had an owner," says the voice on the phone. "Now you have a debt." He mentions the street where your parents live. Just to let you hear that he knows it.', c: {
    again: ['Go one more night.', '"Good boy." The hole in the fence is still in the same place.'],
    pay: ['Pay.', 'You lay everything you have on the bonnet of a car. He counts it twice and then leaves you standing there.'],
    tell: ['Tell them at home and go to the police together.', 'A detective is sitting at the kitchen table. She has heard this before, she says, and almost never in time. You are in time.', 'They heard about it before the police did. You stand in front of the mirror with a split lip and say you fell.'] } },
  uw_mule: { t: 'Easy money', d: 'A boy with an expensive watch only needs your bank card for a moment. "Two days. Something comes in, something goes out. Twelve hundred for you." He smiles as if you have known each other for years.', c: {
    yes: ['Hand over your card.', 'Two days later the card is back in your letterbox, with twelve hundred-euro notes. You wonder why it was so easy. That is a good question.'],
    no: ['Refuse.', '"Suit yourself." He walks on to the next person in the schoolyard, with the same smile.'],
    report: ['Report it to your bank.', 'The woman on the line is silent for a moment. "You are the first one to call," she says.'] } },
  uw_mule_bank: { t: 'Your account has been blocked', d: 'Two officers are at the door, and in your hand is a letter from the bank. Through your account an elderly woman lost her savings. Your name is on it. Only your name.', c: {
    honest: ['Say what you did.', 'You pay back what you can. You have a criminal record now, and for eight years the bank will not lend you a thing.'],
    name: ['Tell them who gave you the money.', 'They already knew him, but nobody dared. The bank still wants nothing to do with you. The officer shakes your hand.', 'You say his name. Two days later he knows. He is waiting by your bike, and he is not smiling.'],
    deny: ['Say your card was stolen.', 'They write it down. They do not believe it, but they cannot prove it is untrue either. The bank does not need to prove anything.', 'The footage shows you, smiling, with your own card.'] } },

  uw_corrupt: { t: 'He wants more', d: 'Your {{who}} is sitting in his car with the engine running. He has a new watch and dark rings under his eyes. "My wife is asking questions. So is my boss. It has to be {{amt}} now, or I stop. Or I talk."', c: {
    pay: ['Pay.', 'He does not count it. You both know this is not the last time.'],
    press: ['Remind him what you know about him.', 'You say nothing that anyone could repeat. He nods and drives off without turning on his lights.', 'He nods. He does not drive home but to the station. With a folder on the passenger seat.'],
    end: ['End your arrangement.', 'He breathes out as if he had been holding his breath for a year. You never see him again.', 'He is not happy. A week later there is an unfamiliar car in your street, with two men who never get out.'] } },
  uw_phones: { t: 'Every word', d: 'It is on every front page: the police have cracked your encrypted phones. Years of messages. Every job, every joke, every name. {{f}} sends one word: "Gone." They are reading that one too.', c: {
    dump: ['Make everything you have disappear.', 'What remains is a nickname without a face. They know it is you. They just cannot write it down.', 'You were too late. The detective puts a stack of paper on the table and starts reading. You recognise your own jokes.'],
    contest: ['Have your lawyer challenge the evidence.', '"Were they even allowed to read this?" he asks anyone who will listen. It becomes a case that takes years, with you at the centre.'],
    run: ['Disappear tonight.', 'You take one bag. In the drawer the phone is still buzzing.'] } },
  uw_crown: { t: 'Somebody is talking', d: '{{c}} has been arrested and since yesterday has been eating better than the other prisoners. In the file {{c_he}} is now called "the crown witness". {{c_He}} gets time off for every name, and {{c_he}} knows every name in {{gang}}.', c: {
    settle: ['Take good care of the family of {{c}}.', 'A mortgage is paid off and nobody knows by whom. Suddenly {{c}} does not remember it all that clearly.', 'The money comes back in an evidence bag. "{{c}} reported this very neatly," says the detective.'],
    first: ['Talk first, before there is nothing left to tell.', 'Eighteen days in a room without a clock. You tell everything. Your sentence is halved, and nothing remains of your old life.'],
    run: ['Go into hiding before they come.', 'At six in the morning they kick in a door you are no longer sleeping behind.'],
    face: ['Let it come to a trial.', '"The word of someone who profits from it," says your lawyer. You are sitting up straight when they come.'] } },
  uw_stash: { t: 'The wall is open', d: 'Your hiding place is empty. The wallpaper hangs loose and somebody has lined up the screws neatly. {{amt}}, gone. Only three people knew about it. You are one of them.', c: {
    hunt: ['Find out who talked to the other two.', 'It is still in the boot of his car, with the rubber band around it. He says he was about to bring it back.', 'You knock on the wrong door. They hit first and only then ask questions.'],
    let: ['Let it go.', 'What nobody may know about, you cannot report anywhere either.'] } },

  uw_blast: { t: 'Half past four', d: 'A scooter stops outside your house. The engine keeps running. Someone puts something down by the door, very carefully, the way you would put down milk. Then he is gone. You think of {{rival}}, and then you do not think at all.', c: {
    look: ['Walk to the window.', 'You see the light before you hear it. Then the window is everywhere. Your front door is lying on the other side of the street.'],
    wake: ['Everyone to the back.', 'You push everyone into the back room. The house shakes, the lights go out, every car alarm goes off at once. Everyone is still here.'],
    shout: ['Run outside.', 'He sees you coming and drops everything: the scooter, the bag, his nerve. The thing lies hissing on the pavement and does not go off.', 'Your hand is already on the handle. Then there is no door any more, and you fly backwards through your own hallway.'] } },
  uw_blast_after: { t: 'Glass all over the street', d: 'At seven the neighbourhood is standing behind red and white tape in dressing gowns. A neighbour sweeps her own pavement, and not yours. This was a warning from {{rival}}. The next one will not be.', c: {
    family: ['Take the people close to you somewhere else.', 'A cabin in a holiday park, under another name. Nobody asks how long it will take. That is worse than if they did.'],
    pay: ['Pay to make it stop.', 'Someone comes to collect a bag. He wipes his feet where your doormat used to be.'],
    hit: ['Hit back.', 'The week after, things are suddenly very quiet at {{rival}}. You do not sleep any better.', 'They were waiting for you. Of course they were.'],
    police: ['Tell the police who it was.', 'A camera goes up on your front wall and a patrol car parks in your street. In your world everybody knows why within a day.'] } },
  uw_mayor: { t: 'A letter from the mayor', d: 'On your boarded-up door is a letter bearing the coat of arms of {{town}}. Because of the danger to the neighbourhood your house will be closed for three months. You have until five this afternoon.', c: {
    accept: ['Pack your bags.', 'A man from the council fits a new lock. For three months you sleep on other people\'s sofas.'],
    court: ['Go to court.', '"This house has done nothing wrong," says your lawyer. For a moment the judge smiles. The key comes back in the post.', 'The judge looks at the photo of a street full of glass and does not need long. You pay the costs as well.'],
    move: ['Move to {{city}} straight away.', 'In {{city}} the neighbour greets you with a bunch of tulips. He has not looked up your name yet.'] } },

  uw_deal: { t: 'A big shipment', d: 'A warehouse on an industrial estate, a flickering strip light, two men you do not know. Your supplier gives you the goods on credit: {{amt}}. "You pay when it is sold," he says. "But you always pay."', c: {
    check: ['Have everything checked calmly before you agree.', 'It takes three hours and nobody says a word. Everything is right. Less profit, because calm costs money too.', 'The top layer was right. The rest was industrial waste. The men are gone, and their phone is off.'],
    crew: ['Bring your own people.', 'With eight of you there, the counting suddenly becomes very polite. The take is split in the car park.', 'Your people watched the door. Nobody watched the boxes. They are full of sand.'],
    trust: ['Shake hands and trust them.', 'It could have gone very differently. It went like this: almost double.', 'He had a good handshake. That was all he had. The boxes are full of sand.'],
    off: ['Walk away.', 'You say it does not feel right. The men look at each other, a second too long.'] } },
  uw_rip: { t: 'Sand', d: 'You have been ripped off, and that is your problem. Your supplier calls in person. He is not angry, and that is the frightening part. "How annoying for you," he says. "{{amt}}. Friday."', c: {
    pay: ['Pay all of it.', 'You hand over money for nothing. He pats you on the shoulder and offers you the next shipment.'],
    split: ['Offer half.', 'He laughs, for the first time. "You have nerve." He takes half and puts the rest on somebody else\'s bill.', 'He listens until you have finished. Then he nods to the man behind you.'],
    hunt: ['Go looking for the swindlers.', 'In a holiday park in the Veluwe woods they are having a barbecue on your money. Shots are fired, people run, and you drive off with the bag.', 'They were expecting you. You come home without the money, and with a debt that still stands.'],
    refuse: ['Do not pay.', 'It stays quiet on the other end. "That is a choice," he says then, and hangs up.'] } },

  uw_wrong: { t: 'The wrong name', d: 'The radio is on while you make coffee. A man, forty-two, a teacher. Same car, same coat, same street. He took his daughter to school every morning. The man you were looking for lives two doors down.', c: {
    silent: ['Turn off the radio.', 'The client wants his money back and says these things happen. In the evening the coffee is still standing there. Now you know a teacher\'s name.'],
    money: ['Push an envelope through his family\'s letterbox.', 'You stand in the rain in front of a house with a child\'s bike in the garden. The envelope is thick. It feels like the smallest thing you have ever done.'],
    police: ['Walk to the police station.', 'The officer at the desk thinks you have come to report something. In a way you have.'] } },
  uw_wrong_back: { t: 'The same eyes', d: 'In the supermarket {{k}} is sitting at the till. The name badge shows the surname you have known by heart for years. {{k_He}} asks if you have a loyalty card.', c: {
    walk: ['Pay and walk away.', '"Have a nice day!" {{k}} calls after you. You sit in the car for an hour before you can drive.'],
    help: ['Pay for {{k_his}} studies anonymously.', 'A fund that does not exist writes a letter. {{k}} sends a thank-you note to a PO box. You read it once.'],
    tell: ['Say who you are.', 'You say it softly, next to the chewing gum. {{k}} does not cry. {{k_He}} picks up the phone and keeps looking at you until they arrive.'] } },

  ebi_glass: { t: 'Behind glass', d: 'In Vught you get one visit a month. {{p}} sits on the other side of a pane as thick as a book. You talk through a handset, and someone is listening in. There is even a sign that says so.', c: {
    hand: ['Put your hand against the glass.', '{{p}} puts {{p_his}} hand against it. The glass is cold. It helps anyway.'],
    strong: ['Pretend you are fine.', 'You tell a joke about the food. {{p}} laughs at the right moment, but not with {{p_his}} eyes.'],
    nomore: ['Tell {{p}} not to come any more.', '{{p}} hangs up the handset and stays sitting for another minute. You look at the sign.'] } },
  ebi_hour: { t: 'One hour of air', d: 'One hour a day you may go outside. Outside is a concrete box with a fence for a ceiling. Above the fence is a square piece of sky, and sometimes a gull that took a wrong turn.', c: {
    run: ['Run laps.', 'Eleven steps, turn, eleven steps. After a month you know every crack by name.'],
    sky: ['Lie on your back and look.', 'A cloud takes four minutes to cross. You have never looked at a cloud so well.'],
    stay: ['Stay inside.', 'The door opens and closes again. That was the day.'] } },
  ebi_voice: { t: 'A voice in the pipe', d: 'You have not spoken to anyone for weeks. Then at night you hear a voice through the heating pipe. He does not ask who you are. He asks what day it is.', c: {
    answer: ['Answer.', 'Neither of you knows for sure and you talk until it gets light. Mostly about soup.'],
    silent: ['Say nothing.', 'Everything listens in here. The voice asks twice more, and then no more.'] } },
  ebi_visit: { t: 'Two men without a folder', d: 'They introduce themselves with first names only. "You know everybody," says the older one. "Half the sentence, a new name, a window that opens. All you have to do is talk."', c: {
    talk: ['Start talking.', 'You begin at the beginning. It takes weeks. When you are done you may move to another prison, and your gang exists only on paper.'],
    no: ['Stay silent.', '"Pity," says the younger one, and he means it. A week later everyone outside knows you said nothing.'] } },
  ebi_move: { t: 'An ordinary corridor', d: 'You are moved to an ordinary prison. There are people in the corridor. They talk over each other, someone whistles, it smells of fried onions. You have to lean against the wall for a moment.', c: {
    eat: ['Sit down at a table.', 'Someone pushes a plate towards you without looking up. It is the best macaroni of your life.'],
    quiet: ['Just watch for a while first.', 'You have forgotten how to do this, so many faces. They give you time. They have plenty of it here.'] } },

  x_port: { t: 'A hole in the fence', d: 'A car rolls along beside you at walking pace. "Can you run?" asks the passenger. One night in the port of Rotterdam, getting bags out of a container. It is more than you earn in half a year.', c: {
    go: ['Get in.', 'The back seat is full of boys who say nothing. Nobody is older than twenty.'],
    no: ['Keep walking.', 'The car follows you a little further. Then it stops next to the next boy.'],
    account: ['Say you will only lend them your bank card.', '"That works too." Two days, twelve hundred euros. You did not even have to put your shoes on.'] } },
  x_tools: { t: 'Something for safety', d: 'Your business is growing and so is the sweat on your forehead. Three proposals come across the table. All three cost money, and all three will soon know something about you.', c: {
    phones: ['Encrypted phones for everyone.', '"Uncrackable," says the salesman. So did the last one.'],
    cop: ['An officer who looks away now and then.', 'He will not shake your hand. He does want to know when the money is coming.', 'He listens, gets up and leaves his coffee. You do not know if he is really going home.'],
    dock: ['Someone who works in the port.', 'A pass, a roster, a nod. It is nothing more than that. It is enough.', 'He goes pale and says he has two children. Then he says it to his boss as well.'],
    none: ['Trust nobody.', 'You push the chairs in yourself. It is cheaper, and quieter.'] } },
  x_deal: { t: 'Serious trade', d: 'Through a friend of a friend you get an offer too big to sleep on. One shipment, on credit, one night. It is the kind of deal people whisper about later. Good or bad.', c: {
    meet: ['Go to the meeting.', 'A warehouse, a flickering lamp. Someone pulls the roller door down behind you.'],
    no: ['Say no.', '"Then I will ask someone else." And he does. You never hear how it ended, and that is an answer of sorts.'] } },
};
