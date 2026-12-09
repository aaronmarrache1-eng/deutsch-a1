COURSE.addChapter(10, {
  title: 'Freizeit und Gesundheit', en: 'Free time and health',
  sheet: `
## sollen (should, be supposed to)
| ich soll | wir sollen |
|---|---|
| du sollst | ihr sollt |
| er/sie/es soll | sie/Sie sollen |
{{Der Arzt sagt, ich ==soll== viel ==schlafen==.}}
## Imperative
| | bleiben | essen | schlafen | sein |
|---|---|---|---|---|
| Sie | Bleiben Sie! | Essen Sie! | Schlafen Sie! | Seien Sie! |
| du | Bleib! | Iss! | Schlaf! | Sei! |
| ihr | Bleibt! | Esst! | Schlaft! | Seid! |
>> du-form: take the du-form, drop **du** and **-(s)t**: du isst → Iss! · du schläfst → Schlaf! (a→ä change is dropped; e→i stays)
## oder / aber (word order unchanged)
{{Sie sitzen auf der Couch ==oder== sie surfen im Internet.}} · {{Früher war es anders, ==aber== heute sitzen sie nur noch auf der Couch.}}
## Prepositions
- {{bei}} + dat.: {{beim Arzt}}, {{beim Laufen}}
- {{mit}} + dat.: {{mit der Familie}}
- {{durch}} + akk.: {{durch den Park}}
`});

COURSE.addDay({
  n: 52, ch: 10, title: 'Free time & party small talk', mins: 10,
  sub: 'What people do in their free time, chatting at a party, and the words oder & aber.',
  learn: `
## Free-time activities 🛋️🚴
| | |
|---|---|
| {{auf der Couch sitzen und fernsehen}} | sit on the couch and watch TV |
| {{im Internet surfen}} | surf the internet |
| {{mit Freunden chatten}} | chat with friends |
| {{in sozialen Netzwerken kommunizieren}} | communicate on social networks |
| {{etwas mit der Familie unternehmen}} | do something with the family |
| {{nichts tun / faulenzen}} | do nothing / laze about |
| {{regelmäßig Sport treiben}} | do sport regularly |
| {{im Garten arbeiten}} | work in the garden |
| {{spazieren gehen / wandern / joggen}} | go for a walk / hike / jog |
| {{Rad fahren / Ski fahren}} | cycle / ski |

ex: Martin unternimmt etwas mit der Familie. :: Martin does something with the family. (unternehmen: du unternimmst, er unternimmt)
ex: Wir verbringen zu viel Zeit im Internet. :: We spend too much time on the internet.
ex: Juan läuft jeden Morgen durch den Park. :: Juan runs through the park every morning. (durch + Akk.)

## Party small talk 🥳
ex: Hallo Claudia, wie geht's? :: Hi Claudia, how are you?
ex: Studierst du noch? :: Are you still studying?
ex: Was machst du jetzt beruflich? :: What do you do for work now?
ex: Arbeitest du noch bei Siemens? :: Do you still work at Siemens?
ex: Was hast du in der letzten Zeit so gemacht? :: What have you been up to lately?
ex: Spielst du noch Tennis? :: Do you still play tennis?
ex: Hast du überhaupt noch Freizeit? :: Do you even have any free time?
ex: Tanzen ist nichts für mich. :: Dancing isn't for me.
ex: Tanzen macht Spaß. Du musst es einfach mal machen! :: Dancing is fun. You just have to try it!

## oder & aber
Like und and denn — **no change** in word order:
ex: Die Deutschen sitzen auf der Couch oder sie surfen im Internet. :: or
ex: Früher haben die Menschen im Garten gearbeitet, aber heute sitzen sie auf der Couch. :: but
`,
  cards: [
    'die Freizeit|free time', 'Wie geht\'s?|How are you?', 'surfen|to surf', 'chatten|to chat (online)', 'unternehmen|to do (an activity)', 'faulenzen|to laze about',
    'regelmäßig|regularly', 'spazieren gehen|to go for a walk', 'wandern|to hike', 'joggen|to jog', 'Rad fahren|to cycle', 'verbringen|to spend (time)', 'Das macht Spaß.|That\'s fun.',
    'aber|but', 'noch|still', 'der Freund / die Freundin|friend / boyfriend, girlfriend', 'der Garten|garden', 'durch|through'
  ],
  ex: [
    'f|Ich surfe im Internet ___ ich sehe fern. (or)|oder', 'f|Ich mag Sport, ___ ich habe keine Zeit. (but)|aber', 'f|Tanzen macht ___!|Spaß~Spass',
    'f|Martin ___ etwas mit der Familie. (unternehmen)|unternimmt', 'f|Wir ___ zu viel Zeit im Internet. (verbringen)|verbringen', 'f|Juan läuft durch ___ Park. (der, Akk.)|den',
    'f|Hallo Claudia, wie ___?|geht\'s~gehts~geht es', 'f|Spielst du ___ Tennis? (still)|noch', 'f|Ich gehe gern ___. (for a walk)|spazieren',
    'm|"Faulenzen" means…|*to laze about;to fall;to go jogging', 'm|"Tanzen ist nichts für mich" =|*Dancing isn\'t for me.;Nothing is for dancing.;I dance for nothing.',
    'm|Which is correct?|*Ich koche gern, aber ich habe keine Zeit.;Ich koche gern, aber habe ich keine Zeit.',
    'o|Was hast du in der letzten Zeit so gemacht?', 'o|Am Wochenende faulenze ich gern.',
    't|What do you do in your free time? (du)|Was machst du in deiner Freizeit?', 't|Do you still work at Siemens? (du)|Arbeitest du noch bei Siemens?'
  ],
  speak: ['Hallo! Wie geht\'s?|Hi! How are you?', 'Was machst du in deiner Freizeit?|What do you do in your free time?', 'Am Wochenende gehe ich gern wandern.|At weekends I like hiking.', 'Tanzen macht Spaß!|Dancing is fun!', 'Fußball ist nichts für mich.|Football isn\'t for me.']
});

