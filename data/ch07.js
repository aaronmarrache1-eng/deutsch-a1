COURSE.addChapter(7, {
  title: 'Unterwegs', en: 'On the move',
  sheet: `
## The three cases
| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nominative | der / ein | die / eine | das / ein | die / – |
| Accusative | den / einen | die / eine | das / ein | die / – |
| **Dative** | ==dem== / ==einem== | ==der== / ==einer== | ==dem== / ==einem== | ==den== …==n== |
>> Dative plural: noun gets an extra **-n**: mit den Kinder==n==, in den Städte==n== (not with -s plurals: mit den Autos).
## Dative after: mit, zu, nach, bei, von, aus, seit
{{zu dem}} → {{zum}} · {{zu der}} → {{zur}} · {{in dem}} → {{im}} · {{an dem}} → {{am}}
## Where to? (Wohin?)
| | |
|---|---|
| cities, countries without article | {{nach Berlin}}, {{nach Spanien}} |
| home | {{nach Hause}} (being at home: {{zu Hause}}) |
| people, places in town | {{zum Bahnhof}}, {{zur Arbeit}}, {{zum Arzt}} |
| countries with article | {{in die Türkei}}, {{in die Schweiz}} |
| islands | {{auf die Insel Kreta}} |
| into buildings | {{in die Bibliothek}}, {{ins Kino}} |
## Possessives — all persons
| ich mein | wir ==unser== |
|---|---|
| du dein | ihr ==euer== (eure) |
| er/es sein · sie ihr | sie ihr · Sie Ihr |
## wollen (want)
| ich will | wir wollen |
|---|---|
| du willst | ihr wollt |
| er/sie/es will | sie/Sie wollen |
`});

COURSE.addDay({
  n: 34, ch: 7, title: 'Transport: mit dem Auto, mit der Bahn', mins: 10,
  sub: 'Means of transport — and your first taste of the dative case.',
  learn: `
## Ways to travel 🚆🚗🚲
| 🔵 der | 🔴 die | 🟢 das |
|---|---|---|
| {{der Zug}} train | {{die U-Bahn}} underground | {{das Auto}} car |
| {{der Bus}} bus | {{die S-Bahn}} suburban train | {{das Taxi}} taxi |
| | {{die Straßenbahn}} tram | {{das Fahrrad}} bicycle |
| | {{die Bahn}} railway / train | {{das Motorrad}} motorbike |
| | {{die Fähre}} ferry | {{das Schiff}} ship · {{das Boot}} boat |
| | | {{das Flugzeug}} plane |

## mit + DATIVE 🎯
ex: Womit fährst du zur Arbeit? :: How (with what) do you get to work?
ex: Ich fahre mit dem Auto. :: I go by car. (das Auto → mit **dem** Auto)
ex: Ich fahre mit dem Zug. :: by train (der Zug → mit **dem** Zug)
ex: Ich fahre mit der Bahn. :: by train (die Bahn → mit **der** Bahn)

After {{mit}} the article changes into the **dative**:
- der / das → ==dem==
- die → ==der==

>> Kid version: after **mit**, "der" and "das" both turn into **dem**, and "die" turns into **der**. Like a costume change 🎭.

Exception: on foot = {{zu Fuß}}: {{Ich gehe zu Fuß.}}

## Talking about transport
ex: Was machst du im Zug? – Ich lese Zeitung oder höre Musik. :: What do you do on the train?
ex: Das beliebteste Verkehrsmittel ist das Auto. :: The most popular means of transport is the car.
ex: Viele Menschen nehmen den Bus. :: Many people take the bus.
ex: Bei Urlaubsreisen liegt das Flugzeug auf Platz eins. :: For holidays, the plane is number one.
ex: Ich finde Fahrradfahren toll. :: I think cycling is great.
`,
  cards: [
    'der Zug|train|pl. die Züge', 'der Bus|bus|pl. die Busse', 'die U-Bahn|underground / subway', 'die S-Bahn|suburban train', 'die Straßenbahn|tram', 'die Bahn|railway / train',
    'das Taxi|taxi', 'das Fahrrad|bicycle|pl. die Fahrräder', 'das Motorrad|motorbike', 'das Schiff|ship', 'das Flugzeug|aeroplane|pl. die Flugzeuge', 'die Fähre|ferry',
    'das Verkehrsmittel|means of transport', 'Womit fährst du?|How do you travel? (with what?)', 'mit dem Auto|by car', 'mit der Bahn|by train', 'zu Fuß|on foot', 'die Arbeit|work'
  ],
  ex: [
    'f|Ich fahre mit ___ Auto. (das)|dem', 'f|Ich fahre mit ___ Zug. (der)|dem', 'f|Ich fahre mit ___ Straßenbahn. (die)|der', 'f|Wir fahren mit ___ Bus.|dem',
    'f|Sie fährt mit ___ Fahrrad.|dem', 'f|Er fährt mit ___ U-Bahn.|der', 'f|Ich gehe zu ___. (on foot)|Fuß', 'f|___ fährst du zur Arbeit? (with what)|Womit',
    'm|"mit" is followed by…|*the dative;the accusative;the nominative', 'm|die Fähre → mit ___ Fähre|*der;dem;die', 'm|das Taxi → mit ___ Taxi|*dem;der;das',
    'a|Zug|der', 'a|Fahrrad|das', 'a|U-Bahn|die', 'a|Flugzeug|das', 'a|Bus|der',
    'o|Ich fahre mit dem Zug zur Arbeit.', 'o|Viele Menschen nehmen den Bus.',
    't|I go by bike.|Ich fahre mit dem Fahrrad.', 't|We take the tram. (fahren mit)|Wir fahren mit der Straßenbahn.'
  ],
  speak: ['Ich fahre mit dem Fahrrad zur Arbeit.|I cycle to work.', 'Womit fährst du?|How do you travel?', 'Im Zug lese ich Zeitung.|On the train I read the paper.', 'Ich gehe zu Fuß.|I walk.']
});

