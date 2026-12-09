COURSE.addChapter(2, {
  title: 'Beruf und Familie', en: 'Job and family',
  sheet: `
## Articles: der / die / das
| | masculine | feminine | neuter | plural |
|---|---|---|---|---|
| the | ==der== Stift | ==die== Tasche | ==das== Auto | ==die== Bücher |
| a | ==ein== Stift | ==eine== Tasche | ==ein== Auto | – Bücher |
| no / not a | ==kein== Stift | ==keine== Tasche | ==kein== Auto | ==keine== Bücher |
## Possessives (my, your…)
| | masc./neuter | feminine & plural |
|---|---|---|
| ich | mein | meine |
| du | dein | deine |
| er / es | sein | seine |
| sie (she) | ihr | ihre |
| sie (they) | ihr | ihre |
| Sie | Ihr | Ihre |
## Plural endings
| ending | example |
|---|---|
| -(e)n | die Lampe → die Lampe==n==, die Zeitung → die Zeitung==en== |
| -e (often + umlaut) | der Tisch → die Tisch==e==, der Stuhl → die St==ü==hl==e== |
| – (sometimes + umlaut) | der Drucker → die Drucker, der Apfel → die ==Ä==pfel |
| -s | das Handy → die Handy==s== |
| -er (+ umlaut) | das Bild → die Bild==er==, das Buch → die B==ü==ch==er== |
## Verbs with extra -e-
Stem ends in **-t / -d** → add **e** before -st / -t: {{du arbeit==e==st}}, {{er arbeit==e==t}}, {{du unterricht==e==st}}.
## haben (to have)
| ich habe | wir haben |
|---|---|
| du ==hast== | ihr habt |
| er/sie/es ==hat== | sie/Sie haben |
`});

