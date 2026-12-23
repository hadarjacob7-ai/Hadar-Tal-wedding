/* ===== שפות: עברית / רוסית =====
 * טקסט קבוע בעמוד: העברית כתובה ב-index.html, והרוסית כאן ב-RU לפי המפתח שב-data-t / data-ta.
 * טקסט שמשתנה תוך כדי שימוש (העלאות, שאלון): שתי השפות כאן ב-LIVE.
 * שאלות השאלון עצמן: שתי השפות ב-quiz.js.
 */
const RU = {
  title: 'Хадар и Таль женятся',
  langPick: 'Выбор языка',
  verse: '«И дам им одно сердце и один путь»',
  names: 'Хадар и Таль',
  wedding: 'Свадьба',
  weekday: 'Среда',
  wazeHall: 'Маршрут до зала в Waze',
  heroAlt: 'Хадар и Таль идут по пляжу, держась за руки',

  lead: 'Помогите нам поймать самые красивые моменты\u00a0– поснимайте и вы!',
  sub1: 'Каждое фото попадает прямо к нам на Google Диск.',
  sub2: 'Регистрация не нужна.',
  cam: 'Сделать фото',
  gal: 'Загрузить из галереи',
  guest: 'Кто снимает?',
  guestPh: 'Имя (по желанию)',
  demo: 'Демо-режим: фото пока не отправляются на Google Диск.',

  more: 'И ещё кое-что',
  menu: 'Меню',
  menuSub: 'чем угощаем сегодня',
  wish: 'Пожелания',
  wishSub: 'напишите нам пару слов',
  single: 'Знакомства',
  singleSub: 'а вдруг Match',
  gift: 'Подарок молодожёнам',
  giftSub: 'Удобнее отправить подарок с телефона? Отсканируйте код или нажмите',

  photosAria: 'Фотографии Хадар и Таля',
  photos: 'Немного о нас',
  quizBtn: 'Насколько хорошо вы на самом деле знаете жениха и невесту?',
  prev: 'Предыдущее фото',
  next: 'Следующее фото',
  pHug: 'Объятия на пляже',
  pRing: 'Селфи с кольцом',
  pCarry: 'Таль несёт Хадар на руках',
  pKiss: 'Поцелуй в щёку',
  pSofa: 'На диване с букетом цветов',

  info: 'Увидимся на танцполе',
  reception: 'Сбор гостей',
  huppa: 'Хупа',
  hall: 'Зал «Эден аль ха-Маим»',
  kibbutz: 'Кибуц Нир-Элияху',
  waze: 'Открыть маршрут в Waze',

  close: 'Закрыть',
  menuHint: 'Нажмите, чтобы увеличить',
  menuSrc: 'img/menu-ru.jpg',
  menuAlt: 'Свадебное меню. На столе: домашний хлеб, крем из матбухи, тарелка острых закусок, тхина с сумахом. Салаты: фаттуш, сом-там, хумус, печёный баклажан, классический «Цезарь», брюле из печени. Закуски: Bangkok (лосось), синия (мясо ягнёнка), «Мексиканец» (вегетарианское). Основные блюда: куриное бедро с заатаром, телячий стриплойн, зелёный карри (вегетарианское).',

  yourName: 'Ваше имя',
  wishTitle: 'Пожелание молодожёнам',
  wishIntro: 'Несколько слов от души. После свадьбы прочитаем каждое пожелание.',
  wishText: 'Пожелание',
  wishPh: 'Дорогие Хадар и Таль…',
  send: 'Отправить',
  cancel: 'Отмена',
  singleTitle: 'Для холостых и незамужних',
  singleIntro: 'Кто-то приглянулся? Расскажите нам: мы узнаем, свободен ли этот человек, и сообщим вам. А вдруг Match 😉',
  phone: 'Телефон',
  singleWho: 'Кого вы заметили?',
  singlePh: 'Во что одет человек, у какого стола сидит\u00a0– любая деталь, которая поможет его узнать',
  quizAria: 'Викторина: насколько хорошо вы знаете пару'
};

