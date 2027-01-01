import type { EventTexts } from '../../../types';

export const shadow: EventTexts = {
  envelope: { t: '{{c}}\'s envelope', d: '{{c}} slides an envelope under a newspaper. You can see the corner of a banknote. {{amt}}. "Just lend us a garage for a week. Don\'t ask what for."', c: {
    take: ['Pick up the newspaper.', 'For a week the garage is off limits in your own life. Then it is empty, and you are richer.'],
    ask: ['"For one and a half times that."', '{{c}} whistles through {{c_his}} teeth and adds to it.', '{{c}} takes the newspaper back. "You\'re getting expensive."'],
    no: ['Slide the newspaper back.', '"You\'ve changed," says {{c}}. You hope so.'] } },
  fake_art: { t: 'An unknown masterpiece', d: '{{c}} pulls a sheet off a painting. It is beautiful. It is also from last month. "There\'s a buyer who very much wants to believe," {{c_he}} says.', c: {
    sell: ['Play the expert.', 'You talk about the light for twenty minutes. Your near-tears are real. So is the buyer.', 'The buyer sniffs the canvas. "Acrylic," she says. "In 1743. Impressive."'],
    keep: ['Hang the painting yourself.', 'It hangs above your sofa. Everyone loves it and nobody asks.'],
    expert: ['Sell only the frame.', 'The frame turns out to be genuine. {{c}} laughs until {{c_he}} has to sit down.'] } },
  rival_drink: { t: 'The same bar', d: 'You have just ordered when the door opens. {{r}}, from the other side. Very calmly the barman takes the glasses off the counter. One stool is free, next to you.', c: {
    sit: ['Push the stool back.', 'You talk about your mothers. Nothing is decided and something changes.', 'The conversation goes well until someone mentions a name. Then things go very fast.'],
    leave: ['Pay and go.', 'The whole street knows before you are home.'],
    pay: ['Pay for {{r_his}} drink and leave.', 'At the door you look back. {{r}} raises the glass one centimetre.'] } },
  young_recruit: { t: 'Sixteen, {{n_he}} says', d: '{{n}} has been standing on the corner for three days waiting for someone to look. {{n_His}} shoes are too big and {{n_he}} has an answer for everything. "I can do anything. Really anything. Give me a chance."', c: {
    send: ['Give {{n_him}} money and send {{n_him}} to school.', '"If I see you here again, you\'ve got a problem." {{n}} looks as if you have taken something away. You have.'],
    use: ['Give {{n_him}} a job.', '{{n}} does it perfectly. {{n_He}} does everything perfectly, and it makes you feel sick.'],
    scare: ['Frighten {{n_him}} off.', 'You say nothing, you just stand very close. The next day the corner is empty.'] } },
  recruit_later: { t: 'On the corner, years later', d: 'A van pulls up. It says "{{n}} Plumbing". Someone in good shoes gets out and looks at you for a long time. "You sent me away once. I was furious."', c: {
    coffee: ['Ask if there is time for coffee.', '{{n}} shows you pictures of two children. Of everything you ever did, this may be the best.'],
    hide: ['Nod and walk on.', '"Thank you!" {{n}} calls after you. You raise a hand without looking back, because your face is doing something odd.'] } },
  recruit_falls: { t: 'Flowers on the corner', d: 'There are flowers on the corner where {{n}} always stood, and a pair of shoes that were too big. It was just a job. It was your job.', c: {
    visit: ['Go to the mother.', 'She knows exactly who you are. She lets you in anyway. You will never forget what she said, and it was gentle.'],
    money: ['Send money anonymously.', 'It comes back unopened.'],
    business: ['"That\'s how it goes."', 'You say it out loud. Your people nod. At night you count shoes.'] } },
  crown: { t: 'The chair at the head of the table', d: 'The boss is getting old and forgetful. Yesterday he called you by his dead brother\'s name. {{c}} leans in: "They\'re all waiting for someone to do something. They\'re looking at you."', c: {
    take: ['Sit down in it.', 'You say nothing. You just pull back the chair and sit. One by one they take off their caps.', 'You were not the only one with that plan. You wake up in a car park in another city.'],
    loyal: ['Stand behind the old man.', 'He lays his hand on yours. So he does remember. Everything.'],
    out: ['Use the confusion and get out.', 'While everyone looks at the chair, you look at the door.'] } },
  double_life: { t: 'Blood on a cuff', d: '{{p}} is standing at the washing machine with your shirt. There is a stain on it that is not wine. "You said you were at the office," {{p_he}} says. "You don\'t have an office."', c: {
    truth: ['Tell everything.', '{{p}} sits on the edge of the bath and listens until the water is cold. "Right," {{p_he}} says. "Now we know."', '{{p}} takes a step back. Only one step. You feel it for years.'],
    lie: ['"It\'s paint."', '{{p}} sets the machine to ninety degrees and asks nothing more. That is not the same as believing.'],
    promise: ['Promise you will stop.', '"When?" asks {{p}}. You name a date. {{p}} writes it on the calendar, in pencil.'] } },
  promise_due: { t: 'The date on the calendar', d: 'It is still there, in pencil. Today. {{p}} says nothing and puts down two cups of coffee instead of one.', c: {
    keep: ['Keep your promise.', '{{p}} rubs out the date and writes "free" over it in pen.'],
    more: ['"One more year."', '{{p}} rubs out the date. Nothing takes its place.'] } },
  kid_finds: { t: 'Under the spare tyres', d: '{{k}} was looking for the pump in the garage. Now {{k_he}} is standing there with a bag full of banknotes and a face that is suddenly ten years older.', c: {
    truth: ['Tell the truth.', '{{k}} asks four questions. You have no answer to the fourth.'],
    lie: ['"That belongs to someone else."', '{{k}} puts the bag back in exactly the same spot. {{k_He}} learned lying from you.'],
    stop: ['"This was the last time. I swear."', '"Swear on something real," says {{k}}. You swear on {{k_him}}. Now you have to.'] } },
  detective: { t: 'Detective {{d}}', d: 'In the park someone sits down beside you and feeds the ducks. "{{d}}," says the stranger. "Detective. I\'ve been following you for two years. You\'re actually quite nice. That\'s what makes it such a shame."', c: {
    chat: ['Feed the ducks too.', 'For an hour you play chess without a board. You give nothing away. It makes {{d}} smile.', 'You say nothing. Or so you think. {{d}} writes down one word.'],
    deal: ['Offer something in exchange for peace.', 'From now on you meet on Tuesdays. Nobody can know this. Nobody.'],
    cold: ['Get up and walk away.', '"See you soon!" calls {{d}}. So do the ducks, in their way.'] } },
  informant_risk: { t: 'The wrong Tuesday', d: 'You walk in and the talking stops. {{c}} slides a photo across the table. The park. The ducks. You, and someone in a long coat. "Explain."', c: {
    bluff: ['Laugh. Loudly.', '"That one? Been trying to turn me for years. Let them dream." The silence lasts one second too long. Then everyone laughs.', 'You laugh. Nobody joins in.'],
    flee: ['The back door. Now. No looking back.', 'A train, a different name on the bell. Your life fits in a backpack. It is your life.'] } },
  luxury_police: { t: 'The showroom', d: 'It is black and low and it smells of winning. You could pay cash. That is exactly the problem. The salesman asks nothing, which says everything.', c: {
    buy: ['Buy it.', 'The whole neighbourhood sees you. The whole neighbourhood. Including the man in the grey car.'],
    quiet: ['Walk on and take the bus.', 'On the bus nobody knows what you are worth. In your line of work that is the highest compliment.'],
    mother: ['Turn it into a new roof for your parents.', 'They ask how you can afford it. You say: overtime. They nod and look at the ground, and then at the roof.'] } },
  wounded: { t: 'Back seat', d: '{{c}} is lying on your back seat, talking more and more quietly. The upholstery is turning dark. The hospital is six minutes away. Hospitals ask questions.', c: {
    hospital: ['Go to the hospital, and stay.', 'You sit on a plastic chair for four hours and answer questions. {{c}} makes it. {{c_He}} knows who was sitting there.'],
    vet: ['Go to a vet who owes you one.', 'She swears, she stitches, she never wants to see you again. {{c}} barks with relief all the way back.', 'She does what she can. At five she turns off the light and puts a hand on your shoulder.'],
    leave: ['Stop at a bus stop.', 'You drive off. You look in the mirror once. That was once too often.'] } },
  tax_of_street: { t: 'The baker is not paying', d: 'The baker lays his hands on the counter. There is flour on them. "I don\'t have it this month. My wife is ill." Behind you two of your men are waiting.', c: {
    collect: ['"Then double next week."', 'He nods. He hands you a loaf, out of habit. You throw it away.'],
    skip: ['Buy a loaf and pay for it.', 'Your men say nothing until you are in the car, and nothing after. From then on the baker always keeps something aside for you.'],
    protect: ['Arrange the medicine.', 'Within a week the whole street knows. Fear is expensive; gratitude lasts longer.'] } },
  hit_attempt: { t: 'A car driving too slowly', d: 'You are on the pavement with an ice cream. The car is going too slowly and the window comes down. Everything turns very sharp: the colour of the ice cream, the laugh of someone beside you.', c: {
    duck: ['Flat on the ground.', 'Glass, alarms, silence. You feel yourself all over. Everything is still there. The ice cream is not.', 'You heard nothing. You only felt a push. The ceiling of an ambulance has sixty-four holes.'],
    shield: ['Step in front of the person beside you.', 'You wake up to a hospital corridor full of people. They all want to hold your hand for a moment.'] } },
  empire_lonely: { t: 'A view of everything', d: 'From here you can see every street that is yours. The lights, the harbour, the motorway. Your phone is on the table. There is nobody you could simply call.', c: {
    legit: ['Slowly turn it all legal.', 'Lawyers, stamps, flower shops. You become the dullest boss in the country. It is wonderful.'],
    more: ['One more piece of the city.', 'The little light across the water is yours now too. It shines exactly the same.'],
    call: ['Call someone after all. Family.', 'It rings for a long time. "Is it really you?" You talk until the lights go out.'] } },
  old_associate: { t: 'A voice from back then', d: 'You have bills, a hedge and a newspaper subscription. Then {{c}} calls, after years of silence. "I know you\'re out. I need you one more time."', c: {
    meet: ['Go.', 'It was like putting on an old coat. It still fitted. That is exactly what you were afraid of.'],
    refuse: ['"Never call me again."', 'You hang up, go outside and trim the hedge. Crookedly, because your hands are shaking.'],
    police: ['Warn the police.', 'It is the right thing. That week you leave the hall light on.'],
    ask: ['"What for?"', 'A long silence. Then you hear something you have never heard from {{c}} before.'] } },
  old_associate_truth: { t: 'Not a job', d: '{{c}} is crying. It is not a job. It is a daughter, a hospital, a bill and nobody else to call. "I know I have no right to ask."', c: {
    help: ['Pay.', 'In the hospital lobby you shake hands. {{c_His}} daughter asks who you are. "A good person," says {{c}}.'],
    drive: ['Drive there every week.', 'You sit in silence in the car, forty kilometres there, forty back. It is the best conversation you ever had.'],
    no: ['"I can\'t do this."', '"I understand," says {{c}}. You can hear that it is true.'] } },
  snitch_revenge: { t: 'Footsteps', d: 'They have been behind you for three streets, exactly at your pace. You knew this evening would come. You had hoped for later.', c: {
    run: ['Run.', 'A supermarket, a stockroom, a bus just pulling out. The driver looks in the mirror and steps on it.', 'The street is a dead end. You would have had to grow up here to know that.'],
    talk: ['Turn round.', '"I was twenty and scared once too," you say. The knife folds shut again. You do not know why. You do not ask.', 'You turn round. He had not expected to have to see your face. He does it anyway.'],
    police: ['Walk into a police station.', 'You get a room, a new lock and a leaflet. The footsteps stay in your head for a while.'] } },
  past_at_work: { t: 'Search result number one', d: '{{b}} has looked up your name. It is on the screen, with a photo. Those years of yours. "This isn\'t on your CV," {{b_he}} says.', c: {
    admit: ['"Correct. Ask me."', '{{b}} asks. For an hour. Then: "My brother did time too. Nobody ever gave him a chance." {{b_He}} closes the window.', '"I appreciate it," says {{b}}. "But the clients." You get your coat.'],
    deny: ['"That\'s someone else."', '{{b}} looks at the photo, at you, and decides to believe it.', '{{b}} turns the screen towards you. It is a very clear photo.'] } },
  victim_letter: { t: 'A letter without a threat', d: 'It is the handwriting of someone who thought for a long time about every word. "You took something from me. I don\'t want money. I want to know why."', c: {
    meet: ['Agree to meet. Face to face.', 'A bare room, a mediator, two glasses of water. You say why. It is not a good reason. She nods. "Thank you. Now I can stop guessing."'],
    write: ['Write back.', 'It takes you sixteen drafts. You use the word "I" more often than you would like.'],
    burn: ['Burn the letter.', 'The sentences burn. You already knew them by heart.'] } },
  youth_talk: { t: 'Class 3B', d: 'Twenty-eight pairs of eyes. One of them looks exactly the way you used to: bored, clever and angry. The teacher says: "This is someone who really knows what it\'s like."', c: {
    tell: ['Tell the whole story.', 'Including what it cost. Especially what it cost. Afterwards that one pupil stays seated until everyone has gone.'],
    soft: ['A tidy version.', 'They clap politely. That one pupil is looking out of the window again.'],
    no: ['Cancel at the last minute.', 'You sit in your car by the school until the bell rings.'] } },
  second_chance_boss: { t: 'Someone who does not ask about your past', d: 'You have written forty letters. {{b}} runs a building firm and has hands like shovels. "I\'ve done time too," {{b_he}} says. "Monday, six o\'clock. Be late and you needn\'t come back."', c: {
    yes: ['Be there at half past five.', '{{b}} checks {{b_his}} watch, says nothing, and throws you a hard hat.'],
    test: ['Say you can do more than carry things.', '"Prove it." You read a blueprint faster than the foreman. You skip a rung.', '"Everyone starts by carrying," says {{b}}. "I did." The door closes again.'],
    no: ['"I\'ll manage on my own."', '"That\'s what I said," says {{b}}, and gives you a card anyway.'] } },
  pr_first_night: { t: 'The first night', d: 'The door makes a sound you will never forget. In the top bunk lies {{i}}. "Rule one," says a voice in the dark. "Everyone here pretends to be asleep."', c: {
    talk: ['"What\'s rule two?"', '"There\'s only the one," says {{i}}. You talk until the morning noise.'],
    silent: ['Stay quiet and listen.', 'You learn the sounds. Keys, water, someone whistling. You do not sleep.'],
    cry: ['Cry into your pillow.', 'After a while a hand hangs down from above, holding a handkerchief. Nobody ever mentions it.'] } },
  pr_table: { t: 'The wrong table', d: 'Your tray, your soup, one free seat. The whole dining hall gets slightly quieter. Only now do you see that the seat is not free but empty. That is something else.', c: {
    sit: ['Sit down anyway.', 'You eat your soup. It is terrible. "It\'s terrible," you say. Someone chuckles. You have a table.', 'First the soup ends up in your lap, and then you end up on the floor.'],
    alone: ['Eat standing by the wall.', 'It works. Your back is safe and your soup is cold.'],
    kitchen: ['Sign up for the kitchen.', 'Now you always have a place, a plastic knife and power over the portions.'] } },
  pr_visit: { t: 'Visiting hour', d: 'Behind the glass sits {{o}} in good clothes with a plastic bag on {{o_his}} lap. {{o_He}} clearly rehearsed something on the bus and has now lost it.', c: {
    smile: ['Say you are doing fine.', '{{o}} does not believe it, and is grateful to you for it.'],
    honest: ['Be honest.', 'You both put a hand against the glass. It is a cliché until you do it yourself.'],
    refuse: ['Refuse to come out.', 'The guard says {{o_he}} stayed there the whole hour.'] } },
  pr_debt: { t: 'Something in a sock', d: '{{i}} pushes a sock into your hands. Heavy. "Cell check in three minutes. Hold this for me. Please." You can hear the first door opening.', c: {
    hide: ['Hide it.', 'They search everywhere except where you are looking. Later {{i}} says: "You\'ve got someone in here now."'],
    guard: ['Give it to the guard.', 'You get a tick next to your name. You eat alone for a month.'],
    pay: ['Flush it and pay {{i_his}} debt.', '{{i}} is furious at first, then quiet, then without fear for the first time in years.'] } },
  pr_library: { t: 'A trolley of books', d: 'The library is a trolley with a squeaky wheel. {{m}} has been pushing it for nineteen years. "I\'ve never given anyone in here a bad book," {{m_he}} says. "What are you after?"', c: {
    law: ['"Something about the law."', 'You read through your own case and understand it for the first time. You write letters for half the wing.'],
    poems: ['"Something so I\'m not here."', '{{m}} gives you poems. You laugh. By March you know six of them by heart.'],
    warm: ['"It\'s just warm in here."', '{{m}} nods and puts a book next to you anyway. You read the back. Then the front.'] } },
  pr_fight: { t: 'In the yard', d: '{{r}} is blocking the sunny corner. "This is mine," {{r_he}} says. Everyone takes a step back and, quite by accident, forms a circle.', c: {
    hit: ['Strike first.', 'It lasts four seconds. Solitary lasts four days. The corner is yours.', 'You see the sky. It is very blue today.'],
    word: ['"Until what time is it yours? I\'ll take the rest."', '{{r}} blinks. "Until three." You have a timetable. It is the yard\'s first ever timetable.', 'It was a good joke. {{r}} does not care for jokes.'],
    walk: ['Go and stand in the shade.', 'It is cold there. You think of a date.'] } },
  pr_escape: { t: 'Three taps', d: 'Three taps on the pipe. {{i}} whispers: "Tonight. The laundry. There\'s room for one more." Years of your life are standing on the other side of a wall.', c: {
    go: ['Go along.', 'Cold, running, a field without end. Then the sun, and no wall anywhere. You are free, and never entirely free again.', 'The searchlight is very white. They add two years.'],
    stay: ['"I\'ll serve my time."', 'You hear the siren at four. You pull the blanket over your head and count sheep over walls.'],
    tell: ['Report it.', 'You get a year back. From now on you sleep facing the door.'] } },
  pr_funeral: { t: 'A five-minute phone', d: 'The social worker comes to your cell in person. That is never good. "Your {{o_rel}} had a fall. It\'s all right, but..." You get five minutes of calls a week. You had already used them.', c: {
    call: ['Beg for five more minutes.', '{{o}} picks up and the first thing {{o_he}} says is: "Are you eating?" You hold the receiver until it beeps.'],
    write: ['Write a letter.', 'Six pages, both sides. {{o}} has the neighbour read it aloud. Every day.'],
    nothing: ['Do nothing. What can you do in here?', 'You look at the wall. The wall looks back, as always.'] } },
  pr_dog: { t: 'A dog on the wing', d: 'A pilot project: inmates train rejected dogs to become assistance dogs. They bring in a brown one that hides from everybody. He hides under your bed.', c: {
    train: ['Lie down on the floor and wait.', 'It takes three weeks before he eats from your hand. Nine months later he turns on the lights for a boy in a wheelchair. They send you a photo.'],
    pass: ['"I can\'t look after anything."', 'He goes to the cell next door. At night you can hear him dreaming.'] } },
  pr_parole: { t: 'Three people, one stamp', d: 'A long table. Your file is open at a page you cannot read. "Tell us," says the chair, "why we should believe you."', c: {
    regret: ['Talk about your remorse.', 'You do not say what they want to hear. You say what is true. The stamp sounds like a door, opening the right way.', '"We hear you," says the chair. The stamp is red.'],
    plan: ['Put a detailed plan on the table.', 'A room, a course, a phone number. "This is concrete," says someone, surprised.', '"They all have plans," says the one on the left, and shuts the file.'],
    angry: ['"Believe what you like."', 'The wing applauds when you return. That applause lasts for years.'] } },
  pr_offer: { t: 'Protection', d: '{{i}} sits down beside you on the bench in the gym. "You\'re on your own. They can see that. With us you\'re not on your own." It is not a threat. It only sounds like one.', c: {
    join: ['"All right."', 'That evening there is an extra blanket on your bed and a weight on your shoulders.'],
    no: ['"I\'m here to leave."', '{{i}} nods slowly. There is a hint of envy in it.'],
    ally: ['"Friends, yes. Member, no."', 'It is a narrow path. You walk it with your hands in plain sight.', '"That\'s not how it works," says {{i}}. The next day shows it.'] } },
  pr_window: { t: 'A square of sky', d: 'If you stand on the bed you can see a square of sky the size of a book. Today an aeroplane is drawing a line through it.', c: {
    list: ['Make a list of what you will do later.', 'Number one: open a door. From the inside.'],
    pushups: ['Press-ups until lights out.', 'A hundred. Then a hundred and ten. Your body is the only thing in here that is yours.'],
    sleep: ['Lie back down.', 'The line blows away.'] } },
  fugitive_night: { t: 'Your face on TV', d: 'A guesthouse without a name. From the television in the corner your own face looks back at you, with a phone number below it. The woman at the desk looks at the screen, and then, very slowly, at you.', c: {
    surrender: ['Call the number yourself.', 'They send someone with a flask of tea. "You sound tired," he says. You have never been so tired.'],
    border: ['Over the border, tonight.', 'A fishing boat, another name, another language. You never call home. That is the price.', 'The boat was there. So was the police boat.'] } },
};
