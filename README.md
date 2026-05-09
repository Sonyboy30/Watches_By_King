# Watches by King

A self-contained, static replica of [watchesbyking.com](https://watchesbyking.com) with customer accounts, shop, cart, checkout, and an owner admin panel — all running in the browser. Hostable free on GitHub Pages.

## Pages

| File | What it is |
|---|---|
| `index.html` | Homepage — hero, about, sourcing, gallery, newsletter, contact, return policy |
| `shop.html` | Shop with search + brand filter, pulls from `watches.json` |
| `watch.html?id=...` | Individual watch detail page |
| `cart.html` | Shopping cart |
| `checkout.html` | Checkout (requires sign-in) |
| `account.html` | Sign in / Create account / view your orders |
| `admin.html` | **Owner panel** — add/edit/delete watches, view orders & messages |

## Owner workflow — adding new watches

1. Go to `admin.html` (also linked from the footer as **Owner**).
2. Sign in with default password: **`kingwbk2025`** (change it via *Change Password* after first login).
3. Fill in the **Add a Watch** form (brand, model, ref number, year, condition, price, photo, description). You can either upload a photo from your computer or point at a URL/path.
4. Click **Add Watch** — it appears in your inventory immediately.
5. Switch to the **Export / Import** tab → click **Download watches.json**.
6. Replace `watches.json` in your GitHub repo with the downloaded file, commit, and push.
7. GitHub Pages rebuilds in ~1 minute and every visitor sees the new inventory.

> The yellow ⚠ banner reminds you when you have unsaved changes that haven't been exported yet.

## Editing colors / fonts / copy

| Want to change | Where |
|---|---|
| Hero text, about copy, contact info | `index.html` |
| Site colors, fonts, spacing | `styles.css` (`:root` block at top) |
| Layout / header / footer | `js/layout.js` |
| Auth, cart, order logic | `js/auth.js`, `js/cart.js`, `js/storage.js` |

## Run locally

```sh
cd Watches_By_King
python3 -m http.server 8000
```
Open <http://localhost:8000>.

## Deploy to GitHub Pages

```sh
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
Then **Settings → Pages → Source: Deploy from branch → `main` / `root` → Save**.

Live at `https://<you>.github.io/<repo>/`.

## Important: how the system works (and its limits)

This is a **static site** — there is no backend server. That has trade-offs:

**Works fully:**
- Customer sign-up / sign-in (passwords stored hashed in browser `localStorage`)
- Adding to cart, placing orders
- Owner admin: managing inventory, viewing form messages, exporting `watches.json`

**Does NOT work yet (would need a backend):**
- **Orders are stored in the customer's browser only.** When a real customer places an order on their phone, you the owner — looking at admin from your laptop — won't see it in the orders list. They'll get the on-screen confirmation, but the order data lives on their device. To capture orders centrally, wire the checkout form to a service like [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), or a Firebase function.
- **Real payment processing** — checkout currently just records the order and tells the customer you'll arrange wire transfer. To take card payments, integrate Stripe Checkout (works fine on a static site).
- **Real account security** — passwords are hashed but stored in the visitor's browser. For real auth, use Firebase Auth or Auth0.

For your purpose (easily managing inventory and showing it on a polished site), this is fully self-sufficient. To upgrade to real e-commerce later, the swap-in points are clearly marked in `js/auth.js`, `js/cart.js`, and `js/storage.js`.

## File tree

```
Watches_By_King/
├── index.html              homepage
├── shop.html               shop grid
├── watch.html              watch detail (?id=...)
├── cart.html               cart
├── checkout.html           checkout
├── account.html            sign in / orders
├── admin.html              owner dashboard
├── watches.json            inventory (committed source of truth)
├── styles.css              all styling
├── script.js               homepage carousel
├── js/
│   ├── storage.js          localStorage wrappers + watches loader
│   ├── auth.js             customer sign in / sign up
│   ├── cart.js             cart + orders
│   └── layout.js           shared header/footer/cookie banner
├── assets/
│   ├── logo.png            real WBK logo
│   ├── hero.jpg            real hero
│   ├── about.jpg, sourcing.jpg, gallery1.jpg, gallery2.jpg
│   └── products/           your watch photos
├── .nojekyll               GitHub Pages config
└── README.md
```
