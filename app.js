const products = [
  {
    id: 'toplam', cat: 'yotoq', name: 'Choyshab toʻplami', note: '22 momme, oq yoki sut rang. Choyshab, odeyal jildi, 2 ta yostiq jildi.', img: 'choyshab.jpg',
    sizes: { '1,5 kishilik': 3900000, '2 kishilik': 4900000, 'Yevro': 5600000 }
  },
  {
    id: 'yostiq', cat: 'yotoq', name: 'Yostiq jildi', note: '22 momme, yashirin zamok bilan. Soch va teri uchun eng koʻp olinadi.', img: 'pilla.jpg',
    sizes: { '50×70': 590000, '70×70': 690000 }
  },
  {
    id: 'adras', cat: 'romol', name: 'Adras roʻmol', note: 'Qoʻlda boʻyalgan ipak-paxta aralash. Har bir naqsh — yagona.', img: 'dastgoh.jpg',
    sizes: { '90×90': 420000, '70×180': 520000 }
  },
  {
    id: 'shoyi', cat: 'romol', name: 'Shoyi roʻmol', note: 'Sof ipak, yengil va tiniq rangli. Sakkizta rangda.', img: 'rangli.jpg',
    sizes: { '90×90': 380000 }
  }
];

const momme = {
  16: ['Yengil va yupqa', 'Roʻmol va bluzkalar uchun. Choyshab uchun tavsiya qilmaymiz — tez yupqalashadi.', 45],
  19: ['Oʻrtacha', 'Yostiq jildi uchun yaxshi tanlov. Choyshabda 2–3 yil xizmat qiladi.', 62],
  22: ['Choyshab uchun eng yaxshisi', 'Bizning toʻplamlar shu zichlikda. Toʻgʻri yuvilsa 5–7 yil chiroyini yoʻqotmaydi.', 80],
  25: ['Juda qalin', 'Ogʻir va mustahkam, lekin 30–40% qimmatroq. Buyurtma asosida tikamiz, 3 hafta.', 100]
};

const STORE = 'ipakchi-cart';
const GIFT = 45000;
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const som = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' soʻm';

let cart = [];
try { cart = JSON.parse(localStorage.getItem(STORE)) || []; } catch { cart = []; }
const save = () => localStorage.setItem(STORE, JSON.stringify(cart));

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

function renderProducts(f = 'all') {
  $('#products').innerHTML = products.filter((p) => f === 'all' || p.cat === f).map((p) => {
    const sizes = Object.keys(p.sizes);
    return `
      <article class="product" data-id="${p.id}">
        <img src="img/${p.img}" alt="${p.name}" loading="lazy" width="960" height="640">
        <h3>${p.name}</h3>
        <p class="muted small">${p.note}</p>
        <div class="sizes">${sizes.map((s, i) => `<button class="size ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>`).join('')}</div>
        <div class="product-foot">
          <strong class="price">${som(p.sizes[sizes[0]])}</strong>
          <button class="btn btn-dark btn-sm" data-add>Savatga</button>
        </div>
      </article>`;
  }).join('');
}

function renderCart() {
  const valid = cart.filter((c) => products.some((p) => p.id === c.id && p.sizes[c.size]));
  cart = valid;
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const gift = $('#gift').checked && count ? GIFT : 0;
  const sum = cart.reduce((s, c) => s + c.qty * products.find((p) => p.id === c.id).sizes[c.size], 0) + gift;
  $('#cartCount').textContent = count;
  $('#cartCount').classList.toggle('show', count > 0);
  $('#cartItems').innerHTML = cart.length ? cart.map((c, i) => {
    const p = products.find((x) => x.id === c.id);
    return `
      <div class="cart-item">
        <img src="img/${p.img}" alt="" width="56" height="56">
        <div><p class="ci-name">${p.name}</p><p class="muted small">${c.size} · ${som(p.sizes[c.size] * c.qty)}</p></div>
        <div class="qty">
          <button data-dec="${i}" aria-label="Kamaytirish"><i class="fa-solid fa-minus"></i></button>
          <span>${c.qty}</span>
          <button data-inc="${i}" aria-label="Koʻpaytirish"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>`;
  }).join('') : '<p class="empty">Savat boʻsh.</p>';
  $('#cartTotal').textContent = som(sum);
  $('#checkout').disabled = !cart.length;
}

function setMomme(m) {
  const [title, text, pct] = momme[m];
  $$('.m-tab').forEach((t) => t.classList.toggle('active', t.dataset.m === String(m)));
  $('#mommeTitle').textContent = `${m} momme — ${title.toLowerCase()}`;
  $('#mommeText').textContent = text;
  $('#mommeBar').style.width = pct + '%';
}

function setCart(open) {
  $('#cart').classList.toggle('open', open);
  $('#overlay').classList.toggle('show', open);
  $('#cart').setAttribute('aria-hidden', String(!open));
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  setMomme(22);

  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    $$('.chip').forEach((c) => c.classList.toggle('active', c === b));
    renderProducts(b.dataset.f);
  });

  $('#products').addEventListener('click', (e) => {
    const card = e.target.closest('.product');
    if (!card) return;
    const p = products.find((x) => x.id === card.dataset.id);
    const sizeBtn = e.target.closest('.size');
    if (sizeBtn) {
      card.querySelectorAll('.size').forEach((s) => s.classList.toggle('active', s === sizeBtn));
      card.querySelector('.price').textContent = som(p.sizes[sizeBtn.dataset.size]);
    }
    if (e.target.closest('[data-add]')) {
      const size = card.querySelector('.size.active').dataset.size;
      const found = cart.find((c) => c.id === p.id && c.size === size);
      if (found) found.qty++; else cart.push({ id: p.id, size, qty: 1 });
      save();
      renderCart();
      toast(`${p.name} (${size}) savatga qoʻshildi`);
    }
  });

  $('#cartItems').addEventListener('click', (e) => {
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    if (inc) cart[inc.dataset.inc].qty++;
    if (dec) {
      const i = Number(dec.dataset.dec);
      cart[i].qty--;
      if (cart[i].qty <= 0) cart.splice(i, 1);
    }
    if (inc || dec) { save(); renderCart(); }
  });
  $('#gift').addEventListener('change', renderCart);

  $('#mommeTabs').addEventListener('click', (e) => {
    const t = e.target.closest('.m-tab');
    if (t) setMomme(t.dataset.m);
  });

  $('#cartOpen').addEventListener('click', () => setCart(true));
  $('#cartClose').addEventListener('click', () => setCart(false));
  $('#overlay').addEventListener('click', () => setCart(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setCart(false); });
  $('#checkout').addEventListener('click', () => {
    cart = [];
    save();
    renderCart();
    setCart(false);
    toast('Buyurtma qabul qilindi. Manzilni aniqlash uchun qoʻngʻiroq qilamiz.');
  });

  const menuBtn = $('#menuBtn');
  const setMenu = (o) => {
    $('#nav').classList.toggle('open', o);
    menuBtn.setAttribute('aria-expanded', String(o));
    menuBtn.innerHTML = `<i class="fa-solid fa-${o ? 'xmark' : 'bars'}"></i>`;
  };
  menuBtn.addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  $('#creditsOpen').addEventListener('click', (e) => { e.preventDefault(); $('#credits').hidden = !$('#credits').hidden; });
});
