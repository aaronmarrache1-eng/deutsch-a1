COURSE.addChapter(6, {
  title: 'Gestern und heute', en: 'Yesterday and today',
  sheet: `
## Perfekt = haben / sein + Partizip II (at the end)
{{Ich ==habe== für die Prüfung ==gelernt==.}} · {{Max ==ist== zum Arzt ==gegangen==.}}
## How to build the Partizip II
| type | rule | examples |
|---|---|---|
| regular | ge- … -t | hören → ==ge==hör==t==, machen → ==ge==mach==t== |
| stem in -t/-d | ge- … -et | arbeiten → ==ge==arbeit==et==, landen → ==ge==land==et== |
| -ieren | NO ge-, … -t | studieren → studier==t== |
| separable | prefix + ge + … | einkaufen → ein==ge==kauft, anrufen → an==ge==rufen |
| be-/ent-/ver-… | NO ge- | besuchen → besucht, bekommen → bekommen |
| irregular | ge- … -en (often new vowel) | trinken → ==ge==tr==u==nk==en==, schreiben → ==ge==schr==ie==b==en== |
## haben or sein?
- **sein** for movement from A to B or change of state: gehen, fahren, fliegen, kommen, aufstehen, ausgehen, laufen, bleiben, werden, sein
- **haben** for (almost) everything else
## Irregular Partizip II to know
| | | |
|---|---|---|
| essen → gegessen | trinken → getrunken | lesen → gelesen |
| schreiben → geschrieben | sehen → gesehen | sprechen → gesprochen |
| schlafen → geschlafen | nehmen → genommen | finden → gefunden |
| gehen → ist gegangen | fahren → ist gefahren | fliegen → ist geflogen |
| kommen → ist gekommen | bleiben → ist geblieben | anrufen → angerufen |
| anfangen → angefangen | fernsehen → ferngesehen | halten → gehalten |
## Präteritum of haben and sein
| | haben | sein |
|---|---|---|
| ich | hatte | war |
| du | hattest | warst |
| er/sie/es | hatte | war |
| wir | hatten | waren |
| ihr | hattet | wart |
| sie/Sie | hatten | waren |
`});

