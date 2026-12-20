/* DayZ «Саратов» — магазин игровых товаров */

const PRODUCTS = [
  // ─── Наборы (kits) ───
  { id: "kit-scout", cat: "kits", emoji: "🎒", title: "Набор «Разведчик»",
    desc: "Стартовый набор для быстрого старта после вайпа.",
    feats: ["Ветровка M65, берцы, рюкзак ASSAULT", "Makarov PM + 3 магазина", "Бинокль, компас, фонарик"],
    price: 149, old: null, badge: "hit" },
  { id: "kit-military", cat: "kits", emoji: "🪖", title: "Набор «Военный»",
    desc: "Полный милитари-экип: броня, шлем, автомат.",
    feats: ["Гилли-костюм или NbH-защита, шлем Altyn", "AKM + коллиматор, 6 магазинов 7.62", "Антисептики, еда на 3 дня, спальный мешок"],
    price: 590, old: 749, badge: "sale" },
  { id: "kit-sniper", cat: "kits", emoji: "🎯", title: "Набор «Снайпер»",
    desc: "Для охоты на людей издалека. Патроны — тоже здесь.",
    feats: ["SVD + ПСО-1, маскхалат", "60 патронов 7.62×54", "Снайперская винтовка скрывается в камуфляже"],
    price: 790, old: null, badge: "new" },
  { id: "kit-doctor", cat: "kits", emoji: "⛑️", title: "Набор «Медик»",
    desc: "Всё для лечения отряда: от бинтов до морфина.",
    feats: ["Рюкзак ALICE medic, аптечка гражданская ×5", "Кровь всех групп ×4, морфин ×3", "Шприцы, хирургические иглы, стерильные бинты"],
    price: 350, old: null, badge: null },

  // ─── Оружие ───
  { id: "w-m4a1", cat: "weapons", emoji: "🔫", title: "M4A1 + обвес",
    desc: "Автомат с прикладом, цевьём и коллиматором.",
    feats: ["Комплект: Soporte stock, RIS, Red Dot", "4 магазина 5.56", "Выдача ящиком связи"],
    price: 480, old: 560, badge: "sale" },
  { id: "w-vss", cat: "weapons", emoji: "🧨", title: "VSS Vintorez",
    desc: "Бесшумная снайперка — тихая смерть для базы.",
    feats: ["Патроны 9×39 — 40 шт.", "ПСО-1 оптика", "Идеальна для рейдов ночью"],
    price: 620, old: null, badge: "hit" },
  { id: "w-mp5", cat: "weapons", emoji: "💥", title: "MP5 + глушитель",
    desc: "Компактный ПП для зачистки домов.",
    feats: ["Глушитель, тактический фонарь", "5 магазинов 9×19", "Быстрая перезарядка"],
    price: 390, old: null, badge: null },

  // ─── Транспорт ───
  { id: "v-uaaz", cat: "vehicles", emoji: "🚙", title: "УАЗ Explorer",
    desc: "Проходимый внедорожник. Спавн на базе админа, забирайте ключом.",
    feats: ["Полный бак, огнетушитель, домкрат", "Запаска и канистра 5л в комплекте", "Место в гараже до конца вайпа"],
    price: 690, old: 890, badge: "sale" },
  { id: "v-ada", cat: "vehicles", emoji: "🛵", title: "Татаровка (мото Ada)",
    desc: "Лёгкий мотоцикл — быстро уехать от погони.",
    feats: ["Бак полный, инструменты в седле", "Дешевле машины, манёвреннее"],
    price: 250, old: null, badge: null },
  { id: "v-hunter", cat: "vehicles", emoji: "🏎️", title: "Воевода (Sedan)",
    desc: "Гражданский седан для мирных (относительно) прогулок.",
    feats: ["Полный комплект инструментов", "Магнитола и солнечные очки — бонусом"],
    price: 450, old: null, badge: null },

  // ─── База / стройка ───
  { id: "b-tent", cat: "base", emoji: "⛺", title: "Полевая палатка + печка",
    desc: "Мобильный лагерь: ночёвка, готовка, хранение.",
    feats: ["Armed forces tent, печь с трубой", "Топливо и котелок в комплекте"],
    price: 320, old: null, badge: null },
  { id: "b-barrel", cat: "base", emoji: "🛢️", title: "Ящики хранения ×4",
    desc: "Четыре боевых ящика для лута базы.",
    feats: ["Military ammo box ×4", "Ставятся на любой территории"],
    price: 210, old: 260, badge: "sale" },

  // ─── Расходники ───
  { id: "f-food", cat: "consumables", emoji: "🥫", title: "Пайка на неделю",
    desc: "Еда и вода, чтобы не умереть от голода между рейдами.",
    feats: ["Тушёнка ×14, вода 0.5л ×14", "Энергетики и шоколад для бега", "Соль и спички для готовки"],
    price: 120, old: null, badge: null },
  { id: "f-ammo", cat: "consumables", emoji: "📦", title: "Ящик патронов (микс)",
    desc: "5.56, 7.62×39, 9×19 — по 30 каждого калибра.",
    feats: ["90 патронов трёх калибров", "Патронный ящик — удобно хранить"],
    price: 180, old: null, badge: "hit" },

  // ─── Валюта / привилегии ───
  { id: "c-coins", cat: "currency", emoji: "🪙", title: "Крышки ×5000",
    desc: "Внутриигровая валюта для торговли с игроками и NPC-торговцами.",
    feats: ["Мгновенное зачисление на персонажа", "Курс фиксирован на вайп"],
    price: 199, old: null, badge: null },
  { id: "p-vip", cat: "currency", emoji: "⭐", title: "VIP на 30 дней",
    desc: "Привилегия на сервере «Саратов».",
    feats: ["+2 слота сохранения (база не развалится)", "Цветной ник в чате, /stats, /whereis", "Резервный слот входа при полном сервере"],
    price: 299, old: 399, badge: "sale" },
];

