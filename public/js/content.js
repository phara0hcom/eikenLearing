// All lesson text lives here. The app and the audio generator both read this file.
// Questions: q = question, c = choices (three or four; the FIRST one is correct; the app shuffles them),
// p = a picture for each choice, why = short note shown to the grown-up after a miss,
// s = the skill it practices (see SKILLS), which is how the report finds strong and weak points.
const SKILLS = {
  an: 'a and an', be: 'am, is, are', my: 'my, you, me', ask: 'Question words', short: 'Short answers (Yes, I do)',
  verb: 'Action words', form: 'Verb endings (likes, goes)', ing: 'Happening now (-ing)', place: 'Places (in, on, under)',
  time: 'Time, days, months', num: 'Numbers and age', color: 'Colors', who: 'Who did it?', what: 'What is it? What happens?', word: 'Vocabulary',
  readw: 'Reading a word alone', many: 'One or many (glove, gloves)'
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
},
// ---- Lessons 6 to 10: 12 words, 4 choices, longer texts, and a story at the end to read alone ----
{
  id: 6, title: 'A Day in Town', buddy: 'finn',
  goals: ['Places in town', 'Where? Who? How many?', 'I go, he goes'],
  tip: 'Play "Where is it?" on a walk: Where is the bank? It is by the station.',
  words: [['a station','station'],['a hospital','hospital'],['a bank','bank'],['a store','convenience-store'],['a castle','castle'],['a park','national-park'],['a bridge','bridge-at-night'],['a taxi','taxi'],['a train','locomotive'],['a bike','bicycle'],['a map','world-map'],['a ticket','ticket']],
  choose: [
    {s:'ask', a:'___ is the station?', q:"It's by the park.", c:['Where','Who','When','How many'], pic:'station', why:'"Where" asks about a place.'},
    {s:'form', q:'Kip ___ to the park every day.', c:['goes','go','going','to go'], pic:'national-park', why:'I go. Kip goes.'},
    {s:'ask', a:'How ___ tickets do you have?', q:'I have three.', c:['many','old','much','long'], pic:'ticket', why:'"How many" asks for a number of things.'},
    {s:'verb', q:'I ___ my bike to school.', c:['ride','drink','read','open'], pic:'bicycle', why:'We ride a bike.'},
    {s:'my', q:'Luna has a bike. ___ bike is yellow.', c:['Her','His','She','I'], pic:'dino:luna', why:'Luna is a girl: her bike. Kip is a boy: his bike.'},
    {s:'ask', a:'___ is that man?', q:"He's my teacher.", c:['Who','Where','When','How'], why:'"Who" asks about a person.'},
    {s:'short', a:'Is this your map?', q:'Yes, it ___.', c:['is','does','can','am'], pic:'world-map', why:'"Is this...?" gets the answer "Yes, it is."'},
    {s:'time', q:"The train comes ___ ten o'clock.", c:['at','on','in','under'], pic:'ten-oclock', why:'We say "at" with a time.'}
  ],
  read: { title: "Finn's Map", parts: [
    {t:['This is Finn.','He has a big red fin on his back.','He is new in town.','He has a map in his bag.'], scene:'r6a', qs:[
      {s:'what', q:"What is in Finn's bag?", c:['A map','A ticket','A ball','An egg'], p:['world-map','ticket','soccer-ball','egg']},
      {s:'short', q:'Is Finn new in town?', c:['Yes, he is.',"No, he isn't.",'Yes, he does.',"No, he can't."]}]},
    {t:['Finn wants to go to the park.','First, he walks by the bank.','Then, he goes over the bridge.','He sees a castle, but no park!'], scene:'r6b', qs:[
      {s:'place', q:'Where does Finn want to go?', c:['To the park','To the castle','To the bank','To the station'], p:['national-park','castle','bank','station']},
      {s:'what', q:'What does Finn see?', c:['A castle','A hospital','A train','A store'], p:['castle','hospital','locomotive','convenience-store']}]},
    {t:['Luna is on her bike.','"Where is the park?" asks Finn.','"It is behind the station," says Luna.','"Come with me!"'], scene:'r6c', qs:[
      {s:'what', q:'What does Luna have?', c:['A bike','A taxi','A map','A ticket'], p:['bicycle','taxi','world-map','ticket']},
      {s:'place', q:'Where is the park?', c:['Behind the station','Behind the bank','By the castle','On the bridge'], p:['station','bank','castle','bridge-at-night']}]}
  ]},
  listen: { title: 'The Lost Ticket', scenes: [
    {scene:'l6a', s:[['n','It is Saturday morning. Kip, Toby and Zuzu are at the station. They want to go to the zoo by train.'],['n',"The train comes at ten thirty. It is ten o'clock now."]]},
    {scene:'l6b', s:[['toby','Do you have your tickets?'],['zuzu','Yes, I do. My ticket is in my hat.'],['kip',"Oh no! Where is my ticket? It's not in my bag!"],['n','Kip looks under the chair. He looks in his shoes. There is no ticket.']]},
    {scene:'l6c', s:[['toby',"Let's go back to the store. We can look there."],['n','They run to the store. Mr. Green is there.'],['green','Good morning! Do you want some juice?'],['kip',"No, thank you. I can't find my ticket. It's yellow."]]},
    {scene:'l6d', s:[['green','Look on the floor, by the apples. Is that your ticket?'],['kip','Yes, it is! Thank you, Mr. Green!'],['zuzu','Look at the clock! Run, Kip, run!']]},
    {scene:'l6e', s:[['n','They run and run. The train is at the station. The door is open.'],['toby','We are here! Please wait for us!'],['n','They sit down on the train. Kip has his ticket in his hand.'],['kip','Now my ticket stays with me!']]}
  ], qs: [
    {s:'time', q:'What day is it?', c:['Saturday','Sunday','Friday','Monday']},
    {s:'what', q:'How do they go to the zoo?', c:['By train','By bus','By bike','By taxi'], p:['locomotive','bus','bicycle','taxi']},
    {s:'place', q:"Where is Zuzu's ticket?", c:['In her hat','In her bag','In her shoes','Under the chair'], p:['top-hat','backpack','running-shoe','chair']},
    {s:'color', q:"What color is Kip's ticket?", c:['Yellow','Red','Green','Blue'], p:['yellow-circle','red-circle','green-circle','blue-circle']},
    {s:'place', q:'Where does Kip find his ticket?', c:['At the store','At the station','At the zoo','At home'], p:['convenience-store','station','lion','house']},
    {s:'time', q:'What time does the train come?', c:['At ten thirty',"At ten o'clock",'At nine thirty',"At eleven o'clock"], p:['ten-thirty','ten-oclock','nine-thirty','eleven-oclock']}
  ]},
  story: { title: 'The Yellow Taxi', pages: [
    {scene:'s6a', t:['Pip has a yellow taxi.','She drives it every day.','"Beep, beep! Good morning, town!"']},
    {scene:'s6b', t:['A doctor gets in the taxi.','"To the hospital, please," he says.','Pip drives fast over the bridge.','"Here we are!"']},
    {scene:'s6c', t:['Next, a cat gets in.','"Where do you want to go?" asks Pip.','"Meow," says the cat.','Pip does not know that place.']},
    {scene:'s6d', t:['They drive to the bank. "No," says the cat.','They drive to the castle. "No," says the cat.','They drive to the fish store.','"Meow! Yes!" says the cat.']},
    {scene:'s6e', t:['The cat buys two big fish.','It gives one fish to Pip.','"Thank you very much!" says Pip.','It is the best lunch in town.']}
  ], qs: [
    {s:'who', q:'Who gets in the taxi first?', c:['A doctor','A cat','A teacher','A farmer']},
    {s:'place', q:'Where does the cat want to go?', c:['To the fish store','To the bank','To the castle','To the hospital']},
    {s:'num', q:'How many fish does the cat buy?', c:['Two','One','Three','Four'], p:['keycap-2','keycap-1','keycap-3','keycap-4']},
    {s:'what', q:'What does the cat give to Pip?', c:['A fish','A ticket','A map','A hat'], p:['fish','ticket','world-map','top-hat']}
  ]}
},
{
  id: 7, title: 'Snow Day', buddy: 'pip',
  goals: ['Clothes', 'What is he doing? (-ing)', 'My, his, her'],
  tip: 'When he gets dressed, ask: What are you doing? "I am putting on my socks."',
  words: [['a coat','coat'],['gloves','gloves'],['a scarf','scarf'],['boots','womans-boot'],['socks','socks'],['glasses','glasses'],['a shirt','t-shirt'],['pants','jeans'],['a dress','dress'],['a cap','billed-cap'],['a snowman','snowman-without-snow'],['a cloud','cloud']],
  choose: [
    {s:'ing', q:'Look! Dot is ___ in the snow.', c:['playing','plays','play','to play'], pic:'dino:dot', why:'Right now: she is playing.'},
    {s:'my', q:'Toby has a hat. ___ hat is red.', c:['His','Her','He','Him'], pic:'dino:toby', why:'Toby is a boy: his hat.'},
    {s:'verb', q:'It is cold. Please ___ your coat.', c:['put on','eat','drink','sing'], pic:'coat', why:'We put on clothes.'},
    {s:'short', a:'Are you cold?', q:"No, I'm ___.", c:['not',"don't","can't","isn't"], why:'"Are you...?" gets the answer "Yes, I am" or "No, I\'m not."'},
    {s:'ing', a:'What is Bo doing?', q:'He is ___ a snowman.', c:['making','makes','make','to make'], pic:'snowman-without-snow', why:'"What is he doing?" gets an answer with -ing.'},
    {s:'ask', a:'___ is the weather?', q:"It's snowy.", c:['How','Who','Where','When'], pic:'cloud-with-snow', why:'We ask "How is the weather?"'},
    {s:'many', q:'I have two ___.', c:['gloves','glove','a glove','the glove'], pic:'gloves', why:'Two or more: add s. One glove, two gloves.'},
    {s:'ing', q:'Luna is ___ a red dress today.', c:['wearing','wears','wear','to wear'], pic:'dress', why:'Today, right now: she is wearing.'}
  ],
  read: { title: "Bo's Snowman", parts: [
    {t:['It is a cold day in January.','There is snow on the trees.','Bo puts on his coat and boots.','He goes outside with Dot.'], scene:'r7a', qs:[
      {s:'time', q:'What month is it?', c:['January','March','July','June']},
      {s:'what', q:'What does Bo put on?', c:['His coat and boots','His cap and gloves','His pants and socks','His shirt and scarf']}]},
    {t:['Bo and Dot are making a snowman.','Bo is making a big ball.','Dot is making a small ball.','They use a carrot for the nose.'], scene:'r7b', qs:[
      {s:'ing', q:'What are Bo and Dot doing?', c:['Making a snowman','Eating a carrot','Playing soccer','Walking home'], p:['snowman-without-snow','carrot','soccer-ball','house']},
      {s:'what', q:'What do they use for the nose?', c:['A carrot','A banana','An apple','A ball'], p:['carrot','banana','red-apple','soccer-ball']}]},
    {t:['The snowman looks cold.','Dot gives him her red scarf.','Bo gives him his blue cap.','"Now he is happy!" says Dot.'], scene:'r7c', qs:[
      {s:'what', q:'What does Dot give the snowman?', c:['Her scarf','Her cap','Her gloves','Her coat'], p:['scarf','billed-cap','gloves','coat']},
      {s:'color', q:'What color is the cap?', c:['Blue','Red','Green','White'], p:['blue-circle','red-circle','green-circle','white-circle']}]}
  ]},
  listen: { title: 'Where Are My Gloves?', scenes: [
    {scene:'l7a', s:[['n','It is snowing today. Pip and Kip want to play outside.'],['mom',"It's very cold. Put on your coats, please!"],['kip','OK, Mom! I have my coat, my boots, and my scarf.']]},
    {scene:'l7b', s:[['pip','I have my coat and my hat. But where are my gloves?'],['kip','What color are they?'],['pip','They are pink.'],['n','They look in the box by the door. There are six socks in it, but no gloves.']]},
    {scene:'l7c', s:[['pip','Mom, are my gloves in the kitchen?'],['mom',"No, they aren't. But here is some hot milk."],['n','Pip drinks her milk and looks out of the window.'],['pip','Kip, look! Something in the snow is pink!']]},
    {scene:'l7d', s:[['n','They go outside. A small snowman is standing by the tree. He is wearing pink gloves! Little Dot is sitting next to him.'],['dot',"He is my friend. His hands are cold."],['pip','Oh, Dot! You are very kind. He can have my gloves today.']]},
    {scene:'l7e', s:[['n','Kip gives one of his gloves to Pip.'],['kip','Here you are. One for you and one for me!'],['n',"They play in the snow with Dot. They go home at four o'clock."]]}
  ], qs: [
    {s:'color', q:"What color are Pip's gloves?", c:['Pink','Blue','Yellow','Green']},
    {s:'num', q:'How many socks are in the box?', c:['Six','Two','Four','Five'], p:['keycap-6','keycap-2','keycap-4','keycap-5']},
    {s:'what', q:'What does Pip drink?', c:['Hot milk','Juice','Water','Hot soup'], p:['glass-of-milk','beverage-box','droplet','pot-of-food']},
    {s:'who', q:'Who is wearing the gloves?', c:['The snowman','Kip','Dot','Luna'], p:['snowman-without-snow','dino:kip','dino:dot','dino:luna']},
    {s:'what', q:'What does Kip give to Pip?', c:['One glove','A scarf','His hat','His boots'], p:['gloves','scarf','top-hat','womans-boot']},
    {s:'time', q:'What time do they go home?', c:["At four o'clock","At two o'clock","At five o'clock","At six o'clock"], p:['four-oclock','two-oclock','five-oclock','six-oclock']}
  ]},
  story: { title: 'The Very Big Coat', pages: [
    {scene:'s7a', t:['Dot has a new coat.',"It is Luna's old coat.",'Luna is tall, and Dot is small.','The coat is very, very long!']},
    {scene:'s7b', t:['Dot walks to the park.','The coat walks, too.','Swish, swish, swish!','It is cleaning the street.']},
    {scene:'s7c', t:['A cold bird looks at Dot.','"Can I come in?" it asks.','"Yes, you can," says Dot.','The bird jumps into the coat.']},
    {scene:'s7d', t:['A cold cat comes in, too.','Then a cold rabbit comes in.','Look at all the feet!','Now the coat is walking on twelve feet.']},
    {scene:'s7e', t:['Luna sees them and laughs.','"Is the coat too big?" she asks.','"No, it isn\'t," says Dot.','"It is just right for four friends!"']}
  ], qs: [
    {s:'who', q:'Who is tall?', c:['Luna','Dot','The cat','The bird'], p:['dino:luna','dino:dot','cat','bird']},
    {s:'place', q:'Where does Dot walk?', c:['To the park','To school','To the store','To the station']},
    {s:'what', q:'What comes into the coat first?', c:['A bird','A cat','A rabbit','A fish'], p:['bird','cat','rabbit','fish']},
    {s:'num', q:'How many feet does the coat walk on?', c:['Twelve','Two','Eight','Ten']}
  ]}
},
{
  id: 8, title: "Let's Cook!", buddy: 'sunny',
  goals: ['Food and the kitchen', 'He cooks, she washes', "He doesn't like..."],
  tip: 'In the kitchen, say what you do: I wash. I cut. I cook. Then: Dad washes. Dad cuts.',
  words: [['a spoon','spoon'],['a knife','kitchen-knife'],['a carrot','carrot'],['a potato','potato'],['a tomato','tomato'],['an onion','onion'],['cheese','cheese-wedge'],['salad','green-salad'],['salt','salt'],['cook','cooking'],['clean','broom'],['wash','soap']],
  choose: [
    {s:'form', q:'Toby ___ soup every Sunday.', c:['makes','make','making','to make'], pic:'pot-of-food', why:'I make. Toby makes.'},
    {s:'form', q:'Luna ___ like onions.', c:["doesn't","don't","isn't",'not'], pic:'onion', why:"I don't like. Luna doesn't like."},
    {s:'verb', q:'Please ___ your hands before lunch.', c:['wash','cook','read','drink'], pic:'soap', why:'We wash our hands.'},
    {s:'short', a:'Does Bo like cheese?', q:'Yes, he ___.', c:['does','do','is','can'], pic:'cheese-wedge', why:'"Does he...?" gets the answer "Yes, he does."'},
    {s:'ask', a:'___ do you want for dinner?', q:'I want pizza.', c:['What','Who','When','Where'], pic:'pizza', why:'"What" asks about a thing.'},
    {s:'many', q:'I need three ___.', c:['potatoes','potato','a potato','the potato'], pic:'potato', why:'Two or more: potatoes.'},
    {s:'verb', q:'You can ___ the bread with a knife.', c:['cut','drink','sing','wear'], pic:'kitchen-knife', why:'A knife is for cutting.'},
    {s:'an', q:'Sunny needs ___ onion.', c:['an','a','two','many'], pic:'onion', why:'"Onion" starts with o, so we say an onion.'}
  ],
  read: { title: "Sunny's Salad", parts: [
    {t:['Sunny likes to cook.','Today she is making a salad.','She washes two tomatoes and a carrot.','She does not like onions.'], scene:'r8a', qs:[
      {s:'what', q:'What is Sunny making?', c:['A salad','A pizza','Soup','A cake'], p:['green-salad','pizza','pot-of-food','shortcake']},
      {s:'what', q:'What does Sunny not like?', c:['Onions','Tomatoes','Carrots','Salad'], p:['onion','tomato','carrot','green-salad']}]},
    {t:['Sunny cuts the tomatoes.','Then she looks for the cheese.','It is not on the table.','It is not in the box.'], scene:'r8b', qs:[
      {s:'verb', q:'What does Sunny do with the tomatoes?', c:['She cuts them.','She paints them.','She reads them.','She drinks them.']},
      {s:'what', q:'What is Sunny looking for?', c:['The cheese','The knife','The carrot','The spoon'], p:['cheese-wedge','kitchen-knife','carrot','spoon']}]},
    {t:['Sunny hears a small sound.','She looks under the table.','A mouse is eating the cheese!','"OK, little mouse," says Sunny. "Here is some salad, too."'], scene:'r8c', qs:[
      {s:'place', q:'Where is the mouse?', c:['Under the table','On the table','In the box','By the door']},
      {s:'ing', q:'What is the mouse doing?', c:['Eating cheese','Cutting cheese','Sleeping','Drinking milk'], p:['cheese-wedge','kitchen-knife','zzz','glass-of-milk']}]}
  ]},
  listen: { title: 'Soup for Grandpa', scenes: [
    {scene:'l8a', s:[['n',"It is Sunday afternoon. Gus is at his grandpa's house. Grandpa is in bed. He is not well today."],['gus',"Don't worry, Grandpa. I can make soup for you!"],['grandpa','Thank you, Gus. You are very kind.']]},
    {scene:'l8b', s:[['n','Gus goes to the kitchen. He has three potatoes, two carrots, and one onion.'],['gus','First, I wash the potatoes. Then, I cut the carrots.'],['n','Next, he cuts the onion. Oh no! Gus is crying!']]},
    {scene:'l8c', s:[['grandpa','Gus, are you OK? Are you sad?'],['gus',"No, I'm not sad, Grandpa. It's the onion!"],['n','Grandpa laughs and laughs.']]},
    {scene:'l8d', s:[['n','Now the soup is hot. Gus wants to put in some salt. But look! It is not salt. It is sugar!'],['gus','Oh no! The soup is sweet!']]},
    {scene:'l8e', s:[['n','Grandpa eats the soup with a big spoon.'],['grandpa','Sweet soup! Mmm! I like it very much.'],['n',"He eats two bowls. At six o'clock, he gets out of bed."],['grandpa',"I'm fine now, Gus. Let's play cards!"]]}
  ], qs: [
    {s:'place', q:'Where is Grandpa?', c:['In bed','In the kitchen','At the hospital','At school'], p:['bed','cooking','hospital','school']},
    {s:'num', q:'How many potatoes does Gus have?', c:['Three','Two','One','Four'], p:['keycap-3','keycap-2','keycap-1','keycap-4']},
    {s:'what', q:'What makes Gus cry?', c:['The onion','The potatoes','The soup','The carrots'], p:['onion','potato','pot-of-food','carrot']},
    {s:'what', q:'What does Gus put in the soup?', c:['Sugar','Salt','Milk','Cheese']},
    {s:'what', q:'How is the soup?', c:["It's sweet.","It's cold.","It's old.","It's small."]},
    {s:'what', q:'What does Grandpa want to do?', c:['Play cards','Play soccer','Go to bed','Read a book'], p:['joker','soccer-ball','bed','open-book']}
  ]},
  story: { title: 'The Funny Pizza', pages: [
    {scene:'s8a', t:['It is Friday. It is pizza day!','Toby, Bo and Zuzu are in the kitchen.','They are making one big pizza.']},
    {scene:'s8b', t:['"I like cheese," says Toby.','He puts cheese on the pizza.','"I like bananas," says Zuzu.','She puts three bananas on it!']},
    {scene:'s8c', t:['"I like fish," says Bo.','He puts a fish on the pizza.','Now the pizza looks very funny.']},
    {scene:'s8d', t:['They cook it for ten minutes.','Ding! The pizza is hot.','They look at it. They look at it again.','Who wants to eat it?']},
    {scene:'s8e', t:['Dot comes in. She is hungry.','She eats one piece. Then she eats two more.','"Yum!" says Dot.','"I love fish and banana pizza!"']}
  ], qs: [
    {s:'time', q:'What day is it?', c:['Friday','Sunday','Monday','Saturday']},
    {s:'what', q:'What does Zuzu put on the pizza?', c:['Bananas','Cheese','A fish','Tomatoes'], p:['banana','cheese-wedge','fish','tomato']},
    {s:'time', q:'How long do they cook the pizza?', c:['For ten minutes','For two minutes','For five minutes','For twenty minutes']},
    {s:'who', q:'Who eats the pizza?', c:['Dot','Bo','Toby','Zuzu'], p:['dino:dot','dino:bo','dino:toby','dino:zuzu']}
  ]}
},
{
  id: 9, title: 'What Can You Do?', buddy: 'gus',
  goals: ['Sports and music', "Can, can't, do, does", 'He can swim'],
  tip: 'After "can" the word never changes: I can swim. He can swim. They can swim.',
  words: [['tennis','tennis'],['baseball','baseball'],['basketball','basketball'],['ski','skis'],['skate','ice-skate'],['fishing','fishing-pole'],['a piano','musical-keyboard'],['a violin','violin'],['a drum','drum'],['a kite','kite'],['a camera','camera'],['paint','artist-palette']],
  choose: [
    {s:'short', a:'Can Luna ski?', q:'No, she ___.', c:["can't","doesn't","isn't","don't"], pic:'skis', why:'"Can she...?" gets the answer "No, she can\'t."'},
    {s:'form', q:'Nova can ___ very fast.', c:['swim','swims','swimming','to swim'], pic:'water-wave', why:'After "can" the word does not change.'},
    {s:'verb', q:'I ___ the piano after school.', c:['play','ride','eat','go'], pic:'musical-keyboard', why:'We play the piano.'},
    {s:'short', a:'Do you play tennis?', q:'Yes, I ___.', c:['do','does','am','is'], pic:'tennis', why:'"Do you...?" gets the answer "Yes, I do."'},
    {s:'ing', q:'Listen! Pip is ___ the violin.', c:['playing','plays','play','to play'], pic:'violin', why:'Right now: she is playing.'},
    {s:'ask', a:'___ do you play baseball?', q:'On Sundays.', c:['When','Who','What','How many'], pic:'baseball', why:'"When" asks about a day or a time.'},
    {s:'time', q:'We play basketball ___ Friday.', c:['on','at','in','under'], pic:'basketball', why:'We say "on" with a day.'},
    {s:'form', q:"Zuzu doesn't ___ baseball.", c:['like','likes','liking','to like'], pic:'dino:zuzu', why:'After "doesn\'t" the word does not change.'}
  ],
  read: { title: "Gus Can't Dance", parts: [
    {t:['This is Gus.','He has very big feet.','He can jump high, and he can run fast.',"But he can't dance."], scene:'r9a', qs:[
      {s:'what', q:'What does Gus have?', c:['Big feet','A big hat','A long tail','Small hands']},
      {s:'verb', q:"What can't Gus do?", c:['Dance','Jump','Run','Walk']}]},
    {t:['Today is the school music show.','Pip has a violin. Kip has a piano.','"What can I play?" asks Gus.','He is a little sad.'], scene:'r9b', qs:[
      {s:'who', q:'Who has a violin?', c:['Pip','Kip','Gus','Luna'], p:['dino:pip','dino:kip','dino:gus','dino:luna']},
      {s:'what', q:'How is Gus?', c:['He is sad.','He is hungry.','He is cold.','He is late.']}]},
    {t:['Gus jumps on a big box. Boom!','He jumps again. Boom, boom, boom!','"I like that sound!" says Pip.','"You are our drum, Gus!"'], scene:'r9c', qs:[
      {s:'what', q:'What does Gus jump on?', c:['A box','A bed','A piano','A chair'], p:['package','bed','musical-keyboard','chair']},
      {s:'short', q:'Does Pip like the sound?', c:['Yes, she does.',"No, she doesn't.",'Yes, she is.',"No, she can't."]}]}
  ]},
  listen: { title: 'Zuzu Learns to Skate', scenes: [
    {scene:'l9a', s:[['n','It is December. Zuzu sees her friends on the ice. Pip is skating fast. Finn is skating, too.'],['finn','Hi, Zuzu! Can you skate?'],['zuzu',"No, I can't. I can fly, but I can't skate."]]},
    {scene:'l9b', s:[['pip','It is fun! Here, put on these skates.'],['n','The skates are white. Zuzu puts them on. She stands up. Then... bump! She falls down.'],['zuzu',"Ouch! I don't like skating."]]},
    {scene:'l9c', s:[['finn',"That's OK. Try again. Take my hand."],['n','One step, two steps, three steps... bump! They fall down together.'],['finn','Ha ha ha! My tail is cold!']]},
    {scene:'l9d', s:[['n','Zuzu tries again and again. Then Pip has an idea.'],['pip','Zuzu, open your wings!'],['n','Zuzu opens her big wings. The wind helps her. Now she is going very fast!'],['zuzu',"Look at me! I'm skating! I'm skating!"]]},
    {scene:'l9e', s:[['n',"After that, they go to Pip's house. They are cold and hungry. They eat hot noodles."],['zuzu','Can we skate again on Sunday?'],['pip','Yes, we can!']]}
  ], qs: [
    {s:'time', q:'What month is it?', c:['December','October','January','May']},
    {s:'what', q:'What can Zuzu do?', c:['She can fly.','She can ski.','She can swim.','She can drive.'], p:['dino:zuzu','skis','water-wave','taxi']},
    {s:'color', q:'What color are the skates?', c:['White','Black','Red','Blue'], p:['white-circle','black-circle','red-circle','blue-circle']},
    {s:'what', q:'What does Zuzu open?', c:['Her wings','Her bag','A door','An umbrella'], p:['dino:zuzu','backpack','door','umbrella']},
    {s:'what', q:'What do they eat?', c:['Hot noodles','Hot soup','Pizza','Cake'], p:['steaming-bowl','pot-of-food','pizza','shortcake']},
    {s:'time', q:'When do they want to skate again?', c:['On Sunday','On Monday','On Friday','On Saturday']}
  ]},
  story: { title: 'The Loud Band', pages: [
    {scene:'s9a', t:['Kip plays the drum. Boom, boom!','Pip plays the violin. Eek, eek!','Luna sings. La, la, la!','They are a band.']},
    {scene:'s9b', t:['The band is very loud.',"Mr. Green can't read his book.",'"Please stop!" he says.','"Go and play outside."']},
    {scene:'s9c', t:['The friends go to the park.','They play for the birds.','The birds fly away.','"Birds don\'t like music," says Kip.']},
    {scene:'s9d', t:['Then they go to the farm.','They play for the cows.','The cows sit down and listen.','They like it very much!']},
    {scene:'s9e', t:['The next day, the farmer comes to town.','"My cows are happy," he says.','"They give a lot of milk now."','"Please play for them every day!"']}
  ], qs: [
    {s:'what', q:'What does Pip play?', c:['The violin','The drum','The piano','The guitar'], p:['violin','drum','musical-keyboard','guitar']},
    {s:'verb', q:"What can't Mr. Green do?", c:['Read his book','Play the drum','Go outside','Sing a song']},
    {s:'verb', q:'What do the birds do?', c:['They fly away.','They sit down.','They sing.','They sleep.']},
    {s:'who', q:'Who likes the music very much?', c:['The cows','The birds','Mr. Green','The cat']}
  ]}
},
{
  id: 10, title: 'The Summer Trip', buddy: 'nova',
  goals: ['The sea and camping', 'In July, on Monday, at nine', 'Remember lessons 6 to 9'],
  tip: 'In + month, on + day, at + time: in July, on Monday, at nine.',
  words: [['a tent','tent'],['a boat','sailboat'],['a plane','airplane'],['an island','desert-island'],['a mountain','snow-capped-mountain'],['a beach','beach-with-umbrella'],['the moon','crescent-moon'],['a star','glowing-star'],['a fire','fire'],['a shell','spiral-shell'],['a crab','crab'],['a whale','spouting-whale']],
  choose: [
    {s:'time', q:'My birthday is ___ July.', c:['in','on','at','to'], pic:'birthday-cake', why:'We say "in" with a month.'},
    {s:'ask', a:'How ___ is this shell?', q:"It's 100 yen.", c:['much','many','old','long'], pic:'spiral-shell', why:'"How much" asks about money.'},
    {s:'ing', q:'Look at the sea! The whales are ___.', c:['swimming','swims','swim','to swim'], pic:'spouting-whale', why:'Right now: they are swimming.'},
    {s:'form', q:'Nova ___ in the sea.', c:['lives','live','living','to live'], pic:'dino:nova', why:'I live. Nova lives.'},
    {s:'verb', q:'I want to ___ a letter to Grandma.', c:['write','wear','eat','swim'], pic:'envelope', why:'We write a letter.'},
    {s:'short', a:'Are these your shells?', q:'No, they ___.', c:["aren't","isn't","don't","can't"], pic:'spiral-shell', why:'"Are these...?" gets the answer "No, they aren\'t."'},
    {s:'my', q:'We love this tent. It is ___ tent.', c:['our','we','us','they'], pic:'tent', why:'I: my. We: our.'},
    {s:'form', q:"Kip and Bo ___ in the tent at night.", c:['sleep','sleeps','sleeping','to sleep'], pic:'tent', why:'He sleeps. They sleep.'},
    {s:'an', q:'This is ___ old map.', c:['an','a','two','many'], pic:'world-map', why:'"Old" starts with o, so we say an old map.'}
  ],
  read: { title: "Nova's Letter", parts: [
    {t:['Dear Kip,','How are you?','I live on a small island.','It has a long white beach.'], scene:'r10a', qs:[
      {s:'who', q:'Who is this letter for?', c:['Kip','Nova','Luna','Toby'], p:['dino:kip','dino:nova','dino:luna','dino:toby']},
      {s:'place', q:'Where does Nova live?', c:['On an island','In a castle','In a town','On a mountain'], p:['desert-island','castle','house','snow-capped-mountain']}]},
    {t:['I swim in the sea every morning.','I have two friends here.','One is a crab, and one is a whale.','The crab is small, but he is strong.'], scene:'r10b', qs:[
      {s:'time', q:'When does Nova swim?', c:['Every morning','Every night','On Sundays','In July']},
      {s:'who', q:'Who is strong?', c:['The crab','The whale','Nova','Kip'], p:['crab','spouting-whale','dino:nova','dino:kip']}]},
    {t:['Please come to my island in August.','You can come by boat.','We can sleep in a tent and look at the stars.','Your friend, Nova'], scene:'r10c', qs:[
      {s:'time', q:'When can Kip go?', c:['In August','In June','In July','In October']},
      {s:'what', q:'How can Kip go to the island?', c:['By boat','By plane','By train','By bus'], p:['sailboat','airplane','locomotive','bus']}]}
  ]},
  listen: { title: 'The Light in the Sea', scenes: [
    {scene:'l10a', s:[['n',"It is August. Kip, Luna and Bo are on Nova's island. They have a big blue tent."],['nova','Welcome to my island! Are you hungry?'],['bo','Yes, we are!']]},
    {scene:'l10b', s:[['n','They make a fire on the beach. They cook corn and fish.'],['luna',"I don't eat fish. Can I have some corn, please?"],['nova','Yes, of course. Here you are.']]},
    {scene:'l10c', s:[['n',"At nine o'clock, they go to bed. But Kip can't sleep. He hears something. Splash, splash!"],['kip','Bo, get up! What is that?'],['bo',"I don't know. Let's go and look."]]},
    {scene:'l10d', s:[['n','They walk to the sea. It is very dark. Then they see a green light in the water.'],['kip','Is it a star?'],['bo',"No, it isn't. Stars are in the sky."],['n','The light comes to the beach. It is very big now.']]},
    {scene:'l10e', s:[['nova','Good evening!'],['n','It is Nova! There is a light on her tail.'],['nova','I swim at night, too. My light helps the little fish.'],['kip','Wow! You are a star, Nova. You are a star in the sea!']]}
  ], qs: [
    {s:'color', q:'What color is the tent?', c:['Blue','Green','Red','Yellow'], p:['blue-circle','green-circle','red-circle','yellow-circle']},
    {s:'what', q:'What does Luna eat?', c:['Corn','Fish','Bread','An apple'], p:['ear-of-corn','fish','bread','red-apple']},
    {s:'time', q:'What time do they go to bed?', c:["At nine o'clock","At eight o'clock","At ten o'clock","At seven o'clock"], p:['nine-oclock','eight-oclock','ten-oclock','seven-oclock']},
    {s:'what', q:'What does Kip see in the water?', c:['A light','A boat','A star','A crab'], p:['light-bulb','sailboat','glowing-star','crab']},
    {s:'place', q:"Where is Nova's light?", c:['On her tail','On her head','In her hand','In the tent']},
    {s:'who', q:"Who does Nova's light help?", c:['The little fish','The birds','The crab','Luna'], p:['fish','bird','crab','dino:luna']}
  ]},
  story: { title: 'The Shell That Sings', pages: [
    {scene:'s10a', t:['It is the last night on the island.','The friends sit by the fire.','Luna looks up at the sky.']},
    {scene:'s10b', t:['"One, two, three..." says Luna.','She is counting the stars.','"There are too many!" she says.','Everyone laughs.']},
    {scene:'s10c', t:['Bo finds a long white shell.','He puts it on his ear.','"I can hear the sea!" he says.','"The shell is singing!"']},
    {scene:'s10d', t:['Nova gives a shell to everyone.','"Listen to it at home," she says.','"Then you can hear my island."']},
    {scene:'s10e', t:['The boat comes at seven in the morning.','"Goodbye, Nova! See you next summer!"','Kip looks back at the small island.','A little green light says goodbye.']}
  ], qs: [
    {s:'ing', q:'What is Luna counting?', c:['The stars','The shells','The boats','The fish'], p:['glowing-star','spiral-shell','sailboat','fish']},
    {s:'what', q:'What does Bo find?', c:['A shell','A star','A crab','A light'], p:['spiral-shell','glowing-star','crab','light-bulb']},
    {s:'what', q:'What can Bo hear in the shell?', c:['The sea','A bird','The wind','A train']},
    {s:'time', q:'When does the boat come?', c:['In the morning','In the afternoon','In the evening','At night']}
  ]}
}];

