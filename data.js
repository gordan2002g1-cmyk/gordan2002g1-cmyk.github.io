// Данные расписания. Обновляются организатором (через ассистента).
// Расписание строится автоматически: текущий месяц + 2 следующих.
// Прошедшие даты скрываются, с началом нового месяца добавляется следующий.
window.TENNIS = {
  updated: "11 декабря 2026",
  organizerTelegram: "Gordan777",
  monthsAhead: 3,
  venues: {
    kur: { name: "Стадион «Курьяново»", map: "https://yandex.ru/maps/?text=%D1%81%D1%82%D0%B0%D0%B4%D0%B8%D0%BE%D0%BD%20%D0%9A%D1%83%D1%80%D1%8C%D1%8F%D0%BD%D0%BE%D0%B2%D0%BE%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0" },
    t77: { name: "Tennis77, м. Окружная", map: "https://yandex.ru/maps/?text=Tennis77%20%D0%9E%D0%BA%D1%80%D1%83%D0%B6%D0%BD%D0%B0%D1%8F%20%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0" }
  },
  // Постоянные тренировки. Сплиты на сайте не показываются (учитываются только в таблице). weekday: 6 = суббота, 0 = воскресенье. players — постоянный состав.
  weekly: [
    { id: "sat-1000", weekday: 6, time: "10:00", end: "11:30", type: "Сплит", venue: "kur", capacity: 2,
      players: ["Артём", "Яна"], private: true },
    { id: "sat-1130", weekday: 6, time: "11:30", end: "13:00", type: "Группа", venue: "kur", capacity: 4,
      players: ["Юлия", "Ирина", "Илья"] },
    { id: "sat-1700", weekday: 6, time: "17:00", end: "19:00", type: "Группа", venue: "t77", capacity: 4,
      players: ["Лена", "Иван", "Даша", "Аля"] },
    { id: "sun-1900", weekday: 0, time: "19:00", end: "21:00", type: "Группа", venue: "t77", capacity: 4,
      players: ["Юлия", "Лена"] }
  ],
  // Изменения на конкретные даты:
  // "ГГГГ-ММ-ДД": { "id тренировки": { players: [...] } }      — другой состав в этот день
  // "ГГГГ-ММ-ДД": { "id тренировки": { cancelled: true, note: "..." } } — тренировки не будет
  overrides: {
    "2026-12-12": { "sat-1130": { players: ["Юлия", "Ирина", "Илья", "Никита"] } },
    "2026-12-13": { "sun-1900": { players: ["Юлия", "Лена", "Катерина"] } },
    "2026-12-19": { "sat-1700": { cancelled: true, note: "В этот день группа занимается утром в Курьяново, 10:00–11:30" } },
    "2026-12-26": { "sat-1700": { players: ["Юлия", "Лена", "Иван"] } }
  },
  // Разовые тренировки на конкретные даты:
  // { date: "ГГГГ-ММ-ДД", id: "...", time, end, type, venue, capacity, players: [] }
  extra: [
    { date: "2026-12-19", id: "sat-1000-moved", time: "10:00", end: "11:30", type: "Группа", venue: "kur", capacity: 4,
      players: ["Юлия", "Иван", "Аля"] }
  ]
};
```[cite: 12]

### Готовый `index.html` для репозитория

```html
<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GreenAce — расписание групповых тренировок по теннису</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#F5F0E6; --surface:#FFFDF8; --ink:#1F2A22; --muted:#5E665F; --line:#E3DACB;
  --court:#2E5A3B; --court-soft:#E4EDE5; --clay:#B8532F; --clay-soft:#F6E3DA; --ball:#D9E650;
  --radius:16px; --font:'Onest',system-ui,-apple-system,'Segoe UI',sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--font);background:var(--bg);color:var(--ink);font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased}
