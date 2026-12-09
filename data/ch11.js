COURSE.addChapter(11, {
  title: 'Wohnen', en: 'Living',
  sheet: `
## Superlative
| basic | comparative | superlative | before a noun |
|---|---|---|---|
| schön | schöner | am schön==sten== | das schön==ste== Haus |
| preiswert | preiswerter | am preiswert==esten== | die preiswerteste Stadt |
| teuer | teurer | am teuersten | die teuerste Stadt |
| alt | älter | am ältesten | die älteste Stadt |
| groß | größer | am größten | das größte Haus |
| hoch | höher | am höchsten | die höchsten Preise |
| ==gut== | ==besser== | ==am besten== | das beste Haus |
| ==viel== | ==mehr== | ==am meisten== | die meisten Mieter |
## Where? (Wo?) + dative
an · auf · hinter · in · neben · über · unter · vor · zwischen
{{Die Waschmaschine steht ==an der== Wand.}} · {{Der Spiegel hängt ==über dem== Waschbecken.}}
>> Wo? → dative. Wohin? → accusative: {{Wohin stellt ihr die Waschmaschine? – ==An die== Wand.}}
## dürfen (may, be allowed)
| ich darf | wir dürfen |
|---|---|
| du darfst | ihr dürft |
| er/sie/es darf | sie/Sie dürfen |
## Personal pronouns — all cases
| Nom. | ich | du | er | sie | es | wir | ihr | sie | Sie |
|---|---|---|---|---|---|---|---|---|---|
| Akk. | mich | dich | ihn | sie | es | uns | euch | sie | Sie |
| Dat. | ==mir== | ==dir== | ==ihm== | ==ihr== | ==ihm== | uns | euch | ==ihnen== | ==Ihnen== |
## Verbs with dative
{{danken}} · {{gehören}} · {{gratulieren}} · {{helfen}} · {{passen}} · {{gefallen}} → {{Kannst du ==mir== helfen?}} · {{Wie geht es ==dir==?}} · {{Es tut ==mir== leid.}}
`});

