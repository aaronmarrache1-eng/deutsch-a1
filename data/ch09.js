COURSE.addChapter(9, {
  title: 'Arbeit, Probleme, Termine', en: 'Work, problems, appointments',
  sheet: `
## Ordinal numbers (dates)
| | | |
|---|---|---|
| 1. der ==erste== | 2. der zweite | 3. der ==dritte== |
| 4. der vierte | 7. der ==siebte== | 8. der ==achte== |
| 1.–19. → **-te** | 20.+ → **-ste** | 21. der einundzwanzig==ste== |
{{Heute ist der elfte Mai.}} · {{am elf==ten== Mai}} (am + -ten) · {{Ich habe am 3. (dritten) Juni Geburtstag.}}
## Personal pronouns — accusative
| Nom. | ich | du | er | sie | es | wir | ihr | sie | Sie |
|---|---|---|---|---|---|---|---|---|---|
| Akk. | ==mich== | ==dich== | ==ihn== | sie | es | ==uns== | ==euch== | sie | Sie |
## Time prepositions
| | case | example |
|---|---|---|
| um | – | um 8 Uhr |
| am | dat. | am Montag, am Abend |
| im | dat. | im Januar, im Winter, im Moment |
| vor / nach | dat. | vor dem Essen, nach der Arbeit |
| zwischen | dat. | zwischen dem 3. und 5. Mai |
| von … bis | dat. | von 11 bis 12 Uhr |
| seit | dat. | seit fünf Jahren |
## E-mails
| formal | friendly |
|---|---|
| Sehr geehrte Frau Sommer, / Sehr geehrter Herr Winter, | Liebe Claudia, / Lieber Rudi, / Hallo Peter, |
| Mit freundlichen Grüßen / Mit besten Grüßen | Liebe Grüße / Viele Grüße / Herzliche Grüße |
`});

COURSE.addDay({
  n: 47, ch: 9, title: 'At the office: tasks', mins: 10,
  sub: 'What people do at work — present and Perfekt.',
  learn: `
## Office tasks 🗂️
| task | Perfekt |
|---|---|
| {{Dokumente übersetzen}} translate documents | hat übersetzt |
| {{Dokumente scannen und ausdrucken}} scan & print | hat gescannt / hat ausgedruckt |
| {{E-Mails beantworten}} answer e-mails | hat beantwortet |
| {{E-Mails weiterleiten}} forward e-mails | hat weitergeleitet |
| {{ein Telefongespräch führen}} have a phone call | hat geführt |
| {{die Technik kontrollieren}} check the equipment | hat kontrolliert |
| {{Gäste abholen}} pick up guests | hat abgeholt |
| {{Protokoll schreiben}} take minutes | hat geschrieben |
| {{Experimente durchführen}} carry out experiments | hat durchgeführt |
| {{einen Vortrag halten}} give a talk | hat gehalten |

ex: Otto übersetzt Dokumente ins Deutsche. :: Otto translates documents into German.
ex: Druckst du die E-Mail aus? :: Will you print the e-mail?
ex: Sabine holt die Gäste vom Flughafen ab. :: Sabine picks the guests up from the airport.
ex: Wissenschaftler führen Experimente durch. :: Scientists carry out experiments.

> Spot the patterns you know: **ab|holen, aus|drucken, weiter|leiten, durch|führen** are separable → ab**ge**holt. **über|setzen, be|antworten, ver|binden** aren't → no ge-.

## halten (to hold) & laufen (to run): a → ä / au → äu
ex: ich halte – du hältst – er hält
ex: ich laufe – du läufst – er läuft
ex: Wie läuft es? – Gut! :: How's it going? (lit. how does it run)

## What matters at work 💼
ex: 98 Prozent finden eine positive Arbeitsatmosphäre wichtig. :: …find a positive atmosphere important.
ex: 93 von 100 Mitarbeitern finden einen fairen Chef wichtig. :: …a fair boss.
ex: Auf Platz 3 liegt ein gutes Gehalt. :: A good salary is in 3rd place.
`,
  cards: [
    'übersetzen|to translate', 'ausdrucken|to print out', 'scannen|to scan', 'beantworten|to answer (sth.)', 'weiterleiten|to forward', 'abholen|to pick up',
    'kontrollieren|to check', 'durchführen|to carry out', 'führen|to lead / conduct', 'das Dokument|document|pl. die Dokumente', 'der Mitarbeiter / die Mitarbeiterin|employee / colleague',
    'der Chef / die Chefin|boss', 'das Gehalt|salary', 'wichtig|important', 'laufen|to run / to go (well)', 'Wie läuft es?|How is it going?', 'halten|to hold'
  ],
  ex: [
    'f|Otto ___ Dokumente ins Deutsche. (übersetzen)|übersetzt', 'f|Sabine ___ die Gäste ___. (abholen)|holt;ab', 'f|___ du die E-Mail ___? (ausdrucken)|Druckst;aus',
    'f|Martin ___ das Dokument ___. (weiterleiten)|leitet;weiter', 'f|Ich ___ die E-Mail. (beantworten)|beantworte',
    'f|abholen → hat ___|abgeholt', 'f|ausdrucken → hat ___|ausgedruckt', 'f|übersetzen → hat ___|übersetzt', 'f|beantworten → hat ___|beantwortet', 'f|kontrollieren → hat ___|kontrolliert',
    'f|durchführen → hat ___|durchgeführt', 'f|halten → hat ___|gehalten',
    'c|laufen|laufe,läufst,läuft,laufen,lauft,laufen', 'c|halten|halte,hältst,hält,halten,haltet,halten',
    'f|Wie ___ es? (laufen)|läuft', 'o|Ich habe die E-Mail schon beantwortet.', 'o|Sabine holt die Gäste vom Flughafen ab.',
    't|I translated the document.|Ich habe das Dokument übersetzt.'
  ],
  speak: ['Ich übersetze Dokumente und beantworte E-Mails.|I translate documents and answer e-mails.', 'Ich habe die Gäste vom Flughafen abgeholt.|I picked the guests up from the airport.', 'Wie läuft es bei der Arbeit?|How\'s work going?']
});

