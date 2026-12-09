COURSE.addChapter(5, {
  title: 'Essen und Trinken', en: 'Food and drink',
  sheet: `
## mögen (to like)
| ich mag | wir mögen |
|---|---|
| du magst | ihr mögt |
| er/sie/es mag | sie/Sie mögen |
{{Ich mag keinen Fisch.}} · {{Ich hätte gern …}} = I'd like … (polite order)
## Compound nouns
{{die Tomate}} + {{der Saft}} = {{==der== Tomatensaft}} → the LAST word decides the article.
## Adjective + noun (no article)
| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nom. | französisch==er== Käse | ungarisch==e== Salami | deutsch==es== Brot | italienisch==e== Gerichte |
| Akk. | französisch==en== Käse | ungarisch==e== Salami | deutsch==es== Brot | italienisch==e== Gerichte |
The ending shows the article: d==er== → -er, di==e== → -e, da==s== → -es.
## kein or nicht?
- {{kein}} → negates a noun with ein/no article: {{Ich trinke keinen Alkohol.}}
- {{nicht}} → everything else: {{Ich trinke den Kaffee nicht.}}
## Where does nicht go?
| | example |
|---|---|
| at the end | {{Ich esse den Salat nicht.}} |
| before the infinitive | {{Ich kann heute nicht kochen.}} |
| before adjectives / adverbs | {{Der Salat ist nicht lecker.}} {{Ich koche nicht gern.}} |
| before places | {{Wir fahren heute nicht nach Köln.}} |
`});

