// All lesson text lives here. The app and the audio generator both read this file.
// Questions: q = question, c = choices (the FIRST one is correct; the app shuffles them),
// p = a picture for each choice, why = short note shown to the grown-up after a miss,
// s = the skill it practices (see SKILLS), which is how the report finds strong and weak points.
const SKILLS = {
  an: 'a and an', be: 'am, is, are', my: 'my, you, me', ask: 'Question words', short: 'Short answers (Yes, I do)',
  verb: 'Action words', form: 'Verb endings (likes, goes)', ing: 'Happening now (-ing)', place: 'Places (in, on, under)',
  time: 'Time, days, months', num: 'Numbers and age', color: 'Colors', who: 'Who did it?', what: 'What is it? What happens?', word: 'Vocabulary'
};
const LESSONS = [
{
  id: 1, title: 'Hello, Kip!', buddy: 'luna',
  goals: ['Say your name and age', 'Use a and an', 'Colors'],
  tip: 'Say "an" before a, e, i, o, u: an egg, an apple.',
  words: [['an egg','egg'],['an apple','red-apple'],['an orange','tangerine'],['an umbrella','umbrella'],['a hat','top-hat'],['a ball','soccer-ball'],['a tree','deciduous-tree'],['a cat','cat']],
  choose: [
    {s:'an', q:'Look! It is ___ egg.', c:['an','a','two'], pic:'egg', why:'"Egg" starts with e, so we say an egg.'},
    {s:'an', q:'This is ___ hat.', c:['a','an','am'], pic:'top-hat', why:'"Hat" starts with h, so we say a hat.'},
    {s:'my', a:'What is your name?', q:'___ name is Kip.', c:['My','I','Me'], why:'My goes before a thing: my name, my hat.'},
    {s:'be', q:'I ___ five years old.', c:['am','is','are'], why:'I am. You are. He is.'},
    {s:'ask', a:'How ___ are you?', q:"I'm five.", c:['old','many','name'], why:'"How old" asks about age.'}
  ],
  read: { title: "Kip's Egg", parts: [
    {t:['This is Kip.','He is a green dinosaur.','He is five.'], scene:'r1a', qs:[
      {s:'num', q:'How old is Kip?', c:['Five','Four','Six'], p:['keycap-5','keycap-4','keycap-6']}]},
    {t:['Kip has an egg.','It is a big egg.','It is under a tree.'], scene:'r1b', qs:[
      {s:'what', q:'What does Kip have?', c:['An egg','A hat','An apple'], p:['egg','top-hat','red-apple']}]},
    {t:['Crack! Crack!','It is a baby dinosaur!','Her name is Dot.'], scene:'r1c', qs:[
      {s:'what', q:'What is in the egg?', c:['A baby dinosaur','A cat','A bird'], p:['dino:dot','cat','bird']},
      {s:'what', q:"What is the baby's name?", c:['Dot','Kip','Luna'], p:['dino:dot','dino:kip','dino:luna']}]}
  ]},
  listen: { title: 'Kip Meets Luna', scenes: [
    {scene:'l1a', s:[['n','It is a sunny day. Kip is in the park. He has a red ball.'],['n','He sees a new dinosaur. She is very tall. She is purple.']]},
    {scene:'l1b', s:[['kip','Hello! My name is Kip. What is your name?'],['luna','Hi, Kip. My name is Luna.'],['kip','How old are you, Luna?'],['luna','I am six years old.'],['kip','I am five.']]},
    {scene:'l1c', s:[['n','Luna looks at a tree. There is an orange in the tree. It is very high.'],['kip','I like oranges. But I am small.'],['luna','I am tall. I can help you!'],['n','Luna gets the orange. She gives it to Kip.']]},
    {scene:'l1d', s:[['kip','Thank you, Luna!'],['luna',"You're welcome. Is that your ball?"],['kip',"Yes, it is. Let's play!"],['n','Kip and Luna play ball in the park. Now they are good friends.']]}
  ], qs: [
    {s:'color', q:"What color is Kip's ball?", c:['Red','Blue','Yellow'], p:['red-circle','blue-circle','yellow-circle']},
    {s:'num', q:'How old is Luna?', c:['Six','Five','Seven'], p:['keycap-6','keycap-5','keycap-7']},
    {s:'what', q:'What is in the tree?', c:['An orange','An apple','An egg'], p:['tangerine','red-apple','egg']},
    {s:'who', q:'Who gets the orange from the tree?', c:['Luna','Kip','Dot'], p:['dino:luna','dino:kip','dino:dot']},
    {s:'what', q:'What do Kip and Luna do?', c:['They play ball.','They read books.','They eat pizza.'], p:['soccer-ball','books','pizza']}
  ]}
},
{
  id: 2, title: 'Yummy, Yummy!', buddy: 'toby',
  goals: ['Food and drink words', "I like, I don't like", 'Do you like...?'],
  tip: 'I like fish. Toby likes fish. Add s for he and she.',
  words: [['bread','bread'],['milk','glass-of-milk'],['rice','cooked-rice'],['fish','fish'],['a banana','banana'],['pizza','pizza'],['juice','beverage-box'],['cake','shortcake']],
  choose: [
    {s:'verb', q:'I ___ milk every day.', c:['drink','eat','read'], pic:'glass-of-milk', why:'We drink milk. We eat bread.'},
    {s:'short', a:'Do you like pizza?', q:'Yes, I ___.', c:['do','am','is'], pic:'pizza', why:'"Do you...?" gets the answer "Yes, I do."'},
    {s:'word', a:'What do you eat for breakfast?', q:'I eat ___.', c:['bread','shoes','books'], why:'Bread is the only food here.'},
    {s:'form', q:'Toby ___ fish.', c:['likes','like','liking'], pic:'fish', why:'He likes. She likes. I like.'},
    {s:'an', q:'Do you want ___ orange?', c:['an','a','two'], pic:'tangerine', why:'"Orange" starts with o, so we say an orange.'}
  ],
  read: { title: "Toby's Lunch", parts: [
    {t:['This is Toby.','He has three horns.','He is very hungry.'], scene:'r2a', qs:[
      {s:'num', q:'How many horns does Toby have?', c:['Three','Two','One'], p:['keycap-3','keycap-2','keycap-1']}]},
    {t:['Toby likes rice.','He likes fish, too.','He does not like milk.'], scene:'r2b', qs:[
      {s:'what', q:'What does Toby like?', c:['Rice and fish','Milk','Cake'], p:['cooked-rice','glass-of-milk','shortcake']},
      {s:'short', q:'Does Toby like milk?', c:["No, he doesn't.",'Yes, he does.','Yes, he is.']}]},
    {t:['Toby eats lunch at school.','He drinks water.','Then he eats a banana.'], scene:'r2c', qs:[
      {s:'what', q:'What does Toby drink?', c:['Water','Milk','Juice'], p:['droplet','glass-of-milk','beverage-box']}]}
  ]},
  listen: { title: 'The Big Picnic', scenes: [
    {scene:'l2a', s:[['n','It is Saturday. Kip, Luna and Toby go to the river. They have a picnic.'],['n','Kip has sandwiches. Luna has bananas. Toby has a very big bag.']]},
    {scene:'l2b', s:[['kip','Toby, what is in your bag?'],['toby',"It's a cake! It's a chocolate cake."],['kip','Wow! I like chocolate cake.'],['luna',"I don't like chocolate. I like fruit."],['toby',"That's OK, Luna. You can have the bananas."]]},
    {scene:'l2c', s:[['n','The friends sit under a big tree. They eat sandwiches. They drink apple juice.'],['n','Then Toby looks for his cake. Where is it?'],['toby','Oh no! My cake!']]},
    {scene:'l2d', s:[['n','A little bird is on the table. There is chocolate on its face.'],['dot','Yum, yum, yum!'],['n','Kip laughs. Luna laughs. Toby laughs, too.'],['toby',"It's OK, little bird. You can eat with us."]]}
  ], qs: [
    {s:'time', q:'What day is it?', c:['Saturday','Sunday','Monday']},
    {s:'what', q:"What is in Toby's bag?", c:['A cake','A ball','A pizza'], p:['shortcake','soccer-ball','pizza']},
    {s:'what', q:'What does Luna like?', c:['Fruit','Chocolate','Fish'], p:['banana','chocolate-bar','fish']},
    {s:'what', q:'What do the friends drink?', c:['Apple juice','Milk','Water'], p:['beverage-box','glass-of-milk','droplet']},
    {s:'who', q:'Who eats the cake?', c:['A bird','Kip','A cat'], p:['bird','dino:kip','cat']}
  ]}
},
{
  id: 3, title: 'A Busy Day', buddy: 'bo',
  goals: ['Tell the time', 'Things you do every day', 'He goes, she eats'],
  tip: 'We say "at" with a time: at seven, at eight.',
  words: [['get up','alarm-clock'],['brush my teeth','toothbrush'],['go to school','school'],['read a book','open-book'],['play soccer','soccer-ball'],['eat dinner','fork-and-knife-with-plate'],['take a bath','bathtub'],['go to bed','bed']],
  choose: [
    {s:'time', q:'I get up ___ seven.', c:['at','on','in'], pic:'seven-oclock', why:'We say "at" with a time.'},
    {s:'time', a:'What ___ is it?', q:"It's eight o'clock.", c:['time','day','color'], pic:'eight-oclock', why:'Eight o\'clock is a time.'},
    {s:'verb', q:'I ___ my teeth every morning.', c:['brush','read','drink'], pic:'toothbrush', why:'We brush our teeth.'},
    {s:'form', q:'Luna ___ to school by bus.', c:['goes','go','going'], pic:'bus', why:'I go. Luna goes.'},
    {s:'word', q:"Good ___, Mom. I'm going to bed.", c:['night','morning','afternoon'], pic:'bed', why:'We say "Good night" at bedtime.'}
  ],
  read: { title: 'Bo Goes to School', parts: [
    {t:['This is Bo.','He gets up at six.','He eats eggs and bread.'], scene:'r3a', qs:[
      {s:'time', q:'What time does Bo get up?', c:['At six','At seven','At eight'], p:['six-oclock','seven-oclock','eight-oclock']}]},
    {t:['Bo walks to school.','He walks with Luna.','They like music.'], scene:'r3b', qs:[
      {s:'what', q:'How does Bo go to school?', c:['He walks.','He takes a bus.','He rides a bike.'], p:['paw-prints','bus','bicycle']},
      {s:'who', q:'Who goes with Bo?', c:['Luna','Toby','Kip'], p:['dino:luna','dino:toby','dino:kip']}]},
    {t:['At night, Bo takes a bath.','Then he reads a book.','He goes to bed at eight.'], scene:'r3c', qs:[
      {s:'what', q:'What does Bo do at night?', c:['He reads a book.','He plays soccer.','He goes to school.'], p:['open-book','soccer-ball','school']}]}
  ]},
  listen: { title: 'Kip Is Late!', scenes: [
    {scene:'l3a', s:[['n','It is Monday morning. Kip is in bed. He is sleeping.'],['mom',"Kip! Get up! It's eight o'clock!"],['kip',"Eight o'clock? Oh no! I'm late for school!"]]},
    {scene:'l3b', s:[['n','Kip jumps out of bed. He washes his face. He brushes his teeth.'],['n','He puts on a blue hat and one yellow shoe.'],['kip',"Where is my other shoe? Oh, here it is! It's under the bed."]]},
    {scene:'l3c', s:[['n','Kip eats an egg very fast. Then he runs to school. He runs and runs.'],['n','But the school is very quiet. There are no students. There is only Mr. Green, the teacher.']]},
    {scene:'l3d', s:[['kip','Good morning, Mr. Green. Where is everyone?'],['green',"Good morning, Kip. There is no school today. It's a holiday!"],['n','Kip laughs.'],['kip','Then I can play soccer!'],['green','Good idea. I can play, too!']]}
  ], qs: [
    {s:'time', q:'What time does Kip get up?', c:["At eight o'clock","At seven o'clock","At nine o'clock"], p:['eight-oclock','seven-oclock','nine-oclock']},
    {s:'color', q:"What color is Kip's hat?", c:['Blue','Yellow','Red'], p:['blue-circle','yellow-circle','red-circle']},
    {s:'place', q:"Where is Kip's shoe?", c:['Under the bed','On the chair','In the bag'], p:['bed','chair','backpack']},
    {s:'what', q:'What does Kip eat?', c:['An egg','A banana','Bread'], p:['egg','banana','bread']},
    {s:'what', q:'What can Kip do today?', c:['Play soccer','Go to class','Ride a bus'], p:['soccer-ball','school','bus']}
  ]}
},
{
  id: 4, title: 'Where Is Dot?', buddy: 'dot',
  goals: ['In, on, under, by', "I can, I can't", 'Where is...?'],
  tip: 'Put a toy in, on, under and by a box. Ask "Where is it?"',
  words: [['in the box','pos:in'],['on the box','pos:on'],['under the chair','pos:under'],['by the tree','pos:by'],['a chair','chair'],['a bag','backpack'],['a window','window'],['a door','door']],
  choose: [
    {s:'place', q:'The cat is ___ the chair.', c:['under','on','in'], pic:'pos:catunder', why:'The chair is up. The cat is down: under.'},
    {s:'place', q:'The ball is ___ the box.', c:['in','under','on'], pic:'pos:ballin', why:'The box is around the ball: in.'},
    {s:'ask', a:'___ is my bag?', q:"It's on the bed.", c:['Where','Who','When'], why:'"Where" asks about a place.'},
    {s:'short', a:'Can you swim?', q:'No, I ___.', c:["can't","don't","isn't"], why:'"Can you...?" gets the answer "Yes, I can" or "No, I can\'t."'},
    {s:'form', q:'Birds can ___.', c:['fly','flies','flying'], pic:'bird', why:'After "can" the word does not change.'}
  ],
  read: { title: 'Dot Can Hide', parts: [
    {t:['Dot is small.','She likes to hide.','Can you see Dot?'], scene:'r4a', qs:[
      {s:'what', q:'What does Dot like to do?', c:['Hide','Swim','Sing'], p:['see-no-evil-monkey','water-wave','microphone']}]},
    {t:['Kip looks in the box.','He sees a ball.','He looks under the bed.','He sees a sock.'], scene:'r4b', qs:[
      {s:'what', q:'What is in the box?', c:['A ball','A sock','Dot'], p:['soccer-ball','socks','dino:dot']},
      {s:'what', q:'What is under the bed?', c:['A sock','A ball','A cat'], p:['socks','soccer-ball','cat']}]},
    {t:['Look at the chair!','Is it a big hat?','No, it is Dot!'], scene:'r4c', qs:[
      {s:'place', q:'Where is Dot?', c:['On the chair','In the box','Under the bed'], p:['chair','package','bed']}]}
  ]},
  listen: { title: 'The Dark Cave', scenes: [
    {scene:'l4a', s:[['n','It is Sunday afternoon. Luna, Bo and Dot are walking home. Oh no! It is raining.'],['luna',"I'm wet. I don't have an umbrella."],['bo','Look! There is a cave. We can go in there.']]},
    {scene:'l4b', s:[['n','The cave is dark and cold. The friends sit on a big rock.'],['dot',"Bo, I can't see!"],['bo',"It's OK, Dot. I have a light in my bag."],['n','Click! Now they can see.']]},
    {scene:'l4c', s:[['n','There are pictures on the wall! There is a fish, a bird, and a big red dinosaur.'],['dot','Wow! I like the dinosaur!'],['n','Then they hear something. Tap, tap, tap.'],['luna','Who is it?']]},
    {scene:'l4d', s:[['n','It is Kip! He has four umbrellas.'],['kip',"Hello! Let's go home. My mom has hot soup for us."],['n','Dot is very happy. The friends walk home in the rain.']]}
  ], qs: [
    {s:'what', q:'How is the weather?', c:["It's rainy.","It's sunny.","It's snowy."], p:['cloud-with-rain','sun','snowflake']},
    {s:'what', q:"What is in Bo's bag?", c:['A light','A book','An umbrella'], p:['flashlight','open-book','umbrella']},
    {s:'color', q:'What color is the dinosaur on the wall?', c:['Red','Blue','Green'], p:['red-circle','blue-circle','green-circle']},
    {s:'num', q:'How many umbrellas does Kip have?', c:['Four','Two','Three'], p:['keycap-4','keycap-2','keycap-3']},
    {s:'what', q:"What can they eat at Kip's house?", c:['Soup','Pizza','Cake'], p:['pot-of-food','pizza','shortcake']}
  ]}
},
{
  id: 5, title: 'Party and Race Day', buddy: 'zuzu',
  goals: ['What are you doing?', 'How many?', 'Remember lessons 1 to 4'],
  tip: 'Right now: I am running. Luna is singing. Add ing.',
  words: [['a present','wrapped-gift'],['a balloon','balloon'],['a birthday cake','birthday-cake'],['a guitar','guitar'],['sing','microphone'],['run','running-shoe'],['first','1st-place-medal'],['a cup','trophy']],
  choose: [
    {s:'ing', q:'Look! Luna is ___.', c:['singing','sings','sing'], pic:'microphone', why:'Right now: she is singing.'},
    {s:'ask', a:'How ___ balloons do you have?', q:'I have ten.', c:['many','old','time'], pic:'balloon', why:'"How many" asks for a number.'},
    {s:'time', a:'When is your birthday?', q:"It's in ___.", c:['May','Monday','seven'], pic:'birthday-cake', why:'We say "in" with a month.'},
    {s:'my', q:'This present is for ___.', c:['you','he','I'], pic:'wrapped-gift', why:'For you, for him, for me.'},
    {s:'ing', a:'What are you doing?', q:"I'm ___ a cake.", c:['making','make','makes'], why:"Right now: I'm making."}
  ],
  read: { title: "Dot's Birthday", parts: [
    {t:['Today is May 5.','It is a big day for Dot.','She is one!'], scene:'r5a', qs:[
      {s:'num', q:'How old is Dot?', c:['One','Five','Two'], p:['keycap-1','keycap-5','keycap-2']}]},
    {t:['Toby is making a cake.','Luna is singing.','Bo is playing the guitar.'], scene:'r5b', qs:[
      {s:'who', q:'Who is making a cake?', c:['Toby','Luna','Bo'], p:['dino:toby','dino:luna','dino:bo']},
      {s:'what', q:'What is Bo doing?', c:['Playing the guitar','Singing','Making a cake'], p:['guitar','microphone','birthday-cake']}]},
    {t:['Kip has a present for Dot.','Dot opens the box.','It is an umbrella!'], scene:'r5c', qs:[
      {s:'what', q:'What is the present?', c:['An umbrella','A hat','A ball'], p:['umbrella','top-hat','soccer-ball']}]}
  ]},
  listen: { title: 'The Big Race', scenes: [
    {scene:'l5a', s:[['n','It is Sports Day. The sky is blue. Many dinosaurs are in the park.'],['green',"Good morning, everyone! The race starts at ten o'clock. Are you ready?"],['kip','Yes, we are!']]},
    {scene:'l5b', s:[['n','Kip is number three. Toby is number seven.'],['toby',"I'm strong, but I can't run fast."],['kip',"That's OK, Toby. Let's have fun!"]]},
    {scene:'l5c', s:[['green','Ready? Go!'],['n','Kip is running very fast. Luna is running, too. Dot is jumping.'],['dot','Go, Kip! Go, Kip!'],['n','But look! Toby falls down. His leg hurts.']]},
    {scene:'l5d', s:[['n','Kip stops. He runs back to Toby.'],['kip','Are you OK? Take my hand.'],['n','Kip and Toby walk together. They are last.']]},
    {scene:'l5e', s:[['n','Luna is first! She gets a gold cup. She looks at Kip and smiles.'],['luna','Kip, this cup is for you. You are a good friend.']]}
  ], qs: [
    {s:'time', q:'What time does the race start?', c:["At ten o'clock","At nine o'clock","At eleven o'clock"], p:['ten-oclock','nine-oclock','eleven-oclock']},
    {s:'num', q:"What is Kip's number?", c:['Three','Five','Seven'], p:['keycap-3','keycap-5','keycap-7']},
    {s:'who', q:'Who falls down?', c:['Toby','Luna','Dot'], p:['dino:toby','dino:luna','dino:dot']},
    {s:'what', q:'What does Kip do?', c:['He helps Toby.','He goes home.','He eats lunch.'], p:['handshake','house','sandwich']},
    {s:'who', q:'Who is first?', c:['Luna','Kip','Toby'], p:['dino:luna','dino:kip','dino:toby']}
  ]}
}];

