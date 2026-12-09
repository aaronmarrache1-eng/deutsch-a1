COURSE.addChapter(1, {
  title: 'Hallo und guten Tag', en: 'Hello and good day',
  sheet: `
## Saying hi & bye
| Situation | German |
|---|---|
| morning | {{Guten Morgen!}} |
| day | {{Guten Tag!}} / {{Hallo!}} |
| evening | {{Guten Abend!}} |
| night / going to bed | {{Gute Nacht!}} |
| bye (formal) | {{Auf Wiedersehen!}} |
| bye (friends) | {{Tschüss!}} |
## Verb endings (present tense)
| | wohnen | kommen | heißen | sprechen | sein |
|---|---|---|---|---|---|
| ich | wohn==e== | komm==e== | heiß==e== | sprech==e== | ==bin== |
| du | wohn==st== | komm==st== | heiß==t== | spr==i==ch==st== | ==bist== |
| er/sie/es | wohn==t== | komm==t== | heiß==t== | spr==i==ch==t== | ==ist== |
| wir | wohn==en== | komm==en== | heiß==en== | sprech==en== | ==sind== |
| ihr | wohn==t== | komm==t== | heiß==t== | sprech==t== | ==seid== |
| sie / Sie | wohn==en== | komm==en== | heiß==en== | sprech==en== | ==sind== |
## Word order
>> The verb is ALWAYS in position 2 in a normal sentence: {{Ich ==wohne== in Köln.}} / {{Jetzt ==lerne== ich Deutsch.}}
>> W-question: question word first, verb second: {{Wo ==wohnen== Sie?}}
>> Yes/no question: verb first: {{==Wohnen== Sie in Berlin?}}
## Little words
- {{aus}} = from (country/city): {{Ich komme aus Spanien.}}
- {{in}} = in (city): {{Ich wohne in Madrid.}}
- {{gern}} = like to: {{Ich spiele gern Tennis.}}
- {{nicht}} = not: {{Ich koche nicht gern.}}
- {{und}} = and · {{oder}} = or
`});

