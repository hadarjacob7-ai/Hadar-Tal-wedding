/* ===== הגדרות – רק את שתי השורות האלה צריך למלא ===== */
const CONFIG = {
  // כתובת ה-Web App של Google Apps Script (מסתיימת ב-/exec). ריק = מצב תצוגה.
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbySLZcIHobd1Nwqx9_ZVujf-Ck1e7snFhaJ_IvoCOqLLJc3sPRIVcOKlaCFo2GnDtCt/exec',
  // מתנות: שם, קישור, ותמונת QR (קובץ בתיקייה img). ריק = "בקרוב".
  GIFTS: [
    { name: 'פייבוקס', ru: 'PayBox', url: 'https://links.payboxapp.com/2Gh0LVoeX8b', qr: 'img/qr-paybox.png' },
    { name: 'ביט הדר', ru: 'Bit – Хадар', url: 'https://www.bitpay.co.il/app/me/31CDA927-7CA6-5CB2-104F-9951B3F1212334B2', qr: 'img/qr-bit-hadar.png' },
    { name: 'ביט טל', ru: 'Bit – Таль', url: 'https://www.bitpay.co.il/app/me/F782AE83-FEDC-3207-5297-E09B7ED13191A241', qr: 'img/qr-bit-tal.png' }
  ]};
/* ===================================================== */