COURSE.addDay({
  n: 48, ch: 9, title: 'Dates: der erste, am elften Mai', mins: 10,
  sub: 'Ordinal numbers and how to say dates and birthdays.',
  learn: `
## Ordinal numbers (1st, 2nd, 3rd…) 🥇
Rule: **1–19 → + te**, **20 and up → + ste**. Only 3 irregulars: erste, dritte, siebte (and achte has only one t).
| | | | |
|---|---|---|---|
| 1. {{erste}} ⚠️ | 2. {{zweite}} | 3. {{dritte}} ⚠️ | 4. {{vierte}} |
| 5. {{fünfte}} | 6. {{sechste}} | 7. {{siebte}} ⚠️ | 8. {{achte}} ⚠️ |
| 10. {{zehnte}} | 11. {{elfte}} | 12. {{zwölfte}} | 19. {{neunzehnte}} |
| 20. {{zwanzigste}} | 21. {{einundzwanzigste}} | 30. {{dreißigste}} | 31. {{einunddreißigste}} |
In writing: a **dot** after the number = ordinal. 3. Mai = third of May.

## Saying the date 📅
ex: Der Wievielte ist heute? :: What's the date today?
ex: Heute ist der elfte Mai. :: Today is the 11th of May. (der … -te)
ex: Am elften Mai bin ich nicht da. :: On the 11th of May I'm not there. (am … -ten)
ex: Ich habe am dritten Juni Geburtstag. :: My birthday is on the 3rd of June.
ex: Der Monteur kann erst am zwölften Mai kommen. :: The technician can't come until the 12th of May.

>> **der** erst**e** (is) → **am** erst**en** (on). Just add -n after am.

Written dates: **11.05.2027** = 11 May 2027 (day first, like the UK).
Years: {{zweitausendsiebenundzwanzig}} 2027 · but {{neunzehnhundertneunzig}} 1990 ("nineteen hundred ninety").
`,
  cards: [
    'der erste|the first', 'der zweite|the second', 'der dritte|the third', 'der siebte|the seventh', 'der zwanzigste|the twentieth', 'Der Wievielte ist heute?|What is the date today?',
    'Heute ist der erste Mai.|Today is the first of May.', 'am elften Mai|on the 11th of May', 'der Geburtstag|birthday', 'Ich habe am … Geburtstag.|My birthday is on …', 'erst|only / not until'
  ],
  ex: [
    'f|1. = der ___|erste', 'f|3. = der ___|dritte', 'f|7. = der ___|siebte', 'f|8. = der ___|achte', 'f|12. = der ___|zwölfte', 'f|20. = der ___|zwanzigste', 'f|24. = der ___|vierundzwanzigste',
    'f|Heute ist der ___ (5.) April.|fünfte', 'f|Am ___ (5.) April habe ich Zeit.|fünften', 'f|Ich habe am ___ (1.) März Geburtstag.|ersten', 'f|Er kommt am ___ (3.) Juni.|dritten',
    'm|"am zwölften Mai" =|*on the 12th of May;on the 20th of May;in 12 days', 'm|11.04. means…|*11th April;4th November',
    'm|Which is correct?|*am siebten Juli;am siebenten Juli;am siebte Juli',
    'o|Heute ist der elfte Mai.', 'o|Am elften Mai bin ich nicht da.',
    't|My birthday is on the 2nd of June.|Ich habe am zweiten Juni Geburtstag.~Mein Geburtstag ist am zweiten Juni.', 't|What is the date today?|Der Wievielte ist heute?~Welches Datum ist heute?'
  ],
  speak: ['Heute ist der neunte Dezember.|Today is the 9th of December.', 'Ich habe am … Geburtstag.|My birthday is on …', 'Am elften Mai bin ich nicht da.|I\'m not here on the 11th of May.', 'der erste, der zweite, der dritte, der vierte|1st, 2nd, 3rd, 4th']
});

