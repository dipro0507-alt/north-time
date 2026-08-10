// ─── PRODUCT CATALOG (заглушка, заменится реальными товарами) ───
const PRODUCTS = [
  { id: 'ap-01', name: 'Куртка Arctic Line', category: 'Одежда', price: 12900, icon: 'apparel' },
  { id: 'ap-02', name: 'Худи North Basic', category: 'Одежда', price: 6400, icon: 'apparel' },
  { id: 'ap-03', name: 'Брюки Tech Cargo', category: 'Одежда', price: 8900, icon: 'apparel' },
  { id: 'sh-01', name: 'Кроссовки Nord Runner', category: 'Обувь', price: 14500, icon: 'shoe' },
  { id: 'sh-02', name: 'Ботинки Polar Grip', category: 'Обувь', price: 16900, icon: 'shoe' },
  { id: 'sh-03', name: 'Кеды Low Signal', category: 'Обувь', price: 9200, icon: 'shoe' },
  { id: 'ac-01', name: 'Часы Time Pulse', category: 'Аксессуары', price: 11400, icon: 'watch' },
  { id: 'ac-02', name: 'Рюкзак Grid Pack', category: 'Аксессуары', price: 7300, icon: 'bag' },
  { id: 'ac-03', name: 'Кепка Signal Cap', category: 'Аксессуары', price: 3200, icon: 'cap' },
];

const ICONS = {
  apparel: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.3"><path d="M8 4l4 2 4-2 4 3-2.5 3L16 9v11H8V9l-1.5 1L4 7l4-3z"/></svg>',
  shoe: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.3"><path d="M2 17c0-1.5 1-2 2-2.5S6 13 6.5 11c.4-1.4 1.6-2 3-1.5.6 1 1.8 1.8 3 2 1.8.3 3 1 4 2s3 1.5 5 1.5v2.5c0 .5-.4 1-1 1H3c-.6 0-1-.5-1-1z"/></svg>',
  watch: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.3"><circle cx="12" cy="12" r="6.5"/><path d="M12 9v3l2 1.5M9.5 5h5l-.5 2h-4zM9.5 19h5l-.5-2h-4z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.3"><path d="M4 8h16l-1 12H5L4 8z"/><path d="M8 8V6a4 4 0 018 0v2"/></svg>',
  cap: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.3"><path d="M3 14c0-4 4-7 9-7s9 3 9 7"/><path d="M3 14h13c3 0 5-1 5-1s-1 3-5 3H8c-3 0-5-1-5-2z"/><circle cx="12" cy="7" r="1"/></svg>',
};

const CART_KEY = 'nt-cart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
  catch { return {}; }
}
function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function addToCart(id) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  setCart(cart);
}
function removeFromCart(id) {
  const cart = getCart();
  delete cart[id];
  setCart(cart);
  renderCart();
}
function cartCount() {
  return Object.values(getCart()).reduce((a, b) => a + b, 0);
}
function updateCartCount() {
  document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = cartCount(); });
}

// ─── TOAST ───────────────────────────────────────
let toastTimer;
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ─── TELEGRAM PLACEHOLDER ───────────────────────
function bindTelegramPlaceholders() {
  document.querySelectorAll('[data-telegram-placeholder]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Ссылка на менеджера в Telegram появится здесь');
    });
  });
}

// ─── CUSTOM CURSOR (desktop / fine pointer only) ─
function initCursor() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let rx = 0, ry = 0, ringX = 0, ringY = 0;
  window.addEventListener('mousemove', (e) => {
    rx = e.clientX; ry = e.clientY;
    dot.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    document.body.classList.add('cursor-ready');
  }, { passive: true });

  (function loop() {
    ringX += (rx - ringX) * 0.35;
    ringY += (ry - ringY) * 0.35;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .product-card, .cat-card, [data-cursor-hover]')) {
      document.body.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .product-card, .cat-card, [data-cursor-hover]')) {
      document.body.classList.remove('cursor-hover');
    }
  });
}

// ─── HERO ART TILT ───────────────────────────────
function initHeroTilt() {
  const art = document.querySelector('.hero-art');
  if (!art || !window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  art.addEventListener('mousemove', (e) => {
    const r = art.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    art.style.transform = `rotateY(${px * 10}deg) rotateX(${py * -10}deg)`;
  });
  art.addEventListener('mouseleave', () => { art.style.transform = ''; });
}

// ─── SCROLL REVEAL ───────────────────────────────
let revealObserver;
function observeReveals(root = document) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  }
  root.querySelectorAll('[data-reveal]:not(.in-view)').forEach(el => revealObserver.observe(el));
}

