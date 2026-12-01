const products = [

  { id: 1, name: "ronan", category: "luxury", price: 1222, image: "images/luxury-yacht.png", badge: "Signature", description: "Premium luxury timepiece with refined finishing. Perfect for collectors.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 2, name: "zayon", category: "luxury", price: 9982, image: "images/luxury01.png", badge: "Best Seller", description: "Iconic design with robust construction and presence.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 3, name: "rovex", category: "luxury", price: 1129, image: "images/patek.png", badge: null, description: "Exceptional craftsmanship with refined finishing.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 4, name: "Axis", category: "luxury", price: 8990, image: "images/rolex.png", badge: null, description: "Legendary exploration watch aesthetic. Robust and timeless.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 5, name: "luma", category: "vintage", price: 1851, image: "images/tissot.png", badge: null, description: "Timeless vintage-inspired dress watch with clean lines.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 6, name: "Chrono", category: "smart", price: 4500, image: "images/citizen.png", badge: "Eco", description: "Never change a battery. Light-powered modern styling.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 7, name: "Caliber", category: "sport", price: 2390, image: "images/sports.png", badge: null, description: "High-performance chronograph with tachymeter scale.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 8, name: "Quartz", category: "dive", price: 3291, image: "images/abyss.png", badge: null, description: "Professional dive watch with unidirectional bezel.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 9, name: "Orbit", category: "chronograph", price: 3100, image: "images/pulse chrono.png", badge: "New", description: "Integrated bracelet sport-luxury chronograph.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 10, name: "Compass", category: "automatic", price: 1171, image: "images/aurora automatic.png", badge: null, description: "Warm sunburst dial and classic automatic movement.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 11, name: "Zenithon", category: "dress", price: 1290, image: "images/soltice.png", badge: null, description: "Clean geometry and excellent finishing for formal wear.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 12, name: "Meridian", category: "field", price: 789, image: "images/wenger.png", badge: null, description: "Rugged field watch with Swiss reliability.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 13, name: "Crown", category: "limited", price: 200, image: "images/banner.png", badge: "Limited", description: "Special edition curated luxury piece.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 14, name: "Crest", category: "vintage", price: 2000, image: "images/sieko.png", badge: null, description: "Japanese precision with classic design language.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 15, name: "Aurea", category: "dive", price: 5000, image: "images/tide.png", badge: null, description: "Modern classic dive watch with vintage curves.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 16, name: "Veritas", category: "luxury", price: 1290, image: "images/patek.png", badge: null, description: "Bold integrated bracelet design with octagonal bezel.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 17, name: "Titan", category: "dive", price: 4389, image: "images/rolex.png", badge: null, description: "Ultimate tool watch with unidirectional bezel and lume.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true },
  { id: 18, name: "Kiro", category: "sport", price: 2190, image: "images/sports.png", badge: null, description: "Racing heritage chronograph with clean subdials.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 19, name: "Ravel", category: "automatic", price: 2999, image: "images/aurora automatic.png", badge: null, description: "Black dial automatic with applied indices.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 20, name: "Vesper", category: "dive", price: 9999, image: "images/tide.png", badge: null, description: "Approachable diver with modern reliability.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 21, name: "Marlow", category: "field", price: 2990, image: "images/wenger.png", badge: null, description: "Swiss field watch built for the outdoors.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 22, name: "Solvik", category: "smart", price: 688, image: "images/citizen.png", badge: "Eco", description: "Light-powered sport version with multi-function dial.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 23, name: "Zelix", category: "vintage", price: 911, image: "images/tissot.png", badge: null, description: "Classic dress watch with heritage details.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: false },
  { id: 24, name: "Trevon", category: "limited", price: 2000, image: "images/banner.png", badge: "Exclusive", description: "House signature exclusive piece.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet / Leather" }, featured: true }
];

