/* EightTeens — общий код отдельных страниц (этапы, магазин).
   Загружает содержимое сайта (из Google или content.js), язык, тему, шапку и доступ команды. */
window.ET = (function(){
"use strict";
const DEFAULT = window.SITE_DEFAULT;
const SCRIPT_URL = String(window.EIGHTTEENS_SCRIPT_URL || "").trim();
const DEMO = !SCRIPT_URL;
const LS = { get(k){ try{ return localStorage.getItem(k); }catch{ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch{} }, del(k){ try{ localStorage.removeItem(k); }catch{} } };
const SS = { get(k){ try{ return sessionStorage.getItem(k); }catch{ return null; } }, del(k){ try{ sessionStorage.removeItem(k); }catch{} } };

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isLoc = v => v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "ru" in v || "kk" in v);
const loc = (en, ru, kk) => ({ en, ru, kk: kk ?? ru });
const S = {
  lang: (() => { const q = new URLSearchParams(location.search).get("lang") || LS.get("et_lang") || ((navigator.language || "").slice(0,2) === "ru" ? "ru" : (navigator.language || "").slice(0,2) === "kk" ? "kk" : "en"); return ["en","ru","kk"].includes(q) ? q : "en"; })(),
  token: SS.get("et_token") || ""
};
const admin = () => !!S.token || (DEMO && LS.get("et_demo_admin") === "1");
const t = v => isLoc(v) ? (v[S.lang] || v.en || v.ru || v.kk || "") : (v ?? "");
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function ruPlural(n,a,b,c){ const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? b : c; }

function mergeDefaults(c){
  c = window.SITE_MIGRATE(c);
  const out = structuredClone(DEFAULT);
  (function walk(dst, src){
    Object.keys(src || {}).forEach(k => {
      if(src[k] && typeof src[k] === "object" && !Array.isArray(src[k]) && dst[k] && typeof dst[k] === "object" && !Array.isArray(dst[k])) walk(dst[k], src[k]);
      else dst[k] = src[k];
    });
  })(out, c);
  return window.SITE_AFTER_MERGE(out);
}
let D = structuredClone(DEFAULT);
async function load(){
  if(DEMO){ try{ const c = LS.get("et_demo_content"); if(c) D = mergeDefaults(JSON.parse(c)); }catch{} return D; }
  try{ const r = await fetch(SCRIPT_URL + "?action=content"); const j = await r.json(); if(j && j.content) D = mergeDefaults(j.content); }catch{}
  return D;
}
async function api(action, payload){
  const r = await fetch(SCRIPT_URL, { method:"POST", body: JSON.stringify({ action, ...payload }) });
  const j = await r.json();
  if(j && j.error === "auth"){ S.token = ""; SS.del("et_token"); }
  return j;
}
// сохранить изменение: берём свежую версию с сервера, применяем правку и публикуем — чтобы не затереть чужие изменения
async function saveWith(mutate){
  if(DEMO){ mutate(D); LS.set("et_demo_content", JSON.stringify(D)); return { ok:true }; }
  await load(); mutate(D);
  return api("save", { token:S.token, content:D });
}
const fileB64 = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.onerror = () => rej(r.error); r.readAsDataURL(file); });
function download(name, mime, b64){
  const bin = atob(b64), u = new Uint8Array(bin.length);
  for(let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([u], { type: mime || "application/octet-stream" })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* даты: местное время Актау, UTC+5 */
const MONTHS = { en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], ru:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"], kk:["қаңтар","ақпан","наурыз","сәуір","мамыр","маусым","шілде","тамыз","қыркүйек","қазан","қараша","желтоқсан"] };
const MONTHS_N = { en:["January","February","March","April","May","June","July","August","September","October","November","December"], ru:["январь","февраль","март","апрель","май","июнь","июль","август","сентябрь","октябрь","ноябрь","декабрь"], kk: MONTHS.kk };
function fmtDate(ev){
  const p = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? { y:+m[1], mo:+m[2]-1, d:+m[3] } : null; };
  const a = p(ev.date); if(!a) return ev.date || "";
  if(ev.approx) return `${MONTHS_N[S.lang][a.mo]} ${a.y}`;
  const b = p(ev.end), M = MONTHS[S.lang];
  if(b && b.mo === a.mo) return `${a.d}–${b.d} ${M[a.mo]} ${a.y}`;
  if(b) return `${a.d} ${M[a.mo]} – ${b.d} ${M[b.mo]} ${b.y}`;
  return `${a.d} ${M[a.mo]} ${a.y}`;
}
const eventStart = ev => Date.parse(`${ev.date}T${/^\d{2}:\d{2}$/.test(ev.time || "") ? ev.time : "09:00"}:00+05:00`);
const eventEnd = ev => Date.parse(`${ev.end || ev.date}T23:59:59+05:00`);
const eventId = (ev, i) => ev.id || "e" + i;

const UI = {
  back: loc("Back to site","На главную","Басты бетке"),
  theme: loc("Switch theme","Сменить тему","Тақырыпты ауыстыру"),
  teamMode: loc("Team mode","Режим команды","Команда режимі"),
  logout: loc("Log out","Выйти","Шығу"),
  shop: loc("Shop","Магазин","Дүкен"),
  season: loc("Season","Сезон","Маусым")
};
const ICON = {
  sun:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5 1.2 3h-2.4L12 2zm0 20-1.2-3h2.4L12 22zM2 12l3-1.2v2.4L2 12zm20 0-3 1.2v-2.4l3 1.2zM4.9 4.9l3 1.3-1.7 1.7-1.3-3zm14.2 14.2-3-1.3 1.7-1.7 1.3 3zM4.9 19.1l1.3-3 1.7 1.7-3 1.3zM19.1 4.9l-1.3 3-1.7-1.7 3-1.3z"/></svg>',
  moon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 14.6A8.5 8.5 0 0 1 9.4 3.3a8.5 8.5 0 1 0 11.3 11.3z"/></svg>'
};
function header(links){
  const dark = document.documentElement.dataset.theme === "dark";
  return `<header class="top"><div class="capsule">
    <a class="logo" href="index.html"><img class="logo-mark" src="images/logo-mark.svg" alt="" width="36" height="36"><b>${esc(D.brand.name)}</b></a>
    <nav class="links sub-links">${(links || []).map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`).join("")}</nav>
    <div class="tools">
      ${admin() ? `<span class="team-chip">${esc(t(UI.teamMode))}<button type="button" data-et="logout">${esc(t(UI.logout))}</button></span>` : ""}
      <div class="lang" role="group" aria-label="Language">${["en","ru","kk"].map(l => `<button data-et-lang="${l}" aria-pressed="${S.lang === l}">${l === "kk" ? "KZ" : l.toUpperCase()}</button>`).join("")}</div>
      <button class="iconbtn" data-et="theme" aria-label="${esc(t(UI.theme))}">${dark ? ICON.sun : ICON.moon}</button>
    </div>
    <span class="progress" aria-hidden="true"></span>
  </div></header>`;
}
function footer(){
  return `<footer class="sub-foot"><div class="wrap"><a href="index.html">← ${esc(t(UI.back))}</a><span>© ${new Date().getFullYear()} ${esc(D.brand.name)} · ${esc(t(D.footer && D.footer.line2))}</span></div></footer>`;
}
// перерисовка страницы: rerender — функция самой страницы
let rerender = () => {};
function mount(fn){ rerender = fn; }
document.addEventListener("click", e => {
  const l = e.target.closest && e.target.closest("[data-et-lang]");
  if(l){ S.lang = l.dataset.etLang; LS.set("et_lang", S.lang); document.documentElement.lang = S.lang === "kk" ? "kk" : S.lang; rerender(); return; }
  const b = e.target.closest && e.target.closest("[data-et]");
  if(!b) return;
  if(b.dataset.et === "theme"){
    const dark = document.documentElement.dataset.theme !== "dark";
    const apply = () => { document.documentElement.dataset.theme = dark ? "dark" : "light"; LS.set("et_theme", dark ? "dark" : "light"); b.innerHTML = dark ? ICON.sun : ICON.moon; };
    if(!document.startViewTransition || reduced()) return apply();
    const x = e.clientX, y = e.clientY, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.documentElement.classList.add("vt-theme");
    const tr = document.startViewTransition(apply);
    tr.ready.then(() => document.documentElement.animate({ clipPath:[`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration:700, easing:"cubic-bezier(.7,0,.2,1)", pseudoElement:"::view-transition-new(root)" })).catch(() => {});
    tr.finished.finally(() => document.documentElement.classList.remove("vt-theme"));
  }
  if(b.dataset.et === "logout"){ S.token = ""; SS.del("et_token"); LS.del("et_demo_admin"); rerender(); }
});
addEventListener("scroll", () => {
  const p = document.querySelector(".progress"); if(!p) return;
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  p.style.setProperty("--sp", Math.min(1, scrollY / max).toFixed(4));
}, { passive:true });
// после перерисовки: сообщить fx.js и показать блоки с анимацией появления
function painted(){
  document.documentElement.lang = S.lang;
  if("IntersectionObserver" in window && !reduced()){
    document.documentElement.classList.add("rv-on");
    const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin:"0px 0px -6% 0px" });
    document.querySelectorAll(".rv:not(.in)").forEach(n => io.observe(n));
  }
  document.dispatchEvent(new CustomEvent("et:paint"));
}

return { S, D: () => D, DEMO, SCRIPT_URL, esc, t, loc, isLoc, ruPlural, load, api, saveWith, fileB64, download, fmtDate, eventStart, eventEnd, eventId, header, footer, mount, painted, admin, reduced };
})();
