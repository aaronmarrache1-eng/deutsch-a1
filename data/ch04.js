COURSE.addChapter(4, {
  title: 'Von morgens bis abends', en: 'From morning till evening',
  sheet: `
## Telling the time
| | official (timetables) | everyday |
|---|---|---|
| 9:00 | neun Uhr | neun |
| 9:15 | neun Uhr fünfzehn | Viertel nach neun |
| 9:30 | neun Uhr dreißig | halb ==zehn== (!) |
| 9:45 | neun Uhr fünfundvierzig | Viertel vor zehn |
| 9:10 | neun Uhr zehn | zehn nach neun |
| 9:50 | neun Uhr fünfzig | zehn vor zehn |
## Time prepositions
- {{um}} + clock time: {{um 8 Uhr}}
- {{am}} + day / part of day: {{am Montag}}, {{am Abend}} (but: {{in der Nacht}})
- {{von … bis}}: {{von 9 bis 17 Uhr}}
## Separable verbs
| infinitive | sentence | the prefix jumps to the end |
|---|---|---|
| aufstehen | Ich ==stehe== um 7 Uhr ==auf==. | |
| anrufen | Sie ==ruft== Kollegen ==an==. | |
| einkaufen | Er ==kauft== im Supermarkt ==ein==. | |
| fernsehen | Wir ==sehen== abends ==fern==. | |
Not separable: be-, ent-, ver-, (most) über-, unter-: {{Ich beginne.}} {{Ich besuche.}}
## können
| ich kann | wir können |
|---|---|
| du kannst | ihr könnt |
| er/sie/es kann | sie/Sie können |
>> {{Ich ==kann== gut Tennis ==spielen==.}} — 2nd verb (infinitive) at the END.
`});

