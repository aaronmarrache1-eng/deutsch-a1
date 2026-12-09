COURSE.addChapter(8, {
  title: 'Was man so braucht', en: 'What you need',
  sheet: `
## denn = because (verb stays in position 2)
{{Ich nehme Medikamente mit, ==denn== ich ==habe== oft Kopfschmerzen.}}
## welcher? / dieser
| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nom. | welch==er== / dies==er== | welch==e== / dies==e== | welch==es== / dies==es== | welch==e== / dies==e== |
| Akk. | welch==en== / dies==en== | welche / diese | welches / dieses | welche / diese |
## Adjective endings (Nom. + Akk.)
| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| der… (Nom.) | der schwarz==e== Anzug | die blau==e== Hose | das weiß==e== Kleid | die grün==en== Schuhe |
| ein… (Nom.) | ein schwarz==er== Anzug | eine blau==e== Hose | ein weiß==es== Kleid | grün==e== Schuhe |
| der… (Akk.) | den schwarz==en== Anzug | die blau==e== Hose | das weiß==e== Kleid | die grün==en== Schuhe |
| ein… (Akk.) | einen schwarz==en== Anzug | eine blau==e== Hose | ein weiß==es== Kleid | grün==e== Schuhe |
>> mein/dein/kein work like ein — but in the plural: meine grün==en== Schuhe.
## Comparative
| | | |
|---|---|---|
| klein → klein==er== | alt → ==ä==lt==er== | gut → ==besser== |
| teuer → teu==rer== | groß → gr==ö==ß==er== | gern → ==lieber== |
| schön → schön==er== | warm → w==ä==rm==er== | viel → ==mehr== |
{{Die Hose ist teurer ==als== der Rock.}}
## müssen (must, have to)
| ich muss | wir müssen |
|---|---|
| du musst | ihr müsst |
| er/sie/es muss | sie/Sie müssen |
`});

COURSE.addDay({
  n: 40, ch: 8, title: 'Packing for a trip + "denn"', mins: 10,
  sub: 'What you take on holiday — and how to give a reason with denn.',
  learn: `
## Things for a trip 🧳
| 🔵 der | 🔴 die | 🟢 das |
|---|---|---|
| {{der Reisepass}} passport | {{die Kreditkarte}} credit card | {{das Geld}} money |
| {{der Führerschein}} driving licence | {{die Sonnencreme}} sun cream | {{das Kopfkissen}} pillow |
| {{der Koffer}} suitcase | {{die Sonnenbrille}} sunglasses | {{das Ohropax}} earplugs |
| {{der Rucksack}} backpack | {{die Sportkleidung}} sportswear | {{das Smartphone}} smartphone |
| {{der Fotoapparat}} camera | {{die Medikamente}} medicines (pl.) | {{das Ladegerät}} charger |
| {{der Terminkalender}} diary | | |

## Packing verbs (separable!)
ex: Ich nehme meinen Führerschein mit. :: I'm taking my driving licence with me. (mitnehmen)
ex: Ich packe den Pass ein. :: I'm packing the passport. (einpacken)
ex: Ich fahre nicht ohne mein Kopfkissen in den Urlaub. :: I don't go on holiday without my pillow.

**mitnehmen** has a vowel change: {{du nimmst mit}}, {{er nimmt mit}}.
**ohne** + accusative (often no article): {{Ohne Sonnencreme fahre ich nicht in den Urlaub.}}

## "denn" = because 💬
{{denn}} gives a reason. It's like {{und}}: it does NOT change word order — the verb stays in position 2 in both halves.

| sentence 1 | | sentence 2 |
|---|---|---|
| Ich nehme meinen Führerschein mit, | ==denn== | ich ==fahre== mit dem Auto. |
| Ich nehme Medikamente mit, | ==denn== | ich ==habe== oft Kopfschmerzen. |

>> Put a **comma** before denn. Then just say a normal sentence.

ex: Warum nimmst du das Kopfkissen mit? :: Why are you taking the pillow?
ex: Ich nehme es mit, denn ich kann sonst nicht schlafen. :: …because otherwise I can't sleep.
`,
  cards: [
    'der Reisepass|passport', 'der Führerschein|driving licence', 'der Koffer|suitcase|pl. die Koffer', 'der Rucksack|backpack', 'das Geld|money', 'die Sonnencreme|sun cream',
    'die Sonnenbrille|sunglasses', 'das Kopfkissen|pillow', 'der Fotoapparat|camera', 'mitnehmen|to take along', 'einpacken|to pack', 'denn|because (verb pos. 2)', 'Warum?|Why?',
    'die Kopfschmerzen|headache (pl.)', 'sonst|otherwise'
  ],
  ex: [
    'f|Ich ___ meinen Pass ___. (mitnehmen)|nehme;mit', 'f|___ du dein Handy ___? (mitnehmen)|Nimmst;mit', 'f|Er ___ den Fotoapparat ___. (mitnehmen)|nimmt;mit',
    'f|___ Sonnencreme fahre ich nicht in den Urlaub. (without)|Ohne', 'f|Ich nehme Medikamente mit, ___ ich habe oft Kopfschmerzen. (because)|denn',
    'm|Which is correct?|*…, denn ich habe keine Zeit.;…, denn ich keine Zeit habe.;…, denn habe ich keine Zeit.|After denn: normal word order.',
    'm|Which is correct?|*Ich lerne Deutsch, denn ich wohne in Berlin.;Ich lerne Deutsch, denn wohne ich in Berlin.',
    'o|Ich nehme meinen Führerschein mit, denn ich fahre mit dem Auto.', 'o|Ohne Kopfkissen kann ich nicht schlafen.', 'o|Warum nimmst du den Rucksack mit?',
    'a|Koffer|der', 'a|Geld|das', 'a|Sonnencreme|die', 'a|Reisepass|der', 'a|Kopfkissen|das',
    't|I\'m taking my passport.|Ich nehme meinen Reisepass mit.~Ich nehme meinen Pass mit.', 't|I\'m learning German because I live in Vienna.|Ich lerne Deutsch, denn ich wohne in Wien.'
  ],
  speak: ['Ich nehme immer meinen Reisepass mit.|I always take my passport.', 'Ohne Sonnencreme fahre ich nicht in den Urlaub.|I never go on holiday without sun cream.', 'Ich lerne Deutsch, denn ich will in Deutschland arbeiten.|I\'m learning German because I want to work in Germany.']
});

