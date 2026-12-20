/* ===== GarrysMarket · сервер «Саратов» ===== */

const SERVER = "Саратов";

// ---------- Каталог ----------
const PRODUCTS = [
  // Привилегии
  { id:"vip",     cat:"privileges", emoji:"🥉", name:"VIP",            desc:"Базовые привилегии игрока на месяц.", perks:["Кит /vipmap","Цветной ник","2 доп. слота"], price:99,  old:null, badge:"hit", pop:10 },
  { id:"premium", cat:"privileges", emoji:"🥈", name:"Premium",        desc:"Расширенные возможности для комфортной игры.", perks:["Всё из VIP","Аренда жилья x3","Личная машина","/heal раз в 10 мин"], price:249, old:299, badge:"sale", pop:9 },
  { id:"gold",    cat:"privileges", emoji:"🥇", name:"Gold",           desc:"Золотой статус с приоритетом и бонусами.", perks:["Всё из Premium","Приоритет входа","Кейс «Золотой» в подарок","x1.5 к опыту"], price:499, old:null, badge:"hit", pop:8 },
  { id:"platinum",cat:"privileges", emoji:"💠", name:"Platinum",       desc:"Максимальные привилегии на сервере Саратов.", perks:["Всё из Gold","Личный гараж","Транспорт на баланс","Смена ника без админа"], price:899, old:1099, badge:"sale", pop:6 },

  // Валюта
  { id:"money100k", cat:"currency", emoji:"💵", name:"100 000 ₽ (игровые)", desc:"Внутриигровая валюта на персонажа.", perks:[], price:49, old:null, badge:null, pop:7 },
  { id:"money500k", cat:"currency", emoji:"💰", name:"500 000 ₽ (игровые)", desc:"Выгодный пакет игровой валюты.", perks:[], price:199, old:245, badge:"sale", pop:8 },
  { id:"money1m",   cat:"currency", emoji:"🏦", name:"1 000 000 ₽ (игровые)", desc:"Крупный капитал: бизнес и недвижимость.", perks:[], price:349, old:null, badge:"hit", pop:9 },

  // Кейсы
  { id:"case_bronze", cat:"cases", emoji:"📦", name:"Кейс «Бронзовый»", desc:"Случайный приз: валюта, скины или шанс на VIP.", perks:["Шанс на VIP — 5%"], price:59, old:null, badge:null, pop:6 },
  { id:"case_gold",   cat:"cases", emoji:"🎁", name:"Кейс «Золотой»", desc:"Улучшенный дроп: до 1 млн игровых рублей.", perks:["Шанс на Premium — 3%"], price:149, old:179, badge:"sale", pop:8 },
  { id:"case_legends",cat:"cases", emoji:"🏆", name:"Кейс «Легенды Саратова»", desc:"Топовый кейс: Platinum, редкие машины, скины оружия.", perks:["Гарантированный приз от 50K ₽"], price:399, old:null, badge:"new", pop:7 },

  // Слоты
  { id:"slot_char",  cat:"slots", emoji:"🧍", name:"+1 слот персонажа", desc:"Дополнительный персонаж на аккаунт.", perks:["Навсегда"], price:79, old:null, badge:null, pop:5 },
  { id:"slot_house", cat:"slots", emoji:"🏠", name:"+2 слота недвижимости", desc:"Больше домов и квартир в собственность.", perks:["Навсегда"], price:149, old:null, badge:null, pop:4 },

  // Разблокировки
  { id:"unlock_job",   cat:"unlock", emoji:"💼", name:"Разблок любой работы", desc:"Снять ограничение на выбор профессии (судья, мэр и т.д.).", perks:["Кроме frp_*"], price:129, old:null, badge:null, pop:5 },
  { id:"unlock_faction",cat:"unlock", emoji:"🚔", name:"Заявка в фракцию (приоритет)", desc:"Быстрое рассмотрение заявки в гос. структуру.", perks:["Ответ до 24 часов"], price:199, old:null, badge:"new", pop:4 },
  { id:"nick_change",  cat:"unlock", emoji:"✏️", name:"Смена ника без админа", desc:"Одноразовая команда /setname.", perks:["1 использование"], price:49, old:null, badge:null, pop:3 },
];