COURSE.addDay({
  n: 6, ch: 2, title: 'Jobs: What do you do?', mins: 9,
  sub: 'Professions, male and female forms, and verbs like arbeiten that need an extra -e-.',
  learn: `
## Asking about jobs 💼
ex: Was sind Sie von Beruf? :: What's your job? (lit. "What are you by profession?")
ex: Was machen Sie beruflich? :: What do you do for a living?
ex: Ich bin Lehrer. :: I'm a teacher.
ex: Ich arbeite als Manager. :: I work as a manager.

>> No "a" with jobs! English: "I am **a** teacher." German: {{Ich bin Lehrer.}} — never ~~ein Lehrer~~.

## He or she? Add -in 👩
Almost every job has a female form with **-in**. Sometimes the vowel gets dots (umlaut).
| 👨 male | 👩 female | |
|---|---|---|
| {{der Lehrer}} | {{die Lehrerin}} | teacher |
| {{der Arzt}} | {{die Ärztin}} | doctor |
| {{der Ingenieur}} | {{die Ingenieurin}} | engineer |
| {{der Informatiker}} | {{die Informatikerin}} | IT specialist |
| {{der Kellner}} | {{die Kellnerin}} | waiter / waitress |
| {{der Künstler}} | {{die Künstlerin}} | artist |
| {{der Student}} | {{die Studentin}} | student |
| {{der Assistent}} | {{die Assistentin}} | assistant |
| {{der Architekt}} | {{die Architektin}} | architect |

## What people do at work
ex: Die Lehrerin unterrichtet Kinder. :: The teacher teaches children.
ex: Der Arzt untersucht Patienten. :: The doctor examines patients.
ex: Die Kellnerin bedient Gäste. :: The waitress serves guests.
ex: Der Künstler malt Bilder. :: The artist paints pictures.
ex: Der Informatiker entwickelt Computerspiele. :: The IT guy develops computer games.
ex: Die Assistentin schreibt viele E-Mails. :: The assistant writes lots of emails.
ex: Ich bin beruflich oft in Polen. :: I'm often in Poland for work.

## Verbs that need a "helper e" 🧩
Try saying "arbeitst" — impossible! So if the stem ends in **-t** or **-d**, German slips in an **e**:
| | arbeiten | unterrichten |
|---|---|---|
| ich | arbeit==e== | unterricht==e== |
| du | arbeit==est== | unterricht==est== |
| er/sie/es | arbeit==et== | unterricht==et== |
| wir | arbeiten | unterrichten |
| ihr | arbeit==et== | unterricht==et== |
| sie/Sie | arbeiten | unterrichten |

## lesen (to read): e → ie
ex: ich lese – du l==ie==st – er l==ie==st – wir lesen – ihr lest – sie lesen
ex: Knut liest viele Bücher auf Englisch. :: Knut reads lots of books in English.
`,
  cards: [
    'Was sind Sie von Beruf?|What is your job? (polite)', 'Was machen Sie beruflich?|What do you do for a living?', 'Ich arbeite als …|I work as …',
    'der Beruf|job / profession|pl. die Berufe', 'der Lehrer / die Lehrerin|teacher (m/f)', 'der Arzt / die Ärztin|doctor (m/f)',
    'der Ingenieur / die Ingenieurin|engineer (m/f)', 'der Kellner / die Kellnerin|waiter / waitress', 'der Künstler / die Künstlerin|artist (m/f)',
    'der Student / die Studentin|student (m/f)', 'der Informatiker / die Informatikerin|IT specialist (m/f)', 'arbeiten|to work', 'unterrichten|to teach',
    'untersuchen|to examine', 'bedienen|to serve (guests)', 'malen|to paint', 'entwickeln|to develop', 'schreiben|to write', 'lesen|to read',
    'oft|often', 'viele|many / lots of'
  ],
  ex: [
    'm|"I am a teacher" in German:|*Ich bin Lehrer.;Ich bin ein Lehrer.;Ich habe Lehrer.|No article with professions.',
    'f|Was sind Sie von ___?|Beruf',
    'f|Ich arbeite ___ Ingenieur.|als',
    'f|Anna ist Lehrer___ .|in|Female form: **-in** → Lehrerin.',
    'm|Female doctor?|*die Ärztin;die Arztin;die Arzterin|Arzt → Ärztin (gets an umlaut).',
    'f|Du ___ viel. (arbeiten)|arbeitest|Stem arbeit- ends in -t → helper e: arbeit**e**st.',
    'f|Sie (she) ___ Kinder. (unterrichten)|unterrichtet',
    'f|Er ___ gern Bücher. (lesen)|liest',
    'f|___ du die Zeitung? (lesen)|Liest',
    'f|Ihr ___ in München. (arbeiten)|arbeitet',
    'c|arbeiten|arbeite,arbeitest,arbeitet,arbeiten,arbeitet,arbeiten',
    'c|lesen|lese,liest,liest,lesen,lest,lesen',
    'x|Der Arzt=untersucht Patienten.;Die Kellnerin=bedient Gäste.;Der Künstler=malt Bilder.;Die Lehrerin=unterrichtet Kinder.;Der Informatiker=entwickelt Computerspiele.|Who does what?',
    'o|Ich arbeite als Manager.',
    'o|Was machen Sie beruflich?',
    'o|Ich bin beruflich oft in Polen.',
    't|She works as an architect.|Sie arbeitet als Architektin.',
    't|What is your job? (polite, "von Beruf")|Was sind Sie von Beruf?'
  ],
  speak: ['Was sind Sie von Beruf?|What\'s your job?', 'Ich bin Student. / Ich bin Studentin.|I\'m a student.', 'Ich arbeite als …|I work as …', 'Die Ärztin untersucht Patienten.|The doctor examines patients.', 'Du arbeitest viel!|You work a lot!']
});