COURSE.addDay({
  n: 57, ch: 11, title: 'My flat: rooms, location — and "the best"', mins: 11,
  sub: 'Describe a flat and its area, pros and cons, and learn the superlative.',
  learn: `
## Rooms 🏠
{{das Wohnzimmer}} living room · {{das Schlafzimmer}} bedroom · {{das Arbeitszimmer}} study · {{das Kinderzimmer}} children's room · {{die Küche}} kitchen · {{das Bad}} bathroom (pl. Bäder) · {{der Flur}} hallway · {{der Balkon}} balcony · {{die Terrasse}} terrace · {{der Garten}} garden · {{die Garage}} garage

ex: Die Wohnung hat drei Zimmer, eine Küche und ein Bad. :: The flat has three rooms, a kitchen and a bathroom.
ex: Die Wohnung hat hohe Fenster und einen Balkon. :: …high windows and a balcony.
ex: Die Wohnung hat eine gute Aussicht. :: The flat has a good view.

## Location 📍
ex: Das Haus ist in Berlin / auf dem Land. :: in Berlin / in the countryside
ex: Die Wohnung liegt in der Stadtmitte / im Zentrum / am Stadtrand. :: city centre / outskirts
ex: Die Wohnung liegt im Osten / Westen / Süden / Norden von Berlin.
ex: In unserer Gegend gibt es gute Einkaufsmöglichkeiten. :: In our area there are good shops.
ex: Ein Vorteil ist die Ruhe. Ein Nachteil ist der Lärm. :: An advantage is the quiet. A disadvantage is the noise.
ex: Viele Autos stören mich nicht. :: Lots of cars don't bother me.
ex: Ich ziehe in eine neue Wohnung ein. / Wir ziehen um. :: I'm moving into a new flat. / We're moving.

## Facts about living in Germany
ex: Etwa 57 Prozent wohnen zur Miete. :: About 57% rent.
ex: Viele Menschen haben eine eigene Wohnung. :: Many people have their own flat.
ex: Die teuerste Stadt ist München. :: The most expensive city is Munich.
ex: Viele junge Leute wohnen in Wohngemeinschaften (WGs). :: Many young people live in flat-shares.

## The superlative: the most / the -est 🏆
Two forms:
- **am …sten** (after a verb): {{München ist ==am teuersten==.}}
- **der/die/das …ste** (before a noun): {{München ist ==die teuerste== Stadt.}}
| | comparative | superlative |
|---|---|---|
| schön | schöner | am schönsten |
| groß | größer | am größten |
| alt | älter | am ältesten (+e after -t, -z, -ß… for pronunciation) |
| teuer | teurer | am teuersten |
| ==gut== | ==besser== | ==am besten== |
| ==viel== | ==mehr== | ==am meisten== |
| ==gern== | ==lieber== | ==am liebsten== |
| ==hoch== | ==höher== | ==am höchsten== |
`,
  cards: [
    'die Wohnung|flat / apartment|pl. die Wohnungen', 'das Haus|house|pl. die Häuser', 'das Wohnzimmer|living room', 'das Schlafzimmer|bedroom', 'die Küche|kitchen', 'das Bad|bathroom',
    'der Flur|hallway', 'der Balkon|balcony', 'das Fenster|window', 'die Miete|rent', 'der Mieter|tenant', 'die Lage|location', 'die Stadtmitte|city centre', 'am Stadtrand|on the outskirts',
    'auf dem Land|in the countryside', 'der Vorteil|advantage', 'der Nachteil|disadvantage', 'der Lärm|noise', 'die Ruhe|peace and quiet', 'stören|to disturb / bother',
    'einziehen|to move in', 'umziehen|to move (house)', 'die Wohngemeinschaft (WG)|flat-share', 'am besten|best', 'am meisten|most', 'die Aussicht|view'
  ],
  ex: [
    'f|schön → am ___|schönsten', 'f|groß → am ___|größten~groessten', 'f|alt → am ___|ältesten~aeltesten', 'f|gut → am ___|besten', 'f|viel → am ___|meisten', 'f|teuer → am ___|teuersten', 'f|gern → am ___|liebsten',
    'f|München ist die ___ Stadt. (teuer, superlative)|teuerste', 'f|Das ist das ___ Haus. (schön, superlative)|schönste', 'f|Die ___ Leute wohnen zur Miete. (viel → most)|meisten',
    'f|Ein ___ ist der Lärm. (disadvantage)|Nachteil', 'f|Die Wohnung liegt ___ Stadtrand.|am', 'f|Wir ___ nächste Woche ___. (einziehen)|ziehen;ein', 'f|Der Lärm ___ mich. (stören)|stört',
    'm|Superlative of "hoch"?|*am höchsten;am hochsten;am höhsten', 'm|"Die Wohnung liegt auf dem Land" =|*in the countryside;on the floor;in the city centre',
    'o|Die Wohnung hat einen Balkon und eine gute Aussicht.', 'o|Ein Vorteil ist die Ruhe.',
    't|Munich is the most expensive city.|München ist die teuerste Stadt.', 't|My flat has two rooms.|Meine Wohnung hat zwei Zimmer.'
  ],
  speak: ['Meine Wohnung hat drei Zimmer, eine Küche und ein Bad.|My flat has 3 rooms, a kitchen and a bathroom.', 'Die Wohnung liegt im Zentrum.|The flat is in the centre.', 'Ein Vorteil ist die Lage, ein Nachteil ist der Lärm.|Pro: location, con: noise.', 'München ist am teuersten.|Munich is the most expensive.']
});

COURSE.addDay({
  n: 58, ch: 11, title: 'Furniture + where things are (an, auf, unter…)', mins: 12,
  sub: 'Furniture for every room and the 9 location prepositions with the dative.',
  learn: `
## Furniture 🛋️
| room | furniture |
|---|---|
| {{der Flur}} | {{die Garderobe}} coat rack, {{der Schuhschrank}} shoe cupboard |
| {{das Wohnzimmer}} | {{die Couch / das Sofa}}, {{der Sessel}} armchair, {{das Bücherregal}} bookshelf, {{der Teppich}} rug |
| {{das Schlafzimmer}} | {{das Bett}} bed, {{der Kleiderschrank}} wardrobe |
| {{die Küche}} | {{der Kühlschrank}} fridge, {{der Küchenschrank}}, {{der Esstisch}} dining table, {{der Stuhl}} |
| {{das Bad}} | {{die Dusche}} shower, {{die Badewanne}} bath, {{das Waschbecken}} sink, {{der Spiegel}} mirror, {{die Toilette}} |

## Where is it? 9 little words + DATIVE 📦
| | example (Wo? → dative) |
|---|---|
| {{an}} at / on (vertical) | {{Die Waschmaschine steht an der Wand.}} |
| {{auf}} on (top) | {{Das Waschmittel steht auf der Waschmaschine.}} |
| {{hinter}} behind | {{Das Hemd liegt hinter der Waschmaschine.}} |
| {{in}} in | {{Die Wäsche ist im Wäschekorb.}} |
| {{neben}} next to | {{Das Waschbecken ist neben der Waschmaschine.}} |
| {{über}} above | {{Der Spiegel hängt über dem Waschbecken.}} |
| {{unter}} under | {{Der Schrank steht unter dem Waschbecken.}} |
| {{vor}} in front of | {{Otto steht vor dem Waschbecken.}} |
| {{zwischen}} between | {{Das Handtuch hängt zwischen dem Waschbecken und der Waschmaschine.}} |

>> 🐱 Imagine a cat and a box: the cat is **auf** / **in** / **unter** / **hinter** / **vor** / **neben** the box. Every position = **dative** (dem / der / dem).

## Wo? vs. Wohin? 🔀
- **Wo?** (where is it — no movement) → **dative**: {{Wo steht die Waschmaschine? – An ==der== Wand.}}
- **Wohin?** (where to — movement) → **accusative**: {{Wohin stellt ihr die Waschmaschine? – An ==die== Wand.}}
Verbs: {{stehen}} stand · {{liegen}} lie · {{hängen}} hang (location) vs. {{stellen}} / {{legen}} put (movement).
`,
  cards: [
    'die Möbel|furniture (pl.)', 'das Sofa|sofa', 'der Sessel|armchair', 'das Bücherregal|bookshelf', 'der Teppich|rug / carpet', 'das Bett|bed', 'der Kleiderschrank|wardrobe',
    'der Kühlschrank|fridge', 'der Esstisch|dining table', 'die Dusche|shower', 'die Badewanne|bathtub', 'das Waschbecken|washbasin / sink', 'der Spiegel|mirror', 'die Wand|wall',
    'an|at / on (a wall)', 'auf|on (top of)', 'hinter|behind', 'neben|next to', 'über|above / over', 'unter|under', 'vor|in front of', 'zwischen|between', 'stellen|to put (upright)'
  ],
  ex: [
    'f|Der Spiegel hängt ___ dem Waschbecken. (above)|über', 'f|Die Katze liegt ___ dem Bett. (under)|unter', 'f|Das Buch liegt ___ dem Tisch. (on top)|auf', 'f|Der Stuhl steht ___ dem Tisch. (next to)|neben',
    'f|Das Bild hängt ___ der Wand. (on — vertical)|an', 'f|Der Garten ist ___ dem Haus. (behind)|hinter', 'f|Das Auto steht ___ der Garage. (in front of)|vor',
    'f|Die Lampe steht auf ___ Tisch. (der, Wo?)|dem', 'f|Das Sofa steht an ___ Wand. (die, Wo?)|der', 'f|Das Handy liegt auf ___ Bett. (das, Wo?)|dem', 'f|Die Milch ist ___ Kühlschrank. (in + dem)|im',
    'm|Wo steht die Lampe? – Neben ___ Sofa.|*dem;das;den', 'm|Wohin stellst du die Lampe? – Neben ___ Sofa.|*das;dem|Wohin = movement → accusative.',
    'm|Wo ist die Wäsche? – ___ Wäschekorb.|*Im;Ins', 'a|Sofa|das', 'a|Kühlschrank|der', 'a|Dusche|die', 'a|Spiegel|der', 'a|Bett|das',
    'o|Der Spiegel hängt über dem Waschbecken.', 't|The book is on the table.|Das Buch liegt auf dem Tisch.~Das Buch ist auf dem Tisch.'
  ],
  speak: ['Das Sofa steht im Wohnzimmer an der Wand.|The sofa is against the living room wall.', 'Der Spiegel hängt über dem Waschbecken.|The mirror hangs above the sink.', 'Die Katze liegt unter dem Bett.|The cat is under the bed.', 'Wo ist mein Handy? – Auf dem Tisch.|Where\'s my phone? – On the table.']
});