COURSE.addDay({
  n: 49, ch: 9, title: 'mich, dich, ihn: pronouns as objects', mins: 10,
  sub: 'Call me, I love you, I\'m waiting for him — accusative pronouns.',
  learn: `
## Pronouns get a "costume" too 🎭
When a person is the **object** (gets the action), the pronoun changes:
| subject (Nom.) | object (Akk.) | example |
|---|---|---|
| ich | ==mich== | {{Bitte rufen Sie mich an.}} Please call me. |
| du | ==dich== | {{Ich liebe dich.}} I love you. ❤️ |
| er | ==ihn== | {{Ich erwarte ihn am Montag.}} I expect him on Monday. |
| sie | sie | {{Ich sehe sie.}} I see her. |
| es | es | {{Ich kaufe es.}} I'll buy it. |
| wir | ==uns== | {{Besuchst du uns?}} Will you visit us? |
| ihr | ==euch== | {{Ich hole euch ab.}} I'll pick you up. |
| sie | sie | {{Ich frage sie.}} I'll ask them. |
| Sie | Sie | {{Ich verbinde Sie.}} I'll put you through. |

>> Only **5 change**: mich, dich, ihn, uns, euch. The rest stay the same. And notice: **er → ihn** works like **der → den**!

## Things become pronouns too
ex: Der Drucker ist kaputt. Kannst du ihn reparieren? :: The printer is broken. Can you fix it? (der → ihn)
ex: Die E-Mail ist wichtig. Ich leite sie weiter. :: I'll forward it. (die → sie)
ex: Das Dokument? Ich drucke es aus. :: I'll print it. (das → es)

## Phone phrases with pronouns ☎️
ex: Können Sie mich bitte mit Frau Müller verbinden? :: Can you put me through to Ms Müller?
ex: Bitte rufen Sie mich morgen an. :: Please call me tomorrow.
ex: Bitte informieren Sie mich über die Preise. :: Please inform me about the prices.
ex: Der Lärm stört mich. :: The noise bothers me.
`,
  cards: ['mich|me (object)', 'dich|you (object, informal)', 'ihn|him / it (der-word)', 'uns|us', 'euch|you (object, plural)', 'Ich liebe dich.|I love you.', 'Rufen Sie mich an.|Call me.', 'verbinden|to connect / put through', 'informieren|to inform', 'erwarten|to expect', 'kaputt|broken'],
  ex: [
    'f|Bitte rufen Sie ___ an. (me)|mich', 'f|Ich liebe ___. (you, du)|dich', 'f|Wo ist Paul? Ich sehe ___ nicht. (him)|ihn', 'f|Besuchst du ___? (us)|uns', 'f|Ich hole ___ ab. (you, ihr)|euch',
    'f|Kennst du Anna? – Ja, ich kenne ___. (her)|sie', 'f|Der Drucker ist kaputt. Kannst du ___ reparieren?|ihn', 'f|Das Dokument? Ich drucke ___ aus.|es', 'f|Die E-Mail? Ich leite ___ weiter.|sie',
    'f|Können Sie ___ mit Frau Müller verbinden? (me)|mich', 'f|Ich erwarte den Monteur. Ich erwarte ___ am Montag.|ihn',
    'm|Accusative of "er"?|*ihn;ihm;er', 'm|Accusative of "wir"?|*uns;wir;unser', 'm|Accusative of "ihr"?|*euch;ihr;eure',
    'o|Bitte rufen Sie mich morgen an.', 'o|Ich hole dich vom Bahnhof ab.', 't|I love you.|Ich liebe dich.', 't|Can you call me? (du)|Kannst du mich anrufen?'
  ],
  speak: ['Bitte rufen Sie mich morgen an.|Please call me tomorrow.', 'Können Sie mich mit Frau Müller verbinden?|Can you put me through to Ms Müller?', 'Ich hole dich um acht Uhr ab.|I\'ll pick you up at eight.', 'Ich liebe dich!|I love you!']
});