const CATEGORIES = [
  { key: "all", label: "Все" },
  { key: "kits", label: "Наборы" },
  { key: "weapons", label: "Оружие" },
  { key: "vehicles", label: "Транспорт" },
  { key: "base", label: "База" },
  { key: "consumables", label: "Расходники" },
  { key: "currency", label: "Валюта и VIP" },
];

const fmt = n => n.toLocaleString("ru-RU") + " ₽";

// ─── Состояние ───
let cart = JSON.parse(localStorage.getItem("dayz_cart") || "{}");
let activeCat = "all";
let query = "";
let sortMode = "default";

// ─── DOM ───
const $ = s => document.querySelector(s);
const grid = $("#productGrid"), chipsBox = $("#categoryChips");
const cartPanel = $("#cartPanel"), overlay = $("#overlay"), modal = $("#orderModal");

// ─── Чипы категорий ───
CATEGORIES.forEach(c => {
  const b = document.createElement("button");
  b.className = "chip" + (c.key === activeCat ? " active" : "");
  b.textContent = c.label;
  b.dataset.cat = c.key;
  b.onclick = () => {
    activeCat = c.key;
    document.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x.dataset.cat === c.key));
    render();
  };
  chipsBox.appendChild(b);
});

// ─── Каталог ───
function filtered() {
  let list = PRODUCTS.filter(p =>
    (activeCat === "all" || p.cat === activeCat) &&
    (!query || (p.title + " " + p.desc).toLowerCase().includes(query))
  );
  if (sortMode === "asc") list = [...list].sort((a, b) => a.price - b.price);
  if (sortMode === "desc") list = [...list].sort((a, b) => b.price - a.price);
  return list;
}

function render() {
  const list = filtered();
  grid.innerHTML = "";
  $("#emptyMsg").classList.toggle("hidden", list.length > 0);
  for (const p of list) {
    const el = document.createElement("article");
    el.className = "card";
    const badgeHtml = p.badge
      ? `<span class="badge ${p.badge}">${{ hit: "Хит", sale: "Скидка", new: "Новинка" }[p.badge]}</span>` : "";
    el.innerHTML = `
      ${badgeHtml}
      <div class="card-img">${p.emoji}</div>
      <div class="card-body">
        <span class="card-cat">${CATEGORIES.find(c => c.key === p.cat)?.label || ""}</span>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.desc}</p>
        <ul class="card-feats">${p.feats.map(f => `<li>${f}</li>`).join("")}</ul>
        <div class="prices">
          <span class="price">${fmt(p.price)}</span>
          ${p.old ? `<span class="old-price">${fmt(p.old)}</span>` : ""}
        </div>
      </div>
      <button class="add-btn" data-id="${p.id}">В корзину</button>`;
    grid.appendChild(el);
  }
}

grid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  cart[btn.dataset.id] = (cart[btn.dataset.id] || 0) + 1;
  saveCart();
  btn.textContent = "✓ Добавлено";
  btn.classList.add("added");
  setTimeout(() => { btn.textContent = "В корзину"; btn.classList.remove("added"); }, 900);
});