COURSE.addDay({
  n: 41, ch: 8, title: 'Clothes and colours', mins: 9,
  sub: 'What you wear, your favourite colour, and the verb tragen.',
  learn: `
## Clothes 👗👔
| 🔵 der | 🔴 die | 🟢 das |
|---|---|---|
| {{der Anzug}} suit | {{die Hose}} trousers | {{das Hemd}} shirt |
| {{der Pullover}} jumper | {{die Bluse}} blouse | {{das Kleid}} dress |
| {{der Rock}} skirt | {{die Jacke}} jacket | {{das T-Shirt}} T-shirt |
| {{der Mantel}} coat | {{die Mütze}} hat (wool) | |
| {{der Schal}} scarf | {{die Jeans}} jeans | |
| {{der Schuh}} shoe (pl. die Schuhe) | {{die Socken}} socks (pl.) | |

> ⚠️ {{die Hose}} is ONE pair of trousers (singular!), and {{die Brille}} one pair of glasses.

## Colours 🎨
{{rot}} red · {{blau}} blue · {{gelb}} yellow · {{grün}} green · {{schwarz}} black · {{weiß}} white · {{grau}} grey · {{braun}} brown · {{rosa}} pink · {{lila}} purple · {{orange}} orange · {{bunt}} colourful
ex: Meine Lieblingsfarbe ist Blau. :: My favourite colour is blue. (as a noun: capital!)
ex: Die Hose ist schwarz. :: The trousers are black. (after sein: no ending)

## tragen = to wear / carry (a → ä)
ex: ich trage – du trägst – er trägt – wir tragen
ex: Ich trage gern T-Shirts und Jeans. :: I like wearing T-shirts and jeans.
ex: Paul trägt gern Jeans. :: Paul likes wearing jeans.

## More clothes verbs
ex: Ich ziehe mein neues Kleid an. :: I put on my new dress. (anziehen)
ex: Du siehst toll aus! :: You look great! (aussehen: du siehst … aus)
ex: Er kombiniert verschiedene Farben. :: He combines different colours.
ex: Sie wählt ein rotes Kleid. :: She chooses a red dress.
`,
  cards: [
    'die Kleidung|clothes', 'der Anzug|suit', 'der Pullover|jumper / sweater', 'der Rock|skirt', 'der Mantel|coat', 'der Schal|scarf', 'der Schuh|shoe|pl. die Schuhe',
    'die Hose|trousers (one pair)', 'die Bluse|blouse', 'die Jacke|jacket', 'die Mütze|hat / beanie', 'das Hemd|shirt', 'das Kleid|dress|pl. die Kleider', 'rot|red', 'blau|blue',
    'gelb|yellow', 'grün|green', 'schwarz|black', 'weiß|white', 'grau|grey', 'braun|brown', 'bunt|colourful', 'die Lieblingsfarbe|favourite colour', 'tragen|to wear / carry',
    'anziehen|to put on (clothes)', 'aussehen|to look (appearance)', 'Du siehst toll aus!|You look great!'
  ],
  ex: [
    'c|tragen|trage,trägst,trägt,tragen,tragt,tragen',
    'f|Er ___ gern Jeans. (tragen)|trägt', 'f|Was ___ du heute? (tragen)|trägst', 'f|Du ___ toll ___! (aussehen)|siehst;aus', 'f|Ich ___ mein Kleid ___. (anziehen)|ziehe;an',
    'f|Meine ___ ist Rot. (favourite colour)|Lieblingsfarbe', 'f|Die Hose ist ___. (black)|schwarz',
    'a|Hose|die', 'a|Hemd|das', 'a|Rock|der', 'a|Jacke|die', 'a|Kleid|das', 'a|Mantel|der', 'a|Pullover|der', 'a|Bluse|die',
    'x|rot=red;gelb=yellow;grau=grey;braun=brown;lila=purple|Colours',
    'o|Ich trage gern T-Shirts und Jeans.', 't|My favourite colour is green.|Meine Lieblingsfarbe ist Grün.'
  ],
  speak: ['Ich trage heute eine blaue Jeans und einen grauen Pullover.|Today I\'m wearing blue jeans and a grey jumper.', 'Meine Lieblingsfarbe ist Blau.|My favourite colour is blue.', 'Du siehst toll aus!|You look great!']
});