COURSE.addDay({
  n: 53, ch: 10, title: 'The body', mins: 8,
  sub: 'Head, shoulders, knees and toes — in German.',
  learn: `
## Body parts 🧍
| 🔵 der | 🔴 die | 🟢 das |
|---|---|---|
| {{der Kopf}} head | {{die Nase}} nose | {{das Auge}} eye (pl. Augen) |
| {{der Hals}} neck / throat | {{die Hand}} hand (pl. Hände) | {{das Ohr}} ear (pl. Ohren) |
| {{der Mund}} mouth | {{die Zehe}} toe | {{das Bein}} leg (pl. Beine) |
| {{der Arm}} arm (pl. Arme) | {{die Haare}} hair (pl.) | {{das Knie}} knee (pl. Knie) |
| {{der Finger}} finger | {{die Zähne}} teeth (sg. der Zahn) | |
| {{der Bauch}} belly / stomach | | |
| {{der Rücken}} back | | |
| {{der Fuß}} foot (pl. Füße) | | |

>> 🎵 Sing it: "**Kopf**, **Schultern**, **Knie** und **Zehen**, Knie und Zehen…" (Head, shoulders, knees and toes) — {{die Schulter}} = shoulder.

> {{die Haare}} is usually plural: {{Sie hat lange Haare.}} = She has long hair.

ex: Ich habe zwei Augen, zwei Ohren und eine Nase. :: I have two eyes, two ears and a nose.
ex: Der Mensch hat zehn Finger und zehn Zehen. :: Humans have ten fingers and ten toes.
`,
  cards: [
    'der Kopf|head', 'der Hals|neck / throat', 'der Mund|mouth', 'der Arm|arm|pl. die Arme', 'der Finger|finger', 'der Bauch|belly / stomach', 'der Rücken|back', 'der Fuß|foot|pl. die Füße',
    'die Nase|nose', 'die Hand|hand|pl. die Hände', 'die Zehe|toe|pl. die Zehen', 'die Haare|hair (pl.)', 'der Zahn|tooth|pl. die Zähne', 'das Auge|eye|pl. die Augen', 'das Ohr|ear|pl. die Ohren',
    'das Bein|leg|pl. die Beine', 'das Knie|knee|pl. die Knie', 'der Körper|body', 'die Schulter|shoulder'
  ],
  ex: [
    'a|Kopf|der', 'a|Nase|die', 'a|Auge|das', 'a|Bauch|der', 'a|Hand|die', 'a|Bein|das', 'a|Rücken|der', 'a|Ohr|das', 'a|Fuß|der', 'a|Knie|das', 'a|Hals|der', 'a|Zehe|die',
    'f|ein Fuß – zwei ___|Füße~Fuesse', 'f|eine Hand – zwei ___|Hände~Haende', 'f|ein Auge – zwei ___|Augen', 'f|ein Zahn – viele ___|Zähne~Zaehne',
    'x|der Mund=mouth;der Rücken=back;der Bauch=belly;das Knie=knee;der Hals=neck|Body parts', 't|I have two eyes.|Ich habe zwei Augen.'
  ],
  speak: ['Kopf, Schultern, Knie und Zehen|Head, shoulders, knees and toes', 'der Kopf, die Nase, das Auge|head, nose, eye', 'Ich habe zwei Hände und zwei Füße.|I have two hands and two feet.']
});

