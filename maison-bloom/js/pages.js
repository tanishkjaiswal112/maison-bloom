/* ==========================================================================
   MAISON BLOOM — Page Renderers & Interactive Handlers
   ========================================================================== */
(function (global) {
  'use strict';

  function getTodayISO() {
    var d = new Date();
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return yyyy + '-' + mm + '-' + dd;
  }

  function getTomorrowISO() {
    var d = new Date();
    d.setDate(d.getDate() + 1);
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return yyyy + '-' + mm + '-' + dd;
  }

  /* ------------------------------------------------------------------------
     1. HOMEPAGE
     ------------------------------------------------------------------------ */
  function renderHomePage(container) {
    var D = global.MaisonData;
    var UI = global.MaisonUI;
    var esc = global.MaisonStore.escapeHtml;

    var bestSellers = D.PRODUCTS.filter(function (p) { return p.bestSeller; }).slice(0, 4);
    var newArrivals = D.PRODUCTS.filter(function (p) { return p.newArrival; }).slice(0, 4);

    container.innerHTML =
      // Hero Section
      '<section class="hero">' +
        '<div class="container hero-grid">' +
          '<div class="hero-content">' +
            '<span class="eyebrow">Luxury Online Flower Boutique</span>' +
            '<h1 class="hero-title">Where Every Bloom Tells a Story.</h1>' +
            '<p class="hero-subtitle">' +
              'Hand-tied heirloom roses, sculptural Phalaenopsis orchids, and Parisian-inspired velvet hatboxes curated daily by master florists for India’s most memorable moments.' +
            '</p>' +
            '<div class="hero-cta-row">' +
              '<a href="#/shop" class="btn btn-primary">Shop Now</a>' +
              '<a href="#/categories" class="btn btn-outline">Explore Collections</a>' +
            '</div>' +
            '<div class="hero-metrics">' +
              '<div><span class="hero-metric-val">16+</span><span class="hero-metric-lbl">Signature Designs</span></div>' +
              '<div><span class="hero-metric-val">Same-Day</span><span class="hero-metric-lbl">Atelier Dispatch</span></div>' +
              '<div><span class="hero-metric-val">100%</span><span class="hero-metric-lbl">Fresh Stem Guarantee</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="hero-visual">' +
            '<div class="hero-frame">' +
              UI.renderImage('assets/images/hero-atelier.jpg', 'Maison Bloom sunlit floral atelier arrangement', 'luxury-arrangement', 'Maison Bloom Atelier') +
            '</div>' +
            '<div class="hero-floating-card">' +
              '<span>Atelier Edit</span>' +
              '<strong>Fresh Morning Harvest</strong>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      // Featured Collections
      '<section class="section section-white">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Curated Edits</span>' +
              '<h2 class="section-title">Featured Collections</h2>' +
              '<p class="section-subtitle">Explore seasonal stems and sculptural keepsake arrangements.</p>' +
            '</div>' +
            '<a href="#/categories" class="btn btn-outline btn-sm">View All Categories</a>' +
          '</div>' +
          '<div class="collections-grid">' +
            D.FEATURED_COLLECTIONS.map(function (col) {
              return (
                '<a href="#/shop?category=' + encodeURIComponent(col.category) + '" class="collection-card">' +
                  '<div class="collection-img-wrap">' +
                    UI.renderImage(col.image, col.title, col.fallbackKey, col.title) +
                  '</div>' +
                  '<div class="collection-body">' +
                    '<h3 class="collection-title">' + esc(col.title) + '</h3>' +
                    '<span class="collection-meta">' + esc(col.subtitle) + ' &rarr;</span>' +
                  '</div>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      // Best-Selling Flowers
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Client Favorites</span>' +
              '<h2 class="section-title">Best-Selling Blooms</h2>' +
              '<p class="section-subtitle">Our most requested bouquets for gifting, homes, and celebrations.</p>' +
            '</div>' +
            '<a href="#/shop?collection=bestsellers" class="btn btn-outline btn-sm">Shop Best Sellers</a>' +
          '</div>' +
          '<div class="products-grid">' +
            bestSellers.map(UI.renderProductCard).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      // Special Occasion Flowers
      '<section class="section section-blush">' +
        '<div class="container">' +
          '<div class="section-header-center">' +
            '<span class="eyebrow">Tailored Gifting</span>' +
            '<h2 class="section-title">Flowers for Every Occasion</h2>' +
            '<p class="section-subtitle">Thoughtfully composed palettes designed to honor birthdays, anniversaries, and grand gestures.</p>' +
          '</div>' +
          '<div class="occasion-grid">' +
            '<article class="occasion-card">' +
              '<div class="occasion-card-img">' +
                UI.renderImage('assets/images/birthday-bouquet.jpg', 'Birthday Bouquets', 'birthday-bouquet', 'Birthday Flowers') +
              '</div>' +
              '<div class="occasion-card-body">' +
                '<span class="eyebrow">Joyful Milestones</span>' +
                '<h3 style="font-size:1.6rem;margin-bottom:8px;">Birthday Flowers</h3>' +
                '<p style="color:var(--muted);font-size:0.9rem;margin-bottom:18px;">Luminous peach roses, pastel French tulips, and sunlit blooms wrapped in champagne silk.</p>' +
                '<a href="#/shop?category=' + encodeURIComponent('Birthday Flowers') + '" class="btn btn-primary btn-sm">Shop Birthday</a>' +
              '</div>' +
            '</article>' +
            '<article class="occasion-card">' +
              '<div class="occasion-card-img">' +
                UI.renderImage('assets/images/anniversary-bouquet.jpg', 'Anniversary Bouquets', 'anniversary-bouquet', 'Anniversary Flowers') +
              '</div>' +
              '<div class="occasion-card-body">' +
                '<span class="eyebrow">Timeless Romance</span>' +
                '<h3 style="font-size:1.6rem;margin-bottom:8px;">Anniversary Bouquets</h3>' +
                '<p style="color:var(--muted);font-size:0.9rem;margin-bottom:18px;">Velvet crimson and blush roses composed to celebrate enduring devotion and quiet intimacy.</p>' +
                '<a href="#/shop?category=' + encodeURIComponent('Anniversary Flowers') + '" class="btn btn-primary btn-sm">Shop Anniversary</a>' +
              '</div>' +
            '</article>' +
            '<article class="occasion-card">' +
              '<div class="occasion-card-img">' +
                UI.renderImage('assets/images/cat-luxury.jpg', 'Luxury Collection', 'luxury-arrangement', 'Luxury Collection') +
              '</div>' +
              '<div class="occasion-card-body">' +
                '<span class="eyebrow">Floral Couture</span>' +
                '<h3 style="font-size:1.6rem;margin-bottom:8px;">Luxury Collection</h3>' +
                '<p style="color:var(--muted);font-size:0.9rem;margin-bottom:18px;">Signature velvet hatboxes, Sarah Bernhardt peonies, and keepsake suede coffrets.</p>' +
                '<a href="#/shop?category=' + encodeURIComponent('Luxury Collection') + '" class="btn btn-primary btn-sm">Shop Luxury</a>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      // New Arrivals
      '<section class="section section-white">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div>' +
              '<span class="eyebrow">Just Harvested</span>' +
              '<h2 class="section-title">New Arrivals</h2>' +
              '<p class="section-subtitle">Limited seasonal varieties fresh from morning flower markets.</p>' +
            '</div>' +
            '<a href="#/shop?collection=new" class="btn btn-outline btn-sm">Shop New Arrivals</a>' +
          '</div>' +
          '<div class="products-grid">' +
            newArrivals.map(UI.renderProductCard).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      // Customer Reviews
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-header-center">' +
            '<span class="eyebrow">Client Notes</span>' +
            '<h2 class="section-title">Cherished Across India</h2>' +
            '<p class="section-subtitle">Words from discerning patrons who gift with Maison Bloom.</p>' +
          '</div>' +
          '<div class="reviews-grid">' +
            D.REVIEWS.map(function (r) {
              return (
                '<article class="review-card">' +
                  '<div>' +
                    '<div class="review-stars" aria-label="5 out of 5 stars">&#9733; &#9733; &#9733; &#9733; &#9733;</div>' +
                    '<blockquote class="review-quote">' + esc(r.quote) + '</blockquote>' +
                  '</div>' +
                  '<div>' +
                    '<div class="review-author">' + esc(r.author) + '</div>' +
                    '<div class="review-city">' + esc(r.city) + '</div>' +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      // Newsletter Subscription
      '<section class="section-sm">' +
        '<div class="container">' +
          '<div class="newsletter-box">' +
            '<span class="eyebrow" style="color:var(--blush);">The Atelier Journal</span>' +
            '<h2>Receive Seasonal Stem Previews</h2>' +
            '<p>Join our private client list for rare peony harvests, bespoke gifting calendars, and atelier invitations.</p>' +
            '<form id="newsletter-form" class="newsletter-form" novalidate>' +
              '<input type="email" id="newsletter-email" placeholder="Enter your email address" aria-label="Email address for newsletter" required />' +
              '<button type="submit" class="btn btn-secondary">Subscribe</button>' +
            '</form>' +
            '<div id="newsletter-feedback" style="margin-top:14px;font-size:0.88rem;" aria-live="polite"></div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var nlForm = document.getElementById('newsletter-form');
    if (nlForm) {
      nlForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('newsletter-email');
        var fb = document.getElementById('newsletter-feedback');
        var res = global.MaisonStore.subscribeNewsletter(input.value);
        if (!res.ok) {
          fb.style.color = '#F6DDE2';
          fb.textContent = res.error;
        } else {
          fb.style.color = '#D5ECD9';
          fb.textContent = res.message;
          input.value = '';
          UI.showToast(res.message);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. CATEGORIES OVERVIEW + SHOP PAGE
     ------------------------------------------------------------------------ */
  function renderCategoriesPage(container, query) {
    var D = global.MaisonData;
    var UI = global.MaisonUI;
    var esc = global.MaisonStore.escapeHtml;

    var categoryPreviewImages = {
      'Roses': { img: 'assets/images/cat-roses.jpg', fk: 'red-roses' },
      'Tulips': { img: 'assets/images/cat-tulips.jpg', fk: 'tulips' },
      'Lilies': { img: 'assets/images/cat-lilies.jpg', fk: 'lilies' },
      'Sunflowers': { img: 'assets/images/cat-sunflowers.jpg', fk: 'sunflowers' },
      'Orchids': { img: 'assets/images/cat-orchids.jpg', fk: 'orchids' },
      'Mixed Bouquets': { img: 'assets/images/cat-mixed.jpg', fk: 'mixed-bouquet' },
      'Luxury Collection': { img: 'assets/images/cat-luxury.jpg', fk: 'luxury-arrangement' },
      'Birthday Flowers': { img: 'assets/images/cat-birthday.jpg', fk: 'birthday-bouquet' },
      'Anniversary Flowers': { img: 'assets/images/cat-anniversary.jpg', fk: 'anniversary-bouquet' }
    };

    var cats = D.CATEGORIES.filter(function (c) { return c.id !== 'All'; });

    container.innerHTML =
      '<section class="page-banner">' +
        '<div class="container">' +
          '<span class="eyebrow">Botanical Directory</span>' +
          '<h1>Collections &amp; Categories</h1>' +
          '<p class="section-subtitle">Browse Maison Bloom arrangements by bloom family or celebratory occasion.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="collections-grid">' +
            cats.map(function (c) {
              var count = D.PRODUCTS.filter(function (p) {
                return p.category === c.id || (p.categories && p.categories.indexOf(c.id) !== -1);
              }).length;
              var media = categoryPreviewImages[c.id] || { img: 'assets/images/pink-roses.jpg', fk: 'pink-roses' };
              return (
                '<a href="#/shop?category=' + encodeURIComponent(c.id) + '" class="collection-card">' +
                  '<div class="collection-img-wrap">' +
                    UI.renderImage(media.img, c.name, media.fk, c.name) +
                  '</div>' +
                  '<div class="collection-body">' +
                    '<h2 class="collection-title">' + esc(c.name) + '</h2>' +
                    '<p style="font-size:0.84rem;color:var(--muted);margin:0 0 8px;">' + esc(c.subtitle) + '</p>' +
                    '<span class="collection-meta">' + count + ' ' + (count === 1 ? 'design' : 'designs') + ' &rarr;</span>' +
                  '</div>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function renderShopPage(container, query) {
    var D = global.MaisonData;
    var UI = global.MaisonUI;
    var esc = global.MaisonStore.escapeHtml;

    var state = {
      search: query.q || '',
      category: query.category || 'All',
      collection: query.collection || 'all',
      sort: query.sort || 'featured'
    };

    container.innerHTML =
      '<section class="page-banner">' +
        '<div class="container">' +
          '<span class="eyebrow">Atelier Catalogue</span>' +
          '<h1>Shop All Blooms</h1>' +
          '<p class="section-subtitle">Sixteen bespoke floral compositions crafted fresh to order, priced in Indian Rupees (₹).</p>' +
        '</div>' +
      '</section>' +
      '<section class="section-sm">' +
        '<div class="container">' +
          '<div class="shop-controls">' +
            '<div class="shop-controls-top">' +
              '<div class="shop-search-box">' +
                '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7.5"></circle><line x1="20.5" y1="20.5" x2="16.5" y2="16.5"></line></svg>' +
                '<input type="search" id="shop-search-input" value="' + esc(state.search) + '" placeholder="Search roses, tulips, orchids, peonies, birthdays..." aria-label="Search products" />' +
              '</div>' +
              '<div class="shop-select-group">' +
                '<select id="shop-collection-select" class="form-select" aria-label="Filter by collection">' +
                  '<option value="all"' + (state.collection === 'all' ? ' selected' : '') + '>All Collections</option>' +
                  '<option value="featured"' + (state.collection === 'featured' ? ' selected' : '') + '>Featured Picks</option>' +
                  '<option value="bestsellers"' + (state.collection === 'bestsellers' ? ' selected' : '') + '>Best Sellers</option>' +
                  '<option value="new"' + (state.collection === 'new' ? ' selected' : '') + '>New Arrivals</option>' +
                '</select>' +
                '<select id="shop-sort-select" class="form-select" aria-label="Sort products">' +
                  '<option value="featured"' + (state.sort === 'featured' ? ' selected' : '') + '>Sort: Featured</option>' +
                  '<option value="price-asc"' + (state.sort === 'price-asc' ? ' selected' : '') + '>Price: Low to High</option>' +
                  '<option value="price-desc"' + (state.sort === 'price-desc' ? ' selected' : '') + '>Price: High to Low</option>' +
                  '<option value="name-asc"' + (state.sort === 'name-asc' ? ' selected' : '') + '>Name: A–Z</option>' +
                '</select>' +
              '</div>' +
            '</div>' +
            '<div class="category-pills" id="shop-category-pills" role="tablist" aria-label="Filter by flower category">' +
              D.CATEGORIES.map(function (c) {
                var active = state.category === c.id ? ' active' : '';
                return '<button type="button" class="cat-pill' + active + '" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;flex-wrap:wrap;gap:10px;">' +
            '<p id="shop-results-count" style="margin:0;color:var(--muted);font-size:0.9rem;"></p>' +
            '<button type="button" id="shop-reset-btn" class="btn btn-ghost btn-sm" hidden>Reset Filters</button>' +
          '</div>' +

          '<div class="products-grid" id="shop-products-grid"></div>' +
        '</div>' +
      '</section>';

    var searchInput = document.getElementById('shop-search-input');
    var colSelect = document.getElementById('shop-collection-select');
    var sortSelect = document.getElementById('shop-sort-select');
    var pillsWrap = document.getElementById('shop-category-pills');
    var gridEl = document.getElementById('shop-products-grid');
    var countEl = document.getElementById('shop-results-count');
    var resetBtn = document.getElementById('shop-reset-btn');

    function applyFiltersAndRender() {
      var term = state.search.trim().toLowerCase();
      var list = D.PRODUCTS.filter(function (p) {
        if (state.category !== 'All') {
          var matchesCat = p.category === state.category || (p.categories && p.categories.indexOf(state.category) !== -1);
          if (!matchesCat) return false;
        }
        if (state.collection === 'featured' && !p.featured) return false;
        if (state.collection === 'bestsellers' && !p.bestSeller) return false;
        if (state.collection === 'new' && !p.newArrival) return false;

        if (term) {
          var haystack = (p.name + ' ' + p.shortDesc + ' ' + p.fullDesc + ' ' + p.flowerType + ' ' + p.categories.join(' ')).toLowerCase();
          if (haystack.indexOf(term) === -1) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') {
        list.sort(function (a, b) { return a.price - b.price; });
      } else if (state.sort === 'price-desc') {
        list.sort(function (a, b) { return b.price - a.price; });
      } else if (state.sort === 'name-asc') {
        list.sort(function (a, b) { return a.name.localeCompare(b.name); });
      } else {
        list.sort(function (a, b) {
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0);
        });
      }

      var hasFilter = Boolean(term || state.category !== 'All' || state.collection !== 'all');
      resetBtn.hidden = !hasFilter;
      countEl.textContent = 'Showing ' + list.length + ' of ' + D.PRODUCTS.length + ' arrangements';

      if (list.length === 0) {
        gridEl.style.display = 'block';
        gridEl.innerHTML =
          '<div class="empty-state">' +
            '<h3>No matching arrangements found</h3>' +
            '<p>Try clearing your search term or selecting another flower category.</p>' +
            '<button type="button" class="btn btn-primary btn-sm" id="empty-reset-btn">Show All Blooms</button>' +
          '</div>';
        var emptyReset = document.getElementById('empty-reset-btn');
        if (emptyReset) {
          emptyReset.addEventListener('click', resetAll);
        }
      } else {
        gridEl.style.display = 'grid';
        gridEl.innerHTML = list.map(UI.renderProductCard).join('');
      }
    }

    function resetAll() {
      state = { search: '', category: 'All', collection: 'all', sort: 'featured' };
      searchInput.value = '';
      colSelect.value = 'all';
      sortSelect.value = 'featured';
      Array.prototype.forEach.call(pillsWrap.querySelectorAll('.cat-pill'), function (btn) {
        btn.classList.toggle('active', btn.dataset.cat === 'All');
      });
      applyFiltersAndRender();
    }

    searchInput.addEventListener('input', function () {
      state.search = searchInput.value;
      applyFiltersAndRender();
    });
    colSelect.addEventListener('change', function () {
      state.collection = colSelect.value;
      applyFiltersAndRender();
    });
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      applyFiltersAndRender();
    });
    pillsWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.cat-pill');
      if (!btn) return;
      state.category = btn.dataset.cat;
      Array.prototype.forEach.call(pillsWrap.querySelectorAll('.cat-pill'), function (b) {
        b.classList.toggle('active', b === btn);
      });
      applyFiltersAndRender();
    });
    resetBtn.addEventListener('click', resetAll);

    applyFiltersAndRender();
  }

  /* ------------------------------------------------------------------------
     3. PRODUCT DETAILS PAGE
     ------------------------------------------------------------------------ */
  function renderProductDetailPage(container, productId) {
    var S = global.MaisonStore;
    var D = global.MaisonData;
    var UI = global.MaisonUI;
    var esc = S.escapeHtml;
    var product = S.getProductById(productId);

    if (!product) {
      container.innerHTML =
        '<section class="section"><div class="container">' +
          '<div class="empty-state">' +
            '<h1>Arrangement Not Found</h1>' +
            '<p>The floral piece you are looking for may have moved or is no longer in season.</p>' +
            '<a href="#/shop" class="btn btn-primary">Return to Shop</a>' +
          '</div>' +
        '</div></section>';
      return;
    }

    var wishlisted = S.isWishlisted(product.id);
    var inStock = product.availableQty > 0;
    var related = D.PRODUCTS.filter(function (p) {
      if (p.id === product.id) return false;
      return p.category === product.category || p.categories.some(function (c) {
        return product.categories.indexOf(c) !== -1;
      });
    }).slice(0, 4);

    container.innerHTML =
      '<section class="section-sm">' +
        '<div class="container">' +
          '<nav class="breadcrumb" aria-label="Breadcrumb">' +
            '<a href="#/">Home</a><span>/</span>' +
            '<a href="#/shop">Shop</a><span>/</span>' +
            '<a href="#/shop?category=' + encodeURIComponent(product.category) + '">' + esc(product.category) + '</a><span>/</span>' +
            '<span>' + esc(product.name) + '</span>' +
          '</nav>' +

          '<div class="product-detail-grid">' +
            '<div class="product-detail-media">' +
              UI.renderImage(product.image, product.name, product.fallbackKey, product.flowerType) +
            '</div>' +

            '<div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
                '<span class="badge-tag">' + esc(product.category) + '</span>' +
                (product.bestSeller ? '<span class="badge-tag badge-tag-sage">Best Seller</span>' : '') +
                (product.newArrival ? '<span class="badge-tag badge-tag-blush">New Arrival</span>' : '') +
              '</div>' +
              '<h1 class="product-detail-title">' + esc(product.name) + '</h1>' +
              '<div class="product-detail-price">' + esc(S.formatINR(product.price)) + '</div>' +
              '<p style="font-size:0.9rem;font-weight:500;color:' + (inStock ? 'var(--success)' : 'var(--danger)') + ';margin-bottom:18px;">' +
                (inStock ? 'In Stock · ' + product.availableQty + ' arrangements available today' : 'Currently Sold Out') +
              '</p>' +
              '<p style="font-size:1rem;color:var(--ink);margin-bottom:24px;line-height:1.7;">' + esc(product.fullDesc) + '</p>' +

              '<div class="detail-actions-row">' +
                '<div class="qty-selector" aria-label="Quantity selector">' +
                  '<button type="button" class="qty-btn" id="detail-qty-dec" aria-label="Decrease quantity">&minus;</button>' +
                  '<span class="qty-val" id="detail-qty-val">1</span>' +
                  '<button type="button" class="qty-btn" id="detail-qty-inc" aria-label="Increase quantity">+</button>' +
                '</div>' +
                '<button type="button" class="btn btn-primary" id="detail-add-cart"' + (!inStock ? ' disabled' : '') + '>' +
                  (inStock ? 'Add to Cart' : 'Unavailable') +
                '</button>' +
                '<button type="button" class="btn ' + (wishlisted ? 'btn-secondary' : 'btn-outline') + '" id="detail-wishlist-btn">' +
                  (wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist') +
                '</button>' +
              '</div>' +

              '<div class="detail-specs">' +
                '<div class="detail-spec-row"><span class="detail-spec-label">Botanicals</span><span>' + esc(product.details.stems) + '</span></div>' +
                '<div class="detail-spec-row"><span class="detail-spec-label">Fragrance</span><span>' + esc(product.details.fragrance) + '</span></div>' +
                '<div class="detail-spec-row"><span class="detail-spec-label">Presentation</span><span>' + esc(product.details.presentation) + '</span></div>' +
                '<div class="detail-spec-row"><span class="detail-spec-label">Vase Life</span><span>' + esc(product.details.longevity) + '</span></div>' +
                '<div class="detail-spec-row"><span class="detail-spec-label">Dimensions</span><span>' + esc(product.details.dimensions) + '</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div style="margin-top:76px;">' +
            '<div class="section-header">' +
              '<div><span class="eyebrow">You May Also Adore</span><h2 class="section-title">Related Arrangements</h2></div>' +
              '<a href="#/shop" class="btn btn-outline btn-sm">View All</a>' +
            '</div>' +
            '<div class="products-grid">' +
              related.map(UI.renderProductCard).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var selectedQty = 1;
    var qtyValEl = document.getElementById('detail-qty-val');
    var decBtn = document.getElementById('detail-qty-dec');
    var incBtn = document.getElementById('detail-qty-inc');
    var addBtn = document.getElementById('detail-add-cart');
    var wishBtn = document.getElementById('detail-wishlist-btn');

    decBtn.addEventListener('click', function () {
      selectedQty = Math.max(1, selectedQty - 1);
      qtyValEl.textContent = String(selectedQty);
    });
    incBtn.addEventListener('click', function () {
      selectedQty = Math.min(product.availableQty || 1, selectedQty + 1);
      qtyValEl.textContent = String(selectedQty);
    });
    addBtn.addEventListener('click', function () {
      var res = S.addToCart(product.id, selectedQty);
      if (res.ok) {
        UI.showToast('Added ' + selectedQty + ' × ' + product.name + ' to your bag.');
        global.MaisonApp.openCartDrawer();
      } else {
        UI.showToast(res.error, 'error');
      }
    });
    wishBtn.addEventListener('click', function () {
      var res = S.toggleWishlist(product.id);
      wishBtn.className = 'btn ' + (res.added ? 'btn-secondary' : 'btn-outline');
      wishBtn.textContent = res.added ? 'Saved in Wishlist' : 'Add to Wishlist';
      UI.showToast(res.added ? 'Saved "' + product.name + '" to your wishlist.' : 'Removed from wishlist.');
    });
  }

  /* ------------------------------------------------------------------------
     4. LOGIN & SIGNUP PAGES
     ------------------------------------------------------------------------ */
  function renderLoginPage(container, query) {
    var S = global.MaisonStore;
    var esc = S.escapeHtml;
    var redirectTo = query.redirect || '/';
    var reason = query.reason || '';

    var noticeHtml = '';
    if (reason === 'protected') {
      noticeHtml = '<div class="alert alert-info">Please sign in to access your protected checkout or order history.</div>';
    }

    container.innerHTML =
      '<section class="section">' +
        '<div class="container">' +
          '<div class="auth-wrapper card-panel">' +
            '<span class="eyebrow">Client Atelier Access</span>' +
            '<h1 style="font-size:2.3rem;margin-bottom:8px;">Sign In to Maison Bloom</h1>' +
            '<p style="color:var(--muted);font-size:0.92rem;margin-bottom:20px;">Welcome back. Sign in to manage your orders and complete gifting checkout.</p>' +
            noticeHtml +
            '<div class="alert alert-info" style="font-size:0.84rem;">' +
              '<strong>Demo Credentials:</strong><br/>' +
              'Email: <code>demo@maisonbloom.com</code><br/>' +
              'Password: <code>Bloom123!</code><br/>' +
              '<button type="button" id="fill-demo-creds" class="btn btn-outline btn-sm" style="margin-top:10px;">Fill Demo Credentials</button>' +
            '</div>' +
            '<div id="login-alert" class="alert alert-error" hidden></div>' +
            '<form id="login-form" novalidate>' +
              '<div class="form-group">' +
                '<label class="form-label" for="login-email">Email Address</label>' +
                '<input class="form-input" type="email" id="login-email" placeholder="you@example.com" required />' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="login-password">Password</label>' +
                '<input class="form-input" type="password" id="login-password" placeholder="Enter your password" required />' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-block">Sign In</button>' +
            '</form>' +
            '<p style="text-align:center;margin-top:20px;font-size:0.9rem;color:var(--muted);">' +
              'New to Maison Bloom? <a href="#/signup?redirect=' + encodeURIComponent(redirectTo) + '" style="color:var(--deep-green);font-weight:600;text-decoration:underline;">Create an account</a>' +
            '</p>' +
            '<p style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);font-size:0.78rem;color:var(--muted);">' +
              '<strong>Security Note:</strong> This frontend demo uses browser <code>localStorage</code> and is not secure production authentication. Never store plaintext passwords in production; use a secure authentication backend.' +
            '</p>' +
          '</div>' +
        '</div>' +
      '</section>';

    var form = document.getElementById('login-form');
    var emailInput = document.getElementById('login-email');
    var passInput = document.getElementById('login-password');
    var alertBox = document.getElementById('login-alert');
    var fillBtn = document.getElementById('fill-demo-creds');

    fillBtn.addEventListener('click', function () {
      emailInput.value = 'demo@maisonbloom.com';
      passInput.value = 'Bloom123!';
      alertBox.hidden = true;
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alertBox.hidden = true;
      var res = S.login(emailInput.value, passInput.value);
      if (!res.ok) {
        alertBox.textContent = res.error;
        alertBox.hidden = false;
        return;
      }
      global.MaisonUI.showToast('Welcome back, ' + res.user.name + '!');
      global.location.hash = '#' + (redirectTo.charAt(0) === '/' ? redirectTo : '/' + redirectTo);
    });
  }

  function renderSignupPage(container, query) {
    var S = global.MaisonStore;
    var redirectTo = query.redirect || '/';

    container.innerHTML =
      '<section class="section">' +
        '<div class="container">' +
          '<div class="auth-wrapper card-panel">' +
            '<span class="eyebrow">Join the Atelier</span>' +
            '<h1 style="font-size:2.3rem;margin-bottom:8px;">Create Account</h1>' +
            '<p style="color:var(--muted);font-size:0.92rem;margin-bottom:22px;">Register for express floral gifting and saved order history.</p>' +
            '<div id="signup-alert" class="alert alert-error" hidden></div>' +
            '<form id="signup-form" novalidate>' +
              '<div class="form-group">' +
                '<label class="form-label" for="signup-name">Full Name</label>' +
                '<input class="form-input" type="text" id="signup-name" placeholder="e.g., Priya Nair" required />' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="signup-email">Email Address</label>' +
                '<input class="form-input" type="email" id="signup-email" placeholder="priya@example.com" required />' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="signup-password">Password</label>' +
                '<input class="form-input" type="password" id="signup-password" placeholder="Min. 8 chars with letter &amp; number/symbol" required />' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="signup-confirm">Confirm Password</label>' +
                '<input class="form-input" type="password" id="signup-confirm" placeholder="Re-enter password" required />' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-block">Create Account</button>' +
            '</form>' +
            '<p style="text-align:center;margin-top:20px;font-size:0.9rem;color:var(--muted);">' +
              'Already have an account? <a href="#/login?redirect=' + encodeURIComponent(redirectTo) + '" style="color:var(--deep-green);font-weight:600;text-decoration:underline;">Sign In</a>' +
            '</p>' +
            '<p style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border);font-size:0.78rem;color:var(--muted);">' +
              '<strong>Demo Disclaimer:</strong> Accounts created here are stored only in your browser’s <code>localStorage</code> for demo purposes. Real production deployments must hash passwords on a secure backend.' +
            '</p>' +
          '</div>' +
        '</div>' +
      '</section>';

    var form = document.getElementById('signup-form');
    var alertBox = document.getElementById('signup-alert');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alertBox.hidden = true;
      var name = document.getElementById('signup-name').value;
      var email = document.getElementById('signup-email').value;
      var pass = document.getElementById('signup-password').value;
      var confirm = document.getElementById('signup-confirm').value;

      if (pass !== confirm) {
        alertBox.textContent = 'Passwords do not match.';
        alertBox.hidden = false;
        return;
      }

      var res = S.signup(name, email, pass);
      if (!res.ok) {
        alertBox.textContent = res.error;
        alertBox.hidden = false;
        return;
      }
      global.MaisonUI.showToast('Account created! Welcome to Maison Bloom, ' + res.user.name + '.');
      global.location.hash = '#' + (redirectTo.charAt(0) === '/' ? redirectTo : '/' + redirectTo);
    });
  }

  /* ------------------------------------------------------------------------
     5. SHOPPING CART PAGE
     ------------------------------------------------------------------------ */
  function renderCartPage(container) {
    var S = global.MaisonStore;
    var UI = global.MaisonUI;
    var esc = S.escapeHtml;
    var items = S.getCartItems();
    var subtotal = S.getCartSubtotal();
    var delivery = S.getDeliveryFee(subtotal);
    var total = subtotal + delivery;

    if (items.length === 0) {
      container.innerHTML =
        '<section class="section"><div class="container">' +
          '<div class="empty-state">' +
            '<h1>Your Floral Bag is Empty</h1>' +
            '<p>Discover hand-tied roses, pastel tulips, and signature hatboxes crafted fresh in our atelier.</p>' +
            '<a href="#/shop" class="btn btn-primary">Explore All Blooms</a>' +
          '</div>' +
        '</div></section>';
      return;
    }

    var remainingForFree = Math.max(0, S.FREE_DELIVERY_THRESHOLD - subtotal);

    container.innerHTML =
      '<section class="page-banner">' +
        '<div class="container">' +
          '<span class="eyebrow">Your Selection</span>' +
          '<h1>Shopping Bag</h1>' +
          '<p class="section-subtitle">' + S.getCartCount() + ' arrangement(s) ready for delivery.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section-sm">' +
        '<div class="container cart-layout">' +
          '<div class="card-panel">' +
            items.map(function (entry) {
              var p = entry.product;
              return (
                '<div class="cart-item-row">' +
                  '<a href="#/product/' + esc(p.id) + '">' +
                    UI.renderImage(p.image, p.name, p.fallbackKey, p.flowerType, 'cart-item-img') +
                  '</a>' +
                  '<div>' +
                    '<span style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--soft-brown);">' + esc(p.category) + '</span>' +
                    '<h3 style="font-size:1.35rem;margin:2px 0 4px;"><a href="#/product/' + esc(p.id) + '">' + esc(p.name) + '</a></h3>' +
                    '<div style="font-size:0.9rem;color:var(--muted);margin-bottom:10px;">Unit price: ' + esc(S.formatINR(p.price)) + '</div>' +
                    '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">' +
                      '<div class="qty-selector">' +
                        '<button type="button" class="qty-btn" data-action="cart-dec" data-id="' + esc(p.id) + '" aria-label="Decrease quantity">&minus;</button>' +
                        '<span class="qty-val">' + entry.qty + '</span>' +
                        '<button type="button" class="qty-btn" data-action="cart-inc" data-id="' + esc(p.id) + '" aria-label="Increase quantity">+</button>' +
                      '</div>' +
                      '<button type="button" class="btn-ghost btn-sm" style="color:var(--danger);" data-action="cart-remove" data-id="' + esc(p.id) + '">Remove</button>' +
                    '</div>' +
                  '</div>' +
                  '<div class="cart-item-subtotal-col" style="text-align:right;">' +
                    '<div style="font-size:0.78rem;color:var(--muted);">Item Total</div>' +
                    '<strong style="font-size:1.1rem;color:var(--deep-green);">' + esc(S.formatINR(entry.lineTotal)) + '</strong>' +
                  '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +

          '<aside class="card-panel">' +
            '<h2 style="font-size:1.75rem;margin-bottom:18px;">Order Summary</h2>' +
            (remainingForFree > 0
              ? '<div class="alert alert-info" style="font-size:0.84rem;">Add <strong>' + esc(S.formatINR(remainingForFree)) + '</strong> more for complimentary atelier delivery.</div>'
              : '<div class="alert alert-success" style="font-size:0.84rem;">Your order qualifies for complimentary atelier delivery.</div>') +
            '<div class="summary-row"><span>Subtotal</span><span>' + esc(S.formatINR(subtotal)) + '</span></div>' +
            '<div class="summary-row"><span>Delivery Fee</span><span>' + (delivery === 0 ? 'Complimentary (₹0)' : esc(S.formatINR(delivery))) + '</span></div>' +
            '<div class="summary-row summary-total"><span>Total</span><span>' + esc(S.formatINR(total)) + '</span></div>' +
            '<div style="display:grid;gap:10px;margin-top:20px;">' +
              '<a href="#/checkout" class="btn btn-primary btn-block">Proceed to Checkout</a>' +
              '<a href="#/shop" class="btn btn-outline btn-block">Continue Shopping</a>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     6. WISHLIST PAGE
     ------------------------------------------------------------------------ */
  function renderWishlistPage(container) {
    var S = global.MaisonStore;
    var UI = global.MaisonUI;
    var esc = S.escapeHtml;
    var list = S.getWishlistProducts();

    if (list.length === 0) {
      container.innerHTML =
        '<section class="section"><div class="container">' +
          '<div class="empty-state">' +
            '<h1>Your Wishlist is Empty</h1>' +
            '<p>Tap the heart icon on any bouquet or arrangement to save your favorite Maison Bloom selections here.</p>' +
            '<a href="#/shop" class="btn btn-primary">Browse Flowers</a>' +
          '</div>' +
        '</div></section>';
      return;
    }

    container.innerHTML =
      '<section class="page-banner">' +
        '<div class="container">' +
          '<span class="eyebrow">Curated Favorites</span>' +
          '<h1>Saved Wishlist</h1>' +
          '<p class="section-subtitle">' + list.length + ' saved floral ' + (list.length === 1 ? 'arrangement' : 'arrangements') + '.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section-sm">' +
        '<div class="container">' +
          '<div class="products-grid">' +
            list.map(function (p) {
              return (
                '<article class="product-card">' +
                  '<div class="product-media">' +
                    '<a href="#/product/' + esc(p.id) + '">' +
                      UI.renderImage(p.image, p.name, p.fallbackKey, p.flowerType) +
                    '</a>' +
                  '</div>' +
                  '<div class="product-content">' +
                    '<div class="product-cat-row">' +
                      '<span class="product-category">' + esc(p.category) + '</span>' +
                      '<span class="availability-pill">' + (p.availableQty > 0 ? 'In Stock' : 'Sold Out') + '</span>' +
                    '</div>' +
                    '<h3 class="product-title"><a href="#/product/' + esc(p.id) + '">' + esc(p.name) + '</a></h3>' +
                    '<p class="product-desc">' + esc(p.shortDesc) + '</p>' +
                    '<div class="product-price-row">' +
                      '<span class="product-price">' + esc(S.formatINR(p.price)) + '</span>' +
                    '</div>' +
                    '<div class="product-card-actions">' +
                      '<button type="button" class="btn btn-primary btn-sm" data-action="wish-to-cart" data-id="' + esc(p.id) + '">Move to Cart</button>' +
                      '<button type="button" class="btn btn-outline btn-sm" data-action="wish-remove" data-id="' + esc(p.id) + '">Remove</button>' +
                    '</div>' +
                  '</div>' +
                '</article>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     7. CHECKOUT & DEMO PAYMENT PAGE
     ------------------------------------------------------------------------ */
  function renderCheckoutPage(container) {
    var S = global.MaisonStore;
    var D = global.MaisonData;
    var UI = global.MaisonUI;
    var esc = S.escapeHtml;
    var user = S.getCurrentUser();

    if (!user) {
      global.location.hash = '#/login?redirect=/checkout&reason=protected';
      return;
    }

    var items = S.getCartItems();
    if (items.length === 0) {
      container.innerHTML =
        '<section class="section"><div class="container">' +
          '<div class="empty-state">' +
            '<h1>Cannot Checkout with an Empty Bag</h1>' +
            '<p>Please add at least one floral arrangement to your shopping bag before proceeding to checkout.</p>' +
            '<a href="#/shop" class="btn btn-primary">Shop Flowers</a>' +
          '</div>' +
        '</div></section>';
      return;
    }

    var subtotal = S.getCartSubtotal();
    var delivery = S.getDeliveryFee(subtotal);
    var total = subtotal + delivery;
    var today = getTodayISO();
    var tomorrow = getTomorrowISO();

    container.innerHTML =
      '<section class="page-banner">' +
        '<div class="container">' +
          '<span class="eyebrow">Atelier Checkout · Demo Mode</span>' +
          '<h1>Delivery &amp; Payment</h1>' +
          '<p class="section-subtitle">Complete your delivery details below. Payment methods operate strictly in Frontend Demo Mode.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section-sm">' +
        '<div class="container checkout-layout">' +
          '<form id="checkout-form" class="card-panel" novalidate>' +
            '<div id="checkout-error-banner" class="alert alert-error" hidden></div>' +

            '<h2 style="font-size:1.75rem;margin-bottom:18px;">1. Recipient &amp; Delivery Details</h2>' +
            '<div class="form-grid">' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-name">Full Name *</label>' +
                '<input class="form-input" type="text" id="co-name" value="' + esc(user.name) + '" required />' +
                '<span class="field-error" id="err-co-name"></span>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-email">Email Address *</label>' +
                '<input class="form-input" type="email" id="co-email" value="' + esc(user.email) + '" required />' +
                '<span class="field-error" id="err-co-email"></span>' +
              '</div>' +
            '</div>' +

            '<div class="form-grid">' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-phone">Indian Mobile Number *</label>' +
                '<input class="form-input" type="tel" id="co-phone" placeholder="10-digit mobile (e.g., 9876543210)" required />' +
                '<span class="field-error" id="err-co-phone"></span>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-date">Preferred Delivery Date *</label>' +
                '<input class="form-input" type="date" id="co-date" min="' + today + '" value="' + tomorrow + '" required />' +
                '<span class="field-error" id="err-co-date"></span>' +
              '</div>' +
            '</div>' +

            '<div class="form-group">' +
              '<label class="form-label" for="co-address">Complete Delivery Address *</label>' +
              '<input class="form-input" type="text" id="co-address" placeholder="Apartment, street, building, landmark" required />' +
              '<span class="field-error" id="err-co-address"></span>' +
            '</div>' +

            '<div class="form-grid">' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-city">City *</label>' +
                '<input class="form-input" type="text" id="co-city" placeholder="e.g., Mumbai" required />' +
                '<span class="field-error" id="err-co-city"></span>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-state">State *</label>' +
                '<select class="form-select" id="co-state" required>' +
                  '<option value="">Select state</option>' +
                  D.INDIAN_STATES.map(function (st) {
                    return '<option value="' + esc(st) + '">' + esc(st) + '</option>';
                  }).join('') +
                '</select>' +
                '<span class="field-error" id="err-co-state"></span>' +
              '</div>' +
            '</div>' +

            '<div class="form-grid">' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-pin">PIN Code *</label>' +
                '<input class="form-input" type="text" id="co-pin" maxlength="6" placeholder="6-digit PIN (e.g., 400001)" required />' +
                '<span class="field-error" id="err-co-pin"></span>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-gift">Optional Gift Message</label>' +
                '<input class="form-input" type="text" id="co-gift" maxlength="200" placeholder="Handwritten note for enclosure card" />' +
              '</div>' +
            '</div>' +

            '<hr class="nav-divider" style="margin:26px 0;" />' +

            '<h2 style="font-size:1.75rem;margin-bottom:8px;">2. Payment Method</h2>' +
            '<div class="alert alert-info" style="font-size:0.82rem;">' +
              '<strong>DEMO PAYMENT NOTICE:</strong> UPI and Card options validate formats strictly for demonstration and <strong>do not</strong> process real payments or store sensitive card details. Production payments require a backend Razorpay/gateway integration.' +
            '</div>' +

            '<label class="payment-option selected" id="opt-cod">' +
              '<input type="radio" name="paymentMethod" value="COD" checked style="margin-top:4px;" />' +
              '<div>' +
                '<strong>Cash on Delivery (COD)</strong>' +
                '<div style="font-size:0.84rem;color:var(--muted);">Places a simulated Cash on Delivery order immediately.</div>' +
              '</div>' +
            '</label>' +

            '<label class="payment-option" id="opt-upi">' +
              '<input type="radio" name="paymentMethod" value="UPI" style="margin-top:4px;" />' +
              '<div>' +
                '<strong>UPI <span class="badge-tag badge-tag-blush" style="margin-left:6px;">DEMO ONLY</span></strong>' +
                '<div style="font-size:0.84rem;color:var(--muted);">Validates UPI ID format (e.g., ananya@okicici). Simulated confirmation only.</div>' +
              '</div>' +
            '</label>' +
            '<div class="payment-fields" id="upi-fields" hidden>' +
              '<label class="form-label" for="co-upi-id">Demo UPI ID *</label>' +
              '<input class="form-input" type="text" id="co-upi-id" placeholder="e.g., name@okicici" />' +
              '<span class="field-error" id="err-co-upi"></span>' +
            '</div>' +

            '<label class="payment-option" id="opt-card">' +
              '<input type="radio" name="paymentMethod" value="CARD" style="margin-top:4px;" />' +
              '<div>' +
                '<strong>Credit / Debit Card <span class="badge-tag badge-tag-blush" style="margin-left:6px;">DEMO ONLY</span></strong>' +
                '<div style="font-size:0.84rem;color:var(--muted);">Validates basic card format only. Never enter real card numbers.</div>' +
              '</div>' +
            '</label>' +
            '<div class="payment-fields" id="card-fields" hidden>' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-card-name">Cardholder Name (Demo Only) *</label>' +
                '<input class="form-input" type="text" id="co-card-name" placeholder="Name on card" />' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="co-card-num">Demo Card Number (16 digits) *</label>' +
                '<input class="form-input" type="text" id="co-card-num" maxlength="23" placeholder="4242 4242 4242 4242 (Demo)" />' +
              '</div>' +
              '<div class="form-grid">' +
                '<div class="form-group" style="margin-bottom:0;">' +
                  '<label class="form-label" for="co-card-exp">Expiry (MM/YY) *</label>' +
                  '<input class="form-input" type="text" id="co-card-exp" maxlength="5" placeholder="12/29" />' +
                '</div>' +
                '<div class="form-group" style="margin-bottom:0;">' +
                  '<label class="form-label" for="co-card-cvv">CVV (Demo Only) *</label>' +
                  '<input class="form-input" type="password" id="co-card-cvv" maxlength="4" placeholder="123" />' +
                '</div>' +
              '</div>' +
              '<span class="field-error" id="err-co-card" style="margin-top:8px;"></span>' +
            '</div>' +

            '<button type="submit" class="btn btn-primary btn-block" style="margin-top:14px;">Place Demo Order (' + esc(S.formatINR(total)) + ')</button>' +
          '</form>' +

          '<aside class="card-panel">' +
            '<h2 style="font-size:1.7rem;margin-bottom:18px;">Order Summary</h2>' +
            '<div style="display:grid;gap:14px;margin-bottom:18px;">' +
              items.map(function (entry) {
                var p = entry.product;
                return (
                  '<div style="display:flex;gap:12px;align-items:center;">' +
                    UI.renderImage(p.image, p.name, p.fallbackKey, p.flowerType, 'cart-item-img') +
                    '<div style="flex:1;min-width:0;">' +
                      '<div style="font-weight:600;color:var(--deep-green);font-size:0.94rem;">' + esc(p.name) + '</div>' +
                      '<div style="font-size:0.82rem;color:var(--muted);">Qty: ' + entry.qty + ' × ' + esc(S.formatINR(p.price)) + '</div>' +
                    '</div>' +
                    '<strong>' + esc(S.formatINR(entry.lineTotal)) + '</strong>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
            '<div class="summary-row"><span>Subtotal</span><span>' + esc(S.formatINR(subtotal)) + '</span></div>' +
            '<div class="summary-row"><span>Atelier Delivery</span><span>' + (delivery === 0 ? 'Complimentary' : esc(S.formatINR(delivery))) + '</span></div>' +
            '<div class="summary-row summary-total"><span>Total Payable (Demo)</span><span>' + esc(S.formatINR(total)) + '</span></div>' +
          '</aside>' +
        '</div>' +
      '</section>';

    var form = document.getElementById('checkout-form');
    var upiFields = document.getElementById('upi-fields');
    var cardFields = document.getElementById('card-fields');
    var cardNumInput = document.getElementById('co-card-num');
    var cardExpInput = document.getElementById('co-card-exp');

    function syncPaymentUI() {
      var selected = form.querySelector('input[name="paymentMethod"]:checked').value;
      document.getElementById('opt-cod').classList.toggle('selected', selected === 'COD');
      document.getElementById('opt-upi').classList.toggle('selected', selected === 'UPI');
      document.getElementById('opt-card').classList.toggle('selected', selected === 'CARD');
      upiFields.hidden = selected !== 'UPI';
      cardFields.hidden = selected !== 'CARD';
    }

    Array.prototype.forEach.call(form.querySelectorAll('input[name="paymentMethod"]'), function (radio) {
      radio.addEventListener('change', syncPaymentUI);
    });

    cardNumInput.addEventListener('input', function () {
      var digits = cardNumInput.value.replace(/\D/g, '').slice(0, 19);
      cardNumInput.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    });
    cardExpInput.addEventListener('input', function () {
      var digits = cardExpInput.value.replace(/\D/g, '').slice(0, 4);
      if (digits.length >= 3) {
        cardExpInput.value = digits.slice(0, 2) + '/' + digits.slice(2);
      } else {
        cardExpInput.value = digits;
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errIds = ['err-co-name', 'err-co-email', 'err-co-phone', 'err-co-date', 'err-co-address', 'err-co-city', 'err-co-state', 'err-co-pin', 'err-co-upi', 'err-co-card'];
      errIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = '';
      });
      var banner = document.getElementById('checkout-error-banner');
      banner.hidden = true;

      var name = document.getElementById('co-name').value.trim();
      var email = document.getElementById('co-email').value.trim();
      var phone = document.getElementById('co-phone').value.trim();
      var deliveryDate = document.getElementById('co-date').value;
      var address = document.getElementById('co-address').value.trim();
      var city = document.getElementById('co-city').value.trim();
      var state = document.getElementById('co-state').value;
      var pinCode = document.getElementById('co-pin').value.trim();
      var giftMessage = document.getElementById('co-gift').value.trim();
      var paymentMethod = form.querySelector('input[name="paymentMethod"]:checked').value;
      var upiId = document.getElementById('co-upi-id').value.trim();
      var cardName = document.getElementById('co-card-name').value.trim();
      var cardNumber = document.getElementById('co-card-num').value.trim();
      var cardExp = document.getElementById('co-card-exp').value.trim();
      var cardCvv = document.getElementById('co-card-cvv').value.trim();

      var hasError = false;
      function setErr(id, msg) {
        document.getElementById(id).textContent = msg;
        hasError = true;
      }

      if (name.length < 2) setErr('err-co-name', 'Please enter recipient full name.');
      if (!S.isValidEmail(email)) setErr('err-co-email', 'Please enter a valid email address.');
      if (!S.isValidIndianPhone(phone)) setErr('err-co-phone', 'Enter a valid 10-digit Indian mobile number (starting with 6–9).');
      if (!deliveryDate || deliveryDate < today) setErr('err-co-date', 'Please choose today or a future delivery date.');
      if (address.length < 8) setErr('err-co-address', 'Please enter complete street/apartment address.');
      if (city.length < 2) setErr('err-co-city', 'Please enter delivery city.');
      if (!state) setErr('err-co-state', 'Please select a state.');
      if (!S.isValidPinCode(pinCode)) setErr('err-co-pin', 'Enter a valid 6-digit Indian PIN code.');

      if (paymentMethod === 'UPI' && !S.isValidUpiId(upiId)) {
        setErr('err-co-upi', 'Enter a valid UPI ID format (e.g., ananya@okicici).');
      }
      if (paymentMethod === 'CARD') {
        var cardErr = S.validateCardFormat(cardNumber, cardExp, cardCvv, cardName);
        if (cardErr) setErr('err-co-card', cardErr);
      }

      if (hasError) {
        banner.textContent = 'Please review and correct the highlighted fields below.';
        banner.hidden = false;
        return;
      }

      var result = S.placeDemoOrder({
        name: name,
        email: email,
        phone: phone,
        deliveryDate: deliveryDate,
        address: address,
        city: city,
        state: state,
        pinCode: pinCode,
        giftMessage: giftMessage,
        paymentMethod: paymentMethod,
        upiId: upiId,
        cardNumber: cardNumber
      });

      if (!result.ok) {
        banner.textContent = result.error;
        banner.hidden = false;
        return;
      }

      UI.showToast('Demo order ' + result.order.orderId + ' confirmed!');
      global.location.hash = '#/order/' + encodeURIComponent(result.order.orderId);
    });
  }

  /* ------------------------------------------------------------------------
     8. ORDER CONFIRMATION & ORDER HISTORY PAGES
     ------------------------------------------------------------------------ */
  function renderOrderConfirmationPage(container, orderId) {
    var S = global.MaisonStore;
    var UI = global.MaisonUI;
    var esc = S.escapeHtml;
    var user = S.getCurrentUser();

    if (!user) {
      global.location.hash = '#/login?redirect=' + encodeURIComponent('/order/' + orderId) + '&reason=protected';
      return;
    }

    var order = S.getOrderById(orderId);
    if (!order) {
      container.innerHTML =
        '<section class="section"><div class="container">' +
          '<div class="empty-state">' +
            '<h1>Order Not Found</h1>' +
            '<p>We could not find order "' + esc(orderId) + '" for your account.</p>' +
            '<a href="#/orders" class="btn btn-primary">View Order History</a>' +
          '</div>' +
        '</div></section>';
      return;
    }

    container.innerHTML =
      '<section class="section-sm">' +
        '<div class="container" style="max-width:920px;">' +
          '<div class="alert alert-success" style="margin-bottom:24px;">' +
            '<strong>Demo Order Confirmation:</strong> Thank you, ' + esc(order.customer.name) + '. Your simulated Maison Bloom order has been recorded locally. No real payment was charged.' +
          '</div>' +

          '<div class="card-panel">' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;padding-bottom:20px;border-bottom:1px solid var(--border);margin-bottom:24px;">' +
              '<div>' +
                '<span class="eyebrow">Order Reference</span>' +
                '<h1 style="font-size:2.2rem;margin:0;">' + esc(order.orderId) + '</h1>' +
                '<p style="color:var(--muted);font-size:0.86rem;margin:4px 0 0;">Placed on ' + esc(new Date(order.createdAt).toLocaleString('en-IN')) + '</p>' +
              '</div>' +
              '<div style="text-align:right;">' +
                '<span class="badge-tag badge-tag-sage">' + esc(order.status) + '</span>' +
                '<div style="font-size:1.4rem;font-weight:600;color:var(--deep-green);margin-top:8px;">' + esc(S.formatINR(order.total)) + '</div>' +
              '</div>' +
            '</div>' +

            '<div class="form-grid" style="margin-bottom:28px;">' +
              '<div>' +
                '<h3 style="font-size:1.25rem;margin-bottom:8px;">Customer &amp; Delivery</h3>' +
                '<p style="margin:0;font-size:0.9rem;line-height:1.7;">' +
                  '<strong>' + esc(order.customer.name) + '</strong><br/>' +
                  esc(order.customer.email) + ' · ' + esc(order.customer.phone) + '<br/>' +
                  esc(order.customer.address) + '<br/>' +
                  esc(order.customer.city) + ', ' + esc(order.customer.state) + ' – ' + esc(order.customer.pinCode) + '<br/>' +
                  '<strong>Scheduled Delivery:</strong> ' + esc(order.customer.deliveryDate) +
                '</p>' +
              '</div>' +
              '<div>' +
                '<h3 style="font-size:1.25rem;margin-bottom:8px;">Payment &amp; Enclosure Note</h3>' +
                '<p style="margin:0;font-size:0.9rem;line-height:1.7;">' +
                  '<strong>Method:</strong> ' + esc(order.paymentSummary) + '<br/>' +
                  '<strong>Gift Note:</strong> ' + (order.customer.giftMessage ? '“' + esc(order.customer.giftMessage) + '”' : 'None added') +
                '</p>' +
              '</div>' +
            '</div>' +

            '<h3 style="font-size:1.3rem;margin-bottom:12px;">Ordered Arrangements</h3>' +
            order.items.map(function (item) {
              return (
                '<div class="cart-item-row">' +
                  UI.renderImage(item.image, item.name, item.fallbackKey, item.name, 'cart-item-img') +
                  '<div>' +
                    '<strong style="font-size:1rem;color:var(--deep-green);">' + esc(item.name) + '</strong>' +
                    '<div style="font-size:0.86rem;color:var(--muted);">Qty: ' + item.qty + ' × ' + esc(S.formatINR(item.unitPrice)) + '</div>' +
                  '</div>' +
                  '<strong>' + esc(S.formatINR(item.lineTotal)) + '</strong>' +
                '</div>'
              );
            }).join('') +

            '<div style="max-width:340px;margin-left:auto;margin-top:20px;">' +
              '<div class="summary-row"><span>Subtotal</span><span>' + esc(S.formatINR(order.subtotal)) + '</span></div>' +
              '<div class="summary-row"><span>Delivery Fee</span><span>' + (order.deliveryFee === 0 ? 'Complimentary' : esc(S.formatINR(order.deliveryFee))) + '</span></div>' +
              '<div class="summary-row summary-total"><span>Total</span><span>' + esc(S.formatINR(order.total)) + '</span></div>' +
            '</div>' +

            '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:28px;">' +
              '<a href="#/orders" class="btn btn-primary">View Order History</a>' +
              '<a href="#/shop" class="btn btn-outline">Continue Shopping</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function renderOrdersPage(container) {
    var S = global.MaisonStore;
    var UI = global.MaisonUI;
    var esc = S.escapeHtml;
    var user = S.getCurrentUser();

    if (!user) {
      global.location.hash = '#/login?redirect=/orders&reason=protected';
      return;
    }

    var orders = S.getOrdersForCurrentUser();

    container.innerHTML =
      '<section class="page-banner">' +
        '<div class="container">' +
          '<span class="eyebrow">Client Account</span>' +
          '<h1>Order History</h1>' +
          '<p class="section-subtitle">Signed in as ' + esc(user.name) + ' (' + esc(user.email) + ')</p>' +
        '</div>' +
      '</section>' +
      '<section class="section-sm">' +
        '<div class="container" style="max-width:960px;">' +
          (orders.length === 0
            ? '<div class="empty-state">' +
                '<h2>No Orders Yet</h2>' +
                '<p>Once you complete a demo checkout, your order references and itemized receipts will appear here.</p>' +
                '<a href="#/shop" class="btn btn-primary">Explore Bouquets</a>' +
              '</div>'
            : orders.map(function (order) {
                return (
                  '<article class="order-card">' +
                    '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--border);margin-bottom:14px;">' +
                      '<div>' +
                        '<strong style="font-size:1.1rem;color:var(--deep-green);">' + esc(order.orderId) + '</strong>' +
                        '<div style="font-size:0.82rem;color:var(--muted);">' + esc(new Date(order.createdAt).toLocaleString('en-IN')) + ' · ' + esc(order.paymentSummary) + '</div>' +
                      '</div>' +
                      '<div style="display:flex;align-items:center;gap:12px;">' +
                        '<span class="badge-tag badge-tag-sage">' + esc(order.status) + '</span>' +
                        '<strong style="font-size:1.1rem;">' + esc(S.formatINR(order.total)) + '</strong>' +
                      '</div>' +
                    '</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;">' +
                      '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">' +
                        order.items.map(function (it) {
                          return (
                            '<div style="display:inline-flex;align-items:center;gap:8px;background:var(--cream);padding:6px 10px;border-radius:var(--radius-sm);border:1px solid var(--border);">' +
                              UI.renderImage(it.image, it.name, it.fallbackKey, it.name, 'order-chip-img') +
                              '<span style="font-size:0.84rem;">' + esc(it.name) + ' &times; ' + it.qty + '</span>' +
                            '</div>'
                          );
                        }).join('') +
                      '</div>' +
                      '<a href="#/order/' + esc(order.orderId) + '" class="btn btn-outline btn-sm">View Receipt</a>' +
                    '</div>' +
                  '</article>'
                );
              }).join('')) +
        '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     9. ABOUT US & CONTACT PAGES
     ------------------------------------------------------------------------ */
  function renderAboutPage(container) {
    var UI = global.MaisonUI;
    container.innerHTML =
      '<section class="page-banner">' +
        '<div class="container">' +
          '<span class="eyebrow">The Maison</span>' +
          '<h1>About Maison Bloom</h1>' +
          '<p class="section-subtitle">Where quiet European floral artistry meets thoughtful Indian gifting.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="about-grid">' +
            '<div class="about-image-frame">' +
              UI.renderImage('assets/images/about-atelier.jpg', 'Maison Bloom floral workbench with shears and silk ribbons', 'luxury-arrangement', 'Maison Bloom Atelier') +
            '</div>' +
            '<div>' +
              '<span class="eyebrow">Our Philosophy</span>' +
              '<h2 class="section-title">Crafted with Patience, Silk &amp; Seasonal Form</h2>' +
              '<p style="color:var(--muted);line-height:1.75;margin-bottom:16px;">' +
                'Maison Bloom was born from a simple belief: flowers should feel personal, architectural, and unhurried. Rather than crowded filler stems, our florists compose with breathing room—pairing heirloom garden roses, Dutch tulips, and cascading orchids in muted European palettes.' +
              '</p>' +
              '<p style="color:var(--muted);line-height:1.75;margin-bottom:26px;">' +
                'Every bouquet is conditioned overnight in mineral water, wrapped in tactile Belgian linen or seated inside keepsake velvet hatboxes, and accompanied by a handwritten cotton enclosure card so your gesture arrives intact and unforgettable.' +
              '</p>' +
              '<a href="#/shop" class="btn btn-primary">Explore the Collection</a>' +
            '</div>' +
          '</div>' +

          '<div class="pillars-grid">' +
            '<div class="pillar-card"><span class="eyebrow">01 · Sourcing</span><h3>Market-Fresh Harvest</h3><p style="font-size:0.88rem;color:var(--muted);margin:0;">Direct morning selection from heritage growers and sustainable botanical farms.</p></div>' +
            '<div class="pillar-card"><span class="eyebrow">02 · Design</span><h3>Parisian Restraint</h3><p style="font-size:0.88rem;color:var(--muted);margin:0;">Organic asymmetry, balanced foliage, and refined blush, ivory, and sage palettes.</p></div>' +
            '<div class="pillar-card"><span class="eyebrow">03 · Gifting</span><h3>Keepsake Vessels</h3><p style="font-size:0.88rem;color:var(--muted);margin:0;">Ribbed apothecary glass, matte stoneware, linen wraps, and pure silk ribbons.</p></div>' +
            '<div class="pillar-card"><span class="eyebrow">04 · Care</span><h3>Chilled Express</h3><p style="font-size:0.88rem;color:var(--muted);margin:0;">Temperature-mindful courier handling to preserve dewy petals from studio to doorstep.</p></div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function renderContactPage(container) {
    var S = global.MaisonStore;
    container.innerHTML =
      '<section class="page-banner">' +
        '<div class="container">' +
          '<span class="eyebrow">Atelier Concierge</span>' +
          '<h1>Contact Us</h1>' +
          '<p class="section-subtitle">Questions about bespoke floral styling, gifting dates, or corporate tablescapes? Write to our demo concierge.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section">' +
        '<div class="container contact-grid" style="align-items:start;">' +
          '<div class="card-panel">' +
            '<h2 style="font-size:1.85rem;margin-bottom:14px;">Send an Atelier Note</h2>' +
            '<div id="contact-feedback" class="alert" hidden></div>' +
            '<form id="contact-form" novalidate>' +
              '<div class="form-group">' +
                '<label class="form-label" for="ct-name">Your Name *</label>' +
                '<input class="form-input" type="text" id="ct-name" placeholder="Your full name" required />' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="ct-email">Email Address *</label>' +
                '<input class="form-input" type="email" id="ct-email" placeholder="you@example.com" required />' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="ct-subject">Subject *</label>' +
                '<input class="form-input" type="text" id="ct-subject" placeholder="Bespoke bouquet, event styling, or order question" required />' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="ct-message">Message *</label>' +
                '<textarea class="form-textarea" id="ct-message" rows="4" placeholder="Tell us about your occasion or request..." required></textarea>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-block">Send Message (Demo)</button>' +
            '</form>' +
          '</div>' +

          '<div class="card-panel" style="background:var(--white);">' +
            '<span class="eyebrow">Demo Boutique Information</span>' +
            '<h2 style="font-size:1.85rem;margin-bottom:14px;">Atelier Details</h2>' +
            '<div class="alert alert-info" style="font-size:0.84rem;">' +
              '<strong>Demo Contact Notice:</strong> Contact details below are sample demonstration details for the Maison Bloom frontend project.' +
            '</div>' +
            '<div style="display:grid;gap:16px;font-size:0.95rem;">' +
              '<div><strong>Demo Email:</strong><br/><a href="mailto:concierge@maisonbloom.demo" style="text-decoration:underline;">concierge@maisonbloom.demo</a></div>' +
              '<div><strong>Demo Telephone:</strong><br/>+91 22 4000 0199 (Demo Line)</div>' +
              '<div><strong>Business Hours:</strong><br/>Monday – Sunday · 8:00 AM – 9:00 PM IST</div>' +
              '<div><strong>Demo Showroom:</strong><br/>14 Pavilion Lane, Kala Ghoda, Mumbai 400001 (Demo Address)</div>' +
              '<div><strong>Social Channels (Demo Links):</strong><br/>' +
                '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">' +
                  '<a href="#/contact" class="btn btn-outline btn-sm" data-demo-social="Instagram">Instagram @maisonbloom.demo</a>' +
                  '<a href="#/contact" class="btn btn-outline btn-sm" data-demo-social="Pinterest">Pinterest @maisonbloom.demo</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var form = document.getElementById('contact-form');
    var fb = document.getElementById('contact-feedback');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('ct-name').value.trim();
      var email = document.getElementById('ct-email').value.trim();
      var subject = document.getElementById('ct-subject').value.trim();
      var message = document.getElementById('ct-message').value.trim();

      if (name.length < 2 || !S.isValidEmail(email) || subject.length < 3 || message.length < 10) {
        fb.className = 'alert alert-error';
        fb.textContent = 'Please complete all fields with a valid email and message (at least 10 characters).';
        fb.hidden = false;
        return;
      }

      S.submitContactInquiry({ name: name, email: email, subject: subject, message: message });
      fb.className = 'alert alert-success';
      fb.textContent = 'Thank you, ' + name + '. Your demo inquiry has been recorded locally.';
      fb.hidden = false;
      form.reset();
      global.MaisonUI.showToast('Inquiry received (Demo).');
    });

    Array.prototype.forEach.call(container.querySelectorAll('[data-demo-social]'), function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        global.MaisonUI.showToast(btn.dataset.demoSocial + ' profile is a placeholder in Demo Mode.');
      });
    });
  }

  global.MaisonPages = {
    renderHomePage: renderHomePage,
    renderCategoriesPage: renderCategoriesPage,
    renderShopPage: renderShopPage,
    renderProductDetailPage: renderProductDetailPage,
    renderLoginPage: renderLoginPage,
    renderSignupPage: renderSignupPage,
    renderCartPage: renderCartPage,
    renderWishlistPage: renderWishlistPage,
    renderCheckoutPage: renderCheckoutPage,
    renderOrderConfirmationPage: renderOrderConfirmationPage,
    renderOrdersPage: renderOrdersPage,
    renderAboutPage: renderAboutPage,
    renderContactPage: renderContactPage
  };
})(window);
