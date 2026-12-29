/* ==========================================================================
   Ernest Boakye Studio Store — Interactive E-Commerce & Phone-Link Engine
   ========================================================================== */

(function () {
  const PHONE_DISPLAY = '+233 50 183 6303';
  const PHONE_RAW = '233501836303';
  const PORTFOLIO_URL = '../index.html';
  const BAG_KEY = 'eb-store-bag-v1';
  const WISH_KEY = 'eb-store-wish-v1';
  const GHS_RATE = 15.5;

  const DESIGNS = [
    {
      id: 'd1',
      sku: 'EB-DES-01',
      title: 'Sisi Pop — Sweet Popcorn',
      category: 'food',
      categoryLabel: 'Food & Beverage',
      subtitle: 'Event & retail promotional flyer',
      description: 'High-contrast retail & snack campaign flyer with bold typographic hierarchy and vibrant red-to-gold energy.',
      image: '../assets/sisi-pop.jpg',
      basePrice: 45,
      rating: 4.9,
      reviews: 28,
      tiers: [
        { name: 'Flyer Adaptation', mult: 1 },
        { name: 'Full Social Kit', mult: 1.6 },
        { name: 'Print + Source', mult: 2.2 }
      ]
    },
    {
      id: 'd2',
      sku: 'EB-DES-02',
      title: 'Chop Slow Delicious',
      category: 'food',
      categoryLabel: 'Food & Beverage',
      subtitle: 'Restaurant menu & delivery flyer',
      description: 'Appetizing Ghanaian & West African food delivery campaign highlighting Waakye, Ampesi, and Beefy Jollof Rice.',
      image: '../assets/chop-slow.png',
      basePrice: 55,
      rating: 5.0,
      reviews: 34,
      tiers: [
        { name: 'Single Menu Flyer', mult: 1 },
        { name: 'Menu + IG Stories', mult: 1.5 },
        { name: 'Full Brand Pack', mult: 2.3 }
      ]
    },
    {
      id: 'd3',
      sku: 'EB-DES-03',
      title: 'Name 12 Juice',
      category: 'food',
      categoryLabel: 'Food & Beverage',
      subtitle: 'Beverage packaging & flavor showcase',
      description: 'Dual-flavor beverage packaging and promotional showcase for natural Mango & Strawberry juices.',
      image: '../assets/name12-juice.png',
      basePrice: 75,
      rating: 4.9,
      reviews: 19,
      tiers: [
        { name: 'Label Design', mult: 1 },
        { name: '2-Flavor Pack', mult: 1.5 },
        { name: 'Print + 3D Mockup', mult: 2.0 }
      ]
    },
    {
      id: 'd4',
      sku: 'EB-DES-04',
      title: 'Native Sunday',
      category: 'events',
      categoryLabel: 'Events & Faith',
      subtitle: 'Cultural church celebration flyer',
      description: 'Cultural church event poster blending Kente-inspired framing with warm sunlit editorial typography.',
      image: '../assets/native-sunday.png',
      basePrice: 40,
      rating: 4.9,
      reviews: 41,
      tiers: [
        { name: 'Digital Flyer', mult: 1 },
        { name: 'Flyer + Banner', mult: 1.6 },
        { name: 'Full Event Suite', mult: 2.2 }
      ]
    },
    {
      id: 'd5',
      sku: 'EB-DES-05',
      title: 'Union By Grace — Night of Glory',
      category: 'events',
      categoryLabel: 'Events & Faith',
      subtitle: 'Worship & conference event poster',
      description: 'High-impact worship & conference poster balancing deep navy contrast with crisp event scheduling.',
      image: '../assets/night-of-glory.png',
      basePrice: 45,
      rating: 5.0,
      reviews: 31,
      tiers: [
        { name: 'Event Poster', mult: 1 },
        { name: 'Poster + Countdown', mult: 1.5 },
        { name: 'Conference Kit', mult: 2.2 }
      ]
    },
    {
      id: 'd6',
      sku: 'EB-DES-06',
      title: 'Ridex Arena',
      category: 'beauty',
      categoryLabel: 'Beauty & Lifestyle',
      subtitle: 'Fragrance & body splash campaign',
      description: 'Luxury fragrance & lifestyle flyer combining warm golden tones with clean product bottle compositing.',
      image: '../assets/ridex-arena.png',
      basePrice: 60,
      rating: 4.8,
      reviews: 22,
      tiers: [
        { name: 'Campaign Flyer', mult: 1 },
        { name: 'Carousel + Reel Cover', mult: 1.6 },
        { name: 'Full Launch Kit', mult: 2.1 }
      ]
    },
    {
      id: 'd7',
      sku: 'EB-DES-07',
      title: 'Fuel Your Sharp Minds',
      category: 'beauty',
      categoryLabel: 'Beauty & Lifestyle',
      subtitle: 'Luxury fragrance editorial poster',
      description: 'Editorial perfume poster featuring dramatic warm spotlighting and condensed display typography.',
      image: '../assets/sharp-minds.png',
      basePrice: 65,
      rating: 4.9,
      reviews: 17,
      tiers: [
        { name: 'Editorial Poster', mult: 1 },
        { name: 'Print + Social', mult: 1.5 },
        { name: 'Full Campaign', mult: 2.0 }
      ]
    },
    {
      id: 'd8',
      sku: 'EB-DES-08',
      title: "Happy Farmer's Day",
      category: 'brand',
      categoryLabel: 'Brand & Services',
      subtitle: 'Seasonal brand tribute poster',
      description: 'Corporate seasonal tribute poster celebrating agricultural heroes with lush green compositing.',
      image: '../assets/farmers-day.png',
      basePrice: 35,
      rating: 4.8,
      reviews: 25,
      tiers: [
        { name: 'Branded Greeting', mult: 1 },
        { name: '3-Holiday Bundle', mult: 2.2 },
        { name: 'Annual Pack', mult: 3.5 }
      ]
    },
    {
      id: 'd9',
      sku: 'EB-DES-09',
      title: 'Grow & Gardening Services',
      category: 'brand',
      categoryLabel: 'Brand & Services',
      subtitle: 'Agricultural & landscaping flyer',
      description: 'Clean landscaping and agricultural services flyer with stacked circular photo cutouts.',
      image: '../assets/grow-gardening.png',
      basePrice: 50,
      rating: 4.9,
      reviews: 20,
      tiers: [
        { name: 'Service Flyer', mult: 1 },
        { name: 'Flyer + Business Card', mult: 1.6 },
        { name: 'Brand Starter', mult: 2.4 }
      ]
    },
    {
      id: 'd10',
      sku: 'EB-DES-10',
      title: 'Creator Brand Banner Pack',
      category: 'brand',
      categoryLabel: 'Brand & Services',
      subtitle: 'YouTube & social channel identity',
      description: 'Personal brand YouTube, LinkedIn, and social channel banner uniting portrait photography and bold color.',
      image: '../assets/ernest-banner.jpg',
      basePrice: 55,
      rating: 5.0,
      reviews: 33,
      tiers: [
        { name: 'Banner Only', mult: 1 },
        { name: 'Banner + Avatar', mult: 1.4 },
        { name: 'Creator Identity', mult: 2.1 }
      ]
    }
  ];

  const SERVICES = [
    {
      id: 'srv-design',
      sku: 'EB-SRV-01',
      title: 'Graphic Design & Brand Identity',
      category: 'service',
      categoryLabel: 'Visual Studio',
      subtitle: 'Logos, flyers, packaging & full brand systems',
      description: 'Bespoke visual identity and high-converting marketing collateral tailored to make your business unforgettable.',
      image: '../assets/service-design.jpg',
      basePrice: 120,
      rating: 5.0,
      reviews: 46,
      features: [
        'Custom Logo & Color Palette',
        'Social Media & Event Flyers',
        'Print-Ready Source Files',
        'Unlimited Minor Revisions'
      ],
      tiers: [
        { name: 'Starter Pack', mult: 1 },
        { name: 'Brand Pro', mult: 1.8 },
        { name: 'Full Agency', mult: 2.8 }
      ]
    },
    {
      id: 'srv-network',
      sku: 'EB-SRV-02',
      title: 'Cisco Networking & Technical IT',
      category: 'service',
      categoryLabel: 'Infrastructure',
      subtitle: 'Router/switch setup, Wi-Fi & IT troubleshooting',
      description: 'Cisco-certified network architecture, office LAN/Wi-Fi optimization, and rapid hardware/software support.',
      image: '../assets/service-networking.jpg',
      basePrice: 150,
      rating: 4.9,
      reviews: 29,
      features: [
        'Cisco Router & Switch Config',
        'Office Wi-Fi & LAN Optimization',
        'Hardware & OS Diagnostics',
        'Remote & On-Site Support'
      ],
      tiers: [
        { name: 'Diagnostic Audit', mult: 1 },
        { name: 'Office Setup', mult: 2.0 },
        { name: 'Monthly Support', mult: 3.0 }
      ]
    },
    {
      id: 'srv-va',
      sku: 'EB-SRV-03',
      title: 'Executive Virtual Assistance',
      category: 'service',
      categoryLabel: 'Operations',
      subtitle: 'ALX-certified inbox, calendar & client ops',
      description: 'Dedicated executive operations, calendar mastery, and customer communication that give founders their time back.',
      image: '../assets/service-va.jpg',
      basePrice: 180,
      rating: 5.0,
      reviews: 37,
      features: [
        'Inbox & Calendar Management',
        'Client Onboarding & Follow-ups',
        'Research & Admin Workflows',
        'Weekly Progress Reports'
      ],
      tiers: [
        { name: '10 Hrs / Week', mult: 1 },
        { name: '20 Hrs / Week', mult: 1.85 },
        { name: 'Full Retainer', mult: 3.2 }
      ]
    },
    {
      id: 'srv-content',
      sku: 'EB-SRV-04',
      title: 'Content Creation & Copywriting',
      category: 'service',
      categoryLabel: 'Media & Copy',
      subtitle: 'Social storytelling, scripts & campaign captions',
      description: 'Engaging social media storytelling, short-form reel concepts, and persuasive copy built for audience growth.',
      image: '../assets/ernest-banner.jpg',
      basePrice: 95,
      rating: 4.9,
      reviews: 31,
      features: [
        'Monthly Content Calendar',
        'Captions & Brand Storytelling',
        'Short-Form Video Scripting',
        'Campaign Launch Copy'
      ],
      tiers: [
        { name: 'Starter (8 Posts)', mult: 1 },
        { name: 'Growth (16 Posts)', mult: 1.7 },
        { name: 'Full Monthly', mult: 2.6 }
      ]
    }
  ];

  const REVIEWS = [
    { quote: "The logo and branding package transformed our business. Professional, unique, and gets compliments constantly.", author: 'Genesis Shishidzee', role: 'Design Client' },
    { quote: "Seamless process from request to delivery. Everything was cohesive, eye-catching, and delivered on schedule.", author: 'Mosley Vann Anderson', role: 'Branding Client' },
    { quote: "Exceptional eye for brand colors and typography. Easily one of the most reliable creatives I have worked with.", author: 'Mr. Bright Akpende', role: 'Campaign Client' }
  ];

  const FAQS = [
    { q: 'How does the phone-linked request work?', a: `When you submit your Request Bag or quick inquiry, our system packages your selected items, tier, and notes into a structured brief and links directly to Ernest's WhatsApp and phone (${PHONE_DISPLAY}), then smoothly guides you to his portfolio.` },
    { q: 'Can I customize any design for my own brand?', a: 'Yes! Every design in the catalog is a customizable showcase. Click any item to pick a package tier, add your brand name or notes, and request a tailored version.' },
    { q: 'What payment methods are accepted?', a: 'Payments are arranged directly after confirming your brief via WhatsApp/Phone—supporting Mobile Money (MTN/Telecel), bank transfer, and international cards.' },
    { q: 'How fast is delivery?', a: 'Standard turnaround is 3–5 business days. Need it urgently? Select the Express 24h option inside any item configurator.' }
  ];

  const ALL_ITEMS = [...DESIGNS, ...SERVICES];

  // State
  let currency = 'USD';
  let activeCategory = 'all';
  let searchQuery = '';
  let sortMode = 'featured';
  let wishlistOnly = false;
  let promoApplied = false;
  let bag = loadJSON(BAG_KEY, []);
  let wishlist = loadJSON(WISH_KEY, []);
  let modalItem = null;
  let selectedTierIdx = 0;
  let selectedSpeed = 'standard';
  let redirectTimer = null;
  let heroIndex = 0;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bag));
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {}
  }

  function formatPrice(usdAmount) {
    if (currency === 'GHS') {
      const ghs = Math.round(usdAmount * GHS_RATE);
      return `₵${ghs.toLocaleString()}`;
    }
    return `$${Math.round(usdAmount).toLocaleString()}`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Hero Feature Rotator
  function updateHeroFeature() {
    const item = DESIGNS[heroIndex % DESIGNS.length];
    const img = document.getElementById('heroFeatureImg');
    const cat = document.getElementById('heroFeatureCat');
    const price = document.getElementById('heroFeaturePrice');
    const title = document.getElementById('heroFeatureTitle');
    const sub = document.getElementById('heroFeatureSub');
    const btn = document.getElementById('heroFeatureAddBtn');
    if (!img) return;
    img.src = item.image;
    img.alt = item.title;
    cat.textContent = item.categoryLabel;
    price.textContent = formatPrice(item.basePrice);
    title.textContent = item.title;
    sub.textContent = item.subtitle;
    btn.onclick = () => openItemModal(item.id);
  }

  setInterval(() => {
    heroIndex = (heroIndex + 1) % DESIGNS.length;
    updateHeroFeature();
  }, 4500);

  // Render Catalog
  function getFilteredDesigns() {
    let list = DESIGNS.filter((item) => {
      if (wishlistOnly && !wishlist.includes(item.id)) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortMode === 'price-asc') list = [...list].sort((a, b) => a.basePrice - b.basePrice);
    else if (sortMode === 'price-desc') list = [...list].sort((a, b) => b.basePrice - a.basePrice);
    else if (sortMode === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById('productsGrid');
    const empty = document.getElementById('catalogEmpty');
    const items = getFilteredDesigns();

    if (!items.length) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    grid.innerHTML = items.map((item) => {
      const saved = wishlist.includes(item.id);
      return `
        <article class="product-card" data-id="${item.id}">
          <div class="product-media" data-open="${item.id}">
            <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy">
            <span class="product-cat">${esc(item.categoryLabel)}</span>
            <button type="button" class="wish-btn ${saved ? 'saved' : ''}" data-wish="${item.id}" aria-label="Save ${esc(item.title)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </button>
          </div>
          <div class="product-body">
            <div class="product-top-meta">
              <span>&#9733; ${item.rating.toFixed(1)} (${item.reviews})</span>
              <span>${esc(item.sku)}</span>
            </div>
            <h3 class="product-title" data-open="${item.id}">${esc(item.title)}</h3>
            <p class="product-sub">${esc(item.subtitle)}</p>
            <div class="product-foot">
              <div class="product-price">
                <small>Starting from</small>
                ${formatPrice(item.basePrice)}
              </div>
              <div class="product-btns">
                <button type="button" class="btn-outline-sm" data-open="${item.id}">Customize</button>
                <button type="button" class="btn-quick-add" data-quickadd="${item.id}">+ Bag</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderServicesStore() {
    const grid = document.getElementById('servicesStoreGrid');
    grid.innerHTML = SERVICES.map((srv) => `
      <article class="service-pkg-card">
        <div class="service-pkg-media">
          <img src="${esc(srv.image)}" alt="${esc(srv.title)}" loading="lazy">
          <span class="service-pkg-tag">${esc(srv.categoryLabel)}</span>
        </div>
        <div class="service-pkg-body">
          <h3>${esc(srv.title)}</h3>
          <p>${esc(srv.description)}</p>
          <ul class="service-pkg-list">
            ${srv.features.map((f) => `<li>${esc(f)}</li>`).join('')}
          </ul>
          <div class="service-pkg-foot">
            <div class="product-price">
              <small>Packages from</small>
              ${formatPrice(srv.basePrice)}
            </div>
            <button type="button" class="btn-primary-solid btn-sm" data-open="${srv.id}">Select Tier &rarr;</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderReviewsAndFaq() {
    const revEl = document.getElementById('miniReviews');
    revEl.innerHTML = REVIEWS.map((r) => `
      <div class="review-box">
        <p>&ldquo;${esc(r.quote)}&rdquo;</p>
        <strong>${esc(r.author)}</strong><span>${esc(r.role)}</span>
      </div>
    `).join('');

    const faqEl = document.getElementById('faqList');
    faqEl.innerHTML = FAQS.map((f, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-q">${esc(f.q)} <span>${idx === 0 ? '−' : '+'}</span></button>
        <div class="faq-a">${esc(f.a)}</div>
      </div>
    `).join('');

    faqEl.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const open = item.classList.toggle('open');
        btn.querySelector('span').textContent = open ? '−' : '+';
      });
    });
  }

  // Item Modal
  function openItemModal(id) {
    const item = ALL_ITEMS.find((x) => x.id === id);
    if (!item) return;
    modalItem = item;
    selectedTierIdx = 0;
    selectedSpeed = 'standard';

    document.getElementById('imImg').src = item.image;
    document.getElementById('imImg').alt = item.title;
    document.getElementById('imCat').textContent = item.categoryLabel;
    document.getElementById('imRating').textContent = `★ ${item.rating.toFixed(1)} (${item.reviews} reviews)`;
    document.getElementById('imSku').textContent = item.sku;
    document.getElementById('imTitle').textContent = item.title;
    document.getElementById('imDesc').textContent = item.description;
    document.getElementById('imCustomNote').value = '';

    const tiersEl = document.getElementById('imTiers');
    tiersEl.innerHTML = item.tiers.map((t, i) => `
      <button type="button" class="tier-btn ${i === 0 ? 'active' : ''}" data-tier="${i}">
        ${esc(t.name)} (${formatPrice(item.basePrice * t.mult)})
      </button>
    `).join('');

    tiersEl.querySelectorAll('.tier-btn').forEach((b) => {
      b.addEventListener('click', () => {
        tiersEl.querySelectorAll('.tier-btn').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        selectedTierIdx = Number(b.dataset.tier);
        updateModalTotal();
      });
    });

    document.querySelectorAll('#imSpeeds .speed-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.speed === 'standard');
    });
    document.querySelector('.express-fee').textContent = formatPrice(20);
    updateModalTotal();

    document.getElementById('itemModal').classList.add('open');
    document.getElementById('itemModal').setAttribute('aria-hidden', 'false');
  }

  function closeItemModal() {
    document.getElementById('itemModal').classList.remove('open');
    document.getElementById('itemModal').setAttribute('aria-hidden', 'true');
  }

  function getConfiguredPrice() {
    if (!modalItem) return 0;
    const tier = modalItem.tiers[selectedTierIdx] || modalItem.tiers[0];
    const extra = selectedSpeed === 'express' ? 20 : 0;
    return Math.round(modalItem.basePrice * tier.mult + extra);
  }

  function updateModalTotal() {
    document.getElementById('imTotalPrice').textContent = formatPrice(getConfiguredPrice());
  }

  // Bag Operations
  function addToBag(itemObj, tierName, speed, unitPrice, note) {
    const key = `${itemObj.id}__${tierName}__${speed}`;
    const existing = bag.find((b) => b.key === key);
    if (existing) {
      existing.qty += 1;
      if (note) existing.note = note;
    } else {
      bag.push({
        key,
        id: itemObj.id,
        title: itemObj.title,
        image: itemObj.image,
        tier: tierName,
        speed,
        unitPrice,
        qty: 1,
        note: note || ''
      });
    }
    saveState();
    renderBag();
    showToast(`Added "${itemObj.title}" to Request Bag`);
  }

  function renderBag() {
    const count = bag.reduce((s, x) => s + x.qty, 0);
    document.getElementById('bagCount').textContent = count;
    document.getElementById('wishlistCount').textContent = wishlist.length;

    const listEl = document.getElementById('bagItems');
    const proceedBtn = document.getElementById('proceedCheckoutBtn');

    if (!bag.length) {
      listEl.innerHTML = `<div class="bag-empty"><strong>Your Request Bag is empty</strong><p>Add any design or service package to send a bundled request to Ernest's phone.</p></div>`;
      proceedBtn.disabled = true;
    } else {
      proceedBtn.disabled = false;
      listEl.innerHTML = bag.map((item) => `
        <div class="bag-item">
          <img src="${esc(item.image)}" alt="${esc(item.title)}">
          <div>
            <h4>${esc(item.title)}</h4>
            <small>${esc(item.tier)} &bull; ${item.speed === 'express' ? 'Express 24h' : 'Standard'}</small>
            ${item.note ? `<small>Note: ${esc(item.note)}</small>` : ''}
            <div class="qty-row">
              <button type="button" class="qty-btn" data-qty="${item.key}" data-delta="-1">−</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-qty="${item.key}" data-delta="1">+</button>
            </div>
          </div>
          <div class="bag-item-price">
            <strong>${formatPrice(item.unitPrice * item.qty)}</strong>
            <button type="button" class="remove-item-btn" data-remove="${item.key}">Remove</button>
          </div>
        </div>
      `).join('');
    }

    const subtotal = bag.reduce((s, x) => s + x.unitPrice * x.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = Math.max(0, subtotal - discount);

    document.getElementById('bagSubtotal').textContent = formatPrice(subtotal);
    const discRow = document.getElementById('bagDiscountRow');
    discRow.hidden = !promoApplied || subtotal === 0;
    document.getElementById('bagDiscount').textContent = `-${formatPrice(discount)}`;
    document.getElementById('bagTotal').textContent = formatPrice(total);
  }

  function openBag() {
    document.getElementById('bagDrawer').classList.add('open');
    document.getElementById('bagDrawer').setAttribute('aria-hidden', 'false');
  }

  function closeBag() {
    document.getElementById('bagDrawer').classList.remove('open');
    document.getElementById('bagDrawer').setAttribute('aria-hidden', 'true');
  }

  // Checkout & Phone-Link Handoff
  function openCheckout(directItem) {
    if (directItem) {
      bag = [directItem];
      saveState();
      renderBag();
    }
    const subtotal = bag.reduce((s, x) => s + x.unitPrice * x.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = Math.max(0, subtotal - discount);

    const preview = document.getElementById('coOrderPreview');
    if (bag.length) {
      preview.innerHTML = `
        <strong>Request Summary (${bag.reduce((s, x) => s + x.qty, 0)} item${bag.length > 1 ? 's' : ''})</strong><br>
        ${bag.map((b) => `&bull; ${esc(b.title)} (${esc(b.tier)}) &times;${b.qty} — ${formatPrice(b.unitPrice * b.qty)}`).join('<br>')}
        <div style="margin-top:8px; font-weight:800;">Estimated Total: ${formatPrice(total)}</div>
      `;
    } else {
      preview.innerHTML = `<strong>Custom Direct Inquiry</strong><br>Tell Ernest what design or IT/VA service you need and connect directly to ${PHONE_DISPLAY}.`;
    }

    closeBag();
    closeItemModal();
    document.getElementById('checkoutModal').classList.add('open');
    document.getElementById('checkoutModal').setAttribute('aria-hidden', 'false');
  }

  function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('open');
    document.getElementById('checkoutModal').setAttribute('aria-hidden', 'true');
  }

  function buildWhatsAppMessage(refCode, name, phone, email, channel, notes) {
    const subtotal = bag.reduce((s, x) => s + x.unitPrice * x.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = Math.max(0, subtotal - discount);

    const lines = [
      `Hello Ernest Boakye! New Studio Store Request (${refCode})`,
      `--------------------------------`,
      `Client: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Preferred Reply: ${channel === 'call' ? 'Direct Phone Call' : 'WhatsApp'}`,
      ``,
      bag.length ? `Requested Items:` : `Inquiry Type: Custom Service / Design Request`,
      ...bag.map((b, i) => `${i + 1}. ${b.title} [${b.tier} | ${b.speed}] x${b.qty} - ${formatPrice(b.unitPrice * b.qty)}${b.note ? ` (Note: ${b.note})` : ''}`),
      bag.length ? `Estimated Total: ${formatPrice(total)}${promoApplied ? ' (ERNEST10 applied)' : ''}` : null,
      ``,
      `Project Brief:`,
      notes
    ].filter((x) => x !== null);

    return lines.join('\n');
  }

  function triggerPhoneHandoffAnimation(waUrl, briefText, refCode) {
    const overlay = document.getElementById('handoffOverlay');
    const ring = document.getElementById('handoffRingProgress');
    const pill1 = document.getElementById('hpill1');
    const pill2 = document.getElementById('hpill2');
    const pill3 = document.getElementById('hpill3');
    const heading = document.getElementById('handoffHeading');
    const sub = document.getElementById('handoffSub');
    const dispatchBox = document.getElementById('handoffDispatchBox');
    const redirectBar = document.getElementById('handoffRedirectBar');
    const fill = document.getElementById('redirectProgressFill');
    const countdownEl = document.getElementById('redirectCountdown');

    clearInterval(redirectTimer);
    overlay.classList.remove('burst');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');

    // Reset UI
    pill1.className = 'hpill active';
    pill2.className = 'hpill';
    pill3.className = 'hpill';
    dispatchBox.hidden = true;
    redirectBar.hidden = true;
    fill.style.width = '0%';
    ring.style.strokeDashoffset = '220';
    heading.textContent = 'Sealing Your Request...';
    sub.innerHTML = `Packaging reference <strong>${refCode}</strong> for Ernest Boakye.`;

    document.getElementById('handoffWhatsappLink').href = waUrl;
    document.getElementById('copyBriefBtn').onclick = () => {
      navigator.clipboard?.writeText(briefText).then(() => showToast('Request brief copied!'));
    };

    // Stage 2: Link to Phone (+233 50 183 6303)
    setTimeout(() => {
      pill1.className = 'hpill done';
      pill2.className = 'hpill active';
      ring.style.strokeDashoffset = '95';
      overlay.classList.add('burst');
      heading.textContent = `Linked to ${PHONE_DISPLAY}`;
      sub.innerHTML = `Your brief is ready! Tap below to open WhatsApp or call Ernest directly.`;
      dispatchBox.hidden = false;
    }, 950);

    // Stage 3: Redirect to Portfolio Page
    setTimeout(() => {
      pill2.className = 'hpill done';
      pill3.className = 'hpill active';
      ring.style.strokeDashoffset = '0';
      redirectBar.hidden = false;

      let secs = 6;
      countdownEl.textContent = secs;
      requestAnimationFrame(() => { fill.style.width = '100%'; });

      redirectTimer = setInterval(() => {
        secs -= 1;
        countdownEl.textContent = Math.max(0, secs);
        if (secs <= 0) {
          clearInterval(redirectTimer);
          window.location.href = PORTFOLIO_URL;
        }
      }, 1000);
    }, 2300);
  }

  // Event Wiring
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open]');
    if (openBtn) {
      openItemModal(openBtn.dataset.open);
      return;
    }

    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      const id = wishBtn.dataset.wish;
      if (wishlist.includes(id)) {
        wishlist = wishlist.filter((x) => x !== id);
        showToast('Removed from Saved Favorites');
      } else {
        wishlist.push(id);
        showToast('Saved to Favorites');
      }
      saveState();
      renderCatalog();
      renderBag();
      return;
    }

    const quickBtn = e.target.closest('[data-quickadd]');
    if (quickBtn) {
      const item = ALL_ITEMS.find((x) => x.id === quickBtn.dataset.quickadd);
      if (item) {
        addToBag(item, item.tiers[0].name, 'standard', item.basePrice, '');
      }
      return;
    }

    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) {
      const key = qtyBtn.dataset.qty;
      const delta = Number(qtyBtn.dataset.delta);
      const entry = bag.find((x) => x.key === key);
      if (entry) {
        entry.qty += delta;
        if (entry.qty <= 0) bag = bag.filter((x) => x.key !== key);
        saveState();
        renderBag();
      }
      return;
    }

    const remBtn = e.target.closest('[data-remove]');
    if (remBtn) {
      bag = bag.filter((x) => x.key !== remBtn.dataset.remove);
      saveState();
      renderBag();
    }
  });

  // Toolbar events
  document.getElementById('catalogSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById('categoryFilters').addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.cat;
    renderCatalog();
  });

  document.getElementById('catalogSort').addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderCatalog();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    activeCategory = 'all';
    searchQuery = '';
    wishlistOnly = false;
    document.getElementById('catalogSearch').value = '';
    document.getElementById('wishlistFilterBtn').classList.remove('active');
    document.querySelectorAll('.filter-pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === 'all'));
    renderCatalog();
  });

  document.getElementById('wishlistFilterBtn').addEventListener('click', (e) => {
    wishlistOnly = !wishlistOnly;
    e.currentTarget.classList.toggle('active', wishlistOnly);
    renderCatalog();
  });

  // Currency Switch
  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.curr-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currency = btn.dataset.currency;
      updateHeroFeature();
      renderCatalog();
      renderServicesStore();
      renderBag();
      if (modalItem) openItemModal(modalItem.id);
    });
  });

  // Speed selector in modal
  document.querySelectorAll('#imSpeeds .speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#imSpeeds .speed-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSpeed = btn.dataset.speed;
      updateModalTotal();
    });
  });

  document.getElementById('imClose').addEventListener('click', closeItemModal);
  document.getElementById('itemModal').addEventListener('click', (e) => {
    if (e.target.id === 'itemModal') closeItemModal();
  });

  document.getElementById('imAddBagBtn').addEventListener('click', () => {
    if (!modalItem) return;
    const tier = modalItem.tiers[selectedTierIdx] || modalItem.tiers[0];
    const note = document.getElementById('imCustomNote').value.trim();
    addToBag(modalItem, tier.name, selectedSpeed, getConfiguredPrice(), note);
    closeItemModal();
    openBag();
  });

  document.getElementById('imDirectRequestBtn').addEventListener('click', () => {
    if (!modalItem) return;
    const tier = modalItem.tiers[selectedTierIdx] || modalItem.tiers[0];
    const note = document.getElementById('imCustomNote').value.trim();
    openCheckout({
      key: `${modalItem.id}__${tier.name}__${selectedSpeed}`,
      id: modalItem.id,
      title: modalItem.title,
      image: modalItem.image,
      tier: tier.name,
      speed: selectedSpeed,
      unitPrice: getConfiguredPrice(),
      qty: 1,
      note
    });
  });

  // Bag Drawer
  document.getElementById('openBagBtn').addEventListener('click', openBag);
  document.getElementById('closeBagBtn').addEventListener('click', closeBag);
  document.getElementById('bagDrawer').addEventListener('click', (e) => {
    if (e.target.id === 'bagDrawer') closeBag();
  });

  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'ERNEST10') {
      promoApplied = true;
      renderBag();
      showToast('ERNEST10 applied — 10% off!');
    } else {
      showToast('Try code ERNEST10 for 10% off');
    }
  });

  document.getElementById('proceedCheckoutBtn').addEventListener('click', () => openCheckout(null));
  document.getElementById('heroQuickRequestBtn').addEventListener('click', () => openCheckout(null));
  document.getElementById('floatingRequestBtn').addEventListener('click', () => openCheckout(null));

  // Checkout Modal
  document.getElementById('coClose').addEventListener('click', closeCheckout);
  document.getElementById('checkoutModal').addEventListener('click', (e) => {
    if (e.target.id === 'checkoutModal') closeCheckout();
  });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('coName').value.trim();
    const phone = document.getElementById('coPhone').value.trim();
    const email = document.getElementById('coEmail').value.trim();
    const channel = document.getElementById('coChannel').value;
    const notes = document.getElementById('coNotes').value.trim();
    const refCode = `EB-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const briefText = buildWhatsAppMessage(refCode, name, phone, email, channel, notes);
    const waUrl = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(briefText)}`;

    // Clear bag after submission
    bag = [];
    promoApplied = false;
    saveState();
    renderBag();
    closeCheckout();

    // Open WhatsApp tab immediately on user submit gesture if selected
    if (channel === 'whatsapp') {
      window.open(waUrl, '_blank', 'noopener');
    }

    triggerPhoneHandoffAnimation(waUrl, briefText, refCode);
  });

  document.getElementById('stayOnStoreBtn').addEventListener('click', () => {
    clearInterval(redirectTimer);
    document.getElementById('handoffOverlay').classList.remove('open');
    document.getElementById('handoffOverlay').setAttribute('aria-hidden', 'true');
  });

  // Theme Toggle synced with Portfolio
  const themeBtn = document.getElementById('themeToggle');
  function syncThemeIcons() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.getElementById('iconSun').style.display = isDark ? 'block' : 'none';
    document.getElementById('iconMoon').style.display = isDark ? 'none' : 'block';
  }
  syncThemeIcons();
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('eb-theme', next);
    syncThemeIcons();
  });

  // Mobile Drawer
  const drawer = document.getElementById('mobileDrawer');
  document.getElementById('menuToggle').addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('drawerClose').addEventListener('click', () => drawer.classList.remove('open'));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => drawer.classList.remove('open')));

  // Scroll Progress
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
    document.getElementById('scrollProgress').style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // Init
  updateHeroFeature();
  renderCatalog();
  renderServicesStore();
  renderReviewsAndFaq();
  renderBag();
})();
