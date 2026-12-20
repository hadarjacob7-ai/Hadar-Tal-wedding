/* ===== שאלון "כמה אתם מכירים את הזוג?" ===== */

/*
 * שמירת תוצאות:
 * כרגע כל תוצאה מודפסת לקונסול בלבד (QUIZ_SAVE = false).
 * כדי לשמור לגיליון הגוגל של האתר (לשונית "שאלון"):
 *   1. מעדכנים את הסקריפט ב-Google Apps Script לגרסה שב-apps-script/Code.gs
 *      ופורסים גרסה חדשה (פריסה > ניהול פריסות > עריכה > גרסה חדשה).
 *   2. משנים כאן ל-true.
 * השליחה משתמשת באותה כתובת של העלאת התמונות: CONFIG.SCRIPT_URL ב-app.js.
 */
const QUIZ_SAVE = false;

const QUESTIONS = [
  { about:'groom',
    q:'מי מהזוג יאחר ללא שום חשש מצפון — ואפילו לא יתנצל?',
    options:[
      'הדר — כי "עוד רגע" זה מושג יחסי',
      'טל — שמצהיר "אני ממש יוצא!" כשהוא עדיין עם מגבת',
      'שניהם, ואת האשמה יטילו על הפקקים (או על החתול)',
      'אף אחד — הם מגיעים עשר דקות מוקדם ומחכים בחוץ כמו שומרי ראש'],
    correct:1,
    quip:'טל. "ממש יוצא" = המגבת עוד לא נפרדה ממנו.' },

  { about:'both',
    q:'מה המכשול הכי גדול בשגרה הזוגית שלהם?',
    options:[
      'מה מזמינים לאכול ב-21:30 בלילה',
      'המזגן: חם מדי? קר מדי? מי נגע בו?!',
      'מי קם להביא את השלט / המטען',
      'למצוא סרט ששניהם מסכימים לראות'],
    correct:3,
    quip:'הסרט: 40 דקות גלילה, סרט אחד שנבחר, ושניהם כבר חצי ישנים.' },

  { about:'both',
    q:'איך נראה טיול זוגי בחו"ל אצלם?',
    options:[
      'הדר מזמינה טיסה, מלון, מסעדות והצגות, בונה אקסל לפי שעות, וטל הולך אחריה ומחייך',
      'טל מזמין טיסה ומלון, והדר אחראית על אוכל, תרבות והוואי',
      'טל משכנע שתכנן הכל מא\' עד ת\', בפועל מאלתר תוך כדי הליכה, והדר שונאת לתכנן ונהנית בעיקר לצלם',
      'שניהם מתעקשים ש"הפעם נזרום", ותוך שעה מחפשים בתי קפה בגוגל מפס'],
    correct:2,
    quip:'התכנון: אפס. הצילומים: מעולים. הווייב: מושלם.' },

  { about:'groom',
    q:'מי מהם ייכנס לחנות "רק להסתכל" ויצא עם שקית ביד?',
    options:[
      'החתן — וטוען שהוא "בדיוק היה צריך את זה"',
      'הכלה — אבל זה היה במבצע, אז בעצם חסכה',
      'שניהם, ואז יוצאים עם רגשות אשמה',
      'אף אחד — מתלבטים שעה ויוצאים בידיים ריקות'],
    correct:0,
    quip:'טל, ועם נימוק משפטי מלא למה זה היה הכרחי.' },

  { about:'bride',
    q:'מי קם ראשון כשהשעון המעורר מצלצל?',
    options:[
      'החתן — קופץ מהמיטה לפני שהצלצול הראשון נגמר',
      'הכלה — אחרי 3 נודניקים ומשא ומתן קצר עם המציאות',
      'תלוי מי הראשון שמתעורר מהשעון של השני',
      'שניהם ישנים שנת ישרים עד שהטלפון מתייאש ומפסיק לצלצל'],
    correct:1,
    quip:'הדר. נודניק מספר 3 הוא כבר "בעצם רק מדיטציה".' },

  { about:'groom',
    q:'ביום חמישי בלילה מגיעה הצעה: "הולכים לצ\'ונט?" — מי ישמע את זה ויתעורר לחיים?',
    options:[
      'טל — מחכה עד אחרי חצות, ורק אז יוצא',
      'הדר — כבר בדרך לבני ברק לפני שסיימת את המשפט',
      'אף אחד — שניהם כבר בפיג\'מה והמלצר מחכה לבד'],
    correct:0,
    quip:'טל. הצ\'ונט אצלו מתחיל כשכל השאר כבר חולמים.' },

  { about:'bride',
    q:'מי מהם מתפקד הכי טוב בשעת לילה מאוחרת — עבודה, לימודים או סידור הבית?',
    options:[
      'טל — הכי עירני אחרי 8 בערב',
      'הדר — חצות זה השיא שלה',
      'אף אחד — כולם רק על קפה ותקווה'],
    correct:1,
    quip:'הדר. בחצות היא בשיא, והבית הכי מסודר.' },

  { about:'bride',
    q:'יום סגרירי, בית שלם ומלא זמן פנוי. מה סביר שיקרה?',
    options:[
      'הדר תאפה עוד עוגת שקדים או עוגיות בריאות',
      'טל ישנס מתניים ויעשה כביסה',
      'שניהם ירבצו בספה עד שיגיע הזמן להכין אוכל'],
    correct:0,
    quip:'הדר והתנור. הכביסה תחכה, העוגה לא.' },

  { about:'groom',
    q:'מי ירצה לרדת לים בכל מצב — כולל גשם וסופה?',
    options:[
      'אף אחד — שניהם שונאים ים',
      'טל — אבל רק אחרי 16:00',
      'הדר — מצוידת במטרייה ובמגפיים טובים'],
    correct:1,
    quip:'טל, ורק כשהשמש כבר מתחילה להתקפל.' },

  { about:'bride',
    q:'מי מהם ימצא את עצמו מתכנן מזכרת מושקעת או ברכה יצירתית, כי "ככה זה יותר אישי"?',
    options:[
      'טל — הוא בונה אפליקציה שעושה את זה אוטומטית',
      'הכלה — שאוהבת כל סוג של יצירה',
      'שניהם — קונים כרטיס ברכה בתחנת דלק בדרך לאירוע'],
    correct:1,
    quip:'הדר. מספרית: הכי הרבה דבק פלא בבית.' },

  { about:'bride',
    q:'על מה הם חופרים אחד לשני הכי הרבה?',
    options:[
      'הדר — שטל יראה איתה סרטי דיסני',
      'טל — שהדר תנגן לו',
      'שניהם, אחד לשני — שמישהו כבר יסדר את המחסן'],
    correct:0,
    quip:'הדר. עוד סרט אחד של דיסני, ושניהם זוכרים את כל השירים.' },

  { about:'groom',
    q:'מתי טל ינגן להדר?',
    options:[
      'סתם באקראי, כשמתחשק לו',
      'כשכל הכוכבים יסתדרו בשורה',
      'כשהיא תפנה להם ערב ותבקש שירים ספציפיים ממש'],
    correct:2,
    quip:'טל הוא לא ג\'וקבוקס אקראי: אחרי בקשה מסודרת הוא מופיע.' },

  { about:'both',
    q:'את מי החתול (צ\'יפ) אוהב יותר?',
    options:[
      'את טל — למרות שכל שבוע הוא מנסה לשנות לו את השם',
      'את הדר — כי היא הבעלים המקוריים, וצ\'יפ הולך אחריה כמו ברווזון',
      'אף אחד לא מנצח: הוא ישן באמצע בדיוק כדי לא להעליב אף אחד'],
    correct:2,
    quip:'צ\'יפ: דיפלומט ברמה בינלאומית.' }
];