COURSE.addDay({
  n: 59, ch: 11, title: 'Directions + "dürfen" + house rules', mins: 10,
  sub: 'Explain the way, and say what is allowed and not allowed.',
  learn: `
## Giving directions 🗺️
ex: Nehmen Sie am Bahnhof den Bus Richtung Grünwald. :: At the station take the bus towards Grünwald.
ex: Steigen Sie an der fünften Haltestelle aus. :: Get off at the fifth stop.
ex: Gehen Sie geradeaus. :: Go straight on.
ex: Gehen Sie nach links / nach rechts. :: Go left / right.
ex: Gehen Sie bis zur Ampel. :: Go as far as the traffic lights.
ex: Gehen Sie bis zur zweiten Querstraße. :: Go to the second side street.
ex: Dann kommt eine Kreuzung. :: Then there's a crossroads.
ex: An der Kreuzung gehen Sie nach links. :: At the crossroads, turn left.
ex: Wie komme ich zum Bahnhof? :: How do I get to the station?

{{die Ampel}} traffic light · {{die Kreuzung}} crossroads · {{der Kreisverkehr}} roundabout · {{die Haltestelle}} (bus) stop · {{die Ecke}} corner

> Directions use the **Sie-imperative** you learned in Chapter 10: {{Gehen Sie…}}, {{Nehmen Sie…}}, {{Steigen Sie … aus}}.

## dürfen = may / be allowed to 🚫✅
| ich ==darf== | wir dürfen |
|---|---|
| du ==darfst== | ihr dürft |
| er/sie/es ==darf== | sie/Sie dürfen |
ex: Erika darf in der Wohnung nicht rauchen. :: Erika isn't allowed to smoke in the flat.
ex: Man darf keine Haustiere mitbringen. :: You're not allowed to bring pets.
ex: Man darf keine Partys feiern. :: You're not allowed to have parties.
ex: Darf ich hier parken? :: May I park here?

>> **nicht dürfen** = must not (forbidden!). Careful: **nicht müssen** = don't have to. {{Du darfst nicht kommen}} (forbidden) ≠ {{Du musst nicht kommen}} (not necessary).

## Modal verbs so far
können (can) · müssen (must) · wollen (want) · sollen (should) · dürfen (may) · mögen (like) / möchte (would like) — all put the 2nd verb at the END.
`,
  cards: [
    'geradeaus|straight on', 'links|left', 'rechts|right', 'nach links|to the left', 'die Ampel|traffic light', 'die Kreuzung|crossroads', 'die Haltestelle|stop (bus/tram)',
    'die Ecke|corner', 'Wie komme ich zum …?|How do I get to …?', 'Richtung|towards / direction', 'dürfen|may / to be allowed to', 'Darf ich …?|May I …?', 'das Haustier|pet', 'die Hausordnung|house rules'
  ],
  ex: [
    'c|dürfen|darf,darfst,darf,dürfen,dürft,dürfen',
    'f|Hier ___ man nicht rauchen. (dürfen)|darf', 'f|___ ich hier parken? (dürfen)|Darf', 'f|Ihr ___ keine Partys feiern. (dürfen)|dürft', 'f|Du ___ keine Haustiere mitbringen. (dürfen)|darfst',
    'f|Gehen Sie ___. (straight on)|geradeaus', 'f|An der Kreuzung gehen Sie nach ___. (left)|links', 'f|Gehen Sie bis zur ___. (traffic light)|Ampel', 'f|Steigen Sie an der dritten Haltestelle ___.|aus',
    'f|Wie komme ich ___ Bahnhof? (zu + dem)|zum',
    'm|"Du musst nicht kommen" means…|*You don\'t have to come.;You must not come.', 'm|"Du darfst nicht kommen" means…|*You\'re not allowed to come.;You don\'t have to come.',
    'o|Gehen Sie geradeaus bis zur Ampel.', 'o|Man darf in der Wohnung nicht rauchen.', 'o|Wie komme ich zum Museum?',
    't|May I park here?|Darf ich hier parken?', 't|Go right at the crossroads. (Sie)|Gehen Sie an der Kreuzung nach rechts.~An der Kreuzung gehen Sie nach rechts.'
  ],
  speak: ['Entschuldigung, wie komme ich zum Bahnhof?|Excuse me, how do I get to the station?', 'Gehen Sie geradeaus und dann nach links.|Go straight and then left.', 'An der Ampel gehen Sie nach rechts.|At the lights turn right.', 'Darf ich hier rauchen? – Nein, hier darf man nicht rauchen.|May I smoke here? – No.']
});