COURSE.addDay({
  n: 42, ch: 8, title: 'This one! welcher, dieser + "der schwarze Anzug"', mins: 12,
  sub: 'Which? This! — and the first set of adjective endings (after der/die/das).',
  learn: `
## welcher? (which?) & dieser (this) 👉
They take the article's ending, just like adjectives without article did:
| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nom. | welch==er== / dies==er== Anzug | welch==e== / dies==e== Hose | welch==es== / dies==es== Kleid | welch==e== / dies==e== Schuhe |
| Akk. | welch==en== / dies==en== Anzug | welche / diese Hose | welches / dieses Kleid | welche / diese Schuhe |
ex: Welcher Anzug ist teuer? – Dieser Anzug. :: Which suit is expensive? – This suit.
ex: Welche Hose nimmst du? – Diese Hose. :: Which trousers are you taking?
ex: Ich finde diesen Anzug sehr schick. :: I find this suit very chic.

## Adjective before a noun = needs an ending
After **sein** no ending: {{Der Anzug ist schwarz.}}
Before a noun → ending: {{der schwarz==e== Anzug}}

## After der / die / das (and dieser, welcher) — the "e / en" rule 🧠
| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nom. | der schwarz==e== Anzug | die blau==e== Hose | das weiß==e== Kleid | die grün==en== Schuhe |
| Akk. | den schwarz==en== Anzug | die blau==e== Hose | das weiß==e== Kleid | die grün==en== Schuhe |

>> Super simple: the article already shows the gender, so the adjective is lazy and only says **-e** … EXCEPT masculine accusative (den…**en**) and all plurals (**-en**).
>> Picture the table: **-e** in the 5 "easy" boxes, **-en** everywhere else.

ex: Die grünen Schuhe sehen toll aus. :: The green shoes look great.
ex: Ich nehme den roten Pullover. :: I'll take the red jumper.
ex: Das weiße Kleid ist schön. :: The white dress is beautiful.
ex: Diese bunte Jacke ist toll. :: This colourful jacket is great.
`,
  cards: ['welcher / welche / welches|which', 'dieser / diese / dieses|this', 'schick|chic / smart', 'schön|beautiful / nice', 'neu|new', 'toll|great', 'Welcher Anzug?|Which suit?'],
  ex: [
    'f|Welch___ Anzug ist das? (der, Nom.)|er', 'f|Welch___ Hose nimmst du?|e', 'f|Welch___ Kleid gefällt dir? (das)|es', 'f|Ich nehme dies___ Pullover. (der, Akk.)|en', 'f|Dies___ Schuhe sind toll. (pl.)|e',
    'f|der schwarz___ Anzug (Nom.)|e', 'f|die blau___ Hose|e', 'f|das weiß___ Kleid|e', 'f|die grün___ Schuhe (pl.)|en', 'f|Ich nehme den rot___ Pullover. (Akk.)|en',
    'f|Ich kaufe die gelb___ Jacke. (Akk.)|e', 'f|Das neu___ Hemd ist schön.|e', 'f|Ich finde diesen schwarz___ Anzug schick.|en', 'f|Die rot___ Schuhe sind teuer.|en',
    'm|"Der Pullover ist ___."|*rot;rote;roten|After sein → no ending.', 'm|"Ich mag den ___ Mantel."|*braunen;braune;brauner',
    'o|Ich finde diesen Anzug sehr schick.', 'o|Die grünen Schuhe sehen toll aus.', 't|Which jacket do you take? (du, nehmen)|Welche Jacke nimmst du?'
  ],
  speak: ['Welcher Pullover ist schöner?|Which jumper is nicer?', 'Ich nehme den schwarzen Anzug.|I\'ll take the black suit.', 'Das weiße Kleid ist sehr schön.|The white dress is very nice.', 'Die grünen Schuhe sehen toll aus!|The green shoes look great!']
});

