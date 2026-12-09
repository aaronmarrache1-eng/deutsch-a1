COURSE.addChapter(3, {
  title: 'In der Stadt', en: 'In the city',
  sheet: `
## Nominative vs. Accusative
| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nominative (subject) | der / ein / kein Kaffee | die / eine / keine Cola | das / ein / kein Wasser | die / – / keine Säfte |
| Accusative (object) | ==den== / ==einen== / ==keinen== Kaffee | die / eine / keine Cola | das / ein / kein Wasser | die / – / keine Säfte |
>> Only the **masculine** changes in the accusative: der → den, ein → einen, kein → keinen.
## möchte (would like)
| ich möchte | wir möchten |
|---|---|
| du möchtest | ihr möchtet |
| er/sie/es ==möchte== (no -t!) | sie/Sie möchten |
## Vowel-change verbs
| | essen | nehmen | fahren | sehen |
|---|---|---|---|---|
| du | isst | nimmst | fährst | siehst |
| er/sie/es | isst | nimmt | fährt | sieht |
## sein in the past (Präteritum)
| ich war | wir waren |
|---|---|
| du warst | ihr wart |
| er/sie/es war | sie/Sie waren |
## Prepositions
- {{in das}} → {{ins}}: {{Wir gehen ins Kino.}} · {{in dem}} → {{im}}: {{Ich bin im Hotel.}}
- {{nach}} + city/country: {{Ich fahre nach Berlin.}}
- {{mit}} / {{ohne}}: {{Kaffee mit Milch, ohne Zucker}}
- {{über}} = about: {{Wir reden über die Arbeit.}}
`});

