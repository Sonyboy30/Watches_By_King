// Cart and orders, all client-side. Replace with real checkout (Stripe) later.

function getCart() { return Storage.get('cart', []); }
function setCart(c) { Storage.set('cart', c); updateCartBadge(); }

function addToCart(watchId) {
  const cart = getCart();
  if (cart.includes(watchId)) return false;
  cart.push(watchId);
  setCart(cart);
  return true;
}

function removeFromCart(watchId) {
  setCart(getCart().filter(id => id !== watchId));
}

function clearCart() { setCart([]); }

function updateCartBadge() {
  const el = document.querySelector('[data-cart-count]');
  if (el) {
    const n = getCart().length;
    el.textContent = n > 0 ? `(${n})` : '';
  }
}

// Orders are stored per-user
function getOrders(email) {
  const all = Storage.get('orders', {});
  return all[email] || [];
}

function placeOrder({ user, items, shipping, contactNote }) {
  const order = {
    id: 'WBK-' + Date.now().toString(36).toUpperCase(),
    placed: Date.now(),
    status: 'Pending',
    items, shipping, contactNote,
    total: items.reduce((s, w) => s + (Number(w.price) || 0), 0),
  };
  const all = Storage.get('orders', {});
  all[user.email] = all[user.email] || [];
  all[user.email].push(order);
  Storage.set('orders', all);
  // Mirror order to a global 'all_orders' list for owner view
  const allList = Storage.get('all_orders', []);
  allList.push({ ...order, customer: user.email, customerName: user.name });
  Storage.set('all_orders', allList);
  clearCart();
  return order;
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