const galleryItems = [

  { id: 1, name: "Horizon Elite", category: "gallery", price: 4500, badge: "Gallery", description: "Exclusive gallery piece with refined finishing and bold presence.", specs: { Case: "41mm steel", Movement: "Automatic", Power: "42h", Crystal: "Sapphire", Water: "100m", Strap: "Leather" } },
  { id: 2, name: "Nova Classic", category: "gallery", price: 3200, badge: null, description: "Clean classic design showcased in our visual gallery collection.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "50m", Strap: "Bracelet" } },
  { id: 3, name: "Atlas Heritage", category: "gallery", price: 7800, badge: "Featured", description: "Heritage-inspired timepiece with exceptional craftsmanship.", specs: { Case: "42mm steel", Movement: "Automatic", Power: "48h", Crystal: "Sapphire", Water: "100m", Strap: "Leather" } },
  { id: 4, name: "Summit Explorer", category: "gallery", price: 5600, badge: null, description: "Built for exploration with a robust and timeless aesthetic.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "200m", Strap: "Bracelet" } },
  { id: 5, name: "Lumen Dress", category: "gallery", price: 2100, badge: null, description: "Elegant dress watch with vintage-inspired clean lines.", specs: { Case: "38mm steel", Movement: "Quartz", Power: "Battery", Crystal: "Mineral", Water: "30m", Strap: "Leather" } },
  { id: 6, name: "Eco Pulse", category: "gallery", price: 890, badge: "Eco", description: "Light-powered modern styling — never change a battery.", specs: { Case: "42mm steel", Movement: "Eco-Drive", Power: "Light", Crystal: "Mineral", Water: "100m", Strap: "Rubber" } },
  { id: 7, name: "Velocity Chrono", category: "gallery", price: 4100, badge: null, description: "High-performance chronograph with tachymeter scale.", specs: { Case: "44mm steel", Movement: "Automatic", Power: "42h", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet" } },
  { id: 8, name: "Deep Blue Diver", category: "gallery", price: 3900, badge: null, description: "Professional dive watch with unidirectional bezel.", specs: { Case: "43mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "300m", Strap: "Rubber" } },
  { id: 9, name: "Pulse Sport", category: "gallery", price: 3500, badge: "New", description: "Integrated bracelet sport-luxury chronograph.", specs: { Case: "41mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet" } },
  { id: 10, name: "Aurora Sunburst", category: "gallery", price: 2400, badge: null, description: "Warm sunburst dial and classic automatic movement.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "50m", Strap: "Leather" } },
  { id: 11, name: "Solstice Formal", category: "gallery", price: 1950, badge: null, description: "Clean geometry and excellent finishing for formal wear.", specs: { Case: "39mm steel", Movement: "Automatic", Power: "38h", Crystal: "Sapphire", Water: "30m", Strap: "Leather" } },
  { id: 12, name: "Trail Field", category: "gallery", price: 650, badge: null, description: "Rugged field watch with reliable everyday performance.", specs: { Case: "42mm steel", Movement: "Quartz", Power: "Battery", Crystal: "Mineral", Water: "100m", Strap: "NATO" } },
  { id: 13, name: "Banner Reserve", category: "gallery", price: 8200, badge: "Limited", description: "Special edition curated luxury piece from the gallery.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "48h", Crystal: "Sapphire", Water: "50m", Strap: "Bracelet" } },
  { id: 14, name: "Seiko Lineage", category: "gallery", price: 1200, badge: null, description: "Japanese precision with classic design language.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "41h", Crystal: "Hardlex", Water: "100m", Strap: "Bracelet" } },
  { id: 15, name: "Tide Pro", category: "gallery", price: 2800, badge: null, description: "Modern classic dive watch with vintage curves.", specs: { Case: "42mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "200m", Strap: "Rubber" } },
  { id: 16, name: "Oak Integrated", category: "gallery", price: 9500, badge: null, description: "Bold integrated bracelet design with octagonal bezel.", specs: { Case: "41mm steel", Movement: "Automatic", Power: "45h", Crystal: "Sapphire", Water: "50m", Strap: "Bracelet" } },
  { id: 17, name: "Sub Tool", category: "gallery", price: 6700, badge: null, description: "Ultimate tool watch with unidirectional bezel and lume.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "48h", Crystal: "Sapphire", Water: "300m", Strap: "Bracelet" } },
  { id: 18, name: "Race Master", category: "gallery", price: 4800, badge: null, description: "Racing heritage chronograph with clean subdials.", specs: { Case: "42mm steel", Movement: "Automatic", Power: "42h", Crystal: "Sapphire", Water: "100m", Strap: "Bracelet" } },
  { id: 19, name: "Midnight Black", category: "gallery", price: 2600, badge: null, description: "Black dial automatic with applied indices.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "50m", Strap: "Leather" } },
  { id: 20, name: "Ocean Guard", category: "gallery", price: 3100, badge: null, description: "Approachable diver with modern reliability.", specs: { Case: "43mm steel", Movement: "Automatic", Power: "40h+", Crystal: "Sapphire", Water: "200m", Strap: "Rubber" } },
  { id: 21, name: "Alpine Trail", category: "gallery", price: 720, badge: null, description: "Field watch built for the outdoors and daily wear.", specs: { Case: "42mm steel", Movement: "Quartz", Power: "Battery", Crystal: "Mineral", Water: "100m", Strap: "NATO" } },
  { id: 22, name: "Solar Sport", category: "gallery", price: 980, badge: "Eco", description: "Light-powered sport version with multi-function dial.", specs: { Case: "44mm steel", Movement: "Eco-Drive", Power: "Light", Crystal: "Mineral", Water: "100m", Strap: "Rubber" } },
  { id: 23, name: "Heritage Dress", category: "gallery", price: 2300, badge: null, description: "Classic dress watch with heritage details.", specs: { Case: "38mm steel", Movement: "Automatic", Power: "38h", Crystal: "Sapphire", Water: "30m", Strap: "Leather" } },
  { id: 24, name: "Signature One", category: "gallery", price: 11000, badge: "Exclusive", description: "House signature exclusive piece from the gallery.", specs: { Case: "40mm steel", Movement: "Automatic", Power: "50h", Crystal: "Sapphire", Water: "50m", Strap: "Bracelet" } }
];

let cart = JSON.parse(localStorage.getItem('alberto_cart')) || [];
let currentFilter = 'all';
let currentSort = 'featured';
let checkoutStep = 1;
let shippingData = {};
let paymentMethod = 'card';
let orderId = null;

const header = document.getElementById('header');
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart');
const checkoutBtn = document.getElementById('checkout-btn');
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const searchClose = document.getElementById('search-close');
const searchResults = document.getElementById('search-results');
const navSearchInput = document.getElementById('nav-search-input');
const navSearchDropdown = document.getElementById('nav-search-dropdown');
const productsGrid = document.getElementById('products-grid');
const featuredGrid = document.getElementById('featured-grid');
const modal = document.getElementById('product-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalContent = document.getElementById('modal-content');
const toast = document.getElementById('toast');
const sortSelect = document.getElementById('sort-select');
const noResults = document.getElementById('no-results');
const backToTop = document.getElementById('back-to-top');
const productsTitle = document.getElementById('products-title');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutOverlayEl = document.getElementById('checkout-overlay');
const checkoutClose = document.getElementById('checkout-close');
const checkoutSummary = document.getElementById('checkout-summary');
const checkoutTotalEl = document.getElementById('checkout-total');

function formatPrice(price) {
  return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function saveCart() {
  localStorage.setItem('alberto_cart', JSON.stringify(cart));
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function initVisitorCount() {
  let count = parseInt(localStorage.getItem('alberto_visitors') || '0', 10);
  const sessionKey = 'alberto_visited_session';
  if (!sessionStorage.getItem(sessionKey)) {
    count += 1;
    localStorage.setItem('alberto_visitors', String(count));
    sessionStorage.setItem(sessionKey, '1');
  }
  document.getElementById('visitor-number').textContent = count.toLocaleString();
}

function updateTicker(locationText = 'Locating...') {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const text = `📅 ${dateStr}  •  🕐 ${timeStr}  •  📍 ${locationText}  •  Alberto Watch Company — Finest Luxury Timepieces & Expert Repair Services  •  `;
  document.getElementById('ticker-content').textContent = text;
  document.getElementById('ticker-content-2').textContent = text;
}

function initGeolocation() {
  updateTicker('Detecting location...');
  if (!navigator.geolocation) {
    updateTicker('Location unavailable');
    setInterval(() => updateTicker('Location unavailable'), 1000);
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;

      fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
        .then(r => r.json())
        .then(data => {
          const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state || 'Your location';
          const country = data.address?.country || '';
          const loc = country ? `${city}, ${country}` : city;
          updateTicker(loc);
          setInterval(() => updateTicker(loc), 1000);
        })
        .catch(() => {
          const loc = `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;
          updateTicker(loc);
          setInterval(() => updateTicker(loc), 1000);
        });
    },
    () => {
      updateTicker('Location access denied');
      setInterval(() => updateTicker('Location access denied'), 1000);
    },
    { timeout: 8000 }
  );
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  cartCountEl.textContent = count;
  cartTotalEl.textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Discover our collection.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => {
    const imgClass = item.source === 'gallery'
      ? `gallery-img gallery-img-${item.id}`
      : `product-img product-img-${item.id}`;
    return `
    <div class="cart-item">
      <div class="cart-item-img ${imgClass}" role="img" aria-label="${item.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-qty">
          <button onclick="changeQty('${item.cartKey}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty('${item.cartKey}', 1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.cartKey}')">Remove</button>
      </div>
    </div>
  `}).join('');
}

function addToCart(id, qty = 1, source = 'products') {
  const list = source === 'gallery' ? galleryItems : products;
  const product = list.find(p => p.id === id);
  if (!product) return;
  const cartKey = source + '-' + id;
  const existing = cart.find(i => i.cartKey === cartKey);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      cartKey,
      id: product.id,
      source,
      name: product.name,
      price: product.price,
      qty
    });
  }
  saveCart();
  showToast(`${product.name} added to cart`);
}

function changeQty(cartKey, delta) {
  const item = cart.find(i => i.cartKey === cartKey);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.cartKey !== cartKey);
  saveCart();
}

function removeFromCart(cartKey) {
  cart = cart.filter(i => i.cartKey !== cartKey);
  saveCart();
  showToast('Item removed from cart');
}

function clearCart() {
  cart = [];
  saveCart();
  showToast('Cart cleared');
}

function getFilteredProducts() {
  let list;
  if (currentFilter === 'all') {
    list = [...products];
  } else if (currentFilter === 'chronograph') {
    list = products.filter(p => p.category === 'chronograph' || p.category === 'sport' || /chrono/i.test(p.name));
  } else if (currentFilter === 'automatic') {
    list = products.filter(p => p.category === 'automatic' || p.category === 'vintage' || /automatic|solstice|aurora/i.test(p.name));
  } else if (currentFilter === 'dress') {
    list = products.filter(p => p.category === 'dress' || p.category === 'vintage' || p.category === 'luxury' || /classic|solstice|heritage|signature/i.test(p.name));
  } else if (currentFilter === 'field') {
    list = products.filter(p => p.category === 'field' || /field|wenger|alpine/i.test(p.name) || p.category === 'sport');
  } else if (currentFilter === 'limited') {
    list = products.filter(p => p.badge === 'Limited' || p.badge === 'Exclusive' || p.badge === 'Signature' || /limited|signature|banner/i.test(p.name));
  } else {
    list = products.filter(p => p.category === currentFilter);
  }
  if (currentSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (currentSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  return list;
}

function renderProductCard(p) {
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-img-wrap" onclick="openProductModal(${p.id})">
        <!-- Image is set in CSS (.product-img-${p.id}) — change it in styles.css -->
        <div class="product-img product-img-${p.id}" role="img" aria-label="${p.name}"></div>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="quick-add" onclick="event.stopPropagation(); addToCart(${p.id})" aria-label="Add to cart">+</button>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <h3 class="product-name" onclick="openProductModal(${p.id})">${p.name}</h3>
        <div class="product-bottom">
          <div class="product-price">${formatPrice(p.price)}</div>
          <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const list = getFilteredProducts();
  productsGrid.innerHTML = list.map(renderProductCard).join('');
  noResults.style.display = list.length === 0 ? 'block' : 'none';
  const titles = {
    all: 'All Watches', luxury: 'Luxury Collection', vintage: 'Vintage Collection',
    smart: 'Smart Watches', sport: 'Sport Collection', dive: 'Dive Collection',
    chronograph: 'Chronograph Collection', automatic: 'Automatic Collection',
    dress: 'Dress Watches', field: 'Field Watches', limited: 'Limited Edition'
  };
  productsTitle.textContent = titles[currentFilter] || 'All Watches';
}

function renderFeatured() {
  const featured = products.filter(p => p.featured).slice(0, 4);
  featuredGrid.innerHTML = featured.map(renderProductCard).join('');
}

function renderPriceList() {
  const tbody = document.getElementById('price-table-body');
  tbody.innerHTML = products
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(p => `
      <tr>
        <td>${p.name}</td>
        <td style="text-transform:capitalize">${p.category}</td>
        <td class="price">${formatPrice(p.price)}</td>
        <td><button class="btn btn-outline btn-sm" onclick="addToCart(${p.id})">Add</button></td>
      </tr>
    `).join('');
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');

  grid.innerHTML = galleryItems.map(g => `
    <div class="gallery-item" onclick="openGalleryModal(${g.id})" role="img" aria-label="${g.name}">
      <div class="gallery-img gallery-img-${g.id}"></div>
    </div>
  `).join('');
}

function openProductModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  modalContent.innerHTML = `
    <div class="product-modal-grid">
      <div class="product-modal-img">
        <!-- All Watches modal image: styles.css (.product-img-${p.id}) -->
        <div class="product-img product-img-${p.id}" role="img" aria-label="${p.name}"></div>
      </div>
      <div class="product-modal-info">
        <div class="product-cat">${p.category}</div>
        <h2>${p.name}</h2>
        <div class="price">${formatPrice(p.price)}</div>
        <p class="desc">${p.description}</p>
        <ul class="specs-list">
          ${Object.entries(p.specs).map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('')}
        </ul>
        <div class="modal-actions">
          <button class="btn btn-primary" onclick="addToCart(${p.id}, 1, 'products'); closeProductModal();">Add to Cart</button>
          <button class="btn btn-outline" onclick="closeProductModal()">Close</button>
        </div>
      </div>
    </div>
  `;
  modal.classList.add('open');
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openGalleryModal(id) {
  const g = galleryItems.find(x => x.id === id);
  if (!g) return;
  modalContent.innerHTML = `
    <div class="product-modal-grid">
      <div class="product-modal-img">
        <!-- Gallery modal image: styles.css (.gallery-img-${g.id}) -->
        <div class="gallery-img gallery-img-${g.id}" style="width:100%;height:100%;min-height:360px;" role="img" aria-label="${g.name}"></div>
      </div>
      <div class="product-modal-info">
        <div class="product-cat">${g.category}</div>
        <h2>${g.name}</h2>
        <div class="price">${formatPrice(g.price)}</div>
        <p class="desc">${g.description}</p>
        <ul class="specs-list">
          ${Object.entries(g.specs).map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('')}
        </ul>
        <div class="modal-actions">
          <button class="btn btn-primary" onclick="addToCart(${g.id}, 1, 'gallery'); closeProductModal();">Add to Cart</button>
          <button class="btn btn-outline" onclick="closeProductModal()">Close</button>
        </div>
      </div>
    </div>
  `;
  modal.classList.add('open');
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  modal.classList.remove('open');
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

const productImageById = {
  1: 'images/luxury2.png', 2: 'images/luxury3.png', 3: 'images/luxury4.png', 4: 'images/luxury5.png',
  5: 'images/luxury6.png', 6: 'images/luxury7.png', 7: 'images/luxury8.png', 8: 'images/luxury9.png',
  9: 'images/luxury10.png', 10: 'images/luxury11.png', 11: 'images/luxury12.png', 12: 'images/luxury13.png',
  13: 'images/luxury14.png', 14: 'images/luxury15.png', 15: 'images/luxury16.png', 16: 'images/luxury17.png',
  17: 'images/luxury18.png', 18: 'images/luxury19.png', 19: 'images/luxury20.png', 20: 'images/luxury21.png',
  21: 'images/luxury22.png', 22: 'images/luxury24.png', 23: 'images/luxury25.png', 24: 'images/luxury26.png'
};
const galleryImageById = {
  1: 'images/watch1.png', 2: 'images/watch 2.png', 3: 'images/watch3.png', 4: 'images/watch4.png',
  5: 'images/watch5.png', 6: 'images/watch6.png', 7: 'images/watch7.png', 8: 'images/watch8.png',
  9: 'images/watch9.png', 10: 'images/watch10.png', 11: 'images/watch11.png', 12: 'images/watch12.png',
  13: 'images/watch13.png', 14: 'images/watch14.png', 15: 'images/watch15.png', 16: 'images/watch16.png',
  17: 'images/watch17.png', 18: 'images/watch18.png', 19: 'images/watch19.png', 20: 'images/watch20.png',
  21: 'images/watch21.png', 22: 'images/watch22.png', 23: 'images/watch23.png', 24: 'images/watch24.png'
};

function getAllSearchableItems() {
  const fromProducts = products.map(p => ({
    ...p,
    source: 'products',
    thumb: productImageById[p.id] || p.image || '',
    searchText: [p.name, p.category, p.description, p.badge || '', String(p.price)].join(' ').toLowerCase()
  }));
  const fromGallery = galleryItems.map(g => ({
    ...g,
    source: 'gallery',
    thumb: galleryImageById[g.id] || '',
    searchText: [g.name, g.category, g.description, g.badge || '', String(g.price)].join(' ').toLowerCase()
  }));
  return [...fromProducts, ...fromGallery];
}

function openSearchResult(id, source) {
  if (source === 'gallery') openGalleryModal(id);
  else openProductModal(id);
}

function renderNavSearchResults(q) {
  if (!navSearchDropdown) return;
  if (!q) {
    navSearchDropdown.classList.remove('open');
    navSearchDropdown.innerHTML = '';
    return;
  }
  const matches = getAllSearchableItems().filter(p => p.searchText.includes(q));
  if (!matches.length) {
    navSearchDropdown.innerHTML = '<div class="nav-search-empty">No products found. Try another name or category.</div>';
  } else {
    navSearchDropdown.innerHTML = matches.map(p => {
      const sectionLabel = p.source === 'gallery' ? 'Gallery' : (p.category || 'Collection');
      const priceText = formatPrice(p.price);
      const imgSrc = p.thumb || 'images/luxury01.png';
      return (
        '<div class="nav-search-item" data-id="' + p.id + '" data-source="' + p.source + '" role="button" tabindex="0">' +
          '<img class="nav-search-thumb" src="' + imgSrc + '" alt="' + p.name + '" width="56" height="56" loading="lazy" />' +
          '<div class="nav-search-meta">' +
            '<strong class="nav-search-name">' + p.name + '</strong>' +
            '<span class="nav-search-price">' + priceText + '</span>' +
            '<span class="nav-search-cat">' + sectionLabel + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');
    navSearchDropdown.querySelectorAll('.nav-search-item').forEach(item => {
      const open = () => {
        openSearchResult(parseInt(item.dataset.id, 10), item.dataset.source);
        if (navSearchInput) navSearchInput.value = '';
        navSearchDropdown.classList.remove('open');
      };
      item.addEventListener('click', open);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }
  navSearchDropdown.classList.add('open');
}

if (navSearchInput) {
  navSearchInput.addEventListener('input', (e) => {
    renderNavSearchResults(e.target.value.trim().toLowerCase());
  });
  navSearchInput.addEventListener('focus', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (q) renderNavSearchResults(q);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#nav-search')) {
      if (navSearchDropdown) navSearchDropdown.classList.remove('open');
    }
  });
}

function closeSearch() {
  if (searchOverlay) searchOverlay.classList.remove('open');
}
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) { searchResults.innerHTML = ''; return; }
    const matches = getAllSearchableItems().filter(p => p.searchText.includes(q));
    searchResults.innerHTML = matches.length
      ? matches.map(p => {
          const sectionLabel = p.source === 'gallery' ? 'Gallery' : (p.category || 'Collection');
          const imgSrc = p.thumb || 'images/luxury01.png';
          return (
            '<div class="search-result-item" data-id="' + p.id + '" data-source="' + p.source + '" role="button" tabindex="0">' +
              '<img class="search-result-thumb" src="' + imgSrc + '" alt="' + p.name + '" width="56" height="56" loading="lazy" />' +
              '<div class="search-result-meta">' +
                '<strong class="search-result-name">' + p.name + '</strong>' +
                '<div class="search-result-price">' + formatPrice(p.price) + '</div>' +
                '<div class="search-result-cat">' + sectionLabel + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('')
      : '<p style="color:var(--text-muted);padding:1rem;">No products found.</p>';
    searchResults.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        openSearchResult(parseInt(item.dataset.id, 10), item.dataset.source);
        closeSearch();
      });
    });
  });
}
if (searchClose) searchClose.addEventListener('click', closeSearch);
if (searchOverlay) searchOverlay.addEventListener('click', (e) => { if (e.target === searchOverlay) closeSearch(); });

function openCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }
  checkoutStep = 1;
  updateCheckoutSteps();
  renderCheckoutSummary();
  checkoutModal.classList.add('open');
  checkoutOverlayEl.classList.add('open');
  closeCart();
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  checkoutModal.classList.remove('open');
  checkoutOverlayEl.classList.remove('open');
  document.body.style.overflow = '';
}

function updateCheckoutSteps() {
  document.querySelectorAll('.checkout-steps .step').forEach(s => {
    const n = parseInt(s.dataset.step, 10);
    s.classList.toggle('active', n === checkoutStep);
    s.classList.toggle('done', n < checkoutStep);
  });
  document.querySelectorAll('.checkout-step-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`step-${checkoutStep}`).classList.add('active');
}

function renderCheckoutSummary() {
  checkoutSummary.innerHTML = cart.map(item => `
    <div class="checkout-summary-item">
      <span>${item.name} × ${item.qty}</span>
      <span>${formatPrice(item.price * item.qty)}</span>
    </div>
  `).join('');
  checkoutTotalEl.textContent = formatPrice(getCartTotal());
}

function goToStep(step) {
  checkoutStep = step;
  updateCheckoutSteps();
  if (step === 1) renderCheckoutSummary();
}

document.querySelectorAll('input[name="payment"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    paymentMethod = e.target.value;
    document.getElementById('card-form').style.display = paymentMethod === 'card' ? 'block' : 'none';
  });
});

document.getElementById('card-number')?.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 16);
  e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
});
document.getElementById('card-expiry')?.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4);
  if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
  e.target.value = v;
});

document.getElementById('to-shipping').addEventListener('click', () => goToStep(2));
document.getElementById('back-to-review').addEventListener('click', () => goToStep(1));
document.getElementById('back-to-cart').addEventListener('click', () => { closeCheckout(); openCart(); });
document.getElementById('back-to-shipping').addEventListener('click', () => goToStep(2));

document.getElementById('shipping-form').addEventListener('submit', (e) => {
  e.preventDefault();
  shippingData = {
    fname: document.getElementById('ship-fname').value.trim(),
    lname: document.getElementById('ship-lname').value.trim(),
    email: document.getElementById('ship-email').value.trim(),
    phone: document.getElementById('ship-phone').value.trim(),
    address: document.getElementById('ship-address').value.trim(),
    city: document.getElementById('ship-city').value.trim(),
    state: document.getElementById('ship-state').value.trim(),
    zip: document.getElementById('ship-zip').value.trim(),
    country: document.getElementById('ship-country').value,
    notes: document.getElementById('ship-notes').value.trim()
  };
  goToStep(3);
});

document.getElementById('to-confirm').addEventListener('click', () => {
  if (paymentMethod === 'card') {
    const num = document.getElementById('card-number').value.replace(/\s/g, '');
    const exp = document.getElementById('card-expiry').value;
    const cvc = document.getElementById('card-cvc').value;
    const name = document.getElementById('card-name').value.trim();
    if (num.length < 15 || !exp || cvc.length < 3 || !name) {
      showToast('Please complete card details');
      return;
    }
  }

  orderId = 'ALB-' + Date.now().toString(36).toUpperCase();
  const methodLabels = { card: 'Credit/Debit Card', paypal: 'PayPal', bank: 'Bank Transfer', cod: 'Cash on Delivery' };
  document.getElementById('order-details').innerHTML = `
    <p><strong>Order ID:</strong> ${orderId}</p>
    <p><strong>Customer:</strong> ${shippingData.fname} ${shippingData.lname}</p>
    <p><strong>Email:</strong> ${shippingData.email}</p>
    <p><strong>Phone:</strong> ${shippingData.phone}</p>
    <p><strong>Ship to:</strong> ${shippingData.address}, ${shippingData.city}, ${shippingData.state} ${shippingData.zip}</p>
    <p><strong>Payment:</strong> ${methodLabels[paymentMethod] || paymentMethod}</p>
    <p><strong>Total:</strong> ${formatPrice(getCartTotal())}</p>
    <p style="margin-top:0.75rem;color:var(--text-muted);font-size:0.85rem;">Items: ${cart.map(i => `${i.name} ×${i.qty}`).join(', ')}</p>
  `;

  cart = [];
  saveCart();
  goToStep(4);
});

document.getElementById('finish-order').addEventListener('click', () => {
  closeCheckout();
  showToast('Thank you for your order!');
});

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('visible', window.scrollY > 600);

  const sections = ['home', 'products', 'technology', 'gallery', 'store-locator', 'support', 'about', 'contact'];
  let current = 'home';
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 140) current = id;
  }
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
});

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

function closeMobileNav() {
  hamburger.classList.remove('active');
  nav.classList.remove('open');
  document.body.classList.remove('nav-open');
}
function toggleMobileNav() {
  const willOpen = !nav.classList.contains('open');
  hamburger.classList.toggle('active', willOpen);
  nav.classList.toggle('open', willOpen);
  document.body.classList.toggle('nav-open', willOpen);
}
hamburger.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  toggleMobileNav();
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    closeMobileNav();
  });
});
document.addEventListener('click', (e) => {
  if (!nav.classList.contains('open')) return;
  if (e.target.closest('#nav') || e.target.closest('#hamburger')) return;
  closeMobileNav();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 1100) closeMobileNav();
});

document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', () => {
    currentFilter = card.dataset.filter || 'all';
    renderProducts();
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  });
});
document.querySelectorAll('[data-filter-link]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    currentFilter = a.dataset.filterLink;
    renderProducts();
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  });
});

sortSelect.addEventListener('change', () => {
  currentSort = sortSelect.value;
  renderProducts();
});

cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', openCheckout);
checkoutClose.addEventListener('click', closeCheckout);
checkoutOverlayEl.addEventListener('click', closeCheckout);
modalClose.addEventListener('click', closeProductModal);
modalOverlay.addEventListener('click', closeProductModal);

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent! We will get back to you soon.');
  e.target.reset();
});

const AUTH_USERS_KEY = 'alberto_users';
const AUTH_SESSION_KEY = 'alberto_session';

const authToggle = document.getElementById('auth-toggle');
const authLabel = document.getElementById('auth-label');
const authOverlay = document.getElementById('auth-overlay');
const authModal = document.getElementById('auth-modal');
const authClose = document.getElementById('auth-close');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const authLoggedIn = document.getElementById('auth-logged-in');
const loginError = document.getElementById('login-error');
const signupError = document.getElementById('signup-error');

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

function setSession(user) {
  if (user) {
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({
      name: user.name,
      email: user.email
    }));
  } else {
    localStorage.removeItem(AUTH_SESSION_KEY);
  }
}

function updateAuthUI() {
  const session = getSession();
  if (session) {
    authLabel.textContent = session.name.split(' ')[0];
    authToggle.classList.add('logged-in');
    authToggle.setAttribute('aria-label', 'Account: ' + session.name);
  } else {
    authLabel.textContent = 'Login';
    authToggle.classList.remove('logged-in');
    authToggle.setAttribute('aria-label', 'Account');
  }
}

function openAuthModal(tab = 'login') {
  const session = getSession();
  if (session) {

    loginForm.classList.remove('active');
    signupForm.classList.remove('active');
    authLoggedIn.style.display = 'block';
    document.getElementById('auth-user-name').textContent = session.name;
    document.getElementById('auth-user-email').textContent = session.email;
    document.getElementById('auth-avatar').textContent = session.name.charAt(0).toUpperCase();
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  } else {
    authLoggedIn.style.display = 'none';
    switchAuthTab(tab);
  }
  authOverlay.classList.add('open');
  authModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
  authOverlay.classList.remove('open');
  authModal.classList.remove('open');
  document.body.style.overflow = '';
  loginError.textContent = '';
  signupError.textContent = '';
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });
  loginForm.classList.toggle('active', tab === 'login');
  signupForm.classList.toggle('active', tab === 'signup');
  authLoggedIn.style.display = 'none';
  loginError.textContent = '';
  signupError.textContent = '';
}

authToggle.addEventListener('click', () => openAuthModal());
authClose.addEventListener('click', closeAuthModal);
authOverlay.addEventListener('click', closeAuthModal);

document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    if (getSession()) return;
    switchAuthTab(tab.dataset.tab);
  });
});

document.getElementById('switch-to-signup').addEventListener('click', (e) => {
  e.preventDefault();
  switchAuthTab('signup');
});
document.getElementById('switch-to-login').addEventListener('click', (e) => {
  e.preventDefault();
  switchAuthTab('login');
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  loginError.textContent = '';
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    loginError.textContent = 'Invalid email or password.';
    return;
  }
  setSession(user);
  updateAuthUI();
  closeAuthModal();
  showToast('Welcome back, ' + user.name.split(' ')[0] + '!');
  loginForm.reset();
});

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  signupError.textContent = '';
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim().toLowerCase();
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;

  if (password.length < 6) {
    signupError.textContent = 'Password must be at least 6 characters.';
    return;
  }
  if (password !== confirm) {
    signupError.textContent = 'Passwords do not match.';
    return;
  }
  const users = getUsers();
  if (users.some(u => u.email === email)) {
    signupError.textContent = 'An account with this email already exists.';
    return;
  }
  const newUser = { name, email, password };
  users.push(newUser);
  saveUsers(users);
  setSession(newUser);
  updateAuthUI();
  closeAuthModal();
  showToast('Account created! Welcome, ' + name.split(' ')[0] + '!');
  signupForm.reset();
});

document.getElementById('logout-btn').addEventListener('click', () => {
  setSession(null);
  updateAuthUI();
  closeAuthModal();
  showToast('You have been logged out.');
});

function initAuth() {
  updateAuthUI();
}

function runPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.querySelector('.preloader-bar-fill');
  if (!preloader || !fill) {
    initTitleAnimation();
    return;
  }

  let progress = 0;
  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    progress = Math.min(100, (elapsed / duration) * 100);
    fill.style.width = progress + '%';

    if (progress < 100) {
      requestAnimationFrame(tick);
    } else {

      setTimeout(() => {
        preloader.classList.add('hidden');
        initTitleAnimation();
        setTimeout(() => preloader.remove(), 550);
      }, 180);
    }
  }
  requestAnimationFrame(tick);
}

function initTitleAnimation() {
  const title = document.querySelector('.hero-title');
  if (!title || title.dataset.animated === '1') return;
  title.dataset.animated = '1';

  const lines = title.innerHTML.split(/<br\s*\/?>/i);
  title.innerHTML = '';

  let delayIndex = 0;
  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) title.appendChild(document.createElement('br'));
    const text = line.replace(/<[^>]+>/g, '');
    [...text].forEach((ch) => {
      const span = document.createElement('span');
      span.className = 'letter' + (ch === ' ' ? ' space' : '');
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.animationDelay = (delayIndex * 0.055) + 's';
      title.appendChild(span);
      delayIndex += 1;
    });
  });
}

function initLiveClock() {
  const h1 = document.getElementById('h1');
  const h2 = document.getElementById('h2');
  const m1 = document.getElementById('m1');
  const m2 = document.getElementById('m2');
  const s1 = document.getElementById('s1');
  const s2 = document.getElementById('s2');
  const ampmEl = document.getElementById('ampm');
  const dateEl = document.getElementById('clock-date');
  if (!h1 || !h2) return;

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function updateClock() {
    const now = new Date();
    let h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();
    const isPM = h >= 12;
    const h12 = h % 12 || 12;
    const hs = pad(h12);
    const ms = pad(m);
    const ss = pad(s);

    h1.textContent = hs[0];
    h2.textContent = hs[1];
    m1.textContent = ms[0];
    m2.textContent = ms[1];
    s1.textContent = ss[0];
    s2.textContent = ss[1];
    if (ampmEl) ampmEl.textContent = isPM ? 'PM' : 'AM';

    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  runPreloader();
  initVisitorCount();
  initGeolocation();
  updateCartUI();
  renderFeatured();
  renderProducts();
  renderPriceList();
  renderGallery();
  initAuth();
  initLiveClock();

  document.getElementById('card-form').style.display = 'block';
});

window.addToCart = addToCart;
window.changeQty = changeQty;
window.removeFromCart = removeFromCart;
window.openProductModal = openProductModal;
window.openGalleryModal = openGalleryModal;
window.closeProductModal = closeProductModal;
window.closeSearch = closeSearch;
window.showToast = showToast;