COURSE.addDay({
  n: 7, ch: 2, title: 'Things around you: der, die, das', mins: 10,
  sub: 'Every German noun has a gender. Meet der, die, das and ein, eine.',
  learn: `
## Every noun has a "gender" 🎭
In German every noun is **masculine**, **feminine** or **neuter** — even a table or a pen. It's not about real boys and girls, it's just a label you learn **together with the word**.

| | masculine 🔵 | feminine 🔴 | neuter 🟢 |
|---|---|---|---|
| the | {{der}} | {{die}} | {{das}} |
| a | {{ein}} | {{eine}} | {{ein}} |

ex: der Tisch – ein Tisch :: the table – a table
ex: die Tasche – eine Tasche :: the bag – a bag
ex: das Auto – ein Auto :: the car – a car

>> Golden rule: NEVER learn a noun without its article. Learn {{der Stift}}, not just "Stift". That's why your flashcards always include der/die/das!

## Objects at work and at home 🖊️
| 🔵 der | 🔴 die | 🟢 das |
|---|---|---|
| {{der Stift}} pen | {{die Tasche}} bag | {{das Handy}} mobile phone |
| {{der Tisch}} table | {{die Tasse}} cup | {{das Buch}} book |
| {{der Stuhl}} chair | {{die Brille}} glasses | {{das Bild}} picture |
| {{der Drucker}} printer | {{die Uhr}} watch / clock | {{das Telefon}} telephone |
| {{der Kalender}} calendar | {{die Zeitung}} newspaper | {{das Lehrbuch}} textbook |
| {{der Regenschirm}} umbrella | {{die Lampe}} lamp | {{das Medikament}} medicine |
| {{der Computer}} computer | {{die Kaffeemaschine}} coffee machine | {{das Auto}} car |
| {{der Schlüssel}} key | {{die Flasche}} bottle | {{das Wörterbuch}} dictionary |

## Little helpers to guess the gender 🕵️
- Words ending in **-ung, -e, -in, -heit, -keit** are usually **die**: die Zeitung, die Lampe, die Lehrerin
- Words ending in **-er** (people/machines) are often **der**: der Drucker, der Lehrer
- Male people → der, female people → die
- **das** for little things ending in **-chen** (das Brötchen) and many foreign words (das Handy, das Hotel)

## Talking about things
ex: Was ist das? – Das ist ein Stift. :: What's that? – That's a pen.
ex: Der Stift ist neu. :: The pen is new.
ex: Das ist die Tasche von Gabi. :: That's Gabi's bag. (the bag of Gabi)

> **ein** for the first mention ("a"), **der/die/das** when we already know which one ("the"): {{Das ist ein Auto. Das Auto ist schön.}}
`,
  cards: [
    'der Stift|pen|pl. die Stifte', 'der Tisch|table|pl. die Tische', 'der Stuhl|chair|pl. die Stühle', 'der Drucker|printer|pl. die Drucker',
    'der Kalender|calendar|pl. die Kalender', 'der Regenschirm|umbrella|pl. die Regenschirme', 'der Schlüssel|key|pl. die Schlüssel', 'die Tasche|bag|pl. die Taschen',
    'die Tasse|cup|pl. die Tassen', 'die Brille|glasses (one pair)|pl. die Brillen', 'die Uhr|watch / clock|pl. die Uhren', 'die Zeitung|newspaper|pl. die Zeitungen',
    'die Lampe|lamp|pl. die Lampen', 'die Kaffeemaschine|coffee machine', 'das Handy|mobile phone|pl. die Handys', 'das Buch|book|pl. die Bücher',
    'das Bild|picture|pl. die Bilder', 'das Telefon|telephone', 'das Auto|car|pl. die Autos', 'das Medikament|medicine|pl. die Medikamente',
    'Was ist das?|What is that?'
  ],
  ex: [
    'a|Tisch|der', 'a|Tasche|die', 'a|Auto|das', 'a|Zeitung|die|-ung → always die.', 'a|Handy|das', 'a|Stuhl|der', 'a|Brille|die', 'a|Buch|das', 'a|Drucker|der', 'a|Uhr|die',
    'f|Das ist ___ Stift. (a)|ein',
    'f|Das ist ___ Lampe. (a)|eine',
    'f|Das ist ___ Telefon. (a)|ein',
    'f|Das ist ein Auto. ___ Auto ist neu. (the)|Das',
    'f|Das ist eine Tasse. ___ Tasse ist schön. (the)|Die',
    'm|What is the "golden rule" for nouns?|*Always learn the article with the noun.;Guess the article.;Only learn the plural.',
    't|What is that?|Was ist das?',
    't|That is a bag.|Das ist eine Tasche.',
    'o|Das ist die Tasche von Gabi.'
  ],
  speak: ['Was ist das? – Das ist ein Stift.|What\'s that? – A pen.', 'der Tisch, die Tasche, das Auto|the table, the bag, the car', 'Das ist eine Tasse. Die Tasse ist neu.|That is a cup. The cup is new.', 'Das ist die Tasche von Gabi.|That\'s Gabi\'s bag.']
});