COURSE.addDay({
  n: 1, ch: 1, title: 'Hallo! Saying hello and goodbye', mins: 8,
  sub: 'Your very first German words: greetings, goodbyes and how to say your name.',
  learn: `
## Welcome! 👋
German greetings depend on the **time of day** — just like English "good morning / good evening".

| When? | German | English |
|---|---|---|
| ☀️ morning (till ~11) | {{Guten Morgen!}} | Good morning! |
| 🌤️ daytime | {{Guten Tag!}} | Good day / Hello! |
| 🌆 evening (from ~6pm) | {{Guten Abend!}} | Good evening! |
| 🌙 bedtime | {{Gute Nacht!}} | Good night! |
| 😊 any time, casual | {{Hallo!}} | Hi! |

> **Gute Nacht** is only for going to bed. If you *arrive* somewhere at 10pm, you still say {{Guten Abend!}}

## Saying goodbye
- {{Auf Wiedersehen!}} — goodbye (polite, e.g. in a shop). Literally "until we see again".
- {{Tschüss!}} — bye! (friends, family, also shops in everyday life)

## Austria 🇦🇹 and Switzerland 🇨🇭
German is spoken there too, with a few own words:
- Austria: {{Grüß Gott!}} (hello), {{Servus!}} (hi AND bye!)
- Switzerland: {{Grüezi!}} (hello), {{Salü!}} (hi), {{Adieu!}} (bye)

## Magic little words
ex: Bitte. :: Please. / You're welcome.
ex: Danke. :: Thank you.
ex: Guten Appetit! :: Enjoy your meal!

## Who are you? Your name
There are **three ways** to say your name. All mean the same:
ex: Ich heiße Anna. :: My name is Anna. (lit. "I am called Anna")
ex: Ich bin Anna. :: I am Anna.
ex: Mein Name ist Anna. :: My name is Anna.

And to ask:
ex: Wie heißen Sie? :: What's your name? (polite)
ex: Wie heißt du? :: What's your name? (friends)
ex: Wer sind Sie? :: Who are you? (polite)

>> **Sie or du?** German has two "you"s. **Sie** (always with a capital S) is polite — for strangers, shop staff, your boss. **du** is for friends, family, kids and other young people. When in doubt, start with **Sie**.
`,
  cards: [
    'Hallo!|Hi! / Hello!', 'Guten Morgen!|Good morning!', 'Guten Tag!|Good day! / Hello! (daytime)', 'Guten Abend!|Good evening!',
    'Gute Nacht!|Good night! (going to bed)', 'Auf Wiedersehen!|Goodbye! (polite)', 'Tschüss!|Bye!', 'Bitte.|Please. / You\'re welcome.',
    'Danke.|Thank you.', 'Guten Appetit!|Enjoy your meal!', 'Ich heiße …|My name is … (I am called …)', 'Mein Name ist …|My name is …',
    'Wie heißen Sie?|What is your name? (polite)', 'Wie heißt du?|What is your name? (informal)', 'Wer sind Sie?|Who are you? (polite)',
    'Grüß Gott!|Hello! (Austria / South Germany)', 'Grüezi!|Hello! (Switzerland)'
  ],
  ex: [
    'm|It is 8:00 in the morning. You meet your neighbour. You say:|*Guten Morgen!;Gute Nacht!;Guten Abend!|Morning = **Morgen**.',
    'm|It is 7pm. You walk into a restaurant. You say:|*Guten Abend!;Gute Nacht!;Guten Morgen!|{{Gute Nacht}} is only for going to bed.',
    'm|You leave a shop. Polite goodbye:|*Auf Wiedersehen!;Guten Tag!;Grüezi!|{{Auf Wiedersehen}} = until we see each other again.',
    'm|Which greeting would you hear in Switzerland?|*Grüezi!;Grüß Gott!;Servus!|{{Grüß Gott}} and {{Servus}} are Austrian/Bavarian.',
    'm|Your friend gives you a coffee. You say:|*Danke!;Bitte!;Tschüss!|Danke = thank you. Bitte = please / you\'re welcome.',
    'm|You talk to a new colleague who is 60. Which question?|*Wie heißen Sie?;Wie heißt du?|Strangers and older people → polite **Sie**.',
    'm|You talk to a 7-year-old child. Which question?|*Wie heißt du?;Wie heißen Sie?|Kids, friends, family → **du**.',
    'f|Guten ___! (morning)|Morgen',
    'f|Guten ___! (evening)|Abend',
    'f|Gute ___! (going to sleep)|Nacht',
    'f|Mein ___ ist Lukas.|Name|{{Name}} is a noun → capital N. All German nouns start with a capital letter!',
    'f|Ich ___ Lukas. (am called)|heiße~heisse|heißen → ich heiß**e**.',
    'f|Wie ___ Sie?|heißen~heissen',
    'f|Wie ___ du?|heißt~heisst',
    'o|Ich heiße Maria.',
    'o|Wie heißen Sie?',
    'o|Mein Name ist Paul.',
    't|My name is Tom. (use "heißen")|Ich heiße Tom.',
    't|Who are you? (polite)|Wer sind Sie?',
    'x|Guten Morgen=Good morning;Tschüss=Bye;Danke=Thank you;Bitte=Please;Gute Nacht=Good night|Match German and English'
  ],
  speak: ['Guten Morgen!|Good morning!', 'Guten Tag! Ich heiße …|Hello! My name is …', 'Mein Name ist …|My name is …', 'Wie heißen Sie?|What\'s your name? (polite)', 'Auf Wiedersehen!|Goodbye!', 'Tschüss!|Bye!']
});

