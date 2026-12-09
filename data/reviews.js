/* Review and exam days. "pull" adds random exercises from earlier days of the given chapters. */
COURSE.addDay({
  n: 21, ch: 0, type: 'review', title: 'Big review: Chapters 1–4',
  sub: 'No new words today. A mixed test of everything from the first four chapters.',
  learn: `
## Why review days? 🧠
Your brain forgets fast — unless you pull things back out of memory (active recall). Today: a mixed test from Chapters 1–4. Anything you miss goes into your **mistake bank**.

## Quick recap
| topic | remember |
|---|---|
| verb endings | e – st – t – en – t – en |
| verb position | always position 2 (yes/no question: position 1) |
| sein | bin, bist, ist, sind, seid, sind |
| haben | habe, hast, hat, haben, habt, haben |
| articles | der / die / das · ein / eine / ein · kein / keine |
| accusative | only masc. changes: den, einen, keinen |
| possessives | mein, dein, sein, ihr, Ihr (+e for fem./plural) |
| möchte / können | 2nd verb at the END |
| separable verbs | Ich stehe um 7 Uhr ==auf==. |
| time | halb elf = 10:30! · am Montag · um 8 Uhr |

> Tip: after the test, open **Practice → Fix my mistakes**.
`,
  ex: [
    'f|Ich ___ Anna und ich ___ aus Polen. (sein / kommen)|bin;komme', 'f|___ du Englisch? (sprechen)|Sprichst', 'f|Er ___ als Lehrer. (arbeiten)|arbeitet',
    'f|Das ist ___ Tasche. (my)|meine', 'f|Ich möchte ___ Kaffee. (a)|einen', 'f|Ich ___ um 7 Uhr ___. (aufstehen)|stehe;auf', 'm|"halb drei" =|*2:30;3:30',
    'o|Am Montag kann ich leider nicht.', 't|Where do you live? (Sie)|Wo wohnen Sie?'
  ],
  pull: { chs: [1, 2, 3, 4], count: 16 },
  speak: ['Ich heiße … und komme aus … Ich wohne in …|Introduce yourself', 'Ich bin … von Beruf.|Your job', 'Ich stehe um … Uhr auf.|Your morning', 'Ich möchte bitte einen Kaffee mit Milch.|Order a coffee']
});

COURSE.addDay({
  n: 33, ch: 0, type: 'review', title: 'Big review: Chapters 5–6',
  sub: 'Food, restaurant, negation and — most importantly — the Perfekt.',
  learn: `
## Recap 🍽️⏮️
| topic | remember |
|---|---|
| mögen | mag, magst, mag, mögen, mögt, mögen |
| polite ordering | Ich hätte gern … |
| compounds | last word decides: der Tomatensaft |
| adjective, no article | französischer Käse / deutsches Brot |
| kein vs nicht | kein → nouns with ein/none · nicht → rest |
| Perfekt | haben/sein (pos. 2) + Partizip II (END) |
| sein-verbs | gehen, fahren, fliegen, kommen, aufstehen, bleiben |
| Partizip | ge…t · ge…en · -iert · ein==ge==kauft · besucht |
| war / hatte | for sein & haben in the past |

Then go to **Practice → Perfekt drill** for 5 extra minutes if you have time.
`,
  ex: [
    'f|Ich ___ keinen Fisch. (mögen)|mag', 'f|Ich habe gestern viel ___. (arbeiten)|gearbeitet', 'f|Wir ___ ins Kino ___. (gehen, Perfekt)|sind;gegangen',
    'f|Sie hat einen Brief ___. (schreiben)|geschrieben', 'f|Ich ___ keine Zeit. (haben, past)|hatte', 'm|"Ich esse den Salat ___."|*nicht;keinen',
    'o|Was hast du am Wochenende gemacht?', 't|I got up at 8.|Ich bin um 8 Uhr aufgestanden.~Ich bin um acht Uhr aufgestanden.'
  ],
  pull: { chs: [5, 6], count: 18 },
  speak: ['Was hast du gestern gemacht?|What did you do yesterday?', 'Gestern bin ich … und habe …|Tell your day in the past', 'Ich hätte gern …|Order in a restaurant']
});

COURSE.addDay({
  n: 46, ch: 0, type: 'review', title: 'Big review: Chapters 7–8',
  sub: 'Dative, directions, weather, adjective endings, comparatives.',
  learn: `
## Recap 🚆👗
| topic | remember |
|---|---|
| dative | dem / der / dem / den…n · einem / einer / einem |
| dative after | mit, zu, nach, bei, von, aus, seit |
| short forms | zum, zur, im, am, beim, vom |
| Wohin? | nach Berlin · in die Türkei · zum Arzt · nach Hause |
| wollen | will, willst, will, wollen, wollt, wollen |
| denn | reason, verb stays in position 2 |
| adj. after der | -e (5 boxes) / -en (rest) |
| adj. after ein | ein schwarzer Anzug · ein weißes Kleid |
| comparative | -er + als · besser, lieber, mehr |
| müssen | muss, musst, muss … |
`,
  ex: [
    'f|Ich fahre mit ___ Bus.|dem', 'f|Wir fahren ___ die Schweiz.|in', 'f|Ich gehe ___ Arzt. (zu + dem)|zum', 'f|Ich suche einen grün___ Pullover.|en',
    'f|Das ist ein schön___ Kleid.|es', 'f|Tee ist ___ als Kaffee. (gut)|besser', 'f|Wohin ___ du fahren? (wollen)|willst',
    'o|Ich nehme einen Schirm mit, denn es regnet.'
  ],
  pull: { chs: [7, 8], count: 18 },
  speak: ['Ich fahre mit dem Zug zur Arbeit.|I take the train to work.', 'Im Sommer will ich nach … fahren.|Holiday plans', 'Ich trage heute einen … Pullover.|What you\'re wearing']
});

