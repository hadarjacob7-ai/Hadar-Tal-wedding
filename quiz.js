/* ===== שאלון "כמה אתם מכירים את הזוג?" ===== */

/*
 * שמירת תוצאות:
 * כל תוצאה מודפסת לקונסול, ונשלחת לגיליון (QUIZ_SAVE = true).
 * כדי לשמור לגיליון הגוגל של האתר (לשונית "שאלון"):
 *   1. מעדכנים את הסקריפט ב-Google Apps Script לגרסה שב-apps-script/Code.gs
 *      ופורסים גרסה חדשה (פריסה > ניהול פריסות > עריכה > גרסה חדשה).
 *   2. משנים כאן ל-true.
 * השליחה משתמשת באותה כתובת של העלאת התמונות: CONFIG.SCRIPT_URL ב-app.js.
 */
const QUIZ_SAVE = true; // the old script answers "unknown type" and nothing breaks

// ru.options באותו סדר כמו options: התשובה הנכונה (correct) היא לפי המיקום
const QUESTIONS = [
  { about:'groom',
    q:'מי מהזוג יאחר ללא שום חשש מצפון — ואפילו לא יתנצל?',
    options:[
      'הדר — כי "עוד רגע" זה מושג יחסי',
      'טל — שמצהיר "אני ממש יוצא!" כשהוא עדיין עם מגבת',
      'שניהם, ואת האשמה יטילו על הפקקים (או על החתול)',
      'אף אחד — הם מגיעים עשר דקות מוקדם ומחכים בחוץ כמו שומרי ראש'],
    correct:1,
    quip:'טל. "ממש יוצא" = המגבת עוד לא נפרדה ממנו.',
    ru:{
      q:'Кто из пары опоздает без малейших угрызений совести — и даже не извинится?',
      options:[
        'Хадар: «ещё минутку» — понятие относительное',
        'Таль — объявляет «я уже выхожу!», стоя в одном полотенце',
        'Оба, а свалят всё на пробки (или на кота)',
        'Никто — они приезжают на десять минут раньше и ждут снаружи, как телохранители'] } },

  { about:'both',
    q:'מה המכשול הכי גדול בשגרה הזוגית שלהם?',
    options:[
      'מה מזמינים לאכול ב-21:30 בלילה',
      'המזגן: חם מדי? קר מדי? מי נגע בו?!',
      'מי קם להביא את השלט / המטען',
      'למצוא סרט ששניהם מסכימים לראות'],
    correct:3,
    quip:'הסרט: 40 דקות גלילה, סרט אחד שנבחר, ושניהם כבר חצי ישנים.',
    ru:{
      q:'Что самое трудное в их совместных буднях?',
      options:[
        'Решить, какую еду заказать в 21:30',
        'Кондиционер: слишком жарко? Слишком холодно? Кто его трогал?!',
        'Кому вставать за пультом или зарядкой',
        'Найти фильм, который согласны смотреть оба'] } },

  { about:'both',
    q:'איך נראה טיול זוגי בחו"ל אצלם?',
    options:[
      'הדר מזמינה טיסה, מלון, מסעדות והצגות, בונה אקסל לפי שעות, וטל הולך אחריה ומחייך',
      'טל מזמין טיסה ומלון, והדר אחראית על אוכל, תרבות והוואי',
      'טל משכנע שתכנן הכל מא\' עד ת\', בפועל מאלתר תוך כדי הליכה, והדר זורמת כי בטוחה שהכל מתוכנן כבר',
      'שניהם מתעקשים ש"הפעם נזרום", ותוך שעה מחפשים בתי קפה בגוגל מפס'],
    correct:2,
    quip:'התכנון: אפס. הצילומים: מעולים. הווייב: מושלם.',
    ru:{
      q:'Как выглядит их совместная поездка за границу?',
      options:[
        'Хадар бронирует рейс, отель, рестораны и спектакли, составляет почасовой план в Excel, а Таль идёт за ней и улыбается',
        'Таль бронирует рейс и отель, а Хадар отвечает за еду, культуру и развлечения',
        'Таль уверяет, что спланировал всё от А до Я, на деле импровизирует на ходу, а Хадар спокойна: она уверена, что всё уже продумано',
        'Оба твердят: «В этот раз без планов!», а через час ищут кафе в Google Maps'] } },

  { about:'groom',
    q:'מי מהם ייכנס לחנות "רק להסתכל" ויצא עם שקית ביד?',
    options:[
      'החתן — וטוען שהוא "בדיוק היה צריך את זה"',
      'הכלה — אבל זה היה במבצע, אז בעצם חסכה',
      'שניהם, ואז יוצאים עם רגשות אשמה',
      'אף אחד — מתלבטים שעה ויוצאים בידיים ריקות'],
    correct:0,
    quip:'טל, ועם נימוק משפטי מלא למה זה היה הכרחי.',
    ru:{
      q:'Кто из них зайдёт в магазин «только посмотреть», а выйдет с пакетом в руках?',
      options:[
        'Жених — и заявит, что «ему как раз это и было нужно»',
        'Невеста — но это было по акции, так что она, считай, сэкономила',
        'Оба, а потом выходят с чувством вины',
        'Никто — час сомневаются и уходят с пустыми руками'] } },

  { about:'bride',
    q:'מי קם ראשון כשהשעון המעורר מצלצל?',
    options:[
      'החתן — קופץ מהמיטה לפני שהצלצול הראשון נגמר',
      'הכלה — אחרי 3 נודניקים ומשא ומתן קצר עם המציאות',
      'תלוי מי הראשון שמתעורר מהשעון של השני',
      'שניהם ישנים שנת ישרים עד שהטלפון מתייאש ומפסיק לצלצל'],
    correct:1,
    quip:'הדר. נודניק מספר 3 הוא כבר "בעצם רק מדיטציה".',
    ru:{
      q:'Кто встаёт первым, когда звонит будильник?',
      options:[
        'Жених — вскакивает с кровати, не дослушав первый звонок',
        'Невеста — после трёх «ещё пять минут» и коротких переговоров с реальностью',
        'Смотря кто первым проснётся от чужого будильника',
        'Оба спят сном праведников, пока телефон не отчается и не замолчит'] } },

  { about:'groom',
    q:'ביום חמישי בלילה מגיעה הצעה: "הולכים לצ\'ונט?" — מי ישמע את זה ויתעורר לחיים?',
    options:[
      'טל — מחכה עד אחרי חצות, ורק אז יוצא',
      'הדר — כבר בדרך לבני ברק לפני שסיימת את המשפט',
      'אף אחד — שניהם כבר בפיג\'מה והמלצר מחכה לבד'],
    correct:0,
    quip:'טל. הצ\'ונט אצלו מתחיל כשכל השאר כבר חולמים.',
    ru:{
      q:'Четверг, поздний вечер, и тут предлагают: «Едем есть чолнт?» Кто сразу оживёт?',
      options:[
        'Таль — дождётся, пока перевалит за полночь, и только тогда выйдет',
        'Хадар — она уже на пути в Бней-Брак, пока вы договариваете фразу',
        'Никто — оба уже в пижамах, а официант ждёт в одиночестве'] } },

  { about:'bride',
    q:'מי מהם מתפקד הכי טוב בשעת לילה מאוחרת — עבודה, לימודים או סידור הבית?',
    options:[
      'טל — הכי עירני אחרי 8 בערב',
      'הדר — חצות זה השיא שלה',
      'אף אחד — כולם רק על קפה ותקווה'],
    correct:1,
    quip:'הדר. בחצות היא בשיא, והבית הכי מסודר.',
    ru:{
      q:'Кто из них лучше всего справляется с делами поздно ночью — будь то работа, учёба или уборка?',
      options:[
        'Таль — бодрее всего он после восьми вечера',
        'Хадар: полночь — её звёздный час',
        'Никто — оба держатся только на кофе и надежде'] } },

  { about:'bride',
    q:'יום סגרירי, בית שלם ומלא זמן פנוי. מה סביר שיקרה?',
    options:[
      'הדר תאפה עוד עוגת שקדים או עוגיות בריאות',
      'טל ישנס מתניים ויעשה כביסה',
      'שניהם ירבצו בספה עד שיגיע הזמן להכין אוכל'],
    correct:0,
    quip:'הדר והתנור. הכביסה תחכה, העוגה לא.',
    ru:{
      q:'Дождливый, промозглый день, весь дом в их распоряжении и полно свободного времени. Что, скорее всего, произойдёт?',
      options:[
        'Хадар испечёт очередной миндальный пирог или полезное печенье',
        'Таль засучит рукава и займётся стиркой',
        'Оба проваляются на диване, пока не придёт время готовить'] } },

  { about:'groom',
    q:'מי ירצה לרדת לים בכל מצב — כולל גשם וסופה?',
    options:[
      'אף אחד — שניהם שונאים ים',
      'טל — אבל רק אחרי 16:00',
      'הדר — מצוידת במטרייה ובמגפיים טובים'],
    correct:1,
    quip:'טל, ורק כשהשמש כבר מתחילה להתקפל.',
    ru:{
      q:'Кто захочет на море при любых обстоятельствах — даже в дождь и бурю?',
      options:[
        'Никто — оба терпеть не могут море',
        'Таль — но только после 16:00',
        'Хадар — с зонтом и в хороших резиновых сапогах'] } },

  { about:'bride',
    q:'מי מהם ימצא את עצמו מתכנן מזכרת מושקעת או ברכה יצירתית, כי "ככה זה יותר אישי"?',
    options:[
      'טל — הוא בונה אפליקציה שעושה את זה אוטומטית',
      'הדר — שאוהבת כל סוג של יצירה',
      'שניהם — קונים כרטיס ברכה בתחנת דלק בדרך לאירוע'],
    correct:1,
    quip:'הדר. מספרית: הכי הרבה דבק פלא בבית.',
    ru:{
      q:'Кто из них вдруг начнёт придумывать особенный подарок на память или оригинальное поздравление, потому что «так душевнее»?',
      options:[
        'Таль — он напишет приложение, которое сделает это автоматически',
        'Хадар — она обожает любое творчество',
        'Оба — купят открытку на заправке по дороге на праздник'] } },

  { about:'bride',
    q:'על מה הם חופרים אחד לשני הכי הרבה?',
    options:[
      'הדר — שטל יראה איתה סרטי דיסני',
      'טל — שהדר תנגן לו',
      'שניהם, אחד לשני — שמישהו כבר יסדר את המחסן'],
    correct:0,
    quip:'הדר. עוד סרט אחד של דיסני, ושניהם זוכרים את כל השירים.',
    ru:{
      q:'С чем они чаще всего пристают друг к другу?',
      options:[
        'Хадар — чтобы Таль смотрел с ней диснеевские фильмы',
        'Таль — чтобы Хадар ему сыграла',
        'Оба, друг к другу — чтобы кто-нибудь наконец разобрал кладовку'] } },

  { about:'groom',
    q:'מתי טל ינגן להדר?',
    options:[
      'סתם באקראי, כשמתחשק לו',
      'כשכל הכוכבים יסתדרו בשורה',
      'כשהיא תפנה להם ערב ותבקש שירים ספציפיים ממש'],
    correct:2,
    quip:'טל הוא לא ג\'וקבוקס אקראי: אחרי בקשה מסודרת הוא מופיע.',
    ru:{
      q:'Когда Таль сыграет для Хадар?',
      options:[
        'Просто так, когда ему захочется',
        'Когда на небе сойдутся все звёзды',
        'Когда она освободит для них вечер и попросит совершенно конкретные песни'] } },

  { about:'both',
    q:'את מי החתול (צ\'יפ) אוהב יותר?',
    options:[
      'את טל — למרות שכל שבוע הוא מנסה לשנות לו את השם',
      'את הדר — כי היא הבעלים המקוריים, וצ\'יפ הולך אחריה כמו ברווזון',
      'אף אחד לא מנצח: הוא ישן באמצע בדיוק כדי לא להעליב אף אחד'],
    correct:2,
    quip:'צ\'יפ: דיפלומט ברמה בינלאומית.',
    ru:{
      q:'Кого больше любит кот (Чип)?',
      options:[
        'Таля — хотя тот каждую неделю пытается сменить ему имя',
        'Хадар — она его первая хозяйка, и Чип ходит за ней хвостиком, как утёнок',
        'Ничья: он спит ровно посередине, чтобы никого не обидеть'] } }
];

