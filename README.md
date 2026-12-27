<div align="center">

# T A G O
### *Crafted for Men Who Command Respect*

**An Interactive Demo Website for a Luxury Artisanal Men's Shirt House**  
*Mumbai, India · Est. 2026*

---

*22 Stitches Per Inch · Giza 87 & Sea Island Cottons · Australian Mother-of-Pearl*

</div>

## The Concept

**TaGo** is a **demo storefront and digital atelier** built for a fictional luxury men's shirt brand founded by Tanmay Chouhan. Rather than a conventional e-commerce template, it is designed as an editorial lookbook and bespoke tailoring experience—pairing deep emerald and champagne-gold palettes with fluid motion, interactive garment previews, and a dedicated customizer suite.

> **Note:** This is a front-end **demonstration project**. All products, pricing (`₹`), promo codes, and checkout flows are simulated client-side for showcase purposes.

---

## Inside the Atelier

- **Editorial Collection Gallery** — Large-format product cards featuring live fabric swatch switching, thread-count badges, quick-add size pickers, wishlist saving, and detailed specification modals.
- **Patron Bestsellers** — Ranked signature silhouettes (*The Envoy*, and curated house favorites) with interactive colorways and direct bag actions.
- **Dedicated Bespoke Studio (`#studio`)** — A full-screen customization suite where patrons can configure shirt silhouettes, fabrics, and tailoring details in real time.
- **Craftsmanship Hallmarks** — Interactive architectural breakdowns of single-needle French seams, 4mm Australian mother-of-pearl buttons, and three-layer collar construction.
- **Adaptive Navigation & Scroll Spy** — A section-aware top bar that shifts between dark and light luxury themes as you move through the house, paired with a floating section navigator.
- **Simulated Bag, Wishlist & VIP Register** — Persistent `localStorage` cart and wishlist state, slide-over bag drawer, modal checkout flow, and promo codes (`WELCOME10`, `TAGO10`, `BESPOKE10`, `LUXURY20`).

---

## Palette & Typography

| Element | Signature |
| :--- | :--- |
| **House Emerald** | `#0B3D2E` / `#081F17` |
| **Champagne Gold** | `#D8BA84` / `#C5A880` |
| **Atelier Cream** | `#F9F7F4` |
| **Display & Editorial Serif** | *Playfair Display* & *Cormorant Garamond* |
| **Clean Sans** | *Jost* |

---

## Architecture

```text
src/
├── components/
│   ├── layout/        # Theme-adaptive Nav & Footer
│   ├── sections/      # Hero, Collection, Bestsellers, StudioTeaser, WhyTago, BrandStory, Testimonials, Newsletter
│   └── ui/            # ProductCard, ShirtSVG, ProductModal, CartDrawer, CheckoutModal, SectionNavigator, FadeIn
├── constants/         # Curated shirt catalog, swatches, categories & craft highlights
├── context/           # ShopContext (cart, wishlist, promos, toasts, page routing)
├── hooks/             # useScrollY, useInView, useShop
└── pages/             # StudioPage (Bespoke Customizer)
```

---

## Getting Started

Built with **React 19** and **Vite 8**.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Lint the codebase
npm run lint

# Build for production
npm run build
```

---

<div align="center">

*Tailored in code. Built as a showcase of modern luxury digital craft.*

</div>