COURSE.addDay({
  n: 66, ch: 0, type: 'test', title: 'Exam practice: reading & writing (Start Deutsch 1 style)',
  sub: 'Practice like the real A1 exam: short texts, signs, a form and a short message.',
  learn: `
## The A1 exam ("Start Deutsch 1") 📝
The book ends with a practice test for the official A1 exam. It has 4 parts:
| part | what you do |
|---|---|
| **Hören** (listening) | short announcements & phone messages |
| **Lesen** (reading) | short notes, ads, signs — right or wrong? |
| **Schreiben** (writing) | fill in a form + write a short message (~30 words) |
| **Sprechen** (speaking) | introduce yourself, ask & answer questions, make requests |

Today: reading + writing. Tomorrow: grammar. Last day: speaking.

## Writing a short message — the recipe ✍️
1. Greeting: {{Liebe Anna,}} / {{Sehr geehrte Damen und Herren,}}
2. Why you write: {{vielen Dank für die Einladung.}}
3. Answer all points the task asks for (usually 3!).
4. Ending: {{Viele Grüße}} / {{Mit freundlichen Grüßen}} + your name

Example — "You can't come to Anna's party on Saturday. Say sorry, give a reason, suggest another day":
ex: Liebe Anna,
ex: vielen Dank für die Einladung! Leider kann ich am Samstag nicht kommen, denn ich muss arbeiten.
ex: Hast du am Sonntag Zeit? Dann können wir zusammen Kaffee trinken.
ex: Viele Grüße, Tom

## Reading signs 🪧
{{Geöffnet}} open · {{Geschlossen}} closed · {{Rauchen verboten}} no smoking · {{Ausgang}} exit · {{Eingang}} entrance · {{Kasse}} till · {{Sonderangebot}} special offer · {{Ruhetag}} closing day
`,
  cards: ['der Eingang|entrance', 'der Ausgang|exit', 'verboten|forbidden', 'das Sonderangebot|special offer', 'der Ruhetag|closing day (shop/restaurant)', 'die Kasse|till / checkout'],
  ex: [
    'm|Sign: "Montag Ruhetag". Can you eat there on Monday?|*No;Yes', 'm|Sign at the shop door: "Geöffnet Mo–Fr 9–18 Uhr". Saturday 10:00?|*closed;open',
    'm|"Rauchen verboten" =|*No smoking;Smoking area;Smoking allowed', 'm|Note: "Bin in der Mensa, komme um 14 Uhr zurück. Lisa." Where is Lisa?|*in the canteen;in the library;at home',
    'm|Ad: "Zimmer frei, 350 € warm, ab 1. März, nur Nichtraucher." Can a smoker rent it?|*No;Yes',
    'm|"Der Zug nach München fährt heute von Gleis 7 statt Gleis 4." Which platform?|*7;4',
    'm|E-mail: "Der Deutschkurs beginnt nicht am Montag, sondern am Mittwoch." When does the course start?|*Wednesday;Monday',
    'f|Formular — Vorname: Anna · ___: Schmidt (surname)|Familienname~Nachname~Name', 'f|Geburts___: 12.03.1999 (date of birth)|datum',
    'f|Liebe Anna, vielen Dank für die ___! (invitation)|Einladung', 'f|Leider ___ ich am Samstag nicht kommen. (können)|kann', 'f|…, ___ ich muss arbeiten. (because)|denn',
    'f|Hast du am Sonntag ___? (time)|Zeit', 'f|Viele ___, Tom|Grüße~Gruesse',
    'o|Leider kann ich am Samstag nicht kommen.', 'o|Können wir uns am Sonntag treffen?',
    't|Thank you for the invitation.|Vielen Dank für die Einladung.~Danke für die Einladung.', 't|I would like to book a room for two nights.|Ich möchte ein Zimmer für zwei Nächte buchen.~Ich möchte ein Zimmer für zwei Nächte reservieren.'
  ],
  speak: ['Liebe Anna, vielen Dank für die Einladung!|Dear Anna, thanks for the invitation!', 'Leider kann ich nicht kommen, denn ich muss arbeiten.|Sorry, I can\'t, I have to work.', 'Hast du am Sonntag Zeit?|Are you free on Sunday?']
});

COURSE.addDay({
  n: 67, ch: 0, type: 'test', title: 'Final grammar test: the whole book',
  sub: 'One big mixed test from all 12 chapters. Aim for 75%+.',
  learn: `
## The whole book on one page 🗺️
| | |
|---|---|
| present tense | e – st – t – en – t – en · vowel change: du sprichst, er fährt |
| position 2 | the verb is always the 2nd element |
| sentence bracket | modal / haben / sein in pos. 2 — infinitive / Partizip / prefix at the END |
| cases | Nom. der · Akk. den · Dat. dem / der / dem / den…n |
| pronouns | ich – mich – mir · du – dich – dir · er – ihn – ihm |
| Perfekt | haben / sein + Partizip II |
| Präteritum | war, hatte, konnte, musste, wollte, durfte, sollte, wurde |
| adjectives | der neue / ein neuer / neuer (Nom. masc.) |
| comparison | schön – schöner (als) – am schönsten |
| imperative | Komm! Kommt! Kommen Sie! |
| conjunctions | und, oder, aber, denn (no change in word order) |
| prepositions | Akk.: für, ohne, durch, gegen · Dat.: mit, zu, nach, bei, von, aus, seit · both (Wo/Wohin): an, auf, hinter, in, neben, über, unter, vor, zwischen |

Take a deep breath. You've got this. 💪
`,
  ex: [
    'f|Wir ___ seit drei Monaten Deutsch. (lernen)|lernen', 'f|Er ___ gern Bücher. (lesen)|liest', 'f|Gestern ___ ich ins Kino ___. (gehen)|bin;gegangen', 'f|Ich danke ___. (you, du)|dir',
    'f|Ich rufe ___ morgen an. (you, du)|dich', 'f|Das ist der ___ Film. (gut, superlative)|beste', 'f|Ich hätte gern einen schwarz___ Kaffee.|en', 'f|(du) nehmen → ___ den Bus!|Nimm',
    'f|Ich ___ gestern nicht kommen. (können, past)|konnte'
  ],
  pull: { chs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], count: 26 },
  speak: ['Was hast du am Wochenende gemacht?|What did you do at the weekend?', 'Kannst du mir helfen?|Can you help me?']
});

COURSE.addDay({
  n: 68, ch: 0, type: 'test', title: 'Final day: speaking exam + celebration 🏆',
  sub: 'Practise the 3 parts of the A1 speaking exam out loud. Then celebrate!',
  learn: `
## Speaking exam, part 1: introduce yourself 🙋
Cover these keywords (they're on a card in the exam): **Name · Alter · Land · Wohnort · Sprachen · Beruf · Hobby**
ex: Ich heiße … Ich bin … Jahre alt.
ex: Ich komme aus … und wohne in …
ex: Ich spreche Englisch und ein bisschen Deutsch.
ex: Ich bin Student. / Ich arbeite als …
ex: In meiner Freizeit spiele ich gern Fußball.
Then you spell your name and say a number (phone, postcode).

## Part 2: ask & answer about a topic 💬
You get a card with a topic (e.g. *Essen*) and a word (e.g. *Frühstück*). Make a question, your partner answers.
ex: Was isst du zum Frühstück? – Ich esse Brot mit Käse.
ex: Wann stehst du am Wochenende auf? – Um zehn Uhr.
ex: Was machst du am Abend? – Ich sehe fern.

## Part 3: make a request & react 🙏
You get a picture (e.g. a window, a pen) → make a polite request:
ex: Können Sie bitte das Fenster öffnen? – Ja, gern.
ex: Hast du einen Stift für mich? – Ja, hier bitte.
ex: Ich hätte gern ein Glas Wasser, bitte.

## 🎉 You did it
You've gone through the whole book. Keep doing your daily flashcards — 10 minutes a day keeps it all alive.
`,
  ex: [
    'f|Ich ___ 25 Jahre alt. (sein)|bin', 'f|Was ___ du zum Frühstück? (essen)|isst', 'f|Wann ___ du am Wochenende ___? (aufstehen)|stehst;auf',
    'f|___ Sie bitte das Fenster öffnen? (können)|Können', 'f|Hast du einen Stift ___ mich?|für', 'f|Ich ___ gern ein Glas Wasser. (polite)|hätte',
    'o|In meiner Freizeit spiele ich gern Fußball.', 'o|Können Sie mir bitte helfen?', 'o|Wie ist Ihre Telefonnummer?',
    't|How old are you? (du)|Wie alt bist du?', 't|Could you please repeat that? (Sie, können)|Können Sie das bitte wiederholen?'
  ],
  speak: [
    'Ich heiße … Ich bin … Jahre alt.|Name, age', 'Ich komme aus … und wohne in …|Country, city', 'Ich spreche … und ein bisschen Deutsch.|Languages',
    'Ich bin … von Beruf. / Ich studiere …|Job / studies', 'In meiner Freizeit … ich gern …|Hobby', 'Was isst du zum Frühstück?|Ask a question',
    'Können Sie bitte das Fenster öffnen?|Polite request', 'Können Sie das bitte wiederholen?|Ask to repeat'
  ]
});