COURSE.addDay({
  n: 43, ch: 8, title: 'ein schwarzer Anzug: adjectives after ein / mein / kein', mins: 12,
  sub: 'When ein doesn\'t show the gender, the adjective has to do it.',
  learn: `
## Why do endings change after "ein"? 🤔
{{der}} clearly shows "masculine". But {{ein}} could be masculine OR neuter (ein Anzug / ein Kleid). So the **adjective jumps in** and shows the gender for it:
- d==er== → ein schwarz==er== Anzug
- d==as== → ein weiß==es== Kleid
- die → eine blau==e== Hose

| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural (no article) |
|---|---|---|---|---|
| Nom. | ein schwarz==er== Anzug | eine blau==e== Hose | ein weiß==es== Kleid | grün==e== Schuhe |
| Akk. | einen schwarz==en== Anzug | eine blau==e== Hose | ein weiß==es== Kleid | grün==e== Schuhe |

**mein, dein, sein, kein…** work like ein — but in the plural they DO have an article, so: {{meine grün==en== Schuhe}}, {{keine neu==en== Schuhe}}.

>> Shortcut: after ein-words, Nominative masc = **-er**, neuter = **-es**. Everything else follows the -e / -en rule from yesterday.

ex: Ich suche einen schwarzen Anzug. :: I'm looking for a black suit.
ex: Sie mag gelbe Pullover. :: She likes yellow jumpers.
ex: Das ist ein schönes Kleid! :: That's a beautiful dress!
ex: Mein neuer Mantel ist warm. :: My new coat is warm.
ex: Deine grünen Schuhe sehen toll aus! :: Your green shoes look great!
ex: Ich hätte gern einen bunten Schal. :: I'd like a colourful scarf.
`,
  cards: ['Ich suche einen schwarzen Anzug.|I\'m looking for a black suit.', 'Das ist ein schönes Kleid!|That\'s a beautiful dress!', 'verschieden|different / various', 'die Farbe|colour|pl. die Farben'],
  ex: [
    'f|ein schwarz___ Anzug (Nom.)|er', 'f|ein weiß___ Kleid (Nom.)|es', 'f|eine blau___ Hose|e', 'f|einen rot___ Pullover (Akk.)|en', 'f|ein grün___ Hemd (Akk.)|es',
    'f|Mein neu___ Mantel ist warm. (Nom.)|er', 'f|Deine grün___ Schuhe sehen toll aus. (pl.)|en', 'f|Ich suche eine weiß___ Bluse.|e', 'f|Ich hätte gern einen bunt___ Schal.|en',
    'f|Sie mag gelb___ Pullover. (pl., no article)|e', 'f|Das ist ein schön___ T-Shirt.|es', 'f|Ich habe keine neu___ Schuhe. (pl.)|en',
    'm|"Ich trage ein___ blau___ Rock." (Akk.)|*einen blauen;ein blauer;einen blaue', 'm|"Das ist ein ___ Auto."|*neues;neue;neuer',
    'm|"Mein ___ Pullover ist alt." (Nom.)|*grauer;graue;grauen',
    'o|Ich suche einen schwarzen Anzug.', 'o|Das ist ein schönes Kleid.', 't|I\'m wearing a red skirt. (der Rock)|Ich trage einen roten Rock.'
  ],
  speak: ['Ich suche einen warmen Mantel.|I\'m looking for a warm coat.', 'Das ist ein schönes Kleid!|That\'s a beautiful dress!', 'Mein neuer Pullover ist blau.|My new jumper is blue.', 'Deine grünen Schuhe sehen toll aus.|Your green shoes look great.']
});

