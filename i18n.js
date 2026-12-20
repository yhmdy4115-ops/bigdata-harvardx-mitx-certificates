/* =========================================================
   i18n — Arabic (default) + English. Technical terms stay Latin.
   ========================================================= */
window.I18N = {
  ar: {
    "brand": "مين بيكمّل؟",
    "nav.start": "البداية", "nav.data": "١ · الداتا", "nav.who": "٢ · مين بيكمّل",
    "nav.models": "٣ · الموديلين", "nav.game": "٤ · فريقك", "nav.close": "الختام",
    "ctrl.theme": "الوضع", "ctrl.lang": "EN",

    "hero.kicker": "Big Data Analytics · PySpark",
    "hero.h1a": "641 ألف سجّلوا.",
    "hero.h1b": "17 ألف بس خلصوا.",
    "hero.h1c": "مين فيهم هيكمّل؟",
    "hero.sub": "داتا HarvardX و MITx: كل صف فيها طالب في كورس. الموقع ده بيحكي اللي الداتا قالته عن السؤال ده، وفي الآخر بتلعبها بنفسك ضد الموديل.",
    "hero.k1": "تسجيل في الداتا", "hero.k2": "طالب مختلف", "hero.k3": "خدوا شهادة", "hero.k4": "نسبة اللي خلصوا",
    "hero.dotnote": "كل مربع = ١٠٠ تسجيل · <b>٣ مربعات بس</b> وصلوا لشهادة",
    "hero.scroll": "انزل معايا، الحكاية أربع محطات وبعدها اللعبة",

    "data.kicker": "المحطة ١ · الداتا",
    "data.h2": "الصف الواحد معناه إيه؟",
    "data.lead": "صف واحد = <b>طالب واحد في تشغيل واحد لكورس</b>. مش طالب، ومش كورس: الاتنين مع بعض. عشان كده نفس الطالب ممكن يتكرر عشر مرات، كل مرة في كورس مختلف.",
    "data.cols": "22 عمود",
    "data.rowfoot": "اللي بالبرتقالي ده اللي بيحصل بعد ما الكورس يبدأ",
    "fact.rows": "صف", "fact.students": "طالب", "fact.cols": "عمود", "fact.courses": "كورس",
    "fact.runs": "تشغيل كورس", "fact.period": "الفترة",
    "funnel.title": "القمع: من التسجيل للشهادة",
    "funnel.note": "من كل ١٠٠ سجّلوا، أقل من ٣ خدوا شهادة. ده مش فشل حد، ده طبيعة الكورسات المفتوحة.",

    "who.kicker": "المحطة ٢ · مين بيكمّل",
    "who.h2": "اللي خدوا شهادة عملوا إيه مختلف؟",
    "who.lead": "قارنّا الوسيط (median) بين اللي خدوا شهادة واللي لأ. الوسيط مش المتوسط: رقم في النص بالظبط، عشان شوية طلبة شغالين جدًا ميخلّوش الرقم يكدب.",
    "who.verdict": "الفرق مش صغير، الفرق <b>عشرات الأضعاف</b>. اللي خد شهادة كان بيدخل المنصة عشرات المرات، وبيفتح شباتر، وبيتفرج على فيديوهات. اللي لأ، سجّل وقفل.",

    "models.kicker": "المحطة ٣ · الموديلين",
    "models.h2": "نجرّب نتوقعها بمعلومتين مختلفتين",
    "models.lead": "جرّبنا نفس الموديل مرتين. مرة بمعرفة <b>وقت التسجيل بس</b>، ومرة كمان بسلوك الطالب <b>أثناء الكورس</b>. الفرق بين النتيجتين هو المشروع كله.",
    "models.honestT": "نقولها بصراحة قبل ما حد يسأل",
    "models.honestP": "الموديل القوي بيشوف سلوك حصل <b>أثناء</b> الكورس، يعني بيوصف النتيجة أكتر ما بيتوقعها. الموديل الضعيف هو اللي تقدر تعرفه <b>قبل</b> ما الكورس يبدأ. الرقمين حقيقيين، والفرق بينهم هو اللي بيقول: التسجيل لوحده مبيقولش حاجة، اللي بيقول هو اللي عمله.",

    "game.kicker": "المحطة ٤ · اللعبة",
    "game.h2": "بوردين، ٣ لاعبين، وموديل واحد",
    "game.lead": "بوردين من ١٢ طالب حقيقيين من الـtest split. اللاعب الأول بيلعب البورد الأول، واللاعب التاني بيلعب بورد تاني — مفيش كارت بيتكرر بينهم. كل بورد لوحده: <b>1000 نقطة</b>، فتح ملف تفاعل <b>250 نقطة</b> يعني <b>٤ فتحات</b>، و<b>٥ كراسي</b>. الموديل بيلعب البوردين معاكم وبيقرا <b>الـ١٢ كلهم مرة واحدة</b>، وإنتم معاكم ٤ فتحات بس — وده الفرق اللي المشروع كله بيحكيه. اللي يجمع أعلى مجموع يكسب.",
    "hud.points": "نقطة", "hud.opens": "كروت مفتوحة",
    "team.you": "إنت", "team.guest": "الضيف", "team.model": "الموديل",
    "btn.lock": "ثبّت الفرق", "btn.locked": "الفرق اتثبّتت", "btn.new": "جولة جديدة",

    "close.t1": "اللي بيفرق <em>مش مين هو</em>.",
    "close.t2": "اللي بيفرق هو <span class=\"hl\">اللي عمله</span>.",
    "close.name": "يوسف حمدي ميخائيل",
    "close.course": "Big Data Analytics · Spark RDD & DataFrames",
    "close.dataset": "HarvardX / MITx person-course dataset · 2012–2013",
    "close.src": "HarvardX-MITx person-course academic year 2013 de-identified dataset · 641,138 rows · 22 columns",
    "close.tiny": "الأرقام كلها من النوتبوك: PySpark على الداتا الكاملة، والكود هو الدليل تحت كل رقم.",

    "ph.models": "أرقام مؤقتة — بتتحدّث بآخر تشغيل للنوتبوك",
    "ph.pool": "كروت تجريبية — بتتبدل بطلبة حقيقيين من الـtest split",
    "card.loe": "مؤهل", "card.born": "ميلاد", "card.days": "أيام نشاط", "card.chapters": "شباتر",
    "card.videos": "فيديوهات", "card.events": "أحداث",
    "card.open": "افتح · 250", "card.cert": "خد شهادة ✓", "card.nocert": "من غير شهادة",
    "model.auc": "AUC · توقع الشهادة", "model.r2": "توقع الدرجة (R²)", "model.feats": "عدد الميزات",
    "res.you": "إنت", "res.guest": "الضيف", "res.model": "الموديل",
    "res.hits": "شهادات في فريقك", "res.left": "باقي", "res.pts": "نقطة", "res.cards": "كروت", "res.noreveal": "من غير كشف",
    "res.legend": "أمبر = اللاعب|بنفسجي = الموديل|✓ = خد شهادة فعلاً|كل الكروت من الـtest split",
    "match.round": "الجولة", "match.target": "أول واحد يوصل ١٠",
    "match.win.guest": "الضيف كسب الماتش", "match.win.model": "الموديل كسب الماتش", "match.win.line": "{n} كسب الماتش",
    "match.final": "٣ نتايج من بوردين مختلفين — ١٢ كارت في كل بورد، كلهم من الـtest split، ومفيش كارت اتكرر",
    "match.newmatch": "ماتش جديد", "match.tie": "تعادل — جولة فاصلة",
    "setup.title": "قبل ما نبدأ: اسم اللاعبين",
    "setup.note": "كل لاعب بيلعب بورد لوحده: ١٢ كارت، ١٠٠٠ نقطة، ٤ فتحات، ٥ كراسي. الاسمين بيظهروا في كل لوحة نتائج. لو سيبت الاسم فاضي، هنكتب \"اللاعب ١\" و\"اللاعب ٢\".",
    "setup.you": "اسم اللاعب الأول", "setup.co": "اسم اللاعب التاني", "setup.start": "يلا نبدأ",
    "player.1": "اللاعب ١", "player.2": "اللاعب ٢",
    "match.turn": "الدور", "hud.turn": "بيلعب دلوقتي",
    "btn.nextturn": "دور اللاعب التاني", "btn.final": "النتيجة النهائية",
    "match.tie.name": "تعادل", "match.tie.line": "تعادل — مفيش فايز",
    "win.label": "الماتش خلص", "win.close": "شوف الكروت",
    "team.label": "الفريق", "team.site": "الموقع واللعبة: يوسف حمدي ومحمود بدران",
    "res.random": "تخمين عشوائي في الجولة دي ≈ {e} من {s} ({c} فائز من {n})",
    "res.msg": "الموديل شاف <b>بيانات الـ{n} كلهم مرة واحدة</b>، وكان معاك <b>{k} كروت بس</b>. ده الفرق الحقيقي: مش إنه أذكى، هو بيقرا اللي مش متاح لك. وفي الجولة دي جاب <b>{h} من {s}</b>. قوي، بس مش مثالي: الـAUC بتاعه {auc} مش 1.000، يعني بيدخل غلط أحياناً.",
    "res.msg.win": "الموديل شاف <b>بيانات الـ{n} كلهم مرة واحدة</b>، وكان معاك <b>{k} كروت بس</b> — وفي الجولة دي كسبته: هو {h} من {s}، وإنتم أكتر. الفرق مش إنه أذكى، هو بيقرا اللي مش متاح لك.",

    "ph.missing": "مفيش بيانات طلبة في الملف لسه."
  },

  en: {
    "brand": "Who finishes?",
    "nav.start": "Start", "nav.data": "1 · The data", "nav.who": "2 · Who finishes",
    "nav.models": "3 · The models", "nav.game": "4 · Your team", "nav.close": "Close",
    "ctrl.theme": "Theme", "ctrl.lang": "AR",

    "hero.kicker": "Big Data Analytics · PySpark",
    "hero.h1a": "641,000 enrolled.",
    "hero.h1b": "Only 17,000 finished.",
    "hero.h1c": "Who are they?",
    "hero.sub": "HarvardX and MITx data: every row is one student in one course. This site tells what the data says about that question, and at the end you play it yourself against the model.",
    "hero.k1": "registrations", "hero.k2": "distinct students", "hero.k3": "certificates earned", "hero.k4": "certification rate",
    "hero.dotnote": "Each square = 100 registrations · <b>only 3</b> reached a certificate",
    "hero.scroll": "Scroll: four stations, then the game",

    "data.kicker": "Station 1 · The data",
    "data.h2": "What is one row?",
    "data.lead": "One row = <b>one student in one course run</b>. Not a student, not a course: both together. That is why the same student can appear ten times, once per course.",
    "data.cols": "22 columns",
    "data.rowfoot": "Amber fields happen after the course starts",
    "fact.rows": "rows", "fact.students": "students", "fact.cols": "columns", "fact.courses": "courses",
    "fact.runs": "course runs", "fact.period": "period",
    "funnel.title": "The funnel: registration to certificate",
    "funnel.note": "Out of every 100 registrations, fewer than 3 earned a certificate. That is not failure; it is how open courses work.",

    "who.kicker": "Station 2 · Who finishes",
    "who.h2": "What did the ones who finished do differently?",
    "who.lead": "We compared medians between students who certified and students who did not. The median is not the average: it is the middle value, so a few heavy users cannot distort it.",
    "who.verdict": "The gap is not small, it is <b>tens of times</b>. Those who certified came back dozens of times, opened chapters, watched videos. The rest signed up and left.",

    "models.kicker": "Station 3 · The models",
    "models.h2": "Predicting with two kinds of information",
    "models.lead": "We ran the same model twice: once with <b>registration data only</b>, once with the student's behaviour <b>during the course</b>. The gap between the two results is the whole project.",
    "models.honestT": "Said plainly, before anyone asks",
    "models.honestP": "The strong model sees behaviour that happened <b>during</b> the course, so it describes the outcome more than it predicts it. The weak model is what you can know <b>before</b> the course starts. Both numbers are real, and the gap between them says: registration alone tells you nothing; what someone did is what tells you.",

    "game.kicker": "Station 4 · The game",
    "game.h2": "Two boards, three players, one model",
    "game.lead": "Two boards of 12 real students from the test split. Player 1 takes the first board, player 2 takes a different one — no card is shared between them. Each board on its own: <b>1,000 points</b>, opening an engagement file costs <b>250</b>, so <b>4 opens</b>, and <b>5 seats</b>. The model plays both boards and reads <b>all 12 at once</b>, while you get only 4 looks — that gap is the whole project. Highest total wins.",
    "hud.points": "points", "hud.opens": "cards opened",
    "team.you": "You", "team.guest": "Guest", "team.model": "Model",
    "btn.lock": "Lock the teams", "btn.locked": "Teams locked", "btn.new": "New round",

    "close.t1": "What matters is <em>not who they are</em>.",
    "close.t2": "What matters is <span class=\"hl\">what they did</span>.",
    "close.name": "Youssef Hamdy Mekhael",
    "close.course": "Big Data Analytics · Spark RDD & DataFrames",
    "close.dataset": "HarvardX / MITx person-course dataset · 2012–2013",
    "close.src": "HarvardX-MITx person-course academic year 2013 de-identified dataset · 641,138 rows · 22 columns",
    "close.tiny": "Every number comes from the notebook: PySpark on the full data, with the code as the proof under each one.",

    "ph.models": "Provisional numbers — updated with the final notebook run",
    "ph.pool": "Sample cards — replaced by real students from the test split",
    "card.loe": "Education", "card.born": "Born", "card.days": "Active days", "card.chapters": "Chapters",
    "card.videos": "Video plays", "card.events": "Events",
    "card.open": "Open · 250", "card.cert": "Certified ✓", "card.nocert": "No certificate",
    "model.auc": "AUC · certificate", "model.r2": "Grade (R²)", "model.feats": "Features",
    "res.you": "You", "res.guest": "Guest", "res.model": "Model",
    "res.hits": "certificates in your team", "res.left": "left", "res.pts": "pts", "res.cards": "cards", "res.noreveal": "no reveals",
    "res.legend": "Amber = player|Purple = model|✓ = really certified|all cards from the test split",
    "match.round": "Round", "match.target": "first to 10",
    "match.win.guest": "The guest team wins the match", "match.win.model": "The model wins the match", "match.win.line": "{n} wins the match",
    "match.final": "Three scores from two different boards — 12 cards each, all from the test split, no card shared",
    "match.newmatch": "New match", "match.tie": "Level — one more round decides it",
    "setup.title": "Before we start: name the players",
    "setup.note": "Each player gets their own board: 12 cards, 1,000 points, 4 opens, 5 seats. Both names show on every scoreboard. Leave a name blank and we use \"Player 1\" and \"Player 2\".",
    "setup.you": "First player's name", "setup.co": "Second player's name", "setup.start": "Start the match",
    "player.1": "Player 1", "player.2": "Player 2",
    "match.turn": "Turn", "hud.turn": "playing now",
    "btn.nextturn": "Second player's turn", "btn.final": "Final score",
    "match.tie.name": "Level", "match.tie.line": "Level — no winner",
    "win.label": "Match over", "win.close": "Back to the board",
    "team.label": "Team", "team.site": "Site and game: Youssef Hamdy and Mahmoud Badran",
    "res.random": "Random guessing this round ≈ {e} of {s} ({c} certified of {n})",
    "res.msg": "The model read <b>all {n} students at once</b>; you had <b>only {k} looks</b>. That is the real gap: not that it is smarter, it reads what you cannot. This round it scored <b>{h} of {s}</b>. Strong, not perfect: its AUC is {auc}, not 1.000, so it still gets some wrong.",
    "res.msg.win": "The model read <b>all {n} students at once</b>; you had <b>only {k} looks</b> — and you still beat it this round: {h} of {s}. The gap is not intelligence, it is access.",

    "ph.missing": "No student data in the file yet."
  }
};