COURSE.addDay({
  n: 35, ch: 7, title: 'The dative, fully explained', mins: 12,
  sub: 'dem, der, dem, den — with ein, kein and plurals. The third and last case of A1.',
  learn: `
## Case #3: the dative 🎁
You know Nominative (who does it) and Accusative (what gets it). The **dative** often answers **"to whom?"** — and it always comes after certain prepositions like {{mit}}, {{zu}}, {{bei}}, {{von}}, {{aus}}, {{nach}}, {{seit}}.

| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nom. | der Zug | die Bahn | das Auto | die Verkehrsmittel |
| Akk. | den Zug | die Bahn | das Auto | die Verkehrsmittel |
| **Dat.** | ==dem== Zug | ==der== Bahn | ==dem== Auto | ==den== Verkehrsmittel==n== |
| **Dat.** (ein) | ==einem== Zug | ==einer== Bahn | ==einem== Auto | – |
| **Dat.** (mein) | ==meinem== | ==meiner== | ==meinem== | ==meinen== |

>> Dative endings in 3 words: **-m, -r, -m, -n**. masc + neuter share **m**, feminine is **r**, plural is **n** (+ the noun gets an extra -n: mit den Kinder**n**).

ex: Ich fahre mit einem Freund. :: I'm travelling with a friend.
ex: Ich wohne bei meiner Schwester. :: I'm staying at my sister's.
ex: Das ist die Tasche von meinem Vater. :: That's my father's bag.
ex: Ich lese in der S-Bahn. :: I read on the S-Bahn.
ex: Er spielt mit den Kindern. :: He plays with the children.

## Short forms
{{zu + dem = zum}} · {{zu + der = zur}} · {{in + dem = im}} · {{an + dem = am}} · {{bei + dem = beim}} · {{von + dem = vom}}
ex: Ich fahre zum Bahnhof. :: I'm going to the station.
ex: Ich fahre zur Arbeit. :: I'm going to work.
ex: Ich lese im Zug. :: I read on the train.

## Traffic & stations 🚉
ex: Die Züge haben oft Verspätung. :: The trains are often late.
ex: Die Züge sind meistens pünktlich. :: The trains are mostly on time.
ex: Der Zug kommt am Gleis drei an. :: The train arrives at platform 3.
ex: Der Bus fährt nicht weiter. Alle Fahrgäste müssen aussteigen. :: The bus terminates. All passengers must get off.
ex: In den Großstädten gibt es viele Staus. :: There are lots of traffic jams in the big cities.
ex: Die Fahrkarten sind nicht so teuer. :: The tickets aren't that expensive.
`,
  cards: [
    'zum Bahnhof|to the station', 'zur Arbeit|to work', 'bei meiner Schwester|at my sister\'s', 'die Verspätung|delay', 'Verspätung haben|to be late (train)', 'pünktlich|on time / punctual',
    'das Gleis|platform / track', 'ankommen|to arrive', 'aussteigen|to get off', 'einsteigen|to get on', 'der Fahrgast|passenger|pl. die Fahrgäste', 'der Stau|traffic jam|pl. die Staus',
    'teuer|expensive', 'billig|cheap', 'voll|full', 'leer|empty'
  ],
  ex: [
    'f|mit ___ Freund (a, der Freund)|einem', 'f|mit ___ Freundin (a)|einer', 'f|bei ___ Schwester (my)|meiner', 'f|von ___ Vater (my)|meinem', 'f|mit ___ Kindern (the, plural)|den',
    'f|Ich fahre ___ Bahnhof. (zu + dem)|zum', 'f|Ich fahre ___ Arbeit. (zu + der)|zur', 'f|Ich lese ___ Zug. (in + dem)|im', 'f|Er spielt mit den Kind___ . (plural dative)|ern',
    'm|Dative of "das Auto"?|*dem Auto;den Auto;der Auto', 'm|Dative of "die Bahn"?|*der Bahn;dem Bahn;den Bahn', 'm|Dative plural of "die Kinder"?|*den Kindern;den Kinder;dem Kindern',
    'f|Der Zug ___ am Gleis 3 ___. (ankommen)|kommt;an', 'f|Alle Fahrgäste müssen ___. (get off)|aussteigen', 'f|Die Züge haben oft ___. (delay)|Verspätung',
    'o|Ich wohne bei meiner Schwester.', 'o|Der Zug kommt am Gleis drei an.',
    't|I\'m going to the station.|Ich fahre zum Bahnhof.~Ich gehe zum Bahnhof.', 't|The trains are often late.|Die Züge haben oft Verspätung.'
  ],
  speak: ['Ich fahre mit einem Freund zum Bahnhof.|I\'m going to the station with a friend.', 'Der Zug hat Verspätung.|The train is late.', 'Der Zug kommt am Gleis drei an.|The train arrives at platform 3.', 'Ich fahre mit der U-Bahn zur Arbeit.|I take the underground to work.']
});

