/**
 * Dream World Crafts & Crumbs — Shop Filtering, Search & Sorting
 */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('shop-product-grid');
  if (!grid || !window.DW_PRODUCTS) return;

  const searchInput = document.getElementById('shop-search');
  const categorySelect = document.getElementById('shop-category');
  const priceSelect = document.getElementById('shop-price');
  const sortSelect = document.getElementById('shop-sort');
  const countEl = document.getElementById('shop-count');

  // Pre-fill category from URL ?category=
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category');
  if (urlCat && categorySelect) {
    categorySelect.value = urlCat;
  }

  function renderShop() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const cat = categorySelect?.value || 'all';
    const priceRange = priceSelect?.value || 'all';
    const sortBy = sortSelect?.value || 'featured';

    let list = window.DW_PRODUCTS.filter((p) => {
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);

      const matchesCat = cat === 'all' || p.categorySlug === cat;

      let matchesPrice = true;
      if (priceRange === 'under5') matchesPrice = p.price < 5;
      else if (priceRange === '5to15') matchesPrice = p.price >= 5 && p.price <= 15;
      else if (priceRange === 'over15') matchesPrice = (p.maxPrice || p.price) > 15;

      return matchesQuery && matchesCat && matchesPrice;
    });

    if (sortBy === 'low-high') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high-low') {
      list.sort((a, b) => (b.maxPrice || b.price) - (a.maxPrice || a.price));
    } else if (sortBy === 'newest') {
      list.reverse();
    }

    if (countEl) {
      countEl.textContent = `Showing ${list.length} handmade ${list.length === 1 ? 'creation' : 'creations'}`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:60px 20px;">
          <h3>No matching creations found</h3>
          <p style="color:var(--charcoal-muted);margin:10px 0 20px;">Try clearing your search or selecting a different category.</p>
          <button id="reset-filters-btn" class="btn btn-secondary">Reset Filters</button>
        </div>
      `;
      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (categorySelect) categorySelect.value = 'all';
        if (priceSelect) priceSelect.value = 'all';
        if (sortSelect) sortSelect.value = 'featured';
        renderShop();
      });
      return;
    }

    grid.innerHTML = list.map((p) => window.renderProductCard(p)).join('');
    grid.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  }

  [searchInput, categorySelect, priceSelect, sortSelect].forEach((el) => {
    if (el) el.addEventListener('input', renderShop);
    if (el) el.addEventListener('change', renderShop);
  });

  renderShop();
});
