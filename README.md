# ARUSUVAI (அறுசுவை) — Traditional South Indian Pure Vegetarian Restaurant Website

> **"The Timeless Taste of South Indian Tradition."**
>
> *Full Stack Web Development Internship — Task 3: Local Business Website & Live Pitch Project*

---

## 1. Project Description

**ARUSUVAI (அறுசுவை)** is a responsive, editorial-grade demonstration website created for a luxury traditional South Indian pure vegetarian fine-dining restaurant concept. Designed around the classical Tamil culinary philosophy of *Arusuvai* (the harmony of six tastes), the website pairs a Royal Maroon (`#4A101B`), Dark Burgundy (`#2B0B12`), Antique Gold (`#C5A15A`), and Warm Ivory (`#F7F1E5`) palette with authentic culinary photography.

> **Demonstration Content Notice:** ARUSUVAI is an illustrative demonstration brand created for Internship Task 3. All menu prices, contact placeholders, business hours, map coordinates, sample testimonials, and reservation confirmations are demonstration content only and do not represent a live commercial establishment or verified restaurant history.

---

## 2. Technologies Used

- **HTML5**: Semantic document structure (`<header>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`), accessible ARIA landmarks, and SEO/OpenGraph metadata.
- **CSS3**: Pure custom CSS using CSS variables, Flexbox, CSS Grid, responsive media queries, smooth hover transitions, and `prefers-reduced-motion` accessibility support.
- **Vanilla JavaScript (ES6+)**: Zero-dependency client-side interactivity for menu category filtering, sticky navigation tracking, mobile drawer navigation, gallery lightbox previews, client-side reservation form validation, and configurable WhatsApp enquiry links.
- **Google Fonts**: `Cormorant Garamond` (Serif Display), `DM Sans` (Body Typography), and `Noto Serif Tamil` (Tamil Script).

---

## 3. Project Structure

```text
ARUSUVAI/
├── index.html          # Complete semantic HTML5 single-page website
├── style.css           # Royal maroon, antique gold & warm ivory CSS3 stylesheet
├── script.js           # Interactive menu, gallery, navigation & form validation
├── src/assets/images/  # High-resolution culinary & dining room photography
└── README.md           # Documentation, screenshot checklist & business pitch
```

---

## 4. Key Features

- **Sticky Editorial Header & Mobile Drawer**: Three-zone top navigation bar with active scroll highlighting, gold primary action CTA, and accessible mobile menu drawer.
- **Full-Screen Banana-Leaf Hero**: Dramatic South Indian feast photography with readable dark burgundy scrim, serif lockup (`ARUSUVAI · அறுசுவை`), and dual navigation actions.
- **Culinary Story Section**: Two-column editorial narrative highlighting the six-taste philosophy without fabricated business history.
- **Signature Dishes Showcase**: Six signature vegetarian classics (*Ghee Roast Dosa*, *Mini Idli with Sambar*, *Traditional South Indian Meals*, *Ven Pongal*, *Medhu Vada*, and *Masala Dosa*) with clearly marked demo pricing.
- **Interactive Digital Menu**: Seven filterable categories (*Breakfast*, *Dosa Varieties*, *Idli & Vada*, *Traditional Meals*, *Rice Specialities*, *Beverages*, and *Traditional Desserts*) rendered dynamically via JavaScript.
- **Chef's Special Showcase**: Deep royal maroon spotlight featuring the *Traditional South Indian Thali*, *Ghee Podi Dosa*, and *Special Mini Tiffin*.
- **Ambience & Culinary Gallery**: Interactive bento grid with keyboard-accessible lightbox modal preview.
- **Validated Table Reservation Form**: Client-side validation for guest details, party size, future date, and seating time, displaying a clearly labelled demonstration preview receipt.
- **Sample Impressions & Demo Contact**: Clearly labelled illustrative guest impressions, sample hours, configurable WhatsApp enquiry link, and map embed placeholder.

---

## 5. Instructions to Run Locally

No backend, database, or external API key is required.

### Option A — Static HTTP Server (Recommended for Pure Frontend Preview)
1. Clone or download the project repository.
2. Open a terminal in the project root directory.
3. Start any lightweight static server:
   ```bash
   npx serve .
   ```
   *(Or use the **Live Server** extension in VS Code and click **Go Live** on `index.html`.)*
4. Open the displayed `http://localhost:...` URL in your browser.

### Option B — Vite Development Server (Workspace Preview)
1. Install dependencies once:
   ```bash
   npm install
   ```
2. Start the preview server on port 3000:
   ```bash
   npm run dev
   ```

---

## 6. Screenshot Checklist (Internship Submission)

Capture clean screenshots across desktop (`1440px`) and mobile (`390px`) viewports covering:
- [ ] **Hero Section** (Desktop & Mobile) showing `ARUSUVAI · அறுசுவை` and primary CTAs
- [ ] **Our Story** section showing the culinary narrative and dining room image
- [ ] **Signature Dishes** 3-column grid with demo pricing
- [ ] **Interactive Explore Our Menu** showing at least two different active category tabs (*Breakfast*, *Dosa Varieties*, or *Traditional Meals*)
- [ ] **Chef's Special** royal maroon spotlight section
- [ ] **Ambience Gallery** grid & open lightbox preview modal
- [ ] **Table Reservation Form** showing both validation error feedback and the demo confirmation summary
- [ ] **Contact & Footer** showing the WhatsApp enquiry link, map placeholder, and mobile navigation drawer

---

## 7. Business Pitch (For Local Restaurant Proposal)

Local traditional South Indian restaurants often rely solely on third-party delivery aggregators or static social media pages, losing brand prestige, paying high aggregator commissions, and missing direct family-dining and catering enquiries.

The **ARUSUVAI** web experience solves this by giving a local pure vegetarian restaurant a flagship digital storefront that:
1. **Elevates Brand Perception**: Positions traditional dishes like banana-leaf meals, ghee roast dosa, and filter coffee in a refined, five-star aesthetic that justifies dine-in visits and festive group bookings.
2. **Showcases Offerings Clearly**: Replaces hard-to-read PDF menus on mobile phones with a fast, filterable interactive menu across seven distinct categories.
3. **Captures Direct Enquiries**: Routes diners directly to table reservation requests and one-tap WhatsApp enquiries without intermediary fees.
4. **Customizes Effortlessly**: Built with clean, dependency-free HTML, CSS, and JavaScript so a real restaurant's verified address, authentic photographs, live pricing, and WhatsApp Business number can be plugged in within hours.

---

## 8. Live Pitch Script (For Presenting to a Local Restaurant Owner)

> *"Good afternoon! Thank you for taking a few minutes to look at this demonstration website I built specifically for a traditional South Indian pure vegetarian dining experience.*
>
> *Today, when families or corporate groups search online for an authentic South Indian meal or festive tiffin, they usually find crowded delivery apps or blurry menu photos. What I wanted to show you is how your restaurant can present its craft with the warmth and prestige of a five-star heritage dining brand.*
>
> *Here at the top, guests immediately see the restaurant's identity, clean photography of traditional banana-leaf dining, and two clear actions: exploring the menu or reserving a table. On mobile phones—where most diners browse—every dish category from Breakfast and Dosa Varieties to Traditional Meals and Filter Coffee filters instantly without pinching or zooming through a PDF.*
>
> *Right now, all names, pricing, testimonials, and contact details on this preview are clearly marked sample demonstration data—nothing here claims to be a live business yet. If you like this direction, we can replace these sample details with your real dishes, authentic kitchen photography, verified address, Google Maps embed, and your direct WhatsApp number so guests can enquire and book tables straight from your own website."*
