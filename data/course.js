/* Course container. Content is based on the chapter structure of "Spektrum Deutsch A1+" (Schubert-Verlag).
   All explanations, exercises and flashcards are written for this app.

   Exercise mini-language (one string per exercise, fields separated by "|"):
     f|Sentence with ___ blanks|answer1;answer2|explanation      fill in (alternatives with ~)
     m|Question|*right;wrong;wrong|explanation                   multiple choice (* = correct)
     o|Correct sentence in order.|alternative~alternative|expl.  build the sentence from tiles
     t|English sentence|German~German alternative|explanation    translate
     c|verb|ich,du,er,wir,ihr,sie (empty = from verb list)|expl. conjugate
     a|Noun|der/die/das|explanation                              article
     x|left=right;left=right|instruction                         match pairs
   Cards: "German|English|note shown after answer"
*/
window.COURSE = { days: [], chapters: {}, verbs: [] };
COURSE.addChapter = function (n, info) { COURSE.chapters[n] = info; };
COURSE.addDay = function (d) { COURSE.days.push(d); };
/* Append extra lesson text / cards / exercises / speaking to an existing day (see extras.js). */
COURSE.extend = function (n, add) {
  const d = COURSE.days.find(x => x.n === n); if (!d) return;
  const key = l => l.split('|')[0].trim();
  const known = new Set(); COURSE.days.forEach(x => (x.cards || []).forEach(l => known.add(key(l))));
  if (add.learn) d.learn = (d.learn || '') + '\n' + add.learn;
  if (add.cards) d.cards = (d.cards || []).concat(add.cards.filter(l => !known.has(key(l))));
  if (add.ex) d.ex = (d.ex || []).concat(add.ex);
  if (add.speak) d.speak = (d.speak || []).concat(add.speak);
};
