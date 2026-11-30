/* Магазин EightTeens: каталог, корзина, оформление заказа.
   Заказ уходит в Google Таблицу, покупателю — письмо с деталями. Оплата картой — по ссылке платёжного
   сервиса (shop.payUrl в редакторе); после оплаты команда в «Входящих» жмёт «Отправить файлы».
   Команда после входа скачивает любой товар бесплатно. Данные карты сайт не принимает и не хранит. */
(function(){
"use strict";
const { S, esc, t, loc } = ET;
const LSK = "et_cart";
const UI = {
  cats: { all: loc("All","Все","Барлығы"), model: loc("3D models","3D-модели","3D-модельдер"), guide: loc("Guides","Инструкции","Нұсқаулықтар"), stickers: loc("Stickers","Стикеры","Стикерлер"), merch: loc("Merch","Мерч","Мерч") },
  free: loc("Free","Бесплатно","Тегін"),
  add: loc("Add to cart","В корзину","Себетке"), added: loc("In cart ✓","В корзине ✓","Себетте ✓"),
  digital: loc("File by email","Файл на почту","Файл поштаға"), physical: loc("Pick-up in Aktau","Самовывоз в Актау","Ақтауда алып кету"),
  cart: loc("Cart","Корзина","Себет"), empty: loc("Your cart is empty.","Корзина пуста.","Себет бос."),
  total: loc("Total","Итого","Барлығы"), checkout: loc("Checkout","Оформить заказ","Тапсырыс беру"),
  name: loc("Name *","Имя *","Аты *"), email: loc("Email for files *","Email для файлов *","Файлдарға арналған email *"), phone: loc("Phone (for merch)","Телефон (для мерча)","Телефон (мерч үшін)"), comment: loc("Comment","Комментарий","Пікір"),
  agree: loc("I understand that digital files are sent by email after payment.","Понимаю, что цифровые файлы приходят на почту после оплаты.","Цифрлық файлдар төлемнен кейін поштаға келетінін түсінемін."),
  send: loc("Place order","Оформить","Рәсімдеу"), sending: loc("Sending…","Отправляем…","Жіберілуде…"),
  okTitle: loc("Order placed!","Заказ оформлен!","Тапсырыс рәсімделді!"),
  okText: loc("We sent the details to","Детали отправили на","Мәліметтер жіберілді:"),
  pay: loc("Pay by card","Оплатить картой","Картамен төлеу"),
  okFree: loc("Free items: the files will arrive in a separate email in a minute.","Бесплатные товары: файлы придут отдельным письмом через минуту.","Тегін тауарлар: файлдар бір минуттан кейін бөлек хатпен келеді."),
  more: loc("Continue shopping","Продолжить покупки","Сатып алуды жалғастыру"),
  errName: loc("Please enter your name.","Введите имя.","Атыңызды жазыңыз."), errEmail: loc("Please check your email.","Проверьте email.","Email-ді тексеріңіз."), errAgree: loc("Please confirm the checkbox.","Подтвердите галочку.","Белгіні растаңыз."),
  errNet: loc("Could not send the order. Please try again or write to us.","Не получилось отправить заказ. Попробуйте ещё раз или напишите нам.","Тапсырыс жіберілмеді. Қайталап көріңіз немесе бізге жазыңыз."),
  demo: loc("Preview mode: orders are not sent.","Режим превью: заказы не отправляются.","Алдын ала қарау: тапсырыстар жіберілмейді."),
  secure: loc("We never ask for your card number on this site: card payment happens on the payment service page.","Номер карты на этом сайте не вводится: оплата проходит на странице платёжного сервиса.","Карта нөмірі бұл сайтта енгізілмейді: төлем төлем қызметінің бетінде өтеді."),
  adminNote: "Режим команды: любой товар можно скачать бесплатно. Цены и файлы — в редакторе на главной, вкладка «Магазин».",
  dl: "Скачать (команда)", dlBusy: "Скачиваем…", noFile: "Файл ещё не загружен в редакторе"
};
const P = { cat: "all", open: false, step: "cart", msg: "", busy: false, done: null, dl: "", form: {} };
let cart = (() => { try{ return JSON.parse(localStorage.getItem(LSK)) || {}; }catch{ return {}; } })();
const saveCart = () => { try{ localStorage.setItem(LSK, JSON.stringify(cart)); }catch{} };

const products = () => (ET.D().shop.products || []).filter(p => !p.hidden);
const cur = () => ET.D().shop.currency || "₸";
const money = n => n ? `${Number(n).toLocaleString("ru-RU")} ${cur()}` : t(UI.free);
const cartItems = () => products().filter(p => cart[p.id]).map(p => ({ p, qty: p.digital ? 1 : Math.max(1, cart[p.id]) }));
const cartTotal = () => cartItems().reduce((s, x) => s + (Number(x.p.price) || 0) * x.qty, 0);
const cartCount = () => cartItems().reduce((s, x) => s + x.qty, 0);

// обложка товара без фото: рисунок по категории
const COVER = {
  model: '<path d="M24 6 40 15v18L24 42 8 33V15z"/><path d="M8 15l16 9 16-9M24 24v18"/>',
  guide: '<rect x="11" y="6" width="26" height="36" rx="3"/><path d="M17 15h14M17 22h14M17 29h9"/>',
  stickers: '<path d="M8 8h22l10 10v22H8z"/><path d="M30 8v10h10"/><circle cx="19" cy="24" r="3"/><path d="M15 32q4 4 9 0"/>',
  merch: '<path d="M16 8 8 13l4 7 4-2v22h16V18l4 2 4-7-8-5q-2 4-8 4t-8-4z"/>'
};
const cover = p => p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : `<svg viewBox="0 0 48 48" aria-hidden="true">${COVER[p.cat] || COVER.model}</svg>`;

function card(p){
  const inCart = !!cart[p.id];
  return `<article class="pcard rv" data-cat="${esc(p.cat)}" id="p-${esc(p.id)}">
    <div class="pc-img c-${esc(p.cat)}">${cover(p)}<span class="pc-tag mono">${esc(t(UI.cats[p.cat] || UI.cats.model))}</span></div>
    <div class="pc-body"><h3>${esc(t(p.name))}</h3><p>${esc(t(p.desc))}</p>
      <span class="pc-kind small">${esc(t(p.digital ? UI.digital : UI.physical))}</span>
      <div class="pc-foot"><b class="pc-price${p.price ? "" : " free"}">${esc(money(p.price))}</b>
        <button class="btn ${inCart ? "btn-ghost" : "btn-sun"} btn-sm" data-add="${esc(p.id)}">${esc(t(inCart ? UI.added : UI.add))}</button></div>
      ${ET.admin() ? `<button class="btn btn-ghost btn-sm pc-dl" data-dl="${esc(p.id)}" ${p.file && p.file.id ? "" : "disabled title=\"" + UI.noFile + "\""}>${P.dl === p.id ? UI.dlBusy : (p.file && p.file.id ? "⬇ " + UI.dl : UI.noFile)}</button>` : ""}
    </div></article>`;
}

function panel(){
  if(!P.open) return "";
  const items = cartItems();
  let body;
  if(P.step === "done" && P.done){
    body = `<div class="sp-done"><div class="sp-ok">✓</div><h3>${esc(t(UI.okTitle))}</h3><p class="mono">${esc(P.done.id)}</p><p>${esc(t(UI.okText))} <b>${esc(P.done.email)}</b></p>
      ${P.done.payUrl ? `<a class="btn btn-sun" href="${esc(P.done.payUrl)}" target="_blank" rel="noopener">${esc(t(UI.pay))} · ${esc(money(P.done.total))} ↗</a>` : P.done.total ? `<p class="small">${esc(t(ET.D().shop.payNote))}</p>` : `<p class="small">${esc(t(UI.okFree))}</p>`}
      <button class="btn btn-ghost" data-shop="close">${esc(t(UI.more))}</button></div>`;
  }else if(!items.length){
    body = `<p class="muted">${esc(t(UI.empty))}</p>`;
  }else if(P.step === "form"){
    const merch = items.some(x => !x.p.digital), F = P.form;
    body = `<form class="sp-form" novalidate>
      <label>${esc(t(UI.name))}<input name="name" autocomplete="name" required maxlength="80" value="${esc(F.name)}"></label>
      <label>${esc(t(UI.email))}<input name="email" type="email" autocomplete="email" required maxlength="120" value="${esc(F.email)}"></label>
      ${merch ? `<label>${esc(t(UI.phone))}<input name="phone" type="tel" autocomplete="tel" maxlength="40" value="${esc(F.phone)}"></label>` : ""}
      <label>${esc(t(UI.comment))}<textarea name="comment" rows="2" maxlength="600">${esc(F.comment)}</textarea></label>
      <label class="chk"><input type="checkbox" name="agree" ${F.agree ? "checked" : ""}> <span>${esc(t(UI.agree))}</span></label>
      <div class="sp-total"><span>${esc(t(UI.total))}</span><b>${esc(money(cartTotal()))}</b></div>
      ${P.msg ? `<p class="msg-err">${esc(P.msg)}</p>` : ""}
      <button class="btn btn-sun" type="submit" ${P.busy ? "disabled" : ""}>${esc(t(P.busy ? UI.sending : UI.send))}</button>
      <p class="small">🔒 ${esc(t(UI.secure))}</p>${ET.DEMO ? `<p class="small">${esc(t(UI.demo))}</p>` : ""}
    </form>`;
  }else{
    body = `<ul class="sp-list">${items.map(({ p, qty }) => `<li><span class="sp-th c-${esc(p.cat)}">${cover(p)}</span><div><b>${esc(t(p.name))}</b><span class="small">${esc(money(p.price))}</span></div>
      ${p.digital ? "" : `<span class="qty"><button data-qty="${esc(p.id)}|-1" aria-label="−">−</button><b>${qty}</b><button data-qty="${esc(p.id)}|1" aria-label="+">+</button></span>`}
      <button class="icon-x" data-rm="${esc(p.id)}" aria-label="✕">✕</button></li>`).join("")}</ul>
      <div class="sp-total"><span>${esc(t(UI.total))}</span><b>${esc(money(cartTotal()))}</b></div>
      <button class="btn btn-sun" data-shop="form">${esc(t(UI.checkout))} →</button>`;
  }
  const anim = P.anim ? " anim" : ""; P.anim = false;
  return `<div class="sp-back${anim}" data-shop="close"></div><aside class="shop-panel${anim}" role="dialog" aria-label="${esc(t(UI.cart))}">
    <div class="sp-head"><h3>${esc(t(UI.cart))}</h3><button class="icon-x" data-shop="close" aria-label="✕">✕</button></div>${body}</aside>`;
}

function paint(){
  const D = ET.D(), sh = D.shop;
  document.title = t(sh.title) + " · " + D.brand.name;
  const cats = ["all", ...new Set(products().map(p => p.cat))];
  const list = products().filter(p => P.cat === "all" || p.cat === P.cat);
  document.getElementById("app").innerHTML = `
  ${ET.header([["index.html#season", t(D.season.title)], ["index.html#shop", t(sh.title)]])}
  <main class="sub">
    <section class="band deep sub-hero shop-hero"><div class="wrap">
      <a class="crumb mono" href="index.html">← ${esc(D.brand.name)}</a>
      <h1>${esc(t(sh.title))}</h1><p class="lead">${esc(t(sh.lead))}</p>
      ${ET.admin() ? `<div class="adm-box"><b>${UI.adminNote}</b></div>` : ""}
    </div></section>
    <section class="band"><div class="wrap">
      <div class="seg shop-seg" role="group">${cats.map(c => `<button data-scat="${esc(c)}" aria-pressed="${P.cat === c}">${esc(t(UI.cats[c] || c))}</button>`).join("")}</div>
      <div class="pgrid">${list.map(card).join("")}</div>
    </div></section>
  </main>
  ${ET.footer()}
  <button class="cart-fab${cartCount() ? " has" : ""}" data-shop="open" aria-label="${esc(t(UI.cart))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><b>${cartCount()}</b></button>
  ${panel()}`;
  ET.painted();
  const hash = location.hash.slice(1);
  if(hash.startsWith("p-") && !P.scrolled){ P.scrolled = true; const n = document.getElementById(hash); if(n){ n.scrollIntoView({ block:"center" }); n.classList.add("hl"); } }
}

async function submit(form){
  const f = Object.fromEntries(new FormData(form).entries());
  if(String(f.name || "").trim().length < 2){ P.msg = t(UI.errName); return paint(); }
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(f.email || "").trim())){ P.msg = t(UI.errEmail); return paint(); }
  if(!f.agree){ P.msg = t(UI.errAgree); return paint(); }
  P.busy = true; P.msg = ""; paint();
  const items = cartItems().map(x => ({ id: x.p.id, qty: x.qty }));
  try{
    let j;
    if(ET.DEMO){ j = { ok:true, id:"ET-DEMO", total: cartTotal(), payUrl: ET.D().shop.payUrl || "" }; }
    else j = await ET.api("order", { name: f.name, email: f.email, phone: f.phone || "", comment: f.comment || "", items, lang: S.lang });
    if(!j.ok) throw new Error(j.error);
    P.done = { id: j.id, email: String(f.email).trim(), total: j.total, payUrl: j.payUrl };
    P.step = "done"; cart = {}; saveCart(); P.form = { name: P.form.name, email: P.form.email };
  }catch{ P.msg = t(UI.errNet); }
  P.busy = false; paint();
}

