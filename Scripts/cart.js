/**
 * ============================================================================
 * AN NHIÊN TRÀ & ĐẶC SẢN - QUẢN LÝ GIỎ HÀNG, YÊU THÍCH & ĐƠN HÀNG
 * Lưu trữ bền vững bằng localStorage, phát âm thanh thông báo & toast UI
 * ============================================================================
 */

(function () {
  const KEYS = {
    CART: 'an_nhien_cart',
    WISHLIST: 'an_nhien_wishlist',
    COUPON: 'an_nhien_coupon',
    ORDERS: 'an_nhien_orders',
    REVIEWS: 'an_nhien_reviews',
    AMBIENT: 'an_nhien_ambient_playing'
  };

  let chimeAudio = null;

  /** Định dạng tiền tệ Việt Nam Đồng */
  function formatVND(value) {
    const num = Number(value) || 0;
    return num.toLocaleString('vi-VN') + 'đ';
  }

  /** Đọc JSON an toàn từ localStorage */
  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* Bỏ qua nếu trình duyệt chặn storage */
    }
  }

  function findProduct(productId) {
    const products = (window.AN_NHIEN_DATA && window.AN_NHIEN_DATA.products) || [];
    return products.find((p) => p.id === productId) || null;
  }

  /** Phát âm thanh chuông nhẹ khi thêm vào giỏ hàng */
  function playCartChime() {
    try {
      if (!chimeAudio) {
        chimeAudio = new Audio('Sounds/cart-chime.mp3');
        chimeAudio.volume = 0.45;
      }
      chimeAudio.currentTime = 0;
      const playPromise = chimeAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } catch (e) {
      /* Không làm gián đoạn thao tác người dùng */
    }
  }

  /** Hiển thị thông báo nổi (Toast) */
  function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'an-toast';
    toast.innerHTML = '<span>✓</span><span>' + message + '</span>';
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  /* -------------------- GIỎ HÀNG -------------------- */
  function getCart() {
    const items = readStorage(KEYS.CART, []);
    return Array.isArray(items) ? items : [];
  }

  function saveCart(cart) {
    writeStorage(KEYS.CART, cart);
    updateHeaderBadges();
  }

  function addToCart(productId, qty = 1) {
    const product = findProduct(productId);
    if (!product) return false;
    const quantity = Math.max(1, parseInt(qty, 10) || 1);
    const cart = getCart();
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += quantity;
    } else {
      cart.push({ id: productId, qty: quantity });
    }
    saveCart(cart);
    playCartChime();
    showToast('Đã thêm "' + product.name + '" (' + quantity + ') vào giỏ hàng');
    return true;
  }

  function updateCartQty(productId, qty) {
    const nextQty = parseInt(qty, 10) || 0;
    let cart = getCart();
    if (nextQty <= 0) {
      cart = cart.filter((item) => item.id !== productId);
    } else {
      cart = cart.map((item) => (item.id === productId ? { ...item, qty: nextQty } : item));
    }
    saveCart(cart);
  }

  function removeFromCart(productId) {
    const product = findProduct(productId);
    const cart = getCart().filter((item) => item.id !== productId);
    saveCart(cart);
    if (product) {
      showToast('Đã xóa "' + product.name + '" khỏi giỏ hàng');
    }
  }

  function clearCart() {
    saveCart([]);
    removeCoupon();
  }

  /* -------------------- MÃ GIẢM GIÁ -------------------- */
  function getAppliedCouponCode() {
    try {
      return localStorage.getItem(KEYS.COUPON) || '';
    } catch (e) {
      return '';
    }
  }

  function applyCoupon(rawCode) {
    const code = (rawCode || '').trim().toUpperCase();
    const coupons = (window.AN_NHIEN_DATA && window.AN_NHIEN_DATA.coupons) || {};
    const coupon = coupons[code];
    if (!coupon) {
      return { ok: false, message: 'Mã giảm giá không hợp lệ. Gợi ý: ANNHIEN10, TRASEN50K hoặc FREESHIP.' };
    }
    const totals = calculateTotals(code);
    if (totals.subtotal < coupon.minOrder) {
      return {
        ok: false,
        message: 'Mã ' + code + ' áp dụng cho đơn từ ' + formatVND(coupon.minOrder) + '.'
      };
    }
    try {
      localStorage.setItem(KEYS.COUPON, code);
    } catch (e) {}
    return { ok: true, coupon, message: 'Áp dụng thành công mã ' + code + ' (' + coupon.label + ')' };
  }

  function removeCoupon() {
    try {
      localStorage.removeItem(KEYS.COUPON);
    } catch (e) {}
  }

  /** Tính toán toàn bộ giỏ hàng */
  function calculateTotals(overrideCouponCode) {
    const cart = getCart();
    const brand = (window.AN_NHIEN_DATA && window.AN_NHIEN_DATA.brand) || {
      freeshipThreshold: 500000,
      defaultShippingFee: 30000
    };
    const coupons = (window.AN_NHIEN_DATA && window.AN_NHIEN_DATA.coupons) || {};

    const detailedItems = [];
    let subtotal = 0;
    let itemCount = 0;

    cart.forEach((entry) => {
      const product = findProduct(entry.id);
      if (!product) return;
      const qty = Math.max(1, entry.qty);
      const lineTotal = product.price * qty;
      subtotal += lineTotal;
      itemCount += qty;
      detailedItems.push({
        product,
        qty,
        lineTotal
      });
    });

    const code = overrideCouponCode !== undefined ? overrideCouponCode : getAppliedCouponCode();
    let coupon = code ? coupons[code] || null : null;
    if (coupon && subtotal < coupon.minOrder) {
      coupon = null;
    }

    let shippingFee = subtotal === 0 || subtotal >= brand.freeshipThreshold ? 0 : brand.defaultShippingFee;
    let discount = 0;

    if (coupon && subtotal > 0) {
      if (coupon.type === 'percent') {
        discount = Math.round((subtotal * coupon.value) / 100);
      } else if (coupon.type === 'fixed') {
        discount = Math.min(subtotal, coupon.value);
      } else if (coupon.type === 'shipping') {
        shippingFee = 0;
      }
    }

    const total = Math.max(0, subtotal - discount + shippingFee);

    return {
      items: detailedItems,
      itemCount,
      subtotal,
      discount,
      shippingFee,
      total,
      coupon
    };
  }

  /* -------------------- YÊU THÍCH (WISHLIST) -------------------- */
  function getWishlist() {
    const list = readStorage(KEYS.WISHLIST, []);
    return Array.isArray(list) ? list : [];
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const product = findProduct(productId);
    let list = getWishlist();
    let added = false;
    if (list.includes(productId)) {
      list = list.filter((id) => id !== productId);
    } else {
      list.push(productId);
      added = true;
    }
    writeStorage(KEYS.WISHLIST, list);
    updateHeaderBadges();
    if (product) {
      showToast(
        added
          ? 'Đã thêm "' + product.name + '" vào mục Yêu thích'
          : 'Đã bỏ "' + product.name + '" khỏi mục Yêu thích'
      );
    }
    return added;
  }

  /* -------------------- ĐƠN HÀNG & ĐÁNH GIÁ -------------------- */
  function getOrders() {
    const orders = readStorage(KEYS.ORDERS, []);
    return Array.isArray(orders) ? orders : [];
  }

  function placeOrder(customerInfo) {
    const summary = calculateTotals();
    if (summary.items.length === 0) return null;

    const orderCode = 'AN-' + String(Date.now()).slice(-6);
    const order = {
      orderCode,
      createdAt: new Date().toLocaleString('vi-VN'),
      customer: customerInfo,
      items: summary.items.map((row) => ({
        id: row.product.id,
        name: row.product.name,
        price: row.product.price,
        qty: row.qty,
        lineTotal: row.lineTotal
      })),
      subtotal: summary.subtotal,
      discount: summary.discount,
      shippingFee: summary.shippingFee,
      total: summary.total,
      couponCode: summary.coupon ? summary.coupon.code : ''
    };

    const orders = getOrders();
    orders.unshift(order);
    writeStorage(KEYS.ORDERS, orders);
    clearCart();
    return order;
  }

  function getReviews(productId) {
    const all = readStorage(KEYS.REVIEWS, {});
    return Array.isArray(all[productId]) ? all[productId] : [];
  }

  function addReview(productId, review) {
    const all = readStorage(KEYS.REVIEWS, {});
    const current = Array.isArray(all[productId]) ? all[productId] : [];
    current.unshift({
      name: review.name,
      rating: review.rating,
      comment: review.comment,
      date: new Date().toLocaleDateString('vi-VN')
    });
    all[productId] = current;
    writeStorage(KEYS.REVIEWS, all);
  }

  /** Cập nhật số lượng giỏ hàng & tổng tiền trên mọi vị trí header */
  function updateHeaderBadges() {
    const totals = calculateTotals();
    const wishCount = getWishlist().length;

    document.querySelectorAll('.js-cart-count').forEach((el) => {
      el.textContent = totals.itemCount;
    });
    document.querySelectorAll('.js-cart-total').forEach((el) => {
      el.textContent = formatVND(totals.subtotal);
    });
    document.querySelectorAll('.js-wishlist-count').forEach((el) => {
      el.textContent = wishCount;
    });
  }

  window.AnNhienCart = {
    KEYS,
    formatVND,
    findProduct,
    getCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getAppliedCouponCode,
    applyCoupon,
    removeCoupon,
    calculateTotals,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getOrders,
    placeOrder,
    getReviews,
    addReview,
    updateHeaderBadges,
    showToast,
    playCartChime
  };
})();