COURSE.addDay({
  n: 27, ch: 6, title: 'The past, part 1: Ich habe gemacht', mins: 11,
  sub: 'The spoken past tense (Perfekt) with regular verbs.',
  learn: `
## How Germans talk about the past 🕰️
In everyday speech Germans use the **Perfekt**. It's built like a sandwich again:

**haben** (position 2) + … + **Partizip II** (the END)
ex: Ich habe Musik gehört. :: I listened to music. / I have listened to music.
ex: Um 7.30 Uhr hat sie gefrühstückt. :: At 7:30 she had breakfast.
ex: Danach hat sie Gymnastik gemacht. :: Afterwards she did exercises.

>> One German Perfekt = BOTH English "I did" and "I have done". Easy!

## Building the Partizip II for regular verbs 🔧
Take the stem and wrap it: **ge** + stem + **t**
| infinitive | stem | Partizip II |
|---|---|---|
| machen | mach | ==ge==mach==t== |
| hören | hör | ==ge==hör==t== |
| kaufen | kauf | ==ge==kauf==t== |
| kochen | koch | ==ge==koch==t== |
| lernen | lern | ==ge==lern==t== |
| spielen | spiel | ==ge==spiel==t== |
| frühstücken | frühstück | ==ge==frühstück==t== |

Stem ends in **-t / -d**? Add the helper **e** again: **ge … et**
ex: arbeiten → gearbeitet :: worked
ex: kosten → gekostet :: cost
ex: landen → gelandet :: landed

## haben does the work
Conjugate **haben**, the Partizip never changes:
| ich habe gemacht | wir haben gemacht |
|---|---|
| du hast gemacht | ihr habt gemacht |
| er/sie/es hat gemacht | sie/Sie haben gemacht |

## Questions in the past
ex: Was hast du gestern gemacht? :: What did you do yesterday?
ex: Hast du schon gefrühstückt? :: Have you had breakfast yet?

Time words: {{gestern}} yesterday · {{vorgestern}} the day before yesterday · {{letzte Woche}} last week · {{am Wochenende}} · {{schon}} already
`,
  cards: [
    'gestern|yesterday', 'vorgestern|the day before yesterday', 'letzte Woche|last week', 'schon|already', 'Was hast du gestern gemacht?|What did you do yesterday?',
    'ich habe gemacht|I did / I have done', 'ich habe gearbeitet|I worked', 'ich habe gekauft|I bought', 'ich habe gehört|I heard / listened', 'ich habe gelernt|I learned / studied',
    'ich habe gekocht|I cooked', 'ich habe gespielt|I played'
  ],
  ex: [
    'f|machen → ich habe ___|gemacht', 'f|kaufen → er hat ___|gekauft', 'f|hören → wir haben ___|gehört', 'f|arbeiten → sie hat ___|gearbeitet|Stem ends in -t → ge…et.',
    'f|kochen → ihr habt ___|gekocht', 'f|spielen → du hast ___|gespielt', 'f|frühstücken → ich habe ___|gefrühstückt', 'f|kosten → es hat 5 Euro ___|gekostet',
    'f|Ich ___ gestern Fußball gespielt. (haben)|habe', 'f|Was ___ du gestern gemacht? (haben)|hast', 'f|Wir ___ viel gelernt. (haben)|haben', 'f|Paul ___ Kaffee gekocht. (haben)|hat',
    'o|Ich habe gestern Musik gehört.', 'o|Was hast du am Wochenende gemacht?', 'o|Martina hat um halb acht gefrühstückt.', 'o|Hast du schon gefrühstückt?',
    'm|Where does the Partizip II go?|*at the end of the sentence;right after haben;at the beginning',
    't|I worked yesterday.|Ich habe gestern gearbeitet.~Gestern habe ich gearbeitet.', 't|What did you do? (du)|Was hast du gemacht?'
  ],
  speak: ['Was hast du gestern gemacht?|What did you do yesterday?', 'Ich habe gestern gearbeitet.|I worked yesterday.', 'Am Abend habe ich Musik gehört.|In the evening I listened to music.', 'Hast du schon gefrühstückt?|Have you had breakfast yet?']
});

