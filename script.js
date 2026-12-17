/* ==========================================
   SHOPORA — Application Data & State
========================================== */

const CATEGORIES = [
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80' },
  { name: 'Fashion', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80' },
  { name: 'Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80' },
  { name: 'Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80' },
  { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80' },
  { name: 'Home & Living', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80' },
  { name: 'Sports', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80' }
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Sony WH-CH720N Wireless Noise Cancelling Headphones',
    category: 'Electronics',
    price: 8990,
    originalPrice: 14990,
    rating: 4.8,
    reviews: 312,
    tag: 'Best Seller',
    stock: 'In Stock',
    popularity: 98,
    date: '2026-02-10',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_wX4_jk1s5KsFbeP3w7LwRndY3HCdMiEvaIz7ZtMSyA&s=10',
    thumbnails: [
      'https://media.flixcar.com/webp/synd-asset/Sony-631029781-EC_feature1-2--syndicationPreset--bfc-off-scl-1-mobile.png',
      'https://media.flixcar.com/webp/synd-asset/Sony-631029775-WH-CH720N_Noise_Cancelling_Pink_D_EC--syndicationPreset--fmt-png-alpha-bfc-of-mobile.png'
    ],
    colors: ['#171717', '#2563EB', '#E5E7EB'],
    sizes: ['Standard'],
    description: 'Lightweight over-ear Bluetooth headphones with active noise cancellation, crystal-clear calls, and up to 35 hours of battery life.'
  },
  {
    id: 2,
    name: 'Nike Air Zoom Running Shoes',
    category: 'Shoes',
    price: 5495,
    originalPrice: 7995,
    rating: 4.7,
    reviews: 245,
    tag: 'Trending',
    stock: 'In Stock',
    popularity: 95,
    date: '2026-03-01',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/fa92cec9-d830-4af0-b1dc-595d683fe599/W+NIKE+PEGASUS+PREMIUM.png',
    thumbnails: [
      'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/3924a1c7-d06b-449a-bf8b-a4412d4a2f67/W+NIKE+PEGASUS+PREMIUM.png',
      'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/85ff5e1b-d40e-4970-9a20-1d0f45c1a37e/W+NIKE+PEGASUS+PREMIUM.png'
    ],
    colors: ['#DC2626', '#171717', '#FFFFFF'],
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    description: 'Breathable engineered mesh upper paired with responsive cushioning built for daily road runs and all-day comfort.'
  },
  {
    id: 3,
    name: 'Minimalist Chrono Leather Watch',
    category: 'Watches',
    price: 3999,
    originalPrice: 6499,
    rating: 4.6,
    reviews: 178,
    tag: 'New Arrival',
    stock: 'In Stock',
    popularity: 90,
    date: '2026-03-14',
    image: 'https://cdn-media.ethoswatches.com/media/catalog/product/cache/6e5de5bc3d185d8179cdc7258143f41a/t/i/tissot-t-classic-t063-617-16-057-00-large.jpg',
    thumbnails: [
      'https://cdn-media.ethoswatches.com/media/catalog/product/cache/2a50063f4776979c2a938462c3a0aee4/t/i/tissot-t-classic-t063-617-16-057-00-hover.jpg',
      'https://cdn-media.ethoswatches.com/media/catalog/product/cache/2a50063f4776979c2a938462c3a0aee4/t/i/tissot-t-classic-t063-617-16-057-00-hover.jpg'
    ],
    colors: ['#171717', '#92400E'],
    sizes: ['40mm', '42mm'],
    description: 'Precision quartz movement housed in a brushed stainless steel case with genuine leather strap and water resistance.'
  },
  {
    id: 4,
    name: 'Premium Heavyweight Cotton T-Shirt',
    category: 'Fashion',
    price: 899,
    originalPrice: 1499,
    rating: 4.5,
    reviews: 420,
    tag: 'Best Seller',
    stock: 'In Stock',
    popularity: 92,
    date: '2026-01-20',
    image: 'https://dustofgods.in/cdn/shop/files/originals-acid-wash-oversized-unisex-tshirt-front.png?v=1788623654&width=1200',
    thumbnails: [
      'https://dustofgods.in/cdn/shop/files/originals-acid-wash-oversized-unisex-tshirt-back.png?v=1788623672&width=1200',
      'https://dustofgods.in/cdn/shop/files/originals-acid-wash-oversized-unisex-tshirt-side.png?v=1788623689&width=1200'
    ],
    colors: ['#FFFFFF', '#171717', '#6B7280'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: '240 GSM combed organic cotton tee with a relaxed modern drape and pre-shrunk collar durability.'
  },
  {
    id: 5,
    name: 'Classic Leather Everyday Backpack',
    category: 'Accessories',
    price: 2799,
    originalPrice: 4499,
    rating: 4.7,
    reviews: 154,
    tag: 'Special Offer',
    stock: 'In Stock',
    popularity: 88,
    date: '2026-02-18',
    image: 'https://kivoq.com/store/assets/images/products/1774515074_DSC06622.png',
    thumbnails: [
      'https://kivoq.com/store/assets/images/products/1774515074_sec_DSC06623.png'
    ],
    colors: ['#78350F', '#171717'],
    sizes: ['20L'],
    description: 'Sleek commuter backpack featuring a padded 15.6-inch laptop sleeve, organizer pockets, and water-resistant finish.'
  },
  {
    id: 6,
    name: 'Nordic Warm Desk Lamp',
    category: 'Home & Living',
    price: 1699,
    originalPrice: 2899,
    rating: 4.6,
    reviews: 96,
    tag: 'New Arrival',
    stock: 'In Stock',
    popularity: 80,
    date: '2026-03-10',
    image: 'https://brickbrown.com/cdn/shop/files/BB0616.jpg?v=1741346981&width=713',
    thumbnails: [
      'https://brickbrown.com/cdn/shop/files/BB0616_6.jpg?v=1748585096&width=713'
    ],
    colors: ['#171717', '#F3F4F6'],
    sizes: ['Standard'],
    description: 'Minimalist matte metal table lamp with warm LED lighting ideal for study desks and modern bedrooms.'
  },
  {
    id: 7,
    name: 'Botanical Glow Skincare Kit',
    category: 'Beauty',
    price: 1499,
    originalPrice: 2499,
    rating: 4.8,
    reviews: 210,
    tag: 'Special Offer',
    stock: 'In Stock',
    popularity: 89,
    date: '2026-02-28',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80',
    thumbnails: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80'
    ],
    colors: ['#FDE68A'],
    sizes: ['3-Piece Set'],
    description: 'Daily hydration ritual featuring gentle cleanser, vitamin C serum, and lightweight barrier moisturizer.'
  },
  {
    id: 8,
    name: 'Pro Series Smartwatch AMOLED',
    category: 'Electronics',
    price: 4999,
    originalPrice: 8999,
    rating: 4.5,
    reviews: 289,
    tag: 'Trending',
    stock: 'Limited Stock',
    popularity: 94,
    date: '2026-03-05',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=700&q=80',
    thumbnails: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=700&q=80'
    ],
    colors: ['#171717', '#2563EB'],
    sizes: ['44mm'],
    description: 'Crisp always-on AMOLED display, SpO2 and heart-rate tracking, Bluetooth calling, and 7-day battery backup.'
  },
  {
    id: 9,
    name: 'Classic White Court Sneakers',
    category: 'Shoes',
    price: 2499,
    originalPrice: 3999,
    rating: 4.6,
    reviews: 164,
    tag: 'Best Seller',
    stock: 'In Stock',
    popularity: 91,
    date: '2026-01-25',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80',
    thumbnails: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80'
    ],
    colors: ['#FFFFFF', '#171717'],
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    description: 'Timeless low-top silhouette crafted with supple synthetic leather and cushioned vulcanized rubber sole.'
  },
  {
    id: 10,
    name: 'Polarized UV400 Aviator Sunglasses',
    category: 'Accessories',
    price: 1299,
    originalPrice: 2199,
    rating: 4.4,
    reviews: 132,
    tag: 'Special Offer',
    stock: 'In Stock',
    popularity: 82,
    date: '2026-02-02',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=700&q=80',
    thumbnails: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=700&q=80'
    ],
    colors: ['#171717', '#B45309'],
    sizes: ['Free Size'],
    description: 'Ultra-light metal frame paired with polarized lenses that cut glare and block 100% of harmful UVA/UVB rays.'
  },
  {
    id: 11,
    name: 'Tailored Urban Denim Jacket',
    category: 'Fashion',
    price: 2599,
    originalPrice: 3999,
    rating: 4.7,
    reviews: 88,
    tag: 'New Arrival',
    stock: 'In Stock',
    popularity: 85,
    date: '2026-03-16',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80',
    thumbnails: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80'
    ],
    colors: ['#1E3A8A', '#171717'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Structured layering jacket with brushed hardware, twin chest pockets, and breathable cotton twill lining.'
  },
  {
    id: 12,
    name: 'Adjustable Cast Iron Dumbbell Set',
    category: 'Sports',
    price: 3499,
    originalPrice: 5499,
    rating: 4.8,
    reviews: 194,
    tag: 'Trending',
    stock: 'In Stock',
    popularity: 87,
    date: '2026-02-22',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80',
    thumbnails: [
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80'
    ],
    colors: ['#171717'],
    sizes: ['10 kg', '20 kg'],
    description: 'Durable non-slip knurled grip dumbbell set designed for efficient home strength training workouts.'
  }
];

