/* ==========================================================================
   Ernest Boakye Studio Store — Interactive E-Commerce & Phone-Link Engine
   ========================================================================== */

(function () {
  const CMS = window.EBStoreCMS ? window.EBStoreCMS.loadStoreCMS() : null;
  const SETTINGS = CMS ? CMS.settings : {};
  const PHONE_DISPLAY = SETTINGS.phoneDisplay || SETTINGS.phone || '+233 50 183 6303';
  const PHONE_RAW = SETTINGS.phoneRaw || SETTINGS.whatsappNumber || '233501836303';
  const PORTFOLIO_URL = SETTINGS.portfolioUrl || '../index.html';
  const PROMO_CODE = (SETTINGS.promoCode || 'ERNEST10').toUpperCase();
  const PROMO_PCT = Number(SETTINGS.promoDiscountPct ?? 10);
  const EXPRESS_FEE = Number(SETTINGS.expressFeeUsd ?? 20);
  const BAG_KEY = 'eb-store-bag-v1';
  const WISH_KEY = 'eb-store-wish-v1';
  const GHS_RATE = Number(SETTINGS.ghsRate || 15.5);

  const SERVICE_CATEGORIES = CMS && Array.isArray(CMS.serviceCategories) ? CMS.serviceCategories : [];
  const CATALOG_ITEMS = CMS && Array.isArray(CMS.catalogItems) ? CMS.catalogItems : [];
  const SOCIALS = CMS ? CMS.socials : {};

  function getServiceById(id) {
    return SERVICE_CATEGORIES.find((s) => s.id === id) || null;
  }

  function getServiceLabel(serviceId) {
    const srv = getServiceById(serviceId);
    return srv ? srv.title : 'Studio Service';
  }

  const REVIEWS = [
    { quote: "The logo and branding package transformed our business. Professional, unique, and gets compliments constantly.", author: 'Genesis Shishidzee', role: 'Design Client' },
    { quote: "Seamless process from request to delivery. Everything was cohesive, eye-catching, and delivered on schedule.", author: 'Mosley Vann Anderson', role: 'Branding Client' },
    { quote: "Exceptional eye for brand colors, networking reliability, and fast delivery. Easily one of the most dependable specialists I have worked with.", author: 'Mr. Bright Akpende', role: 'Campaign & IT Client' }
  ];

  const FAQS = [
    { q: 'How does the phone-linked request work?', a: `When you submit your Order List or quick inquiry, our system generates an official invoice with your selected items, tier, and notes, and prompts you to send it to Ernest's WhatsApp (${PHONE_DISPLAY}) for review before proceeding.` },
    { q: 'How do I browse items under a specific service?', a: 'Tap any Service Category card at the top — such as Graphic Design & Branding or Networking, Cabling & IT — and the catalog immediately filters to show every deliverable and price under that service.' },
    { q: 'What payment methods are accepted?', a: 'Payments are arranged directly after confirming your brief via WhatsApp/Phone—supporting Mobile Money (MTN/Telecel), bank transfer, and international cards.' },
    { q: 'How fast is delivery?', a: 'Standard turnaround is 3–5 business days (or scheduled same-week for on-site networking & cabling). Need it urgently? Select the Express 24h option inside any item configurator.' }
  ];

  // State
  let currency = 'USD';
  let activeServiceId = 'all';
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

  function getTierPrice(item, tier) {
    if (!tier) return Number(item.basePrice || 0);
    if (tier.delta !== undefined) return Number(item.basePrice || 0) + Number(tier.delta || 0);
    if (tier.mult !== undefined) return Math.round(Number(item.basePrice || 0) * Number(tier.mult || 1));
    return Number(item.basePrice || 0);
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
    if (!CATALOG_ITEMS.length) return;
    const item = CATALOG_ITEMS[heroIndex % CATALOG_ITEMS.length];
    const img = document.getElementById('heroFeatureImg');
    const cat = document.getElementById('heroFeatureCat');
    const price = document.getElementById('heroFeaturePrice');
    const title = document.getElementById('heroFeatureTitle');
    const sub = document.getElementById('heroFeatureSub');
    const btn = document.getElementById('heroFeatureAddBtn');
    if (!img) return;
    img.src = item.image;
    img.alt = item.title;
    cat.textContent = getServiceLabel(item.serviceId);
    price.textContent = formatPrice(item.basePrice);
    title.textContent = item.title;
    sub.textContent = item.subtitle;
    btn.onclick = () => openItemModal(item.id);
  }

  setInterval(() => {
    if (!CATALOG_ITEMS.length) return;
    heroIndex = (heroIndex + 1) % CATALOG_ITEMS.length;
    updateHeroFeature();
  }, 4500);

  // Render Clickable Service Category Cards
  function renderServiceHub() {
    const wrap = document.getElementById('serviceCategoryCards');
    if (!wrap) return;
    wrap.innerHTML = SERVICE_CATEGORIES.map((srv) => {
      const count = CATALOG_ITEMS.filter((x) => x.serviceId === srv.id).length;
      const isActive = activeServiceId === srv.id;
      const extraIcons = srv.id === 'cctv-safety'
        ? `<span class="service-hub-icons" title="CCTV Camera &amp; Fire Safety Equipment" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
           </span>`
        : '';
      return `
        <button type="button" class="service-hub-card ${isActive ? 'active' : ''}" data-select-service="${esc(srv.id)}">
          <div class="service-hub-media">
            <img src="${esc(srv.image)}" alt="${esc(srv.title)}" loading="lazy">
            <span class="service-hub-badge">${esc(srv.badge || 'Service')}</span>
            ${extraIcons}
            <span class="service-hub-count">${count} ${count === 1 ? 'item' : 'items'}</span>
          </div>
          <div class="service-hub-body">
            <h3>${esc(srv.title)}</h3>
            <p>${esc(srv.subtitle)}</p>
            <span class="service-hub-cta">${isActive ? '✓ Viewing Items Below' : 'View Items & Prices →'}</span>
          </div>
        </button>
      `;
    }).join('');
  }

  function renderFilterPills() {
    const wrap = document.getElementById('categoryFilters');
    if (!wrap) return;
    const pills = [
      `<button type="button" class="filter-pill ${activeServiceId === 'all' ? 'active' : ''}" data-cat="all">All Services (${CATALOG_ITEMS.length})</button>`,
      ...SERVICE_CATEGORIES.map((srv) => {
        const count = CATALOG_ITEMS.filter((x) => x.serviceId === srv.id).length;
        return `<button type="button" class="filter-pill ${activeServiceId === srv.id ? 'active' : ''}" data-cat="${esc(srv.id)}">${esc(srv.title)} (${count})</button>`;
      }),
    ];
    wrap.innerHTML = pills.join('');
  }

  function updateActiveServiceBanner(filteredCount) {
    const badgeEl = document.getElementById('activeServiceBadge');
    const titleEl = document.getElementById('activeServiceTitle');
    const descEl = document.getElementById('activeServiceDesc');
    const countEl = document.getElementById('activeServiceCount');
    if (!badgeEl || !titleEl || !descEl || !countEl) return;

    if (activeServiceId === 'all') {
      badgeEl.textContent = 'All Services';
      titleEl.textContent = 'All Available Deliverables & Prices';
      descEl.textContent = 'Organized by service category. Tap any service above to explore its sub-categories (e.g. Flyers, Banners, Logos or Cisco Routing & Cabling).';
    } else {
      const srv = getServiceById(activeServiceId);
      badgeEl.textContent = srv ? (srv.badge || 'Selected Service') : 'Selected Service';
      titleEl.textContent = srv ? srv.title : 'Service Deliverables';
      descEl.textContent = srv ? (srv.description || srv.subtitle) : '';
    }
    countEl.textContent = `${filteredCount} ${filteredCount === 1 ? 'item' : 'items'}`;
  }

  function selectServiceCategory(serviceId, scrollToCatalog) {
    activeServiceId = serviceId || 'all';
    renderServiceHub();
    renderFilterPills();
    renderCatalog();
    if (scrollToCatalog) {
      const target = document.getElementById('catalog');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Render Catalog
  function getFilteredItems() {
    let list = CATALOG_ITEMS.filter((item) => {
      if (wishlistOnly && !wishlist.includes(item.id)) return false;
      if (activeServiceId !== 'all' && item.serviceId !== activeServiceId) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const srvLabel = getServiceLabel(item.serviceId).toLowerCase();
        const subCat = (item.subCategory || '').toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          (item.description || '').toLowerCase().includes(q) ||
          srvLabel.includes(q) ||
          subCat.includes(q)
        );
      }
      return true;
    });

    if (sortMode === 'price-asc') list = [...list].sort((a, b) => a.basePrice - b.basePrice);
    else if (sortMode === 'price-desc') list = [...list].sort((a, b) => b.basePrice - a.basePrice);
    else if (sortMode === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderProductCard(item) {
    const saved = wishlist.includes(item.id);
    const badgeText = item.subCategory || getServiceLabel(item.serviceId);
    return `
      <article class="product-card" data-id="${esc(item.id)}">
        <div class="product-media" data-open="${esc(item.id)}">
          <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy">
          <span class="product-cat">${esc(badgeText)}</span>
          <button type="button" class="wish-btn ${saved ? 'saved' : ''}" data-wish="${esc(item.id)}" aria-label="Save ${esc(item.title)}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
        </div>
        <div class="product-body">
          <div class="product-top-meta">
            <span>&#9733; ${Number(item.rating || 5).toFixed(1)} (${item.reviews || 12})</span>
            <span>${esc(item.sku || '')}</span>
          </div>
          <h3 class="product-title" data-open="${esc(item.id)}">${esc(item.title)}</h3>
          <p class="product-sub">${esc(item.subtitle)}</p>
          <div class="product-foot">
            <div class="product-price">
              <small>Starting from</small>
              ${formatPrice(item.basePrice)}
            </div>
            <div class="product-btns">
              <button type="button" class="btn-outline-sm" data-open="${esc(item.id)}">${item.samples && item.samples.length ? 'View Samples' : 'Customize'}</button>
              <button type="button" class="btn-quick-add" data-quickadd="${esc(item.id)}">+ Order</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const grid = document.getElementById('productsGrid');
    const empty = document.getElementById('catalogEmpty');
    const items = getFilteredItems();

    updateActiveServiceBanner(items.length);

    if (!items.length) {
      grid.className = 'products-grid';
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    // Group by subCategory when a specific service is selected, or by Service Category when viewing all
    const groups = new Map();
    items.forEach((item) => {
      const key = activeServiceId === 'all'
        ? getServiceLabel(item.serviceId)
        : (item.subCategory || 'Available Deliverables');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    grid.className = 'catalog-groups-wrap';
    grid.innerHTML = Array.from(groups.entries()).map(([groupTitle, groupItems]) => `
      <div class="catalog-group-block">
        <div class="catalog-group-head">
          <h3>${esc(groupTitle)}</h3>
          <span class="catalog-group-count">${groupItems.length} ${groupItems.length === 1 ? 'item' : 'items'}</span>
        </div>
        <div class="products-grid">
          ${groupItems.map(renderProductCard).join('')}
        </div>
      </div>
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
  let modalSampleIdx = 0;

  function renderModalSample() {
    if (!modalItem || !Array.isArray(modalItem.samples) || !modalItem.samples.length) return;
    const sample = modalItem.samples[modalSampleIdx] || modalItem.samples[0];
    document.getElementById('imImg').src = sample.image;
    document.getElementById('imImg').alt = sample.title || modalItem.title;
    document.getElementById('imSampleLabel').textContent = `Sample ${modalSampleIdx + 1} of ${modalItem.samples.length} • ${sample.title}`;
    document.querySelectorAll('#imSampleThumbs .im-thumb-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === modalSampleIdx);
    });
  }

  function openItemModal(id) {
    const item = CATALOG_ITEMS.find((x) => x.id === id);
    if (!item) return;
    modalItem = item;
    selectedTierIdx = 0;
    selectedSpeed = 'standard';
    modalSampleIdx = 0;

    document.getElementById('imImg').src = item.image;
    document.getElementById('imImg').alt = item.title;
    document.getElementById('imCat').textContent = getServiceLabel(item.serviceId);
    document.getElementById('imRating').textContent = `★ ${Number(item.rating || 5).toFixed(1)} (${item.reviews || 12} reviews)`;
    document.getElementById('imSku').textContent = item.sku || '';
    document.getElementById('imTitle').textContent = item.title;
    document.getElementById('imDesc').textContent = item.description;
    document.getElementById('imCustomNote').value = '';

    const sampleNav = document.getElementById('imSampleNav');
    const sampleThumbs = document.getElementById('imSampleThumbs');
    if (Array.isArray(item.samples) && item.samples.length) {
      sampleNav.hidden = false;
      sampleThumbs.hidden = false;
      sampleThumbs.innerHTML = item.samples.map((s, i) => `
        <button type="button" class="im-thumb-btn ${i === 0 ? 'active' : ''}" data-sample-idx="${i}" title="${esc(s.title)}">
          <img src="${esc(s.image)}" alt="${esc(s.title)}">
        </button>
      `).join('');
      sampleThumbs.querySelectorAll('.im-thumb-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          modalSampleIdx = Number(btn.dataset.sampleIdx);
          renderModalSample();
        });
      });
      document.getElementById('imSamplePrev').onclick = () => {
        modalSampleIdx = (modalSampleIdx - 1 + item.samples.length) % item.samples.length;
        renderModalSample();
      };
      document.getElementById('imSampleNext').onclick = () => {
        modalSampleIdx = (modalSampleIdx + 1) % item.samples.length;
        renderModalSample();
      };
      renderModalSample();
    } else {
      sampleNav.hidden = true;
      sampleThumbs.hidden = true;
      sampleThumbs.innerHTML = '';
    }

    const tiers = Array.isArray(item.tiers) && item.tiers.length
      ? item.tiers
      : [{ name: 'Standard Package', delta: 0 }];

    const tiersEl = document.getElementById('imTiers');
    tiersEl.innerHTML = tiers.map((t, i) => `
      <button type="button" class="tier-btn ${i === 0 ? 'active' : ''}" data-tier="${i}">
        ${esc(t.name)} (${formatPrice(getTierPrice(item, t))})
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
    document.querySelector('.express-fee').textContent = formatPrice(EXPRESS_FEE);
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
    const tiers = Array.isArray(modalItem.tiers) && modalItem.tiers.length
      ? modalItem.tiers
      : [{ name: 'Standard Package', delta: 0 }];
    const tier = tiers[selectedTierIdx] || tiers[0];
    const extra = selectedSpeed === 'express' ? EXPRESS_FEE : 0;
    return Math.round(getTierPrice(modalItem, tier) + extra);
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
    showToast(`Added "${itemObj.title}" to Order List`);
  }

  function renderBag() {
    const count = bag.reduce((s, x) => s + x.qty, 0);
    document.getElementById('bagCount').textContent = count;
    document.getElementById('wishlistCount').textContent = wishlist.length;

    const listEl = document.getElementById('bagItems');
    const proceedBtn = document.getElementById('proceedCheckoutBtn');

    if (!bag.length) {
      listEl.innerHTML = `<div class="bag-empty"><strong>Your Order List is empty</strong><p>Add any design or service package to generate your invoice and send it to Ernest's WhatsApp.</p></div>`;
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

    const serviceCardBtn = e.target.closest('[data-select-service]');
    if (serviceCardBtn) {
      selectServiceCategory(serviceCardBtn.dataset.selectService, true);
      return;
    }

    const quickBtn = e.target.closest('[data-quickadd]');
    if (quickBtn) {
      const item = CATALOG_ITEMS.find((x) => x.id === quickBtn.dataset.quickadd);
      if (item) {
        const firstTier = (item.tiers && item.tiers[0]) ? item.tiers[0] : { name: 'Standard Package', delta: 0 };
        addToBag(item, firstTier.name, 'standard', getTierPrice(item, firstTier), '');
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
    selectServiceCategory(pill.dataset.cat, false);
  });

  document.getElementById('catalogSort').addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderCatalog();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    searchQuery = '';
    wishlistOnly = false;
    document.getElementById('catalogSearch').value = '';
    document.getElementById('wishlistFilterBtn').classList.remove('active');
    selectServiceCategory('all', false);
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
    if (code === PROMO_CODE) {
      promoApplied = true;
      renderBag();
      showToast(`${PROMO_CODE} applied — ${PROMO_PCT}% off!`);
    } else {
      showToast(`Try code ${PROMO_CODE} for ${PROMO_PCT}% off`);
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

  let lastInvoice = null;

  function openInvoiceModal(inv) {
    lastInvoice = inv;
    document.getElementById('invMeta').textContent = `${inv.refCode} • ${inv.dateStr}`;
    document.getElementById('invClientGrid').innerHTML = `
      <div><strong>Billed To</strong>${esc(inv.name)}</div>
      <div><strong>Phone / WhatsApp</strong>${esc(inv.phone)}</div>
      <div><strong>Email</strong>${esc(inv.email || 'Not provided')}</div>
      <div><strong>Project Notes</strong>${esc(inv.notes)}</div>
    `;

    const rowsHtml = inv.items.length
      ? inv.items.map((b) => `
          <tr>
            <td><strong>${esc(b.title)}</strong>${b.note ? `<br><small>${esc(b.note)}</small>` : ''}</td>
            <td>${esc(b.tier)}<br><small>${b.speed === 'express' ? 'Express 24h' : 'Standard'}</small></td>
            <td>&times;${b.qty}</td>
            <td>${formatPrice(b.unitPrice * b.qty)}</td>
          </tr>
        `).join('')
      : `
          <tr>
            <td><strong>Custom Service / Strategy Inquiry</strong></td>
            <td>Tailored Consultation</td>
            <td>&times;1</td>
            <td>TBD on Review</td>
          </tr>
        `;
    document.getElementById('invTableBody').innerHTML = rowsHtml;

    const ghsTotal = Math.round(inv.total * GHS_RATE);
    const usdTotal = Math.round(inv.total);
    document.getElementById('invTotals').innerHTML = inv.items.length
      ? `
        <div>Subtotal: <strong>${formatPrice(inv.subtotal)}</strong></div>
        ${inv.discount > 0 ? `<div style="color:var(--whatsapp);">Promo (${PROMO_CODE}): <strong>-${formatPrice(inv.discount)}</strong></div>` : ''}
        <div class="inv-grand">Total Due: ${formatPrice(inv.total)} <small style="font-weight:600; color:var(--ink-muted);">(${currency === 'USD' ? `₵${ghsTotal.toLocaleString()}` : `$${usdTotal.toLocaleString()}`})</small></div>
      `
      : `<div class="inv-grand">Custom Quote — Pending Review</div>`;

    document.getElementById('invoiceModal').classList.add('open');
    document.getElementById('invoiceModal').setAttribute('aria-hidden', 'false');
  }

  function closeInvoiceModal() {
    document.getElementById('invoiceModal').classList.remove('open');
    document.getElementById('invoiceModal').setAttribute('aria-hidden', 'true');
  }

  document.getElementById('invClose').addEventListener('click', closeInvoiceModal);
  document.getElementById('invoiceModal').addEventListener('click', (e) => {
    if (e.target.id === 'invoiceModal') closeInvoiceModal();
  });

  document.getElementById('invPrintBtn').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('invCopyBtn').addEventListener('click', () => {
    if (!lastInvoice) return;
    navigator.clipboard?.writeText(lastInvoice.briefText).then(() => {
      showToast('Invoice copied! Ready to paste on WhatsApp.');
    }).catch(() => {
      showToast('Use Print / Save PDF or Send on WhatsApp.');
    });
  });

  document.getElementById('invSendWaBtn').addEventListener('click', () => {
    if (!lastInvoice) return;
    closeInvoiceModal();
    window.open(lastInvoice.waUrl, '_blank', 'noopener');
    triggerPhoneHandoffAnimation(lastInvoice.waUrl, lastInvoice.briefText, lastInvoice.refCode);
  });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('coName').value.trim();
    const phone = document.getElementById('coPhone').value.trim();
    const email = document.getElementById('coEmail').value.trim();
    const channel = document.getElementById('coChannel').value;
    const notes = document.getElementById('coNotes').value.trim();
    const refCode = `INV-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const itemsSnapshot = bag.map((b) => ({ ...b }));
    const subtotal = itemsSnapshot.reduce((s, x) => s + x.unitPrice * x.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * (PROMO_PCT / 100)) : 0;
    const total = Math.max(0, subtotal - discount);

    const rawBrief = buildWhatsAppMessage(refCode, name, phone, email, channel, notes);
    const briefText = `${rawBrief}\n\n[INVOICE REVIEW] Please review this invoice before we proceed into the business idea or business strategy.`;
    const waUrl = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(briefText)}`;

    // Clear order list after generating invoice
    bag = [];
    promoApplied = false;
    saveState();
    renderBag();
    closeCheckout();

    openInvoiceModal({
      refCode,
      dateStr: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      name,
      phone,
      email,
      channel,
      notes,
      items: itemsSnapshot,
      subtotal,
      discount,
      total,
      briefText,
      waUrl
    });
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

  // Hydrate CMS Settings & Social Handles
  function hydrateStoreSettingsAndSocials() {
    const brandName = SETTINGS.storeName || SETTINGS.storeBrand;
    if (brandName) {
      document.querySelectorAll('.shop-header .brand-text strong').forEach((el) => {
        el.innerHTML = `${esc(brandName)}<span class="brand-dot">.</span>`;
      });
    }
    const storeFootName = SETTINGS.storeFooterName || SETTINGS.footerBrand || brandName;
    if (storeFootName) {
      document.querySelectorAll('.shop-footer .brand-text strong').forEach((el) => {
        el.innerHTML = `${esc(storeFootName)}<span class="brand-dot">.</span>`;
      });
    }
    const tagline = SETTINGS.storeTagline || SETTINGS.storeSubtitle;
    if (tagline) {
      document.querySelectorAll('.brand-text small').forEach((el) => {
        el.textContent = tagline;
      });
    }
    if (SETTINGS.storeLogo) {
      document.querySelectorAll('.brand-mark img').forEach((el) => {
        el.src = SETTINGS.storeLogo;
      });
    }
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && SETTINGS.storeHeroTitle) heroTitle.textContent = SETTINGS.storeHeroTitle;
    const heroSub = document.querySelector('.hero-sub');
    if (heroSub && (SETTINGS.heroSub || SETTINGS.storeHeroSub)) {
      heroSub.textContent = SETTINGS.heroSub || SETTINGS.storeHeroSub;
    }

    const fPhone = document.getElementById('footerPhoneLink');
    if (fPhone) {
      fPhone.textContent = PHONE_DISPLAY;
      fPhone.href = `tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`;
    }
    const fWa = document.getElementById('footerWaLink');
    if (fWa) fWa.href = `https://wa.me/${PHONE_RAW}`;
    const fEmail = document.getElementById('footerEmailLink');
    if (fEmail && SETTINGS.email) {
      fEmail.textContent = SETTINGS.email;
      fEmail.href = `mailto:${SETTINGS.email}`;
    }
    const cCall = document.getElementById('conciergeCallLink');
    if (cCall) cCall.href = `tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`;
    const cText = document.getElementById('conciergePhoneText');
    if (cText) cText.textContent = PHONE_DISPLAY;

    const socialsWrap = document.getElementById('footerSocials');
    if (socialsWrap && SOCIALS) {
      if (Array.isArray(SOCIALS)) {
        socialsWrap.innerHTML = SOCIALS.filter((s) => s.active).map((s) => `
          <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>
        `).join('');
      } else if (typeof SOCIALS === 'object') {
        const entries = Object.entries(SOCIALS).filter(([, url]) => Boolean(url));
        if (entries.length) {
          socialsWrap.innerHTML = entries.map(([name, url]) => `
            <a href="${esc(url)}" target="_blank" rel="noopener">${esc(name.charAt(0).toUpperCase() + name.slice(1))}</a>
          `).join('');
        }
      }
    }
  }

  // Argon AI — Studio Assistant
  const argonPanel = document.getElementById('argonPanel');
  const argonMessages = document.getElementById('argonMessages');
  const argonToggle = document.getElementById('argonToggle');
  const argonClose = document.getElementById('argonClose');
  const argonForm = document.getElementById('argonForm');
  const argonInput = document.getElementById('argonInput');
  let argonBooted = false;

  function appendArgonMsg(text, who) {
    const div = document.createElement('div');
    div.className = `argon-msg ${who}`;
    div.textContent = text;
    argonMessages.appendChild(div);
    argonMessages.scrollTop = argonMessages.scrollHeight;
  }

  function getArgonReply(query) {
    const q = query.toLowerCase();
    if (q.includes('issue') || q.includes('problem') || q.includes('help') || q.includes('error') || q.includes('support') || q.includes('trouble')) {
      return `I'm here to help! Tap any Service Category card at the top to see its items and prices, or click "Request Now" in the bottom-right to message Ernest directly on WhatsApp at ${PHONE_DISPLAY}.`;
    }
    if (q.includes('price') || q.includes('cost') || q.includes('how much') || q.includes('rate')) {
      const minPrice = CATALOG_ITEMS.length ? Math.min(...CATALOG_ITEMS.map((d) => d.basePrice)) : 40;
      return `Items start from ${formatPrice(minPrice)}. Tap any service (like Graphic Design or Networking & Cabling) to see exact deliverables and pricing. You can switch between USD ($) and GHS (₵) in the top bar, and use code ${PROMO_CODE} for ${PROMO_PCT}% off!`;
    }
    if (q.includes('service') || q.includes('offer') || q.includes('skill') || q.includes('network') || q.includes('cabl') || q.includes('va')) {
      const names = SERVICE_CATEGORIES.map((s) => s.title).join(', ');
      return `Ernest offers: ${names}. Tap any Service card in Step 01 to view all items and prices under that service!`;
    }
    if (q.includes('order') || q.includes('request') || q.includes('pay') || q.includes('book') || q.includes('whatsapp') || q.includes('invoice')) {
      return `Add any design or IT/VA package to your Order List, then click "Proceed to Phone Request". You'll receive an official invoice to send to Ernest on WhatsApp (${PHONE_DISPLAY}) for review before we proceed into your business idea or strategy!`;
    }
    if (q.includes('promo') || q.includes('discount') || q.includes('coupon')) {
      return `Use promo code ${PROMO_CODE} inside your Order List to get ${PROMO_PCT}% off your total estimate!`;
    }
    if (q.includes('social') || q.includes('instagram') || q.includes('behance') || q.includes('tiktok')) {
      return `You can connect with Ernest via the social links in the footer below or message ${PHONE_DISPLAY}!`;
    }
    return `Great question! I'm Argon AI. Tap any Service Category (Graphic Design, Networking & Cabling, Virtual Assistant, or Content & AI) to browse items & prices, ask about promo code ${PROMO_CODE}, or reach Ernest at ${PHONE_DISPLAY}.`;
  }

  function openArgon() {
    argonPanel.classList.add('open');
    argonPanel.setAttribute('aria-hidden', 'false');
    if (!argonBooted) {
      argonBooted = true;
      appendArgonMsg(`Hi! I'm Argon AI, Ernest Boakye's studio assistant. Tap any service to see its items and prices, or ask me anything!`, 'bot');
    }
  }

  function closeArgon() {
    argonPanel.classList.remove('open');
    argonPanel.setAttribute('aria-hidden', 'true');
  }

  if (argonToggle) {
    argonToggle.addEventListener('click', () => {
      if (argonPanel.classList.contains('open')) closeArgon();
      else openArgon();
    });
    argonClose.addEventListener('click', closeArgon);

    document.getElementById('argonChips').addEventListener('click', (e) => {
      const chip = e.target.closest('.argon-chip');
      if (!chip) return;
      const q = chip.dataset.q;
      appendArgonMsg(q, 'user');
      setTimeout(() => appendArgonMsg(getArgonReply(q), 'bot'), 260);
    });

    argonForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = argonInput.value.trim();
      if (!q) return;
      argonInput.value = '';
      appendArgonMsg(q, 'user');
      setTimeout(() => appendArgonMsg(getArgonReply(q), 'bot'), 260);
    });
  }

  // Init
  hydrateStoreSettingsAndSocials();
  updateHeroFeature();
  renderServiceHub();
  renderFilterPills();
  renderCatalog();
  renderReviewsAndFaq();
  renderBag();

  window.addEventListener('storage', (e) => {
    if (e.key && e.key.startsWith('eb-store-cms-v')) window.location.reload();
  });
})();