COURSE.addDay({
  n: 50, ch: 9, title: 'Problems & appointments', mins: 11,
  sub: 'Something\'s broken: call customer service, arrange, postpone or cancel an appointment.',
  learn: `
## Technical problems 🛠️
ex: Ich habe ein Problem mit meiner Waschmaschine. :: I have a problem with my washing machine.
ex: Wir haben keine Internetverbindung. :: We have no internet connection.
ex: Die Technik funktioniert nicht. :: The equipment isn't working.
ex: Der Drucker ist kaputt. :: The printer is broken.
ex: Heute geht alles schief! :: Everything is going wrong today!
ex: Wir sind nicht zufrieden. :: We are not satisfied.
ex: Kannst du das Problem lösen? :: Can you solve the problem?
ex: Wir brauchen eine schnelle Reparatur. :: We need a quick repair.

## Customer service call 📞
ex: Was kann ich für Sie tun? :: What can I do for you?
ex: Ich möchte gern einen Termin vereinbaren. :: I'd like to make an appointment.
ex: Wann haben Sie Zeit? :: When are you free?
ex: Wann kann der Monteur vorbeikommen? :: When can the technician come by?
ex: In dieser Woche geht es nicht mehr. :: This week isn't possible any more.
ex: Geht es vielleicht auch am zwölften Mai? :: Would the 12th of May work too?

## Changing appointments 📆
ex: Leider müssen wir den Termin verschieben. :: Unfortunately we have to postpone the appointment.
ex: Ich muss den Termin leider absagen. :: I have to cancel the appointment.
ex: Ich komme ca. 30 Minuten später. :: I'll be about 30 minutes late.

## Time prepositions with dative ⏱️
| | example |
|---|---|
| {{vor}} before | {{Die Besprechung ist vor dem Mittagessen.}} |
| {{nach}} after | {{nach der Arbeit}} |
| {{zwischen}} between | {{zwischen dem 3. und 5. Mai}} |
| {{seit}} since / for | {{Ich lerne seit fünf Jahren Deutsch.}} |
| {{in}} | {{Im Moment habe ich keine Zeit.}} |
| {{bis}} until (+ Akk.) | {{bis nächsten Montag}} |
`,
  cards: [
    'das Problem|problem|pl. die Probleme', 'funktionieren|to work / function', 'Heute geht alles schief.|Everything is going wrong today.', 'zufrieden|satisfied',
    'lösen|to solve', 'die Reparatur|repair', 'der Termin|appointment|pl. die Termine', 'einen Termin vereinbaren|to make an appointment', 'verschieben|to postpone',
    'absagen|to cancel', 'vorbeikommen|to drop by', 'später|later', 'im Moment|at the moment', 'vor dem Essen|before the meal', 'nach der Arbeit|after work', 'zwischen|between',
    'Was kann ich für Sie tun?|What can I do for you?'
  ],
  ex: [
    'f|Ich möchte einen Termin ___. (make)|vereinbaren', 'f|Leider müssen wir den Termin ___. (postpone)|verschieben', 'f|Ich muss den Termin leider ___. (cancel)|absagen',
    'f|Wann kann der Monteur ___? (drop by)|vorbeikommen', 'f|Der Kopierer ___ nicht. (funktionieren)|funktioniert', 'f|Heute geht alles ___!|schief',
    'f|Die Besprechung ist ___ dem Mittagessen. (before)|vor', 'f|Ich lerne ___ fünf Jahren Deutsch. (for/since)|seit', 'f|Wir treffen uns ___ der Arbeit. (after)|nach',
    'f|Der Drucker kommt ___ dem 3. und 5. Mai. (between)|zwischen', 'f|___ Moment habe ich keine Zeit.|Im', 'f|Was kann ich ___ Sie tun?|für',
    'm|"Ich komme 30 Minuten später" means…|*I\'ll be 30 minutes late.;I came 30 minutes ago.;I\'ll leave in 30 minutes.',
    'm|"seit drei Jahren" =|*for three years (and still now);three years ago;in three years',
    'o|Wann haben Sie Zeit?', 'o|Geht es vielleicht auch am Freitag?',
    't|The printer is broken.|Der Drucker ist kaputt.', 't|I have been learning German for two months.|Ich lerne seit zwei Monaten Deutsch.'
  ],
  speak: ['Ich habe ein Problem mit meinem Drucker.|I have a problem with my printer.', 'Ich möchte gern einen Termin vereinbaren.|I\'d like to make an appointment.', 'Geht es auch am Freitag?|Would Friday work too?', 'Leider muss ich den Termin verschieben.|I have to postpone the appointment.']
});

