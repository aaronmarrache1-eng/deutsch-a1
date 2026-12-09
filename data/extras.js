/* Extra grammar so that every structure in the book's grammar overview ("Übersicht zu den Strukturen")
   is taught, practised and tested. COURSE.extend() appends to an existing day: lesson text at the end,
   new cards (duplicates of earlier cards are skipped), new exercises at the end (old exercise ids stay the same). */

COURSE.extend(7, {
  learn: `
## 🎨 The colour trick
Most German courses teach every noun **with a colour**: 🔵 **der** = blue · 🔴 **die** = red · 🟢 **das** = green.
On your flashcards the nouns are coloured like this. Picture a **blue** table (der Tisch), a **red** lamp (die Lampe), a **green** car (das Auto).
>> Never learn "Tisch". Always learn "**der** Tisch". The article is part of the word, like a surname.
## More gender clues 🕵️
| ending / group | gender | examples |
|---|---|---|
| -ung, -heit, -keit, -ion, -tät, -schaft | 🔴 die — always | {{die Zeitung}}, {{die Information}}, {{die Universität}} |
| -chen, -lein | 🟢 das — always | {{das Brötchen}}, {{das Mädchen}} |
| -um, -ment | 🟢 das — mostly | {{das Museum}}, {{das Dokument}} |
| a verb used as a noun | 🟢 das — always | {{das Essen}}, {{das Frühstück}} |
| -er (people and machines) | 🔵 der — mostly | {{der Lehrer}}, {{der Drucker}}, {{der Computer}} |
| days, months, seasons | 🔵 der — always | {{der Montag}}, {{der Januar}}, {{der Sommer}} |
| -e | 🔴 die — mostly | {{die Lampe}}, {{die Tasche}} (but {{der Name}}) |
| women (-in) | 🔴 die — always | {{die Lehrerin}}, {{die Ärztin}} |
> Plural is easy: the article is **always die** — {{die Tische}}, {{die Lampen}}, {{die Autos}}.
`,
  ex: [
    'a|Information|die|-ion → always die.', 'a|Mädchen|das|-chen → always das (even though it is a girl!).', 'a|Montag|der|Days of the week are always der.',
    'a|Universität|die|-tät → always die.', 'a|Museum|das|-um → das.', 'a|Computer|der|-er machines → mostly der.', 'a|Wohnung|die|-ung → always die.',
    'a|Essen|das|A verb used as a noun → always das.', 'a|Ärztin|die|-in women → always die.', 'a|Sommer|der|Seasons are always der.',
    'm|What is the article in the plural?|*always die;the same as singular;always der|Plural = die, for every noun.'
  ]
});

COURSE.extend(18, {
  learn: `
## Prefixes that NEVER separate 🔒
Some prefixes stay glued to the verb: **be-, ver-, ent-** (and most verbs with **über-** and **unter-**).
| 🔓 separable | 🔒 inseparable |
|---|---|
| {{Ich kaufe heute ein.}} | {{Ich bezahle heute.}} |
| {{Der Film fängt um 8 an.}} | {{Der Film beginnt um 8.}} |
| {{Ich stehe früh auf.}} | {{Ich verstehe das nicht.}} |
| {{Ich rufe dich an.}} | {{Ich übernachte im Hotel.}} |
> Listen with 🔊: separable prefixes are **stressed** (EINkaufen, AUFstehen). Inseparable ones are not (beZAHlen, verSTEHen).
>> In the past (Chapter 6) the difference matters again: {{eingekauft}} but {{bezahlt}}, without ge-.
`,
  cards: ['verstehen|to understand', 'Ich verstehe das nicht.|I don\'t understand that.', 'Können Sie das bitte wiederholen?|Could you repeat that, please?'],
  ex: [
    'm|Which verb is separable?|*einkaufen;bezahlen;verstehen|ein- separates. be- and ver- never separate.',
    'm|Which verb is NOT separable?|*beginnen;anfangen;aufstehen|be- always stays on the verb.',
    'f|Der Kurs ___ um 9 Uhr. (beginnen)|beginnt|be- stays on: "beginnt", never "ginnt … be".',
    'f|Ich ___ das Wort nicht. (verstehen)|verstehe|ver- stays on the verb.',
    'o|Ich verstehe die Frage nicht.', 'o|Wir kaufen am Samstag ein.',
    't|I don\'t understand that.|Ich verstehe das nicht.~Das verstehe ich nicht.'
  ]
});