COURSE.addDay({
  n: 16, ch: 4, title: 'What time is it?', mins: 10,
  sub: 'Official and everyday time — and the famous German "halb".',
  learn: `
## Asking the time ⏰
ex: Wie spät ist es? :: What time is it?
ex: Wie viel Uhr ist es? :: What time is it? (same)
ex: Es ist drei Uhr. :: It's three o'clock.

## Two systems
**Official** (radio, trains, appointments) — 24 hours, just read the numbers:
ex: Es ist fünfzehn Uhr. :: 15:00
ex: Es ist achtzehn Uhr dreißig. :: 18:30
ex: Es ist neun Uhr fünfzehn. :: 9:15

**Everyday** (with friends) — 12 hours, with nach / vor / Viertel / halb:
| clock | everyday German |
|---|---|
| 10:05 | {{fünf nach zehn}} |
| 10:15 | {{Viertel nach zehn}} |
| 10:20 | {{zwanzig nach zehn}} |
| 10:30 | {{halb elf}} ⚠️ |
| 10:45 | {{Viertel vor elf}} |
| 10:50 | {{zehn vor elf}} |
| 12:15 | {{Viertel nach zwölf}} |

>> ⚠️ **halb** looks FORWARD. "halb elf" = half **to** eleven = **10:30**. Think of it as "halfway to eleven". This trips up every English speaker — say it 5 times: halb elf = 10:30!

## When? How long?
ex: Wann beginnt der Unterricht? – Um 18.30 Uhr. :: When does the lesson start? – At 6:30 pm.
ex: Wie lange dauert das Konzert? – Drei Stunden. :: How long does the concert last? – Three hours.
ex: Wann ist die Besprechung zu Ende? – Um 16.30 Uhr. :: When does the meeting end?

{{um}} = at (a clock time). Written times use a dot: 18.30 Uhr.

## Units of time
{{die Sekunde}}, {{die Minute}}, {{die Stunde}} (hour), {{der Tag}}, {{die Woche}}, {{der Monat}}, {{das Jahr}}
ex: Ein Jahr hat 12 Monate, 52 Wochen und 365 Tage. :: A year has 12 months, 52 weeks and 365 days.

> {{die Uhr}} = the clock / watch. {{Uhr}} in a time = o'clock. {{die Stunde}} = an hour (duration): {{zwei Stunden}} = two hours.
`,
  cards: [
    'Wie spät ist es?|What time is it?', 'Es ist drei Uhr.|It is three o\'clock.', 'Viertel nach|quarter past', 'Viertel vor|quarter to',
    'halb elf|half past ten (10:30!)', 'um|at (clock time)', 'Wann?|When?', 'Wie lange?|How long?', 'dauern|to last', 'beginnen|to begin',
    'zu Ende sein|to be over / finished', 'die Sekunde|second', 'die Minute|minute|pl. die Minuten', 'die Stunde|hour|pl. die Stunden', 'der Tag|day|pl. die Tage',
    'die Woche|week|pl. die Wochen', 'der Monat|month|pl. die Monate', 'das Jahr|year|pl. die Jahre', 'der Unterricht|lesson / class', 'das Konzert|concert', 'die Besprechung|meeting'
  ],
  ex: [
    'm|"halb acht" is…|*7:30;8:30;8:00|halb looks forward: halfway to 8 = 7:30.', 'm|"Viertel nach drei" is…|*3:15;2:45;3:45', 'm|"Viertel vor zwölf" is…|*11:45;12:15;12:45',
    'm|"zehn nach sechs" is…|*6:10;5:50;6:50', 'm|"halb eins" is…|*12:30;1:30;1:00', 'm|8:30 in everyday German:|*halb neun;halb acht;acht halb',
    'm|4:45 in everyday German:|*Viertel vor fünf;Viertel nach vier;Viertel vor vier', 'm|"Es ist sechzehn Uhr zwanzig." In English:|*4:20 pm;6:20 pm;4:20 am',
    'f|Wie ___ ist es?|spät', 'f|Der Unterricht beginnt ___ 18 Uhr.|um', 'f|Wie lange ___ das Konzert? (dauern)|dauert', 'f|Das Konzert dauert drei ___. (hours)|Stunden',
    'f|Ein Jahr hat zwölf ___ . (months)|Monate', 'f|Es ist ___ nach zwei. (quarter)|Viertel',
    'o|Wann beginnt der Unterricht?', 'o|Wie lange dauert das Konzert?',
    't|What time is it?|Wie spät ist es?~Wie viel Uhr ist es?', 't|It is half past ten. (everyday)|Es ist halb elf.'
  ],
  speak: ['Wie spät ist es?|What time is it?', 'Es ist Viertel nach drei.|It\'s quarter past three.', 'Es ist halb elf.|It\'s 10:30.', 'Der Unterricht beginnt um achtzehn Uhr dreißig.|Class starts at 18:30.', 'Das Konzert dauert zwei Stunden.|The concert lasts two hours.']
});