// ─── PAGE TRANSITION (wipe between pages) ────────
function initPageTransition() {
  const layer = document.querySelector('[data-transition-layer]');
  if (!layer) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  requestAnimationFrame(() => {
    if (reduceMotion) { layer.style.transition = 'none'; }
    layer.classList.remove('tl-cover');
  });

  document.querySelectorAll('a[href]').forEach(a => {
    let url;
    try { url = new URL(a.getAttribute('href'), location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    if (!/\.html$/i.test(url.pathname)) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    if (url.href === location.href) return;

    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      layer.classList.add('tl-cover');
      const delay = reduceMotion ? 0 : 220;
      setTimeout(() => { window.location.href = url.href; }, delay);
    });
  });
}

// ─── NAV: SCROLL STATE + MOBILE MENU ────────────
function initNav() {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    }));
  }
}

// ─── CATALOG PAGE ────────────────────────────────
function renderCatalog() {
  const grid = document.querySelector('[data-product-grid]');
  if (!grid) return;

  function paint(filter) {
    const items = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
    grid.innerHTML = items.map((p, i) => `
      <article class="product-card" data-id="${p.id}" data-reveal style="transition-delay:${Math.min(i, 8) * 30}ms">
        <div class="product-media">
          <span class="product-tag">${p.category}</span>
          ${ICONS[p.icon]}
        </div>
        <div class="product-body">
          <div class="product-name">${p.name}</div>
          <div class="product-price">${p.price.toLocaleString('ru-RU')} ₽</div>
          <button class="product-add" data-add="${p.id}">В корзину</button>
        </div>
      </article>
    `).join('');
    observeReveals(grid);
  }

  const filters = document.querySelectorAll('.filter-btn');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      paint(btn.dataset.filter);
    });
  });

  const params = new URLSearchParams(window.location.search);
  const initial = params.get('cat') || 'all';
  const initialBtn = document.querySelector(`.filter-btn[data-filter="${initial}"]`) || document.querySelector('.filter-btn[data-filter="all"]');
  filters.forEach(b => b.classList.remove('active'));
  if (initialBtn) initialBtn.classList.add('active');
  paint(initial);

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    addToCart(btn.dataset.add);
    btn.textContent = 'Добавлено';
    btn.classList.add('added');
    showToast('Товар добавлен в корзину');
    setTimeout(() => { btn.textContent = 'В корзину'; btn.classList.remove('added'); }, 1500);
  });
}

// ─── CART PAGE ───────────────────────────────────
function renderCart() {
  const wrap = document.querySelector('[data-cart-page]');
  if (!wrap) return;
  const cart = getCart();
  const ids = Object.keys(cart);
  const itemsEl = wrap.querySelector('[data-cart-items]');
  const emptyEl = wrap.querySelector('[data-cart-empty]');
  const summaryEl = wrap.querySelector('[data-cart-summary]');

  if (!ids.length) {
    itemsEl.style.display = 'none';
    summaryEl.style.display = 'none';
    emptyEl.style.display = 'block';
    return;
  }
  emptyEl.style.display = 'none';
  itemsEl.style.display = 'flex';
  summaryEl.style.display = 'block';

  let total = 0;
  itemsEl.innerHTML = ids.map((id, i) => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return '';
    const qty = cart[id];
    total += p.price * qty;
    return `
      <div class="cart-item" data-id="${p.id}" data-reveal style="transition-delay:${i * 30}ms">
        <div class="cart-item-media">${ICONS[p.icon]}</div>
        <div>
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-cat">${p.category} · ${qty} шт.</div>
        </div>
        <div class="cart-item-price">${(p.price * qty).toLocaleString('ru-RU')} ₽</div>
        <button class="cart-item-remove" data-remove="${p.id}">Убрать</button>
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('[data-cart-total]').forEach(el => { el.textContent = total.toLocaleString('ru-RU') + ' ₽'; });
  wrap.querySelectorAll('[data-cart-total-count]').forEach(el => { el.textContent = ids.reduce((a, id) => a + cart[id], 0); });

  itemsEl.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.remove));
  });
  observeReveals(itemsEl);
}

// ─── INIT ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initPageTransition();
  initNav();
  initCursor();
  initHeroTilt();
  updateCartCount();
  bindTelegramPlaceholders();
  renderCatalog();
  renderCart();
  observeReveals(document);
});