COURSE.addDay({
  n: 44, ch: 8, title: 'Shopping: bigger, cheaper, better + "müssen"', mins: 11,
  sub: 'A conversation in a clothes shop, comparing things, and the verb müssen.',
  learn: `
## In the shop 🛍️
ex: Ich suche einen schwarzen Anzug. :: I'm looking for a black suit.
ex: Ich habe Größe 40. :: I'm (a) size 40.
ex: Kann ich dieses Hemd einmal anprobieren? :: Can I try this shirt on?
ex: Die Bluse ist zu groß / zu klein. :: The blouse is too big / too small.
ex: Haben Sie die Bluse auch eine Nummer größer? :: Do you have it one size bigger?
ex: Haben Sie die Hose in einer anderen Größe? :: …in another size?
ex: Was kostet die Hose? :: How much are the trousers?
ex: Gut, ich nehme die Hose. :: OK, I'll take the trousers.
ex: Kann ich das Kleid umtauschen? :: Can I exchange the dress?

## Comparing: -er + als ⚖️
| basic | comparative | rule |
|---|---|---|
| klein | klein==er== | + er |
| schön | schön==er== | |
| teuer | teu==rer== | drops an e |
| alt | ==ä==lt==er== | short words: a→ä |
| groß | gr==ö==ß==er== | o→ö |
| warm | w==ä==rm==er== | |
| ==gut== | ==besser== | irregular! |
| ==gern== | ==lieber== | irregular! |
| ==viel== | ==mehr== | irregular! |
ex: Die Hose ist teurer als der Rock. :: The trousers are more expensive than the skirt.
ex: Ich trinke lieber Tee als Kaffee. :: I prefer tea to coffee.
ex: Online-Shopping ist bequemer. :: Online shopping is more convenient.

>> "than" = **als**. ~~teurer wie~~ ✗ → **teurer als** ✓. (But: **so** groß **wie** = as big as.)

## müssen = must, have to 😓
| ich ==muss== | wir müssen |
|---|---|
| du ==musst== | ihr müsst |
| er/sie/es ==muss== | sie/Sie müssen |
ex: Wir müssen morgen in die Stadt gehen. :: We have to go into town tomorrow.
ex: Ich muss noch einkaufen. :: I still have to do the shopping.
`,
  cards: [
    'die Größe|size', 'anprobieren|to try on', 'zu groß|too big', 'zu klein|too small', 'umtauschen|to exchange (goods)', 'eine Nummer größer|one size bigger', 'als|than',
    'besser|better', 'lieber|rather / prefer', 'mehr|more', 'teurer|more expensive', 'müssen|must / to have to', 'Ich muss …|I have to …', 'das Geschäft|shop'
  ],
  ex: [
    'c|müssen|muss,musst,muss,müssen,müsst,müssen',
    'f|Ich ___ morgen arbeiten. (müssen)|muss', 'f|___ du heute einkaufen? (müssen)|Musst', 'f|Wir ___ in die Stadt gehen. (müssen)|müssen',
    'f|klein → ___|kleiner', 'f|alt → ___|älter', 'f|groß → ___|größer', 'f|gut → ___|besser', 'f|teuer → ___|teurer', 'f|gern → ___|lieber', 'f|viel → ___|mehr',
    'f|Die Hose ist teurer ___ der Rock. (than)|als', 'f|Ich trinke ___ Tee als Kaffee. (prefer)|lieber',
    'f|Kann ich das Hemd ___? (try on)|anprobieren', 'f|Haben Sie die Bluse eine Nummer ___? (bigger)|größer',
    'm|"Die Jacke ist zu klein" means…|*The jacket is too small.;The jacket is small too.;The jacket is quite small.',
    'o|Kann ich dieses Hemd einmal anprobieren?', 'o|Ich muss noch einkaufen.', 't|I\'ll take the jacket.|Ich nehme die Jacke.', 't|Berlin is bigger than Munich.|Berlin ist größer als München.'
  ],
  speak: ['Ich suche eine Jacke in Größe 40.|I\'m looking for a jacket, size 40.', 'Kann ich das anprobieren?|Can I try this on?', 'Die Hose ist zu klein. Haben Sie sie eine Nummer größer?|Too small — one size bigger?', 'Ich trinke lieber Tee als Kaffee.|I prefer tea to coffee.', 'Ich muss noch einkaufen.|I still have to go shopping.']
});