COURSE.extend(19, {
  learn: `
## How often? Wie oft? 🔁
| 100% → 0% | |
|---|---|
| {{immer}} | always |
| {{meistens}} | mostly / usually |
| {{oft}} | often |
| {{manchmal}} | sometimes |
| {{selten}} | rarely |
| {{nie}} | never |
ex: Ich frühstücke immer um 7 Uhr. :: I always have breakfast at 7.
ex: Manchmal koche ich am Abend. :: Sometimes I cook in the evening.
ex: Ich gehe selten ins Kino. :: I rarely go to the cinema.
## Counting: einmal, zweimal …
{{einmal}} (once) · {{zweimal}} (twice) · {{dreimal}} … + {{pro Woche}} / {{am Tag}} / {{im Monat}}
ex: Ich mache zweimal pro Woche Sport. :: I do sport twice a week.
ex: Wie oft lernst du Deutsch? — Jeden Tag! :: How often do you study German? — Every day!
>> If the sentence starts with **manchmal / oft / heute**, the verb is STILL in position 2: {{Manchmal ==koche== ich.}}
`,
  cards: ['Wie oft?|How often?', 'meistens|mostly, usually', 'manchmal|sometimes', 'selten|rarely', 'einmal|once', 'zweimal pro Woche|twice a week'],
  ex: [
    'm|0% of the time = ?|*nie;selten;manchmal', 'm|100% of the time = ?|*immer;meistens;oft',
    'f|Ich gehe ___ ins Kino, nur zweimal im Jahr. (rarely)|selten', 'f|Ich trinke ___ Kaffee, jeden Morgen! (always)|immer',
    'm|Manchmal ___ Pasta.|*koche ich;ich koche|Verb in position 2: "Manchmal koche ich".',
    'o|Manchmal koche ich am Abend.', 'o|Ich mache zweimal pro Woche Sport.',
    't|How often do you do sport?|Wie oft machst du Sport?~Wie oft treibst du Sport?'
  ],
  speak: ['Ich lerne jeden Tag Deutsch.|I study German every day.', 'Ich gehe selten ins Kino.|I rarely go to the cinema.']
});

COURSE.extend(21, {
  learn: `
## All the question words ❓
| question word | meaning | example |
|---|---|---|
| {{Wer?}} | who | {{Wer ist das?}} |
| {{Was?}} | what | {{Was machst du?}} |
| {{Wo?}} | where | {{Wo wohnst du?}} |
| {{Woher?}} | where from | {{Woher kommst du?}} |
| {{Wohin?}} | where to | {{Wohin fährst du?}} |
| {{Wann?}} | when | {{Wann beginnt der Kurs?}} |
| {{Wie lange?}} | how long | {{Wie lange dauert der Film?}} |
| {{Wie?}} | how | {{Wie heißt du?}} |
| {{Wie oft?}} | how often | {{Wie oft gehst du ins Kino?}} |
| {{Wie viel?}} | how much | {{Wie viel kostet das?}} |
| {{Warum?}} | why | {{Warum lernst du Deutsch?}} |
>> W-question: question word in position 1, verb in position 2: {{Wo ==wohnst== du?}}. Yes/no question: verb in position 1: {{==Wohnst== du in Berlin?}}
`,
  ex: [
    'm|___ kommst du? — Aus Spanien.|*Woher;Wo;Wohin', 'm|___ kostet das? — 3 Euro.|*Wie viel;Wie oft;Wie lange',
    'm|___ dauert der Kurs? — Zwei Stunden.|*Wie lange;Wann;Wie viel', 'm|___ beginnt der Film? — Um 8 Uhr.|*Wann;Wo;Wie lange',
    'm|___ ist das? — Das ist mein Bruder.|*Wer;Was;Wie', 'm|___ wohnst du? — In Köln.|*Wo;Woher;Wohin',
    'f|___ heißt du? — Ich heiße Tom.|Wie', 'o|Wie oft gehst du ins Kino?', 'o|Wann beginnt der Deutschkurs?'
  ]
});