const SIDES = ['bride', 'groom', 'both']; // the names are in i18n.js
const MAX_PER_SIDE = QUESTIONS.filter(q => q.about !== 'bride').length; // 8 (same for bride)

// scoring – pure, so it can be checked on its own
function quizScore(answers) { // answers: array of booleans, one per question
  let groomScore = 0, brideScore = 0, totalCorrect = 0;
  answers.forEach((ok, i) => {
    if (!ok) return;
    totalCorrect++;
    const a = QUESTIONS[i].about;
    if (a === 'groom' || a === 'both') groomScore++;
    if (a === 'bride' || a === 'both') brideScore++;
  });
  const team = groomScore > brideScore ? 'groom' : brideScore > groomScore ? 'bride' : 'tie';
  return { groomScore, brideScore, totalCorrect, team };
}

function quizVerdict(r) {
  if (r.team === 'groom') return { title: 'TEAM GROOM 🤵', text: T('vGroom') };
  if (r.team === 'bride') return { title: 'TEAM BRIDE 👰', text: T('vBride') };
  if (r.totalCorrect === 0) return { title: T('vZero'), text: '' };
  return { title: T('vTieTitle'), text: T('vTie') };
}

function saveQuizResult(result) {
  console.log('quiz result', result);
  // חיבור לשמירה: ראו הערה בראש הקובץ
  if (!QUIZ_SAVE || typeof CONFIG === 'undefined' || !CONFIG.SCRIPT_URL) return;
  fetch(CONFIG.SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ type: 'quiz', ...result }) }).catch(() => {});
}