COURSE.addDay({
  n: 17, ch: 4, title: 'Days of the week and times of day', mins: 9,
  sub: 'Montag to Sonntag, morning to night — and the little words am, um, von … bis.',
  learn: `
## The week 📅
All days are **der** (masculine) and end in **-tag** (except Mittwoch = "mid-week").
| | |
|---|---|
| {{der Montag}} Monday | {{der Freitag}} Friday |
| {{der Dienstag}} Tuesday | {{der Samstag}} Saturday (north: {{Sonnabend}}) |
| {{der Mittwoch}} Wednesday | {{der Sonntag}} Sunday |
| {{der Donnerstag}} Thursday | {{das Wochenende}} weekend |

## Parts of the day 🌅🌙
{{der Morgen}} early morning · {{der Vormittag}} morning (till noon) · {{der Mittag}} noon · {{der Nachmittag}} afternoon · {{der Abend}} evening · {{die Nacht}} night

## am, um, von … bis 🧭
| word | use for | example |
|---|---|---|
| {{am}} | days, parts of day | {{am Montag}}, {{am Abend}}, {{am Wochenende}} |
| {{um}} | clock times | {{um 11 Uhr}} |
| {{von … bis}} | from … to | {{von 9 bis 17 Uhr}} |
| {{in der}} | only for night | {{in der Nacht}} |

ex: Was machst du am Montag um 11 Uhr? :: What are you doing on Monday at 11?
ex: Am Montag präsentiere ich von 11 bis 12 Uhr mein Projekt. :: On Monday I'm presenting my project from 11 to 12.
ex: Hast du am Freitag Zeit? :: Do you have time on Friday?

> {{am}} is short for "an dem".

## Every Monday → montags 🔁
Add **-s** and write it small = "every …":
ex: Wir haben montags eine Besprechung. :: We have a meeting on Mondays.
ex: Abends geht Jonas aus. :: In the evenings Jonas goes out.
{{morgens}}, {{vormittags}}, {{mittags}}, {{nachmittags}}, {{abends}}, {{nachts}}, {{montags}}, {{sonntags}} …

## How often?
{{immer}} always · {{meistens}} mostly · {{oft}} often · {{manchmal}} sometimes · {{nie}} never · {{jeden Tag}} every day
ex: Sie hat jeden Tag eine Besprechung. :: She has a meeting every day.
ex: Manchmal schreibt Martina Berichte. :: Sometimes Martina writes reports.
`,
  cards: [
    'der Montag|Monday', 'der Dienstag|Tuesday', 'der Mittwoch|Wednesday', 'der Donnerstag|Thursday', 'der Freitag|Friday', 'der Samstag|Saturday', 'der Sonntag|Sunday',
    'das Wochenende|weekend', 'der Morgen|(early) morning', 'der Vormittag|morning (before noon)', 'der Mittag|noon / midday', 'der Nachmittag|afternoon', 'der Abend|evening',
    'am Montag|on Monday', 'montags|on Mondays', 'abends|in the evening(s)', 'jeden Tag|every day', 'manchmal|sometimes', 'meistens|mostly / usually',
    'immer|always', 'nie|never', 'die Zeit|time', 'Hast du Zeit?|Do you have time?'
  ],
  ex: [
    'f|___ Montag (on)|am', 'f|___ 8 Uhr (at)|um', 'f|___ 9 ___ 17 Uhr (from… to)|von;bis', 'f|___ Wochenende (at the)|am', 'f|___ der Nacht (at)|in',
    'f|Hast du ___ Freitag Zeit?|am', 'f|Wir haben ___ eine Besprechung. (on Mondays)|montags', 'f|___ geht Jonas aus. (in the evenings)|Abends',
    'm|The day after Mittwoch:|*Donnerstag;Dienstag;Freitag', 'm|The day before Freitag:|*Donnerstag;Samstag;Mittwoch', 'm|"Sonnabend" is another word for…|*Samstag;Sonntag;Freitag',
    'm|"manchmal" means…|*sometimes;never;always',
    'x|immer=always;oft=often;manchmal=sometimes;nie=never;meistens=mostly|How often?',
    'o|Was machst du am Montag?', 'o|Wir haben montags eine Besprechung.', 'o|Am Freitag kann ich leider nicht.',
    't|Do you have time on Saturday? (du)|Hast du am Samstag Zeit?~Hast du Samstag Zeit?', 't|I work from 9 to 5. ("von … bis … Uhr")|Ich arbeite von 9 bis 17 Uhr.~Ich arbeite von neun bis siebzehn Uhr.~Ich arbeite von 9 bis 5 Uhr.'
  ],
  speak: ['Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag|The week', 'Hast du am Freitag Zeit?|Are you free on Friday?', 'Ich arbeite von neun bis siebzehn Uhr.|I work from 9 to 5.', 'Abends sehe ich manchmal fern.|In the evenings I sometimes watch TV.']
});