COURSE.addDay({
  n: 54, ch: 10, title: 'At the doctor\'s: Mein Arm tut weh + sollen', mins: 11,
  sub: 'Say what hurts, make a doctor\'s appointment, and pass on advice with sollen.',
  learn: `
## What's wrong? 🤒
ex: Mein Arm tut weh. :: My arm hurts. (wehtun: tut … weh)
ex: Meine Füße tun weh. :: My feet hurt. (plural → tun)
ex: Ich habe Kopfschmerzen. :: I have a headache.
ex: Ich habe Bauchschmerzen / Rückenschmerzen. :: stomach ache / back pain
ex: Ich habe eine Erkältung. :: I have a cold.
ex: Ich habe Husten, Schnupfen und Fieber. :: I have a cough, a runny nose and a temperature.
ex: Ich habe Probleme mit dem Arm. :: I have problems with my arm.
ex: Ich kann nicht mehr Tennis spielen. :: I can't play tennis any more.
ex: Ich habe beim Laufen starke Schmerzen. :: I have strong pain when running.

## Going to the doctor 🏥
ex: Ich möchte einen Termin beim Arzt vereinbaren. :: I'd like a doctor's appointment.
ex: Ich bin bei der AOK versichert. :: I'm insured with the AOK.
ex: Bringen Sie bitte Ihre Versichertenkarte mit. :: Please bring your insurance card.
ex: Ziehen Sie bitte das Hemd aus. :: Please take off your shirt. (ausziehen)
ex: Ich bekomme ein Rezept vom Arzt. :: I get a prescription from the doctor.
ex: Ich hole die Medikamente aus der Apotheke. :: I fetch the medicine from the pharmacy.
ex: Gute Besserung! :: Get well soon!

## sollen = should / to be told to 🩺
Used to pass on what **someone else** says you should do.
| ich ==soll== | wir sollen |
|---|---|
| du ==sollst== | ihr sollt |
| er/sie/es ==soll== | sie/Sie sollen |
ex: Der Arzt sagt, Ralf soll viel schlafen. :: The doctor says Ralf should sleep a lot.
ex: Ich soll viel Wasser trinken. :: I'm supposed to drink a lot of water.
ex: Soll ich etwas mitbringen? :: Shall I bring something?
`,
  cards: [
    'wehtun|to hurt', 'Mein Kopf tut weh.|My head hurts.', 'die Schmerzen|pain (pl.)', 'die Kopfschmerzen|headache', 'die Erkältung|cold (illness)', 'der Husten|cough', 'der Schnupfen|runny nose / sniffles',
    'das Fieber|fever / temperature', 'krank|ill / sick', 'gesund|healthy', 'das Rezept|prescription / recipe', 'die Versichertenkarte|health insurance card', 'versichert|insured',
    'ausziehen|to take off (clothes)', 'Gute Besserung!|Get well soon!', 'sollen|should / be supposed to', 'mitbringen|to bring along', 'holen|to fetch / get'
  ],
  ex: [
    'c|sollen|soll,sollst,soll,sollen,sollt,sollen',
    'f|Mein Arm ___ weh. (wehtun)|tut', 'f|Meine Füße ___ weh.|tun', 'f|Ich habe ___. (headache)|Kopfschmerzen', 'f|Der Arzt sagt, ich ___ viel schlafen. (sollen)|soll',
    'f|Du ___ viel Wasser trinken. (sollen)|sollst', 'f|___ ich etwas mitbringen? (sollen)|Soll', 'f|Bringen Sie bitte Ihre Versichertenkarte ___.|mit', 'f|Gute ___! (Get well soon)|Besserung',
    'f|Ralf ___ sein Hemd ___. (ausziehen)|zieht;aus', 'f|Ich ___ die Medikamente aus der Apotheke. (holen)|hole',
    'm|"Ich habe Schnupfen" means…|*I have a runny nose.;I have a fever.;I have a cough.', 'm|"Mein Bauch tut weh" =|*My stomach hurts.;My back hurts.;My head hurts.',
    'o|Der Arzt sagt, ich soll viel schlafen.', 'o|Ich möchte einen Termin beim Arzt vereinbaren.', 'o|Ich habe Husten und Fieber.',
    't|My head hurts.|Mein Kopf tut weh.~Ich habe Kopfschmerzen.', 't|I have a cold.|Ich habe eine Erkältung.'
  ],
  speak: ['Ich möchte einen Termin vereinbaren. Es ist dringend.|I\'d like an appointment. It\'s urgent.', 'Mein Rücken tut weh.|My back hurts.', 'Ich habe Husten, Schnupfen und Fieber.|Cough, runny nose, fever.', 'Der Arzt sagt, ich soll im Bett bleiben.|The doctor says I should stay in bed.', 'Gute Besserung!|Get well soon!']
});