const PRAISE = ['Great job!', "Yes! That's right!", 'Well done!', 'Wow! You got it!'];
const NUDGE = 'Good try. Try again!';
const slug = s => s.toLowerCase().replace(/['’.,!?]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fill = (s, w) => s.replace('___', w);

// Every recorded clip: [file name, [[voice, text], ...]]. "___" becomes a soft chime.
function allClips() {
  const out = new Map(), add = (id, segs) => out.set(id, segs);
  PRAISE.forEach((t, i) => add('praise-' + i, [['n', t]]));
  add('nudge', [['n', NUDGE]]);
  for (const L of LESSONS) {
    const p = 'l' + L.id;
    for (const [w] of L.words) add('w-' + slug(w), [['n', w]]);
    L.choose.forEach((x, i) => {
      const d = f => [...(x.a ? [['toby', f(x.a)]] : []), [x.a ? 'kip' : 'n', f(x.q)]];
      add(`${p}-c${i}-q`, d(s => s));
      add(`${p}-c${i}-full`, d(s => fill(s, x.c[0])));
      x.c.forEach(c => add('w-' + slug(c), [['n', c]]));
    });
    L.read.parts.forEach((r, i) => {
      r.t.forEach((t, j) => add(`${p}-r${i}-s${j}`, [['n', t]]));
      r.qs.forEach((x, j) => { add(`${p}-r${i}-q${j}`, [['n', x.q]]); x.c.forEach(c => add('w-' + slug(c), [['n', c]])); });
    });
    L.listen.scenes.forEach((s, i) => add(`${p}-story${i}`, s.s));
    L.listen.qs.forEach((x, i) => { add(`${p}-l-q${i}`, [['n', x.q]]); x.c.forEach(c => add('w-' + slug(c), [['n', c]])); });
  }
  return [...out];
}
// Every question by its key: what it asks, which part it is in and which skill it practices.
function allQuestions() {
  const out = new Map();
  for (const L of LESSONS) {
    const p = `l${L.id}-`;
    L.words.forEach(([w]) => out.set(`${p}w-${slug(w)}`, { L, part: 'Words', skill: 'word', text: `Find "${w}"`, right: w }));
    const add = (k, part, x) => out.set(p + k, { L, part, skill: x.s, text: ((x.a ? x.a + ' / ' : '') + x.q).replace('___', '____'), right: x.c[0], why: x.why });
    L.choose.forEach((x, i) => add(`c${i}`, 'Choose', x));
    L.read.parts.forEach((r, i) => r.qs.forEach((x, j) => add(`r${i}-q${j}`, 'Read', x)));
    L.listen.qs.forEach((x, i) => add(`l-q${i}`, 'Listen', x));
  }
  return out;
}
if (typeof module !== 'undefined') module.exports = { LESSONS, SKILLS, allClips, allQuestions, slug };
