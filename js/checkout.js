/**
 * Dream World Crafts & Crumbs — Checkout & Order Confirmation
 */

document.addEventListener('DOMContentLoaded', () => {
  const summaryList = document.getElementById('checkout-items');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const shippingEl = document.getElementById('checkout-shipping');
  const totalEl = document.getElementById('checkout-total');
  const form = document.getElementById('checkout-form');
  const confirmationBox = document.getElementById('order-confirmation');
  const checkoutLayout = document.getElementById('checkout-layout');

  if (!summaryList || !window.DWCart) return;

  const items = window.DWCart.getItems();
  const subtotal = window.DWCart.getSubtotal();
  const shipping = items.length > 0 ? (subtotal >= 40 ? 0 : 5.0) : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    summaryList.innerHTML = `<p style="color:var(--charcoal-muted);">Your bag is empty. <a href="shop.html" style="color:var(--purple-electric);font-weight:600;">Browse our shop</a>.</p>`;
  } else {
    summaryList.innerHTML = items
      .map(
        (item) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border-soft);">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="${item.image}" alt="${item.name}" style="width:48px;height:48px;border-radius:10px;object-fit:cover;">
          <div>
            <div style="font-weight:600;font-size:0.95rem;">${item.name}</div>
            <div style="font-size:0.8rem;color:var(--charcoal-muted);">${item.variation} × ${item.qty}</div>
          </div>
        </div>
        <div style="font-weight:700;">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
    `
      )
      .join('');
  }

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 && items.length > 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

  // Payment method toggle
  const payRadios = document.querySelectorAll('input[name="paymentMethod"]');
  const cashappPanel = document.getElementById('qr-cashapp');
  const venmoPanel = document.getElementById('qr-venmo');

  payRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (cashappPanel) cashappPanel.style.display = radio.value === 'Cash App' ? 'block' : 'none';
      if (venmoPanel) venmoPanel.style.display = radio.value === 'Venmo' ? 'block' : 'none';
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (items.length === 0) {
        window.showToast('Please add items to your bag before checking out.');
        return;
      }

      const name = form.querySelector('#fullName').value.trim();
      const email = form.querySelector('#email').value.trim();
      const method = form.querySelector('input[name="paymentMethod"]:checked')?.value || 'Cash App';

      if (!name || !email) {
        window.showToast('Please fill in all required shipping details.');
        return;
      }

      const orderId = 'DW-' + Math.floor(100000 + Math.random() * 900000);
      if (checkoutLayout) checkoutLayout.style.display = 'none';
      if (confirmationBox) {
        confirmationBox.style.display = 'block';
        confirmationBox.innerHTML = `
          <div style="text-align:center;max-width:620px;margin:0 auto;background:var(--white);padding:44px 32px;border-radius:var(--radius-lg);box-shadow:var(--shadow-lg);">
            <div style="width:68px;height:68px;margin:0 auto 18px;border-radius:50%;background:var(--lavender-soft);color:var(--purple-deep);display:flex;align-items:center;justify-content:center;font-size:1.8rem;">
              <i class="fa-solid fa-check"></i>
            </div>
            <h2 style="margin-bottom:8px;">Thank You, ${name}!</h2>
            <p style="color:var(--charcoal-muted);margin-bottom:20px;">Order <strong>${orderId}</strong> has been recorded.</p>
            <div style="background:var(--cream-light);padding:18px;border-radius:14px;text-align:left;margin-bottom:22px;font-size:0.92rem;">
              <p><strong>Payment Method:</strong> ${method} (Account: <strong>DreamWorldofCrafts</strong>)</p>
              <p><strong>Total Due:</strong> $${total.toFixed(2)}</p>
              <p style="margin-top:8px;color:var(--charcoal-muted);"><em>Note: Because this is a front-end storefront, please complete your ${method} transfer to <strong>DreamWorldofCrafts</strong> and include order <strong>${orderId}</strong> in the payment note. Automated payment verification requires a backend or payment-provider integration.</em></p>
            </div>
            <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
          </div>
        `;
      }
      window.DWCart.clear();
    });
  }
});
