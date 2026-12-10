/**
 * Dream World Crafts & Crumbs — Main UI & Shared Interactions
 */

window.showToast = function (message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-sparkles" style="color:#F5A6D5"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

window.renderProductCard = function (product) {
  const isSaved = window.DWWishlist && window.DWWishlist.has(product.id);
  return `
    <article class="product-card reveal">
      <div class="product-img-wrap">
        <a href="product-details.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <button class="wishlist-btn ${isSaved ? 'active' : ''}" data-wishlist-toggle="${product.id}" aria-label="Toggle wishlist">
          <i class="fa-${isSaved ? 'solid' : 'regular'} fa-heart"></i>
        </button>
        <button class="quick-view-trigger" data-quick-view="${product.id}">Quick View</button>
      </div>
      <div class="product-info">
        <span class="product-cat">${product.category}</span>
        <a href="product-details.html?id=${product.id}" class="product-title">${product.name}</a>
        <div class="product-rating">
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star"></i>
          <i class="fa-solid fa-star-half-stroke"></i>
          <span>(${product.reviews})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">${product.priceDisplay}</span>
          <button class="btn btn-primary btn-sm" data-add-cart="${product.id}">
            <i class="fa-solid fa-bag-shopping"></i> Add
          </button>
        </div>
      </div>
    </article>
  `;
};

window.openQuickView = function (productId) {
  const product = window.DW_PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  let modal = document.getElementById('quick-view-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'quick-view-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  const varOptions = (product.variations || [])
    .map((v, i) => `<option value="${i}">${v.label} — $${v.price.toFixed(2)}</option>`)
    .join('');

  modal.innerHTML = `
    <div class="modal-card">
      <button class="modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:28px;align-items:center;">
        <img src="${product.image}" alt="${product.name}" style="border-radius:16px;width:100%;aspect-ratio:1/1;object-fit:cover;">
        <div>
          <span class="product-cat">${product.category}</span>
          <h2 style="font-size:1.7rem;margin:6px 0 10px;">${product.name}</h2>
          <p class="product-price" style="font-size:1.3rem;margin-bottom:14px;">${product.priceDisplay}</p>
          <p style="color:var(--charcoal-muted);margin-bottom:18px;">${product.description}</p>
          ${varOptions ? `
            <label style="display:block;font-weight:600;font-size:0.88rem;margin-bottom:6px;">Select Option</label>
            <select id="qv-variation" style="width:100%;padding:10px 14px;border-radius:10px;border:1px solid var(--lavender-soft);margin-bottom:18px;">
              ${varOptions}
            </select>
          ` : ''}
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <button id="qv-add-btn" class="btn btn-primary">Add to Bag</button>
            <a href="product-details.html?id=${product.id}" class="btn btn-secondary">Full Details</a>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');

  modal.querySelector('.modal-close').onclick = () => modal.classList.remove('open');
  modal.onclick = (e) => {
    if (e.target === modal) modal.classList.remove('open');
  };

  modal.querySelector('#qv-add-btn').onclick = () => {
    const sel = modal.querySelector('#qv-variation');
    const idx = sel ? Number(sel.value) : 0;
    const chosen = product.variations?.[idx];
    window.DWCart.addItem(product.id, chosen?.label, chosen?.price, 1);
    modal.classList.remove('open');
  };
};

document.addEventListener('DOMContentLoaded', () => {
  // Update badges
  if (window.DWCart) window.DWCart.updateBadges();
  if (window.DWWishlist) window.DWWishlist.updateBadges();

  // Header scroll state
  const header = document.querySelector('.site-header');
  if (header && !header.classList.contains('solid-header')) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile nav
  const mobileNav = document.getElementById('mobile-nav');
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  if (mobileNav && openBtn) {
    openBtn.addEventListener('click', () => mobileNav.classList.add('open'));
    if (closeBtn) closeBtn.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav) mobileNav.classList.remove('open');
    });
  }

  // Global delegated clicks for Add to Cart, Wishlist, Quick View
  document.body.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      window.DWCart.addItem(addBtn.dataset.addCart);
      return;
    }

    const wishBtn = e.target.closest('[data-wishlist-toggle]');
    if (wishBtn) {
      const added = window.DWWishlist.toggle(wishBtn.dataset.wishlistToggle);
      wishBtn.classList.toggle('active', added);
      wishBtn.innerHTML = `<i class="fa-${added ? 'solid' : 'regular'} fa-heart"></i>`;
      return;
    }

    const qvBtn = e.target.closest('[data-quick-view]');
    if (qvBtn) {
      window.openQuickView(qvBtn.dataset.quickView);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Newsletter form
  const newsForm = document.getElementById('newsletter-form');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsForm.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        window.showToast('Welcome to our Dream World! You are subscribed.');
        input.value = '';
      }
    });
  }
});