COURSE.extend(36, {
  learn: `
## To the sea, to the lake: an 🌊
| Wohin? (going there) → Akkusativ | Wo? (being there) → Dativ |
|---|---|
| {{Ich fahre ans Meer.}} (an das) | {{Ich bin am Meer.}} (an dem) |
| {{Wir fahren an den Bodensee.}} | {{Wir sind am Bodensee.}} |
| {{Ich fliege auf die Insel Kreta.}} | {{Ich bin auf der Insel Kreta.}} |
| {{Ich gehe in die Bibliothek.}} | {{Ich bin in der Bibliothek.}} |
| {{Ich gehe ins Kino.}} | {{Ich bin im Kino.}} |
>> Water (sea, lake) → **an**. Islands → **auf**. Buildings and countries with an article → **in**. Going there = Akkusativ (den, die, das). Being there = Dativ (dem, der, dem).
`,
  cards: ['der See|the lake', 'ans Meer|to the seaside', 'am Meer|at the seaside'],
  ex: [
    'f|Im Sommer fahren wir ___ Meer. (to the)|ans', 'f|Wir machen Urlaub ___ Meer. (at the)|am',
    'f|Ich fahre ___ Bodensee. (to the — der See)|an den', 'm|Wir sind zwei Wochen ___ Insel Kreta.|*auf der;an der;in der|Islands → auf. Being there → Dativ: auf der.',
    'm|Ich bin ___ Kino.|*im;ins|Being there (Wo?) → Dativ: in dem = im.', 'm|Ich gehe ___ Kino.|*ins;im|Going there (Wohin?) → Akkusativ: in das = ins.',
    't|We are going to the sea.|Wir fahren ans Meer.~Wir fahren an das Meer.~Wir gehen ans Meer.'
  ]
});

COURSE.extend(54, {
  learn: `
## für, um, durch, gegen, ohne → always Akkusativ 🧲
Memory word used by German teachers: **FUDGO** = **f**ür, **u**m, **d**urch, **g**egen, **o**hne.
| | | example |
|---|---|---|
| {{für}} | for | {{Das Geschenk ist für ==den== Chef.}} |
| {{um}} | at (time) / around | {{um 8 Uhr}} · {{um die Ecke}} |
| {{durch}} | through | {{Wir gehen durch ==den== Park.}} |
| {{gegen}} | against | {{Ich nehme Tabletten gegen Kopfschmerzen.}} |
| {{ohne}} | without | {{Kaffee ohne Milch, bitte.}} |
>> Only masculine shows the change: der → **den**, ein → **einen**, mein → **meinen**, er → **ihn**: {{Die Blumen sind für ==ihn==.}}
`,
  cards: ['gegen|against', 'durch|through', 'Tabletten gegen Kopfschmerzen|tablets for a headache'],
  ex: [
    'f|Ich habe ein Geschenk für ___ Vater. (mein)|meinen', 'f|Wir gehen durch ___ Park. (der)|den',
    'f|Die Blumen sind für ___. (er)|ihn', 'f|Ich gehe nie ohne ___ Hund spazieren. (mein)|meinen',
    'm|Ich nehme eine Tablette ___ Kopfschmerzen.|*gegen;für;ohne', 'm|After für, um, durch, gegen, ohne comes …|*the accusative;the dative;the nominative',
    't|Coffee without milk, please.|Kaffee ohne Milch, bitte.~Einen Kaffee ohne Milch, bitte.'
  ]
});

COURSE.extend(58, {
  learn: `
## Wo? or Wohin? — the two-way prepositions ↔️
{{an}}, {{auf}}, {{hinter}}, {{in}}, {{neben}}, {{über}}, {{unter}}, {{vor}}, {{zwischen}} can take two cases:
| Wo? (where is it?) → Dativ | Wohin? (where to?) → Akkusativ |
|---|---|
| {{Ich bin im Büro.}} | {{Ich gehe ins Büro.}} |
| {{Das Buch liegt auf dem Tisch.}} | {{Ich fahre auf die Insel.}} |
| {{Ich bin am See.}} | {{Ich fahre an den See.}} |
>> At A1 you mostly need **Wo? + Dativ** (where things are). Movement to a place → Akkusativ.
`,
  ex: [
    'm|Der Spiegel hängt ___ Waschbecken.|*über dem;über das|Wo? → Dativ.', 'm|Ich gehe heute ___ Büro.|*ins;im|Wohin? → Akkusativ (in das = ins).',
    'f|Die Lampe steht ___ Tisch. (on the — der Tisch)|auf dem', 'f|Das Handtuch hängt ___ dem Waschbecken und der Waschmaschine. (between)|zwischen'
  ]
});

COURSE.extend(63, {
  learn: `
## Verbs with a fixed partner word 🤝
Some verbs always come with the same little word. Learn them as a package.
| verb + partner | example |
|---|---|
| {{arbeiten als}} | {{Sie arbeitet als Ärztin.}} (no article!) |
| {{gratulieren zu}} (+ Dativ) | {{Ich gratuliere dir zum Geburtstag.}} |
| {{lernen für}} (+ Akk.) | {{Jonas lernt für die Prüfung.}} |
| {{protestieren gegen}} (+ Akk.) | {{Die Piloten protestieren gegen den Plan.}} |
| {{reden über}} / {{sprechen über}} (+ Akk.) | {{Wir reden über die Arbeit.}} |
| {{sprechen mit}} (+ Dativ) | {{Ich spreche mit dem Chef.}} |
| {{etwas unternehmen mit}} (+ Dativ) | {{Wir unternehmen etwas mit der Familie.}} |
`,
  cards: ['gratulieren zu|to congratulate on', 'lernen für|to study for', 'reden über|to talk about', 'protestieren gegen|to protest against', 'sprechen mit|to talk to (a person)'],
  ex: [
    'f|Ich gratuliere dir ___ Geburtstag! (on your)|zum', 'f|Ich lerne ___ die Prüfung.|für', 'f|Wir reden ___ den Urlaub.|über',
    'f|Ich spreche morgen ___ meiner Chefin.|mit', 'f|Er arbeitet ___ Kellner.|als', 'm|Die Leute protestieren ___ den Plan.|*gegen;mit;zu',
    't|I congratulate you on your birthday.|Ich gratuliere dir zum Geburtstag.~Ich gratuliere Ihnen zum Geburtstag.'
  ]
});

COURSE.extend(67, {
  learn: `
## Prepositions by case — the whole book 🧭
| case | prepositions |
|---|---|
| always **Dativ** | {{aus}}, {{bei}}, {{mit}}, {{nach}}, {{seit}}, {{von}}, {{zu}} |
| always **Akkusativ** | {{durch}}, {{für}}, {{gegen}}, {{ohne}}, {{um}} |
| **Wo?** Dativ / **Wohin?** Akk. | {{an}}, {{auf}}, {{hinter}}, {{in}}, {{neben}}, {{über}}, {{unter}}, {{vor}}, {{zwischen}} |
| short forms | am, im, vom, zum, zur, ans, ins |
> Teachers' trick: sing **aus – bei – mit – nach – seit – von – zu** to the tune of "The Blue Danube" waltz. Everyone remembers it!
## Linking words
{{und}} · {{oder}} · {{aber}} · {{denn}} do not change the word order: {{Ich bleibe zu Hause, ==denn== ich ==bin== krank.}}
`
});

COURSE.verbs.push('verstehen|to understand|4||hat verstanden');