{
  const $ = id => document.getElementById(id);
  const DEMO = !CONFIG.SCRIPT_URL;
  const MAX = 2400, QUALITY = 0.85, PARALLEL = 2;

  // couple photos carousel
  const pics = [
    ['hug', 'חיבוק על החוף', 'pHug'], ['ring', 'סלפי עם הטבעת', 'pRing'], ['carry', 'טל מרים את הדר', 'pCarry'],
    ['kiss', 'נשיקה על הלחי', 'pKiss'], ['sofa', 'על הספה עם זר פרחים', 'pSofa']
  ];
  const strip = $('strip');
  const pos = { hug: '62% 50%', ring: '40% 50%' };
  strip.innerHTML = pics.map(([f, a, key]) => `<figure class="pol" style="margin:0"><img src="img/${f}.jpg?v=7" alt="${a}" data-ta="alt:${key}" loading="lazy" style="object-position:${pos[f] || '50% 50%'}"></figure>`).join('');
  const step = d => {
    const cards = [...strip.children], mid = strip.getBoundingClientRect().left + strip.clientWidth / 2;
    let i = cards.findIndex(c => { const r = c.getBoundingClientRect(); return r.left <= mid && r.right >= mid; });
    if (i < 0) i = 0;
    cards[Math.max(0, Math.min(cards.length - 1, i + d))].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };
  $('next').onclick = () => step(1);
  $('prev').onclick = () => step(-1);
  strip.tabIndex = 0;
  strip.addEventListener('keydown', e => { const fwd = LANG === 'ru' ? 'ArrowRight' : 'ArrowLeft'; if (e.key === fwd) step(1); else if (/^Arrow(Left|Right)$/.test(e.key)) step(-1); });

  // gift links
  const esc = v => String(v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const gifts = () => $('gifts').innerHTML = CONFIG.GIFTS.map(g => {
    const name = LANG === 'ru' && g.ru || g.name;
    const pic = g.qr ? `<img src="${esc(g.qr)}" alt="${esc(T('qrFor', { name }))}">` : `<div class="qr">${T('qrSoon')}</div>`;
    return g.url ? `<a class="gc" href="${esc(g.url)}" target="_blank" rel="noopener">${pic}${esc(name)}<span>${T('giftTap')}</span></a>`
                 : `<div class="gc">${pic}${esc(name)}</div>`;
  }).join('');
  gifts();
  document.addEventListener('langchange', () => { gifts(); strip.scrollTo({ left: 0, behavior: 'instant' }); });

  // toast
  let tt;
  const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); };

  // remember guest name
  const store = { get: k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const guest = $('guest');
  guest.value = store.get('guestName');
  guest.addEventListener('change', () => store.set('guestName', guest.value.trim()));
  if (DEMO) $('demo').hidden = false;

  // send JSON to Apps Script (text/plain avoids CORS preflight)
  const post = (data, onProgress) => new Promise((res, rej) => {
    if (DEMO) {
      let p = 0; const iv = setInterval(() => { p += 0.2; onProgress && onProgress(Math.min(p, 1)); if (p >= 1) { clearInterval(iv); res({ ok: true }); } }, 180);
      return;
    }
    const x = new XMLHttpRequest();
    x.open('POST', CONFIG.SCRIPT_URL);
    x.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
    // no upload listeners: they would trigger a CORS preflight that Apps Script rejects
    let p = 0; const iv = onProgress && setInterval(() => { p += (0.9 - p) * 0.12; onProgress(p); }, 250);
    const stop = () => iv && clearInterval(iv);
    x.onloadend = stop;
    x.onload = () => { try { const r = JSON.parse(x.responseText); r.ok ? res(r) : rej(new Error(r.error || 'errGeneric')); } catch { rej(new Error('errAnswer')); } };
    x.onerror = () => rej(new Error('errOffline'));
    x.timeout = 120000; x.ontimeout = () => rej(new Error('errTimeout'));
    x.send(JSON.stringify(data));
  });

  // shrink image in the browser so uploads are fast at the venue
  const shrink = async file => {
    let src;
    try { src = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
    catch {
      src = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(file); });
    }
    const w = src.width, h = src.height, k = Math.min(1, MAX / Math.max(w, h));
    const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', QUALITY));
    return blob || file;
  };
  const toB64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(blob); });

  // upload queue
  const list = $('list'); let queue = [], active = 0, done = 0;
  const addFiles = files => {
    [...files].forEach(f => {
      if (!/^image\//.test(f.type) && !/\.(heic|heif|jpe?g|png|webp)$/i.test(f.name)) { toast(T('onlyPhotos')); return; }
      const li = document.createElement('li');
      const img = document.createElement('img'); img.alt = ''; img.src = URL.createObjectURL(f);
      const t = document.createElement('div'); t.className = 't'; setLive(t, () => T('waiting'));
      const bar = document.createElement('div'); bar.className = 'bar'; bar.innerHTML = '<i></i>';
      const box = document.createElement('div'); box.style.flex = '1'; box.append(t, bar);
      li.append(img, box); list.prepend(li);
      queue.push({ f, li, t, bar: bar.firstChild });
    });
    pump();
  };
  const pump = () => { while (active < PARALLEL && queue.length) run(queue.shift()); };
  const run = async job => {
    active++;
    const { f, li, t, bar } = job;
    li.className = ''; setLive(t, () => T('preparing'));
    try {
      const blob = await shrink(f).catch(() => f);
      const data = await toB64(blob);
      setLive(t, () => T('uploading'));
      let tries = 0;
      for (;;) {
        try {
          await post({ type: 'photo', name: guest.value.trim(), mime: blob.type || 'image/jpeg', data }, p => bar.style.width = (p * 100) + '%');
          break;
        } catch (e) { if (++tries >= 3) throw e; setLive(t, () => T('retrying')); await new Promise(r => setTimeout(r, 1500 * tries)); }
      }
      bar.style.width = '100%'; li.className = 'ok'; setLive(t, () => T('uploaded'));
      done++;
      setLive($('thanks'), () => T(done === 1 ? 'thanksOne' : 'thanksMany', { n: done }));
    } catch (e) {
      li.className = 'bad'; setLive(t, () => T('failed', { why: T(e.message) }));
      const b = document.createElement('button'); b.type = 'button'; setLive(b, () => T('again'));
      b.onclick = () => { b.remove(); bar.style.width = '0'; queue.push(job); pump(); };
      li.append(b);
    } finally { active--; pump(); }
  };

  $('bCam').onclick = () => $('fCam').click();
  $('bGal').onclick = () => $('fGal').click();
  for (const id of ['fCam', 'fGal']) $(id).addEventListener('change', e => { addFiles(e.target.files); e.target.value = ''; });

  // dialogs + forms
  const open = d => { d.showModal ? d.showModal() : d.setAttribute('open', ''); };
  const close = d => { d.close ? d.close() : d.removeAttribute('open'); };
  document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => close(b.closest('dialog')));
  document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) close(d); }));
  // menu: tap to zoom around the tapped point, tap again to go back
  const page = $('mPage');
  $('bMenu').onclick = () => { page.classList.remove('zoom'); open($('dMenu')); page.scrollTo(0, 0); };
  $('mImg').onclick = e => {
    const r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    page.classList.toggle('zoom');
    const n = e.target.getBoundingClientRect(), v = page.getBoundingClientRect();
    page.scrollBy({ left: n.left + fx * n.width - v.left - v.width / 2, top: n.top + fy * n.height - v.top - v.height / 2, behavior: 'instant' });
  };
  $('bWish').onclick = () => { if (!$('wName').value) $('wName').value = guest.value; open($('dWish')); };
  $('bSingle').onclick = () => { if (!$('sName').value) $('sName').value = guest.value; open($('dSingle')); };

  const hook = (formId, msgId, type, fields, okKey) => {
    const form = $(formId), msg = $(msgId);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('.send'); btn.disabled = true; msg.style.color = ''; setLive(msg, () => T('sending'));
      const data = { type }; for (const [k, id] of Object.entries(fields)) data[k] = $(id).value.trim();
      try {
        await post(data);
        setLive(msg, () => T(okKey)); form.reset();
        setTimeout(() => { close(form.closest('dialog')); setLive(msg, null); }, 1800);
      } catch (err) { msg.style.color = '#b4443a'; setLive(msg, () => T('notSent')); }
      finally { btn.disabled = false; }
    });
  };
  hook('formWish', 'wMsg', 'greeting', { name: 'wName', text: 'wText' }, 'wishSent');
  hook('formSingle', 'sMsg', 'single', { name: 'sName', phone: 'sPhone', who: 'sWho' }, 'singleSent');
}
