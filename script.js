/* ==========================================================================
   ARUSUVAI (அறுசுவை) — Interactive Frontend Logic
   Vanilla JavaScript | Strict 1-to-1 Verified Food Image Mapping
   ========================================================================== */

(() => {
  'use strict';

  // Strict 1-to-1 dish-to-image mapping — every dish maps ONLY to its exact verified photograph
  const DISH_PHOTO_MAP = {
    venPongal: {
      src: '/src/assets/images/ven_pongal_brass_1797482252749.jpg',
      alt: 'Steaming golden Ven Pongal topped with roasted cashews, black pepper, and curry leaves in an heirloom bronze bowl',
      focusClass: '',
    },
    morningTiffinTrio: {
      src: '/src/assets/images/morning_tiffin_trio_1797483319416.jpg',
      alt: 'Special Morning Tiffin Trio on banana leaf featuring steamed white idlis, golden medhu vada, and cashew ven pongal with chutney, sambar, and filter coffee',
      focusClass: '',
    },
    kanchipuramIdli: {
      src: '/src/assets/images/kanchipuram_idli.jpg',
      alt: 'Authentic Kanchipuram Idli steamed rice cakes visibly seasoned with crushed black pepper, cumin seeds, ginger, and curry leaves on banana leaf',
      focusClass: '',
    },
    ravaKharaBath: {
      src: '/src/assets/images/rava_khara_bath.jpg',
      alt: 'Karnataka-style yellow-orange Rava Khara Bath cooked with green peas, carrots, mustard seeds, and curry leaves in a brass bowl',
      focusClass: '',
    },
    gheeRoastDosa: {
      src: '/src/assets/images/ghee_roast_dosa_1797482251619.jpg',
      alt: 'Tall golden crisp conical Ghee Roast Dosa served with coconut chutney, tomato chutney, and sambar',
      focusClass: '',
    },
    masalaDosa: {
      src: '/src/assets/images/masala_dosa_authentic_1797483318746.jpg',
      alt: 'Crisp golden Masala Dosa revealing spiced turmeric potato masala filling beside coconut chutney, tomato chutney, and sambar',
      focusClass: '',
    },
    gheePodiDosa: {
      src: '/src/assets/images/ghee_podi_dosa_authentic_1797483318040.jpg',
      alt: 'Crisp Ghee Podi Dosa folded open to display red roasted lentil-chilli milagai podi coated in melted ghee',
      focusClass: '',
    },
    plainDosa: {
      src: '/src/assets/images/plain_dosa.jpg',
      alt: 'Thin crispy golden South Indian Plain Dosa rolled without potato filling beside coconut chutney and sambar',
      focusClass: '',
    },
    onionDosa: {
      src: '/src/assets/images/onion_dosa.jpg',
      alt: 'Crisp golden Onion Dosa generously topped with finely chopped onions, green chillies, and fresh coriander',
      focusClass: '',
    },
    miniIdliSambar: {
      src: '/src/assets/images/mini_idli_vada_tiffin_1797482254225.jpg',
      alt: 'Miniature steamed white idlis steeped in aromatic sambar inside a hammered brass bowl',
      focusClass: 'img-focus-left',
    },
    medhuVada: {
      src: '/src/assets/images/medhu_vada_authentic_1797483315696.jpg',
      alt: 'Three golden crispy doughnut-shaped Medhu Vada lentil fritters with central holes on banana leaf beside coconut chutney and sambar',
      focusClass: '',
    },
    thayirVada: {
      src: '/src/assets/images/thayir_vada.jpg',
      alt: 'Soft medhu vada soaked in creamy white seasoned curd garnished with coriander, spice powder, cumin, and boondi',
      focusClass: '',
    },
    bananaLeafFeast: {
      src: '/src/assets/images/hero_banana_leaf_feast_1797482254138.jpg',
      alt: 'Traditional South Indian pure vegetarian banana-leaf feast with rice, sambar, rasam, avial, poriyal, curd, appalam, pickle, and payasam',
      focusClass: '',
    },
    southIndianThali: {
      src: '/src/assets/images/south_indian_thali_authentic_1797483317163.jpg',
      alt: 'Complete traditional South Indian vegetarian Thali served on a round stainless-steel plate with rice, sambar, rasam, kootu, poriyal, curd, appalam, pickle, and payasam',
      focusClass: '',
    },
    bisiBeleBath: {
      src: '/src/assets/images/bisi_bele_bath.jpg',
      alt: 'Hot Karnataka Bisi Bele Bath thick rice and lentil stew with vegetables, cashews, curry leaves, and crisp boondi in a bronze bowl',
      focusClass: '',
    },
    kovilPuliyodharai: {
      src: '/src/assets/images/kovil_puliyodharai.jpg',
      alt: 'Deep brown South Indian temple-style Kovil Puliyodharai tamarind rice studded with roasted peanuts and curry leaves on banana leaf',
      focusClass: '',
    },
    curdRicePomegranate: {
      src: '/src/assets/images/curd_rice_pomegranate.jpg',
      alt: 'Creamy white South Indian Curd Rice topped generously with bright red fresh pomegranate seeds and curry-leaf tempering in a brass bowl',
      focusClass: '',
    },
    filterCoffee: {
      src: '/src/assets/images/south_indian_filter_coffee_1797483318992.jpg',
      alt: 'Authentic South Indian Filter Coffee served in a traditional stainless-steel davara and tumbler with velvety froth',
      focusClass: '',
    },
    masalaButtermilk: {
      src: '/src/assets/images/masala_buttermilk.jpg',
      alt: 'Traditional spiced Masala Buttermilk (Neer Mor) in a clear glass garnished with chopped coriander, ginger, green chilli, and cumin',
      focusClass: '',
    },
    freshLimeJuice: {
      src: '/src/assets/images/fresh_lime_juice.jpg',
      alt: 'Fresh Lime Juice served chilled with ice and fresh green lime slices in a transparent glass',
      focusClass: '',
    },
    roseMilk: {
      src: '/src/assets/images/rose_milk.jpg',
      alt: 'Pale pink South Indian Rose Milk served in a tall glass garnished with dried rose petals',
      focusClass: '',
    },
    badamMilk: {
      src: '/src/assets/images/badam_milk.jpg',
      alt: 'Creamy golden-yellow saffron Badam Milk garnished with visible almond slivers in a glass',
      focusClass: '',
    },
    paalPayasam: {
      src: '/src/assets/images/paal_payasam.jpg',
      alt: 'Creamy traditional South Indian milk-based rice Paal Payasam garnished with roasted cashews and raisins in a brass bowl',
      focusClass: '',
    },
    semiyaPayasam: {
      src: '/src/assets/images/semiya_payasam.jpg',
      alt: 'Creamy Semiya Payasam with visible thin roasted vermicelli strands, cashews, raisins, and cardamom in a silver bowl',
      focusClass: '',
    },
    kesari: {
      src: '/src/assets/images/kesari.jpg',
      alt: 'Bright golden-orange South Indian Rava Kesari garnished with saffron, ghee-roasted cashews, and raisins on a banana leaf',
      focusClass: '',
    },
    mysorePak: {
      src: '/src/assets/images/mysore_pak.jpg',
      alt: 'Golden-yellow Mysore Pak fudge pieces with rich porous ghee texture served on a banana leaf',
      focusClass: '',
    },
    sweetPongal: {
      src: '/src/assets/images/sweet_pongal_authentic_1797484111978.jpg',
      alt: 'Traditional golden-brown Sakkarai Sweet Pongal glistening with ghee, cashews, and raisins in a hammered brass bowl',
      focusClass: '',
    },
  };

  // Curated interactive menu data across all 7 categories
  // Every single menu item has its own dedicated, visually verified photograph.
  const MENU_CATALOG = {
    Breakfast: {
      description:
        'Slow-fermented morning classics, ghee-tempered pongal, and brass-pot chutneys prepared fresh from dawn.',
      items: [
        {
          name: 'Special Morning Tiffin Trio',
          meta: 'Idli · Medhu Vada · Ven Pongal · Pure Vegetarian',
          price: '₹290',
          desc: 'Traditional breakfast platter bringing together two steamed idlis, crispy medhu vada, and cashew-tempered ven pongal with coconut chutney and sambar.',
          photo: DISH_PHOTO_MAP.morningTiffinTrio,
        },
        {
          name: 'Ven Pongal',
          meta: 'Morning Classic · Pure Vegetarian',
          price: '₹210',
          desc: 'Harvest rice and toasted moong dal simmered with clarified ghee, cracked Tellicherry black pepper, cumin, curry leaves, and roasted cashews.',
          photo: DISH_PHOTO_MAP.venPongal,
        },
        {
          name: 'Kanchipuram Idli',
          meta: 'Temple Heritage · Pure Vegetarian',
          price: '₹60',
          desc: 'Traditional steamed fermented rice-lentil cakes seasoned with crushed black pepper, cumin, dry ginger, and curry leaves in fragrant ghee.',
          photo: DISH_PHOTO_MAP.kanchipuramIdli,
        },
        {
          name: 'Rava Khara Bath',
          meta: 'Karnataka Style · Pure Vegetarian',
          price: '₹65',
          desc: 'Soft, moist semolina preparation cooked with turmeric, green peas, carrots, mustard seeds, and aromatic curry-leaf tempering.',
          photo: DISH_PHOTO_MAP.ravaKharaBath,
        },
      ],
    },
    'Dosa Varieties': {
      description:
        'Lace-crisp cast-iron crepes prepared from 18-hour naturally fermented heirloom rice and black-gram batter.',
      items: [
        {
          name: 'Ghee Roast Dosa',
          meta: 'House Signature · Pure Vegetarian',
          price: '₹100',
          desc: 'Golden conical crepe glazed in pure A2 cow ghee, served with white coconut, roasted tomato, and herb chutneys plus drumstick sambar.',
          photo: DISH_PHOTO_MAP.gheeRoastDosa,
        },
        {
          name: 'Masala Dosa',
          meta: 'Spiced Potato Filling · Pure Vegetarian',
          price: '₹90',
          desc: 'Crisp cast-iron griddle dosa rolled around warm turmeric-tempered potato masala, caramelized onions, and curry leaves.',
          photo: DISH_PHOTO_MAP.masalaDosa,
        },
        {
          name: 'Podi Dosa',
          meta: 'Roasted Spice & Ghee · Pure Vegetarian',
          price: '₹85',
          desc: 'Crisp golden dosa generously coated inside with fiery stone-ground red chilli and lentil milagai podi blended with melted ghee.',
          photo: DISH_PHOTO_MAP.gheePodiDosa,
        },
        {
          name: 'Plain Dosa',
          meta: 'Classic Crisp Crepe · Pure Vegetarian',
          price: '₹70',
          desc: 'Thin, lace-crisp fermented rice and urad dal dosa griddled to an even golden crunch without potato filling, served with fresh chutneys and sambar.',
          photo: DISH_PHOTO_MAP.plainDosa,
        },
        {
          name: 'Onion Dosa',
          meta: 'Caramelized Shallot · Pure Vegetarian',
          price: '₹90',
          desc: 'Savory dosa topped generously with finely chopped sweet onions, green chillies, and fresh coriander roasted into the crisp batter.',
          photo: DISH_PHOTO_MAP.onionDosa,
        },
      ],
    },
    'Idli & Vada': {
      description:
        'Cloud-soft steamed rice cakes and crisp black-gram lentil fritters paired with slow-simmered tiffin sambar.',
      items: [
        {
          name: 'Mini Idli with Sambar',
          meta: 'Brass Bowl Classic · Pure Vegetarian',
          price: '₹190',
          desc: 'Fourteen miniature steamed button idlis soaked in aromatic pearl-onion sambar with a finishing spoon of pure ghee.',
          photo: DISH_PHOTO_MAP.miniIdliSambar,
        },
        {
          name: 'Medhu Vada (Pair)',
          meta: 'Crispy Lentil Rings · Pure Vegetarian',
          price: '₹160',
          desc: 'Golden-brown doughnut-shaped urad dal fritters crisp on the outside and airy inside, dotted with black pepper and curry leaves.',
          photo: DISH_PHOTO_MAP.medhuVada,
        },
        {
          name: 'Kanchipuram Idli',
          meta: 'Spiced Steamed Cake · Pure Vegetarian',
          price: '₹60',
          desc: 'Aromatic temple-style idli infused with crushed pepper, cumin, ginger, and curry leaves, served with coconut chutney.',
          photo: DISH_PHOTO_MAP.kanchipuramIdli,
        },
        {
          name: 'Thayir Vada (Curd Vada)',
          meta: 'Chilled Tempered · Pure Vegetarian',
          price: '₹60',
          desc: 'Softened medhu vadas steeped in creamy white seasoned curd, garnished with fresh coriander, roasted cumin, red chilli spice, and boondi.',
          photo: DISH_PHOTO_MAP.thayirVada,
        },
      ],
    },
    'Traditional Meals': {
      description:
        'Multi-course pure vegetarian banquets served upon fresh green banana leaves or round stainless-steel thali platters.',
      items: [
        {
          name: 'Traditional South Indian Thali',
          meta: 'Round Steel Platter · Pure Vegetarian',
          price: '₹490',
          desc: 'Complete thali with steamed ponni rice, drumstick sambar, rasam, kootu, vegetable poriyal, thick curd, crispy appalam, pickle, and payasam.',
          photo: DISH_PHOTO_MAP.southIndianThali,
        },
        {
          name: 'Festive Virundhu Sappadu',
          meta: 'Banana Leaf Banquet · Pure Vegetarian',
          price: '₹540',
          desc: 'Celebratory South Indian vegetarian banana-leaf spread featuring paruppu nei, sambar, rasam, avial, poriyal, kootu, appalam, pickle, and sweet payasam.',
          photo: DISH_PHOTO_MAP.bananaLeafFeast,
        },
      ],
    },
    'Rice Specialities': {
      description:
        'Fragrant regional and temple-style tempered rice preparations crafted with aged tamarind, spices, and pure ghee.',
      items: [
        {
          name: 'Bisi Bele Bath',
          meta: 'Karnataka Heritage · Pure Vegetarian',
          price: '₹100',
          desc: 'Hot, thick orange-brown Karnataka rice and lentil preparation cooked with vegetables, cashews, curry leaves, traditional spices, and crisp boondi.',
          photo: DISH_PHOTO_MAP.bisiBeleBath,
        },
        {
          name: 'Kovil Puliyodharai',
          meta: 'Temple Tamarind Rice · Pure Vegetarian',
          price: '₹90',
          desc: 'Deep-brown tangy aged tamarind rice tossed with cold-pressed sesame oil, crunchy roasted peanuts, and fragrant curry leaves.',
          photo: DISH_PHOTO_MAP.kovilPuliyodharai,
        },
        {
          name: 'Curd Rice with Pomegranate',
          meta: 'Thayir Sadam · Pure Vegetarian',
          price: '₹80',
          desc: 'Creamy white yogurt-folded soft rice tempered with mustard seeds, green chillies, and curry leaves, topped generously with ruby pomegranate seeds.',
          photo: DISH_PHOTO_MAP.curdRicePomegranate,
        },
      ],
    },
    Beverages: {
      description:
        'Traditional davara-tumbler filter coffee, spiced buttermilk, fresh lime juice, and chilled heritage milk coolers.',
      items: [
        {
          name: 'South Indian Filter Coffee',
          meta: 'Davara & Tumbler · Pure Vegetarian',
          price: '₹95',
          desc: 'Slow-dripped Chikmagalur Arabica and chicory decoction frothed with boiled milk in a traditional stainless-steel davara and tumbler.',
          photo: DISH_PHOTO_MAP.filterCoffee,
        },
        {
          name: 'Masala Buttermilk',
          meta: 'Spiced Neer Mor · Pure Vegetarian',
          price: '₹35',
          desc: 'Refreshing chilled spiced buttermilk served in a glass with chopped coriander, ginger, green chilli, and toasted cumin.',
          photo: DISH_PHOTO_MAP.masalaButtermilk,
        },
        {
          name: 'Fresh Lime Juice',
          meta: 'Chilled Citrus · Pure Vegetarian',
          price: '₹50',
          desc: 'Fresh hand-pressed lime juice served in a transparent glass with ice and fresh green lime slices.',
          photo: DISH_PHOTO_MAP.freshLimeJuice,
        },
        {
          name: 'Rose Milk',
          meta: 'Chilled Floral Milk · Pure Vegetarian',
          price: '₹60',
          desc: 'Silky pale pink rose-flavoured milk served chilled in a tall glass with fragrant rose petals.',
          photo: DISH_PHOTO_MAP.roseMilk,
        },
        {
          name: 'Badam Milk',
          meta: 'Almond & Saffron · Pure Vegetarian',
          price: '₹70',
          desc: 'Creamy golden-yellow almond milk infused with saffron and cardamom, garnished visibly with almond slivers.',
          photo: DISH_PHOTO_MAP.badamMilk,
        },
      ],
    },
    'Traditional Desserts': {
      description:
        'Heirloom South Indian sweets crafted with whole milk, palm jaggery, saffron, cardamom, and pure cow ghee.',
      items: [
        {
          name: 'Paal Payasam',
          meta: 'Slow-Simmered Milk · Pure Vegetarian',
          price: '₹60',
          desc: 'Creamy South Indian milk-based rice payasam gently simmered with cardamom, roasted cashews, and raisins.',
          photo: DISH_PHOTO_MAP.paalPayasam,
        },
        {
          name: 'Semiya Payasam',
          meta: 'Vermicelli Pudding · Pure Vegetarian',
          price: '₹55',
          desc: 'Ghee-toasted thin vermicelli simmered in sweetened milk with visible vermicelli strands, cardamom, raisins, and cashews.',
          photo: DISH_PHOTO_MAP.semiyaPayasam,
        },
        {
          name: 'Kesari',
          meta: 'Saffron Rava Sweet · Pure Vegetarian',
          price: '₹45',
          desc: 'Bright golden-orange South Indian rava kesari cooked in pure ghee and saffron with roasted cashew nuts and raisins.',
          photo: DISH_PHOTO_MAP.kesari,
        },
        {
          name: 'Mysore Pak',
          meta: 'Ghee Besan Fudge · Pure Vegetarian',
          price: '₹50',
          desc: 'Authentic golden-yellow Mysore Pak pieces crafted with gram flour and pure ghee showing its rich, slightly porous crumb.',
          photo: DISH_PHOTO_MAP.mysorePak,
        },
        {
          name: 'Sweet Pongal',
          meta: 'Sakkarai Pongal · Pure Vegetarian',
          price: '₹60',
          desc: 'Traditional golden-brown sakkarai pongal made with rice, moong dal, and jaggery, glistening with ghee, cashews, and raisins.',
          photo: DISH_PHOTO_MAP.sweetPongal,
        },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     1. Sticky Navigation & Active Scroll Highlight
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const observedSections = ['story', 'signatures', 'menu', 'gallery', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function handleScrollState() {
    const scrollY = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 40);
    }
    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 480;
    }

    let currentId = '';
    for (const sec of observedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140 && rect.bottom >= 140) {
        currentId = sec.id;
        break;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', targetId === currentId);
    });
  }

  window.addEventListener('scroll', handleScrollState, { passive: true });
  handleScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isExpanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((anchor) => {
      anchor.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        mobileToggle.focus();
      }
    });

    const desktopMq = window.matchMedia('(min-width: 769px)');
    desktopMq.addEventListener('change', (e) => {
      if (e.matches) {
        setMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Menu Category Filters (Strict 1-to-1 Image Rendering)
     ------------------------------------------------------------------------ */
  const tabButtons = Array.from(document.querySelectorAll('#menu-category-tabs .menu-tab'));
  const activeTitleEl = document.getElementById('active-category-title');
  const activeDescEl = document.getElementById('active-category-desc');
  const activeCountEl = document.getElementById('active-category-count');
  const menuItemsGrid = document.getElementById('menu-items-grid');

  function renderMenuCategory(categoryName) {
    const categoryData = MENU_CATALOG[categoryName];
    if (!categoryData || !menuItemsGrid) return;

    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.category === categoryName;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    if (activeTitleEl) activeTitleEl.textContent = categoryName;
    if (activeDescEl) activeDescEl.textContent = categoryData.description;
    if (activeCountEl) {
      const count = categoryData.items.length;
      activeCountEl.textContent = `${count} Selection${count === 1 ? '' : 's'} · Pure Vegetarian`;
    }

    menuItemsGrid.innerHTML = '';
    categoryData.items.forEach((item) => {
      const card = document.createElement('article');

      if (item.photo) {
        card.className = 'menu-item-card';
        const focusCls = item.photo.focusClass ? ` ${item.photo.focusClass}` : '';
        card.innerHTML = `
          <div class="menu-item-thumb image-frame image-fallback" data-fallback-title="${escapeHtml(item.name)}">
            <img
              src="${item.photo.src}"
              alt="${escapeHtml(item.photo.alt)}"
              class="framed-img${focusCls}"
              referrerpolicy="no-referrer"
              loading="lazy"
            />
          </div>
          <div class="menu-item-info">
            <div class="menu-item-top">
              <h4 class="menu-item-name">${escapeHtml(item.name)}</h4>
              <span class="menu-item-price tabular-nums">${escapeHtml(item.price)}</span>
            </div>
            <p class="menu-item-meta">${escapeHtml(item.meta)}</p>
            <p class="menu-item-desc">${escapeHtml(item.desc)}</p>
          </div>
        `;
      } else {
        card.className = 'menu-ledger-card';
        card.innerHTML = `
          <div class="menu-item-top">
            <h4 class="menu-item-name">${escapeHtml(item.name)}</h4>
            <span class="menu-item-price tabular-nums">${escapeHtml(item.price)}</span>
          </div>
          <p class="menu-item-meta">${escapeHtml(item.meta)}</p>
          <p class="menu-item-desc">${escapeHtml(item.desc)}</p>
          ${item.ingredients ? `<p class="menu-ledger-note">${escapeHtml(item.ingredients)}</p>` : ''}
        `;
      }

      menuItemsGrid.appendChild(card);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      if (category) {
        renderMenuCategory(category);
      }
    });
  });

  // Footer quick-links that filter and scroll straight to the interactive menu
  document.querySelectorAll('[data-footer-category]').forEach((link) => {
    link.addEventListener('click', () => {
      const category = link.getAttribute('data-footer-category');
      if (category && MENU_CATALOG[category]) {
        renderMenuCategory(category);
      }
    });
  });

  // Initialize default category
  renderMenuCategory('Breakfast');

  /* ------------------------------------------------------------------------
     4. Gallery Lightbox Modal
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let lastFocusedTrigger = null;

  function openLightbox(src, title, caption, trigger) {
    if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxCaption) return;
    lastFocusedTrigger = trigger;
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lightboxImg?.removeAttribute('src');
    if (lastFocusedTrigger instanceof HTMLElement) {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('.gallery-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const src = tile.getAttribute('data-gallery-src') || '';
      const title = tile.getAttribute('data-gallery-title') || '';
      const caption = tile.getAttribute('data-gallery-caption') || '';
      openLightbox(src, title, caption, tile);
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxBackdrop?.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     5. Table Reservation Form Validation & Request Summary
     ------------------------------------------------------------------------ */
  const reservationForm = document.getElementById('reservation-form');
  const formStatusBanner = document.getElementById('reservation-form-status');
  const confirmationPanel = document.getElementById('reservation-confirmation');
  const confirmationSummary = document.getElementById('confirmation-summary');
  const resetReservationBtn = document.getElementById('reset-reservation-btn');
  const dateInput = document.getElementById('res-date');

  function getLocalTodayIso() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function syncMinReservationDate() {
    if (dateInput instanceof HTMLInputElement) {
      const todayIso = getLocalTodayIso();
      dateInput.min = todayIso;
      if (!dateInput.value || dateInput.value < todayIso) {
        dateInput.value = todayIso;
      }
    }
  }

  syncMinReservationDate();

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function validateSingleField(fieldId) {
    const todayStr = getLocalTodayIso();

    switch (fieldId) {
      case 'res-name': {
        const el = document.getElementById('res-name');
        const val = el instanceof HTMLInputElement ? el.value.trim() : '';
        if (!val) {
          setFieldError('res-name', 'err-name', 'Please enter your full name.');
          return false;
        }
        if (val.length < 2) {
          setFieldError('res-name', 'err-name', 'Name must be at least 2 characters.');
          return false;
        }
        setFieldError('res-name', 'err-name', '');
        return true;
      }
      case 'res-email': {
        const el = document.getElementById('res-email');
        const val = el instanceof HTMLInputElement ? el.value.trim() : '';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!val) {
          setFieldError('res-email', 'err-email', 'Please enter your email address.');
          return false;
        }
        if (!emailRegex.test(val)) {
          setFieldError('res-email', 'err-email', 'Please enter a valid email address (e.g. guest@example.com).');
          return false;
        }
        setFieldError('res-email', 'err-email', '');
        return true;
      }
      case 'res-phone': {
        const el = document.getElementById('res-phone');
        const val = el instanceof HTMLInputElement ? el.value.trim() : '';
        const hasInvalidChars = /[^0-9+\-\s().]/.test(val);
        const cleanedDigits = val.replace(/\D/g, '');
        if (!val) {
          setFieldError('res-phone', 'err-phone', 'Please enter your phone number.');
          return false;
        }
        if (hasInvalidChars || cleanedDigits.length < 8 || cleanedDigits.length > 15) {
          setFieldError('res-phone', 'err-phone', 'Please enter a valid phone number (8–15 digits).');
          return false;
        }
        setFieldError('res-phone', 'err-phone', '');
        return true;
      }
      case 'res-guests': {
        const el = document.getElementById('res-guests');
        const val = el instanceof HTMLSelectElement ? el.value : '';
        if (!val) {
          setFieldError('res-guests', 'err-guests', 'Please select the number of guests.');
          return false;
        }
        setFieldError('res-guests', 'err-guests', '');
        return true;
      }
      case 'res-date': {
        const el = document.getElementById('res-date');
        const val = el instanceof HTMLInputElement ? el.value : '';
        if (el instanceof HTMLInputElement) {
          el.min = todayStr;
        }
        if (!val) {
          setFieldError('res-date', 'err-date', 'Please select a reservation date.');
          return false;
        }
        if (val < todayStr) {
          setFieldError('res-date', 'err-date', 'Past dates cannot be selected. Please choose today or a future date.');
          return false;
        }
        setFieldError('res-date', 'err-date', '');
        return true;
      }
      case 'res-time': {
        const el = document.getElementById('res-time');
        const val = el instanceof HTMLSelectElement ? el.value : '';
        if (!val) {
          setFieldError('res-time', 'err-time', 'Please select a reservation time.');
          return false;
        }
        setFieldError('res-time', 'err-time', '');
        return true;
      }
      default:
        return true;
    }
  }

  const requiredFieldIds = ['res-name', 'res-email', 'res-phone', 'res-guests', 'res-date', 'res-time'];
  let hasAttemptedSubmit = false;

  requiredFieldIds.forEach((fieldId) => {
    const fieldEl = document.getElementById(fieldId);
    if (!fieldEl) return;

    fieldEl.addEventListener('blur', () => {
      if (hasAttemptedSubmit || (fieldEl instanceof HTMLInputElement && fieldEl.value.trim() !== '')) {
        validateSingleField(fieldId);
      }
    });

    const liveEvent = fieldEl.tagName === 'SELECT' || fieldEl.getAttribute('type') === 'date' ? 'change' : 'input';
    fieldEl.addEventListener(liveEvent, () => {
      if (hasAttemptedSubmit || fieldEl.classList.contains('is-invalid')) {
        const allOkBefore = validateSingleField(fieldId);
        if (allOkBefore && formStatusBanner && !formStatusBanner.hidden) {
          const anyRemainingInvalid = requiredFieldIds.some((id) => {
            const node = document.getElementById(id);
            return node && node.classList.contains('is-invalid');
          });
          if (!anyRemainingInvalid) {
            formStatusBanner.hidden = true;
            formStatusBanner.textContent = '';
          }
        }
      }
    });
  });

  function validateReservationForm() {
    let firstInvalidEl = null;
    let allValid = true;

    requiredFieldIds.forEach((fieldId) => {
      const ok = validateSingleField(fieldId);
      if (!ok) {
        allValid = false;
        if (!firstInvalidEl) {
          firstInvalidEl = document.getElementById(fieldId);
        }
      }
    });

    const nameEl = document.getElementById('res-name');
    const emailEl = document.getElementById('res-email');
    const phoneEl = document.getElementById('res-phone');
    const guestsEl = document.getElementById('res-guests');
    const dateEl = document.getElementById('res-date');
    const timeEl = document.getElementById('res-time');
    const requestsEl = document.getElementById('res-requests');

    return {
      isValid: allValid,
      firstInvalidEl,
      values: {
        name: nameEl instanceof HTMLInputElement ? nameEl.value.trim() : '',
        email: emailEl instanceof HTMLInputElement ? emailEl.value.trim() : '',
        phone: phoneEl instanceof HTMLInputElement ? phoneEl.value.trim() : '',
        guests: guestsEl instanceof HTMLSelectElement ? guestsEl.value : '',
        date: dateEl instanceof HTMLInputElement ? dateEl.value : '',
        time: timeEl instanceof HTMLSelectElement ? timeEl.value : '',
        requests: requestsEl instanceof HTMLTextAreaElement ? requestsEl.value.trim() : '',
      },
    };
  }

  if (reservationForm instanceof HTMLFormElement) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      hasAttemptedSubmit = true;

      const { isValid, firstInvalidEl, values } = validateReservationForm();

      if (!isValid) {
        if (formStatusBanner) {
          formStatusBanner.textContent = 'Please complete all required fields accurately before submitting.';
          formStatusBanner.hidden = false;
        }
        if (firstInvalidEl instanceof HTMLElement) {
          firstInvalidEl.focus();
        }
        return;
      }

      if (formStatusBanner) {
        formStatusBanner.hidden = true;
        formStatusBanner.textContent = '';
      }

      if (!confirmationPanel || !confirmationSummary) return;

      const summaryRows = [
        ['Status', 'Pending Restaurant Confirmation'],
        ['Guest Name', values.name],
        ['Email Address', values.email],
        ['Phone Number', values.phone],
        ['Party Size', `${values.guests} Guest${values.guests === '1' ? '' : 's'}`],
        ['Reservation Date', values.date],
        ['Reservation Time', values.time],
        ['Special Requests', values.requests || 'None specified'],
      ];

      confirmationSummary.innerHTML = summaryRows
        .map(
          ([label, val]) => `
            <div class="confirmation-row">
              <dt>${escapeHtml(label)}</dt>
              <dd>${escapeHtml(val)}</dd>
            </div>
          `,
        )
        .join('');

      reservationForm.hidden = true;
      confirmationPanel.hidden = false;
      confirmationPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  resetReservationBtn?.addEventListener('click', () => {
    if (!(reservationForm instanceof HTMLFormElement) || !confirmationPanel) return;
    hasAttemptedSubmit = false;
    reservationForm.reset();
    syncMinReservationDate();

    requiredFieldIds.forEach((id) => {
      const errId = id.replace('res-', 'err-');
      setFieldError(id, errId, '');
    });

    if (formStatusBanner) {
      formStatusBanner.hidden = true;
      formStatusBanner.textContent = '';
    }

    confirmationPanel.hidden = true;
    reservationForm.hidden = false;
    document.getElementById('res-name')?.focus();
  });

  /* ------------------------------------------------------------------------
     6. Location Details Toast
     ------------------------------------------------------------------------ */
  const mapDirectionsBtn = document.getElementById('map-directions-btn');
  const directionsToast = document.getElementById('directions-toast');
  const toastDismissBtn = document.getElementById('toast-dismiss');

  mapDirectionsBtn?.addEventListener('click', () => {
    if (directionsToast) {
      directionsToast.hidden = false;
    }
  });

  toastDismissBtn?.addEventListener('click', () => {
    if (directionsToast) {
      directionsToast.hidden = true;
    }
  });

  /* ------------------------------------------------------------------------
     7. Subtle Scroll Reveal (Respecting prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealBlocks = Array.from(document.querySelectorAll('.reveal-block'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealBlocks.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );

    revealBlocks.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. Footer Current Year & Safe HTML Escaping
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