COURSE.addDay({
  n: 18, ch: 4, title: 'Separable verbs: Ich stehe um 7 Uhr auf', mins: 11,
  sub: 'Verbs that split in two — the prefix jumps to the end of the sentence.',
  learn: `
## Verbs that break apart 🧩
Some verbs have a little **prefix** (an-, auf-, aus-, ein-, fern-, mit-, vor-…). In a normal sentence the prefix **jumps to the very end**.

{{aufstehen}} (to get up) → {{Ich ==stehe== um 7 Uhr ==auf==.}}

| infinitive | | sentence |
|---|---|---|
| {{aufstehen}} | get up | {{Er steht um 9 Uhr auf.}} |
| {{anrufen}} | call (phone) | {{Martina ruft Kollegen an.}} |
| {{einkaufen}} | go shopping | {{Martina kauft ein.}} |
| {{fernsehen}} | watch TV | {{Abends sehen sie fern.}} |
| {{ausgehen}} | go out | {{Danach geht Jonas aus.}} |
| {{anfangen}} | begin, start | {{Wann fängt die Konferenz an?}} |
| {{vorstellen}} | present / introduce | {{Otto stellt seine Idee vor.}} |
| {{mitkommen}} | come along | {{Kommst du mit?}} |

>> Picture a sandwich 🥪: the verb is the top bread (position 2), the prefix is the bottom bread (the end), everything else is the filling.
>> {{Ich ==rufe== morgen um 10 Uhr meine Mutter ==an==.}}

The prefix carries the **stress**: AUFstehen, ANrufen, EINkaufen, FERNsehen.

Note: {{anfangen}} and {{fernsehen}} also change vowels: {{du fängst an, er fängt an}} · {{du siehst fern, er sieht fern}}.

## Not separable 🔒
Prefixes **be-, ent-, ver-** (and most **über-, unter-**) NEVER split, and are not stressed:
{{beginnen}} → {{Der Unterricht beginnt.}} · {{besuchen}} → {{Ich besuche ein Seminar.}} · {{entwickeln}} → {{ich entwickle}} · {{unterrichten}} → {{ich unterrichte}} · {{übernachten}} → {{ich übernachte}}

## A day in Martina's life ☀️
ex: Martina steht meistens um 7 Uhr auf. :: Martina usually gets up at 7.
ex: Um halb acht frühstückt sie. :: At 7:30 she has breakfast.
ex: Danach macht sie Gymnastik. :: Afterwards she does exercises.
ex: Um 8 Uhr fährt sie ins Büro. :: At 8 she goes to the office.
ex: Um 12 Uhr macht sie Mittagspause. :: At 12 she takes a lunch break.
ex: Um 17 Uhr fährt Martina in die Stadt. Dort kauft sie ein. :: At 5 she goes into town and does the shopping.
`,
  cards: [
    'aufstehen|to get up', 'anrufen|to call (phone)', 'einkaufen|to go shopping', 'fernsehen|to watch TV', 'ausgehen|to go out', 'anfangen|to begin / to start',
    'vorstellen|to present / to introduce', 'mitkommen|to come along', 'Kommst du mit?|Are you coming along?', 'frühstücken|to have breakfast',
    'die Mittagspause|lunch break', 'das Büro|office|pl. die Büros', 'der Kollege / die Kollegin|colleague (m/f)', 'der Bericht|report|pl. die Berichte'
  ],
  ex: [
    'o|Ich stehe um sieben Uhr auf.', 'o|Martina ruft manchmal Kollegen an.', 'o|Abends sehen wir fern.', 'o|Wann fängt der Film an?', 'o|Kommst du mit?',
    'f|Er ___ um 9 Uhr ___. (aufstehen)|steht;auf', 'f|Ich ___ im Supermarkt ___. (einkaufen)|kaufe;ein', 'f|___ du heute Abend ___? (ausgehen)|Gehst;aus',
    'f|Die Konferenz ___ um 10 Uhr ___. (anfangen)|fängt;an', 'f|Wir ___ abends ___. (fernsehen)|sehen;fern', 'f|Er ___ seine Mutter ___. (anrufen)|ruft;an',
    'm|Which verb is NOT separable?|*besuchen;aufstehen;einkaufen|be- never splits.', 'm|Which is correct?|*Der Unterricht beginnt um 9 Uhr.;Der Unterricht ginnt um 9 Uhr be.',
    'm|Where is the stress in "anrufen"?|*ANrufen;anRUfen;anruFEN',
    'c|anfangen|fange an,fängst an,fängt an,fangen an,fangt an,fangen an',
    't|I get up at 7 o\'clock.|Ich stehe um 7 Uhr auf.~Ich stehe um sieben Uhr auf.', 't|She goes shopping.|Sie kauft ein.'
  ],
  speak: ['Ich stehe um sieben Uhr auf.|I get up at seven.', 'Dann frühstücke ich.|Then I have breakfast.', 'Ich rufe meine Mutter an.|I call my mother.', 'Abends sehe ich fern.|In the evening I watch TV.', 'Kommst du mit?|Are you coming along?']
});