COURSE.addDay({
  n: 28, ch: 6, title: 'The past, part 2: irregular verbs (gegessen, getrunken)', mins: 11,
  sub: 'Strong verbs end in -en and often change their vowel. Learn them like songs.',
  learn: `
## Irregular = ge … en 🎵
Many common verbs are "strong": their Partizip II ends in **-en**, and the vowel often changes. There's no perfect rule — you learn them in groups that sound alike.

| infinitive | Partizip II | English |
|---|---|---|
| essen | ==ge==gess==en== | eaten |
| sehen | ==ge==seh==en== | seen |
| lesen | ==ge==les==en== | read |
| schlafen | ==ge==schlaf==en== | slept |
| fahren | ==ge==fahr==en== | driven (with sein!) |
| *same vowel as infinitive* | | |
| trinken | ge==tru==nken | drunk |
| finden | ge==fu==nden | found |
| singen | ge==su==ngen | sung |
| *i → u* | | |
| schreiben | ge==schrie==ben | written |
| *ei → ie* | | |
| sprechen | ge==spro==chen | spoken |
| nehmen | ge==no==mmen | taken |
| helfen | ge==ho==lfen | helped |
| *e → o* | | |

>> Song trick: **trinken – trank – getrunken**, **finden – fand – gefunden**, **singen – sang – gesungen**. You'll recognise the pattern from English "drink – drank – drunk"!

## In sentences
ex: Paul hat eine Currywurst gegessen. :: Paul ate a currywurst.
ex: Ich habe viel Kaffee getrunken. :: I drank a lot of coffee.
ex: Er hat einen Krimi gelesen. :: He read a crime novel.
ex: Sie hat viele E-Mails geschrieben. :: She wrote lots of emails.
ex: Ich habe mit Kollegen gesprochen. :: I spoke with colleagues.
ex: Paul hat nicht viel geschlafen. :: Paul didn't sleep much.
ex: Wir haben einen Film gesehen. :: We watched a film.

> Your flashcards and the **Perfekt drill** (in Practice) cover all of these. 5 minutes a day and they'll stick.
`,
  cards: [
    'gegessen|eaten (essen)', 'getrunken|drunk (trinken)', 'gelesen|read (lesen)', 'geschrieben|written (schreiben)', 'gesehen|seen (sehen)', 'gesprochen|spoken (sprechen)',
    'geschlafen|slept (schlafen)', 'genommen|taken (nehmen)', 'gefunden|found (finden)', 'gesungen|sung (singen)', 'der Krimi|crime novel / thriller', 'der Film|film'
  ],
  ex: [
    'f|essen → ich habe ___|gegessen', 'f|trinken → er hat ___|getrunken', 'f|lesen → sie hat ___|gelesen', 'f|schreiben → wir haben ___|geschrieben',
    'f|sehen → ihr habt ___|gesehen', 'f|sprechen → ich habe ___|gesprochen', 'f|schlafen → du hast ___|geschlafen', 'f|nehmen → er hat ___|genommen', 'f|finden → sie hat ___|gefunden',
    'm|Partizip II of "trinken"?|*getrunken;getrinkt;getrankt', 'm|Partizip II of "schreiben"?|*geschrieben;geschreibt;geschrieben hat', 'm|Partizip II of "sprechen"?|*gesprochen;gesprecht;gesprichen',
    'm|Partizip II of "kaufen"?|*gekauft;gekaufen|kaufen is regular → ge…t.',
    'o|Paul hat eine Currywurst gegessen.', 'o|Ich habe viel Kaffee getrunken.', 'o|Wir haben gestern einen Film gesehen.', 'o|Hast du das Buch gelesen?',
    't|I ate a pizza.|Ich habe eine Pizza gegessen.', 't|She wrote an e-mail.|Sie hat eine E-Mail geschrieben.'
  ],
  speak: ['Ich habe eine Pizza gegessen.|I ate a pizza.', 'Ich habe viel Kaffee getrunken.|I drank lots of coffee.', 'Gestern habe ich einen Film gesehen.|Yesterday I watched a film.', 'Ich habe nicht viel geschlafen.|I didn\'t sleep much.']
});