const COUPONS = {
  SAVE10: 0.10,
  SHOPORA20: 0.20
};

// LocalStorage state
let cart = JSON.parse(localStorage.getItem('shopora_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('shopora_wishlist')) || [];
let recentlyViewed = JSON.parse(localStorage.getItem('shopora_recent')) || [];
let demoUser = JSON.parse(localStorage.getItem('shopora_user')) || null;
let demoOrders = JSON.parse(localStorage.getItem('shopora_orders')) || [];
let activeCoupon = null;
let activeTag = 'all';
let currentModalProduct = null;
let selectedColor = '';
let selectedSize = '';

// Helpers
const formatINR = (num) => '₹' + Math.round(num).toLocaleString('en-IN');

const getDiscountPct = (price, original) =>
  original > price ? Math.round(((original - price) / original) * 100) : 0;

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) html += '<i class="fa-solid fa-star"></i>';
    else if (rating >= i - 0.5) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    else html += '<i class="fa-regular fa-star"></i>';
  }
  return html;
}

function showToast(message, type = 'dark') {
  const id = 'toast-' + Date.now();
  const bg = type === 'success' ? 'bg-success' : type === 'danger' ? 'bg-danger' : 'bg-dark';
  const html = `
    <div id="${id}" class="toast align-items-center text-white ${bg} border-0" role="alert">
      <div class="d-flex">
        <div class="toast-body small">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    </div>`;
  $('#toastContainer').append(html);
  const el = document.getElementById(id);
  const toast = new bootstrap.Toast(el, { delay: 2400 });
  toast.show();
  el.addEventListener('hidden.bs.toast', () => el.remove());
}