COURSE.addDay({
  n: 11, ch: 3, title: 'In the café: ordering with "möchte"', mins: 9,
  sub: 'Drinks and snacks, ordering politely, paying.',
  learn: `
## Drinks & snacks ☕🍰
| 🔵 der | 🔴 die | 🟢 das |
|---|---|---|
| {{der Kaffee}} coffee | {{die Cola}} cola | {{das Wasser}} water |
| {{der Tee}} tea | {{die Limonade}} lemonade | {{das Bier}} beer |
| {{der Saft}} juice | {{die Suppe}} soup | {{das Brötchen}} bread roll |
| {{der Orangensaft}} orange juice | {{die Currywurst}} curry sausage | {{das Schnitzel}} schnitzel |
| {{der Kuchen}} cake | {{die Milch}} milk | {{das Stück Kuchen}} piece of cake |
| {{der Salat}} salad | | {{das Mineralwasser}} mineral water |

## "möchte" = would like 🙏
The polite way to order. It's a bit special: **ich** and **er/sie/es** look the same (no -t!).
| ich möchte | wir möchten |
|---|---|
| du möchtest | ihr möchtet |
| er/sie/es ==möchte== | sie/Sie möchten |

ex: Was möchten Sie trinken? :: What would you like to drink?
ex: Ich möchte bitte einen Kaffee. :: I'd like a coffee, please.
ex: Was möchtest du essen? :: What would you like to eat?

>> **möchte + another verb**: the second verb goes to the very END of the sentence. Like a sandwich 🥪: {{Ich ==möchte== einen Kaffee ==trinken==.}}

## Other ways to order
ex: Ich nehme ein Wasser. :: I'll have (take) a water.
ex: Ich trinke einen Tee. :: I'll drink a tea.
ex: Ich brauche jetzt einen Kaffee! :: I need a coffee now!

## Coffee how?
ex: Kaffee mit Milch und Zucker :: coffee with milk and sugar
ex: Kaffee ohne Milch :: coffee without milk

## Paying 💶
ex: Wie viel kostet ein Stück Käsekuchen? :: How much is a piece of cheesecake?
ex: Wir möchten bitte zahlen. :: We'd like to pay, please.
ex: Zusammen oder getrennt? :: Together or separately?
ex: Das macht zusammen 8,60 Euro. :: That's 8.60 euros together. ("acht Euro sechzig")

## Reacting
ex: Hallo Petra, so eine Überraschung! :: What a surprise!
ex: Prima Idee! :: Great idea!
ex: Möchtest du wirklich keinen Kuchen? – Doch! :: Do you really not want cake? – Yes I do!

> {{Doch}} is a magic word: it means "yes" as an answer to a **negative** question.
`,
  cards: [
    'der Kaffee|coffee', 'der Tee|tea', 'der Saft|juice|pl. die Säfte', 'der Orangensaft|orange juice', 'das Wasser|water', 'das Bier|beer',
    'die Limonade|lemonade', 'die Milch|milk', 'der Zucker|sugar', 'der Kuchen|cake|pl. die Kuchen', 'das Stück|piece', 'das Brötchen|bread roll|pl. die Brötchen',
    'die Suppe|soup', 'der Salat|salad', 'möchte|would like', 'trinken|to drink', 'essen|to eat', 'nehmen|to take', 'brauchen|to need',
    'Was möchten Sie trinken?|What would you like to drink?', 'Wie viel kostet …?|How much is …?', 'zahlen / bezahlen|to pay',
    'Zusammen oder getrennt?|Together or separately?', 'mit|with', 'ohne|without', 'Doch!|Yes! (to a negative question)'
  ],
  ex: [
    'c|möchte|möchte,möchtest,möchte,möchten,möchtet,möchten|No -t for er/sie/es!',
    'f|Was ___ du trinken? (möchte)|möchtest', 'f|Er ___ einen Tee. (möchte)|möchte', 'f|Was ___ Sie essen? (möchte)|möchten',
    'f|Kaffee ___ Milch und Zucker (with)|mit', 'f|Kaffee ___ Milch (without)|ohne',
    'm|Where does the second verb go? "Ich möchte einen Kaffee ___."|*trinken (at the end);right after möchte',
    'o|Ich möchte einen Kaffee trinken.', 'o|Was möchten Sie trinken?', 'o|Wir möchten bitte zahlen.',
    'm|The waiter asks "Zusammen oder getrennt?" He means…|*Do you pay together or separately?;Do you sit together?;Do you want milk?',
    'm|"Möchtest du keinen Kuchen?" – You DO want cake. You say:|*Doch!;Ja!;Nein!|Positive answer to a negative question → **Doch**.',
    'f|Wie viel ___ ein Stück Kuchen? (kosten)|kostet',
    'f|Das macht ___ 8,60 Euro. (together)|zusammen',
    't|I would like a water, please.|Ich möchte bitte ein Wasser.~Ich möchte ein Wasser, bitte.~Ich möchte ein Wasser bitte.',
    't|How much is the cake?|Wie viel kostet der Kuchen?~Was kostet der Kuchen?',
    'x|der Saft=juice;das Brötchen=bread roll;die Suppe=soup;der Zucker=sugar;die Milch=milk|Café words'
  ],
  speak: ['Ich möchte bitte einen Kaffee.|I\'d like a coffee, please.', 'Mit Milch, ohne Zucker.|With milk, without sugar.', 'Wie viel kostet ein Stück Kuchen?|How much is a piece of cake?', 'Wir möchten bitte zahlen.|We\'d like to pay.', 'Zusammen, bitte.|Together, please.']
});