const LIVE = {
  // gifts
  qrFor: ['קוד QR ל{name}', 'QR-код: {name}'],
  qrSoon: ['QR יעלה בקרוב', 'QR скоро появится'],
  giftTap: ['לחצו לשליחה', 'Отправить'],
  // uploads
  onlyPhotos: ['אפשר להעלות רק תמונות', 'Можно загружать только фотографии'],
  waiting: ['ממתינה…', 'В очереди…'],
  preparing: ['מכינה…', 'Готовим…'],
  uploading: ['מעלה…', 'Загружаем…'],
  retrying: ['מנסה שוב…', 'Пробуем ещё раз…'],
  uploaded: ['הועלתה, תודה!', 'Загружено, спасибо!'],
  thanksOne: ['תמונה אחת הגיעה אלינו, תודה!', 'Получили одно фото, спасибо!'],
  thanksMany: ['{n} תמונות הגיעו אלינו, תודה!', 'Получили {n} фото, спасибо!'],
  failed: ['ההעלאה נכשלה ({why})', 'Не удалось загрузить ({why})'],
  again: ['שוב', 'Ещё раз'],
  errGeneric: ['שגיאה', 'ошибка'],
  errAnswer: ['תשובה לא תקינה', 'некорректный ответ'],
  errOffline: ['אין חיבור', 'нет связи'],
  errTimeout: ['זמן ההעלאה עבר', 'истекло время загрузки'],
  // forms
  sending: ['שולחת…', 'Отправляем…'],
  notSent: ['לא נשלח, נסו שוב בעוד רגע', 'Не отправилось, попробуйте ещё раз чуть позже'],
  wishSent: ['הברכה נשלחה, תודה! 💙', 'Пожелание отправлено, спасибо! 💙'],
  singleSent: ['קיבלנו! נבדוק ונחזור אליכם 😉', 'Получили! Всё узнаем и свяжемся с вами 😉'],
  // quiz
  qzTitle: ['כמה אתם מכירים את הזוג?', 'Насколько хорошо вы знаете пару?'],
  qzIntro: ['{n} שאלות על טל והדר. בסוף נגלה לאיזה צוות אתם באמת שייכים.', '{n} вопросов о Тале и Хадар. В конце узнаем, в чьей вы команде на самом деле.'],
  qzName: ['השם שלכם', 'Ваше имя'],
  qzSide: ['מאיזה צד אתם?', 'С чьей вы стороны?'],
  bride: ['צד הכלה (הדר)', 'Со стороны невесты (Хадар)'],
  groom: ['צד החתן (טל)', 'Со стороны жениха (Таль)'],
  both: ['שני הצדדים', 'С обеих сторон'],
  qzStart: ['יאללה, מתחילים', 'Поехали!'],
  qzProg: ['שאלה {i} מתוך {n}', 'Вопрос {i} из {n}'],
  qzNext: ['לשאלה הבאה', 'Следующий вопрос'],
  qzFinish: ['לתוצאה שלי', 'Узнать мой результат'],
  qzTal: ['טל', 'Таль'],
  qzHadar: ['הדר', 'Хадар'],
  qzTotal: ['סה״כ {k} תשובות נכונות מתוך {n}', 'Правильных ответов: {k} из {n}'],
  qzAgain: ['עוד סיבוב', 'Сыграть ещё раз'],
  vGroom: ['אתה/את מכיר/ה את טל הרבה יותר טוב. הדר שומרת על הפרצוף הכי מנומס שלה.', 'Вы знаете Таля гораздо лучше. Хадар изо всех сил сохраняет вежливое лицо.'],
  vBride: ['אתה/את מכיר/ה את הדר הרבה יותר טוב. טל מחייך ומעמיד פנים שזה לא פגע.', 'Вы знаете Хадар гораздо лучше. Таль улыбается и делает вид, что его это не задело.'],
  vZero: ['אתם בטוחים שאתם בחתונה הנכונה?', 'Вы уверены, что попали на ту свадьбу?'],
  vTieTitle: ['אתם כנראה גרים להם בסלון 🛋️', 'Похоже, вы живёте у них в гостиной 🛋️'],
  vTie: ['מכיר/ה את שניהם בדיוק באותה מידה. מישהו שיחזיר להם את המפתח.', 'Вы знаете обоих абсолютно одинаково. Кто-нибудь, верните им ключи.']
};

let LANG = 'he';

// text by key in the current language; {x} is filled from vars
const T = (key, vars) => {
  const pair = Object.prototype.hasOwnProperty.call(LIVE, key) && LIVE[key];
  const s = pair ? pair[LANG === 'ru' ? 1 : 0] : key;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => k in vars ? vars[k] : m) : s;
};

// text that must follow a later language switch: pass a function that builds it
const liveText = new Map();
const setLive = (el, make) => {
  for (const e of liveText.keys()) if (!e.isConnected) liveText.delete(e);
  if (make) { liveText.set(el, make); el.textContent = make(); }
  else { liveText.delete(el); el.textContent = ''; }
};

{
  const hebrew = new Map(); // element -> its original Hebrew text / attributes
  const attrs = el => el.dataset.ta.split(',').map(p => p.split(':'));

  self.setLang = lang => {
    LANG = lang === 'ru' ? 'ru' : 'he';
    const ru = LANG === 'ru', root = document.documentElement;
    root.lang = LANG; root.dir = ru ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-t],[data-ta]').forEach(el => {
      let he = hebrew.get(el);
      if (!he) {
        he = { t: el.textContent };
        if (el.dataset.ta) for (const [a] of attrs(el)) he[a] = el.getAttribute(a);
        hebrew.set(el, he);
      }
      if (el.dataset.t) el.textContent = ru && RU[el.dataset.t] || he.t;
      if (el.dataset.ta) for (const [a, key] of attrs(el)) el.setAttribute(a, ru && RU[key] || he[a]);
    });
    liveText.forEach((make, el) => { el.textContent = make(); });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.lang === LANG)));
    try { localStorage.setItem('lang', LANG); } catch {}
    document.dispatchEvent(new Event('langchange'));
  };

  document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.lang));
}