COURSE.addDay({
  n: 36, ch: 7, title: 'Where to? nach, zu, in, auf', mins: 11,
  sub: 'nach Spanien, in die Türkei, zum Arzt, nach Hause — the "Wohin?" puzzle solved.',
  learn: `
## Wohin? = where to? 🧭
| destination | preposition | example |
|---|---|---|
| cities & countries without article | {{nach}} | {{Ich fahre nach Berlin / nach Spanien.}} |
| home | {{nach Hause}} | {{Ich fahre nach Hause.}} |
| a person / a place in town / an event | {{zu}} + dat. | {{Ich gehe zum Arzt.}} {{Ich fahre zur Arbeit.}} |
| countries WITH article | {{in}} + akk. | {{Ich fahre in die Türkei / in die Schweiz.}} |
| into a building / room | {{in}} + akk. | {{Ich gehe in die Bibliothek / ins Kino.}} |
| islands | {{auf}} + akk. | {{Ich fahre auf die Insel Kreta.}} |

>> **Wo?** (where, location) vs **Wohin?** (where to, direction):
>> {{Wo bist du? – ==Im== Kino.}} (dative) / {{Wohin gehst du? – ==Ins== Kino.}} (accusative)
>> {{Wo bist du? – ==Zu Hause==.}} / {{Wohin gehst du? – ==Nach Hause==.}}

## Where? Wo? (location)
ex: Ich lese in der S-Bahn. :: on the S-Bahn (dative)
ex: Ich bin in der Schweiz. :: I'm in Switzerland.
ex: Ich bin zu Hause. :: I'm at home.
ex: Ich bin beim Arzt. :: I'm at the doctor's.

## When? In + dative for months & seasons
ex: Im Winter schneit es. :: In winter it snows.
ex: Im Januar fahre ich Ski. :: In January I go skiing.
`,
  cards: [
    'Wohin?|Where to?', 'nach Hause|(to) home (direction)', 'zu Hause|at home', 'zum Arzt|to the doctor\'s', 'beim Arzt|at the doctor\'s', 'in die Schweiz|to Switzerland',
    'in die Türkei|to Turkey', 'die Insel|island', 'Ich fahre nach Spanien.|I\'m going to Spain.'
  ],
  ex: [
    'f|Ich fahre ___ Spanien.|nach', 'f|Ich fahre ___ die Türkei.|in', 'f|Ich fahre ___ Hause. (going home)|nach', 'f|Ich bin ___ Hause. (at home)|zu',
    'f|Ich gehe ___ Arzt. (zu + dem)|zum', 'f|Wir fliegen ___ die Insel Mallorca.|auf', 'f|Sie fahren ___ die Schweiz.|in', 'f|Ich gehe ___ Kino. (in + das)|ins',
    'f|Er fährt ___ Wien.|nach', 'f|Ich gehe ___ Bibliothek. (in + die)|in die', 'f|Sie fährt ___ Arbeit. (zu + der)|zur',
    'm|Wo bist du? – ___ Kino.|*Im;Ins', 'm|Wohin gehst du? – ___ Kino.|*Ins;Im', 'm|"Ich fahre ___ Niederlande."|*in die;nach;nach die|Countries with article → in + article.',
    'm|"Ich bin ___ Hause."|*zu;nach',
    'o|Im Sommer fahren wir nach Italien.', 'o|Ich gehe heute zum Arzt.',
    't|I\'m going home.|Ich gehe nach Hause.~Ich fahre nach Hause.', 't|We are going to Switzerland.|Wir fahren in die Schweiz.'
  ],
  speak: ['Im Sommer fahre ich nach Spanien.|In summer I\'m going to Spain.', 'Wir fahren in die Schweiz.|We\'re going to Switzerland.', 'Ich gehe jetzt nach Hause.|I\'m going home now.', 'Ich bin heute zu Hause.|I\'m at home today.']
});