COURSE.addDay({
  n: 55, ch: 10, title: 'Commands: Bleib! Bleibt! Bleiben Sie!', mins: 11,
  sub: 'The imperative — giving tips and instructions to du, ihr and Sie.',
  learn: `
## Bossing people around (nicely) 👉
The imperative has **three** forms — for Sie, du and ihr.

### Sie (polite) — easy!
Swap verb and Sie: {{Sie bleiben}} → {{Bleiben Sie zu Hause!}}
ex: Essen Sie mehr Obst! :: Eat more fruit!
ex: Schlafen Sie viel! :: Sleep a lot!

### ihr (several friends) — easy!
Just drop **ihr**: {{ihr bleibt}} → {{Bleibt zu Hause!}}
ex: Esst mehr Obst!
ex: Schlaft viel!

### du (one friend) — the tricky one 🧩
Take the **du**-form, drop **du** AND the ending **-st / -t**:
| du-form | imperative |
|---|---|
| du bleib==st== | ==Bleib==! |
| du komm==st== | ==Komm==! |
| du is==st== | ==Iss==! (e→i stays) |
| du nimm==st== | ==Nimm==! |
| du schl==ä==f==st== | ==Schlaf==! (ä goes back to a) |
| du f==ä==hr==st== | ==Fahr==! |
| du arbeit==est== | ==Arbeite==! (-t/-d stems keep an e) |

| | Sie | du | ihr |
|---|---|---|---|
| sein ⚠️ | {{Seien Sie!}} | {{Sei!}} | {{Seid!}} |
| aufstehen | {{Stehen Sie auf!}} | {{Steh auf!}} | {{Steht auf!}} |

>> Add {{bitte}} to be polite: {{Komm bitte!}} / {{Bitte warten Sie!}}
>> Separable verbs: prefix goes to the end: {{Ruf mich an!}} (anrufen)

## Health tips 🍏
ex: Treib regelmäßig Sport! :: Do sport regularly!
ex: Iss viel Obst und Gemüse! :: Eat lots of fruit and veg!
ex: Rauch nicht! :: Don't smoke!
ex: Trinken Sie viel Wasser! :: Drink lots of water!
ex: Bleib zwei Tage zu Hause! :: Stay at home for two days!
`,
  cards: ['Komm!|Come! (du)', 'Bleib zu Hause!|Stay at home! (du)', 'Iss mehr Obst!|Eat more fruit! (du)', 'Schlaf viel!|Sleep a lot! (du)', 'Sei leise!|Be quiet! (du)', 'Bleiben Sie zu Hause!|Stay at home! (Sie)', 'rauchen|to smoke', 'leise|quiet', 'warten|to wait'],
  ex: [
    'f|(Sie) bleiben → ___ Sie zu Hause!|Bleiben', 'f|(du) bleiben → ___ zu Hause!|Bleib', 'f|(ihr) bleiben → ___ zu Hause!|Bleibt', 'f|(du) essen → ___ mehr Obst!|Iss',
    'f|(du) schlafen → ___ viel!|Schlaf', 'f|(du) nehmen → ___ die Tabletten!|Nimm', 'f|(du) kommen → ___ bitte!|Komm', 'f|(ihr) essen → ___ mehr Gemüse!|Esst',
    'f|(du) sein → ___ leise!|Sei', 'f|(Sie) sein → ___ Sie bitte pünktlich!|Seien', 'f|(du) anrufen → ___ mich ___!|Ruf;an', 'f|(du) arbeiten → ___ nicht so viel!|Arbeite',
    'f|(du) fahren → ___ langsam!|Fahr', 'f|(du) aufstehen → ___ ___!|Steh;auf',
    'm|Imperative (du) of "schlafen"?|*Schlaf!;Schläf!;Schlafst!', 'm|Imperative (du) of "lesen"?|*Lies!;Les!;Lest!|du liest → Lies!',
    'o|Trinken Sie viel Wasser!', 'o|Ruf mich morgen an!', 't|Stay at home! (du)|Bleib zu Hause!~Bleib zuhause!', 't|Eat more fruit! (Sie)|Essen Sie mehr Obst!'
  ],
  speak: ['Komm bitte!|Come, please!', 'Iss mehr Obst und Gemüse!|Eat more fruit and veg!', 'Bleiben Sie zwei Tage zu Hause!|Stay at home for two days!', 'Ruf mich morgen an!|Call me tomorrow!', 'Seid bitte leise!|Please be quiet (you all)!']
});