COURSE.addDay({
  n: 22, ch: 5, title: 'Food! Lebensmittel and "mögen"', mins: 10,
  sub: 'Fruit, vegetables, bread, cheese… and how to say what you like.',
  learn: `
## Food groups 🛒
| group | words |
|---|---|
| 🍎 {{das Obst}} fruit | {{der Apfel}}, {{die Banane}}, {{die Birne}} pear, {{die Ananas}}, {{die Erdbeere}} strawberry |
| 🥦 {{das Gemüse}} veg | {{die Tomate}}, {{die Gurke}} cucumber, {{die Zwiebel}} onion, {{die Kartoffel}} potato, {{das Kraut}} cabbage |
| 🍞 grains | {{das Brot}} bread, {{der Reis}} rice, {{die Nudeln}} pasta (pl.) |
| 🧀 dairy | {{die Milch}}, {{der Käse}} cheese, {{der Quark}}, {{der Joghurt}} |
| 🐟 fish | {{der Fisch}}, {{der Lachs}} salmon |
| 🥩 meat / sausage | {{das Fleisch}}, {{das Rindfleisch}} beef, {{das Hühnerfleisch}} chicken, {{die Wurst}}, {{der Schinken}} ham |
| 🧈 fats | {{die Butter}}, {{die Sahne}} cream, {{das Öl}} oil |
| 🍫 sweets | {{die Schokolade}}, {{die Gummibärchen}} (pl.), {{die Torte}} gateau |

## mögen = to like ❤️
| ich ==mag== | wir mögen |
|---|---|
| du ==magst== | ihr mögt |
| er/sie/es ==mag== | sie/Sie mögen |
ex: Ich mag Kaffee. :: I like coffee.
ex: Die Österreicher mögen Kaffee und Tee. :: Austrians like coffee and tea.
ex: Ich mag keinen Fisch. :: I don't like fish.
ex: Was mögen Sie? :: What do you like?

## gern – am liebsten ⭐
ex: Ich esse gern Obst. :: I like eating fruit.
ex: Am liebsten esse ich Schokolade. :: Most of all I like eating chocolate.
ex: Ich trinke gern Saft, aber am liebsten trinke ich Tee. :: I like juice, but my favourite is tea.

> **mögen** + a thing ({{Ich mag Pizza}}). **gern** + a verb ({{Ich esse gern Pizza}}). Both = like.

## Eating habits in D-A-CH
ex: Viele Deutsche essen mittags in der Kantine. :: Many Germans eat in the canteen at lunchtime.
ex: Abends isst man traditionell Brot mit Käse. :: In the evening people traditionally eat bread with cheese.
ex: Zum Frühstück trinkt man in der Schweiz Milchkaffee. :: For breakfast in Switzerland people drink milky coffee.

{{man}} = "one / people" — it takes the **er**-form: {{man isst}}, {{man trinkt}}, {{man kann}}.
`,
  cards: [
    'das Obst|fruit', 'das Gemüse|vegetables', 'die Banane|banana|pl. die Bananen', 'die Birne|pear', 'die Erdbeere|strawberry|pl. die Erdbeeren', 'die Tomate|tomato|pl. die Tomaten',
    'die Gurke|cucumber', 'die Zwiebel|onion', 'die Kartoffel|potato|pl. die Kartoffeln', 'das Brot|bread', 'der Reis|rice', 'die Nudeln|pasta / noodles (pl.)', 'der Käse|cheese',
    'der Fisch|fish', 'das Fleisch|meat', 'das Hühnerfleisch|chicken (meat)', 'die Wurst|sausage|pl. die Würste', 'der Schinken|ham', 'die Butter|butter', 'die Sahne|cream',
    'die Schokolade|chocolate', 'mögen|to like', 'am liebsten|most of all / best', 'man|one / people (general)', 'die Kantine|canteen'
  ],
  ex: [
    'c|mögen|mag,magst,mag,mögen,mögt,mögen',
    'f|Ich ___ Kaffee. (mögen)|mag', 'f|___ du Fisch? (mögen)|Magst', 'f|Die Österreicher ___ Tee. (mögen)|mögen', 'f|Er ___ keinen Käse. (mögen)|mag',
    'f|Ich mag ___ Fisch. (no)|keinen', 'f|Am ___ esse ich Pizza. (most of all)|liebsten', 'f|Abends isst ___ Brot mit Käse. (people)|man',
    'a|Obst|das', 'a|Gemüse|das', 'a|Käse|der', 'a|Banane|die', 'a|Brot|das', 'a|Fleisch|das', 'a|Kartoffel|die', 'a|Reis|der',
    'x|die Zwiebel=onion;die Birne=pear;die Sahne=cream;der Lachs=salmon;die Gurke=cucumber|Food match',
    'o|Am liebsten esse ich Schokolade.', 't|I don\'t like fish.|Ich mag keinen Fisch.'
  ],
  speak: ['Ich mag Kaffee, aber ich trinke am liebsten Tee.|I like coffee, but I prefer tea.', 'Ich esse gern Obst und Gemüse.|I like eating fruit and veg.', 'Ich mag keinen Fisch.|I don\'t like fish.', 'Was essen Sie gern?|What do you like to eat?']
});

