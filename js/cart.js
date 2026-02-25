// ============================================================
// Rachael Grocery Store Ltd. — Cart & Wishlist Manager
// ============================================================

const Cart = (() => {
  const CART_KEY     = 'rachael_cart';
  const WISHLIST_KEY = 'rachael_wishlist';
  const ORDERS_KEY   = 'rachael_orders';

  const load = key => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
  const save = (key, data) => localStorage.setItem(key, JSON.stringify(data));

  // ── Cart ──────────────────────────────────────────────────
  const getCart = () => load(CART_KEY);

  const addToCart = (product, options = {}) => {
    const cart = getCart();
    const itemKey = `${product.id}-${options.size || 'default'}`;
    const existing = cart.find(i => i.itemKey === itemKey);

    if (existing) {
      existing.quantity += (options.quantity || 1);
    } else {
      cart.push({
        itemKey,
        id:       product.id,
        name:     product.name,
        priceNGN: product.priceNGN,         // always store in NGN
        image:    product.images ? product.images[0] : '',
        emoji:    product.placeholderEmoji || '🛒',
        category: product.category,
        size:     options.size || null,
        quantity: options.quantity || 1
      });
    }
    save(CART_KEY, cart);
    updateCartBadge();
    showToast(`${product.name} added to cart ✓`, 'success');
    return cart;
  };

  const removeFromCart = (itemKey) => {
    save(CART_KEY, getCart().filter(i => i.itemKey !== itemKey));
    updateCartBadge();
  };

  const updateQuantity = (itemKey, quantity) => {
    if (quantity <= 0) { removeFromCart(itemKey); return; }
    const cart = getCart();
    const item = cart.find(i => i.itemKey === itemKey);
    if (item) { item.quantity = quantity; save(CART_KEY, cart); updateCartBadge(); }
  };

  const clearCart = () => { save(CART_KEY, []); updateCartBadge(); };

  // Returns total in NGN — Currency.format() handles conversion for display
  const getCartTotal = () => getCart().reduce((t, i) => t + (i.priceNGN * i.quantity), 0);
  const getCartCount = () => getCart().reduce((t, i) => t + i.quantity, 0);

  // ── Wishlist ──────────────────────────────────────────────
  const getWishlist = () => load(WISHLIST_KEY);

  const toggleWishlist = (product) => {
    const list = getWishlist();
    const idx  = list.findIndex(i => i.id === product.id);
    if (idx > -1) {
      list.splice(idx, 1);
      showToast(`${product.name} removed from wishlist`, 'info');
    } else {
      list.push({ id: product.id, name: product.name, priceNGN: product.priceNGN,
                  image: product.images ? product.images[0] : '', category: product.category,
                  emoji: product.placeholderEmoji || '🛒' });
      showToast(`${product.name} saved to wishlist ♡`, 'success');
    }
    save(WISHLIST_KEY, list);
    return list;
  };

  const isWishlisted = (id) => getWishlist().some(i => i.id === id);

  // ── Orders ────────────────────────────────────────────────
  const getOrders = () => load(ORDERS_KEY);

  const placeOrder = (orderData) => {
    const orders = getOrders();
    const order = { id: 'RGS-' + Date.now(), date: new Date().toISOString(),
                    status: 'Confirmed', items: getCart(),
                    totalNGN: getCartTotal(), ...orderData };
    orders.unshift(order);
    save(ORDERS_KEY, orders);
    clearCart();
    return order;
  };

  // ── UI ────────────────────────────────────────────────────
  const updateCartBadge = () => {
    const count = getCartCount();
    document.querySelectorAll('.cart-badge').forEach(b => {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });
  };

  const showToast = (message, type = 'info') => {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    const icons = { success: '✓', error: '✗', info: 'ℹ', warning: '⚠' };
    toast.innerHTML = `<span class="toast__icon">${icons[type]||'ℹ'}</span><span>${message}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast--show'));
    setTimeout(() => {
      toast.classList.remove('toast--show');
      toast.addEventListener('transitionend', () => toast.remove());
    }, 3000);
  };

  const init = () => { updateCartBadge(); };

  return {
    getCart, addToCart, removeFromCart, updateQuantity, clearCart,
    getCartTotal, getCartCount,
    getWishlist, toggleWishlist, isWishlisted,
    getOrders, placeOrder,
    updateCartBadge, showToast, init
  };
})();