COURSE.addDay({
  n: 2, ch: 1, title: 'Where are you from? Where do you live?', mins: 9,
  sub: 'Countries, cities, and your first verb endings: ich / du / Sie.',
  learn: `
## Three super-useful questions
ex: Woher kommen Sie? :: Where are you from? (polite)
ex: Ich komme aus Spanien. :: I come from Spain.
ex: Wo wohnen Sie? :: Where do you live? (polite)
ex: Ich wohne in Madrid. :: I live in Madrid.
ex: Wie heißen Sie? :: What's your name?

> **woher** = where FROM → answer with {{aus}}. **wo** = where → answer with {{in}}.
> Short answers are fine too: {{Woher kommst du?}} – {{Aus Polen.}}

## Verb endings — like LEGO 🧱
A German verb has a **stem** + an **ending**. You take the infinitive, chop off **-en**, and click on a new ending depending on WHO does it.

wohn==en== → stem **wohn-**

| who | ending | wohnen | kommen |
|---|---|---|---|
| ich (I) | ==-e== | ich wohn==e== | ich komm==e== |
| du (you, friend) | ==-st== | du wohn==st== | du komm==st== |
| Sie (you, polite) | ==-en== | Sie wohn==en== | Sie komm==en== |

>> Easy memory trick: **du** always ends in **-st** (du wohnst, du kommst). **Sie** looks just like the infinitive (wohnen, kommen).

**heißen** is a bit special: its stem already ends in **ß** (an "s" sound), so **du** only gets **-t**:
ex: ich heiße – du heißt – Sie heißen

## Countries 🌍
Most countries have **no article**: {{aus Deutschland}}, {{aus Italien}}, {{in Spanien}}.
A few countries come WITH an article — learn them as a package:
ex: aus der Schweiz :: from Switzerland
ex: aus der Türkei :: from Turkey
ex: aus den Niederlanden :: from the Netherlands

| Country | | Country | |
|---|---|---|---|
| {{Deutschland}} | Germany | {{Österreich}} | Austria |
| {{Frankreich}} | France | {{Italien}} | Italy |
| {{Spanien}} | Spain | {{Portugal}} | Portugal |
| {{Polen}} | Poland | {{Russland}} | Russia |
| {{Großbritannien}} | Great Britain | {{Griechenland}} | Greece |
| {{Schweden}} | Sweden | {{Dänemark}} | Denmark |
| {{Ungarn}} | Hungary | {{Tschechien}} | Czechia |
| {{Marokko}} | Morocco | {{die Schweiz}} | Switzerland |

> Say "and you?": {{Und Sie?}} / {{Und du?}} — super handy to keep a chat going.
`,
  cards: [
    'Woher kommen Sie?|Where are you from? (polite)', 'Woher kommst du?|Where are you from? (informal)', 'Ich komme aus …|I come from …',
    'Wo wohnen Sie?|Where do you live? (polite)', 'Wo wohnst du?|Where do you live? (informal)', 'Ich wohne in …|I live in …',
    'Und Sie?|And you? (polite)', 'Und du?|And you? (informal)', 'Deutschland|Germany', 'Österreich|Austria', 'die Schweiz|Switzerland',
    'Frankreich|France', 'Italien|Italy', 'Spanien|Spain', 'Großbritannien|Great Britain', 'die Türkei|Turkey', 'die Niederlande|the Netherlands',
    'Griechenland|Greece', 'Polen|Poland', 'Russland|Russia'
  ],
  ex: [
    'f|Woher ___ Sie? – Ich ___ aus Italien.|kommen;komme',
    'f|Wo ___ du? – Ich ___ in Hamburg.|wohnst;wohne',
    'f|Woher ___ du?|kommst',
    'f|Wie ___ du?|heißt~heisst',
    'f|Ich komme ___ Frankreich.|aus|Where FROM → {{aus}}.',
    'f|Ich wohne ___ Berlin.|in',
    'f|Ich komme aus ___ Schweiz.|der|{{die Schweiz}} → aus **der** Schweiz.',
    'f|Lena kommt aus ___ Türkei.|der',
    'm|___ wohnst du? – In Köln.|*Wo;Woher;Wie|Answer is "In Köln" → place → **Wo**.',
    'm|___ kommen Sie? – Aus Polen.|*Woher;Wo;Wer|"Aus …" answers **Woher**.',
    'm|___ heißt du? – Lena.|*Wie;Wo;Woher',
    'c|wohnen|wohne,wohnst,wohnt,wohnen,wohnt,wohnen|Today you only met ich, du, Sie — try the others with the pattern: er -t, wir -en, ihr -t, sie -en. (You learn them properly tomorrow!)',
    'o|Woher kommen Sie?',
    'o|Ich wohne in Wien.',
    'o|Ich komme aus der Schweiz.',
    't|Where do you live? (informal)|Wo wohnst du?',
    't|I come from Germany.|Ich komme aus Deutschland.',
    't|Where are you from? (polite)|Woher kommen Sie?',
    'x|Frankreich=France;Spanien=Spain;Österreich=Austria;Griechenland=Greece;Ungarn=Hungary|Match the countries'
  ],
  speak: ['Ich komme aus …|I come from …', 'Ich wohne in …|I live in …', 'Woher kommen Sie?|Where are you from?', 'Wo wohnst du?|Where do you live?', 'Ich komme aus der Schweiz. Und du?|I\'m from Switzerland. And you?']
});

COURSE.addDay({
  n: 3, ch: 1, title: 'I, you, he, she… — the whole verb family', mins: 10,
  sub: 'All personal pronouns, the full present tense, the verb "sein" and languages.',
  learn: `
## Personal pronouns = the "who"
| German | English | example |
|---|---|---|
| {{ich}} | I | {{Ich heiße Michael.}} |
| {{du}} | you (one friend) | {{Wie heißt du?}} |
| {{er}} | he | {{Das ist Erik. Er kommt aus Dänemark.}} |
| {{sie}} | she | {{Das ist Paola. Sie kommt aus Italien.}} |
| {{es}} | it | |
| {{wir}} | we | {{Wir lernen Deutsch.}} |
| {{ihr}} | you (several friends) | {{Welche Sprachen sprecht ihr?}} |
| {{sie}} | they | {{Sie kommen aus Italien.}} |
| {{Sie}} | you (polite, 1 or more people) | {{Wie heißen Sie?}} |

> Yes, **sie** appears 3 times! The verb ending tells you which: **sie kommt** = she comes. **sie kommen** = they come. **Sie kommen** (capital) = you come (polite).

## The full ending pattern 🧱
| | endings | wohnen | machen |
|---|---|---|---|
| ich | -e | wohn==e== | mach==e== |
| du | -st | wohn==st== | mach==st== |
| er/sie/es | -t | wohn==t== | mach==t== |
| wir | -en | wohn==en== | mach==en== |
| ihr | -t | wohn==t== | mach==t== |
| sie/Sie | -en | wohn==en== | mach==en== |

>> Sing it like a song: **e – st – t – en – t – en**. That's 90% of all German verbs!

## Special verb 1: sprechen (to speak) — the vowel jumps
For **du** and **er/sie/es** the **e** changes into **i**:
ex: ich spreche – du spr==i==chst – er spr==i==cht – wir sprechen – ihr sprecht – sie sprechen

## Special verb 2: sein (to be) — totally irregular, just learn it
| ich ==bin== | wir ==sind== |
|---|---|
| du ==bist== | ihr ==seid== |
| er/sie/es ==ist== | sie/Sie ==sind== |

ex: Ich bin Peter. :: I am Peter.
ex: Das ist Erik. :: This is Erik.
ex: Wer sind Sie? :: Who are you?

## Languages 🗣️
Languages end in **-isch** a lot, and you write them with a capital letter:
{{Deutsch}}, {{Englisch}}, {{Französisch}}, {{Spanisch}}, {{Italienisch}}, {{Russisch}}, {{Polnisch}}, {{Türkisch}}, {{Arabisch}}, {{Griechisch}}, {{Portugiesisch}}, {{Niederländisch}}…
ex: Welche Sprachen sprechen Sie? :: Which languages do you speak?
ex: Ich spreche Englisch und ein bisschen Deutsch. :: I speak English and a bit of German.
ex: Ich lerne jetzt Deutsch. :: I'm learning German now.
`,
  cards: [
    'ich|I', 'du|you (one friend)', 'er|he', 'sie|she / they', 'es|it', 'wir|we', 'ihr|you (several friends)', 'Sie|you (polite)',
    'sein|to be', 'sprechen|to speak', 'lernen|to learn', 'machen|to do / to make',
    'Welche Sprachen sprechen Sie?|Which languages do you speak?', 'Ich spreche Englisch.|I speak English.', 'ein bisschen|a little bit',
    'Ich lerne jetzt Deutsch.|I am learning German now.', 'Deutsch|German (language)', 'Englisch|English (language)', 'Französisch|French (language)',
    'Spanisch|Spanish (language)', 'Das ist …|This is …'
  ],
  ex: [
    'c|kommen|komme,kommst,kommt,kommen,kommt,kommen',
    'c|lernen|lerne,lernst,lernt,lernen,lernt,lernen',
    'c|sein|bin,bist,ist,sind,seid,sind|Totally irregular — just learn it like a poem.',
    'c|sprechen|spreche,sprichst,spricht,sprechen,sprecht,sprechen|e → i only for du and er/sie/es.',
    'f|Wir ___ Deutsch. (lernen)|lernen',
    'f|Paola ___ aus Italien. (kommen)|kommt',
    'f|Ihr ___ in Berlin. (wohnen)|wohnt',
    'f|Er ___ Spanisch. (sprechen)|spricht',
    'f|___ du Englisch? (sprechen)|Sprichst',
    'f|Ich ___ Peter. Das ___ Anna. (sein)|bin;ist',
    'f|Wir ___ aus Polen. Woher ___ ihr? (sein / kommen)|sind;kommt',
    'm|Erik und Paola ___ aus Dänemark und Italien.|*kommen;kommt;kommst|Erik and Paola = **sie** (they) → -en.',
    'm|"Sie kommt aus Rom." Who comes from Rome?|*she;they;you (polite)|Ending **-t** → she. They would be "sie komm**en**".',
    'm|"Sie kommen aus Rom." Who?|*they;she|Small **sie** + -en = they. (Capital Sie at the start of a sentence could also be polite "you"!)',
    'f|Welche Sprachen ___ ihr? (sprechen)|sprecht|ihr → -t, and NO vowel change (only du + er/sie/es change).',
    'o|Ich spreche ein bisschen Deutsch.',
    'o|Welche Sprachen sprechen Sie?',
    't|We are learning German.|Wir lernen Deutsch.',
    't|She speaks French.|Sie spricht Französisch.',
    'x|ich=bin;du=bist;er=ist;wir=sind;ihr=seid|Match the forms of "sein"'
  ],
  speak: ['Ich spreche Englisch und ein bisschen Deutsch.|I speak English and a bit of German.', 'Ich lerne jetzt Deutsch.|I\'m learning German now.', 'Welche Sprachen sprechen Sie?|Which languages do you speak?', 'Das ist Erik. Er kommt aus Dänemark.|This is Erik. He\'s from Denmark.', 'Wir sind aus Spanien.|We are from Spain.']
});