function saveState() {
  localStorage.setItem('shopora_cart', JSON.stringify(cart));
  localStorage.setItem('shopora_wishlist', JSON.stringify(wishlist));
  localStorage.setItem('shopora_recent', JSON.stringify(recentlyViewed));
  localStorage.setItem('shopora_user', JSON.stringify(demoUser));
  localStorage.setItem('shopora_orders', JSON.stringify(demoOrders));
}

/* ==========================================
   Rendering Functions
========================================== */
function renderCategories() {
  const html = CATEGORIES.map((cat) => {
    const count = PRODUCTS.filter((p) => p.category === cat.name).length;
    return `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="category-card h-100" data-category="${cat.name}">
          <div class="category-img-wrap">
            <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
          </div>
          <div class="p-3 d-flex justify-content-between align-items-center">
            <div>
              <h6 class="fw-semibold mb-0">${cat.name}</h6>
              <small class="text-muted">${count} Products</small>
            </div>
            <i class="fa-solid fa-arrow-right text-muted small"></i>
          </div>
        </div>
      </div>`;
  }).join('');
  $('#categoriesGrid').html(html);
}

function getFilteredProducts() {
  const search = $('#headerSearchInput').val().trim().toLowerCase();
  const category = $('#filterCategory').val();
  const minPrice = parseFloat($('#filterMinPrice').val()) || 0;
  const maxPrice = parseFloat($('#filterMaxPrice').val()) || Infinity;
  const minRating = parseFloat($('#filterRating').val()) || 0;
  const sort = $('#sortProducts').val();

  let list = PRODUCTS.filter((p) => {
    const matchTag = activeTag === 'all' || p.tag === activeTag;
    const matchCat = category === 'all' || p.category === category;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search);
    const matchPrice = p.price >= minPrice && p.price <= maxPrice;
    const matchRating = p.rating >= minRating;
    return matchTag && matchCat && matchSearch && matchPrice && matchRating;
  });

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'newest') list.sort((a, b) => new Date(b.date) - new Date(a.date));
  else list.sort((a, b) => b.popularity - a.popularity);

  return list;
}