// ---------- Состояние ----------
let cart = loadCart();
let activeCat = "all";
let query = "";
let sortMode = "default";

function loadCart(){
  try{ return JSON.parse(localStorage.getItem("gm_cart_saratov")) || {}; }
  catch{ return {}; }
}
function saveCart(){ localStorage.setItem("gm_cart_saratov", JSON.stringify(cart)); }

const fmt = n => n.toLocaleString("ru-RU");

// ---------- Рендер каталога ----------
// Категория товара -> id грида, в который он попадает
const GRID_BY_CAT = {
  privileges: "grid-privileges",
  currency:   "grid-currency",
  cases:      "grid-cases",
  slots:      "grid-misc",
  unlock:     "grid-misc",
};

function cardHTML(p){
  const inCart = cart[p.id]?.qty > 0;
  const badge = p.badge ? `<span class="badge badge-${p.badge}">${{hit:"ХИТ",sale:"СКИДКА",new:"NEW"}[p.badge]}</span>` : "";
  const perks = p.perks.length ? `<ul class="perks">${p.perks.map(x=>`<li>${x}</li>`).join("")}</ul>` : "";
  const old = p.old ? `<span class="old-price">${fmt(p.old)} ₽</span>` : "";
  return `
    <div class="card" data-id="${p.id}" data-cat="${p.cat}">
      <div class="card-top"><span class="card-emoji">${p.emoji}</span>${badge}</div>
      <h3>${p.name}</h3>
      <div class="desc">${p.desc}</div>
      ${perks}
      <div class="price-row">
        <span class="price">${fmt(p.price)} <span class="rub">₽</span></span>${old}
      </div>
      <button class="btn buy-btn ${inCart?"added":""}" data-buy="${p.id}">
        ${inCart ? "✔ В корзине ("+cart[p.id].qty+")" : "В корзину"}
      </button>
    </div>`;
}

function visibleProducts(){
  let list = PRODUCTS.filter(p =>
    (activeCat==="all" || p.cat===activeCat) &&
    (p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query))
  );
  if(sortMode==="cheap") list.sort((a,b)=>a.price-b.price);
  else if(sortMode==="expensive") list.sort((a,b)=>b.price-a.price);
  else list.sort((a,b)=>b.pop-a.pop);
  return list;
}

function renderCatalog(){
  const list = visibleProducts();

  // очистить все гриды
  document.querySelectorAll(".block .grid").forEach(g => g.innerHTML = "");

  // сгруппировать товары по целевым гридам
  const byGrid = {};
  list.forEach(p => {
    const gid = GRID_BY_CAT[p.cat];
    (byGrid[gid] = byGrid[gid] || []).push(p);
  });
  Object.entries(byGrid).forEach(([gid, items]) => {
    document.getElementById(gid).innerHTML = items.map(cardHTML).join("");
  });

  document.getElementById("emptyMsg").classList.toggle("hidden", list.length > 0);
  document.querySelectorAll(".block").forEach(b => {
    const g = b.querySelector(".grid");
    b.style.display = (g && g.children.length) ? "" : "none";
  });
}

// ---------- Корзина ----------
const cartPanel = document.getElementById("cartPanel");
const overlay   = document.getElementById("overlay");

function openCart(open=true){
  cartPanel.classList.toggle("open", open);
  overlay.classList.toggle("hidden", !open);
}

function addToCart(id){
  cart[id] = cart[id] ? {qty: cart[id].qty+1} : {qty:1};
  saveCart(); renderCart(); renderCatalog(); toast("Добавлено в корзину: " + PRODUCTS.find(p=>p.id===id).name);
}
function changeQty(id, d){
  if(!cart[id]) return;
  cart[id].qty += d;
  if(cart[id].qty<=0) delete cart[id];
  saveCart(); renderCart(); renderCatalog();
}
function removeItem(id){ delete cart[id]; saveCart(); renderCart(); renderCatalog(); }

function cartItems(){
  return Object.keys(cart).map(id => ({ product: PRODUCTS.find(p=>p.id===id), qty: cart[id].qty })).filter(x=>x.product);
}

