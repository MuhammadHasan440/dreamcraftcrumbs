/**
 * Dream World Crafts & Crumbs — Wishlist (localStorage)
 */

const WISHLIST_STORAGE_KEY = 'dw_wishlist_v1';

window.DWWishlist = {
  getIds() {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveIds(ids) {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    this.updateBadges();
  },

  has(productId) {
    return this.getIds().includes(productId);
  },

  toggle(productId) {
    const ids = this.getIds();
    const idx = ids.indexOf(productId);
    let added = false;

    if (idx === -1) {
      ids.push(productId);
      added = true;
    } else {
      ids.splice(idx, 1);
    }

    this.saveIds(ids);
    if (window.showToast) {
      window.showToast(added ? 'Saved to your Wishlist!' : 'Removed from Wishlist');
    }
    return added;
  },

  updateBadges() {
    const count = this.getIds().length;
    document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  }
};