function productCardHTML(p) {
  const pct = getDiscountPct(p.price, p.originalPrice);
  const inWish = wishlist.includes(p.id);
  return `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="product-card">
        <div class="product-img-wrap" data-view-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${pct > 0 ? `<span class="discount-badge">${pct}% OFF</span>` : ''}
          <div class="product-actions-overlay">
            <button type="button" class="card-action-btn wishlist-toggle ${inWish ? 'active' : ''}" data-id="${p.id}" title="Wishlist">
              <i class="${inWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <button type="button" class="card-action-btn quick-view-btn" data-id="${p.id}" title="Quick View">
              <i class="fa-regular fa-eye"></i>
            </button>
          </div>
        </div>
        <div class="p-3 d-flex flex-column flex-grow-1">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <small class="text-muted">${p.category}</small>
            <small class="${p.stock === 'In Stock' ? 'text-success' : 'text-warning'} fw-medium">${p.stock}</small>
          </div>
          <h6 class="product-title mb-2" data-view-id="${p.id}">${p.name}</h6>
          <div class="d-flex align-items-center gap-1 mb-2 small">
            <span class="text-warning">${renderStars(p.rating)}</span>
            <span class="text-muted">(${p.reviews})</span>
          </div>
          <div class="d-flex align-items-baseline gap-2 mb-3">
            <span class="fw-bold">${formatINR(p.price)}</span>
            <small class="text-muted text-decoration-line-through">${formatINR(p.originalPrice)}</small>
          </div>
          <button type="button" class="btn btn-primary btn-sm w-100 mt-auto add-to-cart-btn" data-id="${p.id}">
            <i class="fa-solid fa-cart-plus me-1"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>`;
}

function renderProducts() {
  const list = getFilteredProducts();
  $('#productResultCount').text(`Showing ${list.length} product${list.length !== 1 ? 's' : ''}`);
  if (list.length === 0) {
    $('#productsGrid').html('');
    $('#emptyProductsState').removeClass('d-none');
    return;
  }
  $('#emptyProductsState').addClass('d-none');
  $('#productsGrid').html(list.map(productCardHTML).join(''));
}

function renderRecentlyViewed() {
  const items = recentlyViewed
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);
  if (!items.length) {
    $('#recentlyViewedSection').addClass('d-none');
    return;
  }
  $('#recentlyViewedSection').removeClass('d-none');
  $('#recentlyViewedGrid').html(items.map(productCardHTML).join(''));
}

/* ==========================================
   Cart & Wishlist Logic
========================================== */
function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const discount = activeCoupon && COUPONS[activeCoupon] ? subtotal * COUPONS[activeCoupon] : 0;
  const delivery = subtotal === 0 || subtotal - discount >= 999 ? 0 : 99;
  const total = Math.max(0, subtotal - discount + delivery);
  return { subtotal, discount, delivery, total };
}