function renderCart(){
  const items = cartItems();
  const body = document.getElementById("cartBody");
  const count = items.reduce((s,i)=>s+i.qty,0);
  const total = items.reduce((s,i)=>s+i.product.price*i.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = fmt(total)+" ₽";

  if(!items.length){
    body.innerHTML = `<div class="cart-empty">Корзина пуста — добавьте товары из каталога 😉</div>`;
    return;
  }
  body.innerHTML = items.map(({product:p, qty}) => `
    <div class="cart-item">
      <span class="ci-emoji">${p.emoji}</span>
      <div class="ci-info">
        <h4>${p.name}</h4>
        <div class="ci-price">${fmt(p.price)} ₽ × ${qty} = <b>${fmt(p.price*qty)} ₽</b></div>
      </div>
      <div class="qty">
        <button data-minus="${p.id}">−</button><span>${qty}</span><button data-plus="${p.id}">+</button>
      </div>
      <button class="ci-remove" data-remove="${p.id}" title="Убрать">🗑</button>
    </div>`).join("");
}

// ---------- Оформление ----------
function checkout(){
  const items = cartItems();
  if(!items.length){ toast("Корзина пуста!"); return; }
  const steam = document.getElementById("steamId").value.trim();
  if(!/^\d{17}$/.test(steam)){
    toast("Укажите корректный SteamID64 (17 цифр)");
    document.getElementById("steamId").focus();
    return;
  }
  const total = items.reduce((s,i)=>s+i.product.price*i.qty,0);
  const orderNo = "SRV-" + Math.floor(100000 + Math.random()*900000);
  document.getElementById("successText").innerHTML =
    `Заказ <b>${orderNo}</b> на сервере <b>«${SERVER}»</b> принят.<br>
     Товаров: ${items.reduce((s,i)=>s+i.qty,0)} шт. · Сумма: <b>${fmt(total)} ₽</b>.<br>
     SteamID: <code>${steam}</code><br><br>
     Это демо-магазин: реальная оплата не проводится. На боевом проекте здесь подключается платёжный шлюз и автовыдача.`;
  document.getElementById("successModal").classList.remove("hidden");
  cart = {}; saveCart(); renderCart(); renderCatalog(); openCart(false);
}

// ---------- Toast ----------
let toastTimer;
function toast(msg){
  let t = document.getElementById("toast");
  if(!t){
    t = document.createElement("div");
    t.id = "toast"; t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(()=>t.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 2200);
}

// ---------- События ----------
document.addEventListener("click", e => {
  const buy = e.target.closest("[data-buy]");   if(buy) return addToCart(buy.dataset.buy);
  const plus = e.target.closest("[data-plus]"); if(plus) return changeQty(plus.dataset.plus, 1);
  const minus = e.target.closest("[data-minus]");if(minus) return changeQty(minus.dataset.minus, -1);
  const rem = e.target.closest("[data-remove]"); if(rem) return removeItem(rem.dataset.remove);
});

document.getElementById("cartBtn").onclick   = () => openCart(true);
document.getElementById("cartClose").onclick = () => openCart(false);
overlay.onclick = () => openCart(false);
document.getElementById("checkoutBtn").onclick = checkout;
document.getElementById("successClose").onclick = () => document.getElementById("successModal").classList.add("hidden");

document.getElementById("searchInput").addEventListener("input", e => {
  query = e.target.value.trim().toLowerCase(); renderCatalog();
});
document.getElementById("sortSelect").addEventListener("change", e => {
  sortMode = e.target.value; renderCatalog();
});
document.getElementById("categoryChips").addEventListener("click", e => {
  const chip = e.target.closest(".chip"); if(!chip) return;
  document.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));
  chip.classList.add("active");
  activeCat = chip.dataset.cat;
  renderCatalog();
});

// Живой онлайн (имитация)
setInterval(() => {
  const n = 140 + Math.floor(Math.random()*35);
  document.getElementById("onlineCount").textContent = `${n}/200`;
}, 5000);

// ---------- Старт ----------
renderCatalog();
renderCart();
