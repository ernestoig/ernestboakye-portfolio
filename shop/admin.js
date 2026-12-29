/* ==========================================================================
   Ernest Boakye Superadmin Studio — Interactive Controller
   ========================================================================== */

(function () {
  const CMS = window.EBStoreCMS;
  const SESSION_KEY = 'eb-store-admin-unlocked';
  let cmsData = CMS.loadStoreCMS();
  let activeTab = 'overview';

  function toast(msg) {
    const el = document.getElementById('adminToast');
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

  function saveAndNotify(msg) {
    CMS.saveStoreCMS(cmsData);
    toast(msg || 'Changes saved & synced to Storefront!');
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

  document.getElementById('lockAdminBtn').addEventListener('click', lockShell);

  document.getElementById('adminThemeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('eb-theme', next);
  });

  // Tab Navigation
  document.getElementById('sbNav').addEventListener('click', (e) => {
    const btn = e.target.closest('.sb-tab');
    if (!btn) return;
    document.querySelectorAll('.sb-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeTab = btn.dataset.tab;
    renderTab();
  });

  function renderTab() {
    const titleEl = document.getElementById('panelTitle');
    const subEl = document.getElementById('panelSub');
    const body = document.getElementById('adminContent');

    if (activeTab === 'overview') {
      titleEl.textContent = 'Store Overview';
      subEl.textContent = 'Quick snapshot of your e-commerce catalog, services, and connected channels.';
      body.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-card"><small>Designs &amp; Artworks</small><strong>${cmsData.designs.length}</strong></div>
          <div class="kpi-card"><small>Services &amp; Skills</small><strong>${cmsData.services.length}</strong></div>
          <div class="kpi-card"><small>Connected Socials</small><strong>${cmsData.socials.filter((s) => s.active).length}</strong></div>
          <div class="kpi-card"><small>Active Promo</small><strong>${esc(cmsData.settings.promoCode)}</strong></div>
        </div>
        <div class="panel-card">
          <h3>Live Phone &amp; Portfolio Handoff</h3>
          <p style="margin:0 0 12px; color:var(--ink-muted);">
            All client requests are currently dispatched to <strong>${esc(cmsData.settings.phoneDisplay)}</strong> and redirected to <code>${esc(cmsData.settings.portfolioUrl)}</code>.
          </p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn-solid" onclick="document.querySelector('[data-tab=designs]').click()">Manage Designs &rarr;</button>
            <button type="button" class="btn-outline" onclick="document.querySelector('[data-tab=services]').click()">Manage Services &amp; Prices</button>
            <button type="button" class="btn-outline" onclick="document.querySelector('[data-tab=socials]').click()">Connect Socials</button>
          </div>
        </div>
      `;
      return;
    }

    if (activeTab === 'designs') {
      titleEl.textContent = 'Designs & Artworks';
      subEl.textContent = 'Update prices inline, add new artworks, or remove items from your storefront.';
      body.innerHTML = `
        <div class="panel-card">
          <h3>Add New Design / Artwork</h3>
          <form id="addDesignForm" class="form-grid">
            <div class="field"><label>Title *</label><input id="ndTitle" required placeholder="e.g. AfroTech Summit Flyer"></div>
            <div class="field"><label>Category</label>
              <select id="ndCat">
                <option value="food">Food &amp; Beverage</option>
                <option value="events">Events &amp; Faith</option>
                <option value="beauty">Beauty &amp; Lifestyle</option>
                <option value="brand">Brand &amp; Services</option>
              </select>
            </div>
            <div class="field"><label>Base Price (USD $) *</label><input type="number" id="ndPrice" required min="1" value="50"></div>
            <div class="field"><label>Subtitle *</label><input id="ndSub" required placeholder="e.g. Event &amp; digital campaign poster"></div>
            <div class="field"><label>Image URL or Upload Below</label><input id="ndImgUrl" placeholder="../assets/sisi-pop.jpg or https://..."></div>
            <div class="field"><label>Upload Image File (Optional)</label><input type="file" id="ndImgFile" accept="image/*"></div>
            <div class="field full-col"><label>Description</label><textarea id="ndDesc" rows="2" placeholder="Describe this artwork or what is included..."></textarea></div>
            <div class="field full-col"><button type="submit" class="btn-solid">+ Add Design to Store</button></div>
          </form>
        </div>

        <div class="panel-card">
          <h3>Existing Designs (${cmsData.designs.length})</h3>
          <div class="item-list" id="adminDesignsList">
            ${cmsData.designs.map((d, idx) => `
              <div class="item-row">
                <img src="${esc(d.image)}" alt="${esc(d.title)}">
                <div>
                  <h4>${esc(d.title)}</h4>
                  <small>${esc(d.categoryLabel)} &bull; ${esc(d.sku)} &bull; ${esc(d.subtitle)}</small>
                </div>
                <div class="row-actions">
                  <label style="font-size:0.75rem; font-weight:700;">$</label>
                  <input type="number" class="price-inline" value="${d.basePrice}" min="1" data-design-price="${idx}" aria-label="Price for ${esc(d.title)}">
                  <button type="button" class="btn-outline" data-save-design="${idx}">Save</button>
                  <button type="button" class="btn-danger-sm" data-del-design="${idx}">Delete</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('addDesignForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const catVal = document.getElementById('ndCat').value;
        const catLabels = {
          food: 'Food & Beverage',
          events: 'Events & Faith',
          beauty: 'Beauty & Lifestyle',
          brand: 'Brand & Services'
        };
        const fileInput = document.getElementById('ndImgFile');
        const urlVal = document.getElementById('ndImgUrl').value.trim() || '../assets/service-design.jpg';

        const finalize = (imgSrc) => {
          cmsData.designs.unshift({
            id: 'd-' + Date.now(),
            sku: `EB-DES-${String(cmsData.designs.length + 1).padStart(2, '0')}`,
            title: document.getElementById('ndTitle').value.trim(),
            category: catVal,
            categoryLabel: catLabels[catVal] || 'Brand & Services',
            subtitle: document.getElementById('ndSub').value.trim(),
            description: document.getElementById('ndDesc').value.trim() || 'Custom studio design tailored to your brand.',
            image: imgSrc,
            basePrice: Number(document.getElementById('ndPrice').value) || 45,
            rating: 5.0,
            reviews: 1,
            tiers: [
              { name: 'Standard Adaptation', mult: 1 },
              { name: 'Social Kit', mult: 1.5 },
              { name: 'Print + Source', mult: 2.2 }
            ]
          });
          saveAndNotify('New design added to your storefront!');
          renderTab();
        };

        if (fileInput.files && fileInput.files[0]) {
          const reader = new FileReader();
          reader.onload = () => finalize(reader.result);
          reader.readAsDataURL(fileInput.files[0]);
        } else {
          finalize(urlVal);
        }
      });

      body.querySelectorAll('[data-save-design]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.saveDesign);
          const input = body.querySelector(`[data-design-price="${idx}"]`);
          cmsData.designs[idx].basePrice = Math.max(1, Number(input.value) || 1);
          saveAndNotify(`Updated price for "${cmsData.designs[idx].title}"`);
        });
      });

      body.querySelectorAll('[data-del-design]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.delDesign);
          const removed = cmsData.designs.splice(idx, 1)[0];
          saveAndNotify(`Removed "${removed.title}"`);
          renderTab();
        });
      });
      return;
    }

    if (activeTab === 'services') {
      titleEl.textContent = 'Services & Skills';
      subEl.textContent = 'Manage your bookable services, skills, deliverables, and starting prices.';
      body.innerHTML = `
        <div class="panel-card">
          <h3>Add New Service / Skill</h3>
          <form id="addServiceForm" class="form-grid">
            <div class="field"><label>Service Title *</label><input id="nsTitle" required placeholder="e.g. UI/UX Website Design"></div>
            <div class="field"><label>Category Tag *</label><input id="nsTag" required placeholder="e.g. Digital Product"></div>
            <div class="field"><label>Starting Price (USD $) *</label><input type="number" id="nsPrice" required min="1" value="140"></div>
            <div class="field"><label>Image Path / URL</label><input id="nsImg" value="../assets/service-design.jpg"></div>
            <div class="field full-col"><label>Description *</label><textarea id="nsDesc" rows="2" required placeholder="What does this service deliver?"></textarea></div>
            <div class="field full-col"><label>Key Features (comma-separated)</label><input id="nsFeats" placeholder="Custom Wireframes, Responsive UI, Handoff Assets"></div>
            <div class="field full-col"><button type="submit" class="btn-solid">+ Add Service Package</button></div>
          </form>
        </div>

        <div class="panel-card">
          <h3>Active Services (${cmsData.services.length})</h3>
          <div class="item-list">
            ${cmsData.services.map((s, idx) => `
              <div class="item-row">
                <img src="${esc(s.image)}" alt="${esc(s.title)}">
                <div>
                  <h4>${esc(s.title)}</h4>
                  <small>${esc(s.categoryLabel)} &bull; ${esc(s.features.slice(0, 2).join(', '))}</small>
                </div>
                <div class="row-actions">
                  <label style="font-size:0.75rem; font-weight:700;">$</label>
                  <input type="number" class="price-inline" value="${s.basePrice}" min="1" data-srv-price="${idx}">
                  <button type="button" class="btn-outline" data-save-srv="${idx}">Save</button>
                  <button type="button" class="btn-danger-sm" data-del-srv="${idx}">Delete</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('addServiceForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const featsRaw = document.getElementById('nsFeats').value;
        const features = featsRaw.split(',').map((x) => x.trim()).filter(Boolean);
        cmsData.services.push({
          id: 'srv-' + Date.now(),
          sku: `EB-SRV-${String(cmsData.services.length + 1).padStart(2, '0')}`,
          title: document.getElementById('nsTitle').value.trim(),
          category: 'service',
          categoryLabel: document.getElementById('nsTag').value.trim(),
          subtitle: document.getElementById('nsDesc').value.trim(),
          description: document.getElementById('nsDesc').value.trim(),
          image: document.getElementById('nsImg').value.trim() || '../assets/service-design.jpg',
          basePrice: Number(document.getElementById('nsPrice').value) || 100,
          rating: 5.0,
          reviews: 1,
          features: features.length ? features : ['Tailored Consultation', 'Professional Delivery'],
          tiers: [
            { name: 'Starter', mult: 1 },
            { name: 'Pro', mult: 1.75 },
            { name: 'Enterprise', mult: 2.6 }
          ]
        });
        saveAndNotify('New service package added!');
        renderTab();
      });

      body.querySelectorAll('[data-save-srv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.saveSrv);
          const input = body.querySelector(`[data-srv-price="${idx}"]`);
          cmsData.services[idx].basePrice = Math.max(1, Number(input.value) || 1);
          saveAndNotify(`Updated "${cmsData.services[idx].title}" price`);
        });
      });

      body.querySelectorAll('[data-del-srv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.delSrv);
          const removed = cmsData.services.splice(idx, 1)[0];
          saveAndNotify(`Removed "${removed.title}"`);
          renderTab();
        });
      });
      return;
    }

    if (activeTab === 'socials') {
      titleEl.textContent = 'Social Media Handles';
      subEl.textContent = 'Connect your social media profiles so visitors can explore your work across platforms.';
      body.innerHTML = `
        <div class="panel-card">
          <h3>Connect New Social Handle</h3>
          <form id="addSocialForm" class="form-grid">
            <div class="field"><label>Platform Name *</label><input id="socName" required placeholder="e.g. LinkedIn, X / Twitter, YouTube"></div>
            <div class="field"><label>Profile URL *</label><input type="url" id="socUrl" required placeholder="https://..."></div>
            <div class="field full-col"><button type="submit" class="btn-solid">+ Connect Social Handle</button></div>
          </form>
        </div>

        <div class="panel-card">
          <h3>Connected Handles (${cmsData.socials.length})</h3>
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

      document.getElementById('addSocialForm').addEventListener('submit', (e) => {
        e.preventDefault();
        cmsData.socials.push({
          id: 'soc-' + Date.now(),
          name: document.getElementById('socName').value.trim(),
          url: document.getElementById('socUrl').value.trim(),
          active: true
        });
        saveAndNotify('Social media handle connected!');
        renderTab();
      });

      body.querySelectorAll('[data-toggle-soc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.toggleSoc);
          cmsData.socials[idx].active = !cmsData.socials[idx].active;
          saveAndNotify('Updated social visibility');
          renderTab();
        });
      });

      body.querySelectorAll('[data-del-soc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.delSoc);
          cmsData.socials.splice(idx, 1);
          saveAndNotify('Social handle removed');
          renderTab();
        });
      });
      return;
    }

    if (activeTab === 'settings') {
      titleEl.textContent = 'Store Settings & Rates';
      subEl.textContent = 'Control your phone number, email, promo code, exchange rate, and hero copy.';
      const st = cmsData.settings;
      body.innerHTML = `
        <div class="panel-card">
          <form id="settingsForm" class="form-grid">
            <div class="field"><label>Phone Display</label><input id="stPhoneDisp" value="${esc(st.phoneDisplay)}" required></div>
            <div class="field"><label>WhatsApp Digits (no +)</label><input id="stPhoneRaw" value="${esc(st.phoneRaw)}" required></div>
            <div class="field"><label>Email Address</label><input type="email" id="stEmail" value="${esc(st.email)}" required></div>
            <div class="field"><label>Portfolio Redirect URL</label><input id="stPortUrl" value="${esc(st.portfolioUrl)}" required></div>
            <div class="field"><label>Promo Code</label><input id="stPromo" value="${esc(st.promoCode)}" required></div>
            <div class="field"><label>Promo Discount (%)</label><input type="number" id="stDisc" value="${st.promoDiscountPct}" min="0" max="90" required></div>
            <div class="field"><label>USD to GHS Rate</label><input type="number" step="0.1" id="stGhs" value="${st.ghsRate}" min="1" required></div>
            <div class="field"><label>Express 24h Fee (USD $)</label><input type="number" id="stExp" value="${st.expressFeeUsd}" min="0" required></div>
            <div class="field full-col"><label>Hero Subheadline</label><textarea id="stHeroSub" rows="3">${esc(st.heroSub)}</textarea></div>
            <div class="field full-col"><button type="submit" class="btn-solid">Save Store Settings</button></div>
          </form>
        </div>
      `;

      document.getElementById('settingsForm').addEventListener('submit', (e) => {
        e.preventDefault();
        cmsData.settings = {
          ...cmsData.settings,
          phoneDisplay: document.getElementById('stPhoneDisp').value.trim(),
          phoneRaw: document.getElementById('stPhoneRaw').value.replace(/\D/g, ''),
          email: document.getElementById('stEmail').value.trim(),
          portfolioUrl: document.getElementById('stPortUrl').value.trim(),
          promoCode: document.getElementById('stPromo').value.trim().toUpperCase(),
          promoDiscountPct: Number(document.getElementById('stDisc').value) || 0,
          ghsRate: Number(document.getElementById('stGhs').value) || 15.5,
          expressFeeUsd: Number(document.getElementById('stExp').value) || 20,
          heroSub: document.getElementById('stHeroSub').value.trim()
        };
        saveAndNotify('Store settings updated!');
      });
      return;
    }

    if (activeTab === 'backup') {
      titleEl.textContent = 'Backup & Security';
      subEl.textContent = 'Export your store configuration, restore defaults, or update your Superadmin passcode.';
      body.innerHTML = `
        <div class="panel-card">
          <h3>Export / Reset Store Data</h3>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn-solid" id="exportJsonBtn">Download JSON Backup</button>
            <button type="button" class="btn-danger-sm" id="resetCmsBtn">Reset to Default Catalog</button>
          </div>
        </div>
        <div class="panel-card">
          <h3>Change Superadmin Passcode</h3>
          <form id="passForm" class="form-grid">
            <div class="field"><label>New Passcode *</label><input type="password" id="newPassInput" required minlength="4" placeholder="Enter new passcode"></div>
            <div class="field" style="display:flex; align-items:flex-end;"><button type="submit" class="btn-solid">Update Passcode</button></div>
          </form>
        </div>
      `;

      document.getElementById('exportJsonBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(cmsData, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ernest-studio-store-backup.json';
        a.click();
        toast('Backup downloaded!');
      });

      document.getElementById('resetCmsBtn').addEventListener('click', () => {
        cmsData = CMS.resetStoreCMS();
        toast('Store reset to default catalog!');
        renderTab();
      });

      document.getElementById('passForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const np = document.getElementById('newPassInput').value;
        const hash = await CMS.sha256Hex(np);
        localStorage.setItem(CMS.PASS_HASH_KEY, hash);
        document.getElementById('newPassInput').value = '';
        toast('Superadmin passcode updated!');
      });
    }
  }
})();
