<div align="center">

<br />

# `T A G O`
### *Crafted for Men Who Command Respect*

**Concept Demo Storefront & Digital Atelier for a Fictional Luxury Shirt Brand**  
*Mumbai, India · Est. 2026*

<br />

![Concept Demo](https://img.shields.io/badge/STATUS-CONCEPT%20DEMO-0B3D2E?style=for-the-badge&labelColor=081F17&color=D8BA84)
![React](https://img.shields.io/badge/REACT-19-0B3D2E?style=for-the-badge&logo=react&logoColor=D8BA84)
![Vite](https://img.shields.io/badge/VITE-8-0B3D2E?style=for-the-badge&logo=vite&logoColor=D8BA84)
![Oxlint](https://img.shields.io/badge/OXLINT-CHECKED-0B3D2E?style=for-the-badge&labelColor=081F17)

<br />

*22 Stitches Per Inch · Giza 87 & Sea Island Cottons · 4mm Australian Mother-of-Pearl*

</div>

---

> [!NOTE]
> **Demo Brand Notice**  
> **TaGo** is a **purely conceptual demo website** created to showcase a luxury men's shirt brand experience. All garments, pricing (`₹`), customer testimonials, promo privileges, and checkout steps are simulated client-side—no real orders or payments are processed.

---

## The Atelier Experience

Built to feel like a private Savile Row / Mumbai bespoke fitting rather than a standard storefront, TaGo blends deep emerald surfaces, champagne-gold accents, and fluid motion into an editorial shopping journey:

- **Editorial Collection Gallery** — Large-format lookbook cards with live fabric swatch switching, thread-count badges, quick-add size pickers, wishlist saving, and full-spec modals.
- **Patron Bestsellers** — Ranked house silhouettes (*The Envoy* and signature favorites) with instant colorway and size selection.
- **Bespoke Design Studio (`#studio`)** — A dedicated interactive customizer suite to configure shirt silhouettes, fabrics, and tailoring details in real time.
- **Master Craftsmanship Hallmarks** — Interactive architectural breakdowns of single-needle French seams, 4mm Mother-of-Pearl buttons, and 3-layer collar construction.
- **Theme-Adaptive Navigation** — A scroll-aware top bar that transitions seamlessly between dark emerald and ivory themes as you move through each chapter, alongside a floating section navigator.
- **Simulated Bag & VIP Privileges** — Persistent `localStorage` cart and wishlist, slide-over bag drawer, modal checkout flow, and interactive promo codes (`WELCOME10`, `TAGO10`, `BESPOKE10`, `LUXURY20`).

---

## Design Language

| Token | Value | Role |
| :--- | :--- | :--- |
| **House Emerald** | `#0B3D2E` / `#081F17` | Primary atelier canvas & dark-mode chapters |
| **Champagne Gold** | `#D8BA84` / `#C5A880` | Luxury accents, borders & privilege highlights |
| **Atelier Cream** | `#F9F7F4` | Editorial gallery & light-mode contrast |
| **Display Serif** | *Playfair Display* & *Cormorant Garamond* | Headlines, prices & patron quotes |
| **Modern Sans** | *Jost* | Micro-labels, specs & navigation |

---

## Project Blueprint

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

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Launch the local atelier dev server
npm run dev

# 3. Lint & build for production
npm run lint
npm run build
```

---

<div align="center">

*TaGo — Tailored in code. Crafted purely as a luxury brand demo.*

</div>