COURSE.addDay({
  n: 60, ch: 11, title: 'mir, dir, ihm: dative pronouns + helping verbs', mins: 11,
  sub: 'Can you help me? It belongs to me. Thank you! — verbs that need the dative.',
  learn: `
## Pronouns in the dative 🎁
| Nom. | Akk. | **Dat.** |
|---|---|---|
| ich | mich | ==mir== |
| du | dich | ==dir== |
| er | ihn | ==ihm== |
| sie | sie | ==ihr== |
| es | es | ==ihm== |
| wir | uns | uns |
| ihr | euch | euch |
| sie | sie | ==ihnen== |
| Sie | Sie | ==Ihnen== |

## Verbs that ALWAYS take the dative 💝
Most verbs take the accusative. Learn these few as "dative verbs":
| verb | example |
|---|---|
| {{helfen}} help | {{Kannst du ==mir== helfen?}} |
| {{danken}} thank | {{Ich danke ==dir==.}} |
| {{gehören}} belong to | {{Das Auto gehört ==mir==.}} |
| {{gratulieren}} congratulate | {{Ich gratuliere ==dir== zum Geburtstag.}} |
| {{passen}} fit / suit | {{Der Anzug passt ==mir==.}} |
| {{gefallen}} please (= like) | {{Die Wohnung gefällt ==mir==.}} |

>> **gefallen** is upside-down English: {{Die Wohnung gefällt mir.}} = "The flat pleases me" = I like the flat.

## Everyday phrases with the dative
ex: Wie geht es dir? – Danke, mir geht es gut. :: How are you? – I'm fine, thanks.
ex: Wie geht es Ihnen? :: How are you? (polite)
ex: Es tut mir leid. :: I'm sorry.
ex: Das ist mir egal. :: I don't mind. / I don't care.
ex: Kannst du ihm helfen? :: Can you help him?
ex: Gehört das Handy ihr? :: Does the phone belong to her?
`,
  cards: [
    'mir|(to) me (dative)', 'dir|(to) you (dative, informal)', 'ihm|(to) him / it (dative)', 'ihnen|(to) them (dative)', 'Ihnen|(to) you (dative, polite)', 'helfen|to help',
    'Kannst du mir helfen?|Can you help me?', 'danken|to thank', 'gehören|to belong to', 'Das gehört mir.|That belongs to me.', 'gratulieren|to congratulate', 'passen|to fit',
    'gefallen|to please (I like it)', 'Das gefällt mir.|I like that.', 'Wie geht es Ihnen?|How are you? (polite)', 'Mir geht es gut.|I\'m fine.', 'Es tut mir leid.|I\'m sorry.'
  ],
  ex: [
    'f|Kannst du ___ helfen? (me)|mir', 'f|Ich danke ___. (you, du)|dir', 'f|Das Auto gehört ___. (him)|ihm', 'f|Ich gratuliere ___ zum Geburtstag. (her)|ihr',
    'f|Wie geht es ___? (you, Sie)|Ihnen', 'f|Wie geht es ___? (you, du)|dir', 'f|Danke, ___ geht es gut. (me)|mir', 'f|Der Anzug passt ___ nicht. (me)|mir',
    'f|Die Wohnung gefällt ___. (us)|uns', 'f|Kannst du ___ helfen? (them)|ihnen', 'f|Es tut ___ leid. (me)|mir',
    'm|Ich helfe ___.|*dir;dich', 'm|Ich sehe ___.|*dich;dir|sehen takes the accusative.', 'm|Ich liebe ___.|*dich;dir', 'm|Das gehört ___.|*mir;mich',
    'm|"Die Wohnung gefällt mir" means…|*I like the flat.;The flat likes me.;I rent the flat.',
    'o|Kannst du mir bitte helfen?', 'o|Die Jacke gefällt mir sehr gut.',
    't|I\'m sorry.|Es tut mir leid.~Tut mir leid.', 't|How are you? (du)|Wie geht es dir?~Wie geht\'s dir?'
  ],
  speak: ['Wie geht es Ihnen? – Danke, mir geht es gut.|How are you? – Fine, thanks.', 'Kannst du mir helfen?|Can you help me?', 'Das gefällt mir!|I like that!', 'Es tut mir leid.|I\'m sorry.', 'Ich gratuliere dir zum Geburtstag!|Happy birthday!']
});