COURSE.addDay({
  n: 4, ch: 1, title: 'Hobbies, "gern" and the verb-in-position-2 rule', mins: 10,
  sub: 'Talk about what you like doing — and learn the most important rule of German word order.',
  learn: `
## gern = "I like doing it" ❤️
German doesn't say "I like to dance". It says "I dance **gladly**": put {{gern}} after the verb.
ex: Ich tanze gern. :: I like dancing.
ex: Ich spiele gern Fußball. :: I like playing football.
ex: Hörst du gern Musik? :: Do you like listening to music?
ex: Was machen Sie gern? :: What do you like doing?

Not liking: add {{nicht}} before gern.
ex: Ich koche nicht gern. :: I don't like cooking.
ex: Ich koche nicht so gern. :: I don't really like cooking.

## Hobby verbs
| verb | | example |
|---|---|---|
| {{spielen}} | to play | {{Ich spiele gern Tennis.}} |
| {{hören}} | to listen / hear | {{Er hört gern Musik.}} |
| {{kochen}} | to cook | {{Er kocht gern.}} |
| {{tanzen}} | to dance | {{Wir tanzen gern.}} |
| {{schwimmen}} | to swim | {{Ihr schwimmt gern.}} |
| {{fotografieren}} | to take photos | {{Sie fotografieren gern.}} |
| {{Gymnastik machen}} | to do exercises | {{Sie macht gern Gymnastik.}} |

> **tanzen** is like heißen: stem ends in **z** (sounds like "ts"), so: du tanz**t** (not tanzst).

## THE rule: the verb is in position 2 🥈
Think of a sentence as a train. The **verb is always the 2nd wagon**. Position 1 can be the subject, a time word, a question word…

| Position 1 | Position 2 (verb!) | rest |
|---|---|---|
| Ich | ==lerne== | jetzt Deutsch. |
| Jetzt | ==lerne== | ich Deutsch. |
| Mein Name | ==ist== | Maria Martinez. |
| Wo | ==wohnen== | Sie? |

>> If something else (like **jetzt** = now) stands in position 1, the subject jumps BEHIND the verb: ~~Jetzt ich lerne~~ → **Jetzt lerne ich**.

**Yes/No questions** are the exception: the verb goes to **position 1**.
ex: Wohnen Sie in Berlin? :: Do you live in Berlin?
ex: Spielst du gern Fußball? :: Do you like playing football?

## Reacting in a conversation 💬
ex: Ich koche gern. – Ich auch! :: I like cooking. – Me too!
ex: Ich lerne jetzt Griechisch. – Interessant! :: Interesting!
ex: Lars tanzt gern. – Wirklich? :: Really?
ex: Toll! / Super! :: Great!

## und & oder
{{und}} = and, {{oder}} = or. They do NOT change word order.
ex: Ich spreche Englisch und Französisch. :: I speak English and French.
ex: Man sagt Servus oder Tschüss. :: You say Servus or Tschüss.
`,
  cards: [
    'gern|gladly (= like doing)', 'Was machen Sie gern?|What do you like doing? (polite)', 'Was machst du gern?|What do you like doing? (informal)',
    'Ich spiele gern Fußball.|I like playing football.', 'spielen|to play', 'hören|to hear / to listen', 'kochen|to cook', 'tanzen|to dance',
    'schwimmen|to swim', 'fotografieren|to take photos', 'nicht|not', 'Ich auch!|Me too!', 'Wirklich?|Really?', 'Interessant!|Interesting!',
    'Toll!|Great!', 'jetzt|now', 'und|and', 'oder|or', 'die Musik|music', 'das Hobby|hobby|pl. die Hobbys'
  ],
  ex: [
    'f|Ich spiele ___ Tennis. (like)|gern~gerne',
    'f|Ich koche ___ gern. (not)|nicht',
    'f|___ du gern Musik? (hören)|Hörst',
    'f|Er ___ gern. (tanzen)|tanzt|Stem ends in z → only -t.',
    'f|Ihr ___ gern. (schwimmen)|schwimmt',
    'f|Was ___ Sie gern? (machen)|machen',
    'm|Which sentence is correct?|*Jetzt lerne ich Deutsch.;Jetzt ich lerne Deutsch.;Jetzt ich Deutsch lerne.|Verb in position 2 — the subject "ich" moves behind it.',
    'm|Which is a correct yes/no question?|*Wohnst du in Köln?;Du wohnst in Köln?;Wohnst in Köln du?|Yes/no question → verb first.',
    'm|"Ich koche gern." – "___!" (you too)|*Ich auch;Wirklich;Bitte',
    'o|Ich höre gern Musik.',
    'o|Jetzt lerne ich Deutsch.',
    'o|Spielst du gern Fußball?',
    'o|Was machen Sie gern?',
    'o|Ich koche nicht so gern.',
    'c|tanzen|tanze,tanzt,tanzt,tanzen,tanzt,tanzen',
    'c|spielen',
    't|I like dancing.|Ich tanze gern.~Ich tanze gerne.',
    't|Do you like swimming? (du)|Schwimmst du gern?~Schwimmst du gerne?',
    't|I speak German and English.|Ich spreche Deutsch und Englisch.'
  ],
  speak: ['Ich höre gern Musik.|I like listening to music.', 'Ich spiele gern Fußball.|I like playing football.', 'Ich koche nicht so gern.|I don\'t really like cooking.', 'Was machst du gern?|What do you like doing?', 'Ich auch! Toll!|Me too! Great!']
});

COURSE.addDay({
  n: 5, ch: 1, title: 'ABC, pronunciation + Chapter 1 test', mins: 8,
  sub: 'The German alphabet, spelling your name, tricky sounds — then test yourself on all of Chapter 1.',
  learn: `
## The alphabet 🔤
Tap each letter to hear it. The vowels are the most important — they're always pronounced the same way in German.
| | | | | | |
|---|---|---|---|---|---|
| {{A}} ah | {{B}} beh | {{C}} tseh | {{D}} deh | {{E}} eh | {{F}} eff |
| {{G}} geh | {{H}} hah | {{I}} ee | {{J}} yott | {{K}} kah | {{L}} ell |
| {{M}} emm | {{N}} enn | {{O}} oh | {{P}} peh | {{Q}} koo | {{R}} err |
| {{S}} ess | {{T}} teh | {{U}} oo | {{V}} fau | {{W}} veh | {{X}} iks |
| {{Y}} üpsilon | {{Z}} tsett | {{Ä}} äh | {{Ö}} öh | {{Ü}} üh | {{ß}} ess-tsett |

> **Tricky ones for English speakers:** W sounds like English **v** ({{Wien}}), V sounds like **f** ({{Vater}}), Z sounds like **ts** ({{Zug}}), J sounds like **y** ({{ja}}).

Spelling questions:
ex: Wie schreibt man das? :: How do you write that?
ex: Buchstabieren Sie bitte. :: Please spell it.
ex: Wie heißt das auf Deutsch? :: What's that called in German?
ex: Das verstehe ich leider nicht. :: Unfortunately I don't understand that.

## Sounds: sch, sp, st
- {{sch}} = English "sh": {{Schweden}}, {{schwimmen}}, {{Tschüss}}
- **sp** and **st** at the START of a word/syllable sound like "shp" and "sht": {{sprechen}}, {{spielen}}, {{Sport}}, {{Straße}}

## Sentence melody 🎵
- Statements and W-questions go **down** at the end: {{Wo wohnst du?}} ↘
- Yes/no questions go **up**: {{Wohnst du in Berlin?}} ↗

## ✅ Chapter 1 checklist
Before the test, can you…
- greet and say goodbye at any time of day?
- say your name, where you're from, where you live, what languages you speak?
- conjugate **wohnen, kommen, heißen, sprechen, sein**?
- put the verb in position 2 and make yes/no questions?
- say what you like doing with **gern**?

The test is today's exercise step. Aim for 80%+. Mistakes go to your mistake bank. 💪
`,
  cards: [
    'Wie schreibt man das?|How do you write that?', 'Buchstabieren Sie bitte.|Please spell it.', 'Wie heißt das auf Deutsch?|What is that called in German?',
    'Das verstehe ich leider nicht.|Unfortunately I don\'t understand that.', 'leider|unfortunately', 'Wiederholen Sie bitte.|Please repeat.',
    'Wie spricht man das aus?|How do you pronounce that?'
  ],
  ex: [
    'f|Wie ___ Sie? – Ich heiße Christian.|heißen~heissen',
    'f|Mein Name ___ Christian.|ist',
    'm|___ kommst du?|*Woher;Wie;Welche',
    'f|Wo ___ Paola? (wohnen)|wohnt',
    'f|Lara und Anne ___ jetzt Englisch. (lernen)|lernen',
    'm|Welche Sprachen sprichst ___?|*du;ihr;Sie|sprichst = du-form.',
    'f|___ ihr gern? (tanzen)|Tanzt',
    'm|___ spielen gern Fußball.|*Wir;Er;Ihr|spielen (-en) → wir / sie / Sie.',
    'm|___ Sprachen sprechen Sie?|*Welche;Woher;Wie',
    'f|___ Sie gern Musik? (hören)|Hören',
    'f|___ Sie Deutsch? (sprechen)|Sprechen',
    'o|Viktoria kommt aus Schweden.',
    'o|Sie wohnt in Stockholm.',
    'o|Sie spricht Schwedisch, Englisch und Deutsch.',
    'o|Viktoria fotografiert gern.',
    'o|Jetzt lernt sie Französisch.',
    'c|heißen|heiße,heißt,heißt,heißen,heißt,heißen',
    't|Please spell it.|Buchstabieren Sie bitte.',
    't|Unfortunately I don\'t understand that.|Das verstehe ich leider nicht.~Leider verstehe ich das nicht.',
    'm|How do you pronounce "W" in "Wien"?|*like English v;like English w;like English f',
    'm|How do you pronounce "sp" in "sprechen"?|*shp;sp;sb',
    'm|"Bitte" can mean…|*please AND you\'re welcome;thank you;sorry'
  ],
  speak: ['Ich heiße … Ich komme aus … Ich wohne in …|Introduce yourself', 'Ich spreche … und ein bisschen Deutsch.|Your languages', 'Ich spiele gern … / Ich höre gern …|Your hobbies', 'Buchstabieren Sie bitte.|Please spell it.', 'Das verstehe ich leider nicht.|I don\'t understand.']
});
