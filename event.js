/* Страница этапа сезона: обратный отсчёт до начала и PDF с расписанием Robot Game и питча.
   Команда (после входа на главной) загружает и меняет PDF прямо здесь. */
(function(){
"use strict";
const { S, esc, t, loc, ruPlural } = ET;
const UI = {
  stage: loc("Season stage","Этап сезона","Маусым кезеңі"),
  startsIn: loc("Starts in","Начнётся через","Басталуына"),
  days: n => ({ en: n === 1 ? "day" : "days", ru: ruPlural(n,"день","дня","дней"), kk: "күн" }),
  hours: loc("hours","часов","сағат"), mins: loc("minutes","минут","минут"), secs: loc("seconds","секунд","секунд"),
  now: loc("Happening now","Идёт сейчас","Қазір өтіп жатыр"),
  nowNote: loc("Follow our runs on the schedule below.","Время наших выходов — в расписании ниже.","Біздің шығу уақытымыз — төмендегі кестеде."),
  done: loc("Stage finished","Этап завершён","Кезең аяқталды"),
  approx: loc("The exact date is not known yet","Точная дата пока неизвестна","Нақты күні әлі белгісіз"),
  start: loc("Start","Начало","Басталуы"), local: loc("Aktau time (UTC+5)","по времени Актау (UTC+5)","Ақтау уақыты (UTC+5)"),
  sched: loc("Schedule","Расписание","Кесте"),
  schedLead: loc("When every team goes to the Robot Game tables and to the Innovation Project pitch.","Когда каждая команда выходит на Robot Game и на питч инновационного проекта.","Әр команданың Robot Game үстеліне және инновациялық жоба питчіне шығу уақыты."),
  none: loc("The organizers have not published the schedule yet. It will appear here as soon as we get it.","Организаторы ещё не опубликовали расписание. Оно появится здесь, как только мы его получим.","Ұйымдастырушылар кестені әлі жарияламады. Алған бойда осында шығады."),
  open: loc("Open full screen","Открыть на весь экран","Толық экранда ашу"),
  others: loc("Other stages","Другие этапы","Басқа кезеңдер"),
  mine: loc("Our schedule","Наши выходы","Біздің шығуларымыз"), pit: loc("Pit","Пит","Пит"), team: loc("in the schedule as","в расписании как","кестеде"),
  nowSlot: loc("now","сейчас","қазір"), nextSlot: loc("next","следующий","келесі"),
  notFound: loc("Stage not found.","Этап не найден.","Кезең табылмады."),
  up: "Загрузить PDF расписания", replace: "Заменить PDF", remove: "Убрать расписание",
  upNote: "Видно только команде. PDF до 20 МБ, появится у всех сразу после загрузки.",
  uploading: "Загружаем и публикуем…", uploaded: "Готово, расписание опубликовано.", fail: "Не получилось: ", demo: " (превью: сохранено только в этом браузере)"
};
const P = { msg: "", busy: false };
let timer = 0;

function current(){
  const D = ET.D(), id = new URLSearchParams(location.search).get("id");
  const evs = D.season.events || [];
  const i = evs.findIndex((e, k) => ET.eventId(e, k) === id);
  return { D, evs, i: i >= 0 ? i : (id === null && evs.length ? 0 : -1) };
}
const two = n => String(n).padStart(2, "0");

function countdownHtml(ev){
  if(ev.approx) return `<div class="cd-note">${esc(t(UI.approx))}</div>`;
  return `<div class="cd" aria-live="off"><span class="cd-k mono">${esc(t(UI.startsIn))}</span><div class="cd-row">
    <div><b data-cd="d">0</b><small data-cd-l="d">${esc(t(UI.days(0)))}</small></div><i>:</i>
    <div><b data-cd="h">00</b><small>${esc(t(UI.hours))}</small></div><i>:</i>
    <div><b data-cd="m">00</b><small>${esc(t(UI.mins))}</small></div><i>:</i>
    <div><b data-cd="s">00</b><small>${esc(t(UI.secs))}</small></div></div></div>`;
}
function tick(ev){
  const left = ET.eventStart(ev) - Date.now();
  if(left <= 0){ clearInterval(timer); paint(); return; }
  const s = Math.floor(left / 1000), d = Math.floor(s / 86400);
  const set = (k, v) => { const n = document.querySelector(`[data-cd="${k}"]`); if(n && n.textContent !== v){ n.textContent = v; n.classList.remove("flip"); void n.offsetWidth; n.classList.add("flip"); } };
  set("d", String(d)); set("h", two(Math.floor(s / 3600) % 24)); set("m", two(Math.floor(s / 60) % 60)); set("s", two(s % 60));
  const l = document.querySelector('[data-cd-l="d"]'); if(l) l.textContent = t(UI.days(d));
}

function paint(){
  clearInterval(timer);
  const { D, evs, i } = current();
  const ev = evs[i];
  document.title = (ev ? t(ev.name) + " · " : "") + D.brand.name;
  const now = Date.now();
  const phase = !ev ? "" : now < ET.eventStart(ev) ? "soon" : now <= ET.eventEnd(ev) ? "now" : "done";
  const sch = ev && ev.schedule && ev.schedule.url ? ev.schedule : null;
  document.getElementById("app").innerHTML = `
  ${ET.header([["index.html#season", t(D.season.title)], ["shop.html", t(D.shop.title)]])}
  <main class="sub">
    ${!ev ? `<section class="band deep sub-hero"><div class="wrap"><h1>${esc(t(UI.notFound))}</h1><p><a class="btn btn-sun" href="index.html#season">← ${esc(t(D.season.title))}</a></p></div></section>` : `
    <section class="band deep sub-hero ev-hero"><div class="wrap">
      <a class="crumb mono" href="index.html#season">← ${esc(t(D.season.title))}</a>
      <span class="mono ev-k">${esc(t(UI.stage))} ${i + 1} / ${evs.length}</span>
      <h1>${esc(t(ev.name))}</h1>
      <div class="ev-meta"><span>${esc(ET.fmtDate(ev))}</span><span>${esc(t(ev.place))}</span>${!ev.approx ? `<span>${esc(t(UI.start))} ${esc(ev.time || "09:00")} · ${esc(t(UI.local))}</span>` : ""}</div>
      ${phase === "soon" ? countdownHtml(ev) : phase === "now" ? `<div class="ev-live"><i></i><b>${esc(t(UI.now))}</b><span>${esc(t(UI.nowNote))}</span></div>` : `<div class="ev-done"><b>${esc(t(UI.done))}</b>${t(ev.result) ? `<span class="st st-done">${esc(t(ev.result))}</span>` : ""}</div>`}
    </div></section>
    <section class="band"><div class="wrap">
      <header class="sh rv"><div class="sh-l"><span class="sh-n mono">PDF</span><span class="sh-k mono">${esc(t(UI.sched))}</span><h2>${esc(t(UI.sched))}</h2></div><p class="sh-r">${esc(t(UI.schedLead))}</p></header>
      ${ET.admin() ? `<div class="adm-box rv"><div><b>${sch ? UI.replace : UI.up}</b><p class="small">${UI.upNote}</p>${P.msg ? `<p class="small adm-msg">${esc(P.msg)}</p>` : ""}</div>
        <span class="adm-actions"><span class="btn btn-sun filebtn">${P.busy ? UI.uploading : (sch ? UI.replace : UI.up)}<input type="file" accept="application/pdf" data-ev-upload ${P.busy ? "disabled" : ""}></span>${sch ? `<button class="btn btn-ghost" data-ev-remove>${UI.remove}</button>` : ""}</span></div>` : ""}
      ${mineHtml(ev)}
      ${sch ? `<div class="pdfbox rv"><div class="pdfbar"><span class="mono">${esc(sch.name || "schedule.pdf")}</span><a class="btn btn-ghost btn-sm" href="${esc(sch.view || sch.url)}" target="_blank" rel="noopener">${esc(t(UI.open))} ↗</a></div><iframe src="${esc(sch.url)}" title="${esc(t(UI.sched))}" loading="lazy" allow="fullscreen"></iframe></div>`
        : `<div class="empty-card rv"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="6" width="28" height="36" rx="4"/><path d="M17 17h14M17 24h14M17 31h8"/></svg><p>${esc(t(UI.none))}</p></div>`}
      <h3 class="ev-others-h">${esc(t(UI.others))}</h3>
      <div class="ev-others">${evs.map((e, k) => k === i ? "" : `<a class="tl-card rv" href="event.html?id=${encodeURIComponent(ET.eventId(e, k))}"><span class="mono">${esc(ET.fmtDate(e))}</span><b>${esc(t(e.name))}</b><span class="muted">${esc(t(e.place))}</span></a>`).join("")}</div>
    </div></section>`}
  </main>
  ${ET.footer()}`;
  ET.painted();
  if(ev && phase === "soon" && !ev.approx){ tick(ev); timer = setInterval(() => tick(ev), 1000); }
  else if(ev && ev.mine && phase === "now") timer = setInterval(paint, 60000);
}

// наши выходы на этапе: текущий подсвечивается, следующий помечен
function mineHtml(ev){
  const M = ev && ev.mine; if(!M || !M.items || !M.items.length) return "";
  const at = (d, h) => new Date(d + "T" + h + ":00+05:00").getTime(), now = Date.now();
  let next = -1;
  const rows = M.items.map((it, k) => {
    const a = at(it.date, it.from), b = it.to ? at(it.date, it.to) : a + 30 * 60000;
    const st = now >= a && now < b ? "now" : now < a ? "later" : "done";
    if(st === "later" && next < 0) next = k;
    return { it, st };
  });
  const day = d => new Date(d + "T12:00:00+05:00").toLocaleDateString(S.lang === "kk" ? "kk-KZ" : S.lang === "en" ? "en-GB" : "ru-RU", { day: "numeric", month: "short", timeZone: "Asia/Aqtau" });
  return `<div class="mine rv"><div class="mine-h"><b>${esc(t(UI.mine))}</b>${M.pit ? `<span class="mono">${esc(t(UI.pit))} №${esc(M.pit)}</span>` : ""}${M.team ? `<span class="muted">${esc(t(UI.team))} «${esc(M.team)}»</span>` : ""}</div>
    <ol>${rows.map(({ it, st }, k) => `<li class="ms-${st}${k === next ? " ms-next" : ""}"><span class="mono ms-d">${esc(day(it.date))}</span><span class="mono ms-t">${esc(it.from)}${it.to ? "–" + esc(it.to) : ""}</span><b>${esc(t(it.what))}</b><span class="ms-w">${esc(t(it.where))}</span>${st === "now" ? `<em>${esc(t(UI.nowSlot))}</em>` : k === next ? `<em>${esc(t(UI.nextSlot))}</em>` : ""}</li>`).join("")}</ol></div>`;
}

async function setSchedule(file){
  const { i } = current(); if(i < 0) return;
  if(file.type !== "application/pdf"){ P.msg = UI.fail + "нужен PDF-файл"; paint(); return; }
  if(file.size > 20 * 1024 * 1024){ P.msg = UI.fail + "файл больше 20 МБ"; paint(); return; }
  P.busy = true; P.msg = ""; paint();
  try{
    let sched;
    if(ET.DEMO){ sched = { url: URL.createObjectURL(file), name: file.name }; }
    else{
      const j = await ET.api("upload", { token: S.token, name: file.name, mime: "application/pdf", data: await ET.fileB64(file) });
      if(!j.ok) throw new Error(j.error);
      sched = { url: j.url, view: j.view, id: j.id, name: file.name };
    }
    const r = await ET.saveWith(D => { const e = D.season.events[i]; if(e){ if(!e.id) e.id = ET.eventId(e, i); e.schedule = sched; } });
    if(!r.ok) throw new Error(r.error);
    P.msg = UI.uploaded + (ET.DEMO ? UI.demo : "");
  }catch(err){ P.msg = UI.fail + (err.message === "auth" ? "войдите заново на главной (кнопка «Вход для команды» внизу)" : (err.message || "ошибка сети")); }
  P.busy = false; paint();
}
async function removeSchedule(){
  const { i } = current(); if(i < 0 || !confirm("Убрать расписание с сайта?")) return;
  const r = await ET.saveWith(D => { if(D.season.events[i]) D.season.events[i].schedule = null; });
  P.msg = r.ok ? "Расписание убрано." : UI.fail + r.error; paint();
}
document.addEventListener("change", e => { if(e.target.matches && e.target.matches("[data-ev-upload]") && e.target.files[0]) setSchedule(e.target.files[0]); });
document.addEventListener("click", e => { if(e.target.closest && e.target.closest("[data-ev-remove]")) removeSchedule(); });

ET.mount(paint);
paint();
ET.load().then(paint);
})();
