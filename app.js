/* ==========================================================================
   Ernest Boakye — Interactive Portfolio & Superadmin CMS
   Visitors see ONLY published data. Superadmin can add, edit, delete,
   and publish changes live.
   ========================================================================== */

(function () {
  const PUBLISHED_KEY = 'eb-published-data-v3';
  const DRAFT_KEY = 'eb-draft-data-v3';
  const PASS_HASH_KEY = 'eb-admin-pass-hash';
  const DEFAULT_PASS_HASH = 'cc8530f4ab298a3fbf47ff5765f63ba52b7a611b29f9cc6ae131511ba0c4e56f';
  const ADMIN_SESSION_KEY = 'eb-admin-unlocked';

  async function sha256Hex(text) {
    const bytes = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  const DEFAULT_DATA = {
    profile: {
      location: 'Accra, Ghana • Available Worldwide',
      heroDesc: 'A multidisciplinary creative and IT specialist blending bold brand design, Cisco-certified networking & hardware support, and ALX-certified virtual assistance to help ambitious businesses stand out and stay connected.',
      cvUrl: 'https://docs.google.com/document/d/1373iipCDg1QybuY1lAdkcWVq2ZpEyH8f6VcVw_jtUcI/edit?usp=sharing',
      logo: 'assets/ernest-portrait.jpg',
      avatar: 'assets/ernest-portrait.jpg',
      badgeSub: 'Design • Networking • VA',
      statBadge: '50+ Projects',
      about1: 'I am a dedicated creative and IT professional based in Accra, Ghana, working with clients locally and remotely worldwide. My journey began with a passion for visual storytelling and evolved into a rare combination of graphic design, Cisco networking & IT support, and executive virtual assistance.',
      about2: 'Whether crafting a brand identity that commands attention, configuring reliable routers, switches, and office networks, or managing executive operations, I approach every project with precision and measurable results.',
      email: 'boakyeernestkweku@gmail.com',
      phone: '+233 50 183 6303',
      stats: [
        { label: 'Years of Experience', sub: 'Design, Networking & Operations', value: 5, suffix: '+' },
        { label: 'Projects Completed', sub: 'Logos, Flyers, Networks & Systems', value: 50, suffix: '+' },
        { label: 'Happy Clients', sub: 'Ghana, Nigeria, US & Remote', value: 30, suffix: '+' }
      ]
    },
    services: [
      {
        id: 'srv-design',
        num: '01 / CREATIVE',
        tag: 'Visual Studio',
        title: 'Graphic Design & Branding',
        desc: 'High-converting flyers, brand identities, packaging, and campaign visuals engineered to capture attention at first glance.',
        image: 'assets/service-design.jpg',
        images: ['assets/service-design.jpg'],
        icon: 'pen',
        meterLabel: 'Client Satisfaction',
        meterValue: 96,
        features: [
          'Logo Design & Brand Identity',
          'Social Media & Event Flyers',
          'Product Packaging & Labels',
          'Print & Digital Collateral'
        ]
      },
      {
        id: 'srv-network',
        num: '02 / NETWORKING & IT',
        tag: 'Infrastructure',
        title: 'Networking & IT Support',
        desc: 'Cisco-certified network setup, router & switch configuration, Wi-Fi optimization, and proactive hardware/software troubleshooting.',
        image: 'assets/service-networking.jpg',
        images: ['assets/service-networking.jpg'],
        icon: 'network',
        meterLabel: 'Uptime & Resolution',
        meterValue: 95,
        features: [
          'Cisco Networking & Routing Setup',
          'LAN / Wi-Fi Infrastructure & Cabling',
          'Hardware & Software Maintenance',
          'Rapid IT & Remote Troubleshooting'
        ]
      },
      {
        id: 'srv-va',
        num: '03 / OPERATIONS',
        tag: 'Executive Ops',
        title: 'Virtual Assistant Services',
        desc: 'ALX-trained executive support, inbox & calendar mastery, and digital content operations that give founders their time back.',
        image: 'assets/service-va.jpg',
        images: ['assets/service-va.jpg'],
        icon: 'headset',
        meterLabel: 'On-Time Delivery',
        meterValue: 98,
        features: [
          'Administrative & Ops Management',
          'Email & Calendar Coordination',
          'Content Creation & Scheduling',
          'Client & Customer Communication'
        ]
      },
      {
        id: 'srv-content',
        num: '04 / MEDIA & WRITING',
        tag: 'Content Creation',
        title: 'Content Creation & Writing',
        desc: 'Engaging social media storytelling, short-form video concepts, motivational copy, and brand messaging that connect with audiences.',
        image: 'assets/ernest-banner.jpg',
        images: ['assets/ernest-banner.jpg', 'assets/service-design.jpg', 'assets/service-va.jpg'],
        icon: 'pen',
        meterLabel: 'Audience Engagement',
        meterValue: 97,
        features: [
          'Social Media Content & Reels',
          'Brand Copywriting & Storytelling',
          'Campaign Scripting & Captions',
          'Motivational & Educational Media'
        ]
      }
    ],
    designs: [
      { id: 'd1', title: 'Sisi Pop — Sweet Popcorn', category: 'food', categoryLabel: 'Food & Beverage', subtitle: 'Event & retail promotional flyer', image: 'assets/sisi-pop.jpg', details: 'Promotional event & retail flyer for Sisi Pop Sweet Popcorn, featuring bold typographic hierarchy and vibrant red-to-gold contrast.' },
      { id: 'd2', title: 'Chop Slow Delicious', category: 'food', categoryLabel: 'Food & Beverage', subtitle: 'Restaurant menu & delivery flyer', image: 'assets/chop-slow.png', details: 'Vibrant Ghanaian & West African food delivery campaign highlighting Waakye, Ampesi, and Beefy Jollof Rice.' },
      { id: 'd3', title: 'Name 12 Juice', category: 'food', categoryLabel: 'Food & Beverage', subtitle: 'Beverage packaging & flavor showcase', image: 'assets/name12-juice.png', details: 'Dual-flavor beverage packaging & promotional card for Mango & Strawberry natural juices.' },
      { id: 'd4', title: 'Native Sunday', category: 'events', categoryLabel: 'Events & Faith', subtitle: 'Cultural church celebration flyer', image: 'assets/native-sunday.png', details: 'Cultural church event poster blending traditional Kente-inspired framing and warm sunlit typography.' },
      { id: 'd5', title: 'Union By Grace — Night of Glory', category: 'events', categoryLabel: 'Events & Faith', subtitle: 'Worship & conference event poster', image: 'assets/night-of-glory.png', details: 'High-impact worship & conference flyer balancing deep navy contrast with crisp event details.' },
      { id: 'd6', title: 'Ridex Arena', category: 'beauty', categoryLabel: 'Beauty & Lifestyle', subtitle: 'Fragrance & body splash campaign', image: 'assets/ridex-arena.png', details: 'Fragrance & lifestyle service flyer combining warm golden tones and product bottle compositing.' },
      { id: 'd7', title: 'Fuel Your Sharp Minds', category: 'beauty', categoryLabel: 'Beauty & Lifestyle', subtitle: 'Luxury fragrance editorial poster', image: 'assets/sharp-minds.png', details: 'Editorial luxury perfume poster featuring warm spotlighting and bold condensed display type.' },
      { id: 'd8', title: "Happy Farmer's Day", category: 'brand', categoryLabel: 'Brand & Services', subtitle: 'Seasonal brand tribute poster', image: 'assets/farmers-day.png', details: 'Seasonal tribute poster celebrating agricultural heroes with lush green compositing.' },
      { id: 'd9', title: 'Grow & Gardening Services', category: 'brand', categoryLabel: 'Brand & Services', subtitle: 'Agricultural & landscaping flyer', image: 'assets/grow-gardening.png', details: 'Landscaping and agricultural services flyer using stacked circular photo cutouts.' },
      { id: 'd10', title: 'Ernest Boakye — Brand Banner', category: 'brand', categoryLabel: 'Brand & Services', subtitle: 'Personal identity & social header', image: 'assets/ernest-banner.jpg', details: 'Personal brand YouTube & social channel banner uniting portrait photography and vibrant yellow-teal branding.', landscape: true }
    ],
    testimonials: [
      { id: 't1', quote: "I couldn't have asked for a better designer. The logo created for my business is exactly what I envisioned. It's professional, unique, and gets compliments all the time!", author: 'Owner of Genesis Shishidzee', role: 'Graphic Design Client' },
      { id: 't2', quote: "The branding package designed transformed our business. Everything was cohesive and eye-catching, from the logo to the social media graphics. It gave our company the professional image we were looking for.", author: 'Mosley Vann Anderson', role: 'Branding Client' },
      { id: 't3', quote: "From the very first concept, it was clear that the designer truly understood our brand and what we wanted to convey. The process was seamless, collaborative, and exceeded all expectations.", author: 'CEO, Curated With Joy', role: 'Design Client' },
      { id: 't4', quote: "I could not believe I would receive such a great design! I have tried many people, but your work is exceptional. Your expertise with brand colors really brings out great designs.", author: 'Mr. Bright Akpende', role: 'Design Client' }
    ]
  };

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function loadPublished() {
    try {
      const raw = localStorage.getItem(PUBLISHED_KEY);
      if (!raw) return clone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.services)) {
        const legacyImgs = new Set(['assets/sisi-pop.jpg', 'assets/chop-slow.png', 'assets/name12-juice.png', 'assets/ridex-arena.png', 'assets/sharp-minds.png']);
        parsed.services.forEach((srv) => {
          if (srv.id === 'srv-design' && Array.isArray(srv.images)) {
            const cleaned = srv.images.filter((img) => !legacyImgs.has(img));
            srv.images = cleaned.length ? cleaned : ['assets/service-design.jpg'];
            srv.image = srv.images[0];
          }
        });
      }
      return parsed;
    } catch { return clone(DEFAULT_DATA); }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : clone(loadPublished());
    } catch { return clone(loadPublished()); }
  }

  let publishedData = loadPublished();
  let draftData = loadDraft();
  let activeFilter = 'all';
  let activeAdminTab = 'profile';
  let isAdminUnlocked = sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';

  const root = document.documentElement;
  const toastEl = document.getElementById('toast');

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getServiceSvg(type) {
    if (type === 'network') {
      return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect class="svg-draw" x="2" y="3" width="20" height="8" rx="2"/><rect class="svg-draw" x="2" y="13" width="20" height="8" rx="2"/><circle class="svg-pulse" cx="6" cy="7" r="1"/><circle class="svg-pulse" cx="6" cy="17" r="1"/><path class="svg-draw" d="M12 7h6M12 17h6"/></svg>`;
    }
    if (type === 'headset') {
      return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="svg-draw" d="M3 18v-6a9 9 0 0 1 18 0v6"/><path class="svg-draw" d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/><circle class="svg-pulse" cx="12" cy="12" r="2"/></svg>`;
    }
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="svg-draw" d="M12 19l7-7 3 3-7 7-3-3z"/><path class="svg-draw" d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle class="svg-pulse" cx="11" cy="11" r="2"/></svg>`;
  }

  // ==========================================================================
  // Render Public View (Strictly uses publishedData!)
  // ==========================================================================
  let observer;

  function setupObserver() {
    if (observer) observer.disconnect();
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          if (entry.target.hasAttribute('data-count') && !entry.target.dataset.counted) {
            entry.target.dataset.counted = 'true';
            animateCount(entry.target);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -10px 0px' });

    document.querySelectorAll('.reveal, [data-count]').forEach((el) => observer.observe(el));
  }

  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / 1100);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderPublicSite(data) {
    const p = data.profile;
    const companyName = (p.companyName && p.companyName.trim()) ? p.companyName.trim() : ((p.name && p.name.trim()) ? p.name.trim() : 'Ernesto Connect');
    const ownerName = (p.ownerName && p.ownerName.trim()) ? p.ownerName.trim() : 'Ernest Boakye';
    if (!localStorage.getItem('eb-footer-v3-migrated')) {
      localStorage.setItem('eb-footer-v3-migrated', '1');
      if (!p.footerName || p.footerName.trim().toLowerCase() === 'ernest boakye') {
        p.footerName = 'Ernesto Connect';
        try { localStorage.setItem(PUBLISHED_KEY, JSON.stringify(data)); } catch {}
      }
    }
    const footerName = (p.footerName && p.footerName.trim()) ? p.footerName.trim() : companyName;
    document.title = `${companyName} — ${ownerName}`;
    const navBrandEl = document.getElementById('navBrandNameText');
    if (navBrandEl) navBrandEl.textContent = companyName;
    const heroProfileNameEl = document.getElementById('heroProfileName');
    if (heroProfileNameEl) heroProfileNameEl.textContent = ownerName;
    const aboutNameEl = document.getElementById('aboutCardName');
    if (aboutNameEl) aboutNameEl.textContent = ownerName;
    const footSigEl = document.getElementById('footerSignatureName');
    if (footSigEl) footSigEl.textContent = footerName;
    const footCopyEl = document.getElementById('footerCopyName');
    if (footCopyEl) footCopyEl.textContent = footerName;

    try {
      const storeRaw = localStorage.getItem('eb-store-cms-v1');
      if (storeRaw) {
        const socials = (JSON.parse(storeRaw) || {}).socials;
        const socRow = document.getElementById('footerSocialRow');
        if (socRow && Array.isArray(socials) && socials.length) {
          socRow.innerHTML = socials.filter((s) => s.active).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" class="social-pill">${esc(s.name)}</a>`).join('');
        }
      }
    } catch {}
    const availEl = document.getElementById('availPillText');
    if (availEl && p.availText) availEl.textContent = p.availText;
    const aboutRoleEl = document.getElementById('aboutCardRole');
    if (aboutRoleEl && p.roleLine) aboutRoleEl.textContent = p.roleLine;
    if (Array.isArray(p.skills) && p.skills.length) {
      window.__ebHeroSkills = p.skills;
    } else if (typeof p.skills === 'string' && p.skills.trim()) {
      window.__ebHeroSkills = p.skills.split(',').map((s) => s.trim()).filter(Boolean);
    }

    document.getElementById('heroLocation').textContent = p.location;
    document.getElementById('heroDesc').textContent = p.heroDesc;
    document.getElementById('heroCvLink').href = p.cvUrl;
    const brandLogoEl = document.getElementById('brandLogoImg');
    if (brandLogoEl) brandLogoEl.src = p.logo || p.avatar || 'assets/ernest-portrait.jpg';
    const footerLogoEl = document.getElementById('footerLogoImg');
    if (footerLogoEl) footerLogoEl.src = p.logo || p.avatar || 'assets/ernest-portrait.jpg';
    document.getElementById('heroAvatar').src = p.avatar || 'assets/ernest-portrait.jpg';
    const laptopImgEl = document.getElementById('laptopBannerImg');
    if (laptopImgEl) laptopImgEl.src = p.laptopBanner || 'assets/ernest-banner.jpg';
    const aboutImgEl = document.getElementById('aboutCardImg');
    if (aboutImgEl) aboutImgEl.src = p.aboutAvatar || p.avatar || 'assets/ernest-portrait.jpg';
    const badgeSubEl = document.getElementById('heroBadgeSub');
    if (badgeSubEl) badgeSubEl.textContent = p.badgeSub;
    document.getElementById('heroStatBadge').textContent = p.statBadge;
    document.getElementById('aboutBio1').textContent = p.about1;
    document.getElementById('aboutBio2').textContent = p.about2;
    document.getElementById('contactEmailText').textContent = p.email;
    document.getElementById('contactEmailLink').href = `mailto:${p.email}`;
    document.getElementById('contactPhoneText').textContent = p.phone;
    document.getElementById('contactLocationText').textContent = p.location;

    function getServiceImages(s) {
      if (Array.isArray(s.images) && s.images.length) return s.images;
      return [s.image || 'assets/service-design.jpg'];
    }

    if (window.__serviceSlideTimers) {
      window.__serviceSlideTimers.forEach((t) => clearInterval(t));
    }
    window.__serviceSlideTimers = [];

    // Render Services (Cinematic Full-Bleed Overlay Cards + Auto-Flipping Images)
    const srvGrid = document.getElementById('servicesGrid');
    srvGrid.innerHTML = data.services.map((s, idx) => {
      const imgs = getServiceImages(s);
      return `
      <article class="padel-srv-card reveal" data-srv-idx="${idx}" tabindex="0" role="button" style="--delay: ${idx * 80}ms;">
        <div class="padel-srv-bg" data-slide-count="${imgs.length}">
          ${imgs.map((src, i) => `<img class="service-slide ${i === 0 ? 'active' : ''}" src="${esc(src)}" alt="${esc(s.title)} ${i + 1}" loading="lazy">`).join('')}
        </div>
        <div class="padel-srv-top">
          <span class="padel-srv-dots" aria-hidden="true">&#9679;&#9679;&#9679;</span>
          <span class="padel-srv-book">EXPLORE SERVICE &#8599;</span>
        </div>
        <div class="padel-srv-mid">
          <strong>${Number(s.meterValue) || 95}%</strong>
          <span>${esc(s.meterLabel || 'Quality')}</span>
        </div>
        <div class="padel-srv-bottom">
          <span class="service-count-pill" style="position:static; display:inline-block; margin-bottom:6px;">${esc(s.tag)}${imgs.length > 1 ? ` &bull; 1 / ${imgs.length}` : ''}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.desc)}</p>
        </div>
      </article>
    `;
    }).join('');

    srvGrid.querySelectorAll('.padel-srv-card').forEach((card, cardIdx) => {
      const slides = card.querySelectorAll('.service-slide');
      const s = data.services[cardIdx];
      if (slides.length > 1) {
        const pill = card.querySelector('.service-count-pill');
        let cur = 0;
        let paused = false;
        card.addEventListener('pointerenter', () => { paused = true; });
        card.addEventListener('pointerleave', () => { paused = false; });

        const timer = setInterval(() => {
          if (paused) return;
          slides[cur].classList.remove('active');
          cur = (cur + 1) % slides.length;
          slides[cur].classList.add('active');
          if (pill) pill.textContent = `${s.tag} • ${cur + 1} / ${slides.length}`;
        }, 2600 + (cardIdx * 400));
        window.__serviceSlideTimers.push(timer);
      }

      card.addEventListener('click', () => openServiceModal(data.services[cardIdx]));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openServiceModal(data.services[cardIdx]);
        }
      });
    });

    // Render Design Filters & Works
    const categories = [
      { key: 'all', label: `All Works (${data.designs.length})` },
      { key: 'food', label: 'Food & Beverage' },
      { key: 'events', label: 'Events & Faith' },
      { key: 'beauty', label: 'Beauty & Lifestyle' },
      { key: 'brand', label: 'Brand & Services' }
    ];
    const filterBar = document.getElementById('filterBar');
    filterBar.innerHTML = categories.map((c) => `
      <button class="filter-btn ${activeFilter === c.key ? 'active' : ''}" data-filter="${c.key}">${esc(c.label)}</button>
    `).join('');

    filterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter');
        filterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        let visIdx = 0;
        document.querySelectorAll('.work-card').forEach((card) => {
          const match = activeFilter === 'all' || card.getAttribute('data-category') === activeFilter;
          card.classList.toggle('is-hidden', !match);
          card.classList.remove('pop-in');
          if (match) {
            card.style.animationDelay = `${visIdx * 45}ms`;
            void card.offsetWidth;
            card.classList.add('pop-in');
            visIdx++;
          }
        });
      });
    });

    const worksGrid = document.getElementById('worksGrid');
    worksGrid.innerHTML = data.designs.map((d, idx) => {
      const hidden = activeFilter !== 'all' && d.category !== activeFilter;
      return `
        <article class="work-card reveal ${hidden ? 'is-hidden' : ''}" style="--delay: ${(idx % 4) * 65}ms;" tabindex="0" data-id="${esc(d.id)}" data-category="${esc(d.category)}">
          <div class="work-thumb ${d.landscape ? 'landscape-thumb' : ''}">
            <img src="${esc(d.image)}" alt="${esc(d.title)}" loading="lazy">
            <span class="work-hover-badge" aria-hidden="true">+</span>
          </div>
          <div class="work-meta">
            <span class="work-cat">${esc(d.categoryLabel)}</span>
            <h3>${esc(d.title)}</h3>
            <p>${esc(d.subtitle)}</p>
          </div>
        </article>
      `;
    }).join('');

    worksGrid.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('click', () => openLightboxById(card.getAttribute('data-id')));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightboxById(card.getAttribute('data-id'));
        }
      });
    });

    // Render Stats
    document.getElementById('statsPanel').innerHTML = (p.stats || []).map((st) => `
      <div class="stat-box">
        <div>
          <div class="stat-label">${esc(st.label)}</div>
          <div class="stat-sub">${esc(st.sub)}</div>
        </div>
        <div class="stat-value" data-count="${Number(st.value) || 0}" data-suffix="${esc(st.suffix || '')}">0${esc(st.suffix || '')}</div>
      </div>
    `).join('');

    // Render Testimonials
    document.getElementById('testimonialsGrid').innerHTML = data.testimonials.map((t, idx) => `
      <article class="quote-card reveal" style="--delay: ${idx * 70}ms;">
        <div>
          <div class="quote-mark" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M11 7H5v6h4c0 2.2-1.8 4-4 4v2c3.3 0 6-2.7 6-6V7zm10 0h-6v6h4c0 2.2-1.8 4-4 4v2c3.3 0 6-2.7 6-6V7z"/></svg>
          </div>
          <p class="quote-text">"${esc(t.quote)}"</p>
        </div>
        <div class="quote-author">
          <strong>${esc(t.author)}</strong>
          <span>${esc(t.role)}</span>
        </div>
      </article>
    `).join('');

    setupObserver();
  }

  // ==========================================================================
  // Lightbox
  // ==========================================================================
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbCount = document.getElementById('lbCount');
  let lbIndex = 0;

  function getFilteredDesigns() {
    return publishedData.designs.filter((d) => activeFilter === 'all' || d.category === activeFilter);
  }

  function renderLightbox(idx) {
    const list = getFilteredDesigns();
    if (!list.length) return;
    lbIndex = (idx + list.length) % list.length;
    const item = list[lbIndex];
    lbImg.src = item.image;
    lbImg.alt = item.title;
    lbCat.textContent = item.categoryLabel;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.details || item.subtitle;
    lbCount.textContent = `${lbIndex + 1} / ${list.length}`;
  }

  function openLightboxById(id) {
    const list = getFilteredDesigns();
    const idx = list.findIndex((d) => d.id === id);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => renderLightbox(lbIndex - 1));
  document.getElementById('lbNext').addEventListener('click', () => renderLightbox(lbIndex + 1));
  lbImg.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  // ==========================================================================
  // Service Showcase Pop-Up Modal (Google Material 3 Motion)
  // ==========================================================================
  const serviceModal = document.getElementById('serviceModal');
  const smImg = document.getElementById('smImg');
  const smTag = document.getElementById('smTag');
  const smNum = document.getElementById('smNum');
  const smTitle = document.getElementById('smTitle');
  const smDesc = document.getElementById('smDesc');
  const smList = document.getElementById('smList');
  const smMeterLabel = document.getElementById('smMeterLabel');
  const smMeterVal = document.getElementById('smMeterVal');
  const smMeterFill = document.getElementById('smMeterFill');
  const smCountPill = document.getElementById('smCountPill');
  const smPrevBtn = document.getElementById('smPrev');
  const smNextBtn = document.getElementById('smNext');
  let activeModalService = '';
  let smImages = [];
  let smIdx = 0;
  let smTimer = null;

  function renderSmSlide(nextIdx) {
    if (!smImages.length) return;
    smIdx = (nextIdx + smImages.length) % smImages.length;
    smImg.src = smImages[smIdx];
    smCountPill.textContent = `${smIdx + 1} / ${smImages.length}`;
    const multi = smImages.length > 1;
    smCountPill.style.display = multi ? 'inline-block' : 'none';
    smPrevBtn.style.display = multi ? 'grid' : 'none';
    smNextBtn.style.display = multi ? 'grid' : 'none';
  }

  function openServiceModal(srv) {
    if (!srv || !serviceModal) return;
    activeModalService = srv.title;
    smImages = (Array.isArray(srv.images) && srv.images.length) ? srv.images : [srv.image || 'assets/service-design.jpg'];
    smImg.alt = srv.title;
    renderSmSlide(0);
    if (smTimer) clearInterval(smTimer);
    if (smImages.length > 1) {
      smTimer = setInterval(() => renderSmSlide(smIdx + 1), 3000);
    }
    smTag.textContent = srv.tag || 'Service';
    smNum.textContent = srv.num || '';
    smTitle.textContent = srv.title;
    smDesc.textContent = srv.desc;
    smList.innerHTML = (srv.features || []).map((f) =>
      `<li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"/></svg>${esc(f)}</li>`
    ).join('');
    smMeterLabel.textContent = srv.meterLabel || 'Quality';
    const pct = Number(srv.meterValue) || 95;
    smMeterVal.textContent = `${pct}%`;
    smMeterFill.style.width = '0%';
    serviceModal.classList.add('open');
    serviceModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      smMeterFill.style.width = `${pct}%`;
    });
  }

  function closeServiceModal() {
    if (!serviceModal) return;
    if (smTimer) { clearInterval(smTimer); smTimer = null; }
    serviceModal.classList.remove('open');
    serviceModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  smPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); renderSmSlide(smIdx - 1); });
  smNextBtn.addEventListener('click', (e) => { e.stopPropagation(); renderSmSlide(smIdx + 1); });
  document.getElementById('smClose').addEventListener('click', closeServiceModal);
  smImg.addEventListener('click', closeServiceModal);
  serviceModal.addEventListener('click', (e) => { if (e.target === serviceModal) closeServiceModal(); });
  document.getElementById('smBookBtn').addEventListener('click', () => {
    closeServiceModal();
    const sel = document.getElementById('cService');
    if (sel && activeModalService) {
      const match = Array.from(sel.options).find((o) => activeModalService.toLowerCase().includes(o.value.toLowerCase()) && o.value);
      if (match) sel.value = match.value;
    }
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });

  // ==========================================================================
  // Superadmin Studio (Add / Edit / Delete / Publish)
  // ==========================================================================
  const loginModal = document.getElementById('adminLoginModal');
  const adminDrawer = document.getElementById('adminDrawer');
  const adminBody = document.getElementById('adminBody');
  const floatingBar = document.getElementById('adminFloatingBar');

  function syncAdminBar() {
    floatingBar.classList.toggle('visible', isAdminUnlocked && !adminDrawer.classList.contains('open'));
  }

  function openAdminFlow() {
    if (isAdminUnlocked) {
      adminDrawer.classList.add('open');
      adminDrawer.setAttribute('aria-hidden', 'false');
      renderAdminTab();
      syncAdminBar();
    } else {
      loginModal.classList.add('open');
      document.getElementById('adminPassInput').focus();
    }
  }

  function closeAdminStudio() {
    adminDrawer.classList.remove('open');
    adminDrawer.setAttribute('aria-hidden', 'true');
    syncAdminBar();
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draftData));
      return true;
    } catch {
      showToast('Storage limit reached — remove a few old images before adding more.');
      return false;
    }
  }

  function publishDraft() {
    try {
      const next = clone(draftData);
      localStorage.setItem(PUBLISHED_KEY, JSON.stringify(next));
      publishedData = next;
      renderPublicSite(publishedData);
      showToast('Published! Visitors now see your updated portfolio.');
    } catch {
      showToast('Could not publish: storage quota exceeded.');
    }
  }

  function fileToDataUrl(file, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 880;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        cb(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => cb(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function renderAdminTab() {
    if (activeAdminTab === 'profile') {
      const pr = draftData.profile;
      adminBody.innerHTML = `
        <div class="field"><label>Location &amp; Status</label><input id="admLoc" value="${esc(pr.location)}"></div>
        <div class="field"><label>Hero Bio</label><textarea id="admHeroDesc" rows="3">${esc(pr.heroDesc)}</textarea></div>
        <div class="field"><label>Portrait Badge Subtitle</label><input id="admBadgeSub" value="${esc(pr.badgeSub)}"></div>
        <div class="field"><label>Hero Stat Pill</label><input id="admStatBadge" value="${esc(pr.statBadge)}"></div>
        <div class="form-row">
          <div class="field">
            <label>Top-Left Brand Logo (Upload)</label>
            <input type="file" id="admLogoFile" accept="image/*">
            <img id="admLogoPreview" class="upload-preview-thumb visible" src="${esc(pr.logo || pr.avatar)}" alt="Top-Left Logo Preview" style="max-height:72px; width:72px; object-fit:cover;">
          </div>
          <div class="field">
            <label>Hero Center Photo — 50+ Card (Upload)</label>
            <input type="file" id="admAvatarFile" accept="image/*">
            <img id="admAvatarPreview" class="upload-preview-thumb visible" src="${esc(pr.avatar)}" alt="Hero Center Photo Preview" style="max-height:72px; width:72px; object-fit:cover; border-radius:50%;">
          </div>
        </div>
        <div class="field"><label>About Paragraph 1</label><textarea id="admAbout1" rows="3">${esc(pr.about1)}</textarea></div>
        <div class="field"><label>About Paragraph 2</label><textarea id="admAbout2" rows="3">${esc(pr.about2)}</textarea></div>
        <div class="form-row">
          <div class="field"><label>Email</label><input id="admEmail" value="${esc(pr.email)}"></div>
          <div class="field"><label>WhatsApp / Phone</label><input id="admPhone" value="${esc(pr.phone)}"></div>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="saveProfileDraft">Save Profile to Draft</button>
      `;
      document.getElementById('admLogoFile').addEventListener('change', (e) => {
        if (e.target.files[0]) {
          fileToDataUrl(e.target.files[0], (url) => {
            draftData.profile.logo = url;
            document.getElementById('admLogoPreview').src = url;
            saveDraft();
            showToast('New navbar logo staged in draft.');
          });
        }
      });
      document.getElementById('admAvatarFile').addEventListener('change', (e) => {
        if (e.target.files[0]) {
          fileToDataUrl(e.target.files[0], (url) => {
            draftData.profile.avatar = url;
            document.getElementById('admAvatarPreview').src = url;
            saveDraft();
            showToast('New profile photo staged in draft.');
          });
        }
      });
      document.getElementById('saveProfileDraft').addEventListener('click', () => {
        pr.location = document.getElementById('admLoc').value;
        pr.heroDesc = document.getElementById('admHeroDesc').value;
        pr.badgeSub = document.getElementById('admBadgeSub').value;
        pr.statBadge = document.getElementById('admStatBadge').value;
        pr.about1 = document.getElementById('admAbout1').value;
        pr.about2 = document.getElementById('admAbout2').value;
        pr.email = document.getElementById('admEmail').value;
        pr.phone = document.getElementById('admPhone').value;
        saveDraft();
        showToast('Profile saved to draft. Click Publish Changes Live!');
      });
    } else if (activeAdminTab === 'services') {
      const editIdx = typeof window.__editSrvIdx === 'number' ? window.__editSrvIdx : null;
      const editingSrv = editIdx !== null && draftData.services[editIdx] ? draftData.services[editIdx] : null;
      const srvImgs = (s) => (Array.isArray(s.images) && s.images.length) ? s.images : [s.image || 'assets/service-design.jpg'];

      adminBody.innerHTML = `
        <div>
          <h4 style="margin:0 0 10px;">Current Services (${draftData.services.length})</h4>
          <div style="display:grid; gap:10px;">
            ${draftData.services.map((s, idx) => {
              const imgs = srvImgs(s);
              return `
              <div class="admin-item-card">
                <div class="admin-item-info">
                  <img class="admin-item-thumb" src="${esc(imgs[0])}" alt="">
                  <div><strong>${esc(s.title)}</strong><span>${esc(s.tag)} &bull; ${imgs.length} image${imgs.length > 1 ? 's' : ''}</span></div>
                </div>
                <div style="display:flex; gap:6px; flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm" data-edit-srv="${idx}">Edit / Images</button>
                  <button type="button" class="btn btn-danger btn-sm" data-del-srv="${idx}">Delete</button>
                </div>
              </div>
            `;
            }).join('')}
          </div>
        </div>
        ${editingSrv ? `
        <hr style="border:none; border-top:1px solid var(--border); width:100%;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h4 style="margin:0;">Editing: ${esc(editingSrv.title)}</h4>
          <button type="button" class="btn btn-secondary btn-sm" id="cancelEditSrv">Done</button>
        </div>
        <div class="form-row">
          <div class="field"><label>Title</label><input id="edSrvTitle" value="${esc(editingSrv.title)}"></div>
          <div class="field"><label>Tag</label><input id="edSrvTag" value="${esc(editingSrv.tag)}"></div>
        </div>
        <div class="field"><label>Description</label><textarea id="edSrvDesc" rows="2">${esc(editingSrv.desc)}</textarea></div>
        <div class="field"><label>Deliverables (comma-separated)</label><input id="edSrvFeat" value="${esc((editingSrv.features || []).join(', '))}"></div>
        <div class="field">
          <label>Service Images (${srvImgs(editingSrv).length} — flips automatically)</label>
          <input type="file" id="edSrvFiles" accept="image/*" multiple>
          <div class="admin-thumb-grid" id="edSrvThumbs">
            ${srvImgs(editingSrv).map((imgSrc, i) => `
              <div class="admin-thumb-wrap">
                <img src="${esc(imgSrc)}" alt="">
                <button type="button" class="admin-thumb-del" data-rm-ed-img="${i}" title="Remove image">&times;</button>
              </div>
            `).join('')}
          </div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="saveEditSrvBtn">Save Service Changes</button>
        ` : ''}
        <hr style="border:none; border-top:1px solid var(--border); width:100%;">
        <h4 style="margin:0;">Add New Service</h4>
        <div class="form-row">
          <div class="field"><label>Service Title</label><input id="newSrvTitle" placeholder="e.g. Cloud & Wi-Fi Setup"></div>
          <div class="field"><label>Tag</label><input id="newSrvTag" placeholder="e.g. Networking"></div>
        </div>
        <div class="field"><label>Description</label><textarea id="newSrvDesc" rows="2" placeholder="Short service summary"></textarea></div>
        <div class="field"><label>Deliverables (comma-separated)</label><input id="newSrvFeat" placeholder="Router Setup, Cable Management, Security"></div>
        <div class="field">
          <label>Upload Multiple Service Images (select 1–7+ images to flip)</label>
          <input type="file" id="newSrvFile" accept="image/*" multiple>
          <div class="admin-thumb-grid" id="newSrvThumbs"></div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="addSrvBtn">+ Add Service to Draft</button>
      `;

      adminBody.querySelectorAll('[data-edit-srv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.__editSrvIdx = Number(btn.getAttribute('data-edit-srv'));
          renderAdminTab();
        });
      });

      adminBody.querySelectorAll('[data-del-srv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-del-srv'));
          draftData.services.splice(i, 1);
          if (window.__editSrvIdx === i) window.__editSrvIdx = null;
          saveDraft();
          renderAdminTab();
          showToast('Service removed from draft.');
        });
      });

      if (editingSrv) {
        if (!Array.isArray(editingSrv.images)) editingSrv.images = srvImgs(editingSrv);
        document.getElementById('cancelEditSrv').addEventListener('click', () => {
          window.__editSrvIdx = null;
          renderAdminTab();
        });
        adminBody.querySelectorAll('[data-rm-ed-img]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (editingSrv.images.length <= 1) return showToast('Keep at least 1 image on a service.');
            editingSrv.images.splice(Number(btn.getAttribute('data-rm-ed-img')), 1);
            editingSrv.image = editingSrv.images[0];
            saveDraft();
            renderAdminTab();
          });
        });
        document.getElementById('edSrvFiles').addEventListener('change', (e) => {
          const files = Array.from(e.target.files || []);
          if (!files.length) return;
          let done = 0;
          files.forEach((f) => {
            fileToDataUrl(f, (url) => {
              editingSrv.images.push(url);
              editingSrv.image = editingSrv.images[0];
              done++;
              if (done === files.length) {
                saveDraft();
                renderAdminTab();
                showToast(`Added ${files.length} image(s) to ${editingSrv.title}!`);
              }
            });
          });
        });
        document.getElementById('saveEditSrvBtn').addEventListener('click', () => {
          editingSrv.title = document.getElementById('edSrvTitle').value.trim() || editingSrv.title;
          editingSrv.tag = document.getElementById('edSrvTag').value.trim() || editingSrv.tag;
          editingSrv.desc = document.getElementById('edSrvDesc').value.trim() || editingSrv.desc;
          editingSrv.features = document.getElementById('edSrvFeat').value.split(',').map((x) => x.trim()).filter(Boolean);
          saveDraft();
          renderAdminTab();
          showToast('Service updated in draft! Click Publish Changes Live.');
        });
      }

      const stagedNewImages = [];
      let pendingUploads = 0;
      const newThumbsEl = document.getElementById('newSrvThumbs');
      function renderNewThumbs() {
        newThumbsEl.innerHTML = stagedNewImages.map((src, i) => `
          <div class="admin-thumb-wrap">
            <img src="${esc(src)}" alt="">
            <button type="button" class="admin-thumb-del" data-rm-new="${i}">&times;</button>
          </div>
        `).join('');
        newThumbsEl.querySelectorAll('[data-rm-new]').forEach((b) => {
          b.addEventListener('click', () => {
            stagedNewImages.splice(Number(b.getAttribute('data-rm-new')), 1);
            renderNewThumbs();
          });
        });
      }

      document.getElementById('newSrvFile').addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        pendingUploads += files.length;
        files.forEach((f) => {
          fileToDataUrl(f, (url) => {
            stagedNewImages.push(url);
            pendingUploads--;
            renderNewThumbs();
            if (pendingUploads === 0) showToast(`${stagedNewImages.length} image(s) ready for new service.`);
          });
        });
      });

      document.getElementById('addSrvBtn').addEventListener('click', () => {
        if (pendingUploads > 0) return showToast('Processing images, please wait a moment...');
        const title = document.getElementById('newSrvTitle').value.trim();
        if (!title) return showToast('Enter a service title.');
        const imgs = stagedNewImages.length ? [...stagedNewImages] : ['assets/service-networking.jpg'];
        const numStr = String(draftData.services.length + 1).padStart(2, '0');
        draftData.services.push({
          id: 'srv-' + Date.now(),
          num: `${numStr} / CUSTOM`,
          tag: document.getElementById('newSrvTag').value.trim() || 'Service',
          title,
          desc: document.getElementById('newSrvDesc').value.trim() || 'Custom professional service.',
          image: imgs[0],
          images: imgs,
          icon: 'network',
          meterLabel: 'Client Satisfaction',
          meterValue: 95,
          features: document.getElementById('newSrvFeat').value.split(',').map((x) => x.trim()).filter(Boolean)
        });
        if (saveDraft()) {
          renderAdminTab();
          showToast('Service added to draft! Click Publish Changes Live.');
        }
      });
    } else if (activeAdminTab === 'designs') {
      adminBody.innerHTML = `
        <div>
          <h4 style="margin:0 0 10px;">Portfolio Designs (${draftData.designs.length})</h4>
          <div style="display:grid; gap:10px;">
            ${draftData.designs.map((d, idx) => `
              <div class="admin-item-card">
                <div class="admin-item-info">
                  <img class="admin-item-thumb" src="${esc(d.image)}" alt="">
                  <div><strong>${esc(d.title)}</strong><span>${esc(d.categoryLabel)}</span></div>
                </div>
                <button type="button" class="btn btn-danger btn-sm" data-del-des="${idx}">Delete</button>
              </div>
            `).join('')}
          </div>
        </div>
        <hr style="border:none; border-top:1px solid var(--border); width:100%;">
        <h4 style="margin:0;">Add New Design</h4>
        <div class="form-row">
          <div class="field"><label>Design Title</label><input id="newDesTitle" placeholder="e.g. Brand Logo Concept"></div>
          <div class="field"><label>Category</label>
            <select id="newDesCat">
              <option value="brand">Brand & Services</option>
              <option value="food">Food & Beverage</option>
              <option value="events">Events & Faith</option>
              <option value="beauty">Beauty & Lifestyle</option>
            </select>
          </div>
        </div>
        <div class="field"><label>Details / Case Study Note</label><textarea id="newDesDetails" rows="2" placeholder="Describe the design"></textarea></div>
        <div class="field"><label>Upload Design Image</label><input type="file" id="newDesFile" accept="image/*"></div>
        <button type="button" class="btn btn-primary btn-sm" id="addDesBtn">+ Add Design to Draft</button>
      `;
      adminBody.querySelectorAll('[data-del-des]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draftData.designs.splice(Number(btn.getAttribute('data-del-des')), 1);
          saveDraft();
          renderAdminTab();
          showToast('Design deleted from draft.');
        });
      });
      let uploadedDesImg = '';
      document.getElementById('newDesFile').addEventListener('change', (e) => {
        if (e.target.files[0]) fileToDataUrl(e.target.files[0], (url) => { uploadedDesImg = url; });
      });
      document.getElementById('addDesBtn').addEventListener('click', () => {
        const title = document.getElementById('newDesTitle').value.trim();
        if (!title || !uploadedDesImg) return showToast('Provide a title and upload an image.');
        const sel = document.getElementById('newDesCat');
        draftData.designs.unshift({
          id: 'des-' + Date.now(),
          title,
          category: sel.value,
          categoryLabel: sel.options[sel.selectedIndex].text,
          subtitle: 'Added via Superadmin Studio',
          image: uploadedDesImg,
          details: document.getElementById('newDesDetails').value.trim() || title
        });
        saveDraft();
        renderAdminTab();
        showToast('Design added to draft.');
      });
    } else if (activeAdminTab === 'testimonials') {
      adminBody.innerHTML = `
        <div style="display:grid; gap:10px;">
          ${draftData.testimonials.map((t, idx) => `
            <div class="admin-item-card">
              <div class="admin-item-info">
                <div><strong>${esc(t.author)}</strong><span>${esc(t.role)}</span></div>
              </div>
              <button type="button" class="btn btn-danger btn-sm" data-del-test="${idx}">Delete</button>
            </div>
          `).join('')}
        </div>
        <hr style="border:none; border-top:1px solid var(--border); width:100%;">
        <h4 style="margin:0;">Add Testimonial</h4>
        <div class="form-row">
          <div class="field"><label>Client Name</label><input id="newTestAuthor" placeholder="Client name"></div>
          <div class="field"><label>Client Role</label><input id="newTestRole" placeholder="e.g. Networking Client"></div>
        </div>
        <div class="field"><label>Quote</label><textarea id="newTestQuote" rows="2" placeholder="Client feedback"></textarea></div>
        <button type="button" class="btn btn-primary btn-sm" id="addTestBtn">+ Add Testimonial</button>
      `;
      adminBody.querySelectorAll('[data-del-test]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draftData.testimonials.splice(Number(btn.getAttribute('data-del-test')), 1);
          saveDraft();
          renderAdminTab();
          showToast('Testimonial removed from draft.');
        });
      });
      document.getElementById('addTestBtn').addEventListener('click', () => {
        const author = document.getElementById('newTestAuthor').value.trim();
        const quote = document.getElementById('newTestQuote').value.trim();
        if (!author || !quote) return showToast('Enter client name and quote.');
        draftData.testimonials.push({
          id: 't-' + Date.now(),
          author,
          role: document.getElementById('newTestRole').value.trim() || 'Client',
          quote
        });
        saveDraft();
        renderAdminTab();
        showToast('Testimonial added to draft.');
      });
    } else if (activeAdminTab === 'preview') {
      const pr = draftData.profile;
      const hasUnpublished = JSON.stringify(draftData) !== JSON.stringify(publishedData);
      adminBody.innerHTML = `
        <div class="preview-toolbar">
          <span class="preview-badge">${hasUnpublished ? 'Draft Changes Pending' : 'Matches Live Site'}</span>
          <div class="preview-vp-btns">
            <button type="button" class="btn btn-secondary btn-sm" data-vp="full">Full</button>
            <button type="button" class="btn btn-secondary btn-sm" data-vp="landscape">Landscape</button>
            <button type="button" class="btn btn-secondary btn-sm" data-vp="portrait">Portrait</button>
          </div>
        </div>
        <div class="preview-stage">
          <div class="preview-frame-shell" id="previewFrameShell">
            <div class="preview-mini-hero">
              <div>
                <div style="font-size:0.7rem; font-weight:700; color:var(--teal); text-transform:uppercase;">${esc(pr.location)}</div>
                <strong style="font-size:1.05rem; display:block; margin:4px 0;">Ernest Boakye — ${esc(pr.badgeSub)}</strong>
                <p style="margin:0; font-size:0.76rem; color:var(--ink-muted);">${esc(pr.heroDesc)}</p>
              </div>
              <img class="preview-mini-avatar" src="${esc(pr.avatar)}" alt="Profile Preview">
            </div>
            <div class="preview-mini-section">
              <h5>Services (${draftData.services.length})</h5>
              <div class="preview-mini-grid">
                ${draftData.services.map((s) => `
                  <div class="preview-mini-card">
                    <img src="${esc(s.image)}" alt="${esc(s.title)}">
                    <div><strong>${esc(s.title)}</strong><span>${esc(s.tag)}</span></div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="preview-mini-section" style="border-bottom:none;">
              <h5>Selected Designs (${draftData.designs.length})</h5>
              <div class="preview-mini-grid">
                ${draftData.designs.map((d) => `
                  <div class="preview-mini-card">
                    <img src="${esc(d.image)}" alt="${esc(d.title)}">
                    <div><strong>${esc(d.title)}</strong><span>${esc(d.categoryLabel)}</span></div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:space-between; align-items:center;">
          <button type="button" class="btn btn-secondary btn-sm" id="previewFullPageBtn">Preview Draft on Main Page</button>
          <button type="button" class="btn btn-primary btn-sm" id="previewPublishBtn">Publish Changes Live</button>
        </div>
      `;
      const shell = document.getElementById('previewFrameShell');
      adminBody.querySelectorAll('[data-vp]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const vp = btn.getAttribute('data-vp');
          shell.classList.remove('vp-portrait', 'vp-landscape');
          if (vp === 'portrait') shell.classList.add('vp-portrait');
          if (vp === 'landscape') shell.classList.add('vp-landscape');
        });
      });
      document.getElementById('previewFullPageBtn').addEventListener('click', () => {
        renderPublicSite(draftData);
        closeAdminStudio();
        showToast('Previewing DRAFT on main page (not published yet).');
      });
      document.getElementById('previewPublishBtn').addEventListener('click', () => {
        publishDraft();
        renderAdminTab();
      });
    } else if (activeAdminTab === 'backup') {
      adminBody.innerHTML = `
        <div class="field">
          <label>Change Superadmin Passcode</label>
          <div style="display:flex; gap:8px;">
            <input type="password" id="newPasscode" placeholder="New passcode">
            <button type="button" class="btn btn-secondary btn-sm" id="savePassBtn">Update</button>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button type="button" class="btn btn-secondary btn-sm" id="exportJsonBtn">Export Published JSON</button>
          <button type="button" class="btn btn-danger btn-sm" id="resetDefaultBtn">Reset All to Defaults</button>
        </div>
        <p style="font-size:0.82rem; color:var(--ink-muted); margin:0;">
          Note: Changes are saved locally in your browser. Visitors in Public View Mode only see content after you click <strong>Publish Changes Live</strong>.
        </p>
      `;
      document.getElementById('savePassBtn').addEventListener('click', async () => {
        const v = document.getElementById('newPasscode').value.trim();
        if (v.length >= 4) {
          const hashed = await sha256Hex(v);
          localStorage.setItem(PASS_HASH_KEY, hashed);
          document.getElementById('newPasscode').value = '';
          showToast('Superadmin passcode updated securely.');
        } else showToast('Use at least 4 characters.');
      });
      document.getElementById('exportJsonBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(publishedData, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ernest-portfolio-published.json';
        a.click();
      });
      document.getElementById('resetDefaultBtn').addEventListener('click', () => {
        localStorage.removeItem(PUBLISHED_KEY);
        localStorage.removeItem(DRAFT_KEY);
        publishedData = clone(DEFAULT_DATA);
        draftData = clone(DEFAULT_DATA);
        renderPublicSite(publishedData);
        renderAdminTab();
        showToast('Portfolio reset to defaults.');
      });
    }
  }

  let tapCount = 0;
  let tapTimer = null;
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.addEventListener('click', () => {
      tapCount++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { tapCount = 0; }, 1200);
      if (tapCount >= 5) {
        tapCount = 0;
        openAdminFlow();
      }
    });
  }
  document.getElementById('closeLoginModal').addEventListener('click', () => loginModal.classList.remove('open'));
  document.getElementById('closeAdminDrawer').addEventListener('click', closeAdminStudio);
  document.getElementById('reopenStudioBtn').addEventListener('click', openAdminFlow);
  document.getElementById('publishAllBtn').addEventListener('click', publishDraft);

  document.getElementById('viewPublicBtn').addEventListener('click', () => {
    renderPublicSite(publishedData);
    closeAdminStudio();
    showToast('Switched to Public View Mode.');
  });

  document.getElementById('logoutAdminBtn').addEventListener('click', () => {
    isAdminUnlocked = false;
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    renderPublicSite(publishedData);
    closeAdminStudio();
    showToast('Exited Superadmin Mode.');
  });

  document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const expectedHash = localStorage.getItem(PASS_HASH_KEY) || DEFAULT_PASS_HASH;
    const val = document.getElementById('adminPassInput').value;
    const inputHash = await sha256Hex(val);
    if (inputHash === expectedHash) {
      isAdminUnlocked = true;
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      document.getElementById('adminLoginErr').style.display = 'none';
      document.getElementById('adminPassInput').value = '';
      loginModal.classList.remove('open');
      openAdminFlow();
    } else {
      document.getElementById('adminLoginErr').style.display = 'block';
    }
  });

  document.querySelectorAll('.admin-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeAdminTab = tab.getAttribute('data-tab');
      renderAdminTab();
    });
  });

  // ==========================================================================
  // Theme, Scroll Progress, Mobile Drawer, Role Rotator & Contact
  // ==========================================================================
  const themeBtn = document.getElementById('themeToggle');
  const sunIcon = document.getElementById('iconSun');
  const moonIcon = document.getElementById('iconMoon');
  function syncThemeIcons() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    sunIcon.style.display = isDark ? 'block' : 'none';
    moonIcon.style.display = isDark ? 'none' : 'block';
  }
  syncThemeIcons();
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('eb-theme', next);
    syncThemeIcons();
  });

  const progressBar = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0})`;
    navbar.classList.toggle('scrolled', scrollTop > 20);
    backToTop.classList.toggle('visible', scrollTop > 420);
    let currentId = sections[0]?.id || 'home';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 140) currentId = sec.id;
    }
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${currentId}`));
  }, { passive: true });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const drawer = document.getElementById('mobileDrawer');
  const setDrawer = (open) => {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  document.getElementById('menuToggle').addEventListener('click', () => setDrawer(true));
  document.getElementById('drawerClose').addEventListener('click', () => setDrawer(false));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  const roleEl = document.getElementById('roleDynamic');
  const heroSkillEl = document.getElementById('heroSkillDynamic');
  const defaultRoles = ['Graphic Designer', 'Content Creator', 'Technical IT Specialist', 'Virtual Assistant'];
  let rIdx = 0;
  setInterval(() => {
    const activeRoles = Array.isArray(window.__ebHeroSkills) && window.__ebHeroSkills.length ? window.__ebHeroSkills : defaultRoles;
    if (roleEl) roleEl.classList.add('switching');
    if (heroSkillEl) heroSkillEl.classList.add('switching');
    setTimeout(() => {
      rIdx = (rIdx + 1) % activeRoles.length;
      if (roleEl) {
        roleEl.textContent = activeRoles[rIdx];
        roleEl.classList.remove('switching');
      }
      if (heroSkillEl) {
        heroSkillEl.textContent = activeRoles[rIdx];
        heroSkillEl.classList.remove('switching');
      }
    }, 240);
  }, 2600);

  const portraitFrame = document.getElementById('portraitFrame');
  if (portraitFrame && window.matchMedia('(pointer: fine)').matches) {
    portraitFrame.addEventListener('pointermove', (e) => {
      const rect = portraitFrame.getBoundingClientRect();
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      portraitFrame.style.animation = 'none';
      portraitFrame.style.transform = `rotateY(${dx * 9}deg) rotateX(${-dy * 9}deg)`;
    });
    portraitFrame.addEventListener('pointerleave', () => {
      portraitFrame.style.transform = '';
      portraitFrame.style.animation = '';
    });
  }

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const service = document.getElementById('cService').value;
    const msg = document.getElementById('cMessage').value.trim();
    const st = document.getElementById('formStatus');
    st.innerHTML = `Thanks, ${esc(name)}! Opening your email draft to <strong>${esc(publishedData.profile.email)}</strong>.`;
    st.classList.add('visible');
    window.location.href = `mailto:${publishedData.profile.email}?subject=${encodeURIComponent(`Inquiry: ${service} — ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${msg}`)}`;
  });

  const phOverlay = document.getElementById('portHandoffOverlay');
  if (phOverlay) {
    document.getElementById('phCloseBtn').addEventListener('click', () => {
      phOverlay.classList.remove('open', 'burst');
      phOverlay.setAttribute('aria-hidden', 'true');
    });
  }

  function launchPortfolioPhoneHandoff(waUrl) {
    if (!phOverlay) {
      window.open(waUrl, '_blank', 'noopener');
      return;
    }
    const ring = document.getElementById('phRingProgress');
    const p1 = document.getElementById('phpill1');
    const p2 = document.getElementById('phpill2');
    const p3 = document.getElementById('phpill3');
    const h = document.getElementById('phHeading');
    const sub = document.getElementById('phSub');
    const acts = document.getElementById('phActions');
    document.getElementById('phWaLink').href = waUrl;

    phOverlay.classList.remove('burst');
    phOverlay.classList.add('open');
    phOverlay.setAttribute('aria-hidden', 'false');
    p1.className = 'ph-pill active';
    p2.className = 'ph-pill';
    p3.className = 'ph-pill';
    acts.hidden = true;
    ring.style.strokeDashoffset = '220';
    h.textContent = 'Sealing Your Inquiry...';
    sub.textContent = 'Packaging your project brief for Ernest Boakye.';

    setTimeout(() => {
      p1.className = 'ph-pill done';
      p2.className = 'ph-pill active';
      ring.style.strokeDashoffset = '95';
      phOverlay.classList.add('burst');
      h.textContent = 'Linked to +233 50 183 6303';
      sub.textContent = 'Your brief is ready—connect via WhatsApp or direct call.';
    }, 850);

    setTimeout(() => {
      p2.className = 'ph-pill done';
      p3.className = 'ph-pill active';
      ring.style.strokeDashoffset = '0';
      acts.hidden = false;
    }, 1700);
  }

  document.getElementById('whatsappDirectBtn').addEventListener('click', () => {
    const name = document.getElementById('cName').value.trim();
    const service = document.getElementById('cService').value;
    const msg = document.getElementById('cMessage').value.trim();
    const text = name || msg ? `Hello Ernest, I'm ${name || 'a client'}. Interested in ${service || 'your services'}. ${msg}` : 'Hello Ernest, I saw your portfolio and would like to discuss a project.';
    const waUrl = `https://wa.me/233501836303?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener');
    launchPortfolioPhoneHandoff(waUrl);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeLightbox(); closeServiceModal(); setDrawer(false); loginModal.classList.remove('open'); }
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') { e.preventDefault(); openAdminFlow(); }
    if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') renderLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(lbIndex + 1);
    }
  });

  // ==========================================================================
  // Aaron AI Assistant Widget
  // ==========================================================================
  const aaronPanel = document.getElementById('aaronPanel');
  const aaronToggle = document.getElementById('aaronToggle');
  const aaronClose = document.getElementById('aaronClose');
  const aaronMessages = document.getElementById('aaronMessages');
  const aaronForm = document.getElementById('aaronForm');
  const aaronInput = document.getElementById('aaronInput');

  function addAaronMsg(text, sender) {
    if (!aaronMessages) return;
    const div = document.createElement('div');
    div.className = `aaron-msg ${sender}`;
    div.textContent = text;
    aaronMessages.appendChild(div);
    aaronMessages.scrollTop = aaronMessages.scrollHeight;
  }

  function getAaronReply(q) {
    const low = q.toLowerCase();
    const srvs = publishedData.services || [];
    const pr = publishedData.profile;

    if (low.includes('network') || low.includes('cisco') || low.includes('it') || low.includes('tech')) {
      return `Ernest is certified in CISCO Networking and Hardware Basics. He handles router & switch setup, LAN/Wi-Fi infrastructure, hardware/software maintenance, and rapid IT troubleshooting. You can tap the "Networking & IT Support" card to view full details!`;
    }
    if (low.includes('content') || low.includes('creat') || low.includes('writ')) {
      return `Ernest is a Content Creator & Writer! He creates social media reels/content, brand storytelling, campaign scripting, and motivational media. Check out his "Content Creation & Writing" service card for examples.`;
    }
    if (low.includes('design') || low.includes('logo') || low.includes('flyer') || low.includes('portfolio')) {
      return `Ernest has ${publishedData.designs.length} featured designs in his portfolio—including food & beverage flyers, packaging, event posters, and brand identities. Scroll to the Selected Designs section or click any card to inspect it in full!`;
    }
    if (low.includes('va') || low.includes('virtual') || low.includes('assistant') || low.includes('admin')) {
      return `Ernest is an ALX-certified Virtual Assistant offering administrative management, email & calendar coordination, content scheduling, and client communication.`;
    }
    if (low.includes('hire') || low.includes('contact') || low.includes('email') || low.includes('whatsapp') || low.includes('price') || low.includes('book')) {
      return `You can hire Ernest directly via WhatsApp at ${pr.phone} or email ${pr.email}. He is based in ${pr.location} and works with clients worldwide!`;
    }
    if (low.includes('service') || low.includes('offer') || low.includes('do')) {
      return `Ernest currently offers ${srvs.length} core services: ${srvs.map((s) => s.title).join(', ')}. Tap any service card to see its flipping gallery and book directly!`;
    }
    return `Hi! I'm Aaron, Ernest's AI assistant. Ernest specializes in Graphic Design, Content Creation, Technical IT & Cisco Networking, and Virtual Assistance. Ask me about any of his services, designs, or how to hire him!`;
  }

  if (aaronToggle && aaronPanel) {
    addAaronMsg("Hi! I'm Aaron, Ernest's AI assistant. Ask me about his Graphic Design, Content Creation, Technical IT, or how to hire him!", 'bot');

    aaronToggle.addEventListener('click', () => {
      const open = !aaronPanel.classList.contains('open');
      aaronPanel.classList.toggle('open', open);
      aaronPanel.setAttribute('aria-hidden', String(!open));
      if (open && aaronInput) aaronInput.focus();
    });

    aaronClose.addEventListener('click', () => {
      aaronPanel.classList.remove('open');
      aaronPanel.setAttribute('aria-hidden', 'true');
    });

    document.querySelectorAll('.aaron-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-q');
        addAaronMsg(q, 'user');
        setTimeout(() => addAaronMsg(getAaronReply(q), 'bot'), 260);
      });
    });

    aaronForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = aaronInput.value.trim();
      if (!q) return;
      aaronInput.value = '';
      addAaronMsg(q, 'user');
      setTimeout(() => addAaronMsg(getAaronReply(q), 'bot'), 260);
    });
  }

  renderPublicSite(publishedData);
  window.addEventListener('storage', (e) => {
    if (e.key === PUBLISHED_KEY) {
      publishedData = loadPublished();
      renderPublicSite(publishedData);
    }
  });
  syncAdminBar();

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('admin') || urlParams.has('superadmin') || window.location.hash === '#admin' || window.location.hash === '#superadmin') {
    openAdminFlow();
  }
})();