COURSE.addDay({
  n: 37, ch: 7, title: 'Months, seasons and the weather', mins: 9,
  sub: 'Januar to Dezember, Frühling to Winter, sun, rain and snow.',
  learn: `
## The months 📆 (all der)
{{Januar}}, {{Februar}}, {{März}}, {{April}}, {{Mai}}, {{Juni}}, {{Juli}}, {{August}}, {{September}}, {{Oktober}}, {{November}}, {{Dezember}}
> They look like English — but listen to the pronunciation: {{Juli}} = "YOO-lee", {{Juni}} = "YOO-nee" (people often say {{Juno}} on the phone so it doesn't sound like Juli).

## Seasons 🍂 (all der)
{{der Frühling}} spring · {{der Sommer}} summer · {{der Herbst}} autumn · {{der Winter}} winter
ex: im Januar / im Sommer :: in January / in summer (in + dem = im)

## The weather 🌦️
| | |
|---|---|
| {{Die Sonne scheint.}} | The sun is shining. |
| {{Es regnet.}} | It's raining. |
| {{Es schneit.}} | It's snowing. |
| {{Es ist windig.}} | It's windy. |
| {{Es ist neblig.}} | It's foggy. |
| {{Es ist kalt / warm / heiß.}} | It's cold / warm / hot. |
| {{Die Temperaturen liegen bei 20 Grad.}} | Temperatures are around 20 degrees. |
ex: Wie ist das Wetter? :: What's the weather like?
ex: Im Sommer sind die Tage lang und die Nächte kurz. :: In summer the days are long and the nights short.
ex: Ich mag den Schnee, aber ich mag den Regen nicht. :: I like snow but I don't like rain.

Nouns: {{die Sonne}}, {{der Regen}}, {{der Schnee}}, {{der Wind}}, {{das Wetter}}

>> Weather verbs use **es** like English "it": {{Es regnet}} = it rains. Perfekt: {{Es hat geregnet / geschneit}}, {{Die Sonne hat geschienen}}.
`,
  cards: [
    'der Januar|January', 'der Februar|February', 'der März|March', 'der Mai|May', 'der Juni|June', 'der Juli|July', 'der Oktober|October', 'der Dezember|December',
    'der Frühling|spring', 'der Sommer|summer', 'der Herbst|autumn', 'der Winter|winter', 'das Wetter|weather', 'Die Sonne scheint.|The sun is shining.', 'Es regnet.|It is raining.',
    'Es schneit.|It is snowing.', 'windig|windy', 'kalt|cold', 'warm|warm', 'heiß|hot', 'der Regen|rain', 'der Schnee|snow', 'Wie ist das Wetter?|What\'s the weather like?', 'lang|long', 'kurz|short'
  ],
  ex: [
    'f|___ Winter schneit es. (in the)|Im', 'f|___ Juli ist es heiß.|Im', 'f|Die Sonne ___. (scheinen)|scheint', 'f|Es ___ oft. (regnen)|regnet', 'f|Wie ist das ___?|Wetter',
    'm|The month after März:|*April;Mai;Februar', 'm|"der Herbst" =|*autumn;spring;summer', 'm|"Es ist neblig" =|*It\'s foggy.;It\'s windy.;It\'s snowing.',
    'm|Perfekt: "Es ___ geregnet."|*hat;ist', 'f|Die Sonne hat ___. (scheinen, Perfekt)|geschienen', 'f|Es hat gestern ___. (schneien, Perfekt)|geschneit',
    'x|Frühling=spring;Sommer=summer;Herbst=autumn;Winter=winter;Wetter=weather|Seasons',
    'o|Im Sommer sind die Tage lang.', 'o|Ich mag den Regen nicht.', 't|It is cold and windy.|Es ist kalt und windig.', 't|In winter it snows.|Im Winter schneit es.'
  ],
  speak: ['Wie ist das Wetter heute?|What\'s the weather like today?', 'Es ist kalt und es schneit.|It\'s cold and snowing.', 'Im Sommer scheint die Sonne.|In summer the sun shines.', 'Mein Lieblingsmonat ist …|My favourite month is …']
});

