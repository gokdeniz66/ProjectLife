import type { EventTexts } from '../../../types';

const off = 'You call it off. Nobody will ever know this almost happened.';
export const system: EventTexts = {
  sys_sibling_born: { t: 'And then there was another', d: 'In the cot, in your old blanket, lies something small and red. "This is {{b}}," they say. Everyone looks at you to see what you will do.', c: {
    hold: ['Ask if you can hold the baby.', 'You sit very still with a cushion under your arm. {{b}} grabs your thumb as if it had been arranged.'],
    return: ['Ask when it goes back.', 'It does not, apparently. You go outside and kick a ball.'],
    teach: ['Explain how the house works.', 'The third stair creaks. The biscuits are up high. {{b}} listens open-mouthed.'] } },
  sys_after_school: { t: 'Now what?', d: 'You are eighteen. Nobody rings to ask where you are any more. On the kitchen table lie brochures, an old backpack and the number of someone who is still hiring.', c: {
    university: ['Go to university.', 'You fill in forms until your own name stops looking like a word.'],
    vocational: ['Learn a trade.', 'Make something, fix something, help someone. You want to be able to do things.'],
    retry: ['Get your diploma after all, at night school.', 'You sit between a grandmother and a taxi driver. Nobody asks why you are here.'],
    work: ['Start working right away.', 'Your first full month\'s wages. You check three times that it is really yours.'],
    gap: ['Take a year away first.', 'A one-way ticket, a small tent and a loan. You come back with different eyes and sand in everything.'] } },
  sys_pick_study: { t: 'The choice', d: 'Enrolment closes at midnight. It is quarter to. The cursor blinks behind "Programme".', c: {
    ba_business: ['Business.', 'In the first lecture they say one in ten will become a director. Everyone looks around.'],
    ba_tech: ['Computer science.', 'The first week you understand nothing. The second week you never want to do anything else.'],
    ba_arts: ['Art school.', 'Everyone wears black. So do you, after three weeks.'],
    ba_education: ['Teacher training.', 'You stand before thirty faces and forget your own name. It is wonderful.'],
    law: ['Law.', 'The books cost more than your bicycle and weigh about the same.'],
    medicine: ['Medicine.', 'On day three you stand at a dissection table. Half the group steps outside. You stay.'] } },
  sys_pick_trade: { t: 'A trade', d: 'Three open days, three workshops. One smells of wood, one of disinfectant, and in the third something hums.', c: {
    voc_trades: ['Construction.', 'By the end of the week there is a wall that was not there on Monday.'],
    voc_care: ['Care work.', 'Your first patient squeezes your hand and calls you doctor. You do not correct her.'],
    voc_it: ['IT.', 'You turn it off and on again. It turns out to be a real answer.'] } },
  sys_study_trouble: { t: 'A talk with your tutor', d: 'Her screen shows your results for {{program}} in a colour she picked herself. Red. "This can\'t go on," she says kindly.', c: {
    fight: ['Throw everything at it.', 'You live in the library for three months. The cleaner knows your first name. You make it.', 'You do not make it. The letter is two sentences long.'],
    help: ['Get tutoring.', 'Someone explains it as if it were simple, and suddenly it is.'],
    quit: ['Quit.', 'You hand in your pass and stand outside on a Tuesday morning, in the sun, with nothing.'] } },
  sys_field_offer: { t: 'What it was all for', d: 'The ink on your diploma is still wet when the phone rings. They need someone with exactly your training. Position: {{job}}. Salary: {{amt}} a year.', c: {
    take: ['Say yes.', 'On the first morning you are at the door fifteen minutes early. There is a small sign with your name on it, spelled correctly.'],
    terms: ['Yes, but for more.', 'The line goes quiet for a moment. "Fine," says the voice. "But then you start on Monday."', '"Then we will call the next person on the list," says the voice. It turns out not to be a joke.'],
    pass: ['Keep doing what you do now.', 'You hang up and mostly feel calm. The diploma is not going anywhere.'] } },
  sys_interview: { t: 'The job interview', d: 'Position: {{job}}. Salary: {{amt}} a year. Three people at a table, one glass of water. "Tell us a little about yourself."', c: {
    honest: ['Be honest, including about what you cannot do.', 'They look at each other. "Can you start Monday?"', '"Thank you for being so open." You already know what the email will say.'],
    charm: ['Make them laugh.', 'Ten minutes in, you are the one asking questions. You get the job, and slightly more than advertised.', 'Your joke is about the founder. The founder is sitting on the left.'],
    bluff: ['Give your CV a helping hand.', '"Impressive." You have the job, a better salary and a secret.', '"Funny," says the one in the middle. "I worked there in those years too."'],
    leave: ['Get up and go.', 'Halfway through your own sentence you know you do not want this. The water is untouched.'] } },
  sys_promotion: { t: 'Close the door, please', d: '{{b}} points to the chair. "We\'ve been looking at what you do. We want you to become {{job}}."', c: {
    accept: ['Accept.', 'You phone someone from the car park and can barely get a word out.'],
    negotiate: ['Accept, but for more money.', '{{b}} writes a figure on a slip of paper and slides it over. It is more than you dared to ask.', '{{b}} closes the folder. "Then we\'ll take another look next year."'],
    decline: ['Decline.', 'You are good at what you do and home by five. {{b}} does not understand it at all.'] } },
  sys_fired: { t: 'A box with your things', d: '{{b}} has brought someone from HR and a sheet of paper with your name at the top. You were {{job}}. The past tense is already in the room.', c: {
    dignity: ['Shake everyone\'s hand.', 'A plant, a mug, years\' worth of pens. By the lift someone says: "You didn\'t deserve this."'],
    scene: ['Say what everyone is thinking.', 'The whole floor is silent for three minutes. They will still be talking about it in ten years.'],
    sue: ['Call a lawyer.', 'They had skipped a step in the procedure. You get half a year\'s salary.', 'The judge feels they were patient with you.'] } },
  sys_layoff: { t: 'Restructuring', d: 'The word drops at ten past nine in a room full of people. Your department is going. Next to you sits {{k}}, with a newborn at home.', c: {
    package: ['Sign the severance deal.', 'The amount is reasonable. The empty Monday that follows is not.'],
    place: ['Give your spot to {{k}}.', '{{k}} cannot speak and just holds your arm. Years later there is still a card on your doormat every winter.'],
    stay: ['Fight for your job.', 'You are the only one left of your team. The canteen feels very roomy.', 'Your file was good. Someone else\'s was cheaper.'] } },
  sys_career_over: { t: 'The last time', d: 'Your knee has known for a year. Today the doctor says it out loud. A career as {{job}} no longer fits in this body.', c: {
    speech: ['Say goodbye in front of a crowd.', 'They stand up, all of them. You wave until the lights go out.'],
    coach: ['Start coaching others.', 'Now you shout from the sideline. It hurts almost as much.'],
    silent: ['Slip away quietly.', 'Your locker is empty before anyone notices. At home you do not know what to do with your hands.'] } },
  sys_retire: { t: 'Sixty-seven', d: 'There is cake with your name on it, misspelled. {{k}} gives a speech. For one more afternoon you are {{job}}.', c: {
    party: ['Celebrate in style.', 'You dance with the director and cry in the toilets. A perfect last day.'],
    quiet: ['Just go home at five.', 'You turn off your alarm. Not for tomorrow. For good.'],
    goon: ['"I\'m not leaving yet."', 'The cake goes into the freezer. On Monday you are back at your desk.'] } },
  sys_biz_fail: { t: 'Lights out', d: 'The accountant has printed the figures for {{biz}}, as if they might look better on paper. They do not.', c: {
    close: ['Close and sell what is left.', 'You tape the note to the door yourself. "Thank you for everything." Someone has drawn a heart on it.'],
    pour: ['Put in your last money.', 'You sleep at the office and change everything. In spring comes the first profit in ages.', 'Now the money is gone as well.'],
    staff: ['Pay the staff first.', 'There is nothing left for you. On the last day they all stand there applauding.'] } },
  sys_debt: { t: 'The brown envelopes', d: 'They lie unopened in a drawer that no longer shuts. Together they come to {{amt}}. The doorbell rings and you hold your breath.', c: {
    plan: ['Go to a debt counsellor.', 'A woman with a calculator and the patience of an angel draws up a plan. You live on little, but you sleep again.'],
    family: ['Ask your family for help.', 'The hardest phone call of your life lasts four minutes. They help. It lingers between you.'],
    ignore: ['Push the drawer shut.', 'The interest reads the letters for you.'],
    bankrupt: ['File for bankruptcy.', 'Someone walks through your home with stickers. Afterwards you have nothing, including no debt.'] } },
  sys_new_love: { t: 'One more drink?', d: 'The waiter is putting chairs on tables. {{n}} and you are the last ones left. It is raining outside and neither of you reaches for a coat.', c: {
    again: ['"What are you doing tomorrow?"', '{{n}} laughs. "Seeing you, apparently." And just like that, you are with someone.', '{{n}} glances at {{n_his}} phone. "It was nice." Past tense.'],
    friends: ['Say you are mostly looking for friendship.', '{{n}} breathes out in relief. "Me too, actually."'],
    no: ['Ask for the bill.', 'You shake hands. Hands.'] } },
  sys_wedding: { t: 'The day itself', d: '{{p}} is waiting at the end of the aisle. You have straightened your sleeves four times. Right now it can still go any way at all.', c: {
    big: ['Grand: two hundred guests and a band.', 'It costs {{amt}} and you remember almost nothing except the way {{p}} looked at you.'],
    small: ['Small: a garden, string lights, twenty people.', 'It starts to rain during the vows. Nobody goes inside.'],
    registry: ['Quick: Tuesday morning, two witnesses.', 'You eat chips on a bench in your good clothes. {{p}} has sauce on {{p_his}} collar.'],
    run: ['Do not do it.', 'You hear your own footsteps, and then the silence behind them.'] } },
  sys_birth: { t: 'Room 9', d: 'Seventeen hours. Then a sound that was not there before. A nurse places something warm and heavy in your arms. It has your ears.', c: {
    hold: ['Just look.', 'You count the fingers. Ten. You count them again, because you can.'],
    promise: ['Make a promise, very softly.', 'You say it so quietly that nobody hears. But you said it.'],
    afraid: ['Admit that you are terrified.', '"Good," says the nurse. "The decent ones all are."'] } },
  sys_grandchild: { t: 'A new generation', d: 'At six in the morning {{k}} calls. At first you hear only breathing. Then: "{{g}} is here. Everything is fine."', c: {
    drive: ['Get straight in the car.', 'You run one red light, just one. {{g}} sleeps on your chest and your back aches and you do not move.'],
    knit: ['Make something with your own hands.', 'It is crooked and too big. {{k}} never parts with it.'],
    advice: ['Offer advice about feeding.', '"Thank you," says {{k}}, in the tone you once used with your own parents.'] } },
  sys_partner_leaves: { t: 'The suitcase in the hall', d: '{{p}} is in the hall with {{p_his}} coat already on. This is no longer an argument. {{p_He}} is too tired for that. "I can\'t do this any more."', c: {
    accept: ['Hold the door open.', 'The car starts on the third try. You stand there long after it has left the street.'],
    therapy: ['Ask for one last try.', 'In a room with a box of tissues you say things that are years too late, and just in time.', 'The therapist asks what you both still want. The silence goes on too long.'],
    rage: ['Shout.', 'The neighbours hear everything. By the next day your voice is gone, and so is {{p}}.'] } },
  sys_loss_parent: { t: 'The phone call', d: 'It is too early for good news. {{x}}, your {{x_rel}}, died last night. In the kitchen there is still a cup with a teabag in it.', c: {
    speak: ['Speak at the funeral.', 'You tell them about that one summer. Your voice holds until the last sentence.'],
    silent: ['Stay at the back.', 'You listen to others talk about {{x_him}} and think: you did not know {{x_him}} the way I did.'],
    house: ['Clear out the house.', 'In a drawer you find every drawing you ever made, in order of date.'] } },
  sys_loss_partner: { t: 'The other side of the bed', d: '{{x}} is gone. It went the way doctors say it goes, and that does not help. {{x_His}} coat is still on the hook.', c: {
    side: ['Sleep on {{x_his}} side.', 'The pillow holds the scent for three weeks. After that it only smells of you.'],
    family: ['Gather the family.', 'You eat {{x_his}} favourite dish, everyone makes it wrong, and that is exactly right.'],
    work: ['Get busy as soon as possible.', 'You fill every minute. At night there is always one left over.'] } },
  sys_loss_child: { t: 'What cannot be', d: '{{x}} is dead. There is no sentence that should follow this one. People bring casseroles and do not know where to look.', c: {
    hold: ['Hold on to whoever is still here.', 'You do not talk. You sit on the sofa holding hands until it gets light.'],
    alone: ['Shut everyone out.', 'The curtains stay closed. You no longer know what month it is.'],
    fund: ['Start something in {{x_his}} name.', 'There is a plaque on a school now. Children who never knew {{x_him}} walk beneath it.'] } },
  sys_loss_other: { t: 'A funeral card', d: 'The envelope has a grey border. {{x}} has died. You work out when the two of you last properly spoke.', c: {
    go: ['Go to the service.', 'There are photographs. You are in one of them, younger than you can remember being.'],
    letter: ['Write to the family.', 'You write down what nobody else knows. They read it aloud.'],
    miss: ['Do not go.', 'You say you are too busy. You spend the whole afternoon on a bench.'] } },
  sys_diagnosis: { t: 'The doctor turns her screen', d: 'With a pen she points to a shadow or a number, you will not remember which. Only the word stays: {{illness}}.', c: {
    treat: ['Start treatment immediately.', 'They caught it early. Three months later she says: "This looks very good indeed."', 'The treatment is hard and it is not over. You learn the names of all the nurses.'],
    tell: ['Tell them at home first.', 'Nobody knows what to say, so somebody makes soup. You do not have to do this alone.'],
    deny: ['Keep it to yourself for now.', 'You put the leaflet behind the books. Your body reads it anyway.'] } },
  sys_all_clear: { t: 'All clear', d: 'The doctor is smiling before she sits down. "There is nothing left to see." All that remains of {{illness}} is a thick file. Outside it is an ordinary Tuesday.', c: {
    live: ['Stop postponing things.', 'You phone someone, book something and eat an ice cream. It is November.'],
    thank: ['Bring cake to the ward.', 'The night nurse says hardly anyone ever comes back to say hello.'] } },
  sys_dark_time: { t: 'Grey', d: 'You do not get up until two. The dishes have been there for days. Nothing is really wrong, which makes it so hard to explain. {{x}}\'s name is at the top of your messages.', c: {
    call: ['Call {{x}}.', '"I\'m on my way," says {{x}} before you finish the sentence. {{x_He}} does the dishes, and stays.'],
    doctor: ['Make an appointment with your doctor.', 'You say it out loud for the first time. She nods as though you had told her your arm was broken. That helps more than anything.'],
    hide: ['Say you are busy.', 'Everyone believes you. It is going to be a long winter.'] } },
  sys_last_days: { t: 'The light on the wall', d: 'The bed is by the window so you can see the trees. {{x}} sits beside you and has moved the chair closer. You both know. There is time for one more thing.', c: {
    say: ['Say what you always wanted to say.', 'It is only one sentence. {{x}} nods and squeezes your hand. It was already known, and still it had to be said.'],
    forgive: ['Forgive those you had not yet forgiven.', 'You say a few names. The room gets lighter, though that may be the sun.'],
    window: ['Look outside together.', 'There is a blackbird in the garden. {{x}} tells you what it is doing, even when your eyes are closed.'],
    joke: ['Make one last joke.', '{{x}} laughs, and cries, and laughs. It is the last thing you hear, and it is a good sound.'] } },
  sys_last_alone: { t: 'The light on the wall', d: 'The bed is by the window so you can see the trees. The chair beside it is empty. A nurse tucks in your blanket and lingers for a moment.', c: {
    nurse: ['Tell her your story.', 'She sits down. Her shift ended an hour ago. "And then?" she keeps asking.'],
    letter: ['Write something for whoever finds it.', 'Your handwriting looks like it did at school. You fold the paper eight times.'],
    window: ['Look outside.', 'There is a blackbird in the garden. It is busy. The world goes on, and oddly enough that is a comfort.'] } },
  sys_investigation: { t: 'Two people at the door', d: 'Good coats, flat shoes. "We have a few questions. Just routine." They look past you into the hallway.', c: {
    calm: ['Offer them coffee.', 'Half an hour later you are discussing football. They leave a card and do not come back.', 'You mention one date too many. Something gets written down.'],
    lawyer: ['"Please speak to my lawyer."', 'Expensive, brief and effective. The coats leave again.'],
    pause: ['Shut everything down for a while.', 'You sell something, close something and go to bed early. After a month the car across the street drives off.'],
    threaten: ['Let them know who you are.', 'You mention the name of someone\'s street. The silence lasts. They leave.', 'They look at each other and smile. That was exactly what they needed.'] } },
  sys_arrest: { t: 'A room without windows', d: 'The light hums. On the table lies a folder with your name and the word "{{charge}}". The detective slides a cup of water towards you.', c: {
    silent: ['Say nothing.', 'You count the tiles on the wall. A hundred and twelve. They know no more than when you came in.'],
    confess: ['Confess.', 'It pours out like water. The detective stops the recorder and says: "This will count in your favour."'],
    lie: ['Invent an alibi.', 'It is so dull that it has to be true.', 'It is a good story. Shame about the camera across the street.'],
    crown: ['Become a crown witness.', 'You tell everything, about everyone, for weeks on end. Your sentence is halved. Of your old life only you remain, and not even under your own name.'],
    snitch: ['Name names.', 'You hear yourself talking. Every name is a door closing. Your sentence gets shorter, your list of enemies longer.'] } },
  sys_lawyer: { t: 'Who stands beside you?', d: 'The charge is {{charge}}. The demand: {{years}}. You get one phone call to find a lawyer.', c: {
    duty: ['The lawyer you are assigned.', 'She has four other cases today. She reads your file in the lift.'],
    good: ['A good lawyer ({{amt}}).', 'He asks a lot of questions and writes everything down. "We can use this," he says, twice.'],
    top: ['The best defence lawyer in the country ({{top}}).', 'He knows the judge, the prosecutor and the weak spot in every file. The press is already on the steps.'] } },
  sys_hearing: { t: 'All rise', d: 'The case: {{charge}}. The prosecutor demands {{years}}. The judge looks over her glasses. "What would you like to tell the court yourself?" The room goes very quiet.', c: {
    silent: ['"I invoke my right to remain silent."', 'Without your story, theirs does not fit. Not enough evidence. Acquitted.', 'The judge nods and writes something down. {{years}}. Nothing you could have said would have changed that.'],
    confess: ['Confess.', 'It takes you three sentences. "That will count," says the judge. {{short}}.'],
    lie: ['Lie.', 'You almost believe it yourself. The judge believes all of it. Acquitted.', 'The prosecutor plays a video. You are in it, at the time you said you were asleep. {{more}}.'] } },
  sys_seize: { t: 'Crime must not pay', d: 'A woman with a calculator is sitting opposite you. "Crime must not pay," she says kindly. The state wants {{amt}} back. Everything without an honest story behind it: the money, and if that is not enough your houses too.', c: {
    hand: ['Hand over everything.', 'They put stickers on your things, even on the TV. What was laundered well or hidden away is not on her list.'],
    fight: ['Put your lawyer on it.', 'He talks about receipts for three days. They take less than half.', 'The court does not believe a single receipt. They take everything.'],
    hide: ['Quickly hide something.', 'One phone call, one wall, one cousin who asks nothing. Part of it is on nobody\'s list.', 'Your cousin does ask questions after all. To the police. Everything is gone, and it does not make your sentence any shorter.'] } },
  sys_newname: { t: 'Another life', d: 'A woman slides a passport across the table. Your photo, another name: {{name}}. "From today you live in {{town}}. You may keep your first name. Not the rest of your life."', c: {
    alone: ['Go alone.', 'A flat in {{town}}, a bed, a pan. The neighbour asks where you are from. You have practised the answer.'],
    family: ['Take your family with you.', 'In the car you practise the new surname until everyone is laughing. Behind you an entire family gets smaller in the mirror.'],
    stay: ['Refuse and keep your own name.', '"Then we cannot protect you," she says. You walk outside as yourself. It feels good, and that is exactly the problem.'] } },
  sys_trial: { t: 'All rise', d: 'The case: {{charge}}. The demand: {{years}}. In the public gallery sits someone you know, looking at the floor.', c: {
    guilty: ['Plead guilty.', '"That does you credit," says the judge. {{short}}. The gavel sounds smaller than in films.'],
    duty: ['Trust the court-appointed lawyer.', 'She has a stain on her gown and a memory like an archive. Acquitted.', 'He gets your name wrong twice. {{years}}.'],
    expensive: ['Hire the best lawyer in {{hometown}} ({{amt}}).', 'He asks one question and the witness falls silent. Acquitted. The bill will follow.', 'He was worth every cent and it was not enough. The door at the back of the room opens. The wrong door.'] } },
  sys_court: { t: 'Courtroom 3', d: 'No cameras, no audience, just a judge with reading glasses and a four-page file. "{{charge}}. What do you have to say about that?"', c: {
    sorry: ['Say sorry and mean it.', 'A fine and sixty hours of raking leaves in an orange vest. "I don\'t want to see you here again," says the judge.'],
    deny: ['Deny it.', 'The file is full of holes. You walk outside with your back still straight.', 'The judge takes off her glasses. That is never a good sign. The fine is a hefty one.'] } },
  sys_release: { t: 'The gate', d: 'They return your belongings in a plastic bag: a key that fits nothing any more, a phone from years ago. The gate slides open. The sky is so big.', c: {
    family: ['Go home.', 'Someone is waiting in the car park. You say nothing. The heating in the car is far too high and it is perfect.'],
    straight: ['Swear you will never go back.', 'You say it out loud, to no one. Then you throw away one phone number.'],
    crew: ['Get into the car with tinted windows.', 'There is an envelope on the back seat. "Welcome home," someone says. You are not sure this is home.'],
    sea: ['Go to the sea.', 'Two buses and a train. You stand in the water up to your knees with your trousers still on.'] } },
  sys_leave_gang: { t: 'Out', d: 'Nobody simply walks out of {{gang}}. {{c}} stirs {{c_his}} coffee for a long time after you say it. "Are you sure you wanted to say that out loud?"', c: {
    pay: ['Buy your way out.', 'A bag on the table. They count it twice. "You were never here," says {{c}}.'],
    talk: ['Explain why.', 'You talk about a life with an alarm clock and a garden. The silence is long. Then {{c}} holds out {{c_his}} hand.', 'They let you go. But not before making clear how they feel about it. You wake up in A&E, free.'],
    vanish: ['Vanish in the night.', 'A different city, a different barber. For years you check behind you in shop windows.'],
    stay: ['"Forget I said anything."', '{{c}} smiles. {{c_He}} will not forget.'] } },
  sys_betrayal: { t: 'A leak', d: 'Money disappears, and police appear in places they have no reason to be. Everything points one way. {{c}} walks in and keeps {{c_his}} coat on.', c: {
    confront: ['Say it to {{c_his}} face.', '{{c}} breaks. The others see it, and edge back towards your side.', 'A chair goes over. You see the lamp above the table swinging, and then for a while nothing.'],
    forgive: ['Ask why.', '{{c_His}} daughter was ill. Nobody had asked. You did. That is how you make someone loyal for life.', '{{c}} thanks you with tears in {{c_his}} eyes. The next morning the safe is empty.'],
    share: ['Hand out half your money.', 'Everyone goes quiet and counts. Loyalty has a price, and you have just paid it.'] } },
  sys_gang_war: { t: 'The night of {{rival}}', d: 'One of your places is on fire. On the pavement lies a card: {{rival}}. Everyone in {{gang}} looks at you.', c: {
    strike: ['Hit back tonight.', 'By sunrise the streets are yours. Nobody talks about what it cost.', 'They knew you were coming. You drive yourself to hospital with one hand.'],
    talks: ['Call a meeting on neutral ground.', 'An empty restaurant, two glasses, one map of the city. You draw a line and both keep to it.', 'The ground was not neutral.'],
    yield: ['Pull back.', 'You give up two streets and bury nobody. Some call that weak.'] } },
  mission_plan: { t: 'Around the table', d: 'The job: {{mission}}. A lamp, a blank sheet of paper and people who have left their phones in a bucket. "Go on, then," says someone. "How do we do this?"', c: {
    patient: ['Prepare for months.', 'You know the rhythm of the place better than that of your own home.'],
    crew: ['Bring in the best people.', 'Everyone at the table can do something the others cannot. That helps. Everyone at the table can also talk.'],
    fast: ['Now, before anyone has second thoughts.', 'No plan, only speed. Your heart is already ahead of you.'],
    off: ['Call it off.', off] } },
  mission_guard: { t: 'Someone new', d: 'On the night itself there is a face that was not in the plan. A new guard, young, alert. He does not walk the round you know.', c: {
    wait: ['Wait a week.', 'After a week he walks the usual round as well. People are creatures of habit.'],
    push: ['Carry on regardless.', 'Your stomach turns over. Your hands simply do what they have to.'],
    off: ['Go home.', off] } },
  mission_nerves: { t: 'Cold hands', d: '{{c}} sits beside you in the car and cannot get {{c_his}} gloves on. They are shaking too much. "I dreamed it went wrong," {{c_he}} says.', c: {
    calm: ['Keep talking calmly.', 'You tell a bad story about a fishing trip. Halfway through {{c}} laughs. The gloves fit again.', 'The calmer you talk, the harder {{c}} breathes. You go anyway.'],
    replace: ['Swap in someone else.', '{{c}} stays behind on the pavement. {{c_He}} does not wave.'],
    off: ['"Then we\'re not going."', 'You drive to a roadside diner and eat chips. {{c}} never forgets it.'] } },
  mission_change: { t: 'It no longer adds up', d: 'The tip was old. The place has been rebuilt and half your plan makes no sense now. Someone swears quietly. They look at you.', c: {
    adapt: ['Come up with something new on the spot.', 'Suddenly you see it: this has actually become easier.', 'Your new plan has one hole in it. You spot it once everyone is already moving.'],
    stick: ['Stick to the old plan.', 'A bad plan everybody knows is sometimes better than a good plan nobody knows. Sometimes.'],
    off: ['Turn round.', off] } },
  mission_witness: { t: 'The girl with the dog', d: 'A teenager is walking her dog at the worst possible moment. She has seen you. She has her earphones in, but she has seen you.', c: {
    let: ['Let her walk on.', 'You nod. She nods. The dog pees on the van. You carry on with a clock that now ticks faster.'],
    pay: ['Pay her to forget.', '"What van?" she says, and walks on.'],
    off: ['Stop. Not with a kid around.', 'You give the sign. Nobody objects.'] } },
  mission_go: { t: 'Now', d: '{{mission}}. Everything that had to be said has been said. Someone counts down. You can hear your own blood.', c: {
    go: ['Go.', 'Four minutes. Then a silence like none you have ever heard, and inside that silence you are rich.', 'At minute two something goes wrong, and at minute three everything does. Sirens, everywhere.'],
    off: ['At the last moment: no.', 'You say one word into the radio. Nobody talks on the way back.'] } },
  mission_escape: { t: 'Sirens', d: 'Blue light creeps across the walls. The others are running. One of them stumbles. You have perhaps ten seconds.', c: {
    run: ['Run.', 'Rooftops, a courtyard, a cellar that smells of apples. You stay there until morning. Then it is quiet, and you are free.', 'At the end of the alley stands a dog, and behind it a person with a torch.'],
    others: ['Go back for the one who fell.', 'He gets away. You do not. They will be telling this story about you for a long time.'],
    surrender: ['Put your hands up.', 'You kneel on the wet tarmac. It is almost a relief.'] } },
  mission_split: { t: 'Dividing it up', d: '{{amt}} on a kitchen table with a fruit-patterned oilcloth. {{c}} is not looking at the money. {{c_He}} is looking at you.', c: {
    equal: ['Equal shares.', 'Nobody says a word, but everyone sits up a little straighter.'],
    greedy: ['Keep the most for yourself.', 'Nobody objects. You note who stayed silent the longest.', '{{c}} stands up, puts on {{c_his}} coat and says: "I\'ll remember this." {{c_He}} keeps that promise.'],
    anon: ['Give most of it away anonymously.', 'The children\'s hospital reports a miracle. {{c}} says you have lost your mind, and tells everyone about it.'] } },
  mission_race: { t: 'Behind the industrial estate', d: 'Two rows of headlights, a chalk line on the tarmac and your pile of money on a bonnet. "All of it on yourself?" someone asks. The others laugh. You do not.', c: {
    car: ['Put everything into the car.', 'For weeks your hands smell of oil. When you start it up, the conversations around you stop.'],
    route: ['Drive the route until you dream it.', 'Night after night, until you know every bend. Even the one where everybody brakes.'],
    bluff: ['Let them think you have already won.', 'You say almost nothing, and smile. Around you they start to doubt themselves.', 'Your joke dies on the tarmac. Now you are the one who sleeps badly.'],
    off: ['Pull out.', 'You do not get your stake back. You drive home, and stop at every amber light.'] } },
  mission_race_go: { t: 'The line', d: 'Engines on both sides. Someone raises a torch. It goes very quiet in your head, so quiet that you can hear your own breathing.', c: {
    go: ['Drive.', 'Three minutes in which nothing else exists. Then the line, and nobody in front of you. They count out the money on your own bonnet.', 'In the last bend you slide wide and everyone passes you. Your stake is gone. Then the sky behind you turns blue.'],
    off: ['Switch off the engine.', 'You get out. Someone shouts something ugly. You are still alive, and you walk home.'] } },
  mission_race_stop: { t: 'Blue in the mirror', d: 'Everyone shoots off in a different direction. One pair of lights stays in your mirror. It has chosen you.', c: {
    gas: ['Keep driving.', 'A traffic light, a bridge, a long dark road. Then your mirror is empty, and only now do your legs really shake.', 'The bend arrives before you do. The last thing you hear is glass. Then someone asks for your name, very calmly.'],
    walk: ['Leave the car and walk away.', 'You stroll past two officers with your hands in your pockets. You never see the car again.', '"Lovely evening for a walk," says an officer. "Would these happen to be your keys?"'],
    park: ['Stop and open your window.', '"Licence," she says, and then, more softly: "Do you know how often I stand at some parent\'s door because of this?"'] } },
};
