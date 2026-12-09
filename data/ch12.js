COURSE.addChapter(12, {
  title: 'Ein Wochenende in Berlin', en: 'A weekend in Berlin',
  sheet: `
## werden (to become)
| ich werde | wir werden |
|---|---|
| du ==wirst== | ihr werdet |
| er/sie/es ==wird== | sie/Sie werden |
{{Klaus wird heute 35.}} · Perfekt: {{Er ist 35 geworden.}} · Präteritum: {{wurde}}
## Modal verbs in the past (Präteritum)
| | können | müssen | dürfen | sollen | wollen |
|---|---|---|---|---|---|
| ich | konnte | musste | durfte | sollte | wollte |
| du | konntest | musstest | durftest | solltest | wolltest |
| er/sie/es | konnte | musste | durfte | sollte | wollte |
| wir | konnten | mussten | durften | sollten | wollten |
| ihr | konntet | musstet | durftet | solltet | wolltet |
| sie/Sie | konnten | mussten | durften | sollten | wollten |
>> No umlaut, add **-te**: können → konn==te==, müssen → muss==te==.
## Good wishes
{{Herzlichen Glückwunsch zum Geburtstag!}} · {{Alles Gute!}} · {{Gute Besserung!}} · {{Viel Glück!}} · {{Frohes neues Jahr!}}
## Prepositions
{{gegen}} + Akk.: {{gegen die Veränderungen}} · {{zu}} + Dat.: {{zum Geburtstag}}
`});

COURSE.addDay({
  n: 62, ch: 12, title: 'Sightseeing in Berlin + tourist info', mins: 10,
  sub: 'Read about Berlin\'s sights and ask the tourist office everything you need.',
  learn: `
## Berlin's sights 🐻
ex: Der Fernsehturm ist mit 368 Metern das höchste Bauwerk in Deutschland. :: The TV tower is the tallest structure in Germany at 368 m.
ex: Er ist ein Wahrzeichen von Berlin. :: It's a landmark of Berlin.
ex: Die Plattform bietet einen fantastischen Ausblick. :: The platform offers a fantastic view.
ex: Jährlich kommen rund eine Million Besucher. :: Around a million visitors come every year.
ex: Die East-Side-Gallery ist ein Stück Berliner Mauer. :: The East Side Gallery is a piece of the Berlin Wall.
ex: Sie liegt an der Spree. :: It lies on the river Spree.
ex: Viele Künstler haben die Mauer bemalt. :: Many artists painted the wall.
ex: Jeder kann die Kunstwerke kostenlos sehen. :: Anyone can see the artworks for free.
ex: Im Technikmuseum kann man einige Objekte anfassen. :: In the technology museum you can touch some objects.
ex: Im Reichstagsgebäude sitzt das Parlament. :: The parliament sits in the Reichstag building.

## At the tourist information ℹ️
ex: Ich habe eine Frage. :: I have a question.
ex: Wann hat das Museum geöffnet? :: When is the museum open?
ex: Wann beginnt die Veranstaltung? :: When does the event start?
ex: Haben Sie noch Karten für das Konzert? :: Do you still have tickets for the concert?
ex: Was kostet eine Eintrittskarte? :: How much is an entrance ticket?
ex: Wo kann ich die Karten kaufen? :: Where can I buy the tickets?
ex: Gibt es eine Führung im Museum? :: Is there a guided tour?
ex: Wie komme ich zum Museum? :: How do I get to the museum?
ex: Gibt es in der Nähe ein Restaurant? :: Is there a restaurant nearby?
ex: Danke für die Auskunft. :: Thanks for the information.

## Opening times
ex: Das Museum öffnet um 10 Uhr und schließt um 18 Uhr. :: opens / closes
ex: Montags ist das Museum geschlossen. :: closed on Mondays
`,
  cards: [
    'die Sehenswürdigkeit|sight / attraction|pl. die Sehenswürdigkeiten', 'das Wahrzeichen|landmark', 'der Besucher|visitor|pl. die Besucher', 'kostenlos|free (of charge)',
    'anfassen|to touch', 'die Führung|guided tour', 'die Eintrittskarte|entrance ticket', 'die Veranstaltung|event', 'in der Nähe|nearby', 'die Auskunft|information',
    'öffnen|to open', 'schließen|to close', 'geschlossen|closed', 'die Mauer|wall (outside)', 'bieten|to offer'
  ],
  ex: [
    'f|Wann hat das Museum ___? (open)|geöffnet~geoeffnet', 'f|Montags ist das Museum ___. (closed)|geschlossen', 'f|Gibt es eine ___ im Museum? (guided tour)|Führung~Fuehrung',
    'f|Was kostet eine ___? (entrance ticket)|Eintrittskarte', 'f|Gibt es in der ___ ein Restaurant? (nearby)|Nähe~Naehe', 'f|Danke für die ___.|Auskunft',
    'f|Der Fernsehturm ist das ___ Bauwerk in Deutschland. (hoch, superlative)|höchste~hoechste', 'f|Man kann einige Objekte ___. (touch)|anfassen',
    'f|Das Museum ___ um 18 Uhr. (schließen)|schließt~schliesst', 'f|Kinder ___ die Geräte im Museum ___. (anfassen)|fassen;an',
    'm|"kostenlos" means…|*free of charge;expensive;lost', 'm|"Das Wahrzeichen" is…|*a landmark;a sign;a warning',
    'o|Haben Sie noch Karten für das Konzert?', 'o|Wie komme ich zum Fernsehturm?', 'o|Jeder kann die Kunstwerke kostenlos sehen.',
    't|When does the event start?|Wann beginnt die Veranstaltung?~Wann fängt die Veranstaltung an?', 't|Where can I buy the tickets?|Wo kann ich die Karten kaufen?~Wo kann ich die Eintrittskarten kaufen?'
  ],
  speak: ['Entschuldigung, ich habe eine Frage.|Excuse me, I have a question.', 'Wann hat das Museum geöffnet?|When is the museum open?', 'Was kostet eine Eintrittskarte?|How much is a ticket?', 'Gibt es eine Führung?|Is there a guided tour?', 'Vielen Dank für die Auskunft!|Thanks for the info!']
});

