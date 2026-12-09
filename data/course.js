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
