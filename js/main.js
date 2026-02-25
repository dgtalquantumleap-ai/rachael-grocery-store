// ============================================================
// Rachael Grocery Store Ltd. — Main Application
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── Service Worker ────────────────────────────────────────
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // ── Init ──────────────────────────────────────────────────
  Cart.init();

  // ── Mobile Menu ──────────────────────────────────────────
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('menu-overlay');

  function closeMobileMenu() {
    hamburger?.classList.remove('active');
    mobileMenu?.classList.remove('open');
    menuOverlay?.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      menuOverlay?.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    });
    menuOverlay?.addEventListener('click', closeMobileMenu);
  }

  // ── Sticky Header ─────────────────────────────────────────
  const header = document.querySelector('.header');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const s = window.pageYOffset;
    header?.classList.toggle('scrolled', s > 80);
    header?.classList.toggle('hidden', s > lastScroll && s > 300);
    lastScroll = s;
  }, { passive: true });

  // ── Search ────────────────────────────────────────────────
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput   = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  document.getElementById('search-btn')?.addEventListener('click', () => {
    searchOverlay?.classList.add('active');
    setTimeout(() => searchInput?.focus(), 300);
  });
  document.getElementById('search-close')?.addEventListener('click', () => {
    searchOverlay?.classList.remove('active');
    if (searchResults) searchResults.innerHTML = '';
    if (searchInput) searchInput.value = '';
  });
  let searchDebounce;
  searchInput?.addEventListener('input', (e) => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      const q = e.target.value.trim().toLowerCase();
      if (!q || !searchResults) { searchResults.innerHTML = ''; return; }
      const results = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      ).slice(0, 6);

      if (!results.length) {
        searchResults.innerHTML = `<p class="search-empty">No products found for "${e.target.value}"</p>`;
        return;
      }
      searchResults.innerHTML = results.map(p => `
        <a href="product.html?id=${p.id}" class="search-result-item"
           onclick="document.getElementById('search-overlay').classList.remove('active')">
          ${productImgTag(p, 52, 'search')}
          <div>
            <span class="search-result-name">${p.name}</span>
            <span class="search-result-price">${Currency.format(p.priceNGN)}</span>
          </div>
        </a>`).join('');
    }, 300);
  });

  // ── Currency change → re-render prices everywhere ─────────
  document.addEventListener('currencyChanged', () => {
    // Re-render any live product grids
    rerenderActivePrices();
  });

  function rerenderActivePrices() {
    // Featured grid (homepage)
    const fg = document.getElementById('featured-grid');
    if (fg) renderFeaturedProducts();
    // Shop grid
    const sg = document.getElementById('shop-grid');
    if (sg) applyShopFilters && applyShopFilters();
    // Product detail page
    const pd = document.getElementById('product-detail');
    if (pd) updatePDPPrices();
    // Cart
    const cc = document.getElementById('cart-container');
    if (cc) renderCart && renderCart();
    // Checkout
    const co = document.getElementById('checkout-form');
    if (co) updateCheckoutTotals && updateCheckoutTotals();
  }

  // ── Hero Slider ───────────────────────────────────────────
  initHeroSlider();

  function initHeroSlider() {
    const slider = document.querySelector('.hero__slides');
    const dotsWrap = document.querySelector('.hero__dots');
    if (!slider) return;

    let current = 0;
    const slides = slider.querySelectorAll('.hero__slide');
    const total  = slides.length;

    if (dotsWrap) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = `hero__dot${i === 0 ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      });
    }

    function goTo(idx) {
      slides[current].classList.remove('active');
      dotsWrap?.querySelectorAll('.hero__dot')[current]?.classList.remove('active');
      current = (idx + total) % total;
      slides[current].classList.add('active');
      dotsWrap?.querySelectorAll('.hero__dot')[current]?.classList.add('active');
    }

    document.querySelector('.hero__prev')?.addEventListener('click', () => goTo(current - 1));
    document.querySelector('.hero__next')?.addEventListener('click', () => goTo(current + 1));

    let auto = setInterval(() => goTo(current + 1), 5500);
    slider.addEventListener('mouseenter', () => clearInterval(auto));
    slider.addEventListener('mouseleave', () => { auto = setInterval(() => goTo(current + 1), 5500); });

    let touchX = 0;
    slider.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend',   e => {
      const d = touchX - e.changedTouches[0].clientX;
      if (Math.abs(d) > 50) goTo(d > 0 ? current + 1 : current - 1);
    });
  }

  // ── Image helper with placeholder fallback ────────────────
  // When Rachael hasn't uploaded the image yet, shows a branded
  // placeholder with the product emoji and name.
  function productImgTag(p, size, context) {
    const src  = p.images && p.images[0] ? p.images[0] : '';
    const alt  = p.name;
    const emoji = p.placeholderEmoji || '🛒';
    const cls  = context === 'search' ? 'search-result-img' : 'product-card__img';
    const ph   = `this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'`;

    if (!src) {
      return `<div class="img-placeholder" style="width:${size||'100%'};height:${size||'100%'}">${emoji}</div>`;
    }
    return `
      <img src="${src}" alt="${alt}" class="${cls}" loading="lazy"
           onerror="${ph}" style="width:${size?size+'px':'100%'};${size?'height:'+size+'px;':''};object-fit:cover">
      <div class="img-placeholder img-placeholder--overlay">${emoji}</div>`;
  }

  // ── Product Card ──────────────────────────────────────────
  function productCard(p) {
    const wishlisted = Cart.isWishlisted(p.id);
    const badge = p.badge ? `<span class="product-card__badge product-card__badge--${p.badge.toLowerCase().replace(/\s+/g,'-')}">${p.badge}</span>` : '';
    const disc  = p.discount > 0 ? `<span class="product-card__discount">-${p.discount}%</span>` : '';
    const origPrice = p.originalPriceNGN
      ? `<span class="price-original">${Currency.format(p.originalPriceNGN)}</span>` : '';

    const hasImg = p.images && p.images[0];
    const hoverImg = p.images && p.images[1]
      ? `<img src="${p.images[1]}" alt="${p.name} view 2" class="product-card__img product-card__img--hover" loading="lazy"
              onerror="this.style.display='none'">` : '';

    return `
    <article class="product-card" data-id="${p.id}">
      <a href="product.html?id=${p.id}" class="product-card__image-wrap">
        ${hasImg
          ? `<img src="${p.images[0]}" alt="${p.name}" class="product-card__img" loading="lazy"
                  onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'">
             <div class="img-placeholder img-placeholder--card">${p.placeholderEmoji || '🛒'}</div>
             ${hoverImg}`
          : `<div class="img-placeholder img-placeholder--card">${p.placeholderEmoji || '🛒'}
               <span class="img-placeholder__label">Upload image:<br><code>${p.name.toLowerCase().replace(/[\s\/]+/g,'-').replace(/[^a-z0-9-]/g,'')}.jpg</code></span>
             </div>`
        }
        <div class="product-card__badges">${badge}${disc}</div>
        <div class="product-card__overlay">
          <button class="btn-quick-view" data-id="${p.id}">Quick View</button>
        </div>
      </a>
      <div class="product-card__body">
        <div class="product-card__top">
          <div>
            <p class="product-card__category">${p.category}</p>
            <h3 class="product-card__name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
            <div class="product-card__rating">${stars(p.rating)} <span>(${p.reviewCount})</span></div>
          </div>
          <button class="wishlist-btn ${wishlisted ? 'active' : ''}" data-id="${p.id}" aria-label="Wishlist">
            <svg viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div class="product-card__footer">
          <div class="product-card__price">
            <span class="price-current" data-ngn="${p.priceNGN}">${Currency.format(p.priceNGN)}</span>
            ${origPrice ? `<span class="price-original" data-ngn="${p.originalPriceNGN}">${origPrice}</span>` : ''}
          </div>
          <button class="btn-add-cart" data-id="${p.id}" aria-label="Add to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </button>
        </div>
      </div>
    </article>`;
  }

  function stars(rating) {
    return Array.from({ length: 5 }, (_, i) =>
      `<span class="${i < Math.floor(rating) ? 'star filled' : i < rating ? 'star half' : 'star'}">★</span>`
    ).join('');
  }

  // ── Bind product card interactions ────────────────────────
  function bindProductCards(container) {
    container.querySelectorAll('.btn-add-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const p = PRODUCTS.find(p => p.id === +btn.dataset.id);
        if (p) {
          Cart.addToCart(p);
          btn.classList.add('added');
          setTimeout(() => btn.classList.remove('added'), 1500);
        }
      });
    });

    container.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const p = PRODUCTS.find(p => p.id === +btn.dataset.id);
        if (p) {
          Cart.toggleWishlist(p);
          btn.classList.toggle('active');
          btn.querySelector('path')?.setAttribute('fill', btn.classList.contains('active') ? 'currentColor' : 'none');
        }
      });
    });

    container.querySelectorAll('.btn-quick-view').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const p = PRODUCTS.find(p => p.id === +btn.dataset.id);
        if (p) openQuickView(p);
      });
    });
  }

  // ── Quick View Modal ──────────────────────────────────────
  function openQuickView(product) {
    let modal = document.getElementById('quick-view-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'quick-view-modal';
      modal.className = 'modal';
      document.body.appendChild(modal);
    }

    const imgHTML = product.images && product.images[0]
      ? `<img src="${product.images[0]}" alt="${product.name}" id="modal-main-img"
              style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--radius-lg);"
              onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'">
         <div class="img-placeholder img-placeholder--modal">${product.placeholderEmoji || '🛒'}</div>`
      : `<div class="img-placeholder img-placeholder--modal">${product.placeholderEmoji || '🛒'}</div>`;

    modal.innerHTML = `
      <div class="modal__backdrop" id="modal-backdrop"></div>
      <div class="modal__panel">
        <button class="modal__close" id="modal-close">✕</button>
        <div class="modal__content">
          <div class="modal__gallery">
            ${imgHTML}
          </div>
          <div class="modal__info">
            <p class="modal__category">${product.category}</p>
            <h2 class="modal__name">${product.name}</h2>
            <div class="modal__rating">${stars(product.rating)} <span>${product.reviewCount} reviews</span></div>
            <div class="modal__price">
              <span class="price-current">${Currency.format(product.priceNGN)}</span>
              ${product.originalPriceNGN ? `<span class="price-original">${Currency.format(product.originalPriceNGN)}</span>` : ''}
              ${product.discount ? `<span class="price-badge">-${product.discount}%</span>` : ''}
            </div>
            <p class="modal__desc">${product.description}</p>
            ${product.sizes && product.sizes.length > 1 ? `
            <div class="modal__sizes">
              <label>Size / Weight</label>
              <div class="size-options">
                ${product.sizes.map(s => `<button class="size-btn">${s}</button>`).join('')}
              </div>
            </div>` : ''}
            <div class="modal__actions">
              <button class="btn btn--primary btn--full" id="modal-add-cart">Add to Cart</button>
              <a href="product.html?id=${product.id}" class="btn btn--outline btn--full">View Full Details</a>
            </div>
          </div>
        </div>
      </div>`;

    modal.classList.add('active');
    document.body.classList.add('no-scroll');

    let selectedSize = product.sizes ? product.sizes[0] : null;
    modal.querySelectorAll('.size-btn').forEach(btn => {
      if (btn.textContent === selectedSize) btn.classList.add('active');
      btn.addEventListener('click', () => {
        modal.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.textContent;
      });
    });

    document.getElementById('modal-add-cart')?.addEventListener('click', () => {
      Cart.addToCart(product, { size: selectedSize });
      closeModal();
    });

    const closeModal = () => {
      modal.classList.remove('active');
      document.body.classList.remove('no-scroll');
    };
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('modal-backdrop')?.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); }, { once: true });
  }

  // ── Homepage: Featured Products ───────────────────────────
  renderFeaturedProducts();

  function renderFeaturedProducts() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    const featured = PRODUCTS.filter(p => p.badge === 'Bestseller' || p.badge === 'New' || p.badge === 'Sale').slice(0, 8);
    grid.innerHTML = featured.map(productCard).join('');
    bindProductCards(grid);
  }

  // ── Shop Page ─────────────────────────────────────────────
  let applyShopFilters = null;
  initShopPage();

  function initShopPage() {
    const grid = document.getElementById('shop-grid');
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'all';
    let activeBadge    = params.get('badge') || 'all';
    let sortBy = 'default';
    let maxPrice = Infinity;

    // Set active filter button
    const catBtns = document.querySelectorAll('.filter-btn[data-category]');
    catBtns.forEach(btn => {
      if (btn.dataset.category === activeCategory) btn.classList.add('active');
      btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.category;
        activeBadge = 'all';
        applyFilters();
      });
    });

    // Badge quick-link buttons (Bestseller / Sale / New)
    const badgeBtns = document.querySelectorAll('.filter-btn[data-badge]');
    badgeBtns.forEach(btn => {
      if (btn.dataset.badge === activeBadge) btn.classList.add('active');
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        badgeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.toggle('active');
        activeBadge = btn.classList.contains('active') ? btn.dataset.badge : 'all';
        activeCategory = 'all';
        catBtns.forEach(b => b.classList.remove('active'));
        applyFilters();
      });
    });

    document.getElementById('sort-select')?.addEventListener('change', e => {
      sortBy = e.target.value;
      applyFilters();
    });

    const priceRange   = document.getElementById('price-range');
    const priceDisplay = document.getElementById('price-display');
    priceRange?.addEventListener('input', e => {
      maxPrice = parseFloat(e.target.value);
      if (priceDisplay) priceDisplay.textContent = `${Currency.format(maxPrice)}`;
      applyFilters();
    });

    // Update price display on currency change
    document.addEventListener('currencyChanged', () => {
      if (priceDisplay && priceRange) {
        priceDisplay.textContent = Currency.format(parseFloat(priceRange.value));
      }
      applyFilters();
    });

    applyShopFilters = applyFilters;

    function applyFilters() {
      let filtered = PRODUCTS.filter(p => {
        const catOk   = activeCategory === 'all' || p.category === activeCategory;
        const badgeOk = activeBadge === 'all' || p.badge === activeBadge;
        const priceOk = priceRange ? p.priceNGN <= parseFloat(priceRange.value) : true;
        return catOk && badgeOk && priceOk;
      });

      if (sortBy === 'price-asc')  filtered.sort((a, b) => a.priceNGN - b.priceNGN);
      if (sortBy === 'price-desc') filtered.sort((a, b) => b.priceNGN - a.priceNGN);
      if (sortBy === 'rating')     filtered.sort((a, b) => b.rating - a.rating);
      if (sortBy === 'newest')     filtered.sort((a, b) => b.id - a.id);

      const count = document.getElementById('product-count');
      if (count) count.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

      grid.innerHTML = filtered.length
        ? filtered.map(productCard).join('')
        : `<div class="no-products"><span>🌿</span><p>No products match your filters</p></div>`;

      bindProductCards(grid);
    }

    applyFilters();
  }

  // ── Product Detail Page ───────────────────────────────────
  let currentProduct = null;
  let updatePDPPrices = () => {};
  initProductPage();

  function initProductPage() {
    const detail = document.getElementById('product-detail');
    if (!detail) return;

    const id = parseInt(new URLSearchParams(window.location.search).get('id'));
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) {
      detail.innerHTML = `<div style="text-align:center;padding:80px 0"><h2>Product not found</h2><a href="shop.html" class="btn btn--primary" style="margin-top:24px">Back to Shop</a></div>`;
      return;
    }

    currentProduct = product;
    document.title = `${product.name} – Rachael Grocery Store`;

    let selectedSize = product.sizes ? product.sizes[0] : null;
    let qty = 1;
    let currentImgIdx = 0;

    const hasImg = product.images && product.images[0];

    detail.innerHTML = `
      <div class="pdp">
        <div class="pdp__gallery">
          <div class="pdp__main-img-wrap">
            ${hasImg
              ? `<img src="${product.images[0]}" alt="${product.name}" id="pdp-main-img" class="pdp__main-img"
                      onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'">
                 <div class="img-placeholder img-placeholder--pdp">${product.placeholderEmoji || '🛒'}</div>`
              : `<div class="img-placeholder img-placeholder--pdp">
                   ${product.placeholderEmoji || '🛒'}
                   <span class="img-placeholder__label">Add your photo:<br><code>${product.name.toLowerCase().replace(/[\s\/]+/g,'-').replace(/[^a-z0-9-]/g,'')}.jpg</code><br>to images/products/</span>
                 </div>`}
            ${product.discount ? `<div class="pdp__badge">-${product.discount}%</div>` : ''}
          </div>
          ${product.images && product.images.length > 1 ? `
          <div class="pdp__thumbnails">
            ${product.images.map((img, i) => `
              <button class="pdp__thumb${i===0?' active':''}" data-index="${i}" style="background-image:url('${img}')"></button>
            `).join('')}
          </div>` : ''}
        </div>

        <div class="pdp__info">
          <nav class="breadcrumb">
            <a href="index.html">Home</a><span>›</span>
            <a href="shop.html">Shop</a><span>›</span>
            <a href="shop.html?category=${product.category}">${product.category}</a><span>›</span>
            <span>${product.name}</span>
          </nav>

          <h1 class="pdp__name">${product.name}</h1>
          <div class="pdp__rating">${stars(product.rating)} <span>${product.rating} (${product.reviewCount} reviews)</span></div>

          <div class="pdp__price">
            <span class="price-current pdp-price-current">${Currency.format(product.priceNGN)}</span>
            ${product.originalPriceNGN ? `<span class="price-original pdp-price-original">${Currency.format(product.originalPriceNGN)}</span>` : ''}
          </div>

          <p class="pdp__desc">${product.description}</p>

          ${product.sizes && product.sizes.length > 1 ? `
          <div class="pdp__options">
            <label class="pdp__label">Size / Weight: <strong id="selected-size">${selectedSize}</strong></label>
            <div class="size-options">
              ${product.sizes.map(s => `<button class="size-btn${s===selectedSize?' active':''}" data-size="${s}">${s}</button>`).join('')}
            </div>
          </div>` : ''}

          <div class="pdp__options">
            <label class="pdp__label">Quantity</label>
            <div class="qty-control">
              <button class="qty-btn" id="qty-minus">−</button>
              <span id="qty-display">1</span>
              <button class="qty-btn" id="qty-plus">+</button>
            </div>
          </div>

          <div class="pdp__actions">
            <button class="btn btn--primary" id="pdp-add-cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              Add to Cart
            </button>
            <button class="btn btn--icon wishlist-btn${Cart.isWishlisted(product.id)?' active':''}" id="pdp-wishlist" aria-label="Wishlist">
              <svg viewBox="0 0 24 24" fill="${Cart.isWishlisted(product.id)?'currentColor':'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          <div class="pdp__features">
            <h4>Product Details</h4>
            <ul>${product.features.map(f => `<li>✓ ${f}</li>`).join('')}</ul>
          </div>
        </div>
      </div>`;

    // Thumbnail switching
    document.querySelectorAll('.pdp__thumb').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.pdp__thumb').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        currentImgIdx = +btn.dataset.index;
        const mainImg = document.getElementById('pdp-main-img');
        if (mainImg) mainImg.src = product.images[currentImgIdx];
      });
    });

    // Size
    document.querySelectorAll('.pdp__info .size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.pdp__info .size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.dataset.size;
        const el = document.getElementById('selected-size');
        if (el) el.textContent = selectedSize;
      });
    });

    // Qty
    document.getElementById('qty-minus')?.addEventListener('click', () => {
      if (qty > 1) { qty--; document.getElementById('qty-display').textContent = qty; }
    });
    document.getElementById('qty-plus')?.addEventListener('click', () => {
      qty++;
      document.getElementById('qty-display').textContent = qty;
    });

    // Add to cart
    document.getElementById('pdp-add-cart')?.addEventListener('click', () => {
      Cart.addToCart(product, { size: selectedSize, quantity: qty });
    });

    // Wishlist
    document.getElementById('pdp-wishlist')?.addEventListener('click', (e) => {
      Cart.toggleWishlist(product);
      e.currentTarget.classList.toggle('active');
      const svg = e.currentTarget.querySelector('path');
      if (svg) svg.setAttribute('fill', e.currentTarget.classList.contains('active') ? 'currentColor' : 'none');
    });

    // Related
    const relatedGrid = document.getElementById('related-grid');
    if (relatedGrid) {
      const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related.map(productCard).join('');
      bindProductCards(relatedGrid);
    }

    // PDP price updater on currency change
    updatePDPPrices = () => {
      const pc = detail.querySelector('.pdp-price-current');
      const po = detail.querySelector('.pdp-price-original');
      if (pc) pc.textContent = Currency.format(product.priceNGN);
      if (po && product.originalPriceNGN) po.textContent = Currency.format(product.originalPriceNGN);
    };
  }

  // ── Cart Page ─────────────────────────────────────────────
  let renderCart = null;
  initCartPage();

  function initCartPage() {
    const cc = document.getElementById('cart-container');
    if (!cc) return;

    function _renderCart() {
      const cart     = Cart.getCart();
      const subtotal = Cart.getCartTotal();
      const shipping = subtotal >= 5000 ? 0 : 1500;
      const grand    = subtotal + shipping;

      if (!cart.length) {
        cc.innerHTML = `
          <div class="cart-empty">
            <div class="cart-empty__icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Browse our fresh products and add something you'll love.</p>
            <a href="shop.html" class="btn btn--primary">Start Shopping</a>
          </div>`;
        return;
      }

      cc.innerHTML = `
        <div class="cart-layout">
          <div class="cart-items">
            <div class="cart-header">
              <h2>Shopping Cart <span>(${cart.length} item${cart.length > 1 ? 's' : ''})</span></h2>
              <button class="btn-text" id="clear-cart">Clear All</button>
            </div>
            ${cart.map(item => {
              const hasImg = item.image && !item.image.includes('undefined');
              return `
              <div class="cart-item" data-key="${item.itemKey}">
                <a href="product.html?id=${item.id}" class="cart-item__img">
                  ${hasImg
                    ? `<img src="${item.image}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover"
                            onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'">
                       <div class="img-placeholder img-placeholder--thumb">${item.emoji || '🛒'}</div>`
                    : `<div class="img-placeholder img-placeholder--thumb">${item.emoji || '🛒'}</div>`}
                </a>
                <div class="cart-item__info">
                  <div>
                    <h4><a href="product.html?id=${item.id}">${item.name}</a></h4>
                    ${item.size ? `<p class="cart-item__meta">Size: ${item.size}</p>` : ''}
                  </div>
                  <div class="cart-item__bottom">
                    <button class="cart-qty-minus" data-key="${item.itemKey}">−</button>
                    <span>${item.quantity}</span>
                    <button class="cart-qty-plus"  data-key="${item.itemKey}">+</button>
                    <span class="cart-item__price">${Currency.format(item.priceNGN * item.quantity)}</span>
                    <button class="cart-item__remove" data-key="${item.itemKey}" aria-label="Remove">✕</button>
                  </div>
                </div>
              </div>`}).join('')}
          </div>

          <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-lines">
              <div class="summary-line"><span>Subtotal</span><span>${Currency.format(subtotal)}</span></div>
              <div class="summary-line"><span>Delivery</span><span>${shipping === 0 ? '<em>Free</em>' : Currency.format(shipping)}</span></div>
              ${subtotal < 5000
                ? `<div class="free-shipping-bar">
                     <p>Add <strong>${Currency.format(5000 - subtotal)}</strong> more for free delivery!</p>
                     <div class="progress-bar"><div style="width:${Math.min((subtotal/5000)*100, 100)}%"></div></div>
                   </div>`
                : `<div class="free-shipping-bar achieved">✓ You've unlocked free delivery!</div>`}
            </div>
            <div class="summary-total"><span>Total</span><span>${Currency.format(grand)}</span></div>
            <a href="checkout.html" class="btn btn--primary btn--full">Proceed to Checkout</a>
            <a href="shop.html"     class="btn btn--outline btn--full" style="margin-top:10px">Continue Shopping</a>
            <div class="cart-trust">
              <span>✅ Order confirmed via WhatsApp</span>
              <span>🚚 Fast local delivery</span>
              <span>📞 Call: 09023589200</span>
            </div>
          </div>
        </div>`;

      document.getElementById('clear-cart')?.addEventListener('click', () => {
        if (confirm('Clear all items from your cart?')) { Cart.clearCart(); _renderCart(); }
      });
      cc.querySelectorAll('.cart-qty-minus').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = Cart.getCart().find(i => i.itemKey === btn.dataset.key);
          Cart.updateQuantity(btn.dataset.key, (item?.quantity || 1) - 1);
          _renderCart();
        });
      });
      cc.querySelectorAll('.cart-qty-plus').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = Cart.getCart().find(i => i.itemKey === btn.dataset.key);
          Cart.updateQuantity(btn.dataset.key, (item?.quantity || 1) + 1);
          _renderCart();
        });
      });
      cc.querySelectorAll('.cart-item__remove').forEach(btn => {
        btn.addEventListener('click', () => { Cart.removeFromCart(btn.dataset.key); _renderCart(); });
      });
    }

    renderCart = _renderCart;
    _renderCart();

    document.addEventListener('currencyChanged', _renderCart);
  }

  // ── Wishlist Page ─────────────────────────────────────────
  initWishlistPage();

  function initWishlistPage() {
    const wg = document.getElementById('wishlist-grid');
    if (!wg) return;

    function _render() {
      const wishlist = Cart.getWishlist();
      if (!wishlist.length) {
        wg.innerHTML = `<div class="cart-empty"><div class="cart-empty__icon">♡</div><h2>Your wishlist is empty</h2><p>Save items you love for later.</p><a href="shop.html" class="btn btn--primary">Browse Products</a></div>`;
        return;
      }
      const products = wishlist.map(w => PRODUCTS.find(p => p.id === w.id)).filter(Boolean);
      wg.innerHTML = products.map(productCard).join('');
      bindProductCards(wg);
    }

    _render();
    document.addEventListener('currencyChanged', _render);
  }

  // ── Checkout Page ─────────────────────────────────────────
  let updateCheckoutTotals = () => {};
  initCheckoutPage();

  function initCheckoutPage() {
    const co = document.getElementById('checkout-form');
    if (!co) return;

    const cart     = Cart.getCart();
    const subtotal = Cart.getCartTotal();
    const shipping = subtotal >= 5000 ? 0 : 1500;
    const grand    = subtotal + shipping;

    const orderItems = document.getElementById('order-items');
    if (orderItems) {
      orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
          ${item.image ? `<img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.style.opacity='0'">` : '<div style="width:52px;height:52px"></div>'}
          <div><p>${item.name}</p>${item.size ? `<small>Size: ${item.size}</small>` : ''}<small>Qty: ${item.quantity}</small></div>
          <span class="item-price-display" data-ngn="${item.priceNGN * item.quantity}">${Currency.format(item.priceNGN * item.quantity)}</span>
        </div>`).join('');
    }

    function _updateTotals() {
      const ids = ['co-subtotal','co-shipping','co-total'];
      const vals = [subtotal, shipping === 0 ? 0 : shipping, grand];
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) {
          const span = el.querySelector('.co-value');
          if (span) {
            if (id === 'co-shipping' && shipping === 0) { span.textContent = 'Free'; }
            else { span.textContent = Currency.format(vals[i]); }
          }
        }
      });
      document.querySelectorAll('.item-price-display').forEach(el => {
        el.textContent = Currency.format(parseFloat(el.dataset.ngn));
      });
    }

    updateCheckoutTotals = _updateTotals;
    _updateTotals();
    document.addEventListener('currencyChanged', _updateTotals);

    // Tab navigation
    const tabs   = document.querySelectorAll('.checkout-tab');
    const panels = document.querySelectorAll('.checkout-panel');

    const goToTab = (idx) => {
      tabs.forEach((t, i) => { t.classList.toggle('active', i===idx); t.classList.toggle('completed', i<idx); });
      panels.forEach((p, i) => p.classList.toggle('active', i===idx));
    };

    document.getElementById('to-payment')?.addEventListener('click', () => goToTab(1));
    document.getElementById('to-review')?.addEventListener('click', () => {
      // Populate review items
      const ri = document.getElementById('order-review-items');
      if (ri) {
        ri.innerHTML = cart.map(item => `
          <div class="order-item">
            <div><p>${item.name}</p><small>Qty: ${item.quantity}</small></div>
            <span>${Currency.format(item.priceNGN * item.quantity)}</span>
          </div>`).join('');
      }
      goToTab(2);
    });
    document.getElementById('back-to-shipping')?.addEventListener('click', () => goToTab(0));
    document.getElementById('back-to-payment')?.addEventListener('click', () => goToTab(1));

    document.getElementById('place-order')?.addEventListener('click', () => {
      const name = document.getElementById('co-name')?.value || 'Valued Customer';
      const order = Cart.placeOrder({ shipping: { name }, total: grand });
      const el = document.getElementById('order-id-display');
      if (el) el.textContent = order.id;
      goToTab(3);
    });
  }

  // ── Testimonials ──────────────────────────────────────────
  const tc = document.getElementById('testimonials-container');
  if (tc && typeof TESTIMONIALS !== 'undefined') {
    tc.innerHTML = TESTIMONIALS.map(t => `
      <div class="testimonial">
        <div class="testimonial__header">
          <div class="testimonial__avatar">${t.avatar}</div>
          <div><strong>${t.name}</strong><p>${t.location}</p></div>
          <div class="testimonial__stars">${'★'.repeat(t.rating)}</div>
        </div>
        <p class="testimonial__text">"${t.text}"</p>
      </div>`).join('');
  }

  // ── Newsletter ────────────────────────────────────────────
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    if (email) {
      const subs = JSON.parse(localStorage.getItem('rachael_subscribers') || '[]');
      if (!subs.includes(email)) { subs.push(email); localStorage.setItem('rachael_subscribers', JSON.stringify(subs)); }
      Cart.showToast('Thank you for subscribing! 🌿', 'success');
      e.target.reset();
    }
  });

  // ── Scroll Reveal ─────────────────────────────────────────
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  // ── Back to Top ───────────────────────────────────────────
  const backTop = document.getElementById('back-top');
  if (backTop) {
    window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.pageYOffset > 500), { passive: true });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ── PWA Install ───────────────────────────────────────────
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = document.getElementById('install-btn');
    if (btn) {
      btn.style.display = 'flex';
      btn.addEventListener('click', () => {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(() => { deferredPrompt = null; btn.style.display = 'none'; });
      });
    }
  });

});