const PRAISE = ['Great job!', "Yes! That's right!", 'Well done!', 'Wow! You got it!'];
const NUDGE = 'Good try. Try again!';
const slug = s => s.toLowerCase().replace(/['’.,!?]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fill = (s, w) => s.replace('___', w);
// Cuts a text into words and the bits between them: [['Dot', true], [' ', false], ...]
const pieces = t => t.split(/([A-Za-z]+(?:'[A-Za-z]+)*)/).map((x, i) => [x, i % 2 === 1]).filter(x => x[0]);
const wordsIn = t => pieces(t).filter(x => x[1]).map(x => x[0]);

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
    L.story?.pages.forEach((g, i) => g.t.forEach((t, j) => add(`${p}-p${i}-s${j}`, [['n', t]])));
    L.story?.qs.forEach((x, i) => { add(`${p}-s-q${i}`, [['n', x.q]]); x.c.forEach(c => add('w-' + slug(c), [['n', c]])); });
  }
  // Every single word in the stories, for a tap on it.
  for (const L of LESSONS) for (const t of [...L.listen.scenes.flatMap(s => s.s.map(x => x[1])), ...(L.story?.pages.flatMap(g => g.t) || [])])
    for (const w of wordsIn(t)) if (!out.has('w-' + slug(w))) add('w-' + slug(w), [['n', w]]);
  return [...out];
}
// Every question by its key: what it asks, which part it is in and which skill it practices.
function allQuestions() {
  const out = new Map();
  for (const L of LESSONS) {
    const p = `l${L.id}-`;
    L.words.forEach(([w]) => out.set(`${p}w-${slug(w)}`, { L, part: 'Words', skill: 'word', text: `Find "${w}"`, right: w, card: { w } }));
    if (L.story) L.words.forEach(([w]) => out.set(`${p}rw-${slug(w)}`, { L, part: 'Words', skill: 'readw', text: `Read "${w}" with no sound`, right: w, card: { w } }));
    const add = (k, part, x) => out.set(p + k, { L, part, skill: x.s, text: ((x.a ? x.a + ' / ' : '') + x.q).replace('___', '____'), right: x.c[0], why: x.why,
      card: part === 'Choose' ? { w: x.c[0], x: (x.a ? fill(x.a, x.c[0]) + ' ' : '') + fill(x.q, x.c[0]), c: p + k + '-full' } : null });
    L.choose.forEach((x, i) => add(`c${i}`, 'Choose', x));
    L.read.parts.forEach((r, i) => r.qs.forEach((x, j) => add(`r${i}-q${j}`, 'Read', x)));
    L.listen.qs.forEach((x, i) => add(`l-q${i}`, 'Listen', x));
    L.story?.qs.forEach((x, i) => add(`s-q${i}`, 'Story', x));
  }
  return out;
}
if (typeof module !== 'undefined') module.exports = { LESSONS, SKILLS, allClips, allQuestions, slug, pieces, wordsIn };