COURSE.addDay({
  n: 56, ch: 10, title: 'Free-time trends + Chapter 10 test', mins: 7,
  sub: 'Talk about trends and give opinions — then test Chapter 10.',
  learn: `
## Trends & opinions 📈
ex: Am beliebtesten ist das Radfahren. :: Cycling is the most popular.
ex: Tanzen ist in Spanien sehr beliebt. :: Dancing is very popular in Spain.
ex: Ich glaube, die meisten Italiener sehen oft fern. :: I think most Italians watch TV a lot.
ex: Meiner Meinung nach ist es in Polen genauso wie in Deutschland. :: In my opinion it's the same in Poland as in Germany.
ex: Was meinst du? :: What do you think?

> {{Meiner Meinung nach}} = in my opinion. Notice: after it comes the **verb** (position 2!).

## ✅ Chapter 10 checklist
- Free-time activities + small talk questions
- oder / aber
- Body parts with articles + plurals
- wehtun, Schmerzen, Erkältung, doctor phrases
- sollen
- Imperative for Sie / du / ihr
- bei / mit (+ dat.), durch (+ akk.)
`,
  cards: ['meinen|to think / mean', 'Was meinst du?|What do you think?', 'Meiner Meinung nach …|In my opinion …', 'am beliebtesten|most popular', 'genauso wie|just like'],
  ex: [
    'f|Ich surfe im Internet ___ ich chatte. (or)|oder', 'f|Ich mache gern Sport, ___ ich habe wenig Zeit. (but)|aber', 'f|Meiner Meinung ___ ist Joggen langweilig.|nach',
    'f|Mein Rücken ___ weh.|tut', 'f|Der Arzt sagt, Ralf ___ viel trinken. (sollen)|soll', 'f|(du) bleiben → ___ im Bett!|Bleib', 'f|(Sie) nehmen → ___ Sie die Tabletten!|Nehmen',
    'f|(du) essen → ___ nicht so viel Schokolade!|Iss', 'f|(ihr) schlafen → ___ viel!|Schlaft', 'f|Ich war ___ Arzt. (bei + dem)|beim', 'f|Juan läuft ___ den Park. (through)|durch',
    'f|Wir unternehmen etwas mit ___ Familie.|der', 'f|Anton ___ beim Rheinschwimmen ___. (mitmachen)|macht;mit',
    'a|Auge|das', 'a|Rücken|der', 'a|Nase|die',
    'o|Meiner Meinung nach ist Radfahren gesund.', 'o|Was machst du in deiner Freizeit?',
    't|Get well soon!|Gute Besserung!', 't|I have a headache.|Ich habe Kopfschmerzen.~Mein Kopf tut weh.'
  ],
  speak: ['Meiner Meinung nach ist Sport sehr wichtig.|In my opinion sport is very important.', 'Was meinst du?|What do you think?', 'Am beliebtesten ist das Radfahren.|Cycling is the most popular.', 'Treib regelmäßig Sport!|Do sport regularly!']
});