function renderCart() {
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  $('.cart-count').text(totalItems);

  if (cart.length === 0) {
    $('#cartItemsContainer').html(`
      <div class="text-center py-5">
        <i class="fa-solid fa-bag-shopping fa-3x text-muted opacity-50 mb-3"></i>
        <h6 class="fw-semibold">Your cart is empty</h6>
        <p class="text-muted small mb-3">Looks like you haven't added anything yet.</p>
        <button class="btn btn-primary btn-sm px-4" data-bs-dismiss="offcanvas">Continue Shopping</button>
      </div>`);
    $('#cartSummarySection').addClass('d-none');
    return;
  }

  $('#cartSummarySection').removeClass('d-none');
  const html = cart
    .map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (!p) return '';
      return `
        <div class="d-flex gap-3 pb-3 mb-3 border-bottom">
          <img src="${p.image}" alt="${p.name}" class="drawer-item-img" />
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <h6 class="small fw-semibold mb-1">${p.name}</h6>
              <button class="btn btn-link text-danger p-0 remove-cart-btn" data-id="${p.id}" title="Remove">
                <i class="fa-regular fa-trash-can small"></i>
              </button>
            </div>
            <div class="small text-muted mb-2">${formatINR(p.price)} each</div>
            <div class="d-flex justify-content-between align-items-center">
              <div class="btn-group btn-group-sm" role="group">
                <button class="btn btn-outline-secondary qty-dec-btn" data-id="${p.id}">-</button>
                <span class="btn btn-outline-secondary disabled text-dark">${item.qty}</span>
                <button class="btn btn-outline-secondary qty-inc-btn" data-id="${p.id}">+</button>
              </div>
              <span class="fw-bold small">${formatINR(p.price * item.qty)}</span>
            </div>
          </div>
        </div>`;
    })
    .join('');
  $('#cartItemsContainer').html(html);

  const { subtotal, discount, delivery, total } = getCartTotals();
  $('#cartSubtotal').text(formatINR(subtotal));
  $('#cartDiscount').text('-' + formatINR(discount));
  $('#cartDelivery').text(delivery === 0 ? 'Free' : formatINR(delivery));
  $('#cartTotal').text(formatINR(total));
}

function addToCart(id, qty = 1) {
  const existing = cart.find((i) => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  saveState();
  renderCart();
  showToast('Added to shopping cart!', 'success');
}

function renderWishlist() {
  $('.wishlist-count').text(wishlist.length);
  if (wishlist.length === 0) {
    $('#wishlistItemsContainer').html(`
      <div class="text-center py-5">
        <i class="fa-regular fa-heart fa-3x text-muted opacity-50 mb-3"></i>
        <h6 class="fw-semibold">Your wishlist is empty</h6>
        <p class="text-muted small">Save your favorite items here to buy them later.</p>
      </div>`);
    return;
  }
  const html = wishlist
    .map((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p) return '';
      return `
        <div class="d-flex gap-3 pb-3 mb-3 border-bottom">
          <img src="${p.image}" alt="${p.name}" class="drawer-item-img" />
          <div class="flex-grow-1">
            <h6 class="small fw-semibold mb-1">${p.name}</h6>
            <div class="fw-bold small mb-2">${formatINR(p.price)}</div>
            <div class="d-flex gap-2">
              <button class="btn btn-primary btn-sm move-to-cart-btn" data-id="${p.id}">Move to Cart</button>
              <button class="btn btn-outline-danger btn-sm remove-wish-btn" data-id="${p.id}">Remove</button>
            </div>
          </div>
        </div>`;
    })
    .join('');
  $('#wishlistItemsContainer').html(html);
}

function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    showToast('Saved to wishlist!', 'success');
  }
  saveState();
  renderWishlist();
  renderProducts();
  renderRecentlyViewed();
}

