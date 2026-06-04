 const products = [
    {
      id: 1, name: "Wireless Headphones", emoji: "🎧",
      desc: "High-quality wireless headphones with over-ear design, 20 hours of battery life, and a sleek black color.",
      price: 1499, oldPrice: 3000, stock: 30, badge: "HOT"
    },
    {
      id: 2, name: "Watches", emoji: "⌚",
      desc: "Smartwatch with a 1.3-inch AMOLED display, water-resistant design, fitness tracking features, and a stylish silver color.",
      price: 4000, oldPrice: 5000, stock: 20, badge: "50% OFF"
    },
    {
      id: 3, name: "Television", emoji: "📺",
      desc: "4K Ultra HD Smart TV with stunning picture quality, built-in streaming apps, and voice remote control.",
      price: 50000, oldPrice: 70000, stock: 15, badge: "NEW"
    },
    {
      id: 4, name: "Laptop", emoji: "💻",
      desc: "High-performance laptop with Intel Core i7, 16GB RAM, 512GB SSD, and a stunning 15.6-inch FHD display.",
      price: 90000, oldPrice: 100000, stock: 10, badge: "BEST"
    },
    {
      id: 5, name: "Smartphone", emoji: "📱",
      desc: "Latest flagship smartphone with a 6.7-inch AMOLED display, 108MP camera, and 5000mAh fast-charging battery.",
      price: 25000, oldPrice: 30000, stock: 25, badge: "50% OFF"
    },
    {
      id: 6, name: "Bluetooth Speaker", emoji: "🔊",
      desc: "Portable waterproof speaker with 360° surround sound, 24-hour battery life, and a bold, rugged design.",
      price: 1500, oldPrice: 2000, stock: 40, badge: "HOT"
    },
    {
      id: 7, name: "Tablet", emoji: "📲",
      desc: "10.9-inch tablet with Liquid Retina display, A14 Bionic chip, all-day battery life, and 5G connectivity.",
      price: 50000, oldPrice: 55000, stock: 18, badge: "NEW"
    },
    {
      id: 8, name: "Gaming Console", emoji: "🎮",
      desc: "Next-gen gaming console with 4K graphics, ultra-fast SSD, haptic feedback controller, and 3D audio.",
      price: 449.99, oldPrice: 699, stock: 12, badge: "HOT"
    },
    {
      id: 9, name: "Earbuds", emoji: "🎵",
      desc: "True wireless earbuds with active noise cancellation, 8-hour playback, premium bass, and a compact charging case.",
      price: 1800, oldPrice: 2000, stock: 50, badge: "70% OFF"
    }
  ];
 
  const quantities = {};
  products.forEach(p => quantities[p.id] = 1);
 
  let cartCount = 0;
  const cartBadge = document.querySelector('.cart-badge');
 
  function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = products.map(p => `
      <div class="product-card">
        <span class="badge">${p.badge}</span>
        <div class="product-img-wrap">${p.emoji}</div>
        <h3>${p.name}</h3>
        <div class="stars">★★★★★</div>
        <p class="product-desc">${p.desc}</p>
        <div class="price-row">
          <span class="price-new">₹${p.price}</span>
          <span class="price-old">₹${p.oldPrice}</span>
        </div>
        <div class="stock-row">Total Stocks Available: <span>${p.stock}</span></div>
        <div class="qty-row">
          Quantity(Pieces)
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
            <div class="qty-display" id="qty-${p.id}">1</div>
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
          </div>
        </div>
        <button class="add-to-cart-btn" id="btn-${p.id}" onclick="addToCart(${p.id})">
          🛒 Add To Cart
        </button>
      </div>
    `).join('');
  }
 
  function changeQty(id, delta) {
    const product = products.find(p => p.id === id);
    quantities[id] = Math.max(1, Math.min(product.stock, quantities[id] + delta));
    document.getElementById('qty-' + id).textContent = quantities[id];
  }
 
  function addToCart(id) {
    const product = products.find(p => p.id === id);
    const qty = quantities[id];
    cartCount += qty;
    cartBadge.textContent = cartCount;
    cartBadge.style.transform = 'scale(1.4)';
    setTimeout(() => cartBadge.style.transform = 'scale(1)', 300);
 
    // Button flash
    const btn = document.getElementById('btn-' + id);
    btn.classList.add('added');
    btn.textContent = '✓ Added to Cart!';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.innerHTML = '🛒 Add To Cart';
    }, 1800);
 
    showToast(product, qty);
  }
 
  function showToast(product, qty) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <div class="toast-icon">${product.emoji}</div>
      <div class="toast-body">
        <div class="toast-title">${product.name} added to cart!</div>
        <div class="toast-sub">Qty: ${qty} × ₹${product.price} = ₹${(qty * product.price).toFixed(2)}</div>
      </div>
      <button class="toast-close" onclick="removeToast(this.parentElement)">✕</button>
      <div class="toast-bar"></div>
    `;
    container.appendChild(toast);
    setTimeout(() => removeToast(toast), 3200);
  }
 
  function removeToast(toast) {
    if (!toast || !toast.parentElement) return;
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }
 
  renderProducts();
 
  // Hero + sale btn cart bump
  document.querySelectorAll('.btn-sale, .btn-primary').forEach(btn => {
    btn.addEventListener('click', e => e.preventDefault());
  });
 
  // Newsletter form
  const newsletterBtn = document.querySelector('.newsletter-input-row button');
  newsletterBtn.addEventListener('click', () => {
    const input = document.querySelector('.newsletter-input-row input');
    if (input.value) {
      newsletterBtn.textContent = '✓ Subscribed!';
      newsletterBtn.style.background = '#27ae60';
      input.value = '';
      setTimeout(() => {
        newsletterBtn.textContent = 'Subscribe';
        newsletterBtn.style.background = '';
      }, 3000);
    }
  });