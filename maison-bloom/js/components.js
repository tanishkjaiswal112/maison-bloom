/* ==========================================================================
   MAISON BLOOM — Reusable UI Components (Product Cards, Images, Toasts, Drawers)
   ========================================================================== */
(function (global) {
  'use strict';

  function renderImage(src, alt, fallbackKey, title, extraClass) {
    var esc = global.MaisonStore.escapeHtml;
    var cls = extraClass ? ' class="' + esc(extraClass) + '"' : '';
    var safeKey = esc(fallbackKey || 'default');
    var safeTitle = esc(title || alt || 'Maison Bloom');
    return (
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '"' + cls +
      ' loading="lazy" data-fallback-key="' + safeKey + '" data-fallback-title="' + safeTitle + '"' +
      ' onerror="MaisonFallbacks.applyFallback(this, this.dataset.fallbackKey, this.dataset.fallbackTitle)" />'
    );
  }

  function renderProductCard(product) {
    var S = global.MaisonStore;
    var esc = S.escapeHtml;
    var wishlisted = S.isWishlisted(product.id);
    var inStock = product.availableQty > 0;
    var availClass = !inStock ? 'out' : (product.availableQty <= 6 ? 'low' : '');
    var availText = !inStock
      ? 'Sold Out'
      : (product.availableQty <= 6 ? 'Only ' + product.availableQty + ' left' : 'In Stock');

    var badges = '';
    if (product.bestSeller) {
      badges += '<span class="badge-tag badge-tag-sage">Best Seller</span>';
    } else if (product.newArrival) {
      badges += '<span class="badge-tag badge-tag-blush">New Arrival</span>';
    } else if (product.featured) {
      badges += '<span class="badge-tag">Atelier Pick</span>';
    }

    return (
      '<article class="product-card" data-product-id="' + esc(product.id) + '">' +
        '<div class="product-media">' +
          '<a href="#/product/' + esc(product.id) + '" aria-label="View details for ' + esc(product.name) + '">' +
            renderImage(product.image, product.name, product.fallbackKey, product.flowerType) +
          '</a>' +
          '<div class="product-badges">' + badges + '</div>' +
          '<button type="button" class="wishlist-float-btn ' + (wishlisted ? 'active' : '') + '"' +
            ' data-action="toggle-wishlist" data-id="' + esc(product.id) + '"' +
            ' aria-label="' + (wishlisted ? 'Remove from wishlist' : 'Add to wishlist') + '"' +
            ' aria-pressed="' + (wishlisted ? 'true' : 'false') + '">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="' + (wishlisted ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8">' +
              '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>' +
            '</svg>' +
          '</button>' +
        '</div>' +
        '<div class="product-content">' +
          '<div class="product-cat-row">' +
            '<span class="product-category">' + esc(product.category) + '</span>' +
            '<span class="availability-pill ' + availClass + '">' + esc(availText) + '</span>' +
          '</div>' +
          '<h3 class="product-title"><a href="#/product/' + esc(product.id) + '">' + esc(product.name) + '</a></h3>' +
          '<p class="product-desc">' + esc(product.shortDesc) + '</p>' +
          '<div class="product-price-row">' +
            '<span class="product-price">' + esc(S.formatINR(product.price)) + '</span>' +
            '<span style="font-size:0.76rem;color:var(--muted);">' + esc(product.flowerType) + '</span>' +
          '</div>' +
          '<div class="product-card-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="add-to-cart" data-id="' + esc(product.id) + '"' + (!inStock ? ' disabled' : '') + '>' +
              (inStock ? 'Add to Cart' : 'Unavailable') +
            '</button>' +
            '<a href="#/product/' + esc(product.id) + '" class="btn btn-outline btn-sm">View Details</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function showToast(message, type) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' toast-error' : '');
    el.innerHTML = '<span>' + global.MaisonStore.escapeHtml(message) + '</span>' +
      '<button type="button" aria-label="Dismiss notification" style="background:none;border:none;color:inherit;font-size:1.1rem;line-height:1;padding:0 4px;">&times;</button>';
    var closeBtn = el.querySelector('button');
    closeBtn.addEventListener('click', function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    region.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3600);
  }

  function updateHeaderBadgesAndAccount() {
    var S = global.MaisonStore;
    var cartBadge = document.getElementById('cart-count-badge');
    var wishBadge = document.getElementById('wishlist-count-badge');
    if (cartBadge) cartBadge.textContent = String(S.getCartCount());
    if (wishBadge) wishBadge.textContent = String(S.getWishlistIds().length);

    var user = S.getCurrentUser();
    var labelEl = document.getElementById('header-account-label');
    var dropdownEl = document.getElementById('account-dropdown');
    var mobileSlot = document.getElementById('mobile-auth-slot');

    if (user) {
      var firstName = user.name.split(' ')[0];
      if (labelEl) labelEl.textContent = firstName;
      if (dropdownEl) {
        dropdownEl.innerHTML =
          '<div class="account-dropdown-header">' +
            '<div class="account-dropdown-name">' + S.escapeHtml(user.name) + '</div>' +
            '<div class="account-dropdown-email">' + S.escapeHtml(user.email) + '</div>' +
          '</div>' +
          '<a href="#/orders" class="dropdown-item">Order History</a>' +
          '<a href="#/wishlist" class="dropdown-item">My Wishlist (' + S.getWishlistIds().length + ')</a>' +
          '<a href="#/cart" class="dropdown-item">Shopping Bag (' + S.getCartCount() + ')</a>' +
          '<button type="button" class="dropdown-item dropdown-item-danger" data-action="logout">Sign Out</button>';
      }
      if (mobileSlot) {
        mobileSlot.innerHTML =
          '<div style="padding:10px;font-size:0.86rem;color:var(--muted);">Signed in as <strong>' + S.escapeHtml(user.name) + '</strong></div>' +
          '<button type="button" class="btn btn-outline btn-sm btn-block" data-action="logout">Sign Out</button>';
      }
    } else {
      if (labelEl) labelEl.textContent = 'Sign In';
      if (dropdownEl) {
        dropdownEl.innerHTML =
          '<div class="account-dropdown-header">' +
            '<div class="account-dropdown-name">Welcome to Maison Bloom</div>' +
            '<div class="account-dropdown-email">Sign in for checkout &amp; order history</div>' +
          '</div>' +
          '<a href="#/login" class="dropdown-item">Sign In</a>' +
          '<a href="#/signup" class="dropdown-item">Create Account</a>' +
          '<a href="#/orders" class="dropdown-item">Order History</a>';
      }
      if (mobileSlot) {
        mobileSlot.innerHTML =
          '<div style="display:grid;gap:8px;margin-top:8px;">' +
            '<a href="#/login" class="btn btn-primary btn-sm btn-block">Sign In</a>' +
            '<a href="#/signup" class="btn btn-outline btn-sm btn-block">Create Account</a>' +
          '</div>';
      }
    }
  }

  function renderCartDrawer() {
    var S = global.MaisonStore;
    var esc = S.escapeHtml;
    var bodyEl = document.getElementById('cart-drawer-body');
    var footerEl = document.getElementById('cart-drawer-footer');
    var countLabel = document.getElementById('cart-drawer-count-label');
    if (!bodyEl || !footerEl) return;

    var items = S.getCartItems();
    var count = S.getCartCount();
    if (countLabel) {
      countLabel.textContent = count + (count === 1 ? ' arrangement' : ' arrangements');
    }

    if (items.length === 0) {
      bodyEl.innerHTML =
        '<div style="text-align:center;padding:48px 16px;">' +
          '<h3 style="margin-bottom:8px;">Your bag is empty</h3>' +
          '<p style="color:var(--muted);font-size:0.9rem;margin-bottom:20px;">Explore our seasonal blooms and signature hatboxes to begin gifting.</p>' +
          '<a href="#/shop" class="btn btn-primary btn-sm" data-close-cart="1">Explore Bouquets</a>' +
        '</div>';
      footerEl.innerHTML = '';
      return;
    }

    bodyEl.innerHTML = items.map(function (entry) {
      var p = entry.product;
      return (
        '<div class="drawer-cart-item">' +
          '<a href="#/product/' + esc(p.id) + '" data-close-cart="1">' +
            renderImage(p.image, p.name, p.fallbackKey, p.flowerType) +
          '</a>' +
          '<div>' +
            '<div style="display:flex;justify-content:space-between;gap:8px;">' +
              '<a href="#/product/' + esc(p.id) + '" data-close-cart="1" style="font-weight:600;font-size:0.94rem;color:var(--deep-green);">' + esc(p.name) + '</a>' +
              '<button type="button" class="btn-ghost" style="padding:2px 6px;min-height:auto;font-size:0.8rem;color:var(--danger);" data-action="cart-remove" data-id="' + esc(p.id) + '">Remove</button>' +
            '</div>' +
            '<div style="font-size:0.84rem;color:var(--muted);margin:3px 0 8px;">' + esc(S.formatINR(p.price)) + ' each</div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<div class="qty-selector" style="transform:scale(0.9);transform-origin:left;">' +
                '<button type="button" class="qty-btn" aria-label="Decrease quantity" data-action="cart-dec" data-id="' + esc(p.id) + '">&minus;</button>' +
                '<span class="qty-val">' + entry.qty + '</span>' +
                '<button type="button" class="qty-btn" aria-label="Increase quantity" data-action="cart-inc" data-id="' + esc(p.id) + '">+</button>' +
              '</div>' +
              '<strong>' + esc(S.formatINR(entry.lineTotal)) + '</strong>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var subtotal = S.getCartSubtotal();
    var delivery = S.getDeliveryFee(subtotal);
    var total = subtotal + delivery;

    footerEl.innerHTML =
      '<div class="summary-row"><span>Subtotal</span><span>' + esc(S.formatINR(subtotal)) + '</span></div>' +
      '<div class="summary-row"><span>Atelier Delivery</span><span>' + (delivery === 0 ? 'Complimentary' : esc(S.formatINR(delivery))) + '</span></div>' +
      '<div class="summary-row summary-total"><span>Total</span><span>' + esc(S.formatINR(total)) + '</span></div>' +
      '<div style="display:grid;gap:10px;margin-top:14px;">' +
        '<a href="#/checkout" class="btn btn-primary btn-block" data-close-cart="1">Proceed to Checkout</a>' +
        '<a href="#/cart" class="btn btn-outline btn-sm btn-block" data-close-cart="1">View Full Bag</a>' +
      '</div>';
  }

  global.MaisonUI = {
    renderImage: renderImage,
    renderProductCard: renderProductCard,
    showToast: showToast,
    updateHeaderBadgesAndAccount: updateHeaderBadgesAndAccount,
    renderCartDrawer: renderCartDrawer
  };
})(window);
