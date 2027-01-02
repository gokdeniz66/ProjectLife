import type { EventTexts } from '../../../types';

export const trap: EventTexts = {
  trap_raid: { t: 'Six in the morning', d: 'First the birds go quiet. Then the floor shakes and someone roars: "Police! Open up!" The street in {{city}} is full of unmarked vans. The door will hold for a few more seconds.', c: {
    flee: ['Run, now.', 'You are gone before the wood breaks. Behind you they call out every room: "Clear! Clear!" Then someone shouts: "There!"', 'You have one leg outside when a hand closes around your ankle.'],
    flush: ['Flush everything.', 'When they come in you are doing the dishes. They turn the whole house over and find one unpaid fine. Your stock is gone. You are still here.', 'The drain blocks up. So that is what the end sounds like: gurgling.'],
    surrender: ['On your knees, hands where they can see them.', '"Sensible," says a voice behind a mask. The woman next door stands on the pavement in her dressing gown, shaking her head.'],
    blame: ['Let someone else take the fall.', 'You were not there that night. He was. He does not look angry as they take him away. He looks as if he already knew.'] } },
  trap_rip: { t: 'Not the police', d: 'They do not knock. Three men in hoods are standing in the hall of your house in {{city}}, and one of them wears the ring of {{rival}}. "We have come to collect," he says. "You get to choose how."', c: {
    door: ['Slam the steel door.', 'They kick at steel for a quarter of an hour. Then it gets light, and they walk back to their car, swearing.', 'The door holds. The window next to it does not.'],
    fight: ['Fight.', 'A lamp, a chair, a lot of noise. When it goes quiet you are still standing. By noon the whole city knows the story.', 'You do not see the second one. You wake up on the kitchen floor, and the house is empty.'],
    flee: ['Out of the back window.', 'You sit on a shed waiting for them to finish. They even take the fridge.'],
    give: ['Hand it all over.', '"Good boy," he says, and pats your cheek. You feel that pat for weeks.'] } },
  trap_sting: { t: 'The big buyer', d: 'A car park along the A2, his van, your whole stock. He knows all the right names. But his shoes are wrong. Too neat. You see him briefly touch his ear.', c: {
    run: ['Run.', 'You are already over the crash barrier when someone shouts "Now!" Headlights come on everywhere.', 'The lawn beside the car park turns out to be a ditch.'],
    bluff: ['Pretend you are selling tyres.', 'You talk about winter tyres for five minutes. He knows. You know that he knows. There is nothing he can do with it.', '"Nice story," he says, and shows you his badge.'],
    hands: ['Show him your hands.', '"Thank you," he says, and he means it. "I have children at home too."'] } },
  chase_start: { t: 'Blue behind you', d: 'Your lungs are burning and there is a helicopter over {{hometown}}. A beam of light slides across the roofs. You have perhaps ten seconds before they come around the corner.', c: {
    roofs: ['Up, over the roofs.', 'Tiles, a chimney, a jump you will never talk about. The light is searching two streets away.', 'A tile gives way. You land in somebody\'s hydrangea and limp on.'],
    car: ['The car.', 'A red light, a tram stop, a car park with two exits. In your mirror it goes dark.', 'A bollard that was not there yesterday. You get out and keep running.'],
    friend: ['Ring {{f}}\'s doorbell.', '{{f}} looks at you, at the sky, and turns off the light in the hall. "Shoes off," {{f_he}} says. Nothing else.', '"No," says {{f}} through the door. "No. Not here." You hear the night lock.'] } },
  chase_end: { t: 'As quiet as you can', d: 'Dogs. Car doors. A radio reading out your description: height, coat, age. It sounds like someone you used to know.', c: {
    wait: ['Stay put until morning.', 'You count to ten thousand. At seven, children cycle past on their way to school. You got away. There is just nowhere left to go.', 'The dog finds you first. It wags its tail.'],
    train: ['Simply take the first train.', 'You sit among commuters with a free newspaper in front of your face. On the front page is a street you know. Nobody looks up.', 'The conductor asks for your ticket. Behind him stand two people who do not ask anything.'],
    stop: ['Stop. It is enough.', 'You sit down on a kerb and wait. It takes them quite a while to find you.'] } },
  wanted_life: { t: 'Wanted', d: 'Your photo was on TV again, between a burglary in {{city}} and a missing dog. You sleep with your shoes on. Every doorbell is for you, even when it is for the neighbours.', c: {
    hide: ['Go into hiding.', 'A holiday park in winter. You know every sound the heating makes. Nobody knows where you are, and that is exactly what is wrong.', 'The caretaker watches TV too.'],
    abroad: ['Leave the country for good.', 'A lorry, a night, a border. You practise your new name out loud until it no longer sounds strange. At home the phone stops ringing.', 'At the border someone asks kindly if you would mind stepping out.'],
    normal: ['Just live your life, with a cap on.', 'The cashier says you look like someone. "I get that a lot," you say. Your heart only starts again outside.', 'At the baker\'s, with half a loaf in your hand. That is how ordinary it can be.'],
    turn: ['Turn yourself in.', 'You press the bell of a police station. "What is it about?" asks the intercom. You almost have to laugh.'] } },
  wanted_over: { t: 'Off the list', d: 'A lawyer calls you back on a borrowed phone. The case is dead: a witness who no longer remembers, a file that no longer adds up. "You can take your shoes off," she says.', c: {
    walk: ['Walk down the street without a cap.', 'You walk straight across the market square in {{hometown}} with your face in the sun. An officer says hello. You say hello back.'],
    call: ['Call home.', '"It\'s me." On the other end something breaks, and after that you only hear crying. The good kind.'] } },
  trap_overdose: { t: 'Number fourteen', d: 'A regular, every Tuesday. {{n}}, {{n_age}} years old. Always said thank you. This morning there was an ambulance outside that door, and it was no longer in a hurry.', c: {
    stop: ['Close the house. Today.', 'You switch off the power and lock the door. You throw the key into the water. It does not help, but it had to be done.'],
    family: ['Put money through the parents\' letter box.', 'You hear a dog bark and walk away too fast. For the first time you know what that street looked like.'],
    silent: ['Delete the number.', 'Next Tuesday you look at the door all the same.'] } },
  trap_found: { t: 'The second key', d: '{{p}} puts a key on the table that fits nothing in the house. "I followed you," {{p_he}} says. "I have seen who goes in there." Silence. "And how they come out."', c: {
    truth: ['Tell everything.', '{{p}} says nothing for a long time. Then {{p_he}} slides the key back. "I never want to know again what that is for."', '{{p}} hears you out, stands up and leaves the room. That evening you eat alone.'],
    lie: ['"It is a storage place."', '"Okay," says {{p}}. That is what it sounds like when someone stops asking.'],
    stop: ['"Then I will stop."', '{{p}} drives along when you pull the door shut for the last time. On the way back you both sing softly with the radio.'] } },
  trap_taste: { t: 'The last bit', d: 'It is late and everyone has gone home. There is still a little left on the table. Nobody counts that. You have been tired for three nights.', c: {
    no: ['Turn off the light and go.', 'Outside it smells of rain. You did not know you could be so relieved about nothing.'],
    once: ['Just once.', 'For three hours everything is easy. Then it is morning, and you make a joke about it. It stays at that one time. Almost.', 'For three hours everything is easy. After that nothing is easy without it.'],
    rule: ['Put a rule on the wall: whoever tastes, leaves.', 'You write it in thick marker. You know very well who it is for.'] } },
  trap_cook: { t: 'The cook has a mother', d: 'Your cook drinks too much and talks too loudly. Yesterday in a bar in {{hometown}} he told a stranger what he does for a living. "My mother thinks I work in a bakery," he says.', c: {
    pay: ['Give him enough to keep quiet.', 'He does not count it. The next day he brings you a cake. He really can bake.'],
    scare: ['Give him a fright.', 'You say almost nothing. You only mention his mother\'s street. You hear yourself, and it is not a pleasant sound.', 'He laughs too loudly. Later that week you see him step out of a car that is too clean.'],
    send: ['Send him home, with a course paid for.', '"A real bakery?" he asks. You pay for the first year.'] } },
  trap_neighbour: { t: 'The woman across the street', d: 'She has a little notebook. In it she writes number plates, with times, in very neat handwriting. "Busy over there, isn\'t it," she says across the hedge.', c: {
    soup: ['Carry her shopping.', 'She talks about her husband for two hours. At the end she gives you a pan of soup. The notebook is out with the old newspapers.', 'She thanks you kindly. She also writes down your shoe size.'],
    pay: ['An envelope in her letter box.', 'Nobody ever mentions the envelope. The new garden fence, on the other hand.'],
    move: ['Move to another city.', 'In one night everything is gone, even the curtains. In the new street nobody has a notebook yet.'] } },
  rip_plan: { t: 'The house of {{rival}}', d: '{{city}}, a street where every curtain is closed except one. This is where {{rival}} makes its money. A boy on the pavement is pretending to look at his phone.', c: {
    watch: ['Keep watching for a week.', 'You now know when the boy goes for pizza. Everyone has a weak spot, and his comes with anchovies.'],
    crew: ['Bring your own people.', 'Four cars, eight people, one plan. Everybody wants a share, but nobody has to do it alone.'],
    now: ['Go in right now.', 'You pull up your hood. Your heart is already there.'],
    off: ['Turn around.', 'You buy a sandwich on the motorway. It tastes better than you expected.'] } },
  rip_go: { t: 'Their door', d: '{{city}}, a quarter to four. Behind the door there is music, and someone is laughing. Now you are the one who does not knock.', c: {
    in: ['Go in.', '"Get down!" It works better than you thought. A boy of about seventeen starts to cry, and you tell him to go home.', 'The music stops. Too quickly. They were waiting for you.'],
    off: ['No, after all.', 'Your hand was already in the air. You can still hear someone laughing as you walk away.'] } },
  rip_loot: { t: 'What they had', d: 'A sports bag full of money, and a room full of something you sell too. Together it is worth {{amt}}. You have two minutes and two hands.', c: {
    money: ['Take it all and sell it right away.', 'The car sits low on its back wheels. Nobody talks until {{hometown}}.'],
    stock: ['Take the money, move the rest to your own house.', 'Your own store room is suddenly full. It smells of somebody else.'],
    burn: ['Take the money, dump the rest in the canal.', 'The water foams for a moment. That night a few people in {{city}} go to sleep earlier. {{rival}} does not.'] } },
  rip_trouble: { t: 'There were more of them', d: 'The lights come on. Six of them, maybe seven. The one from {{rival}} with the ring nods at you as if you had an appointment.', c: {
    run: ['Back through the door.', 'A fence, a trampoline, a garden gnome. You run until you no longer know which neighbourhood you are in.', 'You reach the door. So does everyone else.'],
    fight: ['Like this, then.', 'Later you cannot say how. You only know that they are on the ground, and that your hand will no longer close.', 'You hit one of them. The others can count.'],
    sirens: ['Call 112 yourself, out loud.', '"Yes, a break-in, six men, hurry." Everyone looks at each other. Then everyone runs.', 'They are quicker than you thought. And you are the only one still standing in the street.'] } },
  x_trap: { t: 'Closed curtains', d: 'An empty house in {{town}}. The last owner has forgotten he owns it. "You could start something here," someone says. "Or you take it from {{rival}}. They are around the corner."', c: {
    self: ['Set it up yourself, and do the cooking.', 'You smell of it for weeks. But every Friday there is a pile on the table, and it is yours.', 'A flash, and then smoke everywhere. You stand outside in your socks, looking at your own windows.'],
    cook: ['Find a cook and pay a lookout.', 'You hardly ever have to be there. That is safe, as long as everybody keeps quiet.'],
    rip: ['Hit {{rival}} instead.', 'You look at the empty house one more time. Then you walk around the corner.'],
    no: ['Give back the key.', '"Shame," he says. You cycle home and leave your curtains open.'] } },
};