COURSE.addDay({
  n: 29, ch: 6, title: 'The past, part 3: "ist gegangen" + tricky verbs', mins: 12,
  sub: 'When to use sein instead of haben — plus -ieren verbs and verbs with prefixes.',
  learn: `
## sein instead of haben 🚶‍♀️➡️
Verbs of **movement from A to B** or **change of state** use **sein**:
ex: Max ist zum Arzt gegangen. :: Max went to the doctor.
ex: Ich bin um 8 Uhr aufgestanden. :: I got up at 8. (bed → standing = change)
ex: Martina ist ins Büro gefahren. :: Martina drove to the office.
ex: Der Astronaut ist zum Mond geflogen. :: The astronaut flew to the moon.
ex: Jonas ist ausgegangen. :: Jonas went out.
ex: Das Flugzeug ist gelandet. :: The plane has landed.

Main **sein**-verbs: {{gehen}}, {{fahren}}, {{fliegen}}, {{kommen}}, {{laufen}}, {{aufstehen}}, {{ausgehen}}, {{landen}}, {{reisen}}, {{bleiben}} (!), {{sein}} (!).
>> Picture an arrow ➡️: if the verb makes you move somewhere or become something different → **sein**. Otherwise → **haben**.

## -ieren verbs: NO ge- 🚫
Verbs ending in **-ieren** never get ge-:
ex: studieren → hat studiert :: studied
ex: telefonieren → hat telefoniert
ex: fotografieren → hat fotografiert
ex: diskutieren → hat diskutiert / kopieren → hat kopiert

## Separable verbs: ge goes in the middle 🥪
prefix + **ge** + rest:
ex: einkaufen → ein==ge==kauft :: shopped
ex: anrufen → an==ge==rufen :: phoned
ex: aufstehen → auf==ge==standen :: got up (sein)
ex: fernsehen → fern==ge==sehen :: watched TV
ex: anfangen → an==ge==fangen :: started
ex: ausgehen → aus==ge==gangen :: went out (sein)

## Non-separable (be-, ent-, ver-, über-, unter-): NO ge- 🔒
ex: besuchen → hat besucht :: visited
ex: bekommen → hat bekommen :: received
ex: bezahlen → hat bezahlt :: paid
ex: übernachten → hat übernachtet :: stayed overnight
ex: beginnen → hat begonnen :: began
`,
  cards: [
    'ich bin gegangen|I went', 'ich bin gefahren|I drove / went (vehicle)', 'ich bin geflogen|I flew', 'ich bin gekommen|I came', 'ich bin aufgestanden|I got up',
    'ich bin ausgegangen|I went out', 'ich habe studiert|I studied (at uni)', 'ich habe eingekauft|I went shopping', 'ich habe angerufen|I phoned',
    'ich habe ferngesehen|I watched TV', 'ich habe besucht|I visited', 'ich habe bekommen|I received / got', 'fliegen|to fly', 'der Arzt|doctor'
  ],
  ex: [
    'm|Ich ___ ins Kino gegangen.|*bin;habe', 'm|Wir ___ eine Pizza gegessen.|*haben;sind', 'm|Er ___ nach Berlin gefahren.|*ist;hat', 'm|Ich ___ um 7 Uhr aufgestanden.|*bin;habe',
    'm|Sie ___ Medienwissenschaften studiert.|*hat;ist', 'm|Wir ___ zu Hause geblieben.|*sind;haben|bleiben is a special sein-verb!',
    'f|studieren → er hat ___|studiert', 'f|telefonieren → ich habe ___|telefoniert', 'f|einkaufen → sie hat ___|eingekauft', 'f|anrufen → ich habe ___|angerufen',
    'f|aufstehen → er ist ___|aufgestanden', 'f|besuchen → wir haben ___|besucht', 'f|bekommen → ich habe ___|bekommen', 'f|fernsehen → ihr habt ___|ferngesehen',
    'f|gehen → sie ist ___|gegangen', 'f|fliegen → er ist ___|geflogen',
    'o|Ich bin um acht Uhr aufgestanden.', 'o|Danach ist Martina ins Büro gefahren.', 'o|Sie hat am Nachmittag eingekauft.',
    't|I went to the cinema. (on foot)|Ich bin ins Kino gegangen.', 't|He phoned his mother.|Er hat seine Mutter angerufen.'
  ],
  speak: ['Ich bin um sieben Uhr aufgestanden.|I got up at seven.', 'Dann bin ich ins Büro gefahren.|Then I went to the office.', 'Am Abend bin ich ausgegangen.|In the evening I went out.', 'Ich habe meine Mutter angerufen.|I called my mother.', 'Ich habe in Wien studiert.|I studied in Vienna.']
});