COURSE.addDay({
  n: 51, ch: 9, title: 'Formal e-mails + Chapter 9 test', mins: 7,
  sub: 'Write an e-mail to postpone an appointment — then the Chapter 9 test.',
  learn: `
## E-mail greetings 📧
| | beginning | ending |
|---|---|---|
| don't know the person | {{Sehr geehrte Damen und Herren,}} | {{Mit freundlichen Grüßen}} |
| formal, know the name | {{Sehr geehrte Frau Sommer,}} / {{Sehr geehrter Herr Winter,}} | {{Mit freundlichen Grüßen}} / {{Mit besten Grüßen}} |
| friendly-formal | {{Liebe Frau Sommer,}} / {{Lieber Herr Winter,}} | {{Herzliche Grüße}} |
| friends | {{Liebe Claudia,}} / {{Lieber Rudi,}} / {{Hallo Peter,}} | {{Liebe Grüße}} / {{Viele Grüße}} |

>> Woman → geehrt**e** / lieb**e**. Man → geehrt**er** / lieb**er**. After the comma, the e-mail continues with a **small letter**.

## Sample e-mail ✉️
ex: Sehr geehrte Frau Dr. Klein,
ex: leider kann ich am Montag nicht pünktlich zu unserem Termin kommen. :: unfortunately I can't come on time…
ex: Mein Zug hat Verspätung. Ich komme ca. 30 Minuten später. :: My train is delayed…
ex: Geht es vielleicht auch um 11 Uhr? :: Would 11 o'clock work?
ex: Mit freundlichen Grüßen
ex: Paul Weber

## ✅ Chapter 9 checklist
- Office tasks + their Perfekt
- Ordinal numbers & dates (der erste / am ersten)
- mich, dich, ihn, uns, euch
- Problems, appointments: vereinbaren, verschieben, absagen
- vor / nach / zwischen / seit + dative
- E-mail openings and endings
`,
  cards: ['Sehr geehrte Frau …|Dear Ms … (formal)', 'Sehr geehrter Herr …|Dear Mr … (formal)', 'Herzliche Grüße|Warm regards', 'Viele Grüße|Best wishes', 'pünktlich kommen|to arrive on time', 'die Pünktlichkeit|punctuality'],
  ex: [
    'm|Formal e-mail to Mr Winter:|*Sehr geehrter Herr Winter,;Sehr geehrte Herr Winter,;Lieber Herr Winter!', 'm|Formal e-mail to Ms Sommer:|*Sehr geehrte Frau Sommer,;Sehr geehrter Frau Sommer,',
    'f|Heute ist der ___ (1.) Juni.|erste', 'f|Am ___ (3.) Juli fahre ich nach Berlin.|dritten', 'f|Rufen Sie ___ bitte an. (me)|mich', 'f|Ich besuche ___ morgen. (you, du)|dich',
    'f|Der Kopierer? Ich kontrolliere ___. (it)|ihn', 'f|Ich habe die E-Mail ___. (weiterleiten, Perfekt)|weitergeleitet', 'f|Sabine hat die Gäste ___. (abholen, Perfekt)|abgeholt',
    'f|Leider müssen wir den Termin ___. (postpone)|verschieben', 'f|Ich lerne ___ drei Monaten Deutsch.|seit', 'f|Er ___ einen Vortrag. (halten)|hält',
    'f|Ich komme ca. 20 Minuten ___. (later)|später', 'f|Mit freundlichen ___|Grüßen~Gruessen',
    'o|Leider kann ich nicht pünktlich kommen.', 'o|Können Sie mich bitte mit dem Kundenservice verbinden?',
    't|Unfortunately I have to cancel the appointment.|Leider muss ich den Termin absagen.~Ich muss den Termin leider absagen.', 't|Today is the 20th of May.|Heute ist der zwanzigste Mai.'
  ],
  speak: ['Sehr geehrte Damen und Herren, …|Dear Sir or Madam, …', 'Leider kann ich nicht pünktlich kommen.|Unfortunately I can\'t come on time.', 'Ich komme ungefähr zwanzig Minuten später.|I\'ll be about 20 minutes late.', 'Mit freundlichen Grüßen|Kind regards']
});
