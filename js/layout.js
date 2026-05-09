// Shared header + footer + cookie banner injected on every page.
// Keeps content consistent without a build step.

function renderLayout() {
  const headerSlot = document.querySelector('[data-layout="header"]');
  if (headerSlot) {
    headerSlot.innerHTML = `
      <div class="promo-bar">Free insured shipping on your first purchase when you sign up for our newsletter!</div>
      <header class="site-header">
        <div class="container nav">
          <a class="brand" href="index.html"><img src="assets/logo.png" alt="Watches by King" /></a>
          <nav class="nav-links">
            <a href="index.html">Home</a>
            <a href="shop.html">Shop</a>
            <a href="index.html#contact">Contact</a>
            <a href="cart.html">Cart <span data-cart-count></span></a>
            <span data-nav-auth></span>
          </nav>
        </div>
      </header>
    `;
  }
  const footerSlot = document.querySelector('[data-layout="footer"]');
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <p>Copyright &copy; <span data-year></span> Watches by King - All Rights Reserved.</p>
          <p><a href="https://www.instagram.com/watchesbyking" target="_blank" rel="noopener">Instagram</a> · <a href="admin.html">Owner</a></p>
        </div>
      </footer>
      <div class="cookie-banner" id="cookieBanner" hidden>
        <div>
          <strong>This website uses cookies.</strong>
          <p>We use cookies to analyze website traffic and optimize your website experience.</p>
        </div>
        <button class="btn btn-primary" onclick="document.getElementById('cookieBanner').hidden=true; localStorage.setItem('wbk_cookies_accepted','1')">Accept</button>
      </div>
    `;
    document.querySelector('[data-year]').textContent = new Date().getFullYear();
    if (!localStorage.getItem('wbk_cookies_accepted')) {
      document.getElementById('cookieBanner').hidden = false;
    }
  }
}

renderLayout();
// Refresh nav auth + cart badge after layout injection (functions defined in auth.js / cart.js)
if (typeof renderNavAuth === 'function') renderNavAuth();
if (typeof updateCartBadge === 'function') updateCartBadge();