/* ==========================================
   Product Details Modal
========================================== */
function openProductModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  currentModalProduct = p;
  selectedColor = p.colors[0] || '';
  selectedSize = p.sizes[0] || '';

  // Track recently viewed
  recentlyViewed = [id, ...recentlyViewed.filter((x) => x !== id)].slice(0, 4);
  saveState();
  renderRecentlyViewed();

  $('#pmCategory').text(p.category);
  $('#pmMainImage').attr('src', p.image).attr('alt', p.name);
  $('#pmTitle').text(p.name);
  $('#pmStars').html(renderStars(p.rating));
  $('#pmReviews').text(`${p.rating} (${p.reviews} reviews)`);
  $('#pmStock').text(p.stock);
  $('#pmPrice').text(formatINR(p.price));
  $('#pmOriginalPrice').text(formatINR(p.originalPrice));
  $('#pmDiscount').text(`${getDiscountPct(p.price, p.originalPrice)}% OFF`);
  $('#pmDesc').text(p.description);
  $('#pmQtyInput').val(1);

  $('#pmThumbnails').html(
    p.thumbnails
      .map(
        (url, i) =>
          `<img src="${url}" class="pm-thumb ${i === 0 ? 'active' : ''}" data-src="${url}" alt="Thumbnail ${i + 1}" />`
      )
      .join('')
  );

  $('#pmColors').html(
    p.colors
      .map(
        (c, i) =>
          `<span class="color-swatch ${i === 0 ? 'active' : ''}" style="background:${c}" data-color="${c}"></span>`
      )
      .join('')
  );

  $('#pmSizes').html(
    p.sizes
      .map(
        (s, i) =>
          `<button type="button" class="size-chip ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>`
      )
      .join('')
  );

  bootstrap.Modal.getOrCreateInstance(document.getElementById('productModal')).show();
}

/* ==========================================
   Checkout & Demo Account
========================================== */
function openCheckout() {
  if (!cart.length) {
    showToast('Your cart is empty', 'danger');
    return;
  }
  $('#checkoutForm').removeClass('d-none was-validated');
  $('#checkoutSuccess').addClass('d-none');

  const itemsHtml = cart
    .map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      return p
        ? `<div class="d-flex justify-content-between mb-1"><span>${p.name} × ${item.qty}</span><span>${formatINR(p.price * item.qty)}</span></div>`
        : '';
    })
    .join('');
  $('#checkoutSummaryItems').html(itemsHtml);

  const { subtotal, discount, delivery, total } = getCartTotals();
  $('#chkSubtotal').text(formatINR(subtotal));
  $('#chkDiscount').text('-' + formatINR(discount));
  $('#chkDelivery').text(delivery === 0 ? 'Free' : formatINR(delivery));
  $('#chkTotal').text(formatINR(total));

  if (demoUser) {
    $('#chkName').val(demoUser.name);
    $('#chkEmail').val(demoUser.email);
  }

  const cartOffcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartDrawer'));
  if (cartOffcanvas) cartOffcanvas.hide();
  bootstrap.Modal.getOrCreateInstance(document.getElementById('checkoutModal')).show();
}

function updateAccountUI() {
  if (demoUser) {
    $('#authFormsView').addClass('d-none');
    $('#profileView').removeClass('d-none');
    $('#profileName').text(demoUser.name);
    $('#profileEmail').text(demoUser.email);
    $('#profileInitials').text(demoUser.name.charAt(0).toUpperCase());
    if (demoOrders.length) {
      $('#demoOrdersList').html(
        demoOrders
          .map(
            (o) =>
              `<div class="border rounded-2 p-2 mb-2 bg-light"><strong>${o.id}</strong> — ${formatINR(o.total)} <span class="badge bg-success-subtle text-success ms-1">Demo Placed</span><div class="text-muted">${o.date} · ${o.payment}</div></div>`
          )
          .join('')
      );
    } else {
      $('#demoOrdersList').text('No demo orders placed yet.');
    }
  } else {
    $('#authFormsView').removeClass('d-none');
    $('#profileView').addClass('d-none');
  }
}