async function teamDownload(id){
  if(P.dl) return;
  P.dl = id; paint();
  try{
    const j = await ET.api("file", { token: S.token, key: "product", id });
    if(!j.ok) throw new Error(j.error);
    ET.download(j.name, j.mime, j.data);
  }catch(err){ alert(err.message === "auth" ? "Сессия истекла: войдите заново на главной (кнопка «Вход для команды» внизу)." : err.message === "not_found" ? UI.noFile : "Не получилось скачать."); }
  P.dl = ""; paint();
}

document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("[data-add],[data-scat],[data-shop],[data-qty],[data-rm],[data-dl]");
  if(!a) return;
  const d = a.dataset;
  if(d.scat){ P.cat = d.scat; paint(); return; }
  if(d.add){ if(cart[d.add]){ P.open = true; P.anim = true; P.step = "cart"; } else { cart[d.add] = 1; saveCart(); a.closest(".pcard")?.animate([{ transform:"scale(1)" }, { transform:"scale(1.03)" }, { transform:"scale(1)" }], { duration:300 }); } paint(); return; }
  if(d.qty){ const [id, k] = d.qty.split("|"); cart[id] = Math.max(1, Math.min(20, (cart[id] || 1) + +k)); saveCart(); paint(); return; }
  if(d.rm){ delete cart[d.rm]; saveCart(); paint(); return; }
  if(d.dl){ teamDownload(d.dl); return; }
  if(d.shop === "open"){ P.open = true; P.anim = true; P.step = "cart"; P.msg = ""; paint(); return; }
  if(d.shop === "close"){ P.open = false; if(P.step === "done"){ P.step = "cart"; P.done = null; } paint(); return; }
  if(d.shop === "form"){ P.step = "form"; P.msg = ""; paint(); setTimeout(() => document.querySelector(".sp-form input")?.focus(), 50); return; }
});
// введённое в форму переживает перерисовку панели
document.addEventListener("input", e => { const x = e.target; if(x.closest && x.closest(".sp-form") && x.name) P.form[x.name] = x.type === "checkbox" ? x.checked : x.value; });
document.addEventListener("change", e => { const x = e.target; if(x.closest && x.closest(".sp-form") && x.type === "checkbox") P.form[x.name] = x.checked; });
document.addEventListener("submit", e => { if(e.target.matches(".sp-form")){ e.preventDefault(); submit(e.target); } });
document.addEventListener("keydown", e => { if(e.key === "Escape" && P.open){ P.open = false; paint(); } });

ET.mount(paint);
paint();
ET.load().then(paint);
})();