COURSE.addDay({
  n: 12, ch: 3, title: 'The accusative: einen Kaffee, bitte!', mins: 11,
  sub: 'Why "der Kaffee" becomes "einen Kaffee" — the easiest case rule in German.',
  learn: `
## Subject and object 🎯
Every sentence has someone who **does** something (subject) and often something that **gets** the action (object).
- {{==Der Kaffee== ist heiß.}} → the coffee is the subject (Nominative)
- {{Ich trinke ==den Kaffee==.}} → the coffee is the object — it "gets drunk" (Accusative)

Ask: **Who/what does it?** → Nominative. **Who/what gets it?** → Accusative.

## The great news 🎉
In the accusative, **only masculine words change**. Feminine, neuter and plural stay the same!
| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nom. | der / ein / kein | die / eine / keine | das / ein / kein | die / – / keine |
| **Akk.** | ==den== / ==einen== / ==keinen== | die / eine / keine | das / ein / kein | die / – / keine |

>> Memory trick: the masculine gets an **N** in the accusative: der→de**n**, ein→ein**en**, kein→kein**en**, mein→mein**en**.

ex: Ich möchte einen Orangensaft. :: (der Orangensaft)
ex: Ich nehme eine Limonade. :: (die Limonade — no change)
ex: Ich trinke ein Wasser. :: (das Wasser — no change)
ex: Ich trinke keinen Alkohol. :: (der Alkohol)
ex: Hast du einen Stift? :: (der Stift)

## Verbs that love the accusative
{{haben}}, {{möchte}}, {{nehmen}}, {{trinken}}, {{essen}}, {{brauchen}}, {{kaufen}}, {{suchen}}, {{sehen}} … and {{es gibt}} (there is/are):
ex: Es gibt einen Flughafen. :: There is an airport.
ex: Gibt es WLAN? :: Is there Wi-Fi?

## Verbs whose vowel jumps (like sprechen) 🦘
| | essen | nehmen | geben |
|---|---|---|---|
| ich | esse | nehme | gebe |
| du | ==isst== | ==nimmst== | ==gibst== |
| er/sie/es | ==isst== | ==nimmt== | ==gibt== |
| wir | essen | nehmen | geben |
| ihr | esst | nehmt | gebt |
| sie/Sie | essen | nehmen | geben |
ex: Isst du auch ein Stück Käsekuchen? :: Are you also having a piece of cheesecake?
ex: Er nimmt einen Tee. :: He's having a tea.
`,
  cards: [
    'Ich möchte einen Kaffee.|I would like a coffee.', 'Ich nehme einen Tee.|I\'ll have a tea.', 'es gibt|there is / there are', 'Gibt es WLAN?|Is there Wi-Fi?',
    'geben|to give', 'kaufen|to buy', 'suchen|to look for', 'der Alkohol|alcohol', 'der Käsekuchen|cheesecake', 'der Schokoladenkuchen|chocolate cake', 'die Pizza|pizza'
  ],
  ex: [
    'f|Ich möchte ___ Kaffee. (a)|einen', 'f|Ich möchte ___ Cola. (a)|eine', 'f|Ich nehme ___ Wasser. (a)|ein', 'f|Ich trinke ___ Alkohol. (no)|keinen',
    'f|Hast du ___ Stift? (a)|einen', 'f|Ich brauche ___ Tasche. (the)|die', 'f|Ich sehe ___ Tisch. (the)|den', 'f|Er kauft ___ Auto. (the)|das',
    'f|Es gibt ___ Flughafen. (a, der Flughafen)|einen', 'f|Möchtest du wirklich ___ Schokoladenkuchen? (no)|keinen',
    'm|Which word changes in the accusative?|*only masculine (der/ein);only feminine;all of them',
    'm|"___ Kaffee ist heiß." (the — subject!)|*Der;Den|Subject → Nominative → der.', 'm|"Ich trinke ___ Kaffee." (the)|*den;der',
    'c|essen|esse,isst,isst,essen,esst,essen', 'c|nehmen|nehme,nimmst,nimmt,nehmen,nehmt,nehmen',
    'f|___ du Fleisch? (essen)|Isst', 'f|Sie ___ eine Suppe. (nehmen)|nimmt', 'f|___ es hier WLAN? (geben)|Gibt',
    't|I\'ll have a salad. (nehmen)|Ich nehme einen Salat.', 't|Do you have a pen? (du)|Hast du einen Stift?'
  ],
  speak: ['Ich möchte einen Orangensaft.|I\'d like an orange juice.', 'Ich nehme eine Limonade.|I\'ll have a lemonade.', 'Hast du einen Stift?|Do you have a pen?', 'Gibt es hier WLAN?|Is there Wi-Fi here?', 'Isst du auch ein Stück Kuchen?|Are you having cake too?']
});