COURSE.addDay({
  n: 38, ch: 7, title: 'Holidays: wollen + our, your', mins: 10,
  sub: 'Plan a holiday with wollen, and complete your possessives with unser and euer.',
  learn: `
## wollen = want 🙋
| ich ==will== | wir wollen |
|---|---|
| du ==willst== | ihr wollt |
| er/sie/es ==will== | sie/Sie wollen |
>> ⚠️ German **will** = English "want" (not "will"!). {{Ich will nach Spanien fahren.}} = I WANT to go to Spain.

Like können: second verb at the END.
ex: Susi will im Sommer nach Spanien fahren. :: Susi wants to go to Spain in summer.
ex: Wohin willst du fahren? :: Where do you want to go?
ex: Wie lange wollen Sie bleiben? :: How long do you want to stay?
ex: Ich möchte im Urlaub einfach nichts tun. :: On holiday I just want to do nothing. (möchte = politer)

## Holiday talk 🏖️
ex: Wann fährst du in den Urlaub? :: When are you going on holiday?
ex: Warst du schon mal in Bayern? – Ja, es war herrlich! :: Have you been to Bavaria? – Yes, it was wonderful!
ex: Nein, leider noch nicht. :: No, unfortunately not yet.
ex: Im Urlaub fahre ich Ski. :: On holiday I go skiing.
ex: Im Urlaub gehe ich oft schwimmen. :: On holiday I often go swimming.
ex: In Achenkirch gibt es ein Wellnesshotel. – Das klingt gut! :: That sounds good!

## The full possessive family 👪
| person | masc./neuter | fem./plural |
|---|---|---|
| ich | mein | meine |
| du | dein | deine |
| er / es | sein | seine |
| sie (she) | ihr | ihre |
| **wir** | ==unser== | ==unsere== |
| **ihr** | ==euer== | ==eure== |
| sie (they) | ihr | ihre |
| Sie | Ihr | Ihre |
ex: Das ist unser Auto. :: That's our car.
ex: Fahrt ihr mit euren Fahrrädern? :: Are you going with your bikes?
ex: Ist das euer Parkplatz? :: Is that your parking space?

> "ihr" has 3 jobs: **you** (plural friends) · **her** · **their**. Context tells you which.
`,
  cards: [
    'wollen|to want', 'Ich will …|I want …', 'der Urlaub|holiday / vacation', 'in den Urlaub fahren|to go on holiday', 'Ski fahren|to ski', 'herrlich|wonderful',
    'Das klingt gut!|That sounds good!', 'tun|to do', 'nichts tun|to do nothing', 'unser / unsere|our', 'euer / eure|your (plural, informal)', 'noch nicht|not yet', 'reisen|to travel'
  ],
  ex: [
    'c|wollen|will,willst,will,wollen,wollt,wollen',
    'f|Ich ___ nach Spanien fahren. (wollen)|will', 'f|Wohin ___ du fahren? (wollen)|willst', 'f|Wir ___ zwei Wochen bleiben. (wollen)|wollen', 'f|Susi ___ im Sommer nach Kreta. (wollen)|will',
    'f|Das ist ___ Auto. (our)|unser', 'f|Das sind ___ Kinder. (our)|unsere', 'f|Ist das ___ Hotel? (your, ihr)|euer', 'f|Fahrt ihr mit ___ Fahrrädern? (your, ihr)|euren',
    'm|"Ich will schlafen" means…|*I want to sleep.;I will sleep.;I slept.', 'm|"Das klingt gut!"|*That sounds good!;That\'s clean!;That rings!',
    'o|Wohin willst du im Sommer fahren?', 'o|Ich möchte im Urlaub einfach nichts tun.', 'o|Warst du schon mal in Bayern?',
    't|We want to go to Austria.|Wir wollen nach Österreich fahren.', 't|How long do you want to stay? (Sie)|Wie lange wollen Sie bleiben?'
  ],
  speak: ['Im Sommer will ich nach Italien fahren.|In summer I want to go to Italy.', 'Wie lange willst du bleiben?|How long do you want to stay?', 'Im Urlaub will ich einfach nichts tun.|On holiday I want to do nothing.', 'Das klingt gut!|That sounds good!']
});