COURSE.addDay({
  n: 30, ch: 6, title: 'hatte & war + "und" + small talk', mins: 9,
  sub: 'For haben and sein Germans prefer the simple past. Plus linking sentences with und.',
  learn: `
## haben & sein → simple past ⭐
With **haben** and **sein**, Germans usually use the short Präteritum instead of the Perfekt:
| | haben | sein |
|---|---|---|
| ich | ==hatte== | ==war== |
| du | hattest | warst |
| er/sie/es | ==hatte== | ==war== |
| wir | hatten | waren |
| ihr | hattet | wart |
| sie/Sie | hatten | waren |
ex: Ich hatte keinen Hunger. :: I wasn't hungry. (lit. had no hunger)
ex: Du warst gestern nicht im Büro. :: You weren't in the office yesterday.
ex: Sie hatte eine Besprechung. :: She had a meeting.
ex: Wie war das Wochenende? :: How was the weekend?

>> Rule of thumb: **war** and **hatte** (Präteritum) — everything else in the Perfekt (habe gemacht, bin gegangen).

## Joining sentences with "und" 🔗
{{und}} joins two sentences without changing word order:
ex: Ich suche ein neues Fach und du studierst weiter. :: (different subjects)
ex: Ich höre auf und ich suche ein neues Fach. :: (same subject — allowed …)
ex: Ich höre auf und suche ein neues Fach. :: (… but nicer: drop the 2nd "ich")

## How many times?
{{einmal}} once · {{zweimal}} twice · {{dreimal}} three times
ex: Ich habe zweimal Gymnastik gemacht. :: I did exercises twice.

## Office small talk ☕
ex: Wie war dein Wochenende? :: How was your weekend?
ex: Was hast du am Wochenende gemacht? :: What did you do at the weekend?
ex: Ich war im Kino. Der Film war super! :: I was at the cinema. The film was great!
ex: Ich hatte viel Stress. :: I had a lot of stress.
ex: Ich habe nichts gemacht. :: I didn't do anything.
`,
  cards: [
    'hatte|had (past of haben)', 'Ich hatte keinen Hunger.|I wasn\'t hungry.', 'der Hunger|hunger', 'Wie war dein Wochenende?|How was your weekend?', 'einmal|once',
    'zweimal|twice', 'nichts|nothing', 'der Stress|stress', 'aufhören|to stop / quit', 'weitermachen|to carry on'
  ],
  ex: [
    'c|haben → PAST (hatte…)|hatte,hattest,hatte,hatten,hattet,hatten', 'c|sein → PAST (war…)|war,warst,war,waren,wart,waren',
    'f|Ich ___ keinen Hunger. (haben, past)|hatte', 'f|Du ___ gestern nicht im Büro. (sein, past)|warst', 'f|Wir ___ viel Stress. (haben, past)|hatten', 'f|Wie ___ das Wochenende? (sein, past)|war',
    'f|Ihr ___ in Berlin. (sein, past)|wart', 'f|___ du gestern Zeit? (haben, past)|Hattest', 'f|Sie (they) ___ eine Besprechung. (haben, past)|hatten',
    'm|More natural German?|*Ich war gestern im Kino.;Ich bin gestern im Kino gewesen.|Both are correct, but with sein Germans prefer "war".',
    'm|Nicer sentence:|*Ich höre auf und suche ein neues Fach.;Ich höre auf und ich suche ein neues Fach.|Both correct — with the same subject you can drop it.',
    'o|Wie war dein Wochenende?', 'o|Ich hatte gestern keine Zeit.', 'o|Ich habe zweimal Gymnastik gemacht.',
    't|I was at the cinema.|Ich war im Kino.', 't|We had a meeting.|Wir hatten eine Besprechung.'
  ],
  speak: ['Wie war dein Wochenende?|How was your weekend?', 'Ich war im Kino. Der Film war super!|I was at the cinema. Great film!', 'Ich hatte keine Zeit.|I had no time.', 'Ich hatte viel Stress.|I had a lot of stress.']
});

