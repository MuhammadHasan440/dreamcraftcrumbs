/**
 * Dream World Crafts & Crumbs — Shopping Cart (localStorage)
 */

const CART_STORAGE_KEY = 'dw_cart_v1';

window.DWCart = {
  getItems() {
    try {
      return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveItems(items) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    this.updateBadges();
  },

  addItem(productId, variationLabel = null, unitPrice = null, qty = 1) {
    const product = window.DW_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenVar = variationLabel || (product.variations?.[0]?.label ?? 'Standard');
    const chosenPrice = unitPrice !== null ? Number(unitPrice) : (product.variations?.[0]?.price ?? product.price);

    const items = this.getItems();
    const existing = items.find((i) => i.id === productId && i.variation === chosenVar);

    if (existing) {
      existing.qty += qty;
    } else {
      items.push({
        id: productId,
        name: product.name,
        image: product.image,
        variation: chosenVar,
        price: chosenPrice,
        qty
      });
    }

    this.saveItems(items);
    if (window.showToast) {
      window.showToast(`Added "${product.name}" to your bag!`);
    }
  },

  updateQty(productId, variation, delta) {
    const items = this.getItems();
    const idx = items.findIndex((i) => i.id === productId && i.variation === variation);
    if (idx === -1) return;

    items[idx].qty += delta;
    if (items[idx].qty <= 0) {
      items.splice(idx, 1);
    }
    this.saveItems(items);
  },

  removeItem(productId, variation) {
    const items = this.getItems().filter((i) => !(i.id === productId && i.variation === variation));
    this.saveItems(items);
  },

  clear() {
    this.saveItems([]);
  },

  getCount() {
    return this.getItems().reduce((sum, item) => sum + item.qty, 0);
  },

  getSubtotal() {
    return this.getItems().reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  updateBadges() {
    const count = this.getCount();
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  }
};