COURSE.addDay({
  n: 19, ch: 4, title: '"können" and your daily routine', mins: 10,
  sub: 'Say what you can do, make plans, and describe your day.',
  learn: `
## können = can, be able to 💪
| ich ==kann== | wir können |
|---|---|
| du ==kannst== | ihr könnt |
| er/sie/es ==kann== | sie/Sie können |
>> Like möchte: **ich** and **er/sie/es** are identical (no -t). And the second verb goes to the END in its basic form.

ex: Ich kann gut Tennis spielen. :: I can play tennis well.
ex: Kannst du morgen kommen? :: Can you come tomorrow?
ex: Am Freitag kann ich leider nicht. :: Unfortunately I can't on Friday.
ex: Vielleicht können wir am Mittwoch ins Museum gehen. :: Maybe we can go to the museum on Wednesday.

## Sentence shapes — the "bracket" 🧲
| Pos. 1 | Pos. 2 | middle | END |
|---|---|---|---|
| Andreas | ==kann== | heute nicht ins Museum | ==gehen==. |
| Martina | ==steht== | um 7 Uhr | ==auf==. |
| Wann | ==können== | wir ins Museum | ==gehen==? |
| ==Kannst== | du | heute ins Museum | ==gehen==? |

## Jonas's student day 🎓
ex: Um 9 Uhr geht Jonas in die Universität. :: At 9 Jonas goes to university.
ex: Er besucht Vorlesungen und Seminare. :: He attends lectures and seminars.
ex: Er macht auch ein Praktikum. :: He's also doing an internship.
ex: Abends sitzt er in der Bibliothek. :: In the evening he sits in the library.
ex: Um 24 Uhr geht er ins Bett. :: At midnight he goes to bed.

## Austrians' habits
ex: Die Österreicher treiben viel Sport. :: Austrians do a lot of sport.
ex: Sie hören Radio. :: They listen to the radio.
ex: Ein Mensch schläft etwa 24 Jahre. :: A person sleeps about 24 years.

**schlafen** (sleep) has a jumping vowel: {{du schläfst, er schläft}}.
`,
  cards: [
    'können|can / to be able to', 'Ich kann leider nicht.|Unfortunately I can\'t.', 'vielleicht|maybe', 'die Universität|university', 'die Vorlesung|lecture|pl. die Vorlesungen',
    'das Seminar|seminar', 'das Praktikum|internship', 'sitzen|to sit', 'schlafen|to sleep', 'ins Bett gehen|to go to bed', 'Sport treiben|to do sport',
    'Radio hören|to listen to the radio', 'die Prüfung|exam', 'telefonieren|to talk on the phone'
  ],
  ex: [
    'c|können|kann,kannst,kann,können,könnt,können', 'c|schlafen|schlafe,schläfst,schläft,schlafen,schlaft,schlafen',
    'f|Ich ___ gut Tennis spielen. (können)|kann', 'f|___ du morgen kommen? (können)|Kannst', 'f|Wir ___ ins Kino gehen. (können)|können', 'f|Er ___ heute nicht. (können)|kann',
    'f|Sie ___ acht Stunden. (schlafen)|schläft', 'f|Ihr ___ gut Deutsch sprechen. (können)|könnt',
    'o|Ich kann heute nicht ins Museum gehen.', 'o|Kannst du gut kochen?', 'o|Vielleicht können wir am Mittwoch ins Kino gehen.', 'o|Abends sitzt Jonas in der Bibliothek.',
    'm|Which sentence is correct?|*Ich kann gut schwimmen.;Ich kann schwimmen gut.;Ich kann gut schwimme.|After können: infinitive at the end.',
    'm|Which is correct?|*Morgen kann ich nicht kommen.;Morgen ich kann nicht kommen.;Morgen kann ich kommen nicht.',
    't|Can you cook? (du)|Kannst du kochen?', 't|I can\'t come on Friday.|Am Freitag kann ich nicht kommen.~Ich kann am Freitag nicht kommen.'
  ],
  speak: ['Ich kann gut schwimmen.|I can swim well.', 'Kannst du morgen kommen?|Can you come tomorrow?', 'Am Freitag kann ich leider nicht.|I can\'t on Friday, sorry.', 'Vielleicht können wir am Samstag ins Kino gehen.|Maybe we can go to the cinema on Saturday.']
});