COURSE.addDay({
  n: 31, ch: 6, title: 'University & your education', mins: 10,
  sub: 'Places at uni, and talking about your own studies or training — in the past.',
  learn: `
## At the university 🎓
| place | what you do there |
|---|---|
| {{die Bibliothek}} | {{Bücher ausleihen}} borrow books |
| {{die Mensa}} | {{essen}} eat (uni canteen) |
| {{die Verwaltung}} | {{etwas bezahlen}} pay something (admin office) |
| {{das Studentenwohnheim}} | {{wohnen}} live (student halls) |
| {{das Sekretariat}} | {{Informationen bekommen}} get information |
| {{das Sprachenzentrum}} | {{Deutsch lernen}} learn German |
| {{der Hörsaal}} | lecture hall |

People: {{der Professor / die Professorin}}, {{der Dozent / die Dozentin}} (lecturer), {{der Student / die Studentin}}, {{der Lehrling}} (apprentice)

## Facts about German universities
ex: Es gibt staatliche und private Universitäten. :: There are state and private universities.
ex: Einige Universitäten haben eine lange Tradition. :: Some universities have a long tradition.
ex: Die Universitäten bieten internationale Abschlüsse an. :: Universities offer international degrees.
ex: ein Studium beginnen und abschließen :: to start and finish a degree

## Talking about YOUR education 🗣️
ex: Ich habe in Jena Medienwissenschaften studiert. :: I studied media studies in Jena.
ex: Ich bin Koch und habe meine Ausbildung in Berlin gemacht. :: I'm a cook and did my training in Berlin.
ex: Mein Studium war interessant / schwierig / sehr praktisch. :: My studies were interesting / difficult / very practical.
ex: Wir waren 60 Studenten im Studienjahr. :: There were 60 students in our year.
ex: Der Anfang war nicht so schwer. :: The beginning wasn't so hard.
ex: Wir hatten viele Vorlesungen und Seminare. :: We had lots of lectures and seminars.
ex: Ich habe ein Praktikum bei BMW gemacht. :: I did an internship at BMW.
ex: Ich war oft in der Bibliothek. :: I was often in the library.
ex: Wir haben oft mit Professoren diskutiert. :: We often discussed with professors.
ex: Ich hatte gute Noten. :: I had good grades.
ex: Ich habe keine Studiengebühren bezahlt. :: I didn't pay tuition fees.

## New Perfekt forms
{{abschließen}} → {{hat abgeschlossen}} · {{ausleihen}} → {{hat ausgeliehen}} · {{halten}} → {{hat gehalten}} (einen Vortrag halten = give a talk) · {{beenden}} → {{hat beendet}} · {{suchen}} → {{hat gesucht}}
`,
  cards: [
    'die Mensa|university canteen', 'die Verwaltung|administration', 'das Studentenwohnheim|student hall of residence', 'das Sekretariat|secretary\'s office',
    'der Professor / die Professorin|professor (m/f)', 'der Dozent / die Dozentin|lecturer (m/f)', 'das Studium|studies / degree course', 'die Ausbildung|vocational training / education',
    'studieren|to study (at university)', 'ausleihen|to borrow / lend', 'abschließen|to finish / complete', 'diskutieren|to discuss', 'die Note|grade / mark|pl. die Noten',
    'schwierig|difficult', 'schwer|hard / heavy', 'einen Vortrag halten|to give a talk', 'der Abschluss|degree / qualification'
  ],
  ex: [
    'm|Where do students eat?|*in der Mensa;in der Verwaltung;im Hörsaal', 'm|Where do you borrow books?|*in der Bibliothek;im Sekretariat;in der Mensa',
    'f|Ich habe in Jena Medizin ___. (studieren)|studiert', 'f|Ich habe ein Praktikum bei BMW ___. (machen)|gemacht', 'f|Wir ___ viele Seminare. (haben, past)|hatten',
    'f|Mein Studium ___ sehr interessant. (sein, past)|war', 'f|Martin hat einen Vortrag ___. (halten)|gehalten', 'f|Die Studenten haben Bücher ___. (ausleihen)|ausgeliehen',
    'f|Ich habe mein Studium ___. (abschließen)|abgeschlossen', 'f|Wir haben oft mit Professoren ___. (diskutieren)|diskutiert',
    'o|Ich habe meine Ausbildung in Berlin gemacht.', 'o|Der Anfang war nicht so schwer.', 'o|Ich war oft in der Bibliothek.',
    't|I studied in Vienna.|Ich habe in Wien studiert.', 't|My studies were difficult.|Mein Studium war schwierig.~Mein Studium war schwer.'
  ],
  speak: ['Ich habe in … studiert.|I studied in …', 'Mein Studium war interessant, aber schwierig.|Interesting but difficult.', 'Ich habe ein Praktikum gemacht.|I did an internship.', 'Wir hatten viele Vorlesungen.|We had many lectures.']
});