COURSE.addDay({
  n: 61, ch: 11, title: 'Housework + Chapter 11 test', mins: 7,
  sub: 'Chores — then test Chapter 11.',
  learn: `
## Housework 🧹
ex: Ich muss noch Geschirr spülen. :: I still have to do the dishes.
ex: Ich wasche Wäsche. :: I do the laundry. (waschen: du wäschst, er wäscht)
ex: Otto bügelt seine Hemden nie. :: Otto never irons his shirts.
ex: Ich mache sauber. :: I clean.
ex: Max räumt sein Zimmer auf. :: Max tidies his room. (aufräumen)
ex: Ich putze einmal im Monat das Bad. :: I clean the bathroom once a month.
ex: Ich sauge jede Woche Staub. :: I vacuum every week. (Staub saugen)
ex: Kannst du mir helfen? :: Can you help me?

## ✅ Chapter 11 checklist
- Rooms, furniture (with articles!)
- Location, pros/cons, einziehen / umziehen
- Superlative: am schönsten, der/die/das schönste
- an, auf, hinter, in, neben, über, unter, vor, zwischen + dative (Wo?)
- Directions + dürfen
- mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen + helfen, gehören, gefallen…
`,
  cards: ['Geschirr spülen|to do the dishes', 'Wäsche waschen|to do the laundry', 'waschen|to wash', 'bügeln|to iron', 'sauber machen|to clean', 'aufräumen|to tidy up', 'putzen|to clean (scrub)', 'Staub saugen|to vacuum'],
  ex: [
    'c|waschen|wasche,wäschst,wäscht,waschen,wascht,waschen',
    'f|Max ___ sein Zimmer ___. (aufräumen)|räumt;auf', 'f|Marie ___ ihre Wäsche. (waschen)|wäscht', 'f|Ich ___ einmal im Monat das Bad. (putzen)|putze',
    'f|Köln ist groß, Hamburg ist ___ und Berlin ist am ___. (groß)|größer;größten',
    'f|Das ist die ___ Wohnung. (gut, superlative)|beste', 'f|Das Bild hängt ___ der Wand.|an', 'f|Der Teppich liegt vor ___ Sofa. (das)|dem', 'f|Hier ___ man nicht parken. (dürfen)|darf',
    'f|Kannst du ___ helfen? (me)|mir', 'f|Gehört das Buch ___? (you, du)|dir', 'f|Wie geht es ___? (you, Sie)|Ihnen', 'f|Gehen Sie ___ bis zur Ampel. (straight)|geradeaus',
    'f|Wir ziehen nächste Woche ___. (move house)|um', 'm|Wo ist die Milch? – ___ Kühlschrank.|*Im;Ins;In den',
    'o|Ich muss noch Geschirr spülen.', 'o|Otto bügelt seine Hemden nie.',
    't|Can you help me? (du)|Kannst du mir helfen?', 't|I like the flat. (gefallen)|Die Wohnung gefällt mir.'
  ],
  speak: ['Ich räume mein Zimmer auf.|I tidy my room.', 'Ich muss noch Wäsche waschen.|I still have to do the laundry.', 'Kannst du mir beim Aufräumen helfen?|Can you help me tidy up?']
});
