# LuxeStore — Premium Ecommerce PWA

A production-grade ecommerce web application with full PWA support. Built with vanilla HTML, CSS, and JavaScript — **no framework or backend required** to get started.

---

## 📁 Project Structure

```
Project ecommerce/
├── index.html          # Homepage with hero slider, featured products, testimonials
├── shop.html           # Product listing with filters, sort, and search
├── product.html        # Product detail page (dynamic via URL param ?id=N)
├── cart.html           # Shopping cart with quantity management
├── checkout.html       # Multi-step checkout (Shipping → Payment → Review → Confirm)
├── wishlist.html       # Saved products wishlist
├── about.html          # About us / brand story page
├── sw.js               # Service Worker (offline support, caching)
├── manifest.json       # PWA Web App Manifest
├── css/
│   └── style.css       # Full stylesheet (dark luxury editorial theme)
├── js/
│   ├── data.js         # Product data, categories, hero slides, testimonials
│   ├── cart.js         # Cart, wishlist, orders (localStorage-based)
│   └── main.js         # UI logic: hero slider, filters, product pages, modals
└── icons/
    └── icon.svg        # PWA icon (SVG source)
```

---

## ✨ Features

### Ecommerce
- 🛍 Product catalog (12 sample products across 3 categories)
- 🔍 Live search with instant results
- 🏷 Product badges (New, Sale, Bestseller)
- 📸 Image hover swap on product cards
- 👁 Quick-view modal without leaving the page
- 📄 Full product detail page (gallery, size/color selector, qty)
- 🛒 Shopping cart with quantity controls and free-shipping progress bar
- ♡ Wishlist (save items for later)
- 🏪 Category filter + sort + price range filter
- 💳 Multi-step checkout (3 steps + confirmation)
- 📦 Order history stored locally

### PWA
- ✅ Web App Manifest (installable on home screen)
- ✅ Service Worker with cache-first & network-first strategies
- ✅ Offline support (serves cached pages when offline)
- ✅ Push notification infrastructure (ready to connect)
- ✅ Background sync placeholder (ready to connect)
- ✅ "Add to Home Screen" install prompt

### UX & Design
- 🎨 Dark luxury editorial aesthetic (Cormorant Garamond + DM Sans)
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎞 Hero image slider with autoplay, swipe support, and dot navigation
- ✉ Newsletter subscription (stored locally)
- 🔔 Toast notifications for cart & wishlist actions
- ↑ Back-to-top button
- 🔒 Sticky header that hides on scroll down
- ♿ Accessible markup (ARIA labels, semantic HTML)
- ✨ Scroll reveal animations

---

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in your browser. All features work locally.

### Option 2: Local Server (Recommended for PWA features)
PWA features (Service Worker, install prompt) require HTTPS or localhost. Serve locally with:

```bash
# Python
python -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code: Install the "Live Server" extension
```
Then visit `http://localhost:8000`

---

## 🔌 Connecting a Backend

The project is designed to be backend-agnostic. When you're ready:

1. **Products**: Replace `PRODUCTS` array in `js/data.js` with API fetch calls
2. **Cart**: Replace localStorage with API calls in `js/cart.js`
3. **Checkout**: Connect the `placeOrder()` function to your payment gateway (Stripe, PayPal, etc.)
4. **Auth**: Add a `login.html` page and connect to your auth provider
5. **Orders**: Fetch from your order API instead of localStorage

Compatible backends: **Node.js/Express**, **Django**, **Laravel**, **Supabase**, **Firebase**, **Shopify Storefront API**, etc.

---

## 🎨 Customisation

### Branding
- **Store name**: Find & replace `LuxeStore` across all HTML files
- **Colours**: Edit CSS variables at the top of `css/style.css`
- **Fonts**: Change the Google Fonts import in `css/style.css`
- **Logo**: Replace the text logo in each `<header>` or add your own SVG/image

### Products
Edit the `PRODUCTS` array in `js/data.js` to add your real products. Each product supports:
- Name, category, price, discount, rating, badge
- Multiple images, sizes, colours
- Description, features, tags

---

## 📱 PWA Icons

The `icons/` folder contains `icon.svg`. To generate all required PNG sizes:
1. Use a tool like [PWA Asset Generator](https://github.com/elegantapp/pwa-asset-generator)
2. Or use [Real Favicon Generator](https://realfavicongenerator.net)
3. Place the generated PNGs in the `icons/` folder (names match `manifest.json`)

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| HTML | Semantic HTML5 |
| CSS | Custom CSS with variables, Grid, Flexbox |
| JavaScript | Vanilla ES6+ (no frameworks) |
| Storage | localStorage (browser) |
| PWA | Service Worker + Web App Manifest |
| Fonts | Google Fonts (Cormorant Garamond, DM Sans, DM Mono) |
| Images | Unsplash (replace with your own) |

---

## 📄 License

MIT — free to use, modify, and distribute for personal and commercial projects.

---

*Built with care. Replace the demo content with your real products and connect your backend when ready.*