COURSE.addDay({
  n: 23, ch: 5, title: 'In the kitchen + compound words', mins: 9,
  sub: 'Knife, fork, pot, pan — and how Germans glue words together.',
  learn: `
## Kitchen things 🍴
| 🔵 der | 🔴 die | 🟢 das |
|---|---|---|
| {{der Löffel}} spoon | {{die Gabel}} fork | {{das Messer}} knife |
| {{der Teller}} plate | {{die Tasse}} cup | {{das Glas}} glass |
| {{der Topf}} pot | {{die Pfanne}} pan | |
ex: Ich brauche ein Messer. :: I need a knife.
ex: Tut mir leid, ich habe kein Messer. :: Sorry, I don't have a knife.

## LEGO words: compound nouns 🧱
German glues nouns together to make new ones. The **last word** is the "boss": it decides the meaning AND the article.
ex: die Tomate + der Saft = der Tomatensaft :: tomato juice
ex: das Gemüse + die Suppe = die Gemüsesuppe :: vegetable soup
ex: der Wein + das Glas = das Weinglas :: wine glass
ex: das Auto + der Schlüssel = der Autoschlüssel :: car key
ex: der Kaffee + die Maschine = die Kaffeemaschine :: coffee machine

>> The stress goes on the FIRST part: TOmatensaft, GEmüsesuppe, KAFFeemaschine.

Sometimes there's a little glue letter (-n-, -s-, -en-): Tomate**n**saft, Hühner**suppe**, Schokolade**n**kuchen.

## Plural review with food
ex: der Apfel – die Äpfel :: apple(s)
ex: die Tomate – die Tomaten
ex: die Kartoffel – die Kartoffeln
ex: das Ei – die Eier :: egg(s)
`,
  cards: [
    'das Messer|knife', 'die Gabel|fork', 'der Löffel|spoon', 'der Teller|plate', 'das Glas|glass|pl. die Gläser', 'der Topf|pot|pl. die Töpfe', 'die Pfanne|pan',
    'Tut mir leid.|I\'m sorry.', 'der Tomatensaft|tomato juice', 'die Gemüsesuppe|vegetable soup', 'das Weinglas|wine glass', 'der Wein|wine', 'das Ei|egg|pl. die Eier',
    'die Hühnersuppe|chicken soup'
  ],
  ex: [
    'a|Messer|das', 'a|Gabel|die', 'a|Löffel|der', 'a|Teller|der', 'a|Pfanne|die', 'a|Glas|das',
    'a|Tomatensaft|der|Last word decides: der Saft.', 'a|Gemüsesuppe|die|die Suppe.', 'a|Weinglas|das|das Glas.', 'a|Autoschlüssel|der', 'a|Kaffeemaschine|die', 'a|Apfelkuchen|der',
    'm|Which part of a compound decides the article?|*the last word;the first word;the longest word', 'm|Where is the stress in "Tomatensaft"?|*on TO-(mate);on -SAFT',
    'f|Ich brauche ___ Löffel. (a)|einen', 'f|Tut mir ___, ich habe kein Messer.|leid', 'f|die Kartoffel → zwei ___|Kartoffeln',
    't|I need a fork.|Ich brauche eine Gabel.', 't|Sorry, I don\'t have a pan.|Tut mir leid, ich habe keine Pfanne.'
  ],
  speak: ['Ich brauche ein Messer und eine Gabel.|I need a knife and a fork.', 'Tut mir leid, ich habe keinen Löffel.|Sorry, I don\'t have a spoon.', 'der Tomatensaft, die Gemüsesuppe, das Weinglas|compounds']
});

COURSE.addDay({
  n: 24, ch: 5, title: 'At the restaurant', mins: 10,
  sub: 'Book a table, order a three-course meal, say how it tastes, pay.',
  learn: `
## Booking 📞
ex: Ich möchte gern einen Tisch für vier Personen reservieren. :: I'd like to book a table for four people.

## Ordering 🍽️ — "ich hätte gern"
{{Ich hätte gern …}} is the most polite way to order (= I would like to have…). The thing is in the **accusative**.
ex: Ich hätte gern ein Wiener Schnitzel. :: I'd like a Wiener schnitzel.
ex: Ich möchte bitte die Hühnersuppe. :: I'd like the chicken soup, please.
ex: Als Vorspeise nehme ich den Salat. :: As a starter I'll have the salad.
ex: Als Hauptgericht esse ich Steak mit Kartoffeln. :: As a main course I'll have steak with potatoes.
ex: Als Nachtisch nehme ich ein Eis. :: For dessert I'll have an ice cream.
ex: Ich trinke ein Glas Weißwein. :: I'll drink a glass of white wine.

Menu = {{die Speisekarte}}. Starter = {{die Vorspeise}}, main = {{das Hauptgericht}}, dessert = {{der Nachtisch}}.

## At the table 🥂
ex: Guten Appetit! – Danke, gleichfalls! :: Enjoy your meal! – Thanks, you too!
ex: Prost! / Zum Wohl! :: Cheers!
ex: Wie schmeckt das Schnitzel? :: How's the schnitzel?
ex: Es schmeckt sehr gut! / ausgezeichnet! :: It's very good! / excellent!
ex: Es schmeckt nicht. :: It doesn't taste good.
ex: Wie war das Essen? – Danke, gut. :: How was the food? – Good, thanks.

## Paying 💳
ex: Ich möchte bitte zahlen. :: I'd like to pay.
ex: Die Rechnung, bitte! :: The bill, please!

## About a restaurant
ex: Das Restaurant heißt Schnitzelparadies. :: The restaurant is called …
ex: Es ist dienstags bis sonntags von 12 bis 23 Uhr geöffnet. :: It's open Tue–Sun 12–11pm.
ex: Man kann dort leckere Schnitzel essen. :: You can eat tasty schnitzels there.
ex: Auf der Speisekarte stehen Gerichte mit Schnitzel. :: There are schnitzel dishes on the menu.
ex: Einige Restaurants bieten deutsche Gerichte an. :: Some restaurants offer German dishes. (anbieten = separable)
`,
  cards: [
    'einen Tisch reservieren|to book a table', 'Ich hätte gern …|I would like … (polite)', 'die Speisekarte|menu', 'die Vorspeise|starter', 'das Hauptgericht|main course',
    'der Nachtisch|dessert', 'das Gericht|dish|pl. die Gerichte', 'schmecken|to taste', 'Es schmeckt gut.|It tastes good.', 'ausgezeichnet|excellent', 'lecker|tasty / delicious',
    'gleichfalls|likewise / you too', 'Prost! / Zum Wohl!|Cheers!', 'Die Rechnung, bitte!|The bill, please!', 'geöffnet|open', 'anbieten|to offer', 'die Person|person|pl. die Personen'
  ],
  ex: [
    'f|Ich ___ gern ein Schnitzel. (would have)|hätte', 'f|Ich möchte einen Tisch für vier Personen ___. (book)|reservieren', 'f|Als ___ nehme ich den Salat. (starter)|Vorspeise',
    'f|Wie ___ das Schnitzel? (taste)|schmeckt', 'f|Die ___, bitte! (bill)|Rechnung', 'f|Guten Appetit! – Danke, ___!|gleichfalls',
    'f|Einige Restaurants ___ deutsche Gerichte ___. (anbieten)|bieten;an', 'f|Ich hätte gern ___ Salat. (a)|einen',
    'm|"Prost!" means…|*Cheers!;Enjoy your meal!;The bill!', 'm|"Es schmeckt nicht" means…|*It doesn\'t taste good.;I don\'t like it here.;It\'s not ready.',
    'm|Main course:|*das Hauptgericht;die Vorspeise;der Nachtisch',
    'o|Ich möchte gern einen Tisch für zwei Personen reservieren.', 'o|Als Hauptgericht esse ich Steak mit Kartoffeln.', 'o|Das Restaurant ist jeden Tag geöffnet.',
    't|The bill, please!|Die Rechnung, bitte!~Die Rechnung bitte!', 't|I would like a glass of white wine. (hätte gern)|Ich hätte gern ein Glas Weißwein.~Ich hätte gerne ein Glas Weißwein.',
    't|It tastes excellent.|Es schmeckt ausgezeichnet.'
  ],
  speak: ['Ich möchte gern einen Tisch für zwei Personen reservieren.|Table for two, please.', 'Ich hätte gern die Hühnersuppe.|I\'d like the chicken soup.', 'Als Hauptgericht nehme ich das Schnitzel.|For main I\'ll have the schnitzel.', 'Das schmeckt ausgezeichnet!|That tastes excellent!', 'Die Rechnung, bitte!|The bill, please!']
});

COURSE.addDay({
  n: 25, ch: 5, title: 'French cheese, German bread: adjectives without article', mins: 11,
  sub: 'Adjective endings when there is no article — plus specialities, "seit" and "bekannt sein".',
  learn: `
## When there's NO article, the adjective wears the article's ending 👕
If there's no der/die/das, the adjective takes over its job and shows the gender with the article's last letter:
- d==er== Käse → französisch==er== Käse
- di==e== Salami → ungarisch==e== Salami
- da==s== Brot → deutsch==es== Brot
- di==e== Gerichte (pl.) → italienisch==e== Gerichte

| | 🔵 masc. | 🔴 fem. | 🟢 neuter | plural |
|---|---|---|---|---|
| Nominative | französisch==er== Käse | ungarisch==e== Salami | deutsch==es== Brot | italienisch==e== Gerichte |
| Accusative | französisch==en== Käse | ungarisch==e== Salami | deutsch==es== Brot | italienisch==e== Gerichte |

>> Again only the masculine changes in the accusative (de**n** → -**en**): {{Ich esse gern französisch==en== Käse.}}

ex: Deutsches Brot ist sehr bekannt. :: German bread is very famous.
ex: Ich kaufe frischen Fisch. :: I buy fresh fish. (der Fisch, Akk.)
ex: Italienische Gerichte sind beliebt. :: Italian dishes are popular.

## Phrases with "sein" ✨
ex: Die Schweiz ist für Käse und Schokolade bekannt. :: Switzerland is famous for cheese and chocolate.
ex: Gummibärchen sind in Deutschland sehr beliebt. :: Gummy bears are very popular in Germany.
ex: Das Restaurant ist von 12 bis 23 Uhr geöffnet. :: The restaurant is open from 12 to 11pm.
ex: Süßwaren sind nicht gesund. :: Sweets aren't healthy.

## seit = since / for ⏳
ex: Toblerone gibt es seit 1908. :: Toblerone has existed since 1908.
ex: Mozartkugeln gibt es seit 1890. :: Mozart balls have existed since 1890.

## A speciality: Mozartkugeln 🇦🇹
ex: Mozartkugeln sind in Österreich sehr beliebt. :: Mozart balls are very popular in Austria.
ex: Der Erfinder war Paul Fürst. :: The inventor was Paul Fürst.
ex: Die Firma Fürst produziert die Mozartkugeln. :: The Fürst company produces them.
ex: Man kann originale Mozartkugeln nur in Salzburg kaufen. :: You can only buy original ones in Salzburg.
`,
  cards: [
    'bekannt sein für|to be famous for', 'beliebt|popular', 'gesund|healthy', 'frisch|fresh', 'süß|sweet', 'die Spezialität|speciality|pl. die Spezialitäten',
    'seit|since / for (time)', 'produzieren|to produce', 'die Firma|company', 'deutsch|German (adjective)', 'französisch|French (adjective)', 'italienisch|Italian (adjective)'
  ],
  ex: [
    'f|französisch___ Käse (der Käse, Nom.)|er', 'f|ungarisch___ Salami (die Salami)|e', 'f|deutsch___ Brot (das Brot)|es', 'f|italienisch___ Gerichte (plural)|e',
    'f|Ich esse gern französisch___ Käse. (Akk.)|en', 'f|Ich kaufe frisch___ Fisch. (der Fisch, Akk.)|en', 'f|Ich trinke gern schwarz___ Tee. (der Tee, Akk.)|en',
    'f|Ich trinke kalt___ Milch. (die Milch)|e', 'f|Ich mag frisch___ Obst. (das Obst)|es',
    'f|Die Schweiz ist ___ Schokolade bekannt. (for)|für', 'f|Toblerone gibt es ___ 1908. (since)|seit', 'f|Gummibärchen sind sehr ___. (popular)|beliebt',
    'm|"Deutsch___ Brot ist lecker." Ending?|*-es;-er;-e', 'm|"Ich mag spanisch___ Wein." (der Wein, Akk.)|*-en;-er;-es',
    'o|Italienische Gerichte sind sehr beliebt.', 't|Sweets are not healthy.|Süßwaren sind nicht gesund.'
  ],
  speak: ['Ich esse gern französischen Käse.|I like French cheese.', 'Deutsches Brot ist sehr bekannt.|German bread is very famous.', 'Die Schweiz ist für Schokolade bekannt.|Switzerland is famous for chocolate.', 'Mozartkugeln gibt es seit 1890.|Mozart balls since 1890.']
});

