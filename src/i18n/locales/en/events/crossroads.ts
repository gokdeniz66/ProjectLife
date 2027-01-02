import type { EventTexts } from '../../../types';

export const crossroads: EventTexts = {
  x_path: { t: 'Three doors', d: 'Half past four, the bell. On the left the library, its lights still on. On the right your friends, already shouting. And across the street, leaning on a car without plates, someone who knows your name.', c: {
    books: ['To the library.', 'You stay until closing time. And the next day too. After a month they have your chair ready.'],
    people: ['To your friends.', 'You do nothing special together, for hours. Later you will know that this was the special part.'],
    street: ['Cross the street.', 'You are given a phone and an envelope. "No questions," he says. You ask none. From now on you belong somewhere.'] } },
  x_work: { t: 'Monday morning', d: 'The city goes to work and you watch it from behind the window. There are two vacancies on your screen. One is {{job}}, for {{amt}} a year. The other can start tomorrow.', c: {
    aim: ['Apply for the first: {{job}}.', 'Three interviews, one shirt. Then a phone call: it is you.', 'They choose someone else. That Monday you are filling shelves in a shop, and that is work too.'],
    sure: ['Start tomorrow.', 'At six you are at the door. Someone hands you an apron, a key and a cup of coffee.'],
    school: ['Go back to school.', 'You are in a classroom again, with a new pen. You are not the oldest. Almost.'],
    none: ['Open the window and wait a little longer.', 'The days grow long and belong to you. You leave the post where it is.'] } },
  x_crew: { t: 'The back room', d: 'The shutters are down. {{gang}} sits around the table, and there is a chair free for you. "So," someone says. "What will it be?"', c: {
    job: ['One big job.', 'A map is rolled out. Everyone leans in, you first.'],
    trade: ['Something steady: {{racket}}.', 'The money now comes every month, in bags. You sleep a little less.'],
    chair: ['Take the chair at the head of the table.', 'You sit down. Nobody says a word about it. That is how fast it can go.', 'The chair was not free. You wake up in a car park, with a broken rib and a clear answer.'],
    out: ['Say that you want to stop.', 'It goes quiet. Someone turns off the radio.'] } },
  x_love: { t: 'The last train', d: 'Delays, platform seven. Next to you sits {{n}}, with a book you have read too. The train finally pulls in. Neither of you gets up.', c: {
    stay: ['Stay seated.', 'You miss it, and the next one too. At three in the morning you share a bag of crisps from the machine. After that you share almost everything.', 'You talk until it gets light. Then someone comes to pick {{n_him}} up, with a kiss.'],
    number: ['Write your number in the book.', 'Three weeks of nothing. Then a message: "Page 212. I just got to you."', 'You never hear a thing. Perhaps {{n_he}} reads slowly.'],
    train: ['Take the train.', 'You wave through the window. {{hometown}} slides past and you are not unhappy.'] } },
  x_family: { t: 'Sunday, half past ten', d: 'Rain on the window, two cups of coffee. {{p}} puts the newspaper down and looks at you. "Where are we actually going, you and I?"', c: {
    ring: ['Get the ring that has been in your coat for weeks.', '{{p}} laughs, cries and says yes, in that order.', '"Not like this," {{p}} says softly. "Not because I asked." The ring goes back in your coat.'],
    child: ['"Three of us, or more."', 'In spring there is a black and white photo on the fridge, with a dot in it.', 'It does not happen that winter. You talk about it in the evenings, with the light off.'],
    us: ['"Nowhere. It is good here."', '{{p}} pours more coffee. The rain stops and neither of you notices.'] } },
  x_money: { t: 'More than enough', d: 'You look twice at the amount in your account. For the first time it is more than you need. There is {{amt}} to do something with.', c: {
    home: ['A home of your own: {{home}}.', 'The key is heavier than you thought. You eat on the floor that first evening, between the boxes.'],
    market: ['Invest {{amt}}.', 'One click and it is gone. Or rather: it has gone to work.'],
    shop: ['Start your own business.', 'Your name is on the front. Four customers come on the first day. You still know their names.'],
    trip: ['A long journey, while you still can.', 'Three months, eleven countries, one backpack. You come home tanned and broke, and you would do it again tomorrow.'] } },
};