window.LANG = 'ar';

window.t = function (key, vars) {
  const dict = window.I18N[window.LANG] || window.I18N.ar;
  let s = dict[key];
  if (s == null) s = (window.I18N.ar[key] || key);
  if (vars) Object.keys(vars).forEach(k => { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
  return s;
};

window.applyLang = function (lang) {
  window.LANG = lang;
  const html = document.documentElement;
  html.setAttribute('lang', lang);
  html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key === 'close.name' && lang === 'en') el.setAttribute('dir', 'ltr');
    el.innerHTML = t(key);
  });
  const lbl = document.getElementById('langLbl');
  if (lbl) lbl.textContent = lang === 'ar' ? 'EN' : 'AR';
  try { localStorage.setItem('bd_lang', lang); } catch (e) {}
  if (window.__rerender) window.__rerender();
};

window.applyTheme = function (theme) {
  document.documentElement.setAttribute('data-theme', theme);
  /* الأيقونة بتتبدل بالـCSS حسب data-theme */
  try { localStorage.setItem('bd_theme', theme); } catch (e) {}
};

window.__bootPrefs = function () {
  let lang = 'ar', theme = 'dark';
  try {
    lang = localStorage.getItem('bd_lang') || 'ar';
    theme = localStorage.getItem('bd_theme') || 'dark';
  } catch (e) {}
  window.applyTheme(theme);
  window.applyLang(lang);
};