/* ==========================================
   Flash Sale Timer & Scroll Reveal
========================================== */
function startFlashTimer() {
  let remaining = 8 * 3600 + 45 * 60 + 19;
  setInterval(() => {
    if (remaining <= 0) remaining = 9 * 3600;
    remaining--;
    const h = String(Math.floor(remaining / 3600)).padStart(2, '0');
    const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    $('#cdHours').text(h);
    $('#cdMinutes').text(m);
    $('#cdSeconds').text(s);
  }, 1000);
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ==========================================
   Document Ready & Event Bindings
========================================== */
$(document).ready(function () {
  renderCategories();
  renderProducts();
  renderCart();
  renderWishlist();
  renderRecentlyViewed();
  updateAccountUI();
  startFlashTimer();
  initScrollReveal();

  // Sticky header shadow
  $(window).on('scroll', function () {
    $('#mainHeader').toggleClass('scrolled', $(this).scrollTop() > 20);
  });

  // Search form
  $('#headerSearchForm').on('submit', function (e) {
    e.preventDefault();
    $('#filterCategory').val($('#headerCategorySelect').val());
    renderProducts();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });

  $('#headerSearchInput').on('input', renderProducts);

  // Category cards click
  $(document).on('click', '.category-card', function () {
    const cat = $(this).data('category');
    $('#filterCategory').val(cat);
    $('#headerCategorySelect').val(cat);
    activeTag = 'all';
    $('.filter-pill').removeClass('active').filter('[data-tag="all"]').addClass('active');
    renderProducts();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });

  $('#viewAllCategoriesBtn').on('click', function () {
    $('#clearFiltersBtn').click();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });

  $('#shopDealsBtn').on('click', function () {
    activeTag = 'Special Offer';
    $('.filter-pill').removeClass('active').filter('[data-tag="Special Offer"]').addClass('active');
    renderProducts();
  });

  // Filter pills & inputs
  $('.filter-pill').on('click', function () {
    $('.filter-pill').removeClass('active');
    $(this).addClass('active');
    activeTag = $(this).data('tag');
    renderProducts();
  });

  $('#filterCategory, #filterRating, #sortProducts').on('change', renderProducts);
  $('#filterMinPrice, #filterMaxPrice').on('input', renderProducts);

  $('#clearFiltersBtn, #emptyResetBtn').on('click', function () {
    $('#headerSearchInput').val('');
    $('#headerCategorySelect').val('all');
    $('#filterCategory').val('all');
    $('#filterMinPrice').val('');
    $('#filterMaxPrice').val('');
    $('#filterRating').val('0');
    $('#sortProducts').val('popular');
    activeTag = 'all';
    $('.filter-pill').removeClass('active').filter('[data-tag="all"]').addClass('active');
    renderProducts();
  });

  // Product card events
  $(document).on('click', '.add-to-cart-btn', function () {
    addToCart(Number($(this).data('id')), 1);
  });

  $(document).on('click', '.wishlist-toggle', function (e) {
    e.stopPropagation();
    toggleWishlist(Number($(this).data('id')));
  });

  $(document).on('click', '.quick-view-btn, [data-view-id]', function (e) {
    if ($(e.target).closest('.wishlist-toggle').length) return;
    const id = Number($(this).data('id') || $(this).data('view-id'));
    openProductModal(id);
  });

  // Cart drawer events
  $(document).on('click', '.remove-cart-btn', function () {
    const id = Number($(this).data('id'));
    cart = cart.filter((i) => i.id !== id);
    saveState();
    renderCart();
  });

  $(document).on('click', '.qty-inc-btn', function () {
    const item = cart.find((i) => i.id === Number($(this).data('id')));
    if (item) item.qty++;
    saveState();
    renderCart();
  });

  $(document).on('click', '.qty-dec-btn', function () {
    const id = Number($(this).data('id'));
    const item = cart.find((i) => i.id === id);
    if (item) {
      item.qty--;
      if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    }
    saveState();
    renderCart();
  });

  // Coupon
  $('#applyCouponBtn').on('click', function () {
    const code = $('#couponInput').val().trim().toUpperCase();
    if (COUPONS[code]) {
      activeCoupon = code;
      $('#couponMessage')
        .removeClass('text-danger')
        .addClass('text-success')
        .text(`Coupon ${code} applied (${COUPONS[code] * 100}% off)!`);
      renderCart();
    } else {
      activeCoupon = null;
      $('#couponMessage')
        .removeClass('text-success')
        .addClass('text-danger')
        .text('Invalid coupon. Try SAVE10 or SHOPORA20.');
      renderCart();
    }
  });

  $('#proceedToCheckoutBtn').on('click', openCheckout);

  // Wishlist drawer events
  $(document).on('click', '.move-to-cart-btn', function () {
    const id = Number($(this).data('id'));
    addToCart(id, 1);
    wishlist = wishlist.filter((x) => x !== id);
    saveState();
    renderWishlist();
    renderProducts();
  });

  $(document).on('click', '.remove-wish-btn', function () {
    const id = Number($(this).data('id'));
    wishlist = wishlist.filter((x) => x !== id);
    saveState();
    renderWishlist();
    renderProducts();
  });

  // Product modal events
  $(document).on('click', '.pm-thumb', function () {
    $('.pm-thumb').removeClass('active');
    $(this).addClass('active');
    $('#pmMainImage').attr('src', $(this).data('src'));
  });

  $(document).on('click', '.color-swatch', function () {
    $('.color-swatch').removeClass('active');
    $(this).addClass('active');
    selectedColor = $(this).data('color');
  });

  $(document).on('click', '.size-chip', function () {
    $('.size-chip').removeClass('active');
    $(this).addClass('active');
    selectedSize = $(this).data('size');
  });

  $('#pmQtyPlus').on('click', () => $('#pmQtyInput').val(Number($('#pmQtyInput').val()) + 1));
  $('#pmQtyMinus').on('click', () => {
    const v = Number($('#pmQtyInput').val());
    if (v > 1) $('#pmQtyInput').val(v - 1);
  });

  $('#pmAddToCartBtn').on('click', function () {
    if (!currentModalProduct) return;
    addToCart(currentModalProduct.id, Number($('#pmQtyInput').val()));
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
  });

  $('#pmBuyNowBtn').on('click', function () {
    if (!currentModalProduct) return;
    addToCart(currentModalProduct.id, Number($('#pmQtyInput').val()));
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    openCheckout();
  });

  // Checkout submit
  $('#checkoutForm').on('submit', function (e) {
    e.preventDefault();
    if (!this.checkValidity()) {
      $(this).addClass('was-validated');
      return;
    }
    const { total } = getCartTotals();
    const orderId = 'SHP-' + Math.floor(100000 + Math.random() * 900000);
    const payment = $('input[name="paymentMethod"]:checked').val();
    demoOrders.unshift({
      id: orderId,
      total,
      payment,
      date: new Date().toLocaleDateString('en-IN')
    });
    cart = [];
    activeCoupon = null;
    saveState();
    renderCart();
    updateAccountUI();

    $('#demoOrderId').text(orderId);
    $('#checkoutForm').addClass('d-none');
    $('#checkoutSuccess').removeClass('d-none');
  });

  // Auth demo forms
  $('#loginForm').on('submit', function (e) {
    e.preventDefault();
    const email = $('#loginEmail').val().trim();
    demoUser = { name: email.split('@')[0], email };
    saveState();
    updateAccountUI();
    showToast('Logged in to demo account!', 'success');
  });

  $('#registerForm').on('submit', function (e) {
    e.preventDefault();
    demoUser = { name: $('#regName').val().trim(), email: $('#regEmail').val().trim() };
    saveState();
    updateAccountUI();
    showToast('Demo account created!', 'success');
  });

  $('#forgotForm').on('submit', function (e) {
    e.preventDefault();
    showToast('Demo password reset link simulated!', 'success');
  });

  $('#logoutBtn').on('click', function () {
    demoUser = null;
    saveState();
    updateAccountUI();
    showToast('Logged out successfully');
  });

  // Newsletter
  $('#newsletterForm').on('submit', function (e) {
    e.preventDefault();
    const email = $('#newsletterEmail').val().trim();
    if (!email || !email.includes('@')) {
      $('#newsletterMsg').removeClass('text-success').addClass('text-danger').text('Please enter a valid email address.');
      return;
    }
    $('#newsletterMsg').removeClass('text-danger').addClass('text-success').text('Thanks for subscribing to SHOPORA updates! (Demo)');
    $('#newsletterEmail').val('');
  });
});