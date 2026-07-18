const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use('/public', express.static(path.join(__dirname, 'public')));

// ─── Request Logger Middleware ───────────────────────────────────────────────
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}]  ${req.method}  ${req.originalUrl}  → ${res.statusCode}  (${duration}ms)`
    );
  });
  next();
});

// ─── Product Data (in-memory, no DB needed) ─────────────────────────────────
const products = [
  {
    id: 1,
    name: 'Aura Wireless Headphones',
    price: 249.99,
    originalPrice: 329.99,
    category: 'Audio',
    badge: 'Best Seller',
    description: 'Premium wireless headphones with adaptive noise cancellation, 40-hour battery life, and spatial audio. Crafted with memory-foam cushions for all-day comfort.',
    features: ['Active Noise Cancellation', '40hr Battery', 'Spatial Audio', 'Bluetooth 5.3'],
    colors: ['#1a1a2e', '#e8d5b7', '#6c63ff'],
    rating: 4.8,
    reviews: 2847,
    image: 'headphones'
  },
  {
    id: 2,
    name: 'Prism Smart Watch',
    price: 399.00,
    originalPrice: 499.00,
    category: 'Wearables',
    badge: 'New',
    description: 'Next-gen smartwatch with always-on AMOLED display, health monitoring suite, and 7-day battery life. Water-resistant to 50 meters.',
    features: ['AMOLED Display', 'Health Monitoring', '7-Day Battery', 'Water Resistant'],
    colors: ['#0f0f23', '#c9a96e', '#2d3436'],
    rating: 4.6,
    reviews: 1523,
    image: 'watch'
  },
  {
    id: 3,
    name: 'Nova Portable Speaker',
    price: 179.99,
    originalPrice: 219.99,
    category: 'Audio',
    badge: 'Popular',
    description: '360° immersive sound in a compact, rugged design. IP67 waterproof with 20-hour playtime and multi-speaker pairing.',
    features: ['360° Sound', 'IP67 Waterproof', '20hr Playtime', 'Multi-Pair'],
    colors: ['#2d3436', '#e17055', '#00b894'],
    rating: 4.7,
    reviews: 3201,
    image: 'speaker'
  },
  {
    id: 4,
    name: 'Eclipse Laptop Stand',
    price: 89.99,
    originalPrice: 119.99,
    category: 'Accessories',
    badge: 'Sale',
    description: 'Ergonomic aluminum laptop stand with adjustable height and angle. Foldable design for portability with integrated cable management.',
    features: ['Aluminum Build', 'Adjustable Height', 'Foldable', 'Cable Management'],
    colors: ['#c0c0c0', '#2d3436'],
    rating: 4.9,
    reviews: 987,
    image: 'stand'
  },
  {
    id: 5,
    name: 'Zenith Mechanical Keyboard',
    price: 159.00,
    originalPrice: 199.00,
    category: 'Accessories',
    badge: 'Hot',
    description: 'Premium mechanical keyboard with hot-swappable switches, per-key RGB lighting, and a sleek aluminum frame. Gasket-mounted for a premium typing feel.',
    features: ['Hot-Swappable', 'RGB Backlit', 'Gasket Mount', 'USB-C'],
    colors: ['#1a1a2e', '#f8f9fa'],
    rating: 4.7,
    reviews: 1456,
    image: 'keyboard'
  },
  {
    id: 6,
    name: 'Drift Wireless Earbuds',
    price: 129.99,
    originalPrice: 169.99,
    category: 'Audio',
    badge: 'Trending',
    description: 'Ultra-light true wireless earbuds with hybrid ANC, crystal-clear calls, and a compact charging case. 30 hours total playtime.',
    features: ['Hybrid ANC', 'Crystal Calls', '30hr Total', 'Wireless Charging'],
    colors: ['#f8f9fa', '#1a1a2e', '#6c63ff'],
    rating: 4.5,
    reviews: 2105,
    image: 'earbuds'
  }
];

// ─── Shared HTML helpers ─────────────────────────────────────────────────────
function getHead(title, extraStyles = '') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="LUXE Store — Premium tech accessories demo storefront">
  <title>${title} — LUXE Store</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/public/style.css">
  <style>${extraStyles}</style>
</head>
<body>`;
}