/* Every structure in the book's grammar overview → the day(s) where the app teaches it. */
COURSE.grammarMap = [
  { area: 'Verbs', items: [
    ['Present tense: e – st – t – en – t – en', [3]], ['Stems on -t/-d (arbeitest) and -s/-ß/-z (heißt)', [3, 6]],
    ['Vowel change: du sprichst, er fährt, er liest', [6, 12, 13]], ['sein and haben', [3, 8]], ['werden', [63]],
    ['möchte', [11]], ['können', [19]], ['mögen', [22]], ['wollen', [38]], ['müssen', [44]], ['sollen', [54]], ['dürfen', [59]],
    ['Separable verbs (aufstehen, einkaufen)', [18]], ['Inseparable prefixes (be-, ver-, ent-)', [18, 29]],
    ['Perfekt with haben (hat gemacht)', [27]], ['Perfekt of irregular verbs (hat gegessen)', [28]], ['Perfekt with sein, -ieren, prefixes', [29]],
    ['Präteritum: war, hatte', [14, 30]], ['Präteritum: wurde', [63]], ['Modal verbs in the past (konnte, musste…)', [64]],
    ['Imperative (Bleib! Bleibt! Bleiben Sie!)', [55]], ['Polite request: Ich hätte gern …', [24]],
    ['Verbs with dative (helfen, danken, gehören, passen, gefallen)', [60]], ['Verbs with a preposition (lernen für, reden über…)', [63]],
    ['Expressions with sein (geöffnet, bekannt, beliebt)', [25, 62]]] },
  { area: 'Nouns & articles', items: [
    ['der, die, das · ein, eine', [7]], ['Gender clues + colour trick', [7]], ['kein, keine', [9]], ['Plurals (5 patterns)', [9]],
    ['Possessives: mein, dein, sein, ihr, Ihr', [10]], ['Possessives: unser, euer', [38]], ['welcher? dieser', [42]], ['Compound nouns', [23]],
    ['Accusative (den, einen)', [12]], ['Dative (dem, der, den…n)', [34, 35]]] },
  { area: 'Pronouns', items: [
    ['ich, du, er, sie, es, wir, ihr, sie, Sie', [3]], ['Accusative: mich, dich, ihn…', [49]], ['Dative: mir, dir, ihm…', [60]]] },
  { area: 'Adjectives', items: [
    ['Adjectives without article (deutsches Brot)', [25]], ['Endings after der/die/das', [42]], ['Endings after ein/mein/kein', [43]],
    ['Comparative + als (größer als)', [44]], ['Superlative (am größten)', [57]]] },
  { area: 'Prepositions', items: [
    ['Time: um, am, im', [16, 17]], ['Time: vor, nach, zwischen, von … bis, seit', [25, 50]], ['Where from: aus', [2]],
    ['Where to: nach, zu, in, auf, an', [13, 36]], ['Where: in, an, auf, hinter, neben, über, unter, vor, zwischen', [58]],
    ['mit, von, bei + Dativ', [34, 35]], ['für, um, durch, gegen, ohne + Akkusativ', [54]], ['Short forms: am, im, zum, zur, ins', [13, 35]],
    ['Prepositions by case — the full overview', [67]]] },
  { area: 'Adverbs & questions', items: [
    ['Question words (wer, wo, wann, wie oft…)', [2, 21]], ['montags, abends, heute, morgen', [17]], ['How often: immer … nie', [19]],
    ['Directions: geradeaus, links, rechts', [59]], ['gern, lieber · sehr, ein bisschen', [4, 44]]] },
  { area: 'Sentences', items: [
    ['Verb in position 2', [4]], ['Yes/no and W-questions', [3, 4]], ['Sentence bracket (kann … kochen, hat … gemacht)', [18, 19, 27]],
    ['kein or nicht + where nicht goes', [26]], ['und', [30]], ['denn', [40]], ['oder, aber', [52]]] },
  { area: 'Numbers, time & sounds', items: [
    ['Alphabet + pronunciation', [5]], ['Numbers to 1,000,000', [8]], ['Telling the time', [16]], ['Days, months, seasons', [17, 37]], ['Dates: am ersten Mai', [48]]] }
];