COURSE.addDay({
  n: 13, ch: 3, title: 'Around town: places, ins Kino, nach Berlin', mins: 10,
  sub: 'Buildings in a city, going places, and the verbs fahren and sehen.',
  learn: `
## Places in the city 🏙️
| 🔵 der | 🔴 die | 🟢 das |
|---|---|---|
| {{der Bahnhof}} station | {{die Bank}} bank | {{das Hotel}} hotel |
| {{der Supermarkt}} supermarket | {{die Apotheke}} pharmacy | {{das Restaurant}} restaurant |
| {{der Parkplatz}} car park | {{die Bibliothek}} library | {{das Kino}} cinema |
| {{der Flughafen}} airport | {{die Touristeninformation}} tourist info | {{das Museum}} museum |
| | {{die Stadt}} city | {{das Theater}} theatre |
| | {{die Straße}} street | {{das Café}} café |

## What do you do there?
ex: Paul möchte Geld abheben. :: Paul wants to withdraw money. (Bank)
ex: Ich kaufe Medikamente. :: I buy medicine. (Apotheke)
ex: Wir kaufen Fahrkarten. :: We buy tickets. (Bahnhof)
ex: Andreas sucht ein Hotelzimmer. :: Andreas is looking for a hotel room.
ex: Ich übernachte im Hotel. :: I'm staying the night at the hotel.
ex: Andreas besucht eine Konferenz. :: Andreas is attending a conference.

## Going somewhere: ins / nach 🚶
- Places with **das** → {{ins}} (= in das): {{ins Kino}}, {{ins Museum}}, {{ins Theater}}, {{ins Restaurant}}
- Cities and most countries → {{nach}}: {{nach Berlin}}, {{nach Basel}}
ex: Wir gehen ins Kino. :: We're going to the cinema.
ex: Morgen fahre ich nach Berlin. :: Tomorrow I'm going to Berlin.

**Being** somewhere: {{im}} (= in dem): {{Ich bin im Hotel.}} {{Ich wohne im Zentrum.}}

> **gehen** = go on foot. **fahren** = go by car/train/bus. Germans care about this difference!

## fahren and sehen — more jumping vowels
| | fahren (a→ä) | sehen (e→ie) |
|---|---|---|
| ich | fahre | sehe |
| du | ==fährst== | ==siehst== |
| er/sie/es | ==fährt== | ==sieht== |
| wir | fahren | sehen |
| ihr | fahrt | seht |
| sie/Sie | fahren | sehen |

## Time & place words
ex: Ich bin jetzt im Hotel. :: I'm at the hotel now.
ex: Wir gehen gleich ins Restaurant und danach ins Kino. :: We're going to the restaurant soon and afterwards to the cinema.
ex: Ich bin heute in Frankfurt. Morgen fahre ich nach Basel. :: today / tomorrow
ex: Was machst du hier? – Meine Frau arbeitet dort als Ärztin. :: here / there
`,
  cards: [
    'der Bahnhof|train station|pl. die Bahnhöfe', 'der Supermarkt|supermarket', 'der Parkplatz|car park / parking space', 'der Flughafen|airport',
    'die Bank|bank|pl. die Banken', 'die Apotheke|pharmacy', 'die Bibliothek|library', 'das Hotel|hotel|pl. die Hotels', 'das Restaurant|restaurant',
    'das Kino|cinema|pl. die Kinos', 'das Museum|museum|pl. die Museen', 'das Theater|theatre', 'die Stadt|city / town|pl. die Städte', 'die Straße|street',
    'gehen|to go (on foot)', 'fahren|to go (by vehicle) / to drive', 'sehen|to see', 'besuchen|to visit / attend', 'Geld abheben|to withdraw money',
    'übernachten|to stay overnight', 'die Fahrkarte|ticket (bus/train)', 'heute|today', 'morgen|tomorrow', 'hier|here', 'dort|there', 'danach|afterwards', 'gleich|in a moment / soon'
  ],
  ex: [
    'f|Wir gehen ___ Kino. (into the)|ins', 'f|Ich fahre ___ Berlin.|nach', 'f|Ich bin jetzt ___ Hotel. (in the)|im', 'f|Sie gehen zusammen ___ Museum.|ins',
    'c|fahren|fahre,fährst,fährt,fahren,fahrt,fahren', 'c|sehen|sehe,siehst,sieht,sehen,seht,sehen',
    'f|Andreas ___ morgen nach Basel. (fahren)|fährt', 'f|Was ___ du? (sehen)|siehst', 'f|Ihr ___ nach Wien. (fahren)|fahrt|ihr → no vowel change.',
    'm|Where do you buy medicine?|*in der Apotheke;im Kino;im Bahnhof', 'm|Where do you withdraw money?|*in der Bank;in der Bibliothek;im Museum',
    'm|You go to Hamburg by train:|*Ich fahre nach Hamburg.;Ich gehe nach Hamburg.;Ich fahre ins Hamburg.',
    'o|Morgen fahre ich nach Berlin.', 'o|Wir gehen danach ins Kino.', 'o|Paul möchte Geld abheben.',
    't|We are going to the cinema. (on foot)|Wir gehen ins Kino.', 't|Tomorrow I\'m going to Munich. (by train)|Morgen fahre ich nach München.~Ich fahre morgen nach München.',
    'x|die Apotheke=pharmacy;der Bahnhof=station;die Bibliothek=library;der Flughafen=airport;das Kino=cinema|City places'
  ],
  speak: ['Wir gehen ins Kino.|We\'re going to the cinema.', 'Morgen fahre ich nach Berlin.|Tomorrow I\'m going to Berlin.', 'Wo ist die Apotheke?|Where is the pharmacy?', 'Ich möchte Geld abheben.|I\'d like to withdraw money.', 'Ich übernachte im Hotel.|I\'m staying at the hotel.']
});

COURSE.addDay({
  n: 14, ch: 3, title: 'At the hotel, forms, e-mails — and "I was"', mins: 10,
  sub: 'Book a room, fill in a form, write a short e-mail, and say where you were.',
  learn: `
## At the hotel reception 🏨
ex: Ich möchte bitte ein Einzelzimmer für eine Nacht. :: I'd like a single room for one night.
ex: Ein Doppelzimmer für zwei Nächte, bitte. :: A double room for two nights, please.
ex: Ich habe eine Reservierung. :: I have a reservation.
ex: Was kostet das Zimmer pro Nacht? :: How much is the room per night?
ex: Ist der Preis mit Frühstück? :: Is breakfast included?
ex: Gibt es WLAN? :: Is there Wi-Fi?
ex: Ich nehme das Zimmer. :: I'll take the room.
ex: Ich zahle bar. / Ich zahle mit Kreditkarte. :: I'll pay cash. / by credit card.
ex: Wir brauchen noch Ihre persönlichen Angaben. :: We still need your personal details.

## A form (das Formular) 📝
| German | means |
|---|---|
| {{Name / Familienname}} | surname |
| {{Vorname}} | first name |
| {{Straße, Hausnummer}} | street, number |
| {{Postleitzahl (PLZ), Wohnort}} | postcode, town |
| {{Land}} | country |
| {{Geburtsdatum}} | date of birth |
| {{Telefon / E-Mail}} | phone / e-mail |
| {{Unterschrift}} | signature |

## E-mails ✉️
| | start | end |
|---|---|---|
| formal (unknown person) | {{Sehr geehrte Damen und Herren,}} | {{Mit freundlichen Grüßen}} |
| friendly | {{Lieber Klaus,}} (man) / {{Liebe Clara,}} (woman) | {{Liebe Grüße}} / {{Schöne Grüße}} / {{Bis bald}} |

## The past of "sein": war 🕰️
To say where you **were**, use **war** (Präteritum). The ich and er/sie/es forms are the same.
| ich war | wir waren |
|---|---|
| du warst | ihr wart |
| er/sie/es war | sie/Sie waren |
ex: Warst du schon mal in München? :: Have you ever been to Munich?
ex: Ja, da war ich schon. :: Yes, I've been there.
ex: Nein, da war ich noch nicht. :: No, I haven't been there yet.
ex: Ist es schön in München? – Keine Ahnung. :: No idea.
ex: Das war früher dein Lieblingsmaler. – Ja, das stimmt! :: That used to be your favourite painter. – Yes, that's right!
`,
  cards: [
    'das Einzelzimmer|single room', 'das Doppelzimmer|double room', 'das Zimmer|room|pl. die Zimmer', 'die Nacht|night|pl. die Nächte', 'die Reservierung|reservation',
    'das Frühstück|breakfast', 'pro Nacht|per night', 'bar zahlen|to pay cash', 'die Kreditkarte|credit card', 'das Formular|form',
    'der Vorname|first name', 'die Unterschrift|signature', 'Sehr geehrte Damen und Herren|Dear Sir or Madam', 'Mit freundlichen Grüßen|Kind regards (formal)',
    'Liebe Grüße|Love / Best wishes (friendly)', 'Bis bald!|See you soon!', 'war|was (past of sein)', 'Warst du schon mal in …?|Have you ever been to …?',
    'Keine Ahnung.|No idea.', 'Das stimmt!|That\'s right!', 'früher|earlier / in the past'
  ],
  ex: [
    'c|sein → PAST (war…)|war,warst,war,waren,wart,waren|Past tense (Präteritum) of sein!',
    'f|Ich ___ gestern in Köln. (sein, past)|war', 'f|___ du schon mal in Wien? (sein, past)|Warst', 'f|Wir ___ im Museum. (sein, past)|waren', 'f|Wo ___ ihr? (sein, past)|wart',
    'm|Room for one person:|*das Einzelzimmer;das Doppelzimmer', 'm|Formal e-mail start:|*Sehr geehrte Damen und Herren,;Liebe Damen und Herren,;Hallo Damen,',
    'm|Formal e-mail end:|*Mit freundlichen Grüßen;Liebe Grüße;Bis bald', 'm|E-mail to your friend Clara:|*Liebe Clara,;Lieber Clara,;Sehr geehrte Clara,|Woman → Lieb**e**. Man → Lieb**er**.',
    'm|"Vorname" in a form means…|*first name;surname;street',
    'f|Was kostet das Zimmer pro ___?|Nacht', 'f|Ich zahle ___ Kreditkarte.|mit', 'f|Ist der Preis ___ Frühstück? (with)|mit',
    'o|Ich möchte bitte ein Doppelzimmer für zwei Nächte.', 'o|Warst du schon mal in München?', 'o|Nein, da war ich noch nicht.',
    't|I have a reservation.|Ich habe eine Reservierung.', 't|I was in Berlin.|Ich war in Berlin.'
  ],
  speak: ['Guten Abend, ich habe eine Reservierung.|Good evening, I have a reservation.', 'Was kostet das Zimmer pro Nacht?|How much per night?', 'Ist der Preis mit Frühstück?|Is breakfast included?', 'Ich zahle mit Kreditkarte.|I\'ll pay by card.', 'Warst du schon mal in München?|Have you been to Munich?']
});