function getNav(active = 'home') {
  const links = [
    { href: '/', label: 'Home', id: 'home' },
    { href: '/products', label: 'Products', id: 'products' },
    { href: '/about', label: 'About', id: 'about' }
  ];
  return `
  <nav class="navbar" id="main-nav">
    <div class="nav-inner">
      <a href="/" class="logo" id="logo-link">
        <span class="logo-icon">◆</span> LUXE
      </a>
      <div class="nav-links">
        ${links.map(l => `<a href="${l.href}" class="nav-link ${active === l.id ? 'active' : ''}" id="nav-${l.id}">${l.label}</a>`).join('')}
      </div>
      <button class="nav-cta" id="nav-cta-btn">Explore ↗</button>
    </div>
  </nav>`;
}

function getFooter() {
  return `
  <footer class="footer" id="main-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <span class="logo"><span class="logo-icon">◆</span> LUXE</span>
        <p class="footer-tagline">Premium tech, refined.</p>
      </div>
      <div class="footer-links">
        <div class="footer-col">
          <h4>Shop</h4>
          <a href="/products">All Products</a>
          <a href="/products">Audio</a>
          <a href="/products">Wearables</a>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <a href="/about">About Us</a>
          <a href="/about">Careers</a>
          <a href="/about">Press</a>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <a href="/about">Contact</a>
          <a href="/about">FAQ</a>
          <a href="/about">Returns</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 LUXE Store. Demo only — no real transactions.</p>
      </div>
    </div>
  </footer>
  <script src="/public/script.js"></script>
</body></html>`;
}

function productCard(p) {
  const discount = Math.round((1 - p.price / p.originalPrice) * 100);
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  return `
  <a href="/product/${p.id}" class="product-card" id="product-card-${p.id}">
    <div class="card-image" data-product="${p.image}">
      <span class="card-badge badge-${p.badge.toLowerCase().replace(' ', '-')}">${p.badge}</span>
      <div class="card-img-placeholder">${getProductSVG(p.image)}</div>
    </div>
    <div class="card-body">
      <span class="card-category">${p.category}</span>
      <h3 class="card-title">${p.name}</h3>
      <div class="card-rating">
        <span class="stars">${stars}</span>
        <span class="review-count">(${p.reviews.toLocaleString()})</span>
      </div>
      <div class="card-price">
        <span class="price-current">$${p.price.toFixed(2)}</span>
        <span class="price-original">$${p.originalPrice.toFixed(2)}</span>
        <span class="price-discount">-${discount}%</span>
      </div>
    </div>
  </a>`;
}

