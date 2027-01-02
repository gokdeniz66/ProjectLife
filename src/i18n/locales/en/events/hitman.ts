import type { EventTexts } from '../../../types';

const doing = 'You slip the photograph into your inside pocket. All evening it presses against your ribs.';
const refuse = '"Then I will ask someone else," he says. He pays for your coffee too.';
const warnWin = 'One phone call, no name. By the next morning the house is empty, with a single lamp still on.';
const warnLose = 'The house is empty in time. But somebody recognised your voice.';
const fakeWin = 'A newspaper notice, an empty coffin and a new name in another country. You are paid for someone who is having breakfast somewhere right now.';
const fakeLose = 'Your client shows you a photograph taken yesterday. In it is your victim, alive and well, holding an ice cream.';

export const hitman: EventTexts = {
  hit_snitch: { t: 'The informer', d: 'A photograph slides across the table: a boy who was still eating with you all last year. "He talks to the police," says the man opposite. {{amt}}. He tops up your coffee as if you were discussing the weather.', c: {
    do: ['Take the photograph.', doing], refuse: ['"Find someone else."', refuse], warn: ['Warn him.', warnWin, warnLose], fake: ['Stage his death.', fakeWin, fakeLose] } },
  hit_debtor: { t: 'The debtor', d: 'You find him in his kitchen, among the groceries. "One month," he says. "Please. Just one more month." There are three plates on the table. He is worth {{amt}} to you.', c: {
    do: ['Keep the contract.', 'You say nothing and pull the door shut behind you. You know where he lives now. He knows what that means.'],
    refuse: ['Let him go.', '"Go," you say. He leaves the groceries where they are. You tell your client you are the wrong man for this work.'],
    warn: ['Give him the night train.', 'You lay three train tickets on the worktop. When you look back he is already grabbing coats.', 'The train leaves with three people on it. On the platform stands someone who was looking for them too, and who now sees you.'],
    fake: ['Stage his death.', fakeWin, fakeLose] } },
  hit_rival: { t: 'The rival', d: 'The right hand of another gang. He always wears white shoes and eats at his mother\'s every Thursday. {{amt}}. "Without him they fall apart," says your client. "With him, we do."', c: {
    do: ['Take the photograph.', doing], refuse: ['"This means war. Without me."', refuse], warn: ['Warn him.', warnWin, warnLose], fake: ['Stage his death.', fakeWin, fakeLose] } },
  hit_cop: { t: 'The officer', d: 'He took money for years and now suddenly wants to retire with clean hands. {{amt}}. "Think carefully," says the man opposite. "For an officer, all of them stand up. Even for a bad one."', c: {
    do: ['Take the photograph.', doing], refuse: ['"I do not touch officers."', refuse], warn: ['Warn him.', warnWin, warnLose], fake: ['Stage his death.', fakeWin, fakeLose] } },
  hit_witness: { t: 'The star witness', d: 'Tomorrow at ten he will talk, and after that half the city goes to prison. Two cars at the door, a light in every room. {{amt}}. There is no time to think, which is exactly why they are calling you.', c: {
    do: ['Tonight, then.', 'You look at the clock. Nine hours left.'], refuse: ['Hang up.', 'At ten he talks. You hear it on the radio, at the breakfast table.'],
    warn: ['Tip off his guards.', 'At three o\'clock four cars drive off, each in a different direction. In one of them sits someone who will simply talk tomorrow.', 'They move him in time. But one of those guards also works for somebody else.'],
    fake: ['Stage his death.', fakeWin, fakeLose] } },
  hit_don: { t: 'The last table', d: 'The oldest boss of them all. He feeds the pigeons every morning and knows the name of every child in the street. {{amt}}. Nobody has ever done this and lived long afterwards. The man opposite does not finish his coffee.', c: {
    do: ['Take the photograph.', 'Your hand does not shake. That may be the worst part.'], refuse: ['Slide the photograph back.', '"Wise," he says. He sounds relieved.'],
    warn: ['Warn the old man.', 'He nods, scatters the last of the bread and is gone the next day. The pigeons wait for another week.', 'He listens, thanks you, and tells it at the table with a laugh. At the wrong table.'],
    fake: ['Stage his death.', 'A funeral with forty cars and a coffin full of stones. Somewhere by the sea an old man is learning to fish.', fakeLose] } },
  hit_known: { t: 'A familiar face', d: 'The photograph lies face down. You turn it over. It is {{t}}. You once shared a bike, a secret, a summer. "Do you know {{t_him}}?" asks the man opposite. {{amt}}.', c: {
    do: ['"No. Never seen them."', 'Your own voice comes from very far away. The photograph does not fit in your pocket. Nothing fits any more.'],
    refuse: ['Stand up and walk out.', 'You walk until it gets light. Whether somebody else said yes, you only hear later. Or never.'],
    warn: ['Call {{t}} right away.', '"Pack your things," you say. A silence. "Is that you?" asks {{t}}. Then you hear a suitcase being opened.', '{{t}} makes it across the border. But your number is in a phone that ends up in the wrong hands.'],
    fake: ['Make {{t}} disappear on paper.', 'You stand at a funeral and really do cry. A month later a card arrives with no sender. There is only a bike on it.', '{{t}} is safe. You are not: your client knew all along that you knew each other. It was a test.'] } },
  hit_prep: { t: 'The window across the street', d: 'You sit in a dark room and watch a lit window. {{target}}: making tea, looking for a pair of glasses, laughing at something on TV. The longer you look, the more it becomes a person.', c: {
    wait: ['Watch for another week.', 'You know every habit now. You also know the tune that drifts through the open window. You would rather not have.'],
    tonight: ['Tonight.', 'The shorter you look, the less you know. You switch off your phone.'],
    off: ['Close the curtain and leave.', 'You leave the key on the table. Out on the street you take your first deep breath of the week.'] } },
  hit_go: { t: 'A quarter past three', d: 'The city is empty. A corridor, a door, a strip of light beneath it. {{target}}. You hear a clock ticking and cannot tell if it is yours.', c: {
    do: ['Open the door.', 'Afterwards it is silent. Outside a street light goes out. The next day {{amt}} is waiting in a locker, and you stand in the shower for an hour.', 'An alarm goes off, and then another. Behind the door was not who you expected.'],
    cannot: ['Turn around.', 'Your hand is already on the handle. Then you let go. Somebody will never know how close it was.'] } },
  hit_escape: { t: 'Every light on', d: 'Windows open. Somewhere someone is crying, and soon you will know that sound by heart. Blue light is closing in from both ends of the street.', c: {
    run: ['Run.', 'Fences, a ditch, a chapel that is never locked. By morning they are gone. You are still there, more or less.', 'You make it to the corner. Around the corner there are six of them.'],
    client: ['Call your client.', 'A van with an open door. "This will cost you," says the driver. He says nothing else.', 'The phone rings four times. Then a friendly voice says this number does not exist.'],
    wait: ['Sit down on the kerb.', 'You lay your open hands on your knees. The youngest officer is crying. You are not.'] } },
  hit_dream: { t: 'The same corridor again', d: 'Every night the same corridor, the same door, the same strip of light. You wake up with your hand on a handle that is not there. It is ten past three. It is always ten past three.', c: {
    lie: ['Lie still and wait for morning.', 'You count the cars going by. With each one you hold your breath.'],
    help: ['Talk to someone, without telling everything.', '"I did something," you say. She does not ask what. She pushes the tissues a little closer.'],
    drink: ['Pour yourself something.', 'The corridor gets blurry. The door does not.'],
    stop: ['This has to end here.', 'You throw your phone off a bridge. That night you sleep for four hours, which is more than in months.'] } },
  hit_child: { t: 'At the door', d: 'Someone of about twenty is standing on your doorstep, holding a creased photograph. "My name is {{k}}," {{k_he}} says. "I was eight when my father stopped coming home. Somebody gave me your name."', c: {
    truth: ['Tell the truth.', '{{k}} listens to the end. Then {{k_he}} says: "At least now I know." {{k_He}} leaves the photograph on your doorstep.', '{{k}} listens to the end and then takes out a phone. It was on the whole time.'],
    deny: ['"You have got the wrong person."', '{{k}} looks at you for a very long time. "Okay," {{k_he}} says. You both know.'],
    money: ['Fetch an envelope.', '{{k}} looks inside the envelope and does not answer. Halfway down the path {{k_he}} starts to cry, the money still in {{k_his}} hand.'],
    police: ['Walk to the police station together.', 'It is a twenty-minute walk. Neither of you says anything. At the entrance {{k}} holds the door open for you.'] } },
  hit_manhunt: { t: 'Black bands on their sleeves', d: 'A thousand officers walk behind a coffin. The next morning they are on every bridge, in every café, with everyone who ever said hello to you. On TV they say they will not stop.', c: {
    hide: ['Disappear until it goes quiet.', 'Months in a cabin without an address. All your family gets is a message that you are alive.'],
    alibi: ['Walk into the station with a story.', 'They ask you eleven times. You tell it the same way eleven times. At midnight they give you your coat back.', 'The twelfth time you tell it slightly differently. The detective puts down his pen.'],
    buy: ['Pay someone to lose the file.', 'A folder falls behind a cabinet. It costs you a fortune and does not feel like enough.'] } },
  hit_hunted: { t: 'The whole city knows', d: 'The baker no longer says hello. There is a dead pigeon on your doormat. Forty families loved that old man, and together they have been given one name: yours.', c: {
    vanish: ['A new name, another country.', 'Your new name fits like a borrowed coat. On holidays you look at a phone that does not ring.'],
    stand: ['Stay and wait for them.', 'Five of them come. It is a long night. After that nobody dares to say your name out loud.', 'Five of them come. You do not hear the last one.'],
    deal: ['Offer the family half of your dirty money.', 'His widow does not even count it. "Make sure I never see you again," she says. Around here, that is mercy.', 'They take the money. Then someone locks the door.'] } },
  hit_thanks: { t: 'A card with no sender', d: 'A postcard with a foreign stamp. On the back, in clumsy handwriting: "We had a daughter. Because of you." No name. You do not need one.', c: {
    read: ['Put it on the fridge.', 'Visitors ask who it is from. "From someone who is alive," you say.'],
    burn: ['Burn it, for their safety.', 'You read it three more times. Then you watch the corners curl.'] } },
};