COURSE.addDay({
  n: 20, ch: 4, title: 'On the phone + Chapter 4 test', mins: 7,
  sub: 'Make a phone call — then test yourself on Chapter 4.',
  learn: `
## A phone call 📞
ex: Guten Tag. Hier ist Otto Gruber. :: Hello, this is Otto Gruber speaking.
ex: Ich möchte bitte mit Frau Lustig sprechen. :: I'd like to speak to Ms Lustig, please.
ex: Ist es dringend? :: Is it urgent?
ex: Ich möchte eine Projektidee vorstellen. :: I'd like to present a project idea.
ex: Hat Frau Lustig morgen Zeit? :: Does Ms Lustig have time tomorrow?
ex: Sie können gerne am Montag wieder anrufen. :: You're welcome to call again on Monday.
ex: Ich wiederhole die Nummer: 9 87 53 62. :: I'll repeat the number.
ex: Auf Wiederhören! :: Goodbye! (only on the phone — "until we HEAR again")

> {{Herr}} = Mr, {{Frau}} = Ms/Mrs. Always use them with the surname + Sie.

## ✅ Chapter 4 checklist
- Time: official + everyday (Viertel, halb!)
- am Montag / um 8 Uhr / von … bis / montags
- immer – meistens – oft – manchmal – nie
- Separable verbs: ich stehe … auf, er ruft … an
- können + infinitive at the end
- Describe your daily routine
`,
  cards: ['Hier ist …|This is … (on the phone)', 'Ich möchte bitte mit … sprechen.|I\'d like to speak to …', 'dringend|urgent', 'Auf Wiederhören!|Goodbye! (on the phone)', 'wiederholen|to repeat', 'Herr|Mr', 'Frau|Ms / Mrs'],
  ex: [
    'm|"halb neun" =|*8:30;9:30', 'm|You end a phone call:|*Auf Wiederhören!;Auf Wiedersehen!;Gute Nacht!',
    'f|Wie ___ ist es? – Es ist Viertel ___ zehn. (9:45)|spät;vor', 'f|Der Unterricht beginnt ___ 18.30 Uhr.|um', 'f|___ Dienstag habe ich keine Zeit.|Am',
    'f|Martina ___ um 7 Uhr ___. (aufstehen)|steht;auf', 'f|Sie ___ manchmal Kollegen ___. (anrufen)|ruft;an', 'f|Wann ___ die Telekonferenz ___? (anfangen)|fängt;an',
    'f|Abends ___ Jonas ___. (ausgehen)|geht;aus', 'f|___ du gut Tennis spielen? (können)|Kannst', 'f|Wir ___ heute nicht kommen. (können)|können',
    'f|Er ___ in der Bibliothek. (sitzen)|sitzt', 'f|Jonas ___ in der Universität. (frühstücken)|frühstückt', 'f|Wie lange ___ das Fußballspiel? (dauern)|dauert',
    'o|Ich möchte bitte mit Frau Lustig sprechen.', 'o|Sie können gerne am Montag wieder anrufen.', 'o|Am Wochenende kaufe ich ein.',
    't|I always get up at 6.|Ich stehe immer um 6 Uhr auf.~Ich stehe immer um sechs Uhr auf.', 't|Can we go to the cinema? (wir)|Können wir ins Kino gehen?'
  ],
  speak: ['Guten Tag, hier ist … Ich möchte bitte mit Herrn Müller sprechen.|Hello, this is … I\'d like to speak to Mr Müller.', 'Ist es dringend?|Is it urgent?', 'Ich rufe am Montag wieder an.|I\'ll call again on Monday.', 'Auf Wiederhören!|Goodbye! (phone)', 'Ich stehe um sieben Uhr auf, dann frühstücke ich.|My routine']
});