COURSE.addDay({
  n: 45, ch: 8, title: 'Online shopping, charts + Chapter 8 test', mins: 8,
  sub: 'Describe a graphic about online shopping — then the Chapter 8 test.',
  learn: `
## Online shopping 💻
ex: Ich kaufe im Internet oft Bücher. :: I often buy books online.
ex: Ich bestelle gern Kleidung online. :: I like ordering clothes online.
ex: Lebensmittel kaufe ich lieber im Geschäft. :: I prefer buying groceries in a shop.
ex: E-Books kann man schnell herunterladen. :: You can download e-books quickly.
ex: Albert bucht seine Reisen online. :: Albert books his trips online.

Products: {{die Kleidung}}, {{die Sportartikel}}, {{die Reisen}}, {{die Möbel}} (furniture), {{das Geschirr}} (dishes), {{das Spielzeug}} (toys), {{die Eintrittskarten}} (tickets)

## Describing a chart 📊
ex: Auf Platz 1 liegt Kleidung. :: In first place is clothing.
ex: 66 Prozent kaufen ihre Kleidung online. :: 66 percent buy their clothes online.
ex: Danach kommen Möbel mit 51 Prozent. :: Then come furniture with 51 percent.
ex: Bücher belegen Platz 3. :: Books take third place.
ex: Auf dem letzten Platz liegen Lebensmittel. :: Groceries are in last place.
ex: Ich finde das Ergebnis (nicht) überraschend. :: I find the result (not) surprising.

## ✅ Chapter 8 checklist
- Travel items, mitnehmen + **denn**
- Clothes, colours, tragen
- welcher / dieser
- Adjective endings after der… and ein…
- Comparative: -er / ä ö ü / besser, lieber, mehr + als
- müssen
`,
  cards: ['bestellen|to order', 'buchen|to book', 'herunterladen|to download', 'die Möbel|furniture (pl.)', 'das Spielzeug|toys', 'das Prozent|percent', 'überraschend|surprising', 'das Ergebnis|result'],
  ex: [
    'f|Ich nehme Sonnencreme mit, ___ die Sonne scheint oft. (because)|denn', 'f|Er ___ gern Jeans. (tragen)|trägt', 'f|Welch___ Schal kaufst du? (der, Akk.)|en',
    'f|der rot___ Rock (Nom.)|e', 'f|ein rot___ Rock (Nom.)|er', 'f|einen rot___ Rock (Akk.)|en', 'f|ein grün___ Kleid|es', 'f|die schwarz___ Schuhe|en', 'f|meine neu___ Schuhe|en',
    'f|Das Kleid ist ___ als die Bluse. (teuer)|teurer', 'f|Tee schmeckt mir ___ als Kaffee. (gut)|besser', 'f|Ich ___ morgen früh aufstehen. (müssen)|muss',
    'f|Ich ___ E-Books schnell ___. (herunterladen)|lade;herunter', 'f|Auf Platz 1 ___ Kleidung. (liegen)|liegt',
    'm|"Bücher belegen Platz 3" means…|*Books are in 3rd place.;Books cost 3 euros.;3 books are free.',
    'o|Ich kaufe im Internet oft Bücher.', 'o|Lebensmittel kaufe ich lieber im Geschäft.',
    't|I find the result surprising.|Ich finde das Ergebnis überraschend.', 't|Can I exchange the dress?|Kann ich das Kleid umtauschen?'
  ],
  speak: ['Ich kaufe oft Kleidung im Internet.|I often buy clothes online.', 'Lebensmittel kaufe ich lieber im Supermarkt.|I prefer buying food in the supermarket.', 'Auf Platz eins liegt Kleidung.|Clothing is in first place.', 'Ich finde das Ergebnis überraschend.|I find the result surprising.']
});