function getProductSVG(type) {
  const svgs = {
    headphones: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="55" stroke="currentColor" stroke-width="1" opacity="0.15"/><path d="M30 70V55a30 30 0 0160 0v15" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="24" y="65" width="12" height="22" rx="6" fill="currentColor" opacity="0.7"/><rect x="84" y="65" width="12" height="22" rx="6" fill="currentColor" opacity="0.7"/></svg>`,
    watch: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="55" stroke="currentColor" stroke-width="1" opacity="0.15"/><rect x="38" y="30" width="44" height="60" rx="10" stroke="currentColor" stroke-width="3"/><circle cx="60" cy="60" r="14" stroke="currentColor" stroke-width="2" opacity="0.5"/><line x1="60" y1="50" x2="60" y2="60" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="60" y1="60" x2="68" y2="64" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="50" y="20" width="20" height="10" rx="3" fill="currentColor" opacity="0.3"/><rect x="50" y="90" width="20" height="10" rx="3" fill="currentColor" opacity="0.3"/></svg>`,
    speaker: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="55" stroke="currentColor" stroke-width="1" opacity="0.15"/><rect x="35" y="30" width="50" height="60" rx="25" stroke="currentColor" stroke-width="3"/><circle cx="60" cy="55" r="12" stroke="currentColor" stroke-width="2" opacity="0.6"/><circle cx="60" cy="55" r="5" fill="currentColor" opacity="0.4"/><rect x="45" y="75" width="30" height="4" rx="2" fill="currentColor" opacity="0.3"/></svg>`,
    stand: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="55" stroke="currentColor" stroke-width="1" opacity="0.15"/><path d="M30 75L60 40L90 75" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><line x1="60" y1="75" x2="60" y2="95" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="40" y1="95" x2="80" y2="95" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    keyboard: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="55" stroke="currentColor" stroke-width="1" opacity="0.15"/><rect x="20" y="42" width="80" height="36" rx="5" stroke="currentColor" stroke-width="3"/><rect x="28" y="50" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="40" y="50" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="52" y="50" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="64" y="50" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="76" y="50" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="32" y="60" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="44" y="60" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="56" y="60" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="68" y="60" width="8" height="6" rx="1" fill="currentColor" opacity="0.3"/><rect x="40" y="70" width="32" height="5" rx="1" fill="currentColor" opacity="0.3"/></svg>`,
    earbuds: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="55" stroke="currentColor" stroke-width="1" opacity="0.15"/><circle cx="45" cy="45" r="12" stroke="currentColor" stroke-width="3"/><circle cx="75" cy="45" r="12" stroke="currentColor" stroke-width="3"/><line x1="45" y1="57" x2="45" y2="80" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="75" y1="57" x2="75" y2="80" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="45" cy="45" r="4" fill="currentColor" opacity="0.4"/><circle cx="75" cy="45" r="4" fill="currentColor" opacity="0.4"/></svg>`
  };
  return svgs[type] || svgs.headphones;
}

// ─── Routes ──────────────────────────────────────────────────────────────────

// HOME
app.get('/', (req, res) => {
  const featured = products.slice(0, 3);
  res.send(`
    ${getHead('Home')}
    ${getNav('home')}

    <section class="hero" id="hero-section">
      <div class="hero-bg-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
      <div class="hero-content">
        <span class="hero-label">✦ New Collection 2026</span>
        <h1 class="hero-title">
          Tech That<br>
          <span class="hero-gradient">Inspires</span>
        </h1>
        <p class="hero-subtitle">Curated premium accessories designed for those who demand excellence in every detail.</p>
        <div class="hero-actions">
          <a href="/products" class="btn btn-primary" id="hero-shop-btn">Shop Collection</a>
          <a href="/about" class="btn btn-outline" id="hero-learn-btn">Learn More</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><span class="stat-num">50K+</span><span class="stat-label">Happy Customers</span></div>
          <div class="stat"><span class="stat-num">4.8</span><span class="stat-label">Average Rating</span></div>
          <div class="stat"><span class="stat-num">200+</span><span class="stat-label">Products</span></div>
        </div>
      </div>
    </section>

    <section class="section" id="featured-section">
      <div class="section-header">
        <span class="section-label">Featured</span>
        <h2 class="section-title">Handpicked for You</h2>
        <p class="section-subtitle">Our most loved products, chosen by our community.</p>
      </div>
      <div class="product-grid">
        ${featured.map(productCard).join('')}
      </div>
      <div class="section-cta">
        <a href="/products" class="btn btn-primary" id="view-all-btn">View All Products →</a>
      </div>
    </section>

    <section class="features-band" id="features-band">
      <div class="features-inner">
        <div class="feature-item">
          <span class="feature-icon">🚀</span>
          <h3>Free Shipping</h3>
          <p>On orders over $100</p>
        </div>
        <div class="feature-item">
          <span class="feature-icon">🔒</span>
          <h3>Secure Payments</h3>
          <p>256-bit SSL encryption</p>
        </div>
        <div class="feature-item">
          <span class="feature-icon">↩️</span>
          <h3>Easy Returns</h3>
          <p>30-day money back</p>
        </div>
        <div class="feature-item">
          <span class="feature-icon">💎</span>
          <h3>Premium Quality</h3>
          <p>Handpicked products</p>
        </div>
      </div>
    </section>

    ${getFooter()}
  `);
});

// PRODUCTS
app.get('/products', (req, res) => {
  res.send(`
    ${getHead('Products')}
    ${getNav('products')}

    <section class="page-hero" id="products-hero">
      <span class="page-hero-label">Collection</span>
      <h1 class="page-hero-title">All Products</h1>
      <p class="page-hero-sub">Explore our full range of premium tech accessories.</p>
    </section>

    <section class="section" id="all-products-section">
      <div class="product-grid product-grid-full">
        ${products.map(productCard).join('')}
      </div>
    </section>

    ${getFooter()}
  `);
});

// PRODUCT DETAIL
app.get('/product/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).send(`
      ${getHead('Not Found')}
      ${getNav()}
      <section class="section" style="min-height:60vh;display:flex;align-items:center;justify-content:center;flex-direction:column;">
        <h1 style="font-size:3rem;color:var(--accent);">404</h1>
        <p style="color:var(--text-muted);margin:1rem 0;">Product not found.</p>
        <a href="/products" class="btn btn-primary">Back to Products</a>
      </section>
      ${getFooter()}
    `);
  }

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const related = products.filter(p => p.id !== product.id).slice(0, 3);

  res.send(`
    ${getHead(product.name)}
    ${getNav('products')}

    <section class="product-detail" id="product-detail-section">
      <div class="pd-grid">
        <div class="pd-image" id="pd-image">
          <div class="pd-img-placeholder">${getProductSVG(product.image)}</div>
        </div>
        <div class="pd-info">
          <span class="pd-category">${product.category}</span>
          <h1 class="pd-title" id="pd-title">${product.name}</h1>
          <div class="pd-rating">
            <span class="stars">${'★'.repeat(Math.floor(product.rating))}</span>
            <span>${product.rating} (${product.reviews.toLocaleString()} reviews)</span>
          </div>
          <div class="pd-price">
            <span class="price-current">$${product.price.toFixed(2)}</span>
            <span class="price-original">$${product.originalPrice.toFixed(2)}</span>
            <span class="price-discount">Save ${discount}%</span>
          </div>
          <p class="pd-desc">${product.description}</p>
          <div class="pd-colors">
            <span class="pd-label">Colors</span>
            <div class="color-swatches">
              ${product.colors.map((c, i) => `<button class="swatch ${i === 0 ? 'active' : ''}" style="background:${c}" id="swatch-${product.id}-${i}"></button>`).join('')}
            </div>
          </div>
          <div class="pd-features">
            ${product.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
          </div>
          <div class="pd-actions">
            <button class="btn btn-primary btn-lg" id="add-to-cart-btn" onclick="alert('This is a demo — no real cart!')">Add to Cart — $${product.price.toFixed(2)}</button>
            <button class="btn btn-outline btn-lg" id="wishlist-btn" onclick="this.textContent='♥ Saved!';this.style.color='var(--accent)'">♡ Wishlist</button>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="related-section">
      <div class="section-header">
        <h2 class="section-title">You Might Also Like</h2>
      </div>
      <div class="product-grid">
        ${related.map(productCard).join('')}
      </div>
    </section>

    ${getFooter()}
  `);
});

// ABOUT
app.get('/about', (req, res) => {
  res.send(`
    ${getHead('About')}
    ${getNav('about')}

    <section class="page-hero" id="about-hero">
      <span class="page-hero-label">Our Story</span>
      <h1 class="page-hero-title">About LUXE</h1>
      <p class="page-hero-sub">Redefining how people experience technology — one product at a time.</p>
    </section>

    <section class="about-content" id="about-content">
      <div class="about-grid">
        <div class="about-card" id="about-mission">
          <span class="about-icon">🎯</span>
          <h3>Our Mission</h3>
          <p>We believe technology should be beautiful, intuitive, and accessible. LUXE curates the finest tech accessories from around the world, bringing you products that marry form and function.</p>
        </div>
        <div class="about-card" id="about-quality">
          <span class="about-icon">✨</span>
          <h3>Quality First</h3>
          <p>Every product in our collection undergoes rigorous testing. We partner only with brands that share our obsession with craftsmanship and attention to detail.</p>
        </div>
        <div class="about-card" id="about-community">
          <span class="about-icon">🌍</span>
          <h3>Community Driven</h3>
          <p>Our community of 50,000+ tech enthusiasts helps us discover and validate the products we carry. Your feedback shapes our collection.</p>
        </div>
        <div class="about-card" id="about-sustainability">
          <span class="about-icon">🌱</span>
          <h3>Sustainability</h3>
          <p>We're committed to reducing our environmental footprint. Carbon-neutral shipping, recyclable packaging, and partnerships with eco-conscious brands.</p>
        </div>
      </div>

      <div class="about-numbers" id="about-numbers">
        <div class="number-item">
          <span class="number-value" data-target="50000">0</span>
          <span class="number-label">Customers Worldwide</span>
        </div>
        <div class="number-item">
          <span class="number-value" data-target="200">0</span>
          <span class="number-label">Premium Products</span>
        </div>
        <div class="number-item">
          <span class="number-value" data-target="35">0</span>
          <span class="number-label">Brand Partners</span>
        </div>
        <div class="number-item">
          <span class="number-value" data-target="12">0</span>
          <span class="number-label">Countries Shipped</span>
        </div>
      </div>

      <div class="about-cta" id="about-cta">
        <h2>Ready to Explore?</h2>
        <p>Discover products that elevate your everyday tech experience.</p>
        <a href="/products" class="btn btn-primary btn-lg">Browse Collection →</a>
      </div>
    </section>

    ${getFooter()}
  `);
});

// ─── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  ◆ LUXE Store is running at http://localhost:${PORT}\n`);
});
