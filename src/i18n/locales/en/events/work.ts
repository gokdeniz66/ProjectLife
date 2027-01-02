import type { EventTexts } from '../../../types';

export const work: EventTexts = {
  job_or_crime: { t: 'Two phone calls', d: 'Your phone rings twice within the hour. The first caller offers you an honest job for honest pay. The second is {{c}}: "Why work a year for what we do in a month?"', c: {
    legit: ['The honest job.', 'On Monday you get a pass with your photo on it. You look serious in it. You are.'],
    illegal: ['Say yes to {{c}}.', 'The money comes in a shoebox. The first night it lies under your bed and you do not sleep a minute.'],
    negotiate: ['Call the first one back and ask for more.', '"You\'ve got nerve," says the voice. You get it.', 'They call back later to say they have found someone else.'],
    neither: ['Turn down both.', 'You choose something that does not exist yet. It is frightening and it is yours.'] } },
  stolen_idea: { t: 'Slide seven', d: '{{k}} clicks to slide seven and there is your idea. Your words, even your typo. The room nods approvingly at {{k_him}}.', c: {
    public: ['"May I expand on that? It\'s mine."', 'You know the figures by heart. {{k}} does not. It becomes clear quickly.', 'You sound bitter and {{k}} sounds surprised. Surprised wins.'],
    private: ['Take {{k_him}} aside afterwards.', '{{k}} goes bright red. The minutes later carry your name, in bold.'],
    swallow: ['Say nothing.', 'You compose the perfect speech in your head. At half past three in the morning.'] } },
  boss_weekend: { t: 'Friday, 4.52 pm', d: '{{b}} leans on your desk. {{b_He}} only does that when it is going to cost you. "You don\'t have anything special on this weekend, do you?"', c: {
    yes: ['"No, go ahead."', 'On Monday morning it is there, perfect. {{b}} notices. Your weekend is used up.'],
    no: ['"I do. I\'m off."', 'A silence falls. You go to the sea. The world does not end.'],
    trade: ['"Fine, at double rate."', '{{b}} grins. "All right. But then I want it twice as good."', '"Never mind," says {{b}}, and moves on to the next desk.'] } },
  big_mistake: { t: 'Sent', d: 'You press send and see it half a second later. One zero too many, to the biggest client. {{b}} is two doors away.', c: {
    own: ['Walk over to {{b}} and say it.', '{{b}} swears, makes a call and fixes it. "Good that you came straight away. Most people don\'t."', '{{b}} appreciates your honesty. The client does not.'],
    hide: ['Quietly try to put it right.', 'It works. You are the only one who knows, and you think about it every Friday.', 'Three weeks later someone finds it, with your name and the time attached.'],
    blame: ['Let it slip that {{k}} did it.', '{{k}} takes the fall. {{k_He}} knows who it was. {{k_He}} always will.'] } },
  headhunter: { t: 'Unknown number', d: '"I\'m calling about a confidential matter," says a voice that sounds like expensive coffee. The competitor is offering {{amt}} a year more. You close the door of the meeting room.', c: {
    go: ['Make the move.', 'New desk, new names, a plant you have to earn. Your back is straight again.'],
    leverage: ['Take it upstairs here.', 'You name the figure. Calls are made. You stay, for more.', '"Then we wish you luck over there," they say. You stay, for the same, with a red face.'],
    stay: ['Decline politely.', 'You tell nobody. Even so, everybody knows by Friday.'] } },
  whistle: { t: 'The wrong folder', d: 'You opened the wrong folder. Now you know that {{b}} has been having reports altered for years. People have become ill. Your cursor is on "Close".', c: {
    blow: ['Take it public.', 'It is on every front page. You are out of a job. A stranger stops you in the street and says only: "My mother was one of them. Thank you."'],
    hush: ['Let it be known that you know.', 'There is a "bonus" in your account. Nobody says what for.'],
    look: ['Close the folder.', 'You look for the manual to your own conscience. It is missing.'] } },
  office_party: { t: 'The office party', d: 'At eleven a karaoke machine is wheeled in. {{b}} has {{b_his}} tie around {{b_his}} head. {{k}} slides a microphone your way.', c: {
    karaoke: ['Sing.', 'By the chorus everyone is standing on a chair. From Monday you are known as "maestro".', 'You pick an eight-minute song. They clap out of politeness and recognition.'],
    early: ['Go home in good time.', 'The next day you read in the group chat what you missed. Mostly you are relieved.'],
    truth: ['Tell {{b}} what really needs to change.', '{{b}} is suddenly sober. On Monday you are called in. With a notepad, not a cardboard box.', '{{b}} is suddenly sober. Unfortunately, so are you.'] } },
  intern: { t: 'The intern', d: '{{n}} has been here three days and has only fetched coffee. Now {{n_he}} is standing by your desk with a notebook full of questions, pretending to be just passing.', c: {
    teach: ['Pull up a chair.', 'You explain everything you once wished someone had told you. {{n}} writes faster than you talk.'],
    use: ['Hand over your worst chores.', 'Your desk has never been so empty, nor {{n_his}} eyes so dull.'],
    ignore: ['"Ask somebody else."', '{{n}} shuts the notebook and goes to get coffee.'] } },
  intern_returns: { t: 'From coffee to the boardroom', d: 'On a conference stage stands {{n}}, in a suit that fits. "Who taught me everything?" {{n_He}} points into the audience. At you.', c: {
    proud: ['Stand up.', 'They applaud, and you look behind you to see who it is for.'],
    favour: ['Bring up a contract afterwards.', '"Of course," says {{n}}. The invoice is paid within a week.'] } },
  burnout_sign: { t: 'The keys in the fridge', d: 'You have been looking for your keys for half an hour. They are in the fridge. Yesterday you were standing at the supermarket and could not remember getting there.', c: {
    stop: ['Call in sick.', 'The first week you sleep. In the second you start hearing birds again.'],
    coffee: ['Another cup of coffee.', 'You make every deadline. Your hands now shake when you sit still, too.'],
    four: ['Switch to a four-day week.', 'Less money, free Wednesdays and a hobby that is no use to anyone.'] } },
  strike: { t: 'The flag', d: 'Tomorrow everyone walks out. {{k}} is handing out vests. Management has let it be known that they will be watching who does show up.', c: {
    front: ['March at the front with the flag.', 'It rains, you sing, and after nine days you win the argument and five per cent.'],
    work: ['Go to work.', 'You walk through a hedge of colleagues. Nobody says a word, and it is deafening.'],
    soup: ['Bring soup.', 'Forty litres. Your name ends up on the banner.'] } },
  job_medicine: { t: 'Quarter to five, room 3', d: 'The specialist is stuck in traffic. The patient in room 3 does not have that kind of time. Every eye moves from the monitor to you.', c: {
    procedure: ['Do it yourself.', 'Your hands know before your head does. The tone becomes a rhythm again. In the corridor you sit down on the floor.', 'You did everything right. Sometimes that is not enough. You tell the family yourself.'],
    senior: ['Have them guide you by phone.', 'His voice is calm, your hands are too. Together you just make it.'],
    hand: ['Stay and hold a hand.', 'You know there is nothing left to win. Except this.'] } },
  job_law: { t: 'The client is lying', d: 'Five minutes before the hearing your client says: "Okay. I did do it." He laughs. Outside, the victim is sitting on a bench.', c: {
    win: ['Do what you are paid for.', 'You find the flaw in the file. Acquitted. He wants to give you a high five.', 'The judge looks at him and knows. You are almost relieved.'],
    drop: ['Withdraw from the case.', 'Your firm is furious. That night you sleep eight hours.'],
    settle: ['Force a settlement.', 'Nobody is happy. At your firm, that is called a good settlement.'] } },
  job_teaching: { t: 'After the bell', d: 'The classroom is empty except for {{n}}, who is pretending to pack {{n_his}} bag. For ten minutes now. "Do you always have to leave so quickly?"', c: {
    stay: ['Hang your coat back up.', 'You talk until the caretaker turns off the lights. Something changes that afternoon, though neither of you knows it yet.'],
    report: ['Report it to the support team.', 'Someone pays a visit to {{n}}\'s home. It turns out to have been needed.'],
    bell: ['"Yes, sorry, I have a meeting."', 'The meeting is about engagement.'] } },
  pupil_letter: { t: 'Post at school', d: 'A thick envelope, forwarded through three addresses. {{n}} writes: "You won\'t remember, but one Tuesday you hung your coat back up. I\'m a teacher myself now."', c: {
    frame: ['Frame the letter.', 'It hangs in the loo, because that is where everyone will read it.'],
    call: ['Call straight away.', '"Did you remember?" asks {{n}}. You remember. You had a meeting.'] } },
  job_tech: { t: '3.12 am: everything is down', d: 'Your phone has fourteen alerts and they are all red. Half the country cannot pay by card. The last piece of code was yours.', c: {
    night: ['Log in and fix it alone.', 'At six you find it: one comma. You become a legend with bags under your eyes.', 'You fix one thing and break three.'],
    team: ['Wake everyone up.', 'Six people in pyjamas on a screen. It takes an hour and is almost fun.'],
    honest: ['Say right away that it was your fault.', 'You write a report without excuses. It later becomes training material.'] } },
  job_police: { t: 'Third floor, no lift', d: 'Behind the door there is shouting, and then nothing. Backup is six minutes away. A child\'s bike is lying in the stairwell.', c: {
    door: ['Go in now.', 'You carry a five-year-old girl downstairs. She will not let go of your collar, not even for the ambulance.', 'You get her out. You saw the knife too late. The next day there is a drawing of a police car on your hospital bed.'],
    backup: ['Wait for backup.', 'The longest six minutes of your career. It ends well. You hear that silence for a long time.'],
    talk: ['Talk through the door.', 'You talk about football, about dogs, about tomorrow. After an hour the lock turns.', 'You talk for an hour. It does not help, and you keep hearing your own sentences.'] } },
  job_build: { t: 'The scaffolding creaks', d: 'The wind is too strong and the schedule is slipping. The foreman points upwards. {{k}} looks at the scaffolding and makes the sign of the cross.', c: {
    stop: ['Halt the work.', 'An hour later a plank blows off, exactly where {{k}} would have been. Nobody says anything. Everyone nods.'],
    go: ['Just go up.', 'It holds. There is a bonus, and knees that only start shaking in the evening.', 'It does not hold.'],
    self: ['Go alone, leave the others below.', 'You tighten the last bolts in the wind. You hear yourself singing out loud.'] } },
  job_kitchen: { t: 'Table 9', d: 'At table 9 a woman sits alone with a notebook. The waiter goes pale. "That\'s her. From the guide." The chef is off sick. You are not.', c: {
    special: ['Make something that is not on the menu.', 'She writes for a long time. Then she asks your name, and how you spell it.', 'She writes briefly. "Brave", it turns out, is not a compliment in reviews.'],
    menu: ['Just the menu, flawless.', '"Solid," she writes. There is a world in which that is good news.'],
    speak: ['Ask her why she always eats alone.', 'She puts down her pen. You talk until closing time. No review ever appears.'] } },
  job_retail: { t: 'Self-checkout 6', d: 'An old man has scanned everything except the cheese. He looks at the cheese. You look at the cheese. His coat is from another era.', c: {
    pay: ['Pay for the cheese yourself.', '"You missed something, so I took care of it." He knows. He salutes.'],
    rules: ['Follow the rules.', 'There is a form. He spells his name twice, very neatly.'],
    turn: ['Look the other way.', 'With great concentration you refill a crate of peppers.'] } },
  job_corporate: { t: 'A list of forty', d: 'There is a list of forty names on the table. Below it is space for your signature. Number seventeen is {{k}}. "It\'s nothing personal," someone says.', c: {
    sign: ['Sign.', 'You receive a bonus on the day they pack their boxes. {{k}} does not look at you. Or rather, does.'],
    fight: ['Present a different plan.', 'You do sums all night. It can be done, with one executive car fewer and nobody on the street.', 'They listen politely. The list very nearly becomes forty-one names long.'],
    first: ['Put your own name at the top.', 'You slide the list back. It goes very quiet. The next day you walk along the harbour with a box and a light head.'] } },
  job_acting: { t: 'Three scripts', d: 'Your agent drops three scripts on the table. One has explosions, one has silence, and the third has a stage and ninety-eight seats.', c: {
    blockbuster: ['The explosions.', 'They make an action figure of you. It does not look like you, but it sells.', 'The film flops. The action figure is in the bargain bin.'],
    indie: ['The silence.', 'Eleven days of shooting, a borrowed coat, one look in the final scene. Your name is read from an envelope.', 'Eight people see the film. One of them writes you a six-page letter.'],
    theatre: ['The ninety-eight seats.', 'Every night you hear someone in row three crying. That is why you do it.'] } },
  job_music: { t: 'The contract is 64 pages', d: 'The woman from the record label twirls her pen. "Everyone signs on page 64. Nobody reads page 31." In your pocket is a demo from last night.', c: {
    contract: ['Read page 31, then sign.', 'You cross out two lines. She smiles. "Finally." Within a year your face is up in railway stations.', 'You did not understand page 31, but you signed anyway. You are famous and broke.'],
    indie: ['Keep doing everything yourself.', 'You fold the sleeves by hand. You know your fans by name, all of them.'],
    song: ['Play her the demo.', 'She takes off her headphones and says nothing for a while. By June the whole country is singing it in the shower.', '"Nice," she says. You know what nice means.'] } },
  job_sports: { t: 'The final minute', d: 'Level score. Forty thousand people. The ball is still and everyone is watching to see who picks it up. All you hear is your own breath.', c: {
    take: ['Take it yourself.', 'A sound like the sea tipping over. They lift you up. You see sky and lights and nothing else.', 'The crossbar. You still hear the sound of it in your sleep.'],
    pass: ['Give it to the youngest.', 'He scores and runs straight to you. The cameras miss it.'],
    needle: ['Just before: what the doctor offered you.', 'You have never been so fast. You have also never been so quiet in the changing room.'] } },
  doping_test: { t: 'Bottle B', d: 'Two people in white coats are waiting by your locker. Bottle A was positive. Now they are going to open bottle B. You already know the result.', c: {
    confess: ['Admit it before they open it.', 'The press room is small and hot. You read it out from a slip of paper and do not skip a word.'],
    deny: ['Say there has been a mistake.', 'The seal turns out to have been tampered with. You are cleared. You know what you know.', 'Bottle B. That week every shirt with your name on it is sent back.'] } },
  job_politics: { t: 'The motion', d: 'Tomorrow is the vote. It is bad for the country and good for the party. Everyone thinks you should fall in line. Your conscience sends a question mark.', c: {
    principle: ['Vote against, alone.', 'One raised hand in a full chamber. The next morning there are flowers outside your office.', 'They move you to the back. Literally. From there you do see everything very clearly.'],
    deal: ['Trade your vote for something else.', 'Everyone gets something. A hand is shaken that is slightly sticky.'],
    crowd: ['Fight it out on television.', 'You say in twelve seconds what they cannot in an hour. The country talks about it.', 'The microphone was already on. The country talks about it.'] } },
  fame_price: { t: 'In the bushes', d: 'There is someone with a telephoto lens in your hedge. Tomorrow it will be everywhere: you, in old joggers, taking out the rubbish. "Could I get a smile?" asks the hedge.', c: {
    sue: ['Call your lawyer.', 'You win a sum of money and a taller hedge.'],
    post: ['Post the ugliest photo yourself.', 'The internet takes you in its arms. Joggers sell out.'],
    vanish: ['Disappear for a year.', 'In a village without signal the baker calls you "the half wholemeal". You sleep like a child.'] } },
  jobless_morning: { t: 'Monday without an alarm', d: 'It is half past ten. Outside, everyone has somewhere to be. For the fourth time this week your screen says: "We regret to inform you".', c: {
    routine: ['Make a schedule and stick to it.', 'Up at eight, three letters, a walk. You notice you are standing upright again.'],
    anything: ['Take the first thing going.', 'It is not a dream. It is a rota, an apron, and money again at the end of the month.'],
    sofa: ['Stay lying down.', 'The days turn the same colour as the sofa.'] } },
  hot_tip: { t: 'A sure thing', d: 'In one week your barber, your brother-in-law and a man in the sauna all say the same: buy this, now. You could put in {{amt}}. The graph looks like a rocket.', c: {
    all: ['The whole amount.', 'You sell at the peak. Pure luck. You tell everyone it was insight.', 'The rocket turned out to be a firework.'],
    small: ['A little, for the fun of it.', 'You spend the profit on a very good cheese.', 'You lose a weekend away and learn a word: volatile.'],
    no: ['No. If the barber knows, it is too late.', 'By autumn the barber is just a barber again.'] } },
  crash: { t: 'Red', d: 'Every screen in town shows the same falling line. Since breakfast your investments have lost a third of their value. Your phone is hot from being looked at.', c: {
    hold: ['Do nothing.', 'The hardest thing there is. You delete the app and go into the garden.'],
    sell: ['Sell everything.', 'You save what can be saved. It feels like a fire escape.'],
    buy: ['Buy more, right now.', 'Your hand shakes as you confirm. Two years later they call you a visionary.', 'It could still go lower. You did not know that yet.'] } },
  crash_after: { t: 'The recovery', d: 'You had reinstalled the app without looking. Now you look. The line is not just back, it is past where it was.', c: {
    smile: ['Smile and leave it there.', 'You tell only the cat.'],
    cash: ['Sell while it is good.', 'You sleep on a mountain of peace.'] } },
  tax_letter: { t: 'An official envelope', d: 'Your tax return is due before midnight. There is one box you are unsure about. It concerns roughly {{amt}}.', c: {
    honest: ['Fill it in honestly.', 'You get money back. You check three times that it is right.', 'You have to pay extra. Your conscience is clear and so is your account.'],
    creative: ['Fill it in creatively.', 'Nobody notices. You give yourself a pat on the back and a knot in your stomach.', 'Somebody notices. The next letter is shorter, and that is worse.'],
    expert: ['Pay someone to do it.', 'She drinks tea, sighs twice and saves you more than she costs.'] } },
  car_dies: { t: 'On the hard shoulder', d: 'It starts with a light, then a smell, then silence. The mechanic wipes his hands for long enough to mean bad news. {{amt}}.', c: {
    repair: ['Pay.', 'It runs again. It does look at you as if it might do this once more.'],
    self: ['Fix it yourself.', 'Forty videos and one Saturday. It starts. You scream so loudly the neighbours come out.', 'You have parts left over. That is not supposed to happen.'],
    bike: ['Get rid of it and cycle.', 'Every morning you overtake the traffic jam and wave.'] } },
  dream_buy: { t: 'The shop window', d: 'You have been walking past it for weeks. It is still there. {{amt}}, and by now the salesman says hello. You have the money. That is the dangerous part.', c: {
    buy: ['Buy it.', 'You take it home as if it might break. For the first month you look at it every evening.'],
    walk: ['Walk on.', 'A week later there is something else in its place. You had nearly forgotten it.'],
    someone: ['Buy something for someone else.', 'The face during the unwrapping lasts longer than the gift.'] } },
  rich_strangers: { t: 'New friends', d: 'Ever since your name was in the paper you have had a remarkable number of cousins. Today it is {{n}}, with a folder and a moving story.', c: {
    fund: ['Set up a foundation with clear rules.', 'Your cousins drop out. Fourteen students do not.'],
    suspicious: ['Keep the door shut.', 'You are right, and there is nobody to say it to.'],
    listen: ['Listen, and invest.', 'The story was real and the plan was good. Together you drive past the first building.', 'The folder belonged to someone else. So did the story.'] } },
  empty_mansion: { t: 'Eleven rooms', d: 'You can hear your own footsteps. There is a room you have not entered since March. Tonight you eat a sandwich over the sink, overlooking a swimming pool.', c: {
    invite: ['Invite everyone you know.', 'There is a tent in the living room and someone has broken the lift. At last it is a home.'],
    buy: ['Buy one more thing.', 'It is delivered on a Tuesday. By Wednesday you are used to it.'],
    give: ['Give most of it away.', 'In a neighbourhood where nobody knows you, a library opens. You secretly go there to read.'] } },
  lottery: { t: 'The ticket on the fridge', d: 'You had forgotten you had one. It hangs under a cheese-shaped magnet. The draw was yesterday.', c: {
    check: ['Check it.', 'You read the numbers. You read them again. You sit down on the kitchen floor and call your mother, or whoever comes closest.', 'Twenty euros. You buy a new ticket and an ice cream.'],
    give: ['Give it to the paper boy without looking.', 'He rings your bell the next morning. Crying. He wants to share. You say no and do not know why.', 'He wins a fridge magnet. You still laugh about it together.'] } },
  biz_review: { t: 'One star', d: '"Never again. The owner did not smile." The review of {{biz}} has already been shared four thousand times. Your finger hovers over "Reply".', c: {
    reply: ['Reply with humour.', '"You\'re right. I now practise in front of the mirror." The next day there is a queue.', 'Humour is tricky in writing. It becomes eight thousand times.'],
    fix: ['Call the customer and make it right.', 'She was having a rotten day. So were you. She changes the review to five stars and a heart.'],
    ignore: ['Do nothing.', 'It blows over. Not entirely.'] } },
  biz_offer: { t: 'A lunch nobody pays for', d: 'All three of them wear the same watch. They want to take over {{biz}} for {{amt}}. "With all due respect for what you\'ve built here."', c: {
    sell: ['Sell.', 'You sign eight times. In the car you feel something like freedom, and something like losing your keys.'],
    double: ['Stand up and say it is too little.', 'They let you get as far as the door. Then: "Sit down."', 'They let you get as far as the door. You do not hear a "sit down".'],
    keep: ['"It\'s not for sale."', 'You walk back, turn on the lights and straighten the chairs. Your chairs.'] } },
  biz_employee: { t: 'The till is short', d: 'A little goes missing every week at {{biz}}. On camera it is {{n}}, your best worker. Just before doing it, {{n_he}} looks up at the ceiling for a moment.', c: {
    chance: ['Ask {{n_him}} what is going on.', 'A bailiff, three children, too proud to say anything. You work something out. Twenty years from now {{n}} will still be there.', '{{n}} cries, promises everything, and on Monday is gone. So is the till.'],
    fire: ['Dismiss {{n_him}}.', 'It is handled correctly. That afternoon the coffee tastes of nothing.'],
    police: ['Report it to the police.', 'Two officers, one lunch break, an empty hook on the coat rack.'] } },
  first_place: { t: 'A key of your own', d: 'The landlord calls it "snug". You can open the fridge from the bed. Your {{o_rel}} stands in the doorway looking for something nice to say.', c: {
    attic: ['Take the attic room.', 'The first night you hear every sound. By the second night they are your sounds.'],
    shared: ['Go for a room in a shared house.', 'Seven people, one pan, a mould with a name. This is how the best years begin.'],
    stay: ['Stay home a while longer.', '{{o}} says nothing, but that evening there is apple pie.'] } },
  neighbours: { t: 'Upstairs neighbours', d: 'It is eleven o\'clock and above you someone is dancing. Or moving house. Or keeping a horse. The lamp sways to the beat.', c: {
    cake: ['Ring the bell with a cake.', '{{n}} nearly jumps out of {{n_his}} skin and invites you in. It was tap dancing.', '{{n}} accepts the cake and closes the door. The dancing continues, now with cake.'],
    broom: ['Bang on the ceiling with a broom.', 'Someone knocks back. In rhythm.'],
    join: ['Go upstairs and join in.', 'At three in the morning somebody below bangs on the ceiling.'] } },
  burst_pipe: { t: 'Water ballet', d: 'You step out of bed into something that was a floor yesterday. A slipper floats by. The plumber says {{amt}} and calls it a friendly price.', c: {
    plumber: ['Have it fixed.', 'He whistles, taps something and it is done. You paid for knowing where to tap.'],
    self: ['Crawl under the floor yourself.', 'You emerge a monster, but a dry monster.', 'The downstairs neighbours would like a word as well.'],
    bucket: ['Put a bucket under it.', 'The bucket becomes a tub. The tub becomes a bath. The ceiling forms an opinion.'] } },
  wall_find: { t: 'Behind the wallpaper', d: 'During renovations a tin box falls out of the wall. Letters from another age, a ring, and a photo of two people in front of your door.', c: {
    search: ['Find out whose it was.', 'Her granddaughter lives two streets away. She puts on the ring and it fits.'],
    keep: ['Sell the ring.', 'The jeweller is delighted. You put the letters back. You do not read them.'],
    back: ['Add something of your own and put it back.', 'A photo, a note, today\'s paper. In a hundred years someone will get a fright.'] } },
  childhood_home: { t: 'The old house', d: 'You take the detour as always, and today there is a sign in the garden: for sale. The window frames are a different colour. The tree is still there.', c: {
    ring: ['Ring the bell.', 'They let you in. On the door frame of your old room are still the pencil marks with your name.', 'A young woman with a baby on her arm says now is not a good time. Behind her you can see your staircase.'],
    buy: ['Buy it.', 'The first evening you sit on the floor of your old room. It is smaller. So are you, for a moment.'],
    drive: ['Drive on.', 'In the mirror the house gets smaller, until it is exactly the size of your memory.'] } },
};
