/* ==========================================================================
   MAISON BLOOM — State Management, Validation & localStorage Persistence
   NOTE: Frontend-only demo persistence. Never use localStorage for real
   production authentication or raw payment credentials.
   ========================================================================== */
(function (global) {
  'use strict';

  var KEYS = {
    USERS: 'maison_bloom_users_v1',
    SESSION: 'maison_bloom_session_v1',
    CART: 'maison_bloom_cart_v1',
    WISHLIST: 'maison_bloom_wishlist_v1',
    ORDERS: 'maison_bloom_orders_v1',
    NEWSLETTER: 'maison_bloom_newsletter_v1',
    INQUIRIES: 'maison_bloom_inquiries_v1'
  };

  var FREE_DELIVERY_THRESHOLD = 3500;
  var STANDARD_DELIVERY_FEE = 199;

  var listeners = [];

  function subscribe(fn) {
    listeners.push(fn);
    return function () {
      listeners = listeners.filter(function (l) { return l !== fn; });
    };
  }

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(); } catch (e) { /* keep UI resilient */ }
    });
  }

  function readStorage(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, val) {
    try {
      global.localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  // Seed default demo user if not present
  function ensureDemoSeed() {
    var users = readStorage(KEYS.USERS, []);
    if (!Array.isArray(users)) users = [];
    var hasDemo = users.some(function (u) {
      return u.email && u.email.toLowerCase() === 'demo@maisonbloom.com';
    });
    if (!hasDemo) {
      users.push({
        name: 'Ananya Sharma',
        email: 'demo@maisonbloom.com',
        // DEMO ONLY: never store plaintext passwords in production; use a hashed auth backend.
        demoPassword: 'Bloom123!',
        isDemo: true,
        createdAt: '2026-01-01T00:00:00.000Z'
      });
      writeStorage(KEYS.USERS, users);
    }
  }

  ensureDemoSeed();

  function formatINR(amount) {
    var num = Number(amount) || 0;
    try {
      return '₹' + num.toLocaleString('en-IN');
    } catch (e) {
      return '₹' + num;
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProductById(id) {
    var list = global.MaisonData.PRODUCTS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  /* ------------------------------------------------------------------------
     Authentication (Frontend Demo Only)
     ------------------------------------------------------------------------ */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
  }

  function validatePasswordStrength(password) {
    var pwd = String(password || '');
    if (pwd.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    if (!/[A-Za-z]/.test(pwd) || !/[0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pwd)) {
      return 'Password must include at least one letter and one number or symbol.';
    }
    return '';
  }

  function getCurrentUser() {
    var session = readStorage(KEYS.SESSION, null);
    if (!session || !session.email) return null;
    return session;
  }

  function login(email, password) {
    ensureDemoSeed();
    var cleanEmail = String(email || '').trim().toLowerCase();
    var pwd = String(password || '');

    if (!isValidEmail(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!pwd) {
      return { ok: false, error: 'Please enter your password.' };
    }

    var users = readStorage(KEYS.USERS, []);
    var matched = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email.toLowerCase() === cleanEmail) {
        matched = users[i];
        break;
      }
    }

    if (!matched || matched.demoPassword !== pwd) {
      return { ok: false, error: 'Invalid email or password. Try the demo credentials shown below.' };
    }

    var session = {
      name: matched.name,
      email: matched.email,
      isDemo: Boolean(matched.isDemo),
      loggedInAt: new Date().toISOString()
    };
    writeStorage(KEYS.SESSION, session);
    notify();
    return { ok: true, user: session };
  }

  function signup(name, email, password) {
    ensureDemoSeed();
    var cleanName = String(name || '').trim();
    var cleanEmail = String(email || '').trim().toLowerCase();
    var pwd = String(password || '');

    if (cleanName.length < 2) {
      return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
    }
    if (!isValidEmail(cleanEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    var pwdErr = validatePasswordStrength(pwd);
    if (pwdErr) {
      return { ok: false, error: pwdErr };
    }

    var users = readStorage(KEYS.USERS, []);
    var exists = users.some(function (u) { return u.email.toLowerCase() === cleanEmail; });
    if (exists) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }

    var newUser = {
      name: cleanName,
      email: cleanEmail,
      // DEMO ONLY: never store plaintext passwords in production.
      demoPassword: pwd,
      isDemo: false,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    writeStorage(KEYS.USERS, users);

    var session = {
      name: newUser.name,
      email: newUser.email,
      isDemo: false,
      loggedInAt: new Date().toISOString()
    };
    writeStorage(KEYS.SESSION, session);
    notify();
    return { ok: true, user: session };
  }

  function logout() {
    try {
      global.localStorage.removeItem(KEYS.SESSION);
    } catch (e) { /* ignore */ }
    notify();
  }

  /* ------------------------------------------------------------------------
     Shopping Cart
     ------------------------------------------------------------------------ */
  function getRawCart() {
    var cart = readStorage(KEYS.CART, []);
    return Array.isArray(cart) ? cart : [];
  }

  function getCartItems() {
    var raw = getRawCart();
    var items = [];
    for (var i = 0; i < raw.length; i++) {
      var prod = getProductById(raw[i].productId);
      if (prod && prod.availableQty > 0) {
        var qty = Math.max(1, Math.min(Number(raw[i].qty) || 1, prod.availableQty));
        items.push({
          product: prod,
          qty: qty,
          lineTotal: prod.price * qty
        });
      }
    }
    return items;
  }

  function getCartCount() {
    var items = getCartItems();
    var count = 0;
    for (var i = 0; i < items.length; i++) count += items[i].qty;
    return count;
  }

  function getCartSubtotal() {
    var items = getCartItems();
    var sum = 0;
    for (var i = 0; i < items.length; i++) sum += items[i].lineTotal;
    return sum;
  }

  function getDeliveryFee(subtotal) {
    if (!subtotal || subtotal <= 0) return 0;
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  }

  function addToCart(productId, qty) {
    var prod = getProductById(productId);
    if (!prod || prod.availableQty <= 0) {
      return { ok: false, error: 'This arrangement is currently unavailable.' };
    }
    var addQty = Math.max(1, Number(qty) || 1);
    var raw = getRawCart();
    var found = false;
    for (var i = 0; i < raw.length; i++) {
      if (raw[i].productId === productId) {
        raw[i].qty = Math.min(prod.availableQty, (Number(raw[i].qty) || 1) + addQty);
        found = true;
        break;
      }
    }
    if (!found) {
      raw.push({ productId: productId, qty: Math.min(prod.availableQty, addQty) });
    }
    writeStorage(KEYS.CART, raw);
    notify();
    return { ok: true, product: prod };
  }

  function updateCartQty(productId, newQty) {
    var prod = getProductById(productId);
    var raw = getRawCart();
    var qty = Number(newQty) || 0;
    if (qty <= 0) {
      return removeFromCart(productId);
    }
    var maxQty = prod ? prod.availableQty : 99;
    raw = raw.map(function (item) {
      if (item.productId === productId) {
        return { productId: productId, qty: Math.min(qty, maxQty) };
      }
      return item;
    });
    writeStorage(KEYS.CART, raw);
    notify();
    return { ok: true };
  }

  function removeFromCart(productId) {
    var raw = getRawCart().filter(function (item) {
      return item.productId !== productId;
    });
    writeStorage(KEYS.CART, raw);
    notify();
    return { ok: true };
  }

  function clearCart() {
    writeStorage(KEYS.CART, []);
    notify();
  }

  /* ------------------------------------------------------------------------
     Wishlist
     ------------------------------------------------------------------------ */
  function getWishlistIds() {
    var list = readStorage(KEYS.WISHLIST, []);
    return Array.isArray(list) ? list : [];
  }

  function getWishlistProducts() {
    var ids = getWishlistIds();
    var out = [];
    for (var i = 0; i < ids.length; i++) {
      var prod = getProductById(ids[i]);
      if (prod) out.push(prod);
    }
    return out;
  }

  function isWishlisted(productId) {
    return getWishlistIds().indexOf(productId) !== -1;
  }

  function toggleWishlist(productId) {
    var ids = getWishlistIds();
    var idx = ids.indexOf(productId);
    var added = false;
    if (idx === -1) {
      ids.push(productId);
      added = true;
    } else {
      ids.splice(idx, 1);
    }
    writeStorage(KEYS.WISHLIST, ids);
    notify();
    return { added: added, count: ids.length };
  }

  function removeFromWishlist(productId) {
    var ids = getWishlistIds().filter(function (id) { return id !== productId; });
    writeStorage(KEYS.WISHLIST, ids);
    notify();
  }

  function moveWishlistToCart(productId) {
    var res = addToCart(productId, 1);
    if (res.ok) {
      removeFromWishlist(productId);
    }
    return res;
  }

  /* ------------------------------------------------------------------------
     Checkout & Payment Validation (Demo Only)
     ------------------------------------------------------------------------ */
  function normalizeIndianPhone(phone) {
    var digits = String(phone || '').replace(/[\s\-()]/g, '');
    if (digits.indexOf('+91') === 0) digits = digits.slice(3);
    else if (digits.indexOf('91') === 0 && digits.length === 12) digits = digits.slice(2);
    else if (digits.indexOf('0') === 0 && digits.length === 11) digits = digits.slice(1);
    return digits;
  }

  function isValidIndianPhone(phone) {
    return /^[6-9]\d{9}$/.test(normalizeIndianPhone(phone));
  }

  function isValidPinCode(pin) {
    return /^[1-9][0-9]{5}$/.test(String(pin || '').trim());
  }

  function isValidUpiId(upi) {
    return /^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9]{2,}$/.test(String(upi || '').trim());
  }

  function validateCardFormat(cardNumber, expiry, cvv, cardName) {
    var digits = String(cardNumber || '').replace(/[\s-]/g, '');
    if (!/^\d{13,19}$/.test(digits)) {
      return 'Please enter a valid 13–19 digit card number (Demo validation).';
    }
    var expMatch = String(expiry || '').trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    if (!expMatch) {
      return 'Please enter expiry in MM/YY format.';
    }
    var expMonth = parseInt(expMatch[1], 10);
    var expYear = 2000 + parseInt(expMatch[2], 10);
    var now = new Date();
    var currentYear = now.getFullYear();
    var currentMonth = now.getMonth() + 1;
    if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
      return 'Card expiry date appears to be in the past.';
    }
    if (!/^\d{3,4}$/.test(String(cvv || '').trim())) {
      return 'Please enter a valid 3 or 4 digit CVV (Demo only — never stored).';
    }
    if (String(cardName || '').trim().length < 2) {
      return 'Please enter the cardholder name.';
    }
    return '';
  }

  /* ------------------------------------------------------------------------
     Orders & Payment Gateway Integration Hook
     ------------------------------------------------------------------------ */
  function generateOrderId() {
    var year = new Date().getFullYear();
    var rand = Math.floor(10000 + Math.random() * 90000);
    return 'MB-' + year + '-' + rand;
  }

  function getOrdersForCurrentUser() {
    var user = getCurrentUser();
    if (!user) return [];
    var all = readStorage(KEYS.ORDERS, []);
    if (!Array.isArray(all)) return [];
    return all.filter(function (o) {
      return o.accountEmail && o.accountEmail.toLowerCase() === user.email.toLowerCase();
    });
  }

  function getOrderById(orderId) {
    var user = getCurrentUser();
    if (!user) return null;
    var orders = getOrdersForCurrentUser();
    for (var i = 0; i < orders.length; i++) {
      if (orders[i].orderId === orderId) return orders[i];
    }
    return null;
  }

  function placeDemoOrder(payload) {
    var user = getCurrentUser();
    if (!user) {
      return { ok: false, error: 'Please sign in before placing an order.' };
    }
    var items = getCartItems();
    if (items.length === 0) {
      return { ok: false, error: 'Your shopping bag is empty.' };
    }

    var subtotal = getCartSubtotal();
    var deliveryFee = getDeliveryFee(subtotal);
    var total = subtotal + deliveryFee;

    var paymentLabel = 'Cash on Delivery (COD · Simulated)';
    if (payload.paymentMethod === 'UPI') {
      paymentLabel = 'UPI (DEMO ONLY · ' + String(payload.upiId || '').trim() + ')';
    } else if (payload.paymentMethod === 'CARD') {
      var cleanDigits = String(payload.cardNumber || '').replace(/[\s-]/g, '');
      var last4 = cleanDigits.slice(-4);
      // Never store raw card number, expiry, or CVV.
      paymentLabel = 'Credit / Debit Card (DEMO ONLY · •••• ' + last4 + ')';
    }

    var order = {
      orderId: generateOrderId(),
      accountEmail: user.email,
      createdAt: new Date().toISOString(),
      status: 'Demo Order Confirmed',
      isDemo: true,
      customer: {
        name: String(payload.name || '').trim(),
        email: String(payload.email || '').trim(),
        phone: '+91 ' + normalizeIndianPhone(payload.phone),
        address: String(payload.address || '').trim(),
        city: String(payload.city || '').trim(),
        state: String(payload.state || '').trim(),
        pinCode: String(payload.pinCode || '').trim(),
        deliveryDate: payload.deliveryDate,
        giftMessage: String(payload.giftMessage || '').trim()
      },
      items: items.map(function (entry) {
        return {
          productId: entry.product.id,
          name: entry.product.name,
          image: entry.product.image,
          fallbackKey: entry.product.fallbackKey,
          unitPrice: entry.product.price,
          qty: entry.qty,
          lineTotal: entry.lineTotal
        };
      }),
      subtotal: subtotal,
      deliveryFee: deliveryFee,
      total: total,
      paymentMethod: payload.paymentMethod,
      paymentSummary: paymentLabel
    };

    var allOrders = readStorage(KEYS.ORDERS, []);
    if (!Array.isArray(allOrders)) allOrders = [];
    allOrders.unshift(order);
    writeStorage(KEYS.ORDERS, allOrders);
    clearCart();
    return { ok: true, order: order };
  }

  /* ------------------------------------------------------------------------
     Newsletter & Contact Inquiries
     ------------------------------------------------------------------------ */
  function subscribeNewsletter(email) {
    var clean = String(email || '').trim().toLowerCase();
    if (!isValidEmail(clean)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    var list = readStorage(KEYS.NEWSLETTER, []);
    if (!Array.isArray(list)) list = [];
    if (list.indexOf(clean) !== -1) {
      return { ok: true, message: 'You are already subscribed to the Maison Bloom Atelier journal.' };
    }
    list.push(clean);
    writeStorage(KEYS.NEWSLETTER, list);
    return { ok: true, message: 'Thank you for subscribing to Maison Bloom seasonal previews.' };
  }

  function submitContactInquiry(data) {
    var list = readStorage(KEYS.INQUIRIES, []);
    if (!Array.isArray(list)) list = [];
    list.unshift({
      id: 'INQ-' + Date.now(),
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      createdAt: new Date().toISOString()
    });
    writeStorage(KEYS.INQUIRIES, list);
    return { ok: true };
  }

  /**
   * Production Payment Integration Point (Razorpay / Stripe Backend Hook)
   * Never embed secret API keys in frontend JavaScript.
   * For production, call your backend endpoint (e.g., POST /api/payments/razorpay/order)
   * to generate a server-signed order_id, then invoke Razorpay Checkout with ONLY the public Key ID.
   */
  global.MaisonBloomPayments = {
    mode: 'FRONTEND_DEMO_ONLY',
    createOrderEndpoint: '/api/payments/razorpay/create-order',
    verifyPaymentEndpoint: '/api/payments/razorpay/verify',
    initiateProductionGateway: function () {
      throw new Error('Production payment gateway requires a secure backend server. Currently running in Frontend Demo mode.');
    }
  };

  global.MaisonStore = {
    FREE_DELIVERY_THRESHOLD: FREE_DELIVERY_THRESHOLD,
    STANDARD_DELIVERY_FEE: STANDARD_DELIVERY_FEE,
    subscribe: subscribe,
    formatINR: formatINR,
    escapeHtml: escapeHtml,
    getProductById: getProductById,
    isValidEmail: isValidEmail,
    validatePasswordStrength: validatePasswordStrength,
    getCurrentUser: getCurrentUser,
    login: login,
    signup: signup,
    logout: logout,
    getCartItems: getCartItems,
    getCartCount: getCartCount,
    getCartSubtotal: getCartSubtotal,
    getDeliveryFee: getDeliveryFee,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getWishlistIds: getWishlistIds,
    getWishlistProducts: getWishlistProducts,
    isWishlisted: isWishlisted,
    toggleWishlist: toggleWishlist,
    removeFromWishlist: removeFromWishlist,
    moveWishlistToCart: moveWishlistToCart,
    normalizeIndianPhone: normalizeIndianPhone,
    isValidIndianPhone: isValidIndianPhone,
    isValidPinCode: isValidPinCode,
    isValidUpiId: isValidUpiId,
    validateCardFormat: validateCardFormat,
    getOrdersForCurrentUser: getOrdersForCurrentUser,
    getOrderById: getOrderById,
    placeDemoOrder: placeDemoOrder,
    subscribeNewsletter: subscribeNewsletter,
    submitContactInquiry: submitContactInquiry
  };
})(window);