COURSE.addDay({
  n: 8, ch: 2, title: 'Numbers 0 – 1,000,000 and "haben"', mins: 11,
  sub: 'Count, say phone numbers and prices — and use the verb haben (to have).',
  learn: `
## 0 – 12: just learn them 🔢
| | | | |
|---|---|---|---|
| 0 {{null}} | 1 {{eins}} | 2 {{zwei}} | 3 {{drei}} |
| 4 {{vier}} | 5 {{fünf}} | 6 {{sechs}} | 7 {{sieben}} |
| 8 {{acht}} | 9 {{neun}} | 10 {{zehn}} | 11 {{elf}} |
| 12 {{zwölf}} | | | |

## 13 – 19: number + zehn
{{dreizehn}} 13, {{vierzehn}} 14, {{fünfzehn}} 15, {{sechzehn}} 16 (no s!), {{siebzehn}} 17 (no -en!), {{achtzehn}} 18, {{neunzehn}} 19

## Tens
{{zwanzig}} 20, {{dreißig}} 30 (ß, not z!), {{vierzig}} 40, {{fünfzig}} 50, {{sechzig}} 60, {{siebzig}} 70, {{achtzig}} 80, {{neunzig}} 90, {{hundert}} 100

## 21 – 99: backwards! 🔄
Germans say the **small number first**, then "and", then the ten — like the old English "four-and-twenty blackbirds".
ex: 21 = einundzwanzig :: one-and-twenty
ex: 34 = vierunddreißig :: four-and-thirty
ex: 67 = siebenundsechzig :: seven-and-sixty
ex: 99 = neunundneunzig :: nine-and-ninety

>> Written as ONE long word. And 1 in compounds is **ein**-: einundzwanzig (not eins-und-zwanzig).

## Big numbers
ex: 100 = hundert / einhundert
ex: 257 = zweihundertsiebenundfünfzig :: two-hundred-seven-and-fifty
ex: 1000 = tausend
ex: 1 000 000 = eine Million
ex: Österreich hat 8,7 Millionen Einwohner. :: Austria has 8.7 million inhabitants. (Germans use a comma for decimals: "acht Komma sieben")

## Phone numbers
Often said in single digits or pairs:
ex: Die Telefonnummer von Martina ist 1234567. :: Martina's phone number is …
ex: Wie ist Ihre Telefonnummer? :: What's your phone number?

> **zwo** instead of zwei: on the phone people often say {{zwo}} so it doesn't sound like drei.

## haben = to have
| ich habe | wir haben |
|---|---|
| du ==hast== | ihr habt |
| er/sie/es ==hat== | sie/Sie haben |
ex: Peter hat zwei Kinder. :: Peter has two children.
ex: Manager haben viele Besprechungen. :: Managers have lots of meetings.
ex: Die Schweiz hat 8,4 Millionen Einwohner. :: Switzerland has 8.4 million inhabitants.
`,
  cards: [
    'null|zero', 'eins|one', 'zwei|two', 'drei|three', 'vier|four', 'fünf|five', 'sechs|six', 'sieben|seven', 'acht|eight', 'neun|nine', 'zehn|ten',
    'elf|eleven', 'zwölf|twelve', 'sechzehn|sixteen', 'siebzehn|seventeen', 'zwanzig|twenty', 'dreißig|thirty', 'einundzwanzig|twenty-one',
    'hundert|hundred', 'tausend|thousand', 'eine Million|a million', 'haben|to have', 'die Telefonnummer|phone number', 'der Einwohner|inhabitant|pl. die Einwohner'
  ],
  ex: [
    'f|7 = ___|sieben', 'f|12 = ___|zwölf', 'f|16 = ___|sechzehn|Not "sechszehn" — the s drops.', 'f|17 = ___|siebzehn|Not "siebenzehn".',
    'f|30 = ___|dreißig~dreissig', 'f|21 = ___|einundzwanzig', 'f|45 = ___|fünfundvierzig', 'f|68 = ___|achtundsechzig', 'f|99 = ___|neunundneunzig',
    'm|"dreiundvierzig" is…|*43;34;33', 'm|"siebenundsiebzig" is…|*77;71;17', 'm|"zweihundertzwölf" is…|*212;2012;220',
    'c|haben|habe,hast,hat,haben,habt,haben',
    'f|Peter ___ zwei Kinder. (haben)|hat', 'f|___ du ein Auto? (haben)|Hast', 'f|Wir ___ viele Besprechungen. (haben)|haben',
    't|I have a dictionary.|Ich habe ein Wörterbuch.',
    'x|13=dreizehn;30=dreißig;50=fünfzig;15=fünfzehn;60=sechzig|Match the numbers'
  ],
  speak: ['eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn|1–10', 'elf, zwölf, dreizehn, vierzehn, fünfzehn|11–15', 'einundzwanzig, zweiundzwanzig, dreiundzwanzig|21–23', 'Meine Telefonnummer ist null, eins, sieben, sechs …|My phone number is …', 'Ich habe zwei Kinder.|I have two children.']
});

COURSE.addDay({
  n: 9, ch: 2, title: '"kein" and plurals', mins: 10,
  sub: 'Say "no / not a" with kein, and make nouns plural.',
  learn: `
## kein = "no / not a" 🚫
To say you DON'T have something, use {{kein}} — it works like {{ein}} with a **k** in front:
| | 🔵 der | 🔴 die | 🟢 das | plural |
|---|---|---|---|---|
| a | ein Stift | eine Tasche | ein Auto | – |
| no / not a | ==kein== Stift | ==keine== Tasche | ==kein== Auto | ==keine== Bücher |

ex: Das ist kein Stift, das ist ein Lippenstift! :: That's not a pen, that's a lipstick!
ex: Ich habe keine Kinder. :: I have no children.
ex: Hast du ein Auto? – Nein, ich habe kein Auto. :: Do you have a car? – No, I don't have a car.

> **kein** = for nouns. **nicht** = for verbs/everything else: {{Ich koche nicht.}} (More on this in Chapter 5.)

## Plural: one table, two tables 📚
The good news: in plural the article is ALWAYS {{die}}. 🎉
The bad news: there are 5 kinds of plural endings. So learn the plural with each noun (it's in the notes on your flashcards).

| ending | singular | plural |
|---|---|---|
| ==-(e)n== | die Lampe / die Zeitung | die Lampe==n== / die Zeitung==en== |
| ==-e== | der Tisch | die Tisch==e== |
| ==-¨e== | der Stuhl | die St==ü==hl==e== |
| ==–== (nothing) | der Drucker | die Drucker |
| ==-¨== | der Apfel | die ==Ä==pfel |
| ==-s== | das Handy / der Laptop | die Handy==s== / die Laptop==s== |
| ==-er== | das Bild | die Bild==er== |
| ==-¨er== | das Buch | die B==ü==ch==er== |

>> Kid-friendly tips: almost all **die**-words ending in -e get **-n** (die Tasche → Taschen). Words ending in **-er, -el** often stay the same (der Lehrer → die Lehrer). English/foreign words often get **-s** (Handys, Autos, Hotels).

ex: ein Buch – zwei Bücher :: one book – two books
ex: ein Stuhl – drei Stühle :: one chair – three chairs
ex: eine Zeitung – viele Zeitungen :: one newspaper – many newspapers
`,
  cards: [
    'kein / keine|no / not a', 'Ich habe keine Kinder.|I have no children.', 'nein|no', 'ja|yes', 'die Bücher|books (plural)', 'die Stühle|chairs (plural)',
    'die Bilder|pictures (plural)', 'der Laptop|laptop|pl. die Laptops', 'der Apfel|apple|pl. die Äpfel', 'der Lippenstift|lipstick|pl. die Lippenstifte',
    'die Flasche|bottle|pl. die Flaschen', 'das Wörterbuch|dictionary|pl. die Wörterbücher', 'die Zeitschrift|magazine|pl. die Zeitschriften'
  ],
  ex: [
    'f|Das ist ___ Stift. (not a)|kein', 'f|Das ist ___ Tasche. (not a)|keine', 'f|Das ist ___ Handy. (not a)|kein', 'f|Ich habe ___ Bücher. (no)|keine|Plural → keine.',
    'f|Hast du ein Auto? – Nein, ich habe ___ Auto.|kein',
    'm|Plural of "der Tisch"?|*die Tische;die Tischen;die Tischer', 'm|Plural of "das Buch"?|*die Bücher;die Buchs;die Buche',
    'm|Plural of "die Lampe"?|*die Lampen;die Lampes;die Lämpe', 'm|Plural of "das Handy"?|*die Handys;die Handyen;die Händy',
    'm|Plural of "der Stuhl"?|*die Stühle;die Stuhle;die Stühlen', 'm|Plural of "der Drucker"?|*die Drucker;die Druckers;die Druckern',
    'm|Plural of "die Zeitung"?|*die Zeitungen;die Zeitungs;die Zeitunge', 'm|Plural of "das Bild"?|*die Bilder;die Bilds;die Bilde',
    'm|What is the article of ALL plural nouns?|*die;der;das',
    'o|Ich habe keine Kinder.', 'o|Das ist kein Stift.',
    't|I don\'t have a car.|Ich habe kein Auto.', 't|two books|zwei Bücher'
  ],
  speak: ['Nein, ich habe kein Auto.|No, I don\'t have a car.', 'Ich habe keine Kinder.|I have no children.', 'ein Buch – zwei Bücher|one book – two books', 'ein Stuhl – drei Stühle|one chair – three chairs']
});

COURSE.addDay({
  n: 10, ch: 2, title: 'My family: mein, dein, sein… + Chapter 2 test', mins: 9,
  sub: 'Family words, marital status, possessives — then test yourself on Chapter 2.',
  learn: `
## Family 👨‍👩‍👧‍👦
| 🔵 male | 🔴 female | |
|---|---|---|
| {{der Vater}} father | {{die Mutter}} mother | {{die Eltern}} parents (pl.) |
| {{der Sohn}} son | {{die Tochter}} daughter | {{die Kinder}} children |
| {{der Bruder}} brother | {{die Schwester}} sister | {{die Geschwister}} siblings |
| {{der Mann}} man / husband | {{die Frau}} woman / wife | |
| {{der Onkel}} uncle | {{die Tante}} aunt | |

## About you
ex: Ich bin ledig. :: I'm single.
ex: Ich bin verheiratet. :: I'm married.
ex: Ich bin geschieden. :: I'm divorced.
ex: Ich wohne allein. :: I live alone.
ex: Susanne wohnt mit Edwin zusammen. :: Susanne lives together with Edwin.

## my, your, his, her 🗝️
Possessives work exactly like **ein / eine**: add **-e** for feminine and plural.
| | 🔵/🟢 der/das | 🔴 die + plural |
|---|---|---|
| ich → my | {{mein}} Bruder | {{meine}} Schwester |
| du → your | {{dein}} Bruder | {{deine}} Schwester |
| er → his | {{sein}} Bruder | {{seine}} Schwester |
| sie → her | {{ihr}} Bruder | {{ihre}} Schwester |
| sie → their | {{ihr}} Bruder | {{ihre}} Schwester |
| Sie → your (polite) | {{Ihr}} Bruder | {{Ihre}} Schwester |

ex: Das ist mein Mann. :: This is my husband.
ex: Das ist meine Frau. :: This is my wife.
ex: Peter liebt seine Frau. :: Peter loves his wife.
ex: Anna und ihre Kinder :: Anna and her children

>> "his" = **sein**, "her" = **ihr**. Look at WHO owns it, not the thing: Tom's sister = {{seine Schwester}}; Lisa's brother = {{ihr Bruder}}.

## Little words from this chapter
ex: Ich spreche gut Deutsch. :: I speak German well.
ex: ein bisschen / gut / sehr gut / perfekt :: a bit / well / very well / perfectly
ex: Die Schweiz ist so groß wie die Niederlande. :: Switzerland is as big as the Netherlands.
ex: Die Vorwahl für Deutschland ist 0049. :: The dialling code for Germany is 0049.
`,
  cards: [
    'der Vater|father', 'die Mutter|mother', 'die Eltern|parents (pl.)', 'der Sohn|son|pl. die Söhne', 'die Tochter|daughter|pl. die Töchter',
    'der Bruder|brother|pl. die Brüder', 'die Schwester|sister|pl. die Schwestern', 'die Geschwister|siblings (pl.)', 'der Mann|man / husband|pl. die Männer',
    'die Frau|woman / wife / Mrs|pl. die Frauen', 'das Kind|child|pl. die Kinder', 'der Onkel|uncle', 'die Tante|aunt', 'ledig|single', 'verheiratet|married',
    'geschieden|divorced', 'allein|alone', 'mein / meine|my', 'dein / deine|your (informal)', 'sein / seine|his', 'ihr / ihre|her / their', 'Ihr / Ihre|your (polite)',
    'die Familie|family'
  ],
  ex: [
    'f|Das ist ___ Bruder. (my)|mein', 'f|Das ist ___ Schwester. (my)|meine', 'f|Tom und ___ Frau. (his)|seine', 'f|Lisa und ___ Mann. (her)|ihr',
    'f|Wie heißt ___ Tochter? (your, du)|deine', 'f|Wie ist ___ Telefonnummer? (your, polite)|Ihre', 'f|Paul und Eva lieben ___ Kinder. (their)|ihre',
    'm|Tom\'s sister = ___ Schwester|*seine;ihre;sein|Tom is "er" → sein; Schwester is feminine → +e.',
    'm|Lisa\'s brother = ___ Bruder|*ihr;sein;ihre', 'm|"Ich bin ledig" means…|*I\'m single.;I\'m married.;I\'m divorced.',
    'f|Ich habe zwei Kinder: einen Sohn und eine ___ (daughter).|Tochter',
    'f|Das ist ___ Tisch. Das ist ___ Tasche. (the, the)|der;die', 'f|Ich habe ___ Auto. (no)|kein', 'f|Du ___ als Lehrer. (arbeiten)|arbeitest',
    'f|Er ___ ein Buch. (lesen)|liest', 'f|Das Studium von Knut ___ auf Deutsch. (sein)|ist',
    'm|Plural of "das Buch"|*die Bücher;die Buchen', 'm|28 = ?|*achtundzwanzig;zwanzigacht;achtzwanzig',
    'o|Das ist meine Frau.', 'o|Peter hat keine Kinder.',
    't|My brother lives alone.|Mein Bruder wohnt allein.~Mein Bruder lebt allein.', 't|I am married.|Ich bin verheiratet.',
    'x|der Vater=father;die Tante=aunt;die Eltern=parents;die Geschwister=siblings;der Sohn=son|Family'
  ],
  speak: ['Das ist meine Familie.|This is my family.', 'Ich habe einen Bruder und eine Schwester.|I have a brother and a sister.', 'Ich bin ledig. / Ich bin verheiratet.|I\'m single. / I\'m married.', 'Mein Vater arbeitet als Ingenieur.|My father works as an engineer.', 'Wie heißt deine Schwester?|What\'s your sister\'s name?']
});
