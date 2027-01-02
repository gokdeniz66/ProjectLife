import type { EventTexts } from '../../../types';

export const life: EventTexts = {
  gap_hostel: { t: 'Dormitory for twelve', d: 'A hostel in a city you cannot pronounce. On the bunk below you {{n}} is folding a map. "There\'s a night train north tomorrow. I have two tickets. Long story."', c: {
    north: ['Go north.', 'Twenty-eight hours, one packet of biscuits, three borders. You never ask who the second ticket was for.'],
    alone: ['Travel on alone.', 'You get lost, you find the way, you eat alone in a restaurant without reaching for your phone.'],
    home: ['Actually, you want to go home.', 'Your own bed. Your own tap. You tell everyone it was fantastic.'] } },
  marathon: { t: 'Kilometre 34', d: 'Six months ago you signed up after three glasses of wine. Now you are at kilometre 34 and your legs have hired a lawyer.', c: {
    run: ['Keep running.', 'At kilometre 40 a stranger starts shouting your name. It is on your shirt. You cry anyway. Finish line.', 'At kilometre 36 you sit down. A volunteer gives you a banana and a foil blanket. You feel like leftovers.'],
    half: ['Step out and be proud.', 'Thirty-four kilometres. Until yesterday that had never happened.'],
    cheer: ['Sit down and cheer for the others.', 'You shout yourself hoarse for a man dressed as a cheese.'] } },
  lump: { t: 'In the shower', d: 'You feel something that was not there last week. Small. Probably nothing. The water goes cold while you stand there.', c: {
    today: ['Call today.', '"Good that you came straight away." It was nothing, and it would have become something had you waited.'],
    search: ['Look it up online.', 'According to the internet you have been dead since Tuesday.'],
    wait: ['Wait and see.', 'It goes away. The feeling does not.', '"How long has this been here?" asks the doctor. You lie by a month.'] } },
  drinking: { t: 'The bottle behind the rice', d: 'You have a place for the bottles nobody should see. Today you find one you had forgotten. It is empty. It is ten in the morning.', c: {
    stop: ['All of it down the sink. Now.', 'Day one is terrible. On day one hundred you notice that coffee has a smell.', 'It lasts eleven days. What you hate most is how easily the twelfth went.'],
    group: ['Go to a group.', 'Folding chairs, bad coffee. A man of seventy says exactly what you never dared to.'],
    fine: ['"It\'s not that bad."', 'You put the rice back neatly.'] } },
  night_bridge: { t: 'The bridge, quarter past two', d: 'You are walking home. Halfway across the bridge stands {{n}}, on the wrong side of the railing, very still. There is nobody else. Just you and the wind.', c: {
    talk: ['Stop and simply start talking.', 'You talk about nothing. The cold, a sandwich. After an hour {{n}} climbs back and you drink tea from a machine together until help arrives.'],
    call: ['Call for help and stay close.', 'You stay on the line and in sight. They come quickly. {{n}} looks at you as the ambulance door closes.'],
    walk: ['Walk on.', 'You tell yourself it was nothing. You read the newspaper for weeks.'] } },
  bridge_thanks: { t: 'One table over', d: 'In a café someone gets up and walks over to you with a toddler on one arm. It takes a moment. The bridge. "I\'m {{n}}," {{n_he}} says. "This is why I\'m glad you started talking about sandwiches."', c: {
    sit: ['Ask {{n_him}} to sit down.', 'The toddler smears jam on your sleeve. You never wash it again.'],
    nod: ['Nod. You cannot speak just now.', '{{n}} nods back. The toddler waves until they are round the corner.'] } },
  car_crash: { t: 'Headlights', d: 'A bend, rain, and then two headlights where there should be none. You have one second. It lasts a very long time.', c: {
    swerve: ['Yank the wheel.', 'You come to a stop in a maize field. The radio simply plays on.', 'Glass, silence, the smell of metal. You wake up and someone is holding your hand, in gloves.'],
    brake: ['Slam on the brakes.', 'You stop half a metre short. The other driver and you look at each other and start laughing, and then crying.', 'The impact is softer than you feared and harder than your back can take.'],
    help: ['Swerve, then go straight to the other driver.', 'Your knees are bleeding. You only notice once the ambulance has gone.'] } },
  house_fire: { t: 'Smoke on the third floor', d: 'You smell it before you see it. People are in the street holding up their phones. Behind a third-floor window something small is moving.', c: {
    in: ['Go in.', 'You count the steps because you cannot see. You come out with a little boy and a guinea pig. The street is very quiet, and then very loud.', 'You get him out. The stairs get you. In hospital a drawing of a guinea pig hangs above your bed.'],
    neighbours: ['Ring every bell and get everyone out.', 'Nine doors, seventeen people, one parrot. The fire brigade gets the last.'],
    wait: ['Wait for the fire brigade.', 'They are in time. Still, you dream about it for a while.'] } },
  adopt_dog: { t: 'Kennel 17', d: 'You were only going to look. In kennel 17 lies a dog that does not get up, does not bark, and only raises one eyebrow. The sign says: "Here for 400 days."', c: {
    old: ['"That one."', 'The first week he sleeps by the door, just in case. The second week, on your feet.'],
    puppy: ['The puppy next door instead.', 'He eats a shoe, a book on training and your heart.'],
    no: ['Go home.', 'You keep seeing that eyebrow for quite some time.'] } },
  dog_dies: { t: 'The last walk', d: 'He is walking slower than last week. By the big tree he lies down and looks at you with that one eyebrow. You both know.', c: {
    floor: ['Lie down beside him.', 'You tell him what a good dog he was. He already knew. You hear his tail one more time.'],
    again: ['Put out one more bowl at home, and later go back to the shelter.', 'You are not looking for a replacement. You are looking for someone for the empty bowl.'] } },
  northern_lights: { t: 'Green', d: 'A last-minute trip to the far north, leaving tomorrow morning. You have wanted to see the northern lights since a picture in a schoolbook. Your diary says no.', c: {
    go: ['Go.', 'At two in the morning the sky tears open. You forget to film it. Thank goodness.', 'Four nights of cloud. You do get to know an entire village, and how to eat fish that looks back.'],
    someone: ['Go together.', 'You stand hand in hand in the dark and for an hour all you say is "look".'],
    later: ['Later. Really, later.', 'You put it on a list. The list goes in a drawer.'] } },
  learn_late: { t: 'Beginners\' class', d: 'A note in the supermarket: "Never too late!" With three tear-off strips. Two are already gone.', c: {
    instrument: ['Cello.', 'The neighbours are very brave. By December they recognise the tune.'],
    language: ['Japanese.', 'After a year you dream in another language for the first time. You were ordering soup.', 'You learn eleven ways to say "sorry". You need all eleven.'],
    dance: ['Tango.', 'Your teacher says it is time you stopped thinking. Nobody had ever told you that.'] } },
  write_book: { t: 'Page 212', d: 'It began as a few notes. Now it is midnight and you are typing the words "the end". You look at them. Nobody knows this exists.', c: {
    send: ['Send it to a publisher.', 'After eight rejections someone calls in tears. The good kind. On a platform you see a stranger reading your book.', 'Eleven rejections. One of them says "almost". You keep it.'],
    family: ['Have it printed for the people you love.', 'Ten copies. Everyone checks first whether they are in it.'],
    drawer: ['Into the drawer.', 'The drawer now knows more about you than anyone.'] } },
  class_reunion: { t: 'Name stickers', d: 'The gym still smells the same. Everyone reads the sticker first and only then the face. By the punch stands {{r}}, with less hair and more stomach.', c: {
    go: ['Walk straight up to {{r_him}}.', '"I was a bastard," says {{r}} before you can open your mouth. "Yes," you say. You drink to that.', '{{r}} does not remember who you are. That is worse than everything back then.'],
    lie: ['Say you work in aerospace.', 'It holds up all evening. Someone asks for your autograph.', 'Somebody\'s husband works in aerospace.'],
    skip: ['Stay home and look at the photos.', 'Everyone looks happy. That is what photos do.'] } },
  bully_apology: { t: 'A message from {{r}}', d: '"You probably remember me," writes {{r}}. "My son is being bullied. It keeps me awake, and then I thought of you. I never said sorry."', c: {
    forgive: ['"It\'s all right."', 'You only notice you were carrying something the moment you put it down.'],
    tell: ['Say exactly what it did to you.', 'You write three pages. {{r}} reads all of them. "Thank you," comes the reply. "I should have known this."'],
    silence: ['Do not reply.', 'You owe nobody an answer. You do reread it often.'] } },
  watch_stops: { t: 'Ten past four', d: 'Your grandparent\'s old watch has stopped. After all these years, at ten past four. You shake it gently. Nothing.', c: {
    repair: ['Take it to the last watchmaker in town.', 'He points out a scratch on the inside. A date, a name. "Somebody did this with a pin." It ticks again.'],
    pass: ['Have it repaired and pass it on to someone younger.', 'You lay it in a small hand. It slides up to the elbow. "This survived a war," you say, "and me."'],
    drawer: ['Put it in a drawer.', 'Twice a day it is right.'] } },
  sold_watch_back: { t: 'The pawnbroker\'s window', d: 'You recognise the scratch at once. The watch you sold as a child is in a shop window three streets from your home. The price tag makes you swallow.', c: {
    buy: ['Buy it back.', 'You pay almost ten times what you got. On the tram you hold it in your hand the whole way.'],
    look: ['Only look.', 'The next week it is gone. You hope someone asks for the story.'] } },
  jury: { t: 'Eleven to one', d: 'The complaints committee of a school in {{hometown}}, and you are on it. Outside it is beach weather. Eleven people have already raised their hands: the boy must leave the school. Something about the times does not add up.', c: {
    doubt: ['Keep your hand down.', 'It takes six hours. One by one the hands go down. On the steps a mother is crying.', 'Nobody gives in, and in the end neither do you. It ends without a decision and with bad coffee.'],
    group: ['Raise your hand after all.', 'You are at the beach by three. You cannot feel the sun.'],
    reread: ['Ask to read the statements again.', 'On page nine there is a time that is impossible. Everyone sits back down.'] } },
  dna_test: { t: 'The little tube', d: 'It was a funny birthday present. Now there is an email: "Your results are in." You do not know why you hesitate.', c: {
    open: ['Open it.', 'One eighth of you turns out to come from a country you always wanted to visit. That explains the soup.', 'You read the percentage three times. Your father is a good man. He is just not your father.'],
    burn: ['Delete it.', 'You know who you are. More or less.'] } },
  bird: { t: 'Against the window', d: 'A dull thud during breakfast. On the balcony lies a great tit, warm and as light as a letter.', c: {
    box: ['A box, a cloth, and wait.', 'After an hour you hear scratching. You lift the lid and it is gone before you can see it.'],
    vet: ['Cycle to the bird sanctuary.', 'They give it a number. You give it a name. In May you are allowed to set it free.'],
    leave: ['Let nature take its course.', 'The neighbours\' cat agrees.'] } },
  power_cut: { t: 'Power cut', d: 'The whole neighbourhood goes dark in a second. You hear someone laughing on a balcony. {{f}} calls: "My freezer is thawing. I have fourteen ice creams and no plan."', c: {
    street: ['Put a table out in the street.', 'Within an hour there is a barbecue, a guitar and everyone you never said hello to.'],
    stars: ['Go up on the roof and look at the stars.', 'You had forgotten there were so many. They were there all along.'],
    sleep: ['Early to bed.', 'You sleep for ten hours and miss a party.'] } },
  midlife: { t: 'Halfway', d: 'You work it out on the back of a receipt. If you are lucky, this is the middle. In the mirror stands someone dressed for a day you did not choose.', c: {
    motor: ['Buy a motorbike.', 'A cliché on two wheels, and it is fantastic. You sing too loudly in your helmet.', 'The first bend was beautiful. You would rather not discuss the second.'],
    mountain: ['Climb a mountain alone.', 'At the top there is nothing, only wind. It is exactly what you were looking for.'],
    quit: ['Really turn your life around.', 'You cancel things, you say things out loud. People worry. You sleep like a baby.'],
    tie: ['Straighten your collar and go.', 'You are on time. You are always on time.'] } },
  letter_self: { t: 'To me, later', d: 'A sleepless night, a blank card. You feel like writing to someone who knows everything about you.', c: {
    kind: ['A kind letter to yourself.', 'You write what you would say to a friend. It is surprisingly difficult.'],
    hard: ['An honest letter to yourself.', 'It is short. It is accurate.'],
    send: ['Have it delivered in fifteen years or so.', 'There are companies that do this, apparently. You post it and forget about it.'] } },
  letter_arrives: { t: 'Your own handwriting', d: 'Among the leaflets lies an envelope with a stamp that no longer exists. You know the handwriting. It takes a while to realise from where.', c: {
    read: ['Read it by the window.', '"I hope you still sing in the car," it says. You do. It makes you laugh out loud.'],
    answer: ['Write back.', 'You do not know where to send it. You put it in a book that someone will open one day.'] } },
  dream_place: { t: 'The pin on the map', d: 'It has been there for years, red, in a mountain village you once happened to read about. Today there is a ticket.', c: {
    map: ['Go without a plan.', 'You end up at the wedding of people you do not know. You dance with the bride\'s grandmother.', 'Your luggage goes to another country and you go to a hospital, because of an oyster. The view was splendid.'],
    guide: ['Go with a guide.', 'She knows everything, including where the toilets are. It is exactly like the picture.'],
    photo: ['Leave the pin where it is.', 'It is rusting a little.'] } },
  pickpocketed: { t: 'A hand in your bag', d: 'In the crowd you feel it: fingers that are not yours. A boy, fifteen at most. You look at each other. He runs.', c: {
    chase: ['Go after him.', 'Four streets. He throws your wallet into the air and you catch it. People applaud.', 'Four streets. He is fifteen and you are not.'],
    report: ['Report it.', 'You fill in a form. The officer wishes you strength with the loss of your library card.'],
    talk: ['Shout: "Are you hungry?"', 'He stops. You eat chips together. He gives your wallet back and asks if you would like another one.', 'He hesitates for a beat. Then he runs on.'] } },
  insomnia: { t: 'The ceiling light', d: 'It is 3.41 am. By now you know every crack in the ceiling. In your head someone is holding a meeting about something you said years ago.', c: {
    walk: ['Get up and go for a walk.', 'A fox crosses at the zebra crossing. You nod to each other.'],
    pills: ['Take something.', 'You sleep like a log. You wake up like one too.'],
    write: ['Write it all down.', 'On paper it turns out to be a line and a half.'] } },
  volunteer_flood: { t: 'The water is rising', d: 'The river is higher than anyone can remember. They are asking for hands on the radio. {{n}} is already holding a bag open. "You shovel, I\'ll hold."', c: {
    dike: ['Fill sandbags on the dyke.', 'At five in the morning the water drops. Nobody cheers. Everyone sits down, in the same spot, at the same time.'],
    house: ['Take people in.', 'You have a family, a canary and an aunt in your living room. There is a lot of cooking.'],
    own: ['Empty your own cellar first.', 'Your cellar is dry. The neighbours saw you carrying.'] } },
  scar_question: { t: '"How did you get that?"', d: 'A child on the tram points at your scar. The mother wants to sink through the floor. The whole tram is suddenly not listening.', c: {
    truth: ['Tell the real story.', 'The child thinks for a long time. "Did it hurt?" "Yes." "And now?" "Not any more." It startles you that this is true.'],
    shark: ['"A shark."', 'The whole tram laughs. Tomorrow the child will tell it at school.'],
    cover: ['Pull your sleeve over it.', 'The child gets a telling-off. That was not necessary.'] } },
  later_list: { t: 'The list in the drawer', d: 'You were looking for batteries and found a note with "LATER" at the top. In your own handwriting. Seven things. Not one is crossed out.', c: {
    today: ['Do one of them today.', 'It is not the same as it would have been then. It is better, because now you know what it is worth.'],
    burn: ['Throw it away.', 'You do not find any batteries either.'] } },
  glasses: { t: 'Arms too short', d: 'The menu is illegible. Someone at the table says your arms are getting too short. Everyone above a certain age laughs.', c: {
    wear: ['Buy reading glasses.', 'There are leaves on the trees. Individual leaves.'],
    squint: ['"I\'ll have what you\'re having."', 'You eat kidneys three weeks running.'],
    bright: ['Bright red frames.', 'A stranger in the street says they suit you. You take the long way home.'] } },
  pension_empty: { t: 'Wednesday, you think', d: 'The house is quiet. You have read the paper, watered the plants and straightened a drawer. It is twenty past nine.', c: {
    workshop: ['Turn the shed into a workshop.', 'Your first chair has five legs. Your smallest customer thinks it is the best one.'],
    volunteer: ['Read to children at a school.', 'They all call you their extra grandparent, even the teacher. You are busier than ever.'],
    window: ['Sit by the window.', 'You now know exactly when the postman comes. You also know when he does not.'] } },
  park_chess: { t: 'The usual spot', d: 'Every day the same figure sits alone at a chessboard in the park. {{n}}. Today the other chair has been pulled back a little.', c: {
    play: ['Sit down.', '{{n}} wins in nine moves and says: "Same time tomorrow." That is how it starts.'],
    watch: ['Watch from a distance.', '{{n}} plays against {{n_himself}} and loses with dignity.'],
    correct: ['"Your bishop is in the wrong place."', '{{n}} looks up, very slowly. "Then you had better sit down."'] } },
  stairs: { t: 'Sixteen steps', d: 'For forty years you never counted them. Now you count them every night. At step eleven you have to pretend to look at a painting.', c: {
    rail: ['Have a handrail and a light installed.', 'You consider it a defeat, until the first night it saves you.'],
    stubborn: ['Change nothing.', 'Sixteen steps, twice a day. Your doctor calls it exercise.', 'Step eleven. You lie at the bottom looking at the painting from a new angle.'],
    move: ['Sleep downstairs.', 'The upper floor belongs to the memories now. They walk softly.'] } },
  funeral_suit: { t: 'The black outfit', d: 'You no longer bother hanging it at the back of the wardrobe. This is the third time this year. {{f}} sits beside you in the pew and whispers: "They picked the wrong music."', c: {
    toast: ['Drink to the departed together afterwards.', 'You tell the story that was missing from the eulogy. That story was him.'],
    count: ['Count the empty seats.', 'You stop at eight. You should not have started.'],
    plan: ['Write down your own music already.', 'Number three is very cheerful. They will not know where to look. Good.'] } },
  grandkid_visit: { t: 'Sleepover', d: '{{g}} stands in the hall with a little suitcase and a soft toy held by one ear. "Mum says I have to be in bed by eight." {{g_He}} studies your face.', c: {
    story: ['Tell a true story.', 'You leave out the boring parts and keep the dangerous ones. {{g}} does not believe a word, except the one bit that is not true.'],
    rules: ['"Here, eight o\'clock isn\'t until ten."', 'You eat pancakes in the dark and swear an oath of secrecy.'],
    tired: ['Lights out at eight.', 'You are asleep by five past. {{g}} is not.'] } },
  lost_word: { t: 'What is that thing called', d: 'You stand in the kitchen looking for the word. You can see it, you can hold it, you have served soup with it all your life. The word is not there.', c: {
    test: ['Get it checked.', '"Comes with age," says the doctor. You had forgotten to breathe all the way there. Ladle.'],
    laugh: ['Call it "the soup shovel".', 'The whole family has said it ever since. Officially this is no longer a problem.'],
    puzzle: ['Do crosswords every day.', 'Five letters, kitchen utensil. You fill it in in ink.'] } },
  dance_hall: { t: 'Afternoon dance, three euros', d: 'Linoleum, paper streamers, a man with a keyboard. {{n}} stands up, smooths {{n_his}} clothes and walks right across the hall. Straight towards you.', c: {
    dance: ['Get up before {{n_he}} can ask.', 'You had forgotten your body still knew this. The man with the keyboard plays the song three times.'],
    sit: ['Ask {{n_him}} to join you.', 'You award marks to the other dancers. You are both strict and it is delightful.'],
    ring: ['Say you have already been married.', '"So have I," says {{n}}. "That\'s how I know how it\'s done." But you stay in your seat.'] } },
  will: { t: 'At the solicitor\'s', d: 'The office smells of leather and peppermint. The solicitor puts on her glasses. "We always begin with the same question. What would you like to leave behind?"', c: {
    family: ['Everything, fairly, to the family.', 'You also divide up the china, the quarrels and the recipe.'],
    charity: ['Most of it to charity.', 'The family say they understand. The solicitor does not write that down.'],
    cat: ['Everything to the neighbours\' cat.', '"Legally that is possible," says the solicitor slowly. You have not laughed like this in years.'],
    later: ['"I\'ll think about it."', 'She gives you her card. She gives everyone her card.'] } },
  young_neighbour: { t: 'The new one downstairs', d: '{{n}} is {{n_age}}, recently moved in below you, and rings to borrow an egg. {{n_He}} lingers in the doorway a little too long for someone who only wants an egg.', c: {
    tea: ['Offer tea.', 'The egg becomes an omelette. The omelette becomes every Thursday.'],
    phone: ['Trade: one egg for help with your phone.', 'You can now send photos yourself. Everyone you know has seen your feet.'],
    door: ['Hand over the egg and close the door.', 'Downstairs you hear somebody cooking for one. You recognise the sound.'] } },
  old_songs: { t: 'That one song', d: 'You are in the supermarket between the beans and the peas, and out of the ceiling comes your song. From back then. Suddenly you are nineteen.', c: {
    loud: ['Sing along.', 'By the second chorus the cashier is singing too. Then the man with the peas.'],
    cry: ['Just stand there for a while.', 'A boy asks if you are all right. "Yes," you say. "Very much so, actually."'],
    off: ['Pay quickly.', 'You forget the beans. Outside it is very quiet.'] } },
  sea_again: { t: 'Low tide', d: 'Someone drove you to the sea because you asked. It is still here. It is exactly as big as before, and it does not recognise you, as always.', c: {
    swim: ['In. All the way.', 'It is freezing and you scream like a child. People on the beach stand up to applaud.', 'One wave was stronger than you. They carry you out and you laugh all the way to A&E.'],
    feet: ['Trousers rolled up, ankles in.', 'The sand pulls away beneath your feet, just like it used to. You stay standing.'],
    bench: ['Watch from the bench.', 'You say nothing for an hour. It is a good conversation.'] } },
  medal: { t: 'An honour', d: 'The mayor is at your door wearing a chain and holding a small box. Half your street is hiding behind the hedge, and not very well.', c: {
    speech: ['Accept it and say a few words.', 'You name the people who really deserved it. It takes twenty minutes.'],
    refuse: ['Politely refuse.', '"Give it to the night nurses," you say. They do. All fourteen.'] } },
  photo_box: { t: 'The box of photographs', d: 'Out from under the bed, out of the dust. Hundreds of faces. Hardly any have names on the back. You are the only one who still knows.', c: {
    names: ['Write names on all of them.', 'It takes the whole winter. Beside some names you add something. "Always laughed too loudly."'],
    one: ['Choose one and frame it.', 'It is a bad photo. Everyone is looking a different way and everyone is laughing.'],
    lid: ['Put the lid back on.', 'You push it far to the back. They keep looking at you.'] } },
  scam_call: { t: '"Hi, it\'s me"', d: 'A bad line, a panicked voice. "Hi, it\'s me. I\'ve had an accident. You have to transfer {{amt}} now. Don\'t call anyone." It could be family. Almost.', c: {
    hang: ['Hang up and call back yourself.', 'The real one answers with a mouth full of bread. Nothing is wrong.'],
    pay: ['Transfer it. What if it is true?', 'It was not true. You tell no one for three weeks.'],
    play: ['Play along.', 'You keep them on the line for an hour and a half with a story about your hip. The police are listening in.', 'They are better than you thought. Halfway through you have already said your code.'] } },
  hundred: { t: 'One hundred', d: 'There is a cake with so many candles that someone has a bucket of water ready. A journalist leans in and asks what everyone asks: "What is your secret?"', c: {
    secret: ['"Curiosity."', 'It is in the paper, misspelled. You cut it out.'],
    mayor: ['Dance with the mayor.', 'He is hopeless at it. You are a hundred and you lead.'],
    nap: ['"A nap. Now, please."', 'Everyone sings very softly for you while you sleep.'] } },
  new_heart: { t: 'A signature on page four', d: 'The surgeon draws a heart on a napkin and puts a cross through it. "I can repair this. Probably. Without surgery I would give you a few good years."', c: {
    operate: ['Have the operation.', 'You wake up with a zip down your chest and a heart that sounds like a young drummer.', 'It was harder than hoped. The napkin is still on your bedside table.'],
    pills: ['Medication and a careful life.', 'Seven boxes, seven colours. You live by a kitchen timer.'],
    no: ['No. The time there is.', '"Then I advise you to make something of it," she says. You do.'] } },
  quiet_morning: { t: 'Seven o\'clock, no alarm', d: 'The house creaks, the kettle hums. Nothing has to happen today. The light falls exactly where it has fallen for years.', c: {
    coffee: ['Coffee in the good cup.', 'You were saving it for a special day. This is one.'],
    call: ['Call someone you have not spoken to in ages.', '"Has something happened?" "No. I was thinking of you." On the other end someone settles into a chair.'],
    garden: ['Go into the garden.', 'You talk to the roses. They agree with you.'] } },
  doctor_drive: { t: 'The car keys', d: 'There is a new dent in the car and nobody knows how it got there. Your family has made tea and is sitting in a half circle. They never do that.', c: {
    keys: ['Put the keys on the table.', 'You hear them breathe out softly. From now on you look out of other people\'s car windows, and you see far more.'],
    refuse: ['"I drive better than the lot of you."', 'So far that is true.', 'It was a bollard. Thank goodness it was a bollard.'],
    last: ['One last drive, with someone beside you.', 'Window down, old road, arm out. Then you hand over the keys yourself.'] } },
  apple_tree: { t: 'A stick with a label', d: 'At the garden centre there is an apple tree that looks like a broom handle. "Takes about eight years to bear fruit," says the salesman, then looks at your face in alarm.', c: {
    plant: ['Buy it and plant it.', 'You dig a hole and put in something that may well outlast you.'],
    laugh: ['Laugh and take the pansies.', 'They bloom at once. They are also finished at once.'] } },
  tree_bears: { t: 'The first apples', d: 'The stick is a tree. There are eleven on it. You have been counting them since spring and told nobody how often.', c: {
    pie: ['Bake a pie for the whole street.', 'Eleven apples are not enough. Nobody complains. The man from the garden centre gets a slice.'],
    first: ['Eat the first one yourself, under the tree.', 'It is sour. It is perfect.'] } },
};