// ─── Поиск / сортировка ───
$("#searchInput").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); render(); });
$("#sortSelect").addEventListener("change", e => { sortMode = e.target.value; render(); });

// ─── Корзина ───
function saveCart() { localStorage.setItem("dayz_cart", JSON.stringify(cart)); renderCart(); }
function cartEntries() { return Object.entries(cart).filter(([id, q]) => q > 0 && PRODUCTS.some(p => p.id === id)); }
function cartTotal() { return cartEntries().reduce((s, [id, q]) => s + PRODUCTS.find(p => p.id === id).price * q, 0); }

function renderCart() {
  const items = cartEntries();
  $("#cartCount").textContent = items.reduce((s, [, q]) => s + q, 0);
  $("#cartTotal").textContent = fmt(cartTotal());
  const box = $("#cartItems");
  box.innerHTML = "";
  if (!items.length) {
    box.innerHTML = `<p class="cart-empty">Корзина пуста.<br>Добавьте набор выживальщика 🎒</p>`;
    return;
  }
  for (const [id, qty] of items) {
    const p = PRODUCTS.find(x => x.id === id);
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="ci-emoji">${p.emoji}</div>
      <div class="ci-info">
        <div class="ci-title">${p.title}</div>
        <div class="ci-price">${fmt(p.price)} × ${qty} = <b>${fmt(p.price * qty)}</b></div>
      </div>
      <div class="ci-qty">
        <button data-a="dec" data-id="${id}">−</button><span>${qty}</span><button data-a="inc" data-id="${id}">+</button>
        <button class="ci-remove" data-a="rm" data-id="${id}" title="Убрать">✕</button>
      </div>`;
    box.appendChild(row);
  }
}

$("#cartItems").addEventListener("click", e => {
  const b = e.target.closest("button[data-a]");
  if (!b) return;
  const id = b.dataset.id;
  if (b.dataset.a === "inc") cart[id]++;
  if (b.dataset.a === "dec") cart[id] = Math.max(0, cart[id] - 1);
  if (b.dataset.a === "rm") cart[id] = 0;
  if (!cart[id]) delete cart[id];
  saveCart();
});

function openCart(open = true) {
  cartPanel.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
  cartPanel.setAttribute("aria-hidden", String(!open));
}
$("#cartBtn").onclick = () => openCart(true);
$("#cartClose").onclick = () => openCart(false);
overlay.onclick = () => { openCart(false); closeModal(); };

// ─── Оформление заказа ───
$("#checkoutBtn").onclick = () => {
  if (!cartEntries().length) { $("#paySubmit").disabled = false; flashEmpty(); return; }
  $("#paySum").textContent = "· " + fmt(cartTotal());
  openCart(false);
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
};

function flashEmpty() {
  const el = $("#cartItems");
  el.innerHTML = `<p class="cart-empty" style="color:var(--danger)">Сначала добавьте товар!</p>`;
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

$("#paySubmit").onclick = () => {
  const sid = $("#steamIdInput").value.trim();
  const err = $("#formError");
  if (!/^\d{17}$/.test(sid)) {
    err.textContent = "SteamID64 должен содержать ровно 17 цифр (пример: 76561198012345678)";
    err.classList.remove("hidden");
    return;
  }
  err.classList.add("hidden");
  const orderNo = "DZ-" + Date.now().toString(36).toUpperCase().slice(-6);
  $("#modalTitle").textContent = "Заказ оформлен";
  $("#modalBody").innerHTML = `
    <div class="ok-center">
      <span class="success-ico">✅</span>
      <p>Номер заказа: <span class="order-no">${orderNo}</span></p>
      <p style="margin-top:8px;color:var(--muted);font-size:.9rem">
        Товары будут доставлены персонажу (SteamID ${sid.slice(0, 6)}…${sid.slice(-3)}) в течение 2 минут
        после подтверждения оплаты. Проверьте ящик связи на базе спавна.
      </p>
      <button class="btn btn-primary full" style="margin-top:18px" onclick="location.reload()">Отлично!</button>
    </div>`;
  cart = {};
  saveCart();
};

// ─── Имитация онлайна сервера ───
(function onlineSim() {
  let players = 38;
  const tick = () => {
    players = Math.min(60, Math.max(12, players + Math.round((Math.random() - 0.45) * 4)));
    $("#onlineCount").textContent = `${players}/60`;
    $("#slotsText").textContent = `${players} / 60 слотов занято`;
    $("#slotsFill").style.width = (players / 60 * 100) + "%";
  };
  tick();
  setInterval(tick, 5000);
})();

render();
renderCart();