COURSE.addDay({
  n: 26, ch: 5, title: 'kein or nicht? + Chapter 5 test', mins: 8,
  sub: 'The two ways to say "not" — and where nicht goes. Then the Chapter 5 test.',
  learn: `
## Two kinds of "no" 🙅
**kein** replaces "ein" or "no article" → it negates **nouns**:
ex: Ich habe ein Auto. → Ich habe kein Auto. :: car
ex: Ich trinke Alkohol. → Ich trinke keinen Alkohol. :: (no article → kein)
ex: Ich esse Fleisch. → Ich esse kein Fleisch. :: I don't eat meat.

**nicht** negates everything else — verbs, adjectives, nouns with der/die/das, places:
ex: Ich trinke den Kaffee nicht. :: I'm not drinking the coffee.
ex: Ich koche nicht gern. :: I don't like cooking.

>> Quick test: could you say "ein / eine" or nothing in front of the noun? → **kein**. Otherwise → **nicht**.

## Where does "nicht" go? 📍
| rule | example |
|---|---|
| at the end of the sentence | {{Ich esse den Salat ==nicht==.}} |
| before the infinitive / 2nd part | {{Ich kann heute ==nicht== kochen.}} |
| before adjectives & adverbs | {{Der Salat ist ==nicht== lecker.}} {{Ich koche ==nicht== gern.}} |
| before places | {{Wir fahren heute ==nicht== nach Köln.}} |

## ✅ Chapter 5 checklist
- Food words + mögen (ich mag, du magst)
- gern / am liebsten
- Compound nouns: last word = article
- Restaurant phrases: Ich hätte gern…, Die Rechnung bitte, schmecken
- Adjectives without article: französischer Käse / -en Käse (Akk.)
- kein vs nicht + position of nicht
`,
  cards: ['Ich esse kein Fleisch.|I don\'t eat meat.', 'Ich koche nicht gern.|I don\'t like cooking.', 'Der Salat ist nicht lecker.|The salad isn\'t tasty.'],
  ex: [
    'm|"Ich trinke ___ Alkohol."|*keinen;nicht', 'm|"Ich trinke den Kaffee ___."|*nicht;keinen', 'm|"Ich habe ___ Zeit."|*keine;nicht', 'm|"Ich koche ___ gern."|*nicht;kein',
    'm|"Das ist ___ Tomate, das ist ein Apfel!"|*keine;nicht', 'm|"Wir fahren heute ___ nach Köln."|*nicht;kein',
    'o|Ich esse den Salat nicht.', 'o|Ich kann heute nicht kochen.', 'o|Der Salat ist nicht lecker.', 'o|Wir fahren heute nicht nach Köln.',
    'f|___ du Fisch? (mögen)|Magst', 'f|Ich ___ gern ein Wiener Schnitzel. (polite order)|hätte', 'f|Wie ___ das Essen? (taste)|schmeckt', 'f|Am ___ esse ich Pizza.|liebsten',
    'f|Ich esse gern spanisch___ Käse. (Akk.)|en', 'f|Österreicher mögen Kaffee ___ Tee. (and)|und', 'f|Ich trinke ___ Alkohol. (no)|keinen',
    'a|Speisekarte|die', 'a|Apfelsaft|der', 'a|Hauptgericht|das',
    't|I don\'t eat meat.|Ich esse kein Fleisch.', 't|I don\'t like cooking.|Ich koche nicht gern.~Ich koche nicht gerne.'
  ],
  speak: ['Ich esse kein Fleisch.|I don\'t eat meat.', 'Ich trinke keinen Alkohol.|I don\'t drink alcohol.', 'Ich koche nicht so gern.|I don\'t really like cooking.', 'Die Suppe ist nicht heiß.|The soup isn\'t hot.']
});