COURSE.addDay({
  n: 39, ch: 7, title: 'A postcard + Chapter 7 test', mins: 7,
  sub: 'Write a holiday postcard — then test Chapter 7.',
  learn: `
## A postcard from holiday 📮
ex: Liebe Anna, :: Dear Anna,
ex: viele Grüße aus Kreta! :: greetings from Crete!
ex: Wir sind seit drei Tagen hier. :: We've been here for three days.
ex: Das Wetter ist super, die Sonne scheint jeden Tag. :: The weather is great, the sun shines every day.
ex: Das Hotel liegt direkt am Meer. :: The hotel is right by the sea.
ex: Wir gehen jeden Tag schwimmen. :: We go swimming every day.
ex: Gestern sind wir mit dem Schiff gefahren. :: Yesterday we took the boat.
ex: Bis bald, deine Lisa :: See you soon, your Lisa

> **seit** + dative + present tense = "for (and still continuing)": {{Ich lerne seit zwei Monaten Deutsch.}} = I have been learning German for two months.

## ✅ Chapter 7 checklist
- Transport words + **mit dem / der**
- Dative: dem / der / dem / den…n, einem / einer, zum / zur / im
- Wohin: nach / zu / in / auf + nach Hause vs zu Hause
- Months, seasons, weather
- wollen + unser / euer
`,
  cards: ['das Meer|sea', 'jeden Tag|every day', 'die Postkarte|postcard', 'Viele Grüße aus …|Greetings from …'],
  ex: [
    'f|Ich fahre mit ___ Zug.|dem', 'f|Sie fährt mit ___ U-Bahn.|der', 'f|Ich fahre ___ Bahnhof. (to the)|zum', 'f|Wir fahren ___ Frankreich.|nach', 'f|Wir fahren ___ die Türkei.|in',
    'f|Ich gehe jetzt ___ Hause.|nach', 'f|___ Winter fahre ich Ski.|Im', 'f|Wohin ___ du fahren? (wollen)|willst', 'f|Ist das ___ Auto? (our)|unser', 'f|Habt ihr ___ Fahrkarten? (your, ihr)|eure',
    'f|Der Zug ___ am Gleis 5 ___. (ankommen)|kommt;an', 'f|Es ___ heute. (schneien)|schneit', 'f|Ich spiele mit den Kind___ .|ern',
    'm|Wo ist Paul? – ___ Hause.|*Zu;Nach', 'm|"Ich lerne seit zwei Monaten Deutsch" means…|*I have been learning German for two months.;I learned German two months ago.',
    'm|Dative of "ein Freund"?|*einem Freund;einen Freund;einer Freund',
    'o|Viele Grüße aus Kreta!', 'o|Das Hotel liegt direkt am Meer.',
    't|We go by car.|Wir fahren mit dem Auto.', 't|I want to go to Austria.|Ich will nach Österreich fahren.~Ich möchte nach Österreich fahren.'
  ],
  speak: ['Viele Grüße aus Spanien!|Greetings from Spain!', 'Das Wetter ist super, die Sonne scheint.|Great weather, sunny.', 'Wir sind seit drei Tagen hier.|We\'ve been here for three days.', 'Bis bald!|See you soon!']
});
