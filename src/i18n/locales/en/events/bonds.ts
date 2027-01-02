import type { EventTexts } from '../../../types';

export const bonds: EventTexts = {
  train_stranger: { t: 'Platform 4', d: 'The train is forty minutes late. Beside you {{n}} is reading the very book you finished last week. {{n_He}} is on the page that made you cry.', c: {
    speak: ['"Don\'t read on in public."', '{{n}} reads on, cries, laughs, and misses the train on purpose.', '"Sorry?" says {{n}}, taking out an earphone. You point at the book and lose the thread of your sentence.'],
    note: ['Write your number on a card.', 'Three days of nothing. Then: "I\'m at chapter 30. How dare you."', 'You watch the card disappear as a bookmark. No message ever comes.'],
    nothing: ['Say nothing.', 'The train arrives. You get into a different carriage. You think about it more often than you admit.'] } },
  setup_dinner: { t: 'We happened to have a spare seat', d: '{{f}} has invited you to dinner. There are four plates. Two are for {{f}} and {{f_his}} partner. Then the bell rings, and there stands {{n}}.', c: {
    stay: ['Give it a chance.', 'You do the dishes together, very slowly. {{f}} pretends to be asleep on the sofa.', '{{n}} talks about mortgages for an hour and a half.'],
    honest: ['Say out loud that this is a trap.', '{{n}} laughs so hard that the tension breaks. You become friends, precisely not as planned.'],
    escape: ['Invent an emergency.', 'Your dog is ill. You have no dog. {{f}} knows this.'] } },
  old_flame: { t: 'Still the same laugh', d: 'In the queue at the baker\'s you hear a laugh you would know anywhere. It is {{n}}. Years have passed, and for one second they have not.', c: {
    coffee: ['Have coffee together.', 'Two hours, three cups, one old photo on {{n_his}} phone. You walk home lighter.'],
    more: ['Say you still think of {{n_him}} often.', '"Why didn\'t you say so then?" says {{n}}. You make up for lost time.', '{{n}} shows you {{n_his}} ring, a little shyly. Too late is also an answer.'],
    wave: ['Wave and walk on.', 'You forget the bread.'] } },
  temptation: { t: 'The hotel bar', d: 'A conference, a late night, a pianist nobody is listening to. {{n}} puts a hand on your arm and leaves it there. At home {{p}} is asleep.', c: {
    kiss: ['Stay.', 'In the lift you avoid the mirror. At six in the morning you text {{p}}: "Slept well!"'],
    leave: ['Get your coat.', 'You wake {{p}} with a call to say nothing. "Is something wrong?" "No. I wanted to hear your voice."'],
    tellp: ['Leave, and tell {{p_him}} at home.', '{{p}} is quiet for a while. "Thank you for letting me know." It makes something stronger, who knows how.'] } },
  affair_out: { t: 'The receipt', d: '{{p}} puts a hotel receipt on the table. Two breakfasts. {{p_He}} says nothing and waits for you to start.', c: {
    truth: ['Tell everything.', 'It becomes a night without sleep and a year full of talking. {{p}} stays. Trust returns in millimetres.', '{{p}} listens to the end. Then {{p_he}} gets a bag.'],
    deny: ['Say it belongs to a colleague.', '{{p}} nods slowly. You both know that you are now both lying.', '{{p}} slides a second receipt across the table.'],
    leave: ['Say you are leaving.', 'You hear yourself say it and cannot tell if it is courage or the opposite.'] } },
  partner_habit: { t: 'The toothpaste tube', d: '{{p}} squeezes from the middle. Has for years. You never mentioned it. This morning, quarter to eight, it is suddenly all you can think about.', c: {
    laugh: ['Write a poem about it.', 'It now hangs above the sink. {{p}} still squeezes from the middle, on purpose.'],
    fight: ['Say something about it now.', 'Within four minutes it is about something from a different year.'],
    list: ['Buy two tubes.', 'Sometimes love is mostly a matter of logistics.'] } },
  partner_abroad: { t: 'The job of a lifetime', d: '{{p}} comes home with a bottle and a face trying to say two things at once. {{p_He}} has had an offer. In another time zone.', c: {
    along: ['Go with {{p_him}}.', 'You learn to order vegetables in a language you do not speak. You only have each other, and that turns out to be enough.'],
    distance: ['Try long distance.', 'Every night you fall asleep with a screen on the pillow. After a year {{p_he}} is back at the door.', 'The calls get shorter. Then they are messages. Then it is quiet.'],
    stay: ['Ask {{p_him}} to stay.', '{{p}} stays. Sometimes you catch {{p_him}} watching aeroplanes.'] } },
  proposal_received: { t: 'In the rain, by the chip stand', d: '{{p}} had booked a restaurant, but it turned out to be closed. Now you are under an awning with chips. {{p}} searches {{p_his}} coat pocket and goes down on one knee. In a puddle.', c: {
    yes: ['"Yes."', 'The man at the chip stand applauds. You get free mayonnaise and a life together.'],
    time: ['"Can I think about it?"', '{{p}} gets up with a wet knee. "Of course," {{p_he}} says, and does not finish {{p_his}} chips.'],
    no: ['"No. I\'m sorry."', 'The rain is suddenly very loud.'] } },
  ex_returns: { t: 'A familiar number', d: '"I was tidying up and found your jumper," writes {{x}}. It is eleven at night and this is clearly not about the jumper.', c: {
    open: ['Meet as old friends.', 'You laugh about who you were back then. The jumper no longer fits. That is fine.'],
    again: ['Try again.', 'The same people, better versions. This time you do talk.', 'After three weeks you remember exactly why.'],
    closed: ['"Just throw it away."', 'You put down your phone and sleep better than expected.'] } },
  hidden_money: { t: 'The desk drawer', d: '{{p}} was looking for a pen. Now {{p_he}} is sitting on the floor among the final notices, holding the oldest one. It is from two years ago.', c: {
    truth: ['Tell the whole truth.', 'You say the full amount. It is the first time you have said it out loud. {{p}} gets a calculator and a bottle of wine.'],
    hide: ['"That was settled ages ago."', '{{p}} wants to believe you so badly that it makes you feel sick.'],
    help: ['Ask if you can face it together.', 'You sell the car and a cabinet. It is a greater relief than anything you ever bought with that money.'],
    split: ['Suggest separating your finances.', 'It is sensible. {{p}} signs without looking at you.'] } },
  anniversary: { t: 'The date', d: 'There is a present on the breakfast table. {{p}} smiles. In your head a calendar runs backwards, faster and faster. It is your wedding anniversary.', c: {
    forgot: ['Admit you forgot.', 'You run to the petrol station for flowers. The price tag is still on. {{p}} keeps the tag and throws out the flowers.'],
    first: ['Take {{p_him}} back to where it began.', 'The place is a phone shop now. You eat a sandwich between the phone cases.'],
    letter: ['Read out a letter you had already written.', 'You had not forgotten. You were just nervous. {{p}} rereads it every year.'] } },
  silent_dinner: { t: 'Two forks', d: 'You can hear the cutlery. You can hear the fridge. You try to think when {{p}} and you last said something that was not logistics.', c: {
    ask: ['"Are you happy?"', '{{p}} puts down {{p_his}} fork. At two in the morning you are still there, with cold plates and warm hands.', '"Of course," says {{p}}, too quickly. The fridge switches off.'],
    tv: ['Turn on the television.', 'Someone on screen tells a joke. You both laugh, though not at each other.'],
    dance: ['Get up and put on music.', '"Now?" "Now." You dance in your socks between the table and the sink.'] } },
  child_wish: { t: 'A third toothbrush', d: 'You are lying in the dark. "Do you ever think about it?" asks {{p}}. You know exactly what.', c: {
    yes: ['"Every day, actually."', '{{p}} turns on the light to see if you mean it. You mean it.'],
    later: ['"Later. Not now."', '"Later," {{p}} repeats, and turns over. The word stays in the room.'],
    never: ['"I don\'t want it. Ever."', 'It is honest. Honest and heavy. {{p}} lies awake until four.'],
    adopt: ['"There are children already looking for someone."', 'Two years of forms. Then a child on the doorstep with one backpack and a very quiet face. And after that, less and less quiet.'] } },
  surprise_pregnancy: { t: 'Two lines', d: '{{p}} comes out of the bathroom and says nothing, just holds something up. This was not in any plan.', c: {
    joy: ['Lift {{p_him}} off the floor.', 'You dance down the hall and knock over a plant. From now on that plant is called "the first witness".'],
    panic: ['Say honestly that you are scared.', '"Me too," says {{p}}. You sit on the edge of the bath, two frightened people who will soon be more than two.'],
    not: ['Decide together that it cannot be now.', 'It is a quiet week. You hold hands in a waiting room and seldom speak of it later.'] } },
  sleepless: { t: 'Night 143', d: '{{k}} is crying. It is four o\'clock. Your jumper is inside out and you are no longer sure whether it is Tuesday.', c: {
    walk: ['Walk laps around the room.', 'Lap eighty. {{k}} sighs and grows heavy against your shoulder. You do not dare sit down.'],
    drive: ['Go for a drive.', 'You drive along the harbour until the sun comes up. {{k}} is asleep. So, nearly, are you.'],
    other: ['Pretend to be asleep.', 'Beside you someone sighs and gets up. This will be discussed.'] } },
  kid_question: { t: 'Back-seat philosophy', d: 'You are stuck in traffic. From the back seat {{k}} asks: "Are you going to die too?" The car ahead brakes.', c: {
    honest: ['"Yes. But not for a very long time."', '"Okay," says {{k}}. And a minute later: "Can I have your bike then?"'],
    story: ['Turn it into a story.', 'You talk about stars and old elephants. {{k}} corrects you twice.'],
    later: ['"We\'ll talk about that later."', '{{k}} looks out of the window and does not ask again.'] } },
  kid_bullied: { t: 'The wet gym bag', d: '{{k}} says {{k_his}} gym bag fell into the canal. For the third time. {{k_He}} does not look at you while saying it.', c: {
    school: ['Go to the school.', 'You sit on a chair made for an eight-year-old and do not leave until there is a plan.'],
    parents: ['Ring the other parents\' doorbell.', 'They are genuinely shocked. An hour later a boy is at your door with a dry gym bag and a red face.', 'The father is two heads taller and calls {{k}} a wimp. You say something back that the street discusses for weeks.'],
    own: ['Tell {{k_him}} how it was for you.', 'You tell everything, including the part where you were scared. {{k}} moves closer. "You too?"'] } },
  kid_play: { t: 'Third row, empty chair', d: '{{k}}\'s play starts at four. So does your meeting. {{k}} has one line and has been practising it over breakfast for a month.', c: {
    go: ['Walk out of the meeting.', '{{k}} says {{k_his}} line, sees you, and says it again just to be sure.'],
    miss: ['Stay at work.', 'They send you a video. You watch {{k}} search the room before {{k_he}} begins.'],
    late: ['Arrive late.', 'You make it for the applause. {{k}} asks if you heard {{k_his}} line. You say yes.'] } },
  teen_door: { t: 'The closed door', d: 'The same music has been playing behind {{k}}\'s door for three weeks. Meals come back half eaten. "Nothing," is the answer to everything.', c: {
    knock: ['Knock and sit on the floor.', 'After twenty minutes the music gets softer. After an hour the door opens.', 'You sit in the hallway for an hour. The door stays closed, but you can tell {{k}} knows you were there.'],
    rules: ['All screens handed in at nine.', 'You now have {{k}}\'s phone and nothing else of {{k_him}}.'],
    food: ['Slide a toastie under the door.', 'The next day there is a note. "thanks. was nice."'] } },
  teen_police: { t: 'Could you come down here?', d: 'The police call at quarter past one. {{k}} is at the station. Nothing serious, they say. A bicycle, a bet, a pond.', c: {
    calm: ['Go, and only talk in the car.', 'You drive round the neighbourhood three times before going home. A lot gets said.'],
    punish: ['Grounded for a month.', '{{k}} hates you with a conviction only teenagers possess.'],
    own_past: ['Say what you were doing at that age.', 'You tell the whole story. Including how it ended. {{k}} says nothing all the way home, then takes your hand.'],
    night: ['Let {{k_him}} spend the night there.', 'The lesson lands. So does the distance.'] } },
  kid_talent: { t: 'The teacher would like a word', d: '"{{k}} has something," says the music teacher, as if it were a diagnosis. "But you would have to decide now."', c: {
    push: ['Practise every day, Sundays too.', 'The scales become perfect. {{k}} no longer sings in the shower.'],
    let: ['Let {{k}} choose.', '{{k}} opts for twice a week, plus one session of drumming on the saucepans.'],
    invest: ['Pay for the best lessons.', 'It costs a holiday. {{k}} writes the new teacher\'s name on the calendar with a heart.'] } },
  kid_success: { t: 'The great hall', d: '{{k}} is on the poster, larger than you have ever been anywhere. The lights go down. You recognise the way {{k_he}} breathes before it begins.', c: {
    front: ['Sit in the front row.', 'After the final chord {{k}} looks for one face. Yours. All the years fit inside that look.'],
    wings: ['Watch from the wings.', 'You are holding {{k_his}} coat. That was always your part, and you would not have wanted a better one.'] } },
  leaves_home: { t: 'Boxes in the hall', d: '{{k}} is moving out. Everything fits in one van, which seems painfully little for all those years. The pencil marks of how tall {{k_he}} was are still on the wall.', c: {
    help: ['Help carry things.', 'You hang a lamp, fix a tap and find reasons to stay. At eleven they sweetly tell you that you may go.'],
    cry: ['Cry next to the van.', '"It\'s four streets away," says {{k}}. That is far too.'],
    gym: ['Convert the room at once.', 'It becomes a study. You leave the pencil marks.'] } },
  child_money: { t: '"I wouldn\'t ask, but..."', d: '{{k}} talks around it, finishes {{k_his}} coffee and then says it anyway. {{amt}} is needed. It is not a crisis. Not yet.', c: {
    give: ['Give it.', '{{k}} hugs you slightly longer than usual. The money is gone. This is not.'],
    lend: ['Lend it, on paper.', 'You both sign. It feels formal, and also a little like a compliment.'],
    no: ['Say no.', '"I understand," says {{k}}. The coffee after that lasts four minutes.'] } },
  child_repays: { t: 'The final instalment', d: '{{k}} puts down an envelope. It is all there, to the last cent, along with the slip of paper you both signed.', c: {
    accept: ['Accept it.', 'You do not count it. {{k}} notices, which was the point.'],
    tear: ['Tear up the paper and give the money back.', '"For the little one," you say. {{k}} has no little one. {{k_He}} turns red. Oh.'] } },
  child_distant: { t: 'The card with only a name', d: 'Your birthday. {{k}} sends a card with just a name on it. Last year it still said "best wishes".', c: {
    drive: ['Get in the car and ring the bell.', '{{k}} opens the door and says nothing. Then: "You\'re wet. Come in." So it was that simple.', 'The curtains move. The door does not.'],
    letter: ['Write a letter without blame.', 'You throw away five versions. The sixth only says what you did wrong. An answer comes.'],
    wait: ['Wait for {{k}} to call.', 'Your phone lies face up all evening.'] } },
  dad_secret: { t: 'A name you do not know', d: 'Your {{o_rel}} slides an old photograph across the table. A child with your eyes, but it is not you. "I should have told you sooner."', c: {
    meet: ['"Where are they now?"', '{{o}} has carried the address in {{o_his}} wallet all these years.'],
    angry: ['Stand up and leave.', 'You drive for three hours with no destination. Everything in your childhood suddenly has a second meaning.'],
    hear: ['Ask what it was like back then.', 'You hear about someone of twenty-two who was afraid. It had never occurred to you that your {{o_rel}} once was.'] } },
  half_sib: { t: 'The same hands', d: '{{b}} is on the platform with a bunch of tulips and your way of standing. Neither of you knows whether to wave.', c: {
    talk: ['Just start talking.', 'It turns out you are both afraid of pigeons. At midnight they throw you out of the café.'],
    polite: ['A quick cup of coffee.', 'Polite, careful, two sugars. The door is ajar.'] } },
  sibling_loan: { t: 'A request from {{b}}', d: '{{b}} never calls on Thursdays. Today {{b_he}} does. {{b_He}} needs {{amt}} and would prefer not too many questions.', c: {
    give: ['Transfer it, no questions.', '"You have no idea," says {{b}}. {{b_His}} voice breaks. You still do not ask.'],
    terms: ['Lend it, with a date attached.', '{{b}} sighs and puts the date in {{b_his}} diary.'],
    no: ['Say no.', 'A long silence, and then the tone of a line gone dead.'] } },
  sibling_pays: { t: 'Right on time', d: '{{b}} is at the door with an envelope and a cake. "With interest," {{b_he}} says. "I\'m no freeloader."', c: {
    take: ['Take the envelope.', 'The account is settled. The cake says "debt" in whipped cream.'],
    dinner: ['Spend half of it together.', 'The best restaurant in {{hometown}}. You share memories that make the waiter cry.'] } },
  parent_care: { t: 'The pan on the stove', d: 'Your {{o_rel}}\'s neighbour calls. There was a pan on the gas, dry and glowing. {{o}} could not remember why. "This is the third time," she says.', c: {
    home: ['Take {{o_him}} in.', 'You live by someone else\'s rhythm. Sometimes {{o_he}} asks who you are. Sometimes {{o_he}} knows exactly who you are, and those are the best days.'],
    facility: ['Find a good care home.', 'The room is bright and warm. As you leave, {{o}} asks when you are coming to pick {{o_him}} up.'],
    visit: ['Visit every day.', 'You have two houses, two fridges and no evenings. It holds for a few more years.'] } },
  christmas: { t: 'Christmas, 7.40 pm', d: 'The tabletop grill is smoking. {{o}} says something about politics. Someone puts down a fork very slowly. The whole table holds its breath.', c: {
    peace: ['Steer the talk to the old days.', '"Remember that tent?" Within a minute everyone is laughing. You have saved Christmas.', '"Remember that tent?" That turns out to be exactly the wrong story.'],
    wine: ['Open another bottle.', 'Everything gets softer, including the edges of the room.'],
    walkout: ['Get your coat.', 'Outside it is quiet and cold and wonderful. You have Christmas dinner at the petrol station.'] } },
  recipe: { t: 'The recipe', d: 'Your {{o_rel}} is making the dish you ate every Sunday as a child. It is not written down anywhere. "Until it smells right," {{o_he}} says.', c: {
    cook: ['Stand beside {{o_him}} and cook.', 'You burn your fingers and learn to recognise a sound: that is how onions sound when they are done.'],
    film: ['Film everything.', 'You have forty minutes of two old hands. You already know you will watch this very often one day.'],
    busy: ['"Next time, I have to run."', '"Next time," says {{o}}, and hands you a container to take home.'] } },
  friend_couch: { t: 'Just for a few nights', d: '{{f}} is on your doorstep with a sports bag and a cactus. The relationship is over and so is the flat. "Just a few nights. Really."', c: {
    key: ['Hand over a key.', 'It becomes seven months. The cactus is still there. So are you two.'],
    week: ['One week, then you find something together.', 'On day six {{f}} finds a room. You carry the cactus upstairs together.'],
    no: ['Say it is not a good time.', '{{f}} nods and asks if the cactus could stay, then.'] } },
  friend_pays_back: { t: 'The cactus is in bloom', d: '{{f}} slides an envelope across the table. Things are going well, very well in fact. "Seven months\' rent," {{f_he}} says. "Plus what it was really worth to me." Inside is {{amt}}.', c: {
    accept: ['Accept it.', 'You order the most expensive thing on the menu and it tastes of an old sofa.'],
    refuse: ['Slide it back.', '"Get the next one," you say. {{f}} understands you do not mean dinner.'] } },
  old_friend_back: { t: 'It has been so long', d: 'A message from a name you have not seen in years: {{f}}. "I walked past our old school and thought of you. Do you still exist?"', c: {
    meet: ['"Tomorrow, same bench?"', 'The bench has been replaced. You two have not, it turns out. Within five minutes you are twelve again.'],
    heart: ['Send a heart.', 'A heart comes back. That was that, then, for the next ten years.'],
    ignore: ['Do not reply.', 'You reread the message every few months. Then it is too late to answer.'] } },
  friend_business: { t: 'On a beer mat', d: '{{f}} has drawn the whole plan on a beer mat. A studio of your own, the two of you. "I\'ve got the ideas, you\'ve got the head. Twelve thousand each and we start Monday."', c: {
    in: ['Put in half.', 'You frame the beer mat and hang it above the door.'],
    silent: ['Quietly invest a smaller sum.', 'Every quarter you get an email full of exclamation marks. Whether that is good, you cannot say.'],
    no: ['Stay friends, not partners.', '{{f}} folds up the mat. "You\'ll regret it." It is half a joke.'] } },
  silent_return: { t: 'About that investment', d: '{{f}} calls. Part of the studio is being sold and your slice is now worth {{amt}}. "Pay out, or leave it in?"', c: {
    cash: ['Pay out.', 'You buy something small and silly and put the rest away.'],
    keep: ['Leave it in.', 'A year later {{f}} calls, screaming. You can hear the corks.', 'A year later {{f}} does not call.'] } },
  partner_betrayal: { t: 'Line 41', d: 'The accountant points at line 41. For months money has been going to a company nobody knows, registered at {{f}}\'s address. Your beer mat still hangs above the door.', c: {
    sue: ['Take it to court.', 'You win everything except the years. In the courthouse corridor {{f}} looks at the floor.', 'The papers were cleverly drafted. By {{f}}, back then. You had signed without reading.'],
    talk: ['Close the door and ask why.', 'It was a debt, and shame. {{f}} cries. You work out an arrangement and, slowly, a friendship again.', '{{f}} laughs it off and the next day is gone, along with the clients.'],
    buyout: ['Buy {{f_him}} out and go on alone.', 'You sign in silence. {{f}} takes the beer mat off the wall and lays it on your desk.'] } },
  friend_wedding_speech: { t: 'If I could have your attention', d: 'Someone taps a glass and everyone looks at you. {{f}} is getting married today and you promised to say something. Your notes got wet.', c: {
    heart: ['Put the notes away and just talk.', 'You tell one small story. {{f}} cries, the waiter cries, the DJ accidentally sets off a siren.', 'You lose your voice halfway. {{f}} stands up and finishes the sentence for you.'],
    joke: ['Tell that one story.', 'The room is in tears. Even the mother-in-law slaps the table.', 'The room goes quiet. The mother-in-law asks: "What hot tub?"'],
    pass: ['Pass on the microphone.', 'An uncle takes over. Thirty-seven minutes.'] } },
  lost_friend_fix: { t: 'The number is still there', d: 'Your phone suggests a name: {{f}}. You no longer speak. You have to think for a moment about why, and that says something.', c: {
    first: ['Be the first to call.', '"I thought you\'d never call," says {{f}}. "So did I," you say. Then you both laugh too loudly.', 'It rings. And rings. You leave a message and delete it again.'],
    pride: ['Wait for {{f_him}} to call.', 'You are both extraordinarily good at waiting.'],
    gift: ['Send something from the old days.', 'A cassette tape, no note. A week later there is a cassette player in your letterbox.'] } },
  friend_ill: { t: 'Not good news', d: '{{f}} says it between two bites, as if it were about the weather. It is serious. "Don\'t be weird about it," {{f_he}} says. "It\'s still me."', c: {
    every: ['Go along to every treatment.', 'On a hospital bed you watch every episode of the worst series ever made.'],
    list: ['Ask what {{f_he}} still wants to do.', 'You learn to yodel. You drive to the sea in pyjamas. It was an excellent list.'],
    avoid: ['Not know what to say, and so say nothing.', 'Days become weeks. Each time you want to call, it has been a little longer.'] } },
};
