/* ==========================================================================
   MAISON BLOOM — Application Router, Drawers & Global Event Delegation
   ========================================================================== */
(function (global) {
  'use strict';

  var mainEl = null;
  var currentRoutePath = '/';

  function parseHash() {
    var raw = global.location.hash || '#/';
    if (raw.charAt(0) === '#') raw = raw.slice(1);
    if (!raw || raw.charAt(0) !== '/') raw = '/' + raw;

    var parts = raw.split('?');
    var path = parts[0];
    var query = {};
    if (parts[1]) {
      parts[1].split('&').forEach(function (pair) {
        if (!pair) return;
        var kv = pair.split('=');
        var k = decodeURIComponent(kv[0] || '');
        var v = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
        if (k) query[k] = v;
      });
    }
    return { path: path, query: query };
  }

  function updateActiveNav(path) {
    var links = document.querySelectorAll('.desktop-nav .nav-link');
    Array.prototype.forEach.call(links, function (link) {
      var target = link.getAttribute('data-route');
      var isActive = (target === '/' && path === '/') || (target !== '/' && path.indexOf(target) === 0);
      link.classList.toggle('active', isActive);
    });
  }

  function closeAllOverlays() {
    closeCartDrawer();
    closeMobileDrawer();
    closeSearchOverlay();
    closeAccountDropdown();
  }

  function openCartDrawer() {
    global.MaisonUI.renderCartDrawer();
    var backdrop = document.getElementById('cart-backdrop');
    var drawer = document.getElementById('cart-drawer');
    if (backdrop) backdrop.hidden = false;
    if (drawer) drawer.hidden = false;
  }

  function closeCartDrawer() {
    var backdrop = document.getElementById('cart-backdrop');
    var drawer = document.getElementById('cart-drawer');
    if (backdrop) backdrop.hidden = true;
    if (drawer) drawer.hidden = true;
  }

  function openMobileDrawer() {
    var backdrop = document.getElementById('mobile-nav-backdrop');
    var drawer = document.getElementById('mobile-nav-drawer');
    var toggle = document.getElementById('mobile-menu-toggle');
    if (backdrop) backdrop.hidden = false;
    if (drawer) drawer.hidden = false;
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    var backdrop = document.getElementById('mobile-nav-backdrop');
    var drawer = document.getElementById('mobile-nav-drawer');
    var toggle = document.getElementById('mobile-menu-toggle');
    if (backdrop) backdrop.hidden = true;
    if (drawer) drawer.hidden = true;
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function openSearchOverlay() {
    var bar = document.getElementById('search-overlay-bar');
    var toggle = document.getElementById('search-toggle-btn');
    var input = document.getElementById('header-search-input');
    if (bar) bar.hidden = false;
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    if (input) input.focus();
  }

  function closeSearchOverlay() {
    var bar = document.getElementById('search-overlay-bar');
    var toggle = document.getElementById('search-toggle-btn');
    var results = document.getElementById('search-quick-results');
    if (bar) bar.hidden = true;
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (results) results.innerHTML = '';
  }

  function closeAccountDropdown() {
    var dd = document.getElementById('account-dropdown');
    var btn = document.getElementById('account-trigger-btn');
    if (dd) dd.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function renderRoute() {
    if (!mainEl) mainEl = document.getElementById('main-content');
    var parsed = parseHash();
    var path = parsed.path;
    var query = parsed.query;
    currentRoutePath = path;

    closeAllOverlays();
    updateActiveNav(path);
    global.MaisonUI.updateHeaderBadgesAndAccount();

    var P = global.MaisonPages;

    if (path === '/' || path === '') {
      P.renderHomePage(mainEl);
    } else if (path === '/shop') {
      P.renderShopPage(mainEl, query);
    } else if (path === '/categories') {
      P.renderCategoriesPage(mainEl, query);
    } else if (path.indexOf('/product/') === 0) {
      var prodId = decodeURIComponent(path.slice('/product/'.length));
      P.renderProductDetailPage(mainEl, prodId);
    } else if (path === '/about') {
      P.renderAboutPage(mainEl);
    } else if (path === '/contact') {
      P.renderContactPage(mainEl);
    } else if (path === '/login') {
      P.renderLoginPage(mainEl, query);
    } else if (path === '/signup') {
      P.renderSignupPage(mainEl, query);
    } else if (path === '/cart') {
      P.renderCartPage(mainEl);
    } else if (path === '/wishlist') {
      P.renderWishlistPage(mainEl);
    } else if (path === '/checkout') {
      P.renderCheckoutPage(mainEl);
    } else if (path === '/orders') {
      P.renderOrdersPage(mainEl);
    } else if (path.indexOf('/order/') === 0) {
      var orderId = decodeURIComponent(path.slice('/order/'.length));
      P.renderOrderConfirmationPage(mainEl, orderId);
    } else {
      mainEl.innerHTML =
        '<section class="section"><div class="container">' +
          '<div class="empty-state">' +
            '<h1>Page Not Found</h1>' +
            '<p>The boutique page you requested could not be found.</p>' +
            '<a href="#/" class="btn btn-primary">Return Home</a>' +
          '</div>' +
        '</div></section>';
    }

    global.scrollTo(0, 0);
  }

  function handleGlobalClick(e) {
    var S = global.MaisonStore;
    var UI = global.MaisonUI;

    var closeCartLink = e.target.closest('[data-close-cart]');
    if (closeCartLink) {
      closeCartDrawer();
    }

    var actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;

    var action = actionEl.dataset.action;
    var id = actionEl.dataset.id;

    if (action === 'add-to-cart') {
      var res = S.addToCart(id, 1);
      if (res.ok) {
        UI.showToast('Added "' + res.product.name + '" to your bag.');
      } else {
        UI.showToast(res.error, 'error');
      }
    } else if (action === 'toggle-wishlist') {
      var wRes = S.toggleWishlist(id);
      var prod = S.getProductById(id);
      var name = prod ? prod.name : 'Arrangement';
      UI.showToast(wRes.added ? 'Saved "' + name + '" to your wishlist.' : 'Removed "' + name + '" from your wishlist.');
      // Sync heart button visual immediately without full re-render on shop/home
      var allHeartBtns = document.querySelectorAll('.wishlist-float-btn[data-id="' + id + '"]');
      Array.prototype.forEach.call(allHeartBtns, function (btn) {
        btn.classList.toggle('active', wRes.added);
        btn.setAttribute('aria-pressed', wRes.added ? 'true' : 'false');
        btn.setAttribute('aria-label', wRes.added ? 'Remove from wishlist' : 'Add to wishlist');
        var pathEl = btn.querySelector('path');
        if (pathEl) pathEl.setAttribute('fill', wRes.added ? 'currentColor' : 'none');
      });
    } else if (action === 'cart-inc') {
      var items = S.getCartItems();
      var found = items.filter(function (x) { return x.product.id === id; })[0];
      if (found) {
        if (found.qty >= found.product.availableQty) {
          UI.showToast('Maximum available stock reached (' + found.product.availableQty + ').', 'error');
        } else {
          S.updateCartQty(id, found.qty + 1);
          if (currentRoutePath === '/cart') global.MaisonPages.renderCartPage(mainEl);
        }
      }
    } else if (action === 'cart-dec') {
      var itemsDec = S.getCartItems();
      var foundDec = itemsDec.filter(function (x) { return x.product.id === id; })[0];
      if (foundDec) {
        S.updateCartQty(id, foundDec.qty - 1);
        if (currentRoutePath === '/cart') global.MaisonPages.renderCartPage(mainEl);
      }
    } else if (action === 'cart-remove') {
      S.removeFromCart(id);
      UI.showToast('Removed item from your bag.');
      if (currentRoutePath === '/cart') global.MaisonPages.renderCartPage(mainEl);
    } else if (action === 'wish-to-cart') {
      var mRes = S.moveWishlistToCart(id);
      if (mRes.ok) {
        UI.showToast('Moved "' + mRes.product.name + '" to your bag.');
        if (currentRoutePath === '/wishlist') global.MaisonPages.renderWishlistPage(mainEl);
      } else {
        UI.showToast(mRes.error, 'error');
      }
    } else if (action === 'wish-remove') {
      S.removeFromWishlist(id);
      UI.showToast('Removed from wishlist.');
      if (currentRoutePath === '/wishlist') global.MaisonPages.renderWishlistPage(mainEl);
    } else if (action === 'logout') {
      S.logout();
      closeAllOverlays();
      UI.showToast('You have signed out.');
      if (currentRoutePath === '/checkout' || currentRoutePath === '/orders' || currentRoutePath.indexOf('/order/') === 0) {
        global.location.hash = '#/';
      } else {
        renderRoute();
      }
    }
  }

  function setupHeaderControls() {
    var cartTrigger = document.getElementById('cart-drawer-trigger');
    var cartClose = document.getElementById('cart-drawer-close');
    var cartBackdrop = document.getElementById('cart-backdrop');

    if (cartTrigger) cartTrigger.addEventListener('click', openCartDrawer);
    if (cartClose) cartClose.addEventListener('click', closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

    var mobToggle = document.getElementById('mobile-menu-toggle');
    var mobClose = document.getElementById('mobile-nav-close');
    var mobBackdrop = document.getElementById('mobile-nav-backdrop');
    var mobLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobToggle) mobToggle.addEventListener('click', openMobileDrawer);
    if (mobClose) mobClose.addEventListener('click', closeMobileDrawer);
    if (mobBackdrop) mobBackdrop.addEventListener('click', closeMobileDrawer);
    Array.prototype.forEach.call(mobLinks, function (lnk) {
      lnk.addEventListener('click', closeMobileDrawer);
    });

    var accBtn = document.getElementById('account-trigger-btn');
    var accDropdown = document.getElementById('account-dropdown');
    if (accBtn && accDropdown) {
      accBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isHidden = accDropdown.hidden;
        accDropdown.hidden = !isHidden;
        accBtn.setAttribute('aria-expanded', String(isHidden));
      });
    }

    document.addEventListener('click', function (e) {
      if (accDropdown && !accDropdown.hidden && !e.target.closest('#account-menu-wrap')) {
        closeAccountDropdown();
      }
    });

    var searchToggle = document.getElementById('search-toggle-btn');
    var searchClose = document.getElementById('search-close-btn');
    var searchForm = document.getElementById('header-search-form');
    var searchInput = document.getElementById('header-search-input');
    var quickResults = document.getElementById('search-quick-results');

    if (searchToggle) {
      searchToggle.addEventListener('click', function () {
        var bar = document.getElementById('search-overlay-bar');
        if (bar && bar.hidden) openSearchOverlay();
        else closeSearchOverlay();
      });
    }
    if (searchClose) searchClose.addEventListener('click', closeSearchOverlay);

    if (searchInput && quickResults) {
      searchInput.addEventListener('input', function () {
        var term = searchInput.value.trim().toLowerCase();
        if (!term) {
          quickResults.innerHTML = '';
          return;
        }
        var matches = global.MaisonData.PRODUCTS.filter(function (p) {
          return (p.name + ' ' + p.flowerType + ' ' + p.category + ' ' + p.shortDesc).toLowerCase().indexOf(term) !== -1;
        }).slice(0, 4);

        if (matches.length === 0) {
          quickResults.innerHTML = '<div style="font-size:0.86rem;color:var(--muted);">No quick matches found. Press Search to view full catalogue.</div>';
          return;
        }
        var esc = global.MaisonStore.escapeHtml;
        quickResults.innerHTML = matches.map(function (m) {
          return (
            '<a href="#/product/' + esc(m.id) + '" class="search-quick-item">' +
              global.MaisonUI.renderImage(m.image, m.name, m.fallbackKey, m.flowerType) +
              '<div>' +
                '<div style="font-weight:600;font-size:0.88rem;color:var(--deep-green);">' + esc(m.name) + '</div>' +
                '<div style="font-size:0.8rem;color:var(--soft-brown);">' + esc(global.MaisonStore.formatINR(m.price)) + '</div>' +
              '</div>' +
            '</a>'
          );
        }).join('');
      });
    }

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = searchInput ? searchInput.value.trim() : '';
        closeSearchOverlay();
        global.location.hash = '#/shop' + (q ? '?q=' + encodeURIComponent(q) : '');
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllOverlays();
    });
  }

  function init() {
    mainEl = document.getElementById('main-content');
    setupHeaderControls();
    document.addEventListener('click', handleGlobalClick);

    global.MaisonStore.subscribe(function () {
      global.MaisonUI.updateHeaderBadgesAndAccount();
      var cartDrawer = document.getElementById('cart-drawer');
      if (cartDrawer && !cartDrawer.hidden) {
        global.MaisonUI.renderCartDrawer();
      }
    });

    global.addEventListener('hashchange', renderRoute);
    renderRoute();
  }

  global.MaisonApp = {
    openCartDrawer: openCartDrawer,
    closeCartDrawer: closeCartDrawer,
    renderRoute: renderRoute
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