const SIDES = { bride: 'צד הכלה (הדר)', groom: 'צד החתן (טל)', both: 'שני הצדדים' };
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
  if (r.team === 'groom') return { title: 'TEAM GROOM 🤵', text: 'אתה/את מכיר/ה את טל הרבה יותר טוב. הדר שומרת על הפרצוף הכי מנומס שלה.' };
  if (r.team === 'bride') return { title: 'TEAM BRIDE 👰', text: 'אתה/את מכיר/ה את הדר הרבה יותר טוב. טל מחייך ומעמיד פנים שזה לא פגע.' };
  return { title: 'אתם כנראה גרים להם בסלון 🛋️',
    text: r.totalCorrect === 0 ? 'אפס תשובות נכונות. בטוח שהוזמנת לחתונה הנכונה?' : 'מכיר/ה את שניהם בדיוק באותה מידה. מישהו שיחזיר להם את המפתח.' };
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

  const reset = again => { st = { name: '', side: '', i: 0, answers: [], again: !!again }; start(); };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

  function start() {
    body.innerHTML = `
      <h3>כמה אתם מכירים את הזוג?</h3>
      <p>13 שאלות על טל והדר. בסוף נגלה לאיזה צוות אתם באמת שייכים.</p>
      <label>השם שלכם<input id="qzName" autocomplete="name" maxlength="40"></label>
      <div class="qz-lbl">מאיזה צד אתם?</div>
      <div class="qz-sides">${Object.entries(SIDES).map(([k, v]) => `<button type="button" class="qz-side" data-side="${k}" aria-pressed="false">${v}</button>`).join('')}</div>
      <button type="button" class="qz-go" id="qzStart" disabled>יאללה, מתחילים</button>`;
    const name = $('qzName'), go = $('qzStart');
    // first round only: prefill the name the guest typed for photo uploads
    try { name.value = st.again ? '' : (localStorage.getItem('guestName') || ''); } catch { name.value = ''; }
    const check = () => { st.name = name.value.trim(); go.disabled = !(st.name && st.side); };
    name.addEventListener('input', check);
    body.querySelectorAll('.qz-side').forEach(b => b.onclick = () => {
      st.side = b.dataset.side;
      body.querySelectorAll('.qz-side').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      check();
    });
    go.onclick = () => { if (!go.disabled) question(); };
    check();
  }

  function question() {
    const Q = QUESTIONS[st.i], n = QUESTIONS.length;
    const order = shuffle(Q.options.map((t, k) => k));
    body.innerHTML = `
      <div class="qz-prog"><span>שאלה ${st.i + 1} מתוך ${n}</span><div class="qz-bar"><i style="width:${(st.i + 1) / n * 100}%"></i></div></div>
      <h3 class="qz-q">${esc(Q.q)}</h3>
      <div class="qz-opts">${order.map(k => `<button type="button" class="qz-opt" data-k="${k}">${esc(Q.options[k])}</button>`).join('')}</div>
      <p class="qz-quip" id="qzQuip" aria-live="polite"></p>
      <button type="button" class="qz-go" id="qzNext" hidden>${st.i + 1 < n ? 'לשאלה הבאה' : 'לתוצאה שלי'}</button>`;
    body.querySelectorAll('.qz-opt').forEach(b => b.onclick = () => {
      if (st.answers.length > st.i) return; // no changing answers
      const k = +b.dataset.k, ok = k === Q.correct;
      st.answers.push(ok);
      body.querySelectorAll('.qz-opt').forEach(x => {
        x.disabled = true;
        if (+x.dataset.k === Q.correct) x.classList.add('ok');
      });
      if (!ok) b.classList.add('no');
      $('qzQuip').textContent = (ok ? 'נכון! ' : 'אופס. ') + Q.quip;
      const next = $('qzNext'); next.hidden = false; next.focus();
    });
    $('qzNext').onclick = () => { st.i++; st.i < n ? question() : result(); };
    body.scrollTop = 0;
  }

  function result() {
    const r = quizScore(st.answers), v = quizVerdict(r);
    const bar = (label, score) => `<div class="qz-row"><b>${label}</b><div class="qz-bar"><i style="width:${score / MAX_PER_SIDE * 100}%"></i></div><span>${score}/${MAX_PER_SIDE}</span></div>`;
    body.innerHTML = `
      <div class="qz-res">
        <h3>${v.title}</h3>
        <p class="qz-who">${esc(st.name)} · ${SIDES[st.side]}</p>
        <p>${v.text}</p>
        ${bar('טל', r.groomScore)}
        ${bar('הדר', r.brideScore)}
        <p class="qz-total">סה״כ ${r.totalCorrect} תשובות נכונות מתוך ${QUESTIONS.length}</p>
        <button type="button" class="qz-go" id="qzAgain">עוד סיבוב</button>
      </div>`;
    $('qzAgain').onclick = () => reset(true);
    saveQuizResult({ name: st.name, guestSide: st.side, ...r, timestamp: new Date().toISOString() });
  }

  $('bQuiz').onclick = () => { if (!st) reset(false); dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''); };
  $('qzClose').onclick = () => dlg.close ? dlg.close() : dlg.removeAttribute('open');
}
