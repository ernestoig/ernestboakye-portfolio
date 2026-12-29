/* ==========================================================================
   Ernest Boakye Unified Superadmin — Storefront + Mini Portfolio Controller
   ========================================================================== */

(function () {
  const CMS = window.EBStoreCMS;
  const SESSION_KEY = 'eb-admin-unlocked'; // Shared with main portfolio app.js
  const PORT_PUB_KEY = 'eb-published-data-v3';
  const PORT_DRAFT_KEY = 'eb-draft-data-v3';

  let cmsData = CMS.loadStoreCMS();
  let activeTab = 'home';

  function toast(msg) {
    const el = document.getElementById('adminToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolvePortImg(src) {
    if (!src) return '../assets/ernest-portrait.jpg';
    if (src.startsWith('data:') || src.startsWith('http') || src.startsWith('../')) return src;
    return '../' + src.replace(/^\//, '');
  }

  function saveStore(msg) {
    CMS.saveStoreCMS(cmsData);
    toast(msg || 'Saved to E-Commerce Store!');
  }

  // Mini Portfolio Data Helpers (matches ../app.js schema)
  function getDefaultPortfolioData() {
    return {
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
        email: cmsData.settings.email || 'boakyeernestkweku@gmail.com',
        phone: cmsData.settings.phoneDisplay || '+233 50 183 6303',
        stats: [
          { label: 'Years of Experience', sub: 'Design, Networking & Operations', value: 5, suffix: '+' },
          { label: 'Projects Completed', sub: 'Logos, Flyers, Networks & Systems', value: 50, suffix: '+' },
          { label: 'Happy Clients', sub: 'Ghana, Nigeria, US & Remote', value: 30, suffix: '+' }
        ]
      },
      services: [],
      designs: [],
      testimonials: [
        { id: 't1', quote: "I couldn't have asked for a better designer. The logo created for my business is exactly what I envisioned.", author: 'Owner of Genesis Shishidzee', role: 'Graphic Design Client' },
        { id: 't2', quote: "The branding package designed transformed our business. Everything was cohesive and eye-catching.", author: 'Mosley Vann Anderson', role: 'Branding Client' },
        { id: 't3', quote: "From the very first concept, it was clear that the designer truly understood our brand.", author: 'CEO, Curated With Joy', role: 'Design Client' },
        { id: 't4', quote: "I could not believe I would receive such a great design! Your expertise with brand colors really brings out great designs.", author: 'Mr. Bright Akpende', role: 'Design Client' }
      ]
    };
  }

  function loadPortfolioData() {
    try {
      const raw = localStorage.getItem(PORT_PUB_KEY) || localStorage.getItem(PORT_DRAFT_KEY);
      if (!raw) return getDefaultPortfolioData();
      const parsed = JSON.parse(raw);
      const def = getDefaultPortfolioData();
      return {
        ...def,
        ...parsed,
        profile: { ...def.profile, ...(parsed.profile || {}) },
        testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : def.testimonials
      };
    } catch {
      return getDefaultPortfolioData();
    }
  }

  function compressImageFile(file, maxDim, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const out = mime === 'image/png' && (w * h < 120000)
          ? canvas.toDataURL('image/png')
          : canvas.toDataURL('image/jpeg', 0.84);
        cb(out);
      };
      img.onerror = () => cb(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function savePortfolioData(pData, msg) {
    const json = JSON.stringify(pData);
    try {
      localStorage.setItem(PORT_PUB_KEY, json);
      try {
        localStorage.setItem(PORT_DRAFT_KEY, json);
      } catch {
        localStorage.removeItem(PORT_DRAFT_KEY);
      }
      toast(msg || 'Published live to Mini Portfolio!');
    } catch (err) {
      toast('Storage full — try a smaller image or remove unused items.');
    }
  }

  function syncStoreItemsToPortfolio(pData) {
    const st = cmsData.settings || {};
    if (st.storeName) pData.profile.name = st.storeName;
    if (st.storeLogo) {
      pData.profile.logo = st.storeLogo.startsWith('../') ? st.storeLogo.replace(/^\.\.\//, '') : st.storeLogo;
    }
    if (st.phoneDisplay || st.phone) pData.profile.phone = st.phoneDisplay || st.phone;
    if (st.email) pData.profile.email = st.email;

    const srvMap = {};
    (cmsData.serviceCategories || []).forEach((s) => { srvMap[s.id] = s; });

    pData.designs = (cmsData.catalogItems || [])
      .filter((d) => d.serviceId === 'design')
      .map((d) => ({
        id: d.id,
        title: d.title,
        category: d.serviceId,
        categoryLabel: (srvMap[d.serviceId] && srvMap[d.serviceId].title) || 'Graphic Design',
        subtitle: d.subtitle,
        image: (d.image || '').replace(/^\.\.\//, ''),
        details: d.description
      }));
    if ((cmsData.serviceCategories || []).length) {
      pData.services = cmsData.serviceCategories.map((s, idx) => ({
        id: s.id,
        num: `0${idx + 1} / ${(s.badge || s.title).toUpperCase()}`,
        tag: s.badge || s.title,
        title: s.title,
        desc: s.description || s.subtitle,
        image: (s.image || '').replace(/^\.\.\//, ''),
        images: [(s.image || '').replace(/^\.\.\//, '')],
        icon: idx === 1 ? 'network' : idx === 2 ? 'headset' : 'pen',
        meterLabel: 'Client Satisfaction',
        meterValue: 97,
        features: [s.subtitle].filter(Boolean)
      }));
    }
    return pData;
  }

  // Passcode Gate
  async function checkPasscode(input) {
    const storedHash = localStorage.getItem(CMS.PASS_HASH_KEY) || CMS.DEFAULT_PASS_HASH;
    const hash = await CMS.sha256Hex(input);
    return hash === storedHash;
  }

  function unlockShell() {
    sessionStorage.setItem(SESSION_KEY, 'true');
    document.getElementById('authGate').hidden = true;
    document.getElementById('adminShell').hidden = false;
    renderTab();
  }

  function lockShell() {
    sessionStorage.removeItem(SESSION_KEY);
    document.getElementById('adminShell').hidden = true;
    document.getElementById('authGate').hidden = false;
    document.getElementById('passcodeInput').value = '';
  }

  if (sessionStorage.getItem(SESSION_KEY) === 'true') {
    unlockShell();
  }

  document.getElementById('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = document.getElementById('passcodeInput').value;
    const ok = await checkPasscode(val);
    if (ok) {
      document.getElementById('authErr').hidden = true;
      unlockShell();
    } else {
      document.getElementById('authErr').hidden = false;
    }
  });

  document.getElementById('toggleResetBtn').addEventListener('click', () => {
    const f = document.getElementById('quickResetForm');
    f.hidden = !f.hidden;
  });

  document.getElementById('quickResetForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const np = document.getElementById('quickNewPass').value;
    if (np.length < 4) return;
    const hash = await CMS.sha256Hex(np);
    localStorage.setItem(CMS.PASS_HASH_KEY, hash);
    toast('New passcode saved!');
    unlockShell();
  });

  document.getElementById('lockAdminBtn').addEventListener('click', lockShell);

  document.getElementById('adminThemeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('eb-theme', next);
  });

  // Tab Navigation
  function goToTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.sb-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    renderTab();
  }

  document.getElementById('sbNav').addEventListener('click', (e) => {
    const btn = e.target.closest('.sb-tab');
    if (btn) goToTab(btn.dataset.tab);
  });

  // Edit Item Modal & Visual Studio Asset Gallery Picker
  const STUDIO_ASSETS = [
    { label: 'Ernest Portrait', path: 'assets/ernest-portrait.jpg' },
    { label: 'Ernest Banner', path: 'assets/ernest-banner.jpg' },
    { label: 'Design Studio', path: 'assets/service-design.jpg' },
    { label: 'Networking IT', path: 'assets/service-networking.jpg' },
    { label: 'CCTV & Fire Bundle', path: 'assets/service-cctv-safety.jpg' },
    { label: 'Fire Extinguisher', path: 'assets/cctv-fire-extinguisher.jpg' },
    { label: 'CCTV & DVR', path: 'assets/cctv-camera-dvr.jpg' },
    { label: 'Access Control', path: 'assets/cctv-access-control.jpg' },
    { label: 'Smoke Detector', path: 'assets/cctv-smoke-detector.jpg' },
    { label: 'Battery Detector', path: 'assets/cctv-battery-detector.jpg' },
    { label: 'Control Panel', path: 'assets/cctv-control-panel.jpg' },
    { label: 'Virtual Assistant', path: 'assets/service-va.jpg' },
    { label: 'Red Cups Night', path: 'assets/drive/red-cups-night.png' },
    { label: 'Rex Perfumes', path: 'assets/drive/design-11.png' },
    { label: 'Name 12 Juice', path: 'assets/drive/design-06.png' },
    { label: 'ESTO Editorial', path: 'assets/drive/design-02.png' },
    { label: 'Sportshow MVP', path: 'assets/drive/design-04.png' },
    { label: 'We Are Hiring', path: 'assets/drive/design-05.png' },
    { label: 'Grow Gardening', path: 'assets/drive/design-03.png' },
    { label: "Farmer's Day", path: 'assets/drive/design-01.png' },
    { label: 'Sisi Pop', path: 'assets/sisi-pop.jpg' }
  ];

  const editModal = document.getElementById('editModal');
  const editModalForm = document.getElementById('editModalForm');
  document.getElementById('emClose').addEventListener('click', () => {
    editModal.classList.remove('open');
    editModal.setAttribute('aria-hidden', 'true');
  });

  function openAssetGalleryPicker(slotTitle, onSelect) {
    document.getElementById('emTitle').textContent = `Choose Image for ${slotTitle}`;
    editModalForm.onsubmit = (e) => e.preventDefault();
    editModalForm.innerHTML = `
      <div class="asset-gallery-grid">
        ${STUDIO_ASSETS.map((a) => `
          <button type="button" class="asset-pick-item" data-pick-path="${esc(a.path)}">
            <img src="../${esc(a.path)}" alt="${esc(a.label)}">
            <span>${esc(a.label)}</span>
          </button>
        `).join('')}
      </div>
    `;
    editModalForm.querySelectorAll('[data-pick-path]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.pickPath;
        editModal.classList.remove('open');
        editModal.setAttribute('aria-hidden', 'true');
        onSelect(chosen);
      });
    });
    editModal.classList.add('open');
    editModal.setAttribute('aria-hidden', 'false');
  }

  function openEditDesignModal(idx) {
    const d = cmsData.catalogItems[idx];
    if (!d) return;
    const catOptions = (cmsData.serviceCategories || []).map((srv) =>
      `<option value="${esc(srv.id)}" ${d.serviceId === srv.id ? 'selected' : ''}>${esc(srv.title)}</option>`
    ).join('');
    document.getElementById('emTitle').textContent = `Edit Item: ${d.title}`;
    editModalForm.innerHTML = `
      <div class="field"><label>Title</label><input id="edTitle" value="${esc(d.title)}" required></div>
      <div class="field"><label>Price (USD $)</label><input type="number" id="edPrice" value="${d.basePrice}" min="1" required></div>
      <div class="field"><label>Service Category</label>
        <select id="edCat">${catOptions}</select>
      </div>
      <div class="field"><label>Subtitle</label><input id="edSub" value="${esc(d.subtitle)}" required></div>
      <div class="field full-col"><label>Image URL / Path</label><input id="edImg" value="${esc(d.image)}" required></div>
      <div class="field full-col"><label>Description</label><textarea id="edDesc" rows="3">${esc(d.description)}</textarea></div>
      <div class="field full-col"><button type="submit" class="btn-solid full">Save Item Changes</button></div>
    `;
    editModalForm.onsubmit = (e) => {
      e.preventDefault();
      d.title = document.getElementById('edTitle').value.trim();
      d.basePrice = Math.max(1, Number(document.getElementById('edPrice').value) || 1);
      d.serviceId = document.getElementById('edCat').value;
      d.subtitle = document.getElementById('edSub').value.trim();
      d.image = document.getElementById('edImg').value.trim();
      d.description = document.getElementById('edDesc').value.trim();
      saveStore(`Updated "${d.title}"!`);
      editModal.classList.remove('open');
      renderTab();
    };
    editModal.classList.add('open');
    editModal.setAttribute('aria-hidden', 'false');
  }

  function openEditServiceModal(idx) {
    const s = cmsData.serviceCategories[idx];
    if (!s) return;
    document.getElementById('emTitle').textContent = `Edit Service Category: ${s.title}`;
    editModalForm.innerHTML = `
      <div class="field"><label>Service Title</label><input id="esTitle" value="${esc(s.title)}" required></div>
      <div class="field"><label>Badge Tag</label><input id="esTag" value="${esc(s.badge || '')}" required></div>
      <div class="field full-col"><label>Subtitle</label><input id="esSub" value="${esc(s.subtitle || '')}" required></div>
      <div class="field full-col"><label>Cover Image URL / Path</label><input id="esImg" value="${esc(s.image)}" required></div>
      <div class="field full-col"><label>Description</label><textarea id="esDesc" rows="3" required>${esc(s.description || '')}</textarea></div>
      <div class="field full-col"><button type="submit" class="btn-solid full">Save Service Category</button></div>
    `;
    editModalForm.onsubmit = (e) => {
      e.preventDefault();
      s.title = document.getElementById('esTitle').value.trim();
      s.badge = document.getElementById('esTag').value.trim();
      s.subtitle = document.getElementById('esSub').value.trim();
      s.image = document.getElementById('esImg').value.trim();
      s.description = document.getElementById('esDesc').value.trim();
      saveStore(`Updated "${s.title}"!`);
      editModal.classList.remove('open');
      renderTab();
    };
    editModal.classList.add('open');
    editModal.setAttribute('aria-hidden', 'false');
  }

  // Render Tabs
  function renderTab() {
    const titleEl = document.getElementById('panelTitle');
    const subEl = document.getElementById('panelSub');
    const body = document.getElementById('adminContent');

    if (activeTab === 'home') {
      titleEl.textContent = 'Welcome, Ernest';
      subEl.textContent = 'Choose a section below to edit your Main Portfolio or E-Commerce Studio Store.';
      body.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-card"><small>Catalog Items</small><strong>${(cmsData.catalogItems || []).length}</strong></div>
          <div class="kpi-card"><small>Service Categories</small><strong>${(cmsData.serviceCategories || []).length}</strong></div>
          <div class="kpi-card"><small>Social Handles</small><strong>${(cmsData.socials || []).filter((s) => s.active).length}</strong></div>
          <div class="kpi-card"><small>WhatsApp Line</small><strong style="font-size:1.25rem;">${esc(cmsData.settings.phoneDisplay || cmsData.settings.phone)}</strong></div>
        </div>

        <div class="panel-card">
          <h3>Main Portfolio Controls</h3>
          <div class="quick-grid">
            <button type="button" class="quick-card" data-go="port-images">
              <strong>Images, Logo &amp; Boot Animation</strong>
              <p>Change your Center Hero Portrait (used in the Boot Animation), Small Logo, Middle Banner, and About photo.</p>
            </button>
            <button type="button" class="quick-card" data-go="portfolio">
              <strong>Text, Bio, Stats &amp; Reviews</strong>
              <p>Edit your brand name, hero intro, About bio, stats, testimonials, or sync items from your Store.</p>
            </button>
          </div>
        </div>

        <div class="panel-card">
          <h3>E-Commerce Studio Store Controls</h3>
          <div class="quick-grid">
            <button type="button" class="quick-card" data-go="designs">
              <strong>Products, Designs &amp; Prices</strong>
              <p>Add new artworks, preview images live, search items, or update prices.</p>
            </button>
            <button type="button" class="quick-card" data-go="services">
              <strong>Services &amp; Skills</strong>
              <p>Edit your service packages, deliverables, and starting rates.</p>
            </button>
            <button type="button" class="quick-card" data-go="settings">
              <strong>Store Branding, Socials &amp; Rates</strong>
              <p>Configure store name, logo, hero title, social handles, promo code, and GHS rate.</p>
            </button>
            <button type="button" class="quick-card" data-go="security">
              <strong>Backup &amp; Passcode</strong>
              <p>Download a JSON backup, reset defaults, or change your Superadmin passcode.</p>
            </button>
          </div>
        </div>
      `;
      body.querySelectorAll('[data-go]').forEach((card) => {
        card.addEventListener('click', () => goToTab(card.dataset.go));
      });
      return;
    }

    if (activeTab === 'designs') {
      const srvMap = {};
      (cmsData.serviceCategories || []).forEach((s) => { srvMap[s.id] = s; });
      const srvOptions = (cmsData.serviceCategories || []).map((s) =>
        `<option value="${esc(s.id)}">${esc(s.title)}</option>`
      ).join('');

      titleEl.textContent = 'Items, Designs & Prices';
      subEl.textContent = 'Add designs, networking packages, or VA items under any Service Category and update prices in one click.';
      body.innerHTML = `
        <div class="panel-card">
          <h3>+ Add New Item Under a Service</h3>
          <form id="addDesignForm" class="form-grid">
            <div class="field"><label>Title *</label><input id="ndTitle" required placeholder="e.g. Office Cat6 Cabling"></div>
            <div class="field"><label>Price (USD $) *</label><input type="number" id="ndPrice" required min="1" value="50"></div>
            <div class="field"><label>Service Category *</label>
              <select id="ndCat">${srvOptions}</select>
            </div>
            <div class="field"><label>Short Subtitle *</label><input id="ndSub" required placeholder="e.g. Structured LAN & testing"></div>
            <div class="field"><label>Image URL (or upload file)</label><input id="ndImgUrl" placeholder="../assets/drive/red-cups-night.png"></div>
            <div class="field"><label>Upload Image File</label><input type="file" id="ndImgFile" accept="image/*"></div>
            <div class="field full-col" id="ndPreviewWrap" hidden>
              <label>Image Preview</label>
              <img id="ndPreviewImg" src="" alt="Preview" style="width:96px; height:96px; object-fit:cover; border-radius:10px; border:1px solid var(--border);">
            </div>
            <div class="field full-col"><label>Description</label><textarea id="ndDesc" rows="2" placeholder="Describe what is included..."></textarea></div>
            <div class="field full-col"><button type="submit" class="btn-solid">+ Add Item to Store</button></div>
          </form>
        </div>

        <div class="panel-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
            <h3 style="margin:0;">All Catalog Items (${cmsData.catalogItems.length})</h3>
            <input type="search" id="admDesignSearch" placeholder="Search items or services..." style="padding:8px 14px; border-radius:999px; border:1px solid var(--border); background:var(--bg); font-size:0.84rem; min-width:210px;">
          </div>
          <div class="item-list" id="admDesignList">
            ${cmsData.catalogItems.map((d, idx) => {
              const srvName = (srvMap[d.serviceId] && srvMap[d.serviceId].title) || d.serviceId;
              return `
              <div class="item-row" data-search-text="${esc((d.title + ' ' + srvName + ' ' + d.subtitle).toLowerCase())}">
                <img src="${esc(d.image)}" alt="${esc(d.title)}">
                <div>
                  <h4>${esc(d.title)}</h4>
                  <small>${esc(srvName)} &bull; ${esc(d.subtitle)}</small>
                </div>
                <div class="row-actions">
                  <label style="font-size:0.75rem; font-weight:700;">$</label>
                  <input type="number" class="price-inline" value="${d.basePrice}" min="1" data-design-price="${idx}">
                  <button type="button" class="btn-outline" data-save-design="${idx}">Save $</button>
                  <button type="button" class="btn-outline" data-edit-design="${idx}">Edit</button>
                  <button type="button" class="btn-danger-sm" data-del-design="${idx}">Delete</button>
                </div>
              </div>
            `;
            }).join('')}
          </div>
        </div>
      `;

      const ndPreviewWrap = document.getElementById('ndPreviewWrap');
      const ndPreviewImg = document.getElementById('ndPreviewImg');
      document.getElementById('ndImgUrl').addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (val) {
          ndPreviewImg.src = val;
          ndPreviewWrap.hidden = false;
        } else {
          ndPreviewWrap.hidden = true;
        }
      });
      document.getElementById('ndImgFile').addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        compressImageFile(f, 800, (dataUrl) => {
          ndPreviewImg.src = dataUrl;
          ndPreviewWrap.hidden = false;
        });
      });
      document.getElementById('admDesignSearch').addEventListener('input', (e) => {
        const q = e.target.value.trim().toLowerCase();
        body.querySelectorAll('#admDesignList .item-row').forEach((row) => {
          row.hidden = q && !row.dataset.searchText.includes(q);
        });
      });

      document.getElementById('addDesignForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const srvVal = document.getElementById('ndCat').value;
        const fileInput = document.getElementById('ndImgFile');
        const defaultImg = (srvMap[srvVal] && srvMap[srvVal].image) || '../assets/service-design.jpg';
        const urlVal = document.getElementById('ndImgUrl').value.trim() || defaultImg;

        const finalize = (imgSrc) => {
          cmsData.catalogItems.unshift({
            id: 'item-' + Date.now(),
            serviceId: srvVal,
            sku: `EB-${String(cmsData.catalogItems.length + 1).padStart(3, '0')}`,
            title: document.getElementById('ndTitle').value.trim(),
            subtitle: document.getElementById('ndSub').value.trim(),
            description: document.getElementById('ndDesc').value.trim() || 'Custom studio deliverable tailored to your requirements.',
            image: imgSrc,
            basePrice: Number(document.getElementById('ndPrice').value) || 45,
            rating: 5.0,
            reviews: 1,
            tiers: [
              { name: 'Standard Package', delta: 0 },
              { name: 'Plus Package', delta: 35 },
              { name: 'Full Pro Suite', delta: 75 }
            ]
          });
          saveStore('New item added!');
          renderTab();
        };

        if (fileInput.files && fileInput.files[0]) {
          compressImageFile(fileInput.files[0], 800, finalize);
        } else {
          finalize(urlVal);
        }
      });

      body.querySelectorAll('[data-save-design]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.saveDesign);
          const input = body.querySelector(`[data-design-price="${idx}"]`);
          cmsData.catalogItems[idx].basePrice = Math.max(1, Number(input.value) || 1);
          saveStore(`Price updated for "${cmsData.catalogItems[idx].title}"`);
        });
      });

      body.querySelectorAll('[data-edit-design]').forEach((btn) => {
        btn.addEventListener('click', () => openEditDesignModal(Number(btn.dataset.editDesign)));
      });

      body.querySelectorAll('[data-del-design]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.delDesign);
          const removed = cmsData.catalogItems.splice(idx, 1)[0];
          saveStore(`Removed "${removed.title}"`);
          renderTab();
        });
      });
      return;
    }

    if (activeTab === 'services') {
      titleEl.textContent = 'Service Categories';
      subEl.textContent = 'Manage top-level Service Categories (Design, Networking & Cabling, VA, Content & AI).';
      body.innerHTML = `
        <div class="panel-card">
          <h3>+ Add New Service Category</h3>
          <form id="addServiceForm" class="form-grid">
            <div class="field"><label>Service Category Title *</label><input id="nsTitle" required placeholder="e.g. Web Development"></div>
            <div class="field"><label>Badge Tag *</label><input id="nsTag" required placeholder="e.g. Full-Stack"></div>
            <div class="field"><label>Short Subtitle *</label><input id="nsSub" required placeholder="e.g. Landing pages, stores & web apps"></div>
            <div class="field"><label>Cover Image URL</label><input id="nsImg" value="../assets/service-design.jpg"></div>
            <div class="field full-col"><label>Description *</label><textarea id="nsDesc" rows="2" required placeholder="Describe what clients find inside this service..."></textarea></div>
            <div class="field full-col"><button type="submit" class="btn-solid">Add Service Category</button></div>
          </form>
        </div>

        <div class="panel-card">
          <h3>Active Service Categories (${cmsData.serviceCategories.length})</h3>
          <div class="item-list">
            ${cmsData.serviceCategories.map((s, idx) => {
              const itemCount = (cmsData.catalogItems || []).filter((x) => x.serviceId === s.id).length;
              return `
              <div class="item-row">
                <img src="${esc(s.image)}" alt="${esc(s.title)}">
                <div>
                  <h4>${esc(s.title)}</h4>
                  <small>${esc(s.badge || 'Service')} &bull; ${itemCount} items &bull; ${esc(s.subtitle)}</small>
                </div>
                <div class="row-actions">
                  <button type="button" class="btn-outline" data-edit-srv="${idx}">Edit</button>
                  <button type="button" class="btn-danger-sm" data-del-srv="${idx}">Delete</button>
                </div>
              </div>
            `;
            }).join('')}
          </div>
        </div>
      `;

      document.getElementById('addServiceForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('nsTitle').value.trim();
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('srv-' + Date.now());
        cmsData.serviceCategories.push({
          id: slug,
          slug: slug,
          title: title,
          badge: document.getElementById('nsTag').value.trim(),
          subtitle: document.getElementById('nsSub').value.trim(),
          description: document.getElementById('nsDesc').value.trim(),
          image: document.getElementById('nsImg').value.trim() || '../assets/service-design.jpg'
        });
        saveStore('Service category added!');
        renderTab();
      });

      body.querySelectorAll('[data-edit-srv]').forEach((btn) => {
        btn.addEventListener('click', () => openEditServiceModal(Number(btn.dataset.editSrv)));
      });

      body.querySelectorAll('[data-del-srv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.delSrv);
          const removed = cmsData.serviceCategories.splice(idx, 1)[0];
          saveStore(`Removed "${removed.title}"`);
          renderTab();
        });
      });
      return;
    }

    if (activeTab === 'port-images') {
      const pData = loadPortfolioData();
      const pr = pData.profile;
      titleEl.textContent = 'Main Portfolio — Images, Logo & Animation';
      subEl.textContent = 'Choose or upload any image for your Center Hero Portrait (used in the Boot Animation), Small Logo, Middle Banner, and About section.';
      body.innerHTML = `
        <div class="panel-card">
          <h3>Visual Image &amp; Logo Studio (Applies Immediately)</h3>
          <p style="margin:0 0 14px; font-size:0.84rem; color:var(--ink-muted);">Your <strong>Center Hero Portrait</strong> is also used as the center profile image in your Google-style Boot Animation.</p>
          <div class="img-slot-grid">
            <div class="img-slot-card">
              <div class="img-slot-top">
                <img class="img-slot-preview circle" id="prevAvatar" src="${esc(resolvePortImg(pr.avatar || 'assets/ernest-portrait.jpg'))}" alt="Hero Portrait">
                <div><strong>Center Hero &amp; Boot Animation</strong><small>Main circle + boot intro image</small></div>
              </div>
              <div class="img-slot-actions">
                <label class="upload-label-btn">Upload Image<input type="file" id="ppAvatarFile" accept="image/*"></label>
                <button type="button" class="gallery-pick-btn" data-gallery-slot="avatar" data-gallery-label="Center Hero & Boot Animation">Choose from Gallery</button>
              </div>
            </div>

            <div class="img-slot-card">
              <div class="img-slot-top">
                <img class="img-slot-preview circle" id="prevLogo" src="${esc(resolvePortImg(pr.logo || 'assets/ernest-portrait.jpg'))}" alt="Small Logo">
                <div><strong>Small Logo (Navbar &amp; Footer)</strong><small>Synced to Portfolio &amp; Store</small></div>
              </div>
              <div class="img-slot-actions">
                <label class="upload-label-btn">Upload Image<input type="file" id="ppLogoFile" accept="image/*"></label>
                <button type="button" class="gallery-pick-btn" data-gallery-slot="logo" data-gallery-label="Small Logo">Choose from Gallery</button>
              </div>
            </div>

            <div class="img-slot-card">
              <div class="img-slot-top">
                <img class="img-slot-preview" id="prevBanner" src="${esc(resolvePortImg(pr.laptopBanner || 'assets/ernest-banner.jpg'))}" alt="Middle Banner">
                <div><strong>Middle Featured Banner</strong><small>Showcase laptop image</small></div>
              </div>
              <div class="img-slot-actions">
                <label class="upload-label-btn">Upload Image<input type="file" id="ppBannerFile" accept="image/*"></label>
                <button type="button" class="gallery-pick-btn" data-gallery-slot="laptopBanner" data-gallery-label="Middle Featured Banner">Choose from Gallery</button>
              </div>
            </div>

            <div class="img-slot-card">
              <div class="img-slot-top">
                <img class="img-slot-preview" id="prevAboutImg" src="${esc(resolvePortImg(pr.aboutAvatar || pr.avatar || 'assets/ernest-portrait.jpg'))}" alt="About Portrait">
                <div><strong>About Card Portrait</strong><small>About Me section photo</small></div>
              </div>
              <div class="img-slot-actions">
                <label class="upload-label-btn">Upload Image<input type="file" id="ppAboutImgFile" accept="image/*"></label>
                <button type="button" class="gallery-pick-btn" data-gallery-slot="aboutAvatar" data-gallery-label="About Card Portrait">Choose from Gallery</button>
              </div>
            </div>
          </div>
        </div>
      `;

      const slotMap = {
        logo: 'prevLogo',
        avatar: 'prevAvatar',
        laptopBanner: 'prevBanner',
        aboutAvatar: 'prevAboutImg'
      };

      function applyImageSlot(slotKey, newVal) {
        const prevId = slotMap[slotKey];
        if (prevId) document.getElementById(prevId).src = resolvePortImg(newVal);
        const cur = loadPortfolioData();
        cur.profile[slotKey] = newVal;
        if (slotKey === 'avatar') cur.profile.bootAvatar = newVal;
        savePortfolioData(cur, 'Image updated & published live!');
        if (slotKey === 'logo') {
          cmsData.settings.storeLogo = resolvePortImg(newVal);
          CMS.saveStoreCMS(cmsData);
        }
        if (slotKey === 'avatar') {
          cmsData.settings.bootAvatar = resolvePortImg(newVal);
          CMS.saveStoreCMS(cmsData);
        }
      }

      function bindFileSlot(fileId, slotKey) {
        const fEl = document.getElementById(fileId);
        if (!fEl) return;
        fEl.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const maxDim = slotKey === 'logo' ? 320 : 960;
          compressImageFile(file, maxDim, (dataUrl) => applyImageSlot(slotKey, dataUrl));
        });
      }
      bindFileSlot('ppLogoFile', 'logo');
      bindFileSlot('ppAvatarFile', 'avatar');
      bindFileSlot('ppBannerFile', 'laptopBanner');
      bindFileSlot('ppAboutImgFile', 'aboutAvatar');

      body.querySelectorAll('[data-gallery-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const slotKey = btn.dataset.gallerySlot;
          const label = btn.dataset.galleryLabel;
          openAssetGalleryPicker(label, (chosenPath) => applyImageSlot(slotKey, chosenPath));
        });
      });
      return;
    }

    if (activeTab === 'portfolio') {
      const pData = loadPortfolioData();
      const pr = pData.profile;
      const stats = Array.isArray(pr.stats) && pr.stats.length >= 3 ? pr.stats : getDefaultPortfolioData().profile.stats;
      titleEl.textContent = 'Main Portfolio — Text, Bio, Stats & Reviews';
      subEl.textContent = 'Edit all text, contact details, stats, and testimonials on your Main Portfolio.';
      body.innerHTML = `
        <div class="panel-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <div>
              <h3 style="margin-bottom:4px;">Sync E-Commerce Store &rarr; Main Portfolio</h3>
              <p style="margin:0; font-size:0.84rem; color:var(--ink-muted);">Copy your store designs, services, brand name, and logo onto your Main Portfolio.</p>
            </div>
            <button type="button" class="btn-lime" id="syncPortBtn">Sync Store to Portfolio Now</button>
          </div>
        </div>

        <div class="panel-card">
          <h3>Brand Name, Animated Skills, Bio &amp; Stats</h3>
          <form id="portProfileForm" class="form-grid">
            <div class="field"><label>Company Name (Top Navbar)</label><input id="ppCompanyName" value="${esc(pr.companyName || pr.name || 'Ernesto Connect')}" placeholder="e.g. Ernesto Connect"></div>
            <div class="field"><label>Owner Name (Bold Below Portrait)</label><input id="ppName" value="${esc(pr.ownerName || 'Ernest Boakye')}" placeholder="e.g. Ernest Boakye"></div>
            <div class="field"><label>Footer / Socials Section Name (can be different)</label><input id="ppFooterName" value="${esc(pr.footerName || pr.companyName || 'Ernesto Connect')}" placeholder="e.g. Ernesto Connect"></div>
            <div class="field"><label>Availability Badge</label><input id="ppAvail" value="${esc(pr.availText || 'Available Remotely')}"></div>
            <div class="field full-col"><label>Location Line</label><input id="ppLoc" value="${esc(pr.location)}"></div>
            <div class="field full-col"><label>Animated Hero Skills (comma-separated, shown below your portrait)</label><input id="ppSkills" value="${esc(Array.isArray(pr.skills) ? pr.skills.join(', ') : (pr.skills || 'Graphic Designer, Content Creator, Technical IT Specialist, Virtual Assistant'))}"></div>
            <div class="field"><label>Role Line (About Card)</label><input id="ppRole" value="${esc(pr.roleLine || 'Designer • Content Creator • Technical IT')}"></div>
            <div class="field"><label>Badge Subtitle</label><input id="ppBadge" value="${esc(pr.badgeSub)}"></div>
            <div class="field"><label>Hero Sticky Stat</label><input id="ppStatBadge" value="${esc(pr.statBadge || '50+ Projects')}"></div>
            <div class="field"><label>Phone / WhatsApp</label><input id="ppPhone" value="${esc(pr.phone)}"></div>
            <div class="field"><label>Email</label><input type="email" id="ppEmail" value="${esc(pr.email)}"></div>
            <div class="field full-col"><label>CV / Resume Link</label><input id="ppCv" value="${esc(pr.cvUrl)}"></div>
            <div class="field full-col"><label>Hero Intro</label><textarea id="ppHero" rows="2">${esc(pr.heroDesc)}</textarea></div>
            <div class="field full-col"><label>About Me (Paragraph 1)</label><textarea id="ppAbout1" rows="3">${esc(pr.about1)}</textarea></div>
            <div class="field full-col"><label>About Me (Paragraph 2)</label><textarea id="ppAbout2" rows="3">${esc(pr.about2)}</textarea></div>

            <div class="field"><label>Stat 1 (${esc(stats[0].label)})</label><input type="number" id="ppStat0" value="${stats[0].value}"></div>
            <div class="field"><label>Stat 2 (${esc(stats[1].label)})</label><input type="number" id="ppStat1" value="${stats[1].value}"></div>
            <div class="field"><label>Stat 3 (${esc(stats[2].label)})</label><input type="number" id="ppStat2" value="${stats[2].value}"></div>
            <div class="field" style="display:flex; align-items:flex-end;"><button type="submit" class="btn-solid full">Save &amp; Publish to Main Portfolio</button></div>
          </form>
        </div>

        <div class="panel-card">
          <h3>Portfolio Testimonials (${pData.testimonials.length})</h3>
          <form id="addTestForm" class="form-grid" style="margin-bottom:16px;">
            <div class="field"><label>Client Name *</label><input id="ntAuthor" required placeholder="e.g. Ama Serwaa"></div>
            <div class="field"><label>Client Role *</label><input id="ntRole" required placeholder="e.g. Branding Client"></div>
            <div class="field full-col"><label>Quote *</label><textarea id="ntQuote" rows="2" required placeholder="What did the client say?"></textarea></div>
            <div class="field full-col"><button type="submit" class="btn-outline">+ Add Testimonial</button></div>
          </form>
          <div class="item-list">
            ${pData.testimonials.map((t, idx) => `
              <div class="item-row" style="grid-template-columns: 1fr auto;">
                <div>
                  <h4>${esc(t.author)} <small>(${esc(t.role)})</small></h4>
                  <small>&ldquo;${esc(t.quote)}&rdquo;</small>
                </div>
                <button type="button" class="btn-danger-sm" data-del-test="${idx}">Remove</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('syncPortBtn').addEventListener('click', () => {
        const updated = syncStoreItemsToPortfolio(loadPortfolioData());
        savePortfolioData(updated, 'Synced Store designs & services to Main Portfolio!');
      });

      document.getElementById('portProfileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const cur = loadPortfolioData();
        const companyName = document.getElementById('ppCompanyName').value.trim() || 'Nesto Connect';
        const ownerName = document.getElementById('ppName').value.trim() || 'Ernest Boakye';
        cur.profile.companyName = companyName;
        cur.profile.ownerName = ownerName;
        cur.profile.name = companyName;
        cur.profile.footerName = document.getElementById('ppFooterName').value.trim() || ownerName;
        cur.profile.availText = document.getElementById('ppAvail').value.trim();
        cur.profile.skills = document.getElementById('ppSkills').value.split(',').map((x) => x.trim()).filter(Boolean);
        cur.profile.roleLine = document.getElementById('ppRole').value.trim();
        cur.profile.location = document.getElementById('ppLoc').value.trim();
        cur.profile.badgeSub = document.getElementById('ppBadge').value.trim();
        cur.profile.statBadge = document.getElementById('ppStatBadge').value.trim();
        cur.profile.phone = document.getElementById('ppPhone').value.trim();
        cur.profile.email = document.getElementById('ppEmail').value.trim();
        cur.profile.cvUrl = document.getElementById('ppCv').value.trim();
        cur.profile.heroDesc = document.getElementById('ppHero').value.trim();
        cur.profile.about1 = document.getElementById('ppAbout1').value.trim();
        cur.profile.about2 = document.getElementById('ppAbout2').value.trim();
        if (Array.isArray(cur.profile.stats) && cur.profile.stats.length >= 3) {
          cur.profile.stats[0].value = Number(document.getElementById('ppStat0').value) || 0;
          cur.profile.stats[1].value = Number(document.getElementById('ppStat1').value) || 0;
          cur.profile.stats[2].value = Number(document.getElementById('ppStat2').value) || 0;
        }
        savePortfolioData(cur, 'Main Portfolio changes published live!');
        cmsData.settings.storeName = companyName;
        CMS.saveStoreCMS(cmsData);
      });

      document.getElementById('addTestForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const cur = loadPortfolioData();
        cur.testimonials.unshift({
          id: 't-' + Date.now(),
          author: document.getElementById('ntAuthor').value.trim(),
          role: document.getElementById('ntRole').value.trim(),
          quote: document.getElementById('ntQuote').value.trim()
        });
        savePortfolioData(cur, 'Testimonial added to Mini Portfolio!');
        renderTab();
      });

      body.querySelectorAll('[data-del-test]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cur = loadPortfolioData();
          cur.testimonials.splice(Number(btn.dataset.delTest), 1);
          savePortfolioData(cur, 'Testimonial removed');
          renderTab();
        });
      });
      return;
    }

    if (activeTab === 'settings') {
      titleEl.textContent = 'E-Commerce Store — Branding, Socials & Rates';
      subEl.textContent = 'Configure your Store brand name, small logo, hero copy, social media handles, phone, and pricing rates.';
      const st = cmsData.settings;
      body.innerHTML = `
        <div class="panel-card">
          <h3>Store Small Logo &amp; Boot Animation</h3>
          <div class="img-slot-grid">
            <div class="img-slot-card">
              <div class="img-slot-top">
                <img class="img-slot-preview circle" id="prevStoreLogo" src="${esc(resolvePortImg(st.storeLogo || '../assets/ernest-portrait.jpg'))}" alt="Store Logo">
                <div><strong>Store Small Logo</strong><small>Store header &amp; footer</small></div>
              </div>
              <div class="img-slot-actions">
                <label class="upload-label-btn">Upload Logo<input type="file" id="stStoreLogoFile" accept="image/*"></label>
                <button type="button" class="gallery-pick-btn" id="stPickLogoGalleryBtn">Choose from Gallery</button>
              </div>
            </div>
          </div>
        </div>

        <div class="panel-card">
          <h3>Store Branding, Phone, Promo &amp; Currency Rates</h3>
          <form id="settingsForm" class="form-grid">
            <div class="field"><label>Store Brand Name (Header)</label><input id="stStoreName" value="${esc(st.storeName || 'Ernest Boakye')}" required></div>
            <div class="field"><label>Store Footer / Socials Name (can be different)</label><input id="stFooterName" value="${esc(st.storeFooterName || st.storeName || 'Ernest Boakye')}"></div>
            <div class="field"><label>Store Tagline</label><input id="stStoreTag" value="${esc(st.storeTagline || 'Studio Store')}" required></div>
            <div class="field"><label>Store Hero Headline (Optional override)</label><input id="stHeroTitle" value="${esc(st.storeHeroTitle || '')}" placeholder="Leave blank for default editorial headline"></div>
            <div class="field full-col"><label>Store Hero Description</label><textarea id="stHeroSub" rows="2">${esc(st.heroSub || '')}</textarea></div>
            <div class="field"><label>Phone Display</label><input id="stPhoneDisp" value="${esc(st.phoneDisplay)}" required></div>
            <div class="field"><label>WhatsApp Digits (no +)</label><input id="stPhoneRaw" value="${esc(st.phoneRaw)}" required></div>
            <div class="field"><label>Email</label><input type="email" id="stEmail" value="${esc(st.email)}" required></div>
            <div class="field"><label>Promo Code</label><input id="stPromo" value="${esc(st.promoCode)}" required></div>
            <div class="field"><label>Promo Discount (%)</label><input type="number" id="stDisc" value="${st.promoDiscountPct}" min="0" max="90" required></div>
            <div class="field"><label>Express 24h Fee (USD $)</label><input type="number" id="stExpress" value="${st.expressFeeUsd ?? 20}" min="0" required></div>
            <div class="field"><label>USD to GHS Rate</label><input type="number" step="0.1" id="stGhs" value="${st.ghsRate}" min="1" required></div>
            <div class="field" style="display:flex; align-items:flex-end;"><button type="submit" class="btn-solid full">Save Store Settings</button></div>
          </form>
        </div>

        <div class="panel-card">
          <h3>Connected Social Media Handles</h3>
          <form id="addSocialForm" class="form-grid" style="margin-bottom:16px;">
            <div class="field"><label>Platform Name *</label><input id="socName" required placeholder="e.g. LinkedIn, YouTube, X"></div>
            <div class="field"><label>Profile URL *</label><input type="url" id="socUrl" required placeholder="https://..."></div>
            <div class="field full-col"><button type="submit" class="btn-solid">+ Connect Social Handle</button></div>
          </form>
          <div class="item-list">
            ${cmsData.socials.map((s, idx) => `
              <div class="item-row" style="grid-template-columns: 1fr auto;">
                <div>
                  <h4>${esc(s.name)}</h4>
                  <small>${esc(s.url)}</small>
                </div>
                <div class="row-actions">
                  <button type="button" class="btn-outline" data-toggle-soc="${idx}">${s.active ? 'Visible' : 'Hidden'}</button>
                  <button type="button" class="btn-danger-sm" data-del-soc="${idx}">Remove</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      const applyStoreLogo = (val) => {
        const resolved = resolvePortImg(val);
        document.getElementById('prevStoreLogo').src = resolved;
        cmsData.settings.storeLogo = resolved;
        saveStore('Store logo updated!');
      };

      const stLogoFile = document.getElementById('stStoreLogoFile');
      if (stLogoFile) {
        stLogoFile.addEventListener('change', (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          compressImageFile(f, 320, applyStoreLogo);
        });
      }

      document.getElementById('stPickLogoGalleryBtn').addEventListener('click', () => {
        openAssetGalleryPicker('Store Small Logo', applyStoreLogo);
      });

      document.getElementById('settingsForm').addEventListener('submit', (e) => {
        e.preventDefault();
        cmsData.settings = {
          ...cmsData.settings,
          storeName: document.getElementById('stStoreName').value.trim() || 'Ernest Boakye',
          storeFooterName: document.getElementById('stFooterName').value.trim() || document.getElementById('stStoreName').value.trim() || 'Ernest Boakye',
          storeTagline: document.getElementById('stStoreTag').value.trim() || 'Studio Store',
          storeHeroTitle: document.getElementById('stHeroTitle').value.trim(),
          heroSub: document.getElementById('stHeroSub').value.trim(),
          phoneDisplay: document.getElementById('stPhoneDisp').value.trim(),
          phoneRaw: document.getElementById('stPhoneRaw').value.replace(/\D/g, ''),
          email: document.getElementById('stEmail').value.trim(),
          promoCode: document.getElementById('stPromo').value.trim().toUpperCase(),
          promoDiscountPct: Number(document.getElementById('stDisc').value) || 0,
          expressFeeUsd: Number(document.getElementById('stExpress').value) || 0,
          ghsRate: Number(document.getElementById('stGhs').value) || 15.5
        };
        saveStore('Store settings saved!');
      });

      document.getElementById('addSocialForm').addEventListener('submit', (e) => {
        e.preventDefault();
        cmsData.socials.push({
          id: 'soc-' + Date.now(),
          name: document.getElementById('socName').value.trim(),
          url: document.getElementById('socUrl').value.trim(),
          active: true
        });
        saveStore('Social handle connected!');
        renderTab();
      });

      body.querySelectorAll('[data-toggle-soc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.toggleSoc);
          cmsData.socials[idx].active = !cmsData.socials[idx].active;
          saveStore('Updated social visibility');
          renderTab();
        });
      });

      body.querySelectorAll('[data-del-soc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          cmsData.socials.splice(Number(btn.dataset.delSoc), 1);
          saveStore('Social handle removed');
          renderTab();
        });
      });
      return;
    }

    if (activeTab === 'security') {
      titleEl.textContent = 'System — Backup & Passcode';
      subEl.textContent = 'Export your Store configuration, reset defaults, or update your Superadmin passcode.';
      body.innerHTML = `
        <div class="panel-card">
          <h3>Change Superadmin Passcode</h3>
          <form id="passForm" class="form-grid">
            <div class="field"><label>New Superadmin Passcode</label><input type="password" id="newPassInput" required minlength="4" placeholder="Min 4 characters"></div>
            <div class="field" style="display:flex; align-items:flex-end;"><button type="submit" class="btn-solid">Change Passcode</button></div>
          </form>
        </div>

        <div class="panel-card">
          <h3>Backup &amp; Reset</h3>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn-outline" id="exportJsonBtn">Download Store Backup (.json)</button>
            <button type="button" class="btn-danger-sm" id="resetCmsBtn">Reset Store to Default</button>
          </div>
        </div>
      `;

      document.getElementById('passForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const np = document.getElementById('newPassInput').value;
        const hash = await CMS.sha256Hex(np);
        localStorage.setItem(CMS.PASS_HASH_KEY, hash);
        document.getElementById('newPassInput').value = '';
        toast('Passcode updated!');
      });

      document.getElementById('exportJsonBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(cmsData, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ernest-studio-backup.json';
        a.click();
        toast('Backup downloaded!');
      });

      document.getElementById('resetCmsBtn').addEventListener('click', () => {
        cmsData = CMS.resetStoreCMS();
        toast('Store reset to default catalog!');
        renderTab();
      });
    }
  }
})();