a{color:inherit}
.wrap{max-width:1060px;margin:0 auto;padding:0 20px}
header.top{background:var(--court);color:#F5F0E6;position:relative;overflow:hidden}
header.top .wrap{padding-top:28px;padding-bottom:36px;position:relative;z-index:1}
.court-lines{position:absolute;inset:0;opacity:.14;pointer-events:none}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;letter-spacing:-.01em;font-size:22px}
.brand svg{width:26px;height:26px}
h1{font-size:clamp(28px,6vw,44px);line-height:1.1;font-weight:800;margin-top:22px;letter-spacing:-.01em}
.sub{margin-top:10px;color:#D6E2D7;max-width:520px}
.stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.stat{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:8px 14px;font-size:14px;font-weight:500}
.stat b{color:var(--ball);font-weight:700}
nav.tabs{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
nav.tabs .wrap{display:flex;gap:6px;overflow-x:auto;padding-top:10px;padding-bottom:10px}
nav.tabs a{text-decoration:none;font-size:14px;font-weight:600;padding:8px 14px;border-radius:999px;white-space:nowrap;color:var(--muted)}
nav.tabs a:hover{background:var(--surface);color:var(--ink)}
section{padding:32px 0 8px}
h2{font-size:22px;font-weight:700;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
h2 small{font-size:15px;font-weight:500;color:var(--muted)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;margin-top:16px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:18px;display:flex;flex-direction:column;gap:14px}
.card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.time{font-size:26px;font-weight:800;letter-spacing:-.01em;line-height:1}
.time span{font-size:15px;font-weight:500;color:var(--muted);margin-left:4px}
.badge{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding:5px 10px;border-radius:999px;background:var(--court-soft);color:var(--court);white-space:nowrap}
.badge.split{background:var(--clay-soft);color:var(--clay)}
.venue{font-size:14px;color:var(--muted);display:flex;align-items:center;gap:6px}
.venue a{color:var(--court);font-weight:600;text-decoration:none;border-bottom:1px solid currentColor}
.seats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.seat{border-radius:10px;padding:9px 11px;font-size:14px;font-weight:600;display:flex;align-items:center;gap:8px;background:#F1ECE1}
.seat i{width:10px;height:10px;border-radius:50%;background:var(--court);flex:none}
.seat.free{background:transparent;border:1.5px dashed #BFB5A3;color:var(--muted);font-weight:500}
.seat.free i{background:var(--ball);box-shadow:0 0 0 1.5px #9FA832}
.status{font-size:14px;font-weight:600}
.status.ok{color:var(--court)} .status.full{color:var(--clay)}
.price{font-size:14px;color:var(--muted);border-top:1px solid var(--line);padding-top:12px}
.actions{display:flex;gap:8px;flex-wrap:wrap}
.btn{font:inherit;font-size:14px;font-weight:600;border-radius:10px;padding:10px 14px;cursor:pointer;border:1.5px solid transparent;transition:background .15s,border-color .15s}
.btn.primary{background:var(--court);color:#fff}
.btn.primary:hover{background:#244A30}
.btn.ghost{background:transparent;border-color:var(--line);color:var(--ink)}
.btn.ghost:hover{border-color:#BFB5A3}
.btn.clay{background:var(--clay);color:#fff}
.btn:focus-visible{outline:3px solid var(--ball);outline-offset:2px}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:20px;margin-top:16px}
.panel p+p{margin-top:8px}
.grid.one{grid-template-columns:1fr;max-width:640px}
.grid.two{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.rule{margin-top:0;display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.rule h3{font-size:18px}
.rule p+p{margin-top:0}
.hint{font-size:14px;color:var(--muted);background:#F1ECE1;border-radius:10px;padding:12px;border-left:3px solid var(--ball)}
.hint b{color:var(--ink)}
.pay{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;background:var(--court-soft);border-radius:12px;padding:14px;flex-wrap:wrap}
.pay-label{font-size:12px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.03em}
.pay-num{font-size:22px;font-weight:800;letter-spacing:.01em}
.rulenote{font-size:13px;color:var(--clay);font-weight:500}
.month{padding-top:28px}
.mtitle{font-size:26px;font-weight:800;padding-bottom:4px;border-bottom:2px solid var(--court)}
.weekend{margin-top:22px}
.wtitle{font-size:17px;font-weight:700;display:flex;align-items:center;gap:10px}
.nearb{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;background:var(--ball);color:var(--ink);padding:4px 10px;border-radius:999px}
.weekend .grid{margin-top:10px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}
.month[hidden]{display:none}
.weekend .card{padding:16px;gap:12px}
.weekend .time{font-size:22px;white-space:nowrap}
.weekend .time span{font-size:13px}
.weekend .seats{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.weekend .seat{padding:8px 9px;font-size:13px;min-width:0}
.seat{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.weekend .badge{font-size:11px;padding:4px 8px}
.mswitch{display:flex;gap:8px;margin-top:24px;flex-wrap:wrap}
.mswitch button{font:inherit;font-size:15px;font-weight:700;padding:10px 18px;border-radius:999px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}
.mswitch button[aria-pressed="true"]{background:var(--court);border-color:var(--court);color:#fff}
.dtag{font-size:13px;font-weight:600;color:var(--muted);margin-bottom:-6px}
.card.off{opacity:.65;background:transparent;border-style:dashed}
.split-cta{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;background:var(--clay-soft);border-color:#EBCBBC}
.split-cta h3{font-size:18px}
.prices{width:100%;border-collapse:collapse;font-size:15px}
.prices th,.prices td{text-align:left;padding:12px 8px;border-bottom:1px solid var(--line);vertical-align:top}
.prices th{font-size:13px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.03em}
.prices td.num{white-space:nowrap;font-weight:600}
.steps{list-style:none;display:grid;gap:12px;counter-reset:s}
.steps li{display:flex;gap:12px;align-items:flex-start;counter-increment:s}
.steps li::before{content:counter(s);flex:none;width:28px;height:28px;border-radius:50%;background:var(--court);color:#fff;font-weight:700;font-size:14px;display:grid;place-items:center}
footer{padding:36px 0 48px;color:var(--muted);font-size:13px}
/* dialog */
.overlay{position:fixed;inset:0;background:rgba(20,28,22,.5);display:none;align-items:flex-end;justify-content:center;z-index:20;padding:12px}
.overlay.open{display:flex}
.dialog{background:var(--surface);border-radius:20px;max-width:440px;width:100%;padding:22px;display:grid;gap:14px;max-height:92vh;overflow:auto}
@media(min-width:600px){.overlay{align-items:center}}
.dialog h3{font-size:20px}
.dialog .meta{font-size:14px;color:var(--muted)}
label{font-size:14px;font-weight:600;display:grid;gap:6px}
input,textarea{font:inherit;font-size:16px;border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:#fff;color:var(--ink);width:100%}
input:focus,textarea:focus{outline:none;border-color:var(--court)}
.preview{font-size:14px;background:#F1ECE1;border-radius:10px;padding:12px;white-space:pre-wrap}
.copied{font-size:13px;color:var(--court);min-height:18px}
</style>
</head>
<body>
<header class="top">
  <svg class="court-lines" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g fill="none" stroke="#fff" stroke-width="2"><rect x="20" y="20" width="360" height="160"/><line x1="200" y1="20" x2="200" y2="180"/><line x1="20" y1="45" x2="380" y2="45"/><line x1="20" y1="155" x2="380" y2="155"/><line x1="110" y1="45" x2="110" y2="155"/><line x1="290" y1="45" x2="290" y2="155"/><line x1="110" y1="100" x2="290" y2="100"/></g>
  </svg>
  <div class="wrap">
    <div class="brand"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#D9E650"/><path d="M4.5 5.5c3 2.5 3 10.5 0 13M19.5 5.5c-3 2.5-3 10.5 0 13" stroke="#fff" stroke-width="1.6" fill="none"/></svg>GreenAce</div>
    <h1>Расписание на <span id="week"></span></h1>
    <p class="sub">Групповые тренировки по теннису на три месяца вперёд. Выберите тренировку и запишитесь в пару нажатий. Если не получается прийти, тоже отметьте, чтобы место досталось кому-то из листа ожидания.</p>
    <div class="stats" id="stats"></div>
  </div>
</header>
<nav class="tabs" aria-label="Разделы"><div class="wrap" id="tabs"></div></nav>

<main class="wrap">
  <div id="days"></div>

  <section id="prices">
    <h2>Стоимость</h2>
    <div class="panel">
      <table class="prices">
        <thead><tr><th>Тренировка</th><th>Абонемент</th><th>Разово</th></tr></thead>
        <tbody>
          <tr><td>Группа, суббота 11:30, «Курьяново»</td><td class="num">*</td><td class="num">*</td></tr>
          <tr><td>Группа, суббота 17:00, Tennis77</td><td class="num">*</td><td class="num">*</td></tr>
          <tr><td>Группа, воскресенье 19:00, Tennis77</td><td class="num">*</td><td class="num">*</td></tr>
        </tbody>
      </table>
      <p style="margin-top:12px;font-size:14px;color:var(--muted)">* Стоимость и оплату уточняйте у организатора в Telegram. В группе не больше 4 человек.</p>
    </div>
  </section>

  <section id="rules">
    <h2>Правила отмены</h2>
    <div class="grid one">
      <div class="panel rule">
        <h3>Отмена без оплаты — за 24 часа</h3>
        <p>Если планы изменились, отмените тренировку не позже чем за 24 часа до начала, и платить не нужно.</p>
        <p class="hint"><b>Знаете заранее? Напишите сразу.</b> Даже если до тренировки ещё пару дней, лучше сообщить сразу. Так мы успеем предложить место тем, кто в листе ожидания, а группа не останется неполной. Спасибо, что бережёте время друг друга.</p>
        <button class="btn ghost" data-action="cancel">Сообщить, что не смогу</button>
      </div>
    </div>
  </section>

  <section id="how">
    <h2>Как записаться</h2>
    <div class="panel">
      <ol class="steps">
        <li>Выберите тренировку со свободным местом и нажмите «Записаться».</li>
        <li>Введите имя — откроется Telegram-чат с организатором (@Gordan777) с готовым сообщением.</li>
        <li>Организатор подтвердит запись, и ваше имя появится в расписании.</li>
        <li>Если группа заполнена, встаньте в лист ожидания: при отмене место предложат вам.</li>
      </ol>
    </div>
  </section>
</main>
<footer><div class="wrap">Расписание обновлено: <span id="upd"></span></div></footer>

<div class="overlay" id="ov" role="dialog" aria-modal="true" aria-labelledby="dlgTitle">
  <div class="dialog">
    <h3 id="dlgTitle"></h3>
    <div class="meta" id="dlgMeta"></div>
    <label>Ваше имя<input id="nm" autocomplete="name" placeholder="Например, Мария"></label>
    <label>Комментарий (необязательно)<textarea id="cm" rows="2" placeholder="Пожелания, вопрос, удобное время"></textarea></label>
    <div class="rulenote" id="rn"></div>
    <div class="preview" id="pv"></div>
    <div class="actions">
      <button class="btn primary" id="send">Отправить в Telegram</button>
      <button class="btn ghost" id="copy">Скопировать текст</button>
      <button class="btn ghost" id="close">Отмена</button>
    </div>
    <div class="copied" id="cp" aria-live="polite"></div>
  </div>
</div>

<script src="data.js"></script>
<script>
const D = window.TENNIS;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MONTHS = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const MONTHS_G = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const WD = ['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'];
const WD_S = ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const pad = n => String(n).padStart(2,'0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
// «Сегодня» по московскому времени
const mskParts = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).reduce((o,p)=>(o[p.type]=p.value,o),{});
const today = new Date(+mskParts.year, +mskParts.month-1, +mskParts.day);
const nowMin = (+mskParts.hour % 24) * 60 + (+mskParts.minute);
const toMin = t => { const [h,m] = t.split(':').map(Number); return h*60+m; };
const winEnd = new Date(today.getFullYear(), today.getMonth() + (D.monthsAhead || 3), 0);

// Собираем все тренировки окна
const sessById = {};
const all = [];
for (let d = new Date(today); d <= winEnd; d.setDate(d.getDate()+1)) {
  const key = iso(d), ov = (D.overrides || {})[key] || {};
  const list = D.weekly.filter(w => w.weekday === d.getDay() && w.type !== 'Сплит').map(w => ({...w, ...(ov[w.id] || {})}))
    .concat((D.extra || []).filter(x => x.date === key && x.type !== 'Сплит'));
  list.forEach(s => {
    if (key === iso(today) && toMin(s.end) <= nowMin) return; // уже прошла сегодня
    const day = { title: WD[d.getDay()], date: `${d.getDate()} ${MONTHS_G[d.getMonth()]}` };
    const uid = `${key}|${s.id}`;
    const item = {...s, uid, key, dateObj: new Date(d), day};
    sessById[uid] = item; all.push(item);
  });
}
all.sort((x,y) => x.key.localeCompare(y.key) || x.time.localeCompare(y.time));

// Группируем: месяц → выходные (неделя)
const weekKey = dt => { const m = new Date(dt); const off = (m.getDay()+6)%7; m.setDate(m.getDate()-off); return iso(m); };
const months = [];
all.forEach(s => {
  const mk = `${s.dateObj.getFullYear()}-${s.dateObj.getMonth()}`;
  let M = months.find(m => m.mk === mk);
  if (!M) { M = { mk, y: s.dateObj.getFullYear(), m: s.dateObj.getMonth(), weeks: [] }; months.push(M); }
  const wk = weekKey(s.dateObj);
  let W = M.weeks.find(w => w.wk === wk);
  if (!W) { W = { wk, items: [] }; M.weeks.push(W); }
  W.items.push(s);
});

const first = months[0], last = months[months.length-1];
$('#week').textContent = first ? (first.mk === last.mk ? MONTHS[first.m] : `${MONTHS[first.m]} — ${MONTHS[last.m]}`) : '';
$('#upd').textContent = D.updated;

const nearest = months[0] && months[0].weeks[0];
let free = 0;
if (nearest) nearest.items.forEach(s => { if (!s.private && !s.cancelled) free += Math.max(0, s.capacity - s.players.length); });
$('#stats').innerHTML = nearest ? `<div class="stat">Ближайшие: <b>${weekLabel(nearest)}</b></div><div class="stat">Свободных мест: <b>${free}</b></div>` : '';

function weekLabel(W){
  const ds = [...new Set(W.items.map(s => s.key))].map(k => sessById[W.items.find(s=>s.key===k).uid].dateObj);
  const a = ds[0], b = ds[ds.length-1];
  if (ds.length === 1) return `${a.getDate()} ${MONTHS_G[a.getMonth()]}`;
  if (a.getMonth() === b.getMonth()) return `${a.getDate()}–${b.getDate()} ${MONTHS_G[a.getMonth()]}`;
  return `${a.getDate()} ${MONTHS_G[a.getMonth()]} – ${b.getDate()} ${MONTHS_G[b.getMonth()]}`;
}

$('#tabs').innerHTML = `<a href="#schedule">Расписание</a><a href="#prices">Стоимость</a><a href="#rules">Правила отмены</a><a href="#how">Как записаться</a>`;

$('#days').innerHTML = `<div class="mswitch" id="schedule" role="group" aria-label="Месяц">${months.map((M,mi)=>`<button data-m="${M.mk}" aria-pressed="${mi===0}">${cap(MONTHS[M.m])}</button>`).join('')}</div>` + months.map((M, mi) => `
  <section id="m${M.mk}" class="month" ${mi===0?'':'hidden'}>
    <h2 class="mtitle">${cap(MONTHS[M.m])} <small>${M.y}</small></h2>
    ${M.weeks.map((W, wi) => `
      <div class="weekend${mi===0&&wi===0?' near':''}">
        <h3 class="wtitle">${weekLabel(W)}${mi===0&&wi===0?' <span class="nearb">Ближайшие</span>':''}</h3>
        <div class="grid">${W.items.map(card).join('')}</div>
      </div>`).join('')}
  </section>`).join('');
document.querySelectorAll('.mswitch button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.mswitch button').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.month').forEach(m => m.hidden = m.id !== 'm' + b.dataset.m);
});

function card(s){
  const v = D.venues[s.venue];
  const dayTag = `<div class="dtag">${WD_S[s.dateObj.getDay()]}, ${s.day.date}</div>`;
  if (s.cancelled) return `<article class="card off">${dayTag}
    <div class="card-head"><div class="time">${s.time}<span>–${s.end}</span></div><span class="badge">${s.type}</span></div>
    <div class="status full">Тренировки не будет</div>${s.note ? `<div class="price">${esc(s.note)}</div>` : ''}</article>`;
  const left = Math.max(0, s.capacity - s.players.length);
  const seats = [];
  for (let k=0;k<s.capacity;k++){
    const p = s.players[k];
    seats.push(p ? `<div class="seat"><i></i>${esc(p)}</div>` : `<div class="seat free"><i></i>Свободно</div>`);
  }
  let status, actions;
  if (s.private){
    status = `<div class="status full">Постоянная пара</div>`;
    actions = `<button class="btn ghost" data-action="cancel" data-id="${s.uid}">Не смогу прийти</button>`;
  } else if (left > 0){
    status = `<div class="status ok">${left === 1 ? 'Осталось 1 место' : 'Свободно мест: ' + left}</div>`;
    actions = `<button class="btn primary" data-action="join" data-id="${s.uid}">Записаться</button><button class="btn ghost" data-action="cancel" data-id="${s.uid}">Не смогу прийти</button>`;
  } else {
    status = `<div class="status full">Мест нет</div>`;
    actions = `<button class="btn clay" data-action="wait" data-id="${s.uid}">В лист ожидания</button><button class="btn ghost" data-action="cancel" data-id="${s.uid}">Не смогу прийти</button>`;
  }
  return `<article class="card">${dayTag}
    <div class="card-head"><div class="time">${s.time}<span>–${s.end}</span></div><span class="badge ${s.type==='Сплит'?'split':''}">${s.type}</span></div>
    <div class="venue"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg><a href="${v.map}" target="_blank" rel="noopener">${esc(v.name)}</a></div>
    <div class="seats">${seats.join('')}</div>
    ${status}
    <div class="actions">${actions}</div>
    <div class="price">Стоимость: *</div>
  </article>`;
}

const TITLES = { join:'Записаться на тренировку', wait:'Встать в лист ожидания', cancel:'Не смогу прийти', split:'Запросить разовый сплит' };
const VERB = { join:'Хочу записаться на тренировку', wait:'Хочу в лист ожидания на тренировку', cancel:'Не смогу прийти на тренировку', split:'Хочу разовый сплит' };
let cur = null, savedName = '';
function msg(){
  const name = $('#nm').value.trim() || '[имя]';
  const c = $('#cm').value.trim();
  let t = `Привет! Это ${name}. ${VERB[cur.action]}`;
  if (cur.s) t += `: ${cur.s.day.title.toLowerCase()} ${cur.s.day.date}, ${cur.s.time}–${cur.s.end}, ${D.venues[cur.s.venue].name}.`;
  else t += '.';
  if (c) t += `\n${c}`;
  return t;
}
function openDlg(action, id){
  cur = { action, s: id ? sessById[id] : null };
  $('#dlgTitle').textContent = TITLES[action];
  $('#dlgMeta').textContent = cur.s ? `${cur.s.day.title}, ${cur.s.day.date} · ${cur.s.time}–${cur.s.end} · ${D.venues[cur.s.venue].name}` : (action === 'cancel' ? 'Укажите в комментарии, на какую тренировку не сможете прийти.' : 'Напишите, какие дни и время вам удобны.');
  $('#cm').placeholder = action === 'split' ? 'Например: будни после 19:00 или воскресенье утром' : 'Пожелания или вопрос';
  $('#cp').textContent = '';
  $('#rn').textContent = action === 'cancel' ? 'Бесплатная отмена — не позже чем за 24 часа до начала. Чем раньше напишете, тем лучше.' : '';
  $('#nm').value = savedName;
  $('#pv').textContent = msg();
  $('#ov').classList.add('open');
  setTimeout(() => $('#nm').focus(), 50);
}
function closeDlg(){ $('#ov').classList.remove('open'); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (b) openDlg(b.dataset.action, b.dataset.id);
});
['#nm','#cm'].forEach(s => $(s).addEventListener('input', () => { $('#pv').textContent = msg(); }));
$('#close').onclick = closeDlg;
$('#ov').addEventListener('click', e => { if (e.target.id === 'ov') closeDlg(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDlg(); });
$('#send').onclick = () => {
  if ($('#nm').value.trim()) savedName = $('#nm').value.trim();
  const t = encodeURIComponent(msg());
  const url = D.organizerTelegram ? `https://t.me/${D.organizerTelegram}?text=${t}` : `https://t.me/share/url?url=%20&text=${t}`;
  window.open(url, '_blank', 'noopener');
};
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(msg()); $('#cp').textContent = 'Текст скопирован — вставьте его в чат с организатором.'; }
  catch { $('#cp').textContent = 'Не удалось скопировать автоматически — выделите текст выше вручную.'; }
};
</script>
</body>
</html>
```[cite: 11]

Как только оба файла появятся в репозитории и сайт обновится, напиши — сразу подскажу, как привязать ссылку `[https://gordan2002g1-cmyk.github.io](https://gordan2002g1-cmyk.github.io)` к `@greenracquetBot` через `@BotFather`[cite: 13].