COURSE.addDay({
  n: 63, ch: 12, title: 'Birthdays, invitations + "werden"', mins: 10,
  sub: 'Congratulate, invite, accept or decline — and the verb werden.',
  learn: `
## Good wishes 🎉
ex: Herzlichen Glückwunsch zum Geburtstag! :: Happy birthday!
ex: Alles Gute! :: All the best!
ex: Ich gratuliere dir! / euch! :: Congratulations!
ex: Gut gemacht! :: Well done!
ex: Gute Besserung! :: Get well soon!
ex: Viel Glück! :: Good luck!
ex: Frohes neues Jahr! / Gesundes neues Jahr! :: Happy New Year!
ex: Frohe Weihnachten! :: Merry Christmas! 🎄

## werden = to become 📈
| ich werde | wir werden |
|---|---|
| du ==wirst== | ihr werdet |
| er/sie/es ==wird== | sie/Sie werden |
ex: Am 12. Januar werde ich wieder ein Jahr älter. :: On 12 Jan I'll be a year older.
ex: Klaus wird heute 35. :: Klaus turns 35 today.
ex: Klaus ist gestern 35 geworden. :: Klaus turned 35 yesterday. (Perfekt with sein!)

## Inviting ✉️
ex: Ich habe am 12. Januar Geburtstag. :: My birthday is on 12 January.
ex: Ich möchte dich gerne zu meiner Party einladen. :: I'd like to invite you to my party. (einladen: du lädst ein)
ex: Kommst du zu meiner Party? :: Are you coming to my party?
ex: Ich freue mich auf dich! :: I'm looking forward to seeing you!

## Answering 📩
| yes 👍 | no 👎 |
|---|---|
| {{Vielen Dank für die Einladung.}} | {{Vielen Dank für die Einladung.}} |
| {{Ich komme gerne.}} | {{Leider kann ich nicht kommen.}} |
| {{Soll ich etwas mitbringen?}} | {{Es tut mir leid, aber ich muss an diesem Abend arbeiten.}} |
| {{Hast du einen besonderen Wunsch?}} | {{Ich wünsche dir eine schöne Feier!}} |

{{sich freuen}} = to be happy: {{ich freue mich}}, {{du freust dich}}, {{er freut sich}}, {{wir freuen uns}}.
`,
  cards: [
    'Herzlichen Glückwunsch!|Congratulations! / Happy birthday!', 'Alles Gute!|All the best!', 'Viel Glück!|Good luck!', 'Frohes neues Jahr!|Happy New Year!', 'Frohe Weihnachten!|Merry Christmas!',
    'Gut gemacht!|Well done!', 'werden|to become', 'Er wird 30.|He is turning 30.', 'einladen|to invite', 'die Einladung|invitation', 'die Feier|celebration / party', 'die Party|party',
    'Ich freue mich auf …|I\'m looking forward to …', 'sich freuen|to be happy / glad', 'der Wunsch|wish', 'Ich komme gerne.|I\'d love to come.'
  ],
  ex: [
    'c|werden|werde,wirst,wird,werden,werdet,werden',
    'f|Klaus ___ heute 35. (werden)|wird', 'f|Wann ___ du 30? (werden)|wirst', 'f|Klaus ist gestern 35 ___. (werden, Perfekt)|geworden',
    'f|Ich ___ dich zu meiner Party ___. (einladen)|lade;ein', 'f|Er ___ uns zum Essen ___. (einladen)|lädt;ein', 'f|Ich ___ mich auf dich. (sich freuen)|freue',
    'f|Herzlichen ___ zum Geburtstag!|Glückwunsch~Glueckwunsch', 'f|Vielen Dank für die ___!|Einladung', 'f|___ ich etwas mitbringen? (sollen)|Soll',
    'm|Your friend has a job interview. You say:|*Viel Glück!;Gute Besserung!;Prost!', 'm|Your friend is ill:|*Gute Besserung!;Alles Gute zum Geburtstag!;Gut gemacht!',
    'm|"Ich freue mich auf die Party" =|*I\'m looking forward to the party.;I\'m happy about the party (that happened).',
    'o|Ich möchte dich gerne zu meiner Party einladen.', 'o|Leider kann ich nicht kommen.', 'o|Vielen Dank für die Einladung.',
    't|Happy birthday! (Herzlichen …)|Herzlichen Glückwunsch zum Geburtstag!', 't|I\'d love to come.|Ich komme gerne.~Ich komme gern.'
  ],
  speak: ['Herzlichen Glückwunsch zum Geburtstag!|Happy birthday!', 'Ich möchte dich zu meiner Party einladen.|I\'d like to invite you to my party.', 'Vielen Dank für die Einladung! Ich komme gerne.|Thanks — I\'d love to come.', 'Leider kann ich nicht kommen, ich muss arbeiten.|Sorry, I can\'t, I have to work.', 'Ich freue mich auf dich!|Looking forward to seeing you!']
});

COURSE.addDay({
  n: 64, ch: 12, title: 'Modal verbs in the past: konnte, musste, wollte', mins: 10,
  sub: 'I couldn\'t come, I had to work — excuses and apologies.',
  learn: `
## Modal verbs in the past ⏪
For modal verbs Germans use the simple past (Präteritum) — just like war and hatte. Recipe: **drop the umlaut + add -te**.
| | können | müssen | dürfen | sollen | wollen |
|---|---|---|---|---|---|
| ich | konn==te== | muss==te== | durf==te== | soll==te== | woll==te== |
| du | konntest | musstest | durftest | solltest | wolltest |
| er/sie/es | konn==te== | muss==te== | durf==te== | soll==te== | woll==te== |
| wir | konnten | mussten | durften | sollten | wollten |
| ihr | konntet | musstet | durftet | solltet | wolltet |
| sie/Sie | konnten | mussten | durften | sollten | wollten |

>> ich = er/sie/es again (no -t). Same trick as war, hatte, möchte, kann.

## Apologising 🙏
ex: Entschuldigung, ich konnte gestern nicht kommen. :: Sorry, I couldn't come yesterday.
ex: Ich musste lange arbeiten. :: I had to work late.
ex: Ich wollte dich anrufen, aber mein Handy war kaputt. :: I wanted to call you, but my phone was broken.
ex: Wir durften nicht rauchen. :: We weren't allowed to smoke.
ex: Ich sollte Brot mitbringen, aber ich habe es vergessen. :: I was supposed to bring bread but I forgot it.
ex: Es tut mir leid! :: I'm sorry!
ex: Kein Problem! :: No problem!

## The past — summary 🧭
| verb type | spoken past | example |
|---|---|---|
| sein, haben | Präteritum | {{ich war}}, {{ich hatte}} |
| modal verbs | Präteritum | {{ich konnte}}, {{ich musste}}, {{ich wollte}} |
| all other verbs | Perfekt | {{ich habe gearbeitet}}, {{ich bin gefahren}} |
`,
  cards: ['konnte|could (past of können)', 'musste|had to (past of müssen)', 'wollte|wanted (past of wollen)', 'durfte|was allowed (past of dürfen)', 'sollte|was supposed to (past of sollen)', 'Entschuldigung!|Sorry! / Excuse me!', 'Kein Problem!|No problem!', 'vergessen|to forget'],
  ex: [
    'c|können → PAST|konnte,konntest,konnte,konnten,konntet,konnten', 'c|müssen → PAST|musste,musstest,musste,mussten,musstet,mussten',
    'f|Ich ___ gestern nicht kommen. (können, past)|konnte', 'f|Er ___ lange arbeiten. (müssen, past)|musste', 'f|Wir ___ ins Kino gehen. (wollen, past)|wollten',
    'f|Als Kind ___ ich nicht fernsehen. (dürfen, past)|durfte', 'f|Du ___ Brot mitbringen! (sollen, past)|solltest', 'f|___ ihr nicht kommen? (können, past)|Konntet',
    'f|Sie (they) ___ nach Hause fahren. (müssen, past)|mussten',
    'm|"Ich wollte dich anrufen" =|*I wanted to call you.;I will call you.;I want to call you.',
    'm|Past of "ich kann"?|*ich konnte;ich könnte;ich kannte',
    'o|Ich konnte gestern leider nicht kommen.', 'o|Ich musste lange arbeiten.', 'o|Ich wollte dich anrufen, aber mein Handy war kaputt.',
    't|I had to work.|Ich musste arbeiten.', 't|We couldn\'t come.|Wir konnten nicht kommen.'
  ],
  speak: ['Entschuldigung, ich konnte gestern nicht kommen.|Sorry, I couldn\'t come yesterday.', 'Ich musste lange arbeiten.|I had to work late.', 'Ich wollte dich anrufen.|I wanted to call you.', 'Es tut mir leid! – Kein Problem!|Sorry! – No problem!']
});

COURSE.addDay({
  n: 65, ch: 12, title: 'Events & news + Chapter 12 test', mins: 8,
  sub: 'Understand short news items and event reports — then the last chapter test!',
  learn: `
## Events 🎪
ex: Die Grüne Woche findet seit 1926 in Berlin statt. :: The Green Week has taken place in Berlin since 1926. (stattfinden — separable)
ex: Es nehmen 100 000 Menschen teil. :: 100,000 people take part. (teilnehmen)
ex: Die Hersteller laden zum Essen ein. :: Producers invite people to eat.
ex: Besucher können die Produkte kaufen. :: Visitors can buy the products.

## Short news 📰
ex: Heute streiken die Piloten der Lufthansa. :: Lufthansa pilots are on strike today.
ex: Die Piloten sind gegen die Veränderungen. :: The pilots are against the changes. (gegen + Akk.)
ex: Der chinesische Ministerpräsident besucht Deutschland. :: The Chinese premier is visiting Germany.
ex: Es finden Gespräche im Bundeskanzleramt statt. :: Talks are taking place in the Chancellery.
ex: Das berichten die Zeitungen. :: That's what the newspapers report.

## New Perfekt forms
{{stattfinden}} → hat stattgefunden · {{teilnehmen}} → hat teilgenommen · {{einladen}} → hat eingeladen · {{anfassen}} → hat angefasst · {{bemalen}} → hat bemalt · {{entdecken}} → hat entdeckt · {{schließen}} → hat geschlossen · {{werden}} → ist geworden

## ✅ Chapter 12 checklist
- Sights + tourist-info questions
- Wishes, invitations, accepting / declining
- werden
- Modal verbs in the past: konnte, musste, wollte, durfte, sollte
- stattfinden, teilnehmen

🎉 After this you have covered **the whole book**. The last 3 days are exam practice and a full review.
`,
  cards: ['stattfinden|to take place', 'teilnehmen|to take part', 'streiken|to (go on) strike', 'gegen|against', 'berichten|to report', 'die Nachrichten|news (pl.)', 'entdecken|to discover'],
  ex: [
    'f|Die Veranstaltung ___ im Sommer ___. (stattfinden)|findet;statt', 'f|Am Rheinschwimmen ___ 5000 Menschen ___. (teilnehmen)|nehmen;teil', 'f|Die Piloten sind ___ die Veränderungen.|gegen',
    'f|Klaus ___ heute 40. (werden)|wird', 'f|Ich ___ gestern nicht kommen. (können, past)|konnte', 'f|Wir ___ lange warten. (müssen, past)|mussten', 'f|Ich ___ dich zu meiner Party ___. (einladen)|lade;ein',
    'f|Herzlichen Glückwunsch ___ Geburtstag! (zu + dem)|zum', 'f|Wann hat das Museum ___? (open)|geöffnet~geoeffnet', 'f|Gibt es eine ___? (guided tour)|Führung~Fuehrung',
    'f|Die Veranstaltung hat im Mai ___. (stattfinden, Perfekt)|stattgefunden', 'f|Er hat an dem Kurs ___. (teilnehmen, Perfekt)|teilgenommen',
    'm|Your colleague passed an exam:|*Gut gemacht! Herzlichen Glückwunsch!;Gute Besserung!;Guten Appetit!', 'm|"Heute streiken die Piloten" =|*The pilots are on strike today.;The pilots are flying today.',
    'o|Die Grüne Woche findet seit 1926 in Berlin statt.', 'o|Vielen Dank für die Einladung, ich komme gerne.',
    't|I\'m looking forward to the party.|Ich freue mich auf die Party.', 't|I wanted to come, but I had to work.|Ich wollte kommen, aber ich musste arbeiten.'
  ],
  speak: ['Die Veranstaltung findet im Sommer statt.|The event takes place in summer.', 'Viele Menschen nehmen teil.|Many people take part.', 'Ich konnte nicht kommen, denn ich musste arbeiten.|I couldn\'t come because I had to work.']
});