COURSE.addDay({
  n: 32, ch: 6, title: 'Chapter 6 test: the past', mins: 6,
  sub: 'Big Perfekt test. Take your time — this is the most important grammar of A1.',
  learn: `
## ✅ Perfekt checklist
1. **haben or sein?** Movement / change → sein. Rest → haben.
2. **Build the Partizip:** ge…t (regular) · ge…en (irregular) · no ge- for -ieren and be-/ver-/ent- · separable: prefix + ge.
3. **Word order:** haben/sein in position 2, Partizip at the END.
4. With haben & sein themselves prefer **hatte / war**.

| quick check | |
|---|---|
| machen | hat gemacht |
| arbeiten | hat gearbeitet |
| studieren | hat studiert |
| einkaufen | hat eingekauft |
| besuchen | hat besucht |
| trinken | hat getrunken |
| fahren | ist gefahren |
| ausgehen | ist ausgegangen |
| bekommen | hat bekommen |

Read through, then start the test. Use the **Perfekt drill** in Practice whenever you have 5 spare minutes.
`,
  cards: [],
  ex: [
    'f|Martina ___ um 7 Uhr ___. (aufstehen)|ist;aufgestanden', 'f|Um 7.30 Uhr ___ sie ___. (frühstücken)|hat;gefrühstückt', 'f|Danach ___ sie Gymnastik ___. (machen)|hat;gemacht',
    'f|Um 8 Uhr ___ sie ins Büro ___. (fahren)|ist;gefahren', 'f|Sie ___ viele E-Mails ___. (schreiben)|hat;geschrieben', 'f|Sie ___ Kollegen ___. (anrufen)|hat;angerufen',
    'f|Die Besprechung ___ um 11 Uhr ___. (anfangen)|hat;angefangen', 'f|Danach ___ sie ___. (einkaufen)|hat;eingekauft', 'f|Jonas ___ Vorlesungen ___. (besuchen)|hat;besucht',
    'f|Abends ___ er für die Prüfung ___. (lernen)|hat;gelernt', 'f|Danach ___ er ___. (ausgehen)|ist;ausgegangen', 'f|Ich ___ in Jena ___. (studieren)|habe;studiert',
    'f|Paul ___ nicht viel ___. (schlafen)|hat;geschlafen', 'f|Wir ___ einen Film ___. (sehen)|haben;gesehen', 'f|Thomas ___ eine gute Note ___. (bekommen)|hat;bekommen',
    'f|Ich ___ keinen Hunger. (haben, past)|hatte', 'f|Wo ___ du gestern? (sein, past)|warst',
    'm|Partizip of "trinken"?|*getrunken;getrinkt', 'm|Partizip of "telefonieren"?|*telefoniert;getelefoniert', 'm|Partizip of "einkaufen"?|*eingekauft;geeinkauft;eingekaufen',
    'o|Ich habe gestern viel Kaffee getrunken.', 'o|Am Wochenende bin ich nach Hamburg gefahren.',
    't|What did you do yesterday? (du)|Was hast du gestern gemacht?', 't|I went out in the evening.|Ich bin am Abend ausgegangen.~Am Abend bin ich ausgegangen.~Ich bin abends ausgegangen.~Abends bin ich ausgegangen.'
  ],
  speak: ['Gestern bin ich um sieben Uhr aufgestanden.|Yesterday I got up at seven.', 'Ich habe gefrühstückt und Kaffee getrunken.|I had breakfast and drank coffee.', 'Dann bin ich zur Arbeit gefahren.|Then I went to work.', 'Am Abend habe ich ferngesehen.|In the evening I watched TV.']
});