{
  const $ = id => document.getElementById(id);
  const dlg = $('dQuiz'), body = $('qzBody');
  let st;

  const reset = again => { st = { name: '', side: '', i: 0, answers: [], again: !!again }; show(askLang); };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  // every screen can be drawn again from st, so the quiz follows a language switch in the middle
  const show = screen => { st.screen = screen; screen(); };
  document.addEventListener('langchange', () => { if (st) st.screen(); });

  function askLang() {
    body.innerHTML = `
      <div class="qz-lang">
        <h3 lang="he" dir="rtl">באיזו שפה תרצו לשחק?</h3>
        <h3 lang="ru" dir="ltr">На каком языке хотите играть?</h3>
        <button type="button" class="qz-side" lang="he" dir="rtl">עברית</button>
        <button type="button" class="qz-side" lang="ru" dir="ltr">Русский</button>
      </div>`;
    body.querySelectorAll('button').forEach(b => b.onclick = () => { st.screen = start; setLang(b.lang); });
  }

  function start() {
    body.innerHTML = `
      <h3>${T('qzTitle')}</h3>
      <p>${T('qzIntro', { n: QUESTIONS.length })}</p>
      <label>${T('qzName')}<input id="qzName" autocomplete="name" maxlength="40"></label>
      <div class="qz-lbl">${T('qzSide')}</div>
      <div class="qz-sides">${SIDES.map(k => `<button type="button" class="qz-side" data-side="${k}" aria-pressed="${k === st.side}">${T(k)}</button>`).join('')}</div>
      <button type="button" class="qz-go" id="qzStart" disabled>${T('qzStart')}</button>`;
    const name = $('qzName'), go = $('qzStart');
    // first round only: prefill the name the guest typed for photo uploads
    try { name.value = st.name || (st.again ? '' : (localStorage.getItem('guestName') || '')); } catch { name.value = st.name; }
    const check = () => { st.name = name.value.trim(); go.disabled = !(st.name && st.side); };
    name.addEventListener('input', check);
    body.querySelectorAll('.qz-side').forEach(b => b.onclick = () => {
      st.side = b.dataset.side;
      body.querySelectorAll('.qz-side').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      check();
    });
    go.onclick = () => { if (!go.disabled) show(question); };
    check();
  }

  function question() {
    const Q = QUESTIONS[st.i], n = QUESTIONS.length, text = LANG === 'ru' ? Q.ru : Q;
    if (!st.order) st.order = shuffle(Q.options.map((t, k) => k));
    body.innerHTML = `
      <div class="qz-prog"><span>${T('qzProg', { i: st.i + 1, n })}</span><div class="qz-bar"><i style="width:${(st.i + 1) / n * 100}%"></i></div></div>
      <h3 class="qz-q">${esc(text.q)}</h3>
      <div class="qz-opts">${st.order.map(k => `<button type="button" class="qz-opt" data-k="${k}">${esc(text.options[k])}</button>`).join('')}</div>
      <button type="button" class="qz-go" id="qzNext" hidden>${T(st.i + 1 < n ? 'qzNext' : 'qzFinish')}</button>`;
    const mark = () => {
      body.querySelectorAll('.qz-opt').forEach(x => {
        x.disabled = true;
        if (+x.dataset.k === Q.correct) x.classList.add('ok');
        else if (+x.dataset.k === st.picked) x.classList.add('no');
      });
      $('qzNext').hidden = false;
    };
    body.querySelectorAll('.qz-opt').forEach(b => b.onclick = () => {
      if (st.answers.length > st.i) return; // no changing answers
      st.picked = +b.dataset.k;
      st.answers.push(st.picked === Q.correct);
      mark(); $('qzNext').focus();
    });
    $('qzNext').onclick = () => { st.i++; st.order = null; show(st.i < n ? question : result); };
    if (st.answers.length > st.i) mark();
    body.scrollTop = 0;
  }

  function result() {
    const r = quizScore(st.answers), v = quizVerdict(r);
    const bar = (label, score) => `<div class="qz-row"><b>${label}</b><div class="qz-bar"><i style="width:${score / MAX_PER_SIDE * 100}%"></i></div><span>${score}/${MAX_PER_SIDE}</span></div>`;
    body.innerHTML = `
      <div class="qz-res">
        <h3>${v.title}</h3>
        <p class="qz-who">${esc(st.name)} · ${T(st.side)}</p>
        ${v.text ? `<p>${v.text}</p>` : ''}
        ${bar(T('qzTal'), r.groomScore)}
        ${bar(T('qzHadar'), r.brideScore)}
        <p class="qz-total">${T('qzTotal', { k: r.totalCorrect, n: QUESTIONS.length })}</p>
        <button type="button" class="qz-go" id="qzAgain">${T('qzAgain')}</button>
      </div>`;
    $('qzAgain').onclick = () => reset(true);
    if (st.saved) return; // drawn again after a language switch
    st.saved = true;
    saveQuizResult({ name: st.name, guestSide: st.side, ...r, timestamp: new Date().toISOString() });
  }

  $('bQuiz').onclick = () => { if (!st) reset(false); dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''); };
  $('qzClose').onclick = () => dlg.close ? dlg.close() : dlg.removeAttribute('open');
}