COURSE.addDay({
  n: 15, ch: 3, title: 'A city portrait + Chapter 3 test', mins: 7,
  sub: 'Describe a city like Frankfurt — then test yourself on Chapter 3.',
  learn: `
## Describing a city 🏙️ (Frankfurt am Main)
ex: Frankfurt ist über 1200 Jahre alt. :: Frankfurt is over 1200 years old.
ex: Die Stadt liegt in der Mitte von Deutschland. :: The city lies in the middle of Germany.
ex: In Frankfurt leben etwa 700 000 Menschen. :: About 700,000 people live in Frankfurt.
ex: In Frankfurt gibt es viele Museen und Banken. :: There are many museums and banks in Frankfurt.
ex: Die Stadt hat einen großen Flughafen. :: The city has a big airport.
ex: Dort starten und landen viele Flugzeuge. :: Lots of planes take off and land there.
ex: Im Museum hängen Bilder aus 700 Jahren. :: In the museum hang pictures from 700 years.

## More useful verbs from this chapter
| verb | example |
|---|---|
| {{liegen}} lie / be located | {{Frankfurt liegt am Main.}} |
| {{stehen}} stand / be written | {{Der WLAN-Code steht auf der Zimmerkarte.}} |
| {{hängen}} hang | {{Das Bild hängt im Museum.}} |
| {{finden}} find / think of | {{Wie findest du die Tasche? – Schön.}} |
| {{bleiben}} stay | {{Wie lange möchten Sie bleiben?}} |
| {{reden über}} talk about | {{Sie reden über ihre Arbeit.}} |
| {{parken}} park | {{Otto parkt das Auto.}} |
| {{landen}} land | {{Das Flugzeug landet.}} (helper e: es land**e**t) |

## ✅ Chapter 3 checklist
- Order in a café with **möchte** and pay
- Accusative: **einen** Kaffee / eine Cola / ein Wasser / **keinen** Zucker
- Vowel-jump verbs: isst, nimmt, fährt, sieht, gibt
- **ins** Kino / **im** Hotel / **nach** Berlin
- **war, warst, war…**
- E-mail starts and ends
`,
  cards: [
    'liegen|to lie / to be located', 'stehen|to stand', 'hängen|to hang', 'finden|to find / to think of', 'Wie findest du …?|What do you think of …?',
    'bleiben|to stay', 'reden über|to talk about', 'etwa|about / approximately', 'die Mitte|the middle', 'der Mensch|human / person|pl. die Menschen',
    'groß|big / tall', 'alt|old'
  ],
  ex: [
    'f|Ich möchte ___ Orangensaft. (a)|einen', 'f|Ich nehme ___ Wasser. (a)|ein', 'f|Möchtest du ___ Kuchen? (no)|keinen', 'f|Wir möchten bitte ___. (pay)|zahlen~bezahlen',
    'f|Was ___ du? (möchte)|möchtest', 'f|Er ___ einen Tee. (nehmen)|nimmt', 'f|___ du auch Käsekuchen? (essen)|Isst', 'f|Morgen ___ sie nach Basel. (fahren)|fährt',
    'f|Wir gehen ___ Theater.|ins', 'f|Ich wohne ___ Zentrum.|im', 'f|Warst du schon mal in Rom? – Ja, da ___ ich schon.|war',
    'f|Frankfurt ___ in der Mitte von Deutschland. (liegen)|liegt', 'f|In Frankfurt ___ es viele Banken. (geben)|gibt', 'f|Die Stadt hat ___ großen Flughafen. (a)|einen',
    'm|Polite e-mail end:|*Mit freundlichen Grüßen;Bis bald;Liebe Grüße', 'm|"Das stimmt!" means…|*That\'s right!;That costs!;That\'s nice!',
    'o|Petra und Andreas reden über ihre Arbeit.', 'o|In Frankfurt leben etwa 700 000 Menschen.',
    't|Is there Wi-Fi?|Gibt es WLAN?', 't|What do you think of the bag? (du)|Wie findest du die Tasche?', 't|We were at the museum.|Wir waren im Museum.'
  ],
  speak: ['Frankfurt liegt in der Mitte von Deutschland.|Frankfurt is in the middle of Germany.', 'In Frankfurt gibt es viele Museen.|There are many museums in Frankfurt.', 'Meine Stadt heißt … Sie ist … Jahre alt.|My city is called … It is … years old.', 'Wie findest du die Stadt? – Schön!|What do you think of the city?']
});
