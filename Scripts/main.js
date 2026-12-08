/**
 * ============================================================================
 * AN NHIÊN TRÀ & ĐẶC SẢN - SCRIPT ĐIỀU KHIỂN GIAO DIỆN & CÁC TRANG (UTF-8)
 * Xử lý menu responsive, tìm kiếm, lọc sản phẩm, giỏ hàng, thanh toán, blog & media
 * ============================================================================
 */

(function () {
  const DATA = window.AN_NHIEN_DATA;
  const CART = window.AnNhienCart;

  /** Các icon SVG dùng chung để giao diện sắc nét cả khi offline */
  const ICONS = {
    heart:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    eye:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    cart:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    trash:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>'
  };

  function getParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key) || '';
  }

  /** Tạo HTML thẻ sản phẩm chuẩn bố cục Ogani */
  function renderProductCard(product, showDiscountBadge = true) {
    const wished = CART.isWishlisted(product.id);
    const badgeHtml =
      showDiscountBadge && product.discountPercent > 0
        ? '<span class="product-badge">-' + product.discountPercent + '%</span>'
        : product.isNew
          ? '<span class="product-badge product-badge--new">Mới</span>'
          : '';

    const oldPriceHtml = product.oldPrice ? '<del>' + CART.formatVND(product.oldPrice) + '</del>' : '';

    return (
      '<article class="product-card" data-id="' + product.id + '">' +
        '<div class="product-card__pic">' +
          badgeHtml +
          '<a href="product-details.html?id=' + product.id + '">' +
            '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">' +
          '</a>' +
          '<div class="product-card__actions">' +
            '<button type="button" class="icon-action-btn js-toggle-wishlist ' + (wished ? 'is-wishlisted' : '') + '" data-id="' + product.id + '" title="Yêu thích">' + ICONS.heart + '</button>' +
            '<a class="icon-action-btn" href="product-details.html?id=' + product.id + '" title="Xem chi tiết">' + ICONS.eye + '</a>' +
            '<button type="button" class="icon-action-btn js-add-cart" data-id="' + product.id + '" title="Thêm vào giỏ hàng">' + ICONS.cart + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="product-card__body">' +
          '<div>' +
            '<div class="product-card__cat">' + product.categoryLabel + '</div>' +
            '<h6 class="product-card__title"><a href="product-details.html?id=' + product.id + '">' + product.name + '</a></h6>' +
          '</div>' +
          '<div>' +
            '<div class="product-card__price">' + CART.formatVND(product.price) + oldPriceHtml + '</div>' +
            '<button type="button" class="outline-btn product-card__mobile-add js-add-cart" data-id="' + product.id + '">+ Thêm vào giỏ</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /** Tạo HTML thẻ bài viết blog */
  function renderBlogCard(post) {
    return (
      '<article class="blog-card">' +
        '<div class="blog-card__pic">' +
          '<a href="blog-details.html?id=' + post.id + '">' +
            '<img src="' + post.image + '" alt="' + post.title + '" loading="lazy">' +
          '</a>' +
        '</div>' +
        '<div class="blog-card__body">' +
          '<div class="blog-meta">' +
            '<span>📅 ' + post.date + '</span>' +
            '<span>💬 ' + post.commentsCount + ' bình luận</span>' +
          '</div>' +
          '<h5><a href="blog-details.html?id=' + post.id + '">' + post.title + '</a></h5>' +
          '<p>' + post.excerpt + '</p>' +
          '<a class="blog-read-more" href="blog-details.html?id=' + post.id + '">Đọc tiếp →</a>' +
        '</div>' +
      '</article>'
    );
  }

  /* ========================================================================
     1. KHỞI TẠO DÙNG CHUNG (HEADER, MENU MOBILE, NHẠC NỀN, SEARCH, FOOTER)
     ======================================================================== */
  function initSharedUI() {
    CART.updateHeaderBadges();

    // Mở / đóng menu mobile
    const openBtn = document.querySelector('.humberger__open');
    const drawer = document.querySelector('.humberger__menu__wrapper');
    const overlay = document.querySelector('.humberger__menu__overlay');
    const closeBtn = document.querySelector('.mobile-drawer-close');

    function closeDrawer() {
      if (drawer) drawer.classList.remove('show');
      if (overlay) overlay.classList.remove('active');
    }

    if (openBtn && drawer && overlay) {
      openBtn.addEventListener('click', () => {
        drawer.classList.add('show');
        overlay.classList.add('active');
      });
      overlay.addEventListener('click', closeDrawer);
      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    }

    // Xổ xuống danh mục ở khu vực Hero
    const catToggle = document.querySelector('.hero__categories__all');
    const catBox = document.querySelector('.hero__categories');
    if (catToggle && catBox) {
      catToggle.addEventListener('click', () => {
        catBox.classList.toggle('is-open');
      });
    }

    // Thanh tìm kiếm Hero
    document.querySelectorAll('.js-hero-search-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="text"]');
        const select = form.querySelector('select');
        const q = input ? input.value.trim() : '';
        const cat = select ? select.value : '';
        const params = new URLSearchParams();
        if (q) params.set('q', q);
        if (cat) params.set('cat', cat);
        window.location.href = 'shop.html' + (params.toString() ? '?' + params.toString() : '');
      });
    });

    // Nút bật/tắt nhạc nền thiền trà đạo (Sounds/tea-garden-ambient.mp3)
    const ambientButtons = document.querySelectorAll('.js-ambient-toggle');
    let ambientAudio = document.getElementById('an-nhien-ambient-audio');
    if (!ambientAudio) {
      ambientAudio = new Audio('Sounds/tea-garden-ambient.mp3');
      ambientAudio.loop = true;
      ambientAudio.volume = 0.25;
    }

    function syncAmbientUI(isPlaying) {
      ambientButtons.forEach((btn) => {
        btn.classList.toggle('is-playing', isPlaying);
        const label = btn.querySelector('.js-ambient-label');
        if (label) {
          label.textContent = isPlaying ? 'Đang phát nhạc trà' : 'Nhạc nền: Tắt';
        }
      });
    }

    ambientAudio.addEventListener('play', () => syncAmbientUI(true));
    ambientAudio.addEventListener('pause', () => syncAmbientUI(false));

    ambientButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ambientAudio.paused) {
          const p = ambientAudio.play();
          if (p && p.then) {
            p.then(() => {
              CART.showToast('Đang phát nhạc nền trà đạo thư giãn');
            }).catch(() => {
              CART.showToast('Vui lòng nhấn lại để trình duyệt cho phép phát âm thanh');
            });
          }
        } else {
          ambientAudio.pause();
          CART.showToast('Đã tạm dừng nhạc nền');
        }
      });
    });

    // Form đăng ký nhận bản tin ở Footer
    document.querySelectorAll('.js-newsletter-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput ? emailInput.value.trim() : '';
        if (!email || !email.includes('@')) {
          CART.showToast('Vui lòng nhập địa chỉ email hợp lệ');
          return;
        }
        emailInput.value = '';
        CART.showToast('Cảm ơn bạn đã đăng ký nhận ưu đãi từ An Nhiên!');
      });
    });

    // Lắng nghe click toàn cục cho nút Thêm vào giỏ & Yêu thích
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.js-add-cart');
      if (addBtn) {
        const pid = addBtn.getAttribute('data-id');
        if (pid) CART.addToCart(pid, 1);
      }

      const wishBtn = e.target.closest('.js-toggle-wishlist');
      if (wishBtn) {
        const pid = wishBtn.getAttribute('data-id');
        if (pid) {
          const active = CART.toggleWishlist(pid);
          document.querySelectorAll('.js-toggle-wishlist[data-id="' + pid + '"]').forEach((b) => {
            b.classList.toggle('is-wishlisted', active);
          });
        }
      }
    });
  }

  /* ========================================================================
     2. TRANG CHỦ (index.html)
     ======================================================================== */
  function initHomePage() {
    const featuredGrid = document.getElementById('home-featured-grid');
    if (!featuredGrid) return;

    // Slider danh mục nổi bật
    const catTrack = document.getElementById('home-categories-track');
    if (catTrack) {
      catTrack.innerHTML = DATA.categories
        .map(
          (c) =>
            '<div class="categories__item">' +
              '<img src="' + c.image + '" alt="' + c.name + '">' +
              '<h5><a href="shop.html?cat=' + c.id + '">' + c.shortName + '</a></h5>' +
            '</div>'
        )
        .join('');

      const prevCat = document.getElementById('cat-prev-btn');
      const nextCat = document.getElementById('cat-next-btn');
      if (prevCat) prevCat.addEventListener('click', () => catTrack.scrollBy({ left: -320, behavior: 'smooth' }));
      if (nextCat) nextCat.addEventListener('click', () => catTrack.scrollBy({ left: 320, behavior: 'smooth' }));
    }

    // Lưới sản phẩm nổi bật + Bộ lọc theo danh mục
    function renderFeatured(filterCat) {
      const list = DATA.products.filter((p) => {
        if (filterCat === '*') return p.isFeatured;
        return p.category === filterCat;
      });
      featuredGrid.innerHTML = list.slice(0, 8).map((p) => renderProductCard(p, true)).join('');
    }
    renderFeatured('*');

    document.querySelectorAll('.featured__controls .filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.featured__controls .filter-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        renderFeatured(tab.getAttribute('data-filter') || '*');
      });
    });

    // Khối 3 cột: Sản phẩm mới / Đánh giá cao / Bán chạy
    function setupShowcaseColumn(containerId, items, prevId, nextId) {
      const el = document.getElementById(containerId);
      if (!el || !items.length) return;
      let page = 0;
      const pageSize = 3;
      const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

      function draw() {
        const slice = items.slice(page * pageSize, page * pageSize + pageSize);
        el.innerHTML = slice
          .map(
            (p) =>
              '<a class="mini-product-item" href="product-details.html?id=' + p.id + '">' +
                '<div class="mini-product-item__pic"><img src="' + p.image + '" alt="' + p.name + '" loading="lazy"></div>' +
                '<div class="mini-product-item__text">' +
                  '<h6>' + p.name + '</h6>' +
                  '<span>' + CART.formatVND(p.price) + '</span>' +
                '</div>' +
              '</a>'
          )
          .join('');
      }
      draw();

      const prevBtn = document.getElementById(prevId);
      const nextBtn = document.getElementById(nextId);
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          page = (page - 1 + totalPages) % totalPages;
          draw();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          page = (page + 1) % totalPages;
          draw();
        });
      }
    }

    setupShowcaseColumn(
      'showcase-new',
      DATA.products.filter((p) => p.isNew || p.discountPercent > 0).slice(0, 6),
      'new-prev',
      'new-next'
    );
    setupShowcaseColumn(
      'showcase-top',
      DATA.products.filter((p) => p.isTopRated).slice(0, 6),
      'top-prev',
      'top-next'
    );
    setupShowcaseColumn(
      'showcase-best',
      DATA.products.filter((p) => p.isBestSeller).slice(0, 6),
      'best-prev',
      'best-next'
    );

    // 3 bài viết Blog trang chủ
    const homeBlogGrid = document.getElementById('home-blog-grid');
    if (homeBlogGrid) {
      homeBlogGrid.innerHTML = DATA.blogs.slice(0, 3).map(renderBlogCard).join('');
    }
  }

  /* ========================================================================
     3. TRANG CỬA HÀNG (shop.html)
     ======================================================================== */
  function initShopPage() {
    const grid = document.getElementById('shop-product-grid');
    if (!grid) return;

    const state = {
      cat: getParam('cat') || 'all',
      q: getParam('q') || '',
      tag: '',
      maxPrice: 700000,
      sort: 'default',
      page: 1,
      perPage: 6
    };

    const searchInput = document.getElementById('shop-search-input');
    const sortSelect = document.getElementById('shop-sort-select');
    const priceRange = document.getElementById('shop-price-range');
    const priceLabel = document.getElementById('shop-price-label');
    const catList = document.getElementById('shop-category-list');
    const tagBox = document.getElementById('shop-tag-cloud');
    const discountGrid = document.getElementById('shop-discount-grid');
    const latestMini = document.getElementById('shop-latest-mini');
    const countLabel = document.getElementById('shop-result-count');
    const paginationEl = document.getElementById('shop-pagination');

    if (searchInput && state.q) searchInput.value = state.q;

    // Render khối giảm giá
    if (discountGrid) {
      const discounted = DATA.products.filter((p) => p.discountPercent > 0).slice(0, 3);
      discountGrid.innerHTML = discounted.map((p) => renderProductCard(p, true)).join('');
    }

    // Render danh mục sidebar
    if (catList) {
      const items = [{ id: 'all', name: 'Tất cả sản phẩm', count: DATA.products.length }].concat(
        DATA.categories.map((c) => ({
          id: c.id,
          name: c.name,
          count: DATA.products.filter((p) => p.category === c.id).length
        }))
      );
      catList.innerHTML = items
        .map(
          (c) =>
            '<li><button type="button" class="sidebar-cat-btn ' +
            (state.cat === c.id ? 'active' : '') +
            '" data-cat="' + c.id + '"><span>' + c.name + '</span><span>(' + c.count + ')</span></button></li>'
        )
        .join('');

      catList.addEventListener('click', (e) => {
        const btn = e.target.closest('.sidebar-cat-btn');
        if (!btn) return;
        state.cat = btn.getAttribute('data-cat');
        state.page = 1;
        catList.querySelectorAll('.sidebar-cat-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilters();
      });
    }

    // Render Tags sidebar
    if (tagBox) {
      const allTags = ['Tất cả', 'Hữu cơ', 'Trà sen', 'Đà Lạt', 'Kombucha', 'Mật ong', 'Quà Tết'];
      tagBox.innerHTML = allTags
        .map(
          (t) =>
            '<button type="button" class="tag-chip ' + (t === 'Tất cả' ? 'active' : '') + '" data-tag="' + (t === 'Tất cả' ? '' : t) + '">' + t + '</button>'
        )
        .join('');
      tagBox.addEventListener('click', (e) => {
        const chip = e.target.closest('.tag-chip');
        if (!chip) return;
        state.tag = chip.getAttribute('data-tag');
        state.page = 1;
        tagBox.querySelectorAll('.tag-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        applyFilters();
      });
    }

    // Sản phẩm mới bên sidebar
    if (latestMini) {
      latestMini.innerHTML = DATA.products
        .slice(0, 3)
        .map(
          (p) =>
            '<a class="mini-product-item" href="product-details.html?id=' + p.id + '">' +
              '<div class="mini-product-item__pic"><img src="' + p.image + '" alt="' + p.name + '"></div>' +
              '<div class="mini-product-item__text"><h6>' + p.name + '</h6><span>' + CART.formatVND(p.price) + '</span></div>' +
            '</a>'
        )
        .join('');
    }

    if (priceRange && priceLabel) {
      priceRange.addEventListener('input', () => {
        state.maxPrice = Number(priceRange.value);
        state.page = 1;
        priceLabel.textContent = 'Tối đa ' + CART.formatVND(state.maxPrice);
        applyFilters();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.q = searchInput.value.trim();
        state.page = 1;
        applyFilters();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        state.page = 1;
        applyFilters();
      });
    }

    function applyFilters() {
      const qLower = state.q.toLowerCase();
      let filtered = DATA.products.filter((p) => {
        if (state.cat !== 'all' && p.category !== state.cat) return false;
        if (p.price > state.maxPrice) return false;
        if (state.tag && !p.tags.some((tg) => tg.toLowerCase().includes(state.tag.toLowerCase()))) return false;
        if (qLower) {
          const hay = (p.name + ' ' + p.categoryLabel + ' ' + p.origin + ' ' + p.shortDesc).toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      else if (state.sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      else if (state.sort === 'name-asc') filtered.sort((a, b) => a.name.localeCompare(b.name, 'vi'));

      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / state.perPage));
      if (state.page > totalPages) state.page = totalPages;

      const slice = filtered.slice((state.page - 1) * state.perPage, state.page * state.perPage);
      if (countLabel) countLabel.textContent = 'Tìm thấy ' + total + ' sản phẩm';

      if (slice.length === 0) {
        grid.innerHTML =
          '<div style="grid-column: 1 / -1; text-align:center; padding:40px; border:1px dashed var(--border); border-radius:12px;">' +
            '<h5>Không tìm thấy sản phẩm phù hợp</h5>' +
            '<p>Vui lòng thử từ khóa khác hoặc mở rộng khoảng giá.</p>' +
            '<button type="button" class="outline-btn" id="shop-reset-btn">Đặt lại bộ lọc</button>' +
          '</div>';
        const resetBtn = document.getElementById('shop-reset-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            state.cat = 'all';
            state.q = '';
            state.tag = '';
            state.maxPrice = 700000;
            if (searchInput) searchInput.value = '';
            if (priceRange) priceRange.value = 700000;
            if (priceLabel) priceLabel.textContent = 'Tối đa 700.000đ';
            applyFilters();
          });
        }
      } else {
        grid.innerHTML = slice.map((p) => renderProductCard(p, true)).join('');
      }

      if (paginationEl) {
        let html = '';
        for (let i = 1; i <= totalPages; i++) {
          html += '<button type="button" class="page-btn ' + (i === state.page ? 'active' : '') + '" data-page="' + i + '">' + i + '</button>';
        }
        paginationEl.innerHTML = totalPages > 1 ? html : '';
        paginationEl.querySelectorAll('.page-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.page = Number(btn.getAttribute('data-page'));
            applyFilters();
            window.scrollTo({ top: 320, behavior: 'smooth' });
          });
        });
      }
    }

    applyFilters();
  }

  /* ========================================================================
     4. TRANG CHI TIẾT SẢN PHẨM (product-details.html)
     ======================================================================== */
  function initProductDetailsPage() {
    const root = document.getElementById('product-detail-root');
    if (!root) return;

    const id = getParam('id') || 'p1';
    const product = CART.findProduct(id) || DATA.products[0];

    document.title = product.name + ' | An Nhiên Trà & Đặc Sản';
    const bcTitle = document.getElementById('detail-breadcrumb-title');
    if (bcTitle) bcTitle.textContent = product.name;

    const wished = CART.isWishlisted(product.id);
    const oldPriceHtml = product.oldPrice ? '<del>' + CART.formatVND(product.oldPrice) + '</del>' : '';

    root.innerHTML =
      '<div class="product-details__grid">' +
        '<div>' +
          '<div class="details-gallery__main"><img id="detail-main-img" src="' + product.gallery[0] + '" alt="' + product.name + '"></div>' +
          '<div class="details-gallery__thumbs">' +
            product.gallery
              .map(
                (src, idx) =>
                  '<button type="button" class="thumb-btn ' + (idx === 0 ? 'active' : '') + '" data-src="' + src + '">' +
                    '<img src="' + src + '" alt="Ảnh thu nhỏ ' + (idx + 1) + '">' +
                  '</button>'
              )
              .join('') +
          '</div>' +
        '</div>' +
        '<div class="details-info">' +
          '<div class="product-card__cat">' + product.categoryLabel + '</div>' +
          '<h2>' + product.name + '</h2>' +
          '<div class="details-rating">★★★★★ <span>(' + product.rating + '/5 • ' + product.reviewCount + ' đánh giá)</span></div>' +
          '<div class="details-price">' + CART.formatVND(product.price) + oldPriceHtml + '</div>' +
          '<p>' + product.shortDesc + '</p>' +
          '<div class="details-buy-row">' +
            '<div class="qty-box">' +
              '<button type="button" id="detail-qty-minus">-</button>' +
              '<input type="number" id="detail-qty-input" value="1" min="1" max="99">' +
              '<button type="button" id="detail-qty-plus">+</button>' +
            '</div>' +
            '<button type="button" class="primary-btn" id="detail-add-btn">Thêm vào giỏ hàng</button>' +
            '<button type="button" class="icon-action-btn js-toggle-wishlist ' + (wished ? 'is-wishlisted' : '') + '" data-id="' + product.id + '" title="Lưu vào yêu thích">' + ICONS.heart + '</button>' +
          '</div>' +
          '<ul class="details-meta">' +
            '<li><strong>Tình trạng:</strong><span>' + product.stockStatus + '</span></li>' +
            '<li><strong>Quy cách:</strong><span>' + product.weight + '</span></li>' +
            '<li><strong>Vùng nguyên liệu:</strong><span>' + product.origin + '</span></li>' +
            '<li><strong>Giao hàng:</strong><span>Miễn phí cho đơn từ 500.000đ (Giao nhanh 24–48h)</span></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="details-tabs">' +
        '<div class="tab-nav">' +
          '<button type="button" class="tab-btn active" data-tab="tab-desc">Mô tả chi tiết</button>' +
          '<button type="button" class="tab-btn" data-tab="tab-usage">Cách pha &amp; Bảo quản</button>' +
          '<button type="button" class="tab-btn" data-tab="tab-reviews">Đánh giá khách hàng</button>' +
        '</div>' +
        '<div class="tab-panel active" id="tab-desc"><p>' + product.description + '</p></div>' +
        '<div class="tab-panel" id="tab-usage"><p>' + product.usage + '</p></div>' +
        '<div class="tab-panel" id="tab-reviews">' +
          '<div id="detail-reviews-list"></div>' +
          '<form id="detail-review-form" style="margin-top:20px; padding:18px; border:1px solid var(--border); border-radius:10px; background:var(--bg-soft);">' +
            '<h5>Viết cảm nhận của bạn</h5>' +
            '<div class="form-grid-2">' +
              '<div class="form-group"><label>Họ tên <span>*</span></label><input type="text" id="rev-name" required placeholder="Nguyễn Minh Anh"></div>' +
              '<div class="form-group"><label>Số sao</label><select id="rev-rating"><option value="5">5 sao - Tuyệt vời</option><option value="4">4 sao - Rất ngon</option><option value="3">3 sao - Tạm ổn</option></select></div>' +
            '</div>' +
            '<div class="form-group"><label>Nhận xét <span>*</span></label><textarea id="rev-comment" rows="3" required placeholder="Chia sẻ hương vị trà hoặc đặc sản..."></textarea></div>' +
            '<button type="submit" class="site-btn">Gửi đánh giá</button>' +
          '</form>' +
        '</div>' +
      '</div>';

    // Đổi ảnh khi bấm thumbnail
    const mainImg = document.getElementById('detail-main-img');
    root.querySelectorAll('.thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('.thumb-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (mainImg) mainImg.src = btn.getAttribute('data-src');
      });
    });

    // Tăng/giảm số lượng
    const qtyInput = document.getElementById('detail-qty-input');
    document.getElementById('detail-qty-minus').addEventListener('click', () => {
      qtyInput.value = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
    });
    document.getElementById('detail-qty-plus').addEventListener('click', () => {
      qtyInput.value = Math.min(99, (parseInt(qtyInput.value, 10) || 1) + 1);
    });
    document.getElementById('detail-add-btn').addEventListener('click', () => {
      CART.addToCart(product.id, parseInt(qtyInput.value, 10) || 1);
    });

    // Chuyển tab
    root.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        root.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.getAttribute('data-tab'));
        if (target) target.classList.add('active');
      });
    });

    // Đánh giá khách hàng
    function renderReviews() {
      const defaults = [
        { name: 'Chị Thu Thảo (Hà Nội)', rating: 5, date: '02/12/2026', comment: 'Hương thơm tự nhiên, đóng gói kỹ lưỡng, uống rất thanh và dễ chịu.' },
        { name: 'Anh Quốc Bảo (TP.HCM)', rating: 5, date: '28/11/2026', comment: 'Giao hàng nhanh, vị chuẩn vùng miền, rất đáng để mua biếu người thân.' }
      ];
      const list = CART.getReviews(product.id).concat(defaults);
      document.getElementById('detail-reviews-list').innerHTML = list
        .map(
          (r) =>
            '<div class="review-item">' +
              '<div style="display:flex; justify-content:space-between; margin-bottom:6px;">' +
                '<strong>' + r.name + '</strong>' +
                '<span style="color:#e69d24;">' + '★'.repeat(r.rating) + '</span>' +
              '</div>' +
              '<p style="margin:0; font-size:14px;">' + r.comment + '</p>' +
              '<small style="color:var(--ink-muted);">' + r.date + '</small>' +
            '</div>'
        )
        .join('');
    }
    renderReviews();

    document.getElementById('detail-review-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rev-name').value.trim();
      const rating = parseInt(document.getElementById('rev-rating').value, 10) || 5;
      const comment = document.getElementById('rev-comment').value.trim();
      if (!name || !comment) return;
      CART.addReview(product.id, { name, rating, comment });
      e.target.reset();
      renderReviews();
      CART.showToast('Đã ghi nhận đánh giá của bạn!');
    });

    // Sản phẩm liên quan
    const relatedGrid = document.getElementById('related-products-grid');
    if (relatedGrid) {
      const related = DATA.products.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related.map((p) => renderProductCard(p, true)).join('');
    }
  }

  /* ========================================================================
     5. TRANG GIỎ HÀNG (cart.html)
     ======================================================================== */
  function initCartPage() {
    const root = document.getElementById('cart-page-root');
    if (!root) return;

    function renderCart() {
      const totals = CART.calculateTotals();

      if (totals.items.length === 0) {
        root.innerHTML =
          '<div style="text-align:center; padding:54px 20px; border:1px dashed var(--border); border-radius:14px; background:var(--bg-soft);">' +
            '<h3>Giỏ hàng của bạn đang trống</h3>' +
            '<p>Hãy khám phá các loại trà cổ thụ, đồ uống thủ công và đặc sản ba miền tại An Nhiên.</p>' +
            '<a href="shop.html" class="primary-btn">Khám phá cửa hàng</a>' +
          '</div>';
        return;
      }

      const rowsHtml = totals.items
        .map(
          (row) =>
            '<tr>' +
              '<td>' +
                '<div class="cart-product-cell">' +
                  '<img src="' + row.product.image + '" alt="' + row.product.name + '">' +
                  '<div>' +
                    '<h6><a href="product-details.html?id=' + row.product.id + '">' + row.product.name + '</a></h6>' +
                    '<small style="color:var(--ink-muted);">' + row.product.weight + '</small>' +
                  '</div>' +
                '</div>' +
              '</td>' +
              '<td><strong>' + CART.formatVND(row.product.price) + '</strong></td>' +
              '<td>' +
                '<div class="qty-box">' +
                  '<button type="button" class="js-cart-dec" data-id="' + row.product.id + '">-</button>' +
                  '<input type="number" class="js-cart-qty-input" data-id="' + row.product.id + '" value="' + row.qty + '" min="1">' +
                  '<button type="button" class="js-cart-inc" data-id="' + row.product.id + '">+</button>' +
                '</div>' +
              '</td>' +
              '<td><strong style="color:var(--primary-dark);">' + CART.formatVND(row.lineTotal) + '</strong></td>' +
              '<td><button type="button" class="icon-action-btn js-cart-remove" data-id="' + row.product.id + '" title="Xóa sản phẩm">' + ICONS.trash + '</button></td>' +
            '</tr>'
        )
        .join('');

      const activeCoupon = totals.coupon
        ? '<div class="alert-box alert-box--success" style="margin-top:12px; margin-bottom:0; display:flex; justify-content:space-between; align-items:center;">' +
            '<span>Đang áp dụng: <strong>' + totals.coupon.code + '</strong> (' + totals.coupon.label + ')</span>' +
            '<button type="button" id="remove-coupon-btn" class="outline-btn" style="padding:4px 10px; font-size:12px;">Gỡ</button>' +
          '</div>'
        : '';

      root.innerHTML =
        '<div class="cart-table-wrap">' +
          '<table class="cart-table">' +
            '<thead><tr><th>Sản phẩm</th><th>Đơn giá</th><th>Số lượng</th><th>Thành tiền</th><th>Xóa</th></tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="cart-actions-bar">' +
          '<a href="shop.html" class="outline-btn">← Tiếp tục mua sắm</a>' +
          '<button type="button" id="clear-cart-btn" class="outline-btn">Xóa toàn bộ giỏ hàng</button>' +
        '</div>' +
        '<div class="cart-bottom-grid">' +
          '<div class="coupon-card">' +
            '<h4>Mã giảm giá</h4>' +
            '<p style="font-size:13.5px;">Mã mẫu dùng thử: <strong>ANNHIEN10</strong> (-10%), <strong>TRASEN50K</strong> (-50.000đ đơn từ 300k), <strong>FREESHIP</strong>.</p>' +
            '<form class="coupon-form" id="cart-coupon-form">' +
              '<input type="text" id="coupon-code-input" placeholder="Nhập mã ưu đãi..." value="' + (totals.coupon ? totals.coupon.code : '') + '">' +
              '<button type="submit" class="site-btn">Áp dụng</button>' +
            '</form>' +
            '<div id="coupon-feedback"></div>' +
            activeCoupon +
          '</div>' +
          '<div class="summary-card">' +
            '<h4>Tổng quan đơn hàng</h4>' +
            '<div class="summary-row"><span>Tạm tính (' + totals.itemCount + ' sản phẩm)</span><strong>' + CART.formatVND(totals.subtotal) + '</strong></div>' +
            '<div class="summary-row"><span>Giảm giá</span><strong>-' + CART.formatVND(totals.discount) + '</strong></div>' +
            '<div class="summary-row"><span>Phí vận chuyển</span><strong>' + (totals.shippingFee === 0 ? 'Miễn phí' : CART.formatVND(totals.shippingFee)) + '</strong></div>' +
            '<div class="summary-row summary-row--total"><span>Tổng cộng</span><span>' + CART.formatVND(totals.total) + '</span></div>' +
            '<a href="checkout.html" class="primary-btn" style="width:100%; margin-top:16px;">Tiến hành thanh toán →</a>' +
          '</div>' +
        '</div>';

      // Sự kiện số lượng & xóa
      root.querySelectorAll('.js-cart-dec').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-id');
          const cur = CART.getCart().find((i) => i.id === pid);
          if (cur) {
            CART.updateCartQty(pid, cur.qty - 1);
            renderCart();
          }
        });
      });
      root.querySelectorAll('.js-cart-inc').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-id');
          const cur = CART.getCart().find((i) => i.id === pid);
          if (cur) {
            CART.updateCartQty(pid, cur.qty + 1);
            renderCart();
          }
        });
      });
      root.querySelectorAll('.js-cart-qty-input').forEach((inp) => {
        inp.addEventListener('change', () => {
          CART.updateCartQty(inp.getAttribute('data-id'), parseInt(inp.value, 10) || 1);
          renderCart();
        });
      });
      root.querySelectorAll('.js-cart-remove').forEach((btn) => {
        btn.addEventListener('click', () => {
          CART.removeFromCart(btn.getAttribute('data-id'));
          renderCart();
        });
      });

      document.getElementById('clear-cart-btn').addEventListener('click', () => {
        CART.clearCart();
        renderCart();
        CART.showToast('Đã làm trống giỏ hàng');
      });

      document.getElementById('cart-coupon-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('coupon-code-input').value;
        const res = CART.applyCoupon(code);
        if (res.ok) {
          CART.showToast(res.message);
          renderCart();
        } else {
          document.getElementById('coupon-feedback').innerHTML =
            '<p style="color:var(--danger); font-size:13px; margin-top:10px; margin-bottom:0;">' + res.message + '</p>';
        }
      });

      const removeCouponBtn = document.getElementById('remove-coupon-btn');
      if (removeCouponBtn) {
        removeCouponBtn.addEventListener('click', () => {
          CART.removeCoupon();
          renderCart();
        });
      }
    }

    renderCart();
  }

  /* ========================================================================
     6. TRANG THANH TOÁN (checkout.html)
     ======================================================================== */
  function initCheckoutPage() {
    const root = document.getElementById('checkout-page-root');
    if (!root) return;

    const summaryBox = document.getElementById('checkout-order-summary');
    const form = document.getElementById('checkout-form');
    const resultBox = document.getElementById('checkout-result');
    const historyBox = document.getElementById('checkout-order-history');

    function renderOrderSummary() {
      if (!summaryBox) return;
      const totals = CART.calculateTotals();
      if (totals.items.length === 0) {
        summaryBox.innerHTML =
          '<div class="alert-box alert-box--warning">' +
            'Giỏ hàng hiện đang trống. <a href="shop.html" style="text-decoration:underline; font-weight:700;">Quay lại cửa hàng</a> để chọn sản phẩm.' +
          '</div>';
        return;
      }

      summaryBox.innerHTML =
        '<div class="summary-card">' +
          '<h4>Đơn hàng của bạn</h4>' +
          totals.items
            .map(
              (row) =>
                '<div class="summary-row">' +
                  '<span>' + row.product.name + ' × <strong>' + row.qty + '</strong></span>' +
                  '<strong>' + CART.formatVND(row.lineTotal) + '</strong>' +
                '</div>'
            )
            .join('') +
          '<div class="summary-row"><span>Tạm tính</span><span>' + CART.formatVND(totals.subtotal) + '</span></div>' +
          '<div class="summary-row"><span>Giảm giá</span><span>-' + CART.formatVND(totals.discount) + '</span></div>' +
          '<div class="summary-row"><span>Phí vận chuyển</span><span>' + (totals.shippingFee === 0 ? 'Miễn phí' : CART.formatVND(totals.shippingFee)) + '</span></div>' +
          '<div class="summary-row summary-row--total"><span>Tổng thanh toán</span><span>' + CART.formatVND(totals.total) + '</span></div>' +
          '<div class="payment-methods">' +
            '<label class="payment-option"><input type="radio" name="paymentMethod" value="COD - Thanh toán khi nhận hàng" checked><div><strong>Thanh toán khi nhận hàng (COD)</strong><div style="font-size:13px; color:var(--ink-muted);">Kiểm tra hàng trước khi thanh toán.</div></div></label>' +
            '<label class="payment-option"><input type="radio" name="paymentMethod" value="Chuyển khoản VietQR"><div><strong>Chuyển khoản ngân hàng / VietQR</strong><div style="font-size:13px; color:var(--ink-muted);">Xác nhận tự động trong 2 phút.</div></div></label>' +
            '<label class="payment-option"><input type="radio" name="paymentMethod" value="Ví điện tử MoMo / VNPay"><div><strong>Ví MoMo / VNPay</strong><div style="font-size:13px; color:var(--ink-muted);">Tiện lợi và bảo mật.</div></div></label>' +
          '</div>' +
          '<button type="submit" form="checkout-form" class="primary-btn" style="width:100%;">Xác nhận đặt hàng</button>' +
        '</div>';
    }

    function renderOrderHistory() {
      if (!historyBox) return;
      const orders = CART.getOrders();
      if (orders.length === 0) {
        historyBox.innerHTML = '<p style="font-size:14px;">Chưa có đơn hàng nào được lưu trên trình duyệt này.</p>';
        return;
      }
      historyBox.innerHTML = orders
        .slice(0, 5)
        .map(
          (o) =>
            '<div class="review-item">' +
              '<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">' +
                '<strong>Mã đơn: ' + o.orderCode + '</strong>' +
                '<span style="color:var(--primary-dark); font-weight:700;">' + CART.formatVND(o.total) + '</span>' +
              '</div>' +
              '<div style="font-size:13.5px; color:var(--ink-muted); margin-top:4px;">' +
                'Người nhận: ' + o.customer.fullName + ' (' + o.customer.phone + ') • ' + o.createdAt + ' • ' + o.customer.paymentMethod +
              '</div>' +
            '</div>'
        )
        .join('');
    }

    renderOrderSummary();
    renderOrderHistory();

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const totals = CART.calculateTotals();
        if (totals.items.length === 0) {
          CART.showToast('Giỏ hàng trống, không thể đặt hàng!');
          return;
        }

        const fields = [
          { id: 'co-name', check: (v) => v.length >= 2 },
          { id: 'co-phone', check: (v) => /^(0|\+84)[0-9]{8,10}$/.test(v.replace(/\s+/g, '')) },
          { id: 'co-city', check: (v) => v.length >= 2 },
          { id: 'co-address', check: (v) => v.length >= 5 }
        ];

        let valid = true;
        fields.forEach((f) => {
          const input = document.getElementById(f.id);
          const group = input ? input.closest('.form-group') : null;
          const val = input ? input.value.trim() : '';
          const ok = f.check(val);
          if (group) group.classList.toggle('has-error', !ok);
          if (!ok) valid = false;
        });

        const emailInput = document.getElementById('co-email');
        if (emailInput && emailInput.value.trim()) {
          const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
          const group = emailInput.closest('.form-group');
          if (group) group.classList.toggle('has-error', !emailOk);
          if (!emailOk) valid = false;
        }

        if (!valid) {
          CART.showToast('Vui lòng kiểm tra lại thông tin giao hàng');
          return;
        }

        const payRadio = document.querySelector('input[name="paymentMethod"]:checked');
        const order = CART.placeOrder({
          fullName: document.getElementById('co-name').value.trim(),
          phone: document.getElementById('co-phone').value.trim(),
          email: emailInput ? emailInput.value.trim() : '',
          city: document.getElementById('co-city').value.trim(),
          address: document.getElementById('co-address').value.trim(),
          note: document.getElementById('co-note').value.trim(),
          paymentMethod: payRadio ? payRadio.value : 'COD'
        });

        if (order && resultBox) {
          CART.playCartChime();
          resultBox.innerHTML =
            '<div class="alert-box alert-box--success">' +
              '<h3>🎉 Đặt hàng thành công!</h3>' +
              '<p>Cảm ơn <strong>' + order.customer.fullName + '</strong>. Mã đơn hàng của bạn là <strong>' + order.orderCode + '</strong>.</p>' +
              '<p>Tổng thanh toán: <strong>' + CART.formatVND(order.total) + '</strong> (' + order.customer.paymentMethod + '). An Nhiên sẽ liên hệ xác nhận trong 15 phút.</p>' +
              '<a href="shop.html" class="primary-btn" style="margin-top:8px;">Tiếp tục mua sắm</a>' +
            '</div>';
          form.reset();
          renderOrderSummary();
          renderOrderHistory();
          window.scrollTo({ top: 220, behavior: 'smooth' });
        }
      });
    }
  }

  /* ========================================================================
     7. TRANG BLOG & CHI TIẾT BLOG (blog.html, blog-details.html)
     ======================================================================== */
  function initBlogPage() {
    const grid = document.getElementById('blog-list-grid');
    if (!grid) return;

    const searchInput = document.getElementById('blog-search-input');
    const catList = document.getElementById('blog-category-list');
    const recentBox = document.getElementById('blog-recent-list');

    const state = { cat: getParam('cat') || 'all', q: '' };

    const blogCats = ['all', 'Văn hóa trà', 'Công thức pha chế', 'Đặc sản địa phương', 'Sống xanh'];
    if (catList) {
      catList.innerHTML = blogCats
        .map(
          (c) =>
            '<li><button type="button" class="sidebar-cat-btn ' + (state.cat === c ? 'active' : '') + '" data-cat="' + c + '">' +
            '<span>' + (c === 'all' ? 'Tất cả bài viết' : c) + '</span>' +
            '</button></li>'
        )
        .join('');

      catList.addEventListener('click', (e) => {
        const btn = e.target.closest('.sidebar-cat-btn');
        if (!btn) return;
        state.cat = btn.getAttribute('data-cat');
        catList.querySelectorAll('.sidebar-cat-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        drawBlogs();
      });
    }

    if (recentBox) {
      recentBox.innerHTML = DATA.blogs
        .slice(0, 3)
        .map(
          (b) =>
            '<a class="mini-product-item" href="blog-details.html?id=' + b.id + '">' +
              '<div class="mini-product-item__pic"><img src="' + b.image + '" alt="' + b.title + '"></div>' +
              '<div class="mini-product-item__text"><h6>' + b.title + '</h6><span style="font-size:12px; font-weight:500;">' + b.date + '</span></div>' +
            '</a>'
        )
        .join('');
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.q = searchInput.value.trim().toLowerCase();
        drawBlogs();
      });
    }

    function drawBlogs() {
      const list = DATA.blogs.filter((b) => {
        if (state.cat !== 'all' && b.category !== state.cat) return false;
        if (state.q && !(b.title + ' ' + b.excerpt + ' ' + b.category).toLowerCase().includes(state.q)) return false;
        return true;
      });
      grid.innerHTML = list.length
        ? list.map(renderBlogCard).join('')
        : '<p style="grid-column:1/-1;">Không tìm thấy bài viết phù hợp.</p>';
    }

    drawBlogs();
  }

  function initBlogDetailsPage() {
    const root = document.getElementById('blog-detail-root');
    if (!root) return;

    const id = getParam('id') || 'b1';
    const post = DATA.blogs.find((b) => b.id === id) || DATA.blogs[0];

    document.title = post.title + ' | Blog An Nhiên';
    const bcTitle = document.getElementById('blog-detail-breadcrumb');
    if (bcTitle) bcTitle.textContent = post.title;

    root.innerHTML =
      '<div class="article-hero"><img src="' + post.image + '" alt="' + post.title + '"></div>' +
      '<div class="blog-meta">' +
        '<span>📂 ' + post.category + '</span>' +
        '<span>📅 ' + post.date + '</span>' +
        '<span>✍ ' + post.author + '</span>' +
      '</div>' +
      '<h2 style="font-family:var(--font-serif); font-size:30px; margin-bottom:16px;">' + post.title + '</h2>' +
      '<p><strong>' + post.excerpt + '</strong></p>' +
      '<blockquote class="article-quote">“' + post.quote + '”</blockquote>' +
      post.content.map((para) => '<p>' + para + '</p>').join('') +
      '<div class="article-author">' +
        '<div class="article-author__profile">' +
          '<img src="Images/blog/author.svg" alt="' + post.author + '">' +
          '<div><h6 style="margin:0;">' + post.author + '</h6><span style="font-size:13.5px; color:var(--ink-muted);">' + post.authorRole + '</span></div>' +
        '</div>' +
        '<div class="tag-cloud">' + post.tags.map((t) => '<span class="tag-chip">' + t + '</span>').join('') + '</div>' +
      '</div>';

    const relatedBox = document.getElementById('blog-related-grid');
    if (relatedBox) {
      relatedBox.innerHTML = DATA.blogs.filter((b) => b.id !== post.id).slice(0, 3).map(renderBlogCard).join('');
    }
  }

  /* ========================================================================
     8. TRANG LIÊN HỆ (contact.html)
     ======================================================================== */
  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const statusEl = document.getElementById('contact-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ct-name').value.trim();
      const email = document.getElementById('ct-email').value.trim();
      const msg = document.getElementById('ct-message').value.trim();

      if (name.length < 2 || !email.includes('@') || msg.length < 5) {
        if (statusEl) {
          statusEl.innerHTML = '<div class="alert-box alert-box--warning">Vui lòng điền đầy đủ họ tên, email hợp lệ và nội dung lời nhắn.</div>';
        }
        return;
      }

      if (statusEl) {
        statusEl.innerHTML =
          '<div class="alert-box alert-box--success">' +
            '<strong>Gửi tin nhắn thành công!</strong> Cảm ơn <strong>' + name + '</strong>, tư vấn viên An Nhiên sẽ phản hồi qua email <strong>' + email + '</strong> trong vòng 2 giờ làm việc.' +
          '</div>';
      }
      CART.showToast('Đã gửi tin nhắn liên hệ thành công');
      form.reset();
    });
  }

  /* Khởi chạy sau khi DOM sẵn sàng */
  document.addEventListener('DOMContentLoaded', () => {
    initSharedUI();
    initHomePage();
    initShopPage();
    initProductDetailsPage();
    initCartPage();
    initCheckoutPage();
    initBlogPage();
    initBlogDetailsPage();
    initContactPage();
  });
})();
