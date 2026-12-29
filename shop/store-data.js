/* ==========================================================================
   EBStoreCMS — Shared LocalStorage CMS for Ernesto Connect Portfolio & Store
   Service-Category-Driven Architecture with Sub-Categories (v4)
   ========================================================================== */

(function (global) {
  const CMS_KEY = 'eb-store-cms-v4';

  const DEFAULT_CMS = {
    settings: {
      brandName: 'Ernesto Connect',
      heroName: 'Ernest Boakye',
      heroBadge: 'Accra, Ghana • Open for Freelance & Retainers',
      heroHeadline: 'I craft bold visuals, seamless networks & calm operations.',
      heroSubhead:
        'Graphic designer, Cisco-certified IT & networking specialist, CCTV & fire safety technician, and ALX-certified Virtual Assistant.',
      heroBio:
        'From high-converting brand flyers, banners, and logos to Cisco routing, internet cabling, CCTV & fire safety installation, and executive operations — tap any service to explore categorized deliverables and pricing.',
      heroImage: '../assets/ernest-portrait.jpg',
      heroBannerImage: '../assets/ernest-banner.jpg',
      heroBannerCaption: 'Design • Networking • CCTV & Safety • VA',
      heroSkills: [
        'Graphic Design',
        'Cisco Networking',
        'CCTV & Fire Safety',
        'Virtual Assistant',
      ],
      footerBrand: 'Ernesto Connect',
      footerTagline: 'Design Studio • Cisco IT • CCTV & Fire Safety • Virtual Ops',
      footerCopyright: '© 2026 Ernestboakye • Accra, Ghana',

      storeBrand: 'Ernesto Connect',
      storeSubtitle: 'Service-Driven Studio Store',
      storeHeroBadge: 'Categorized Services • Transparent Pricing • Instant Invoice',
      storeHeroTitle: 'Pick a service. Explore categorized items & prices.',
      storeHeroSub:
        'Tap any service category below — Graphic Design (Flyers, Banners, Logos), Networking (Cisco Routing & Cabling), CCTV & Fire Safety Installation, Virtual Assistant, or Content & AI — to view categorized deliverables and generate an official WhatsApp invoice.',
      promoRibbon:
        'NEW: Use code ERNEST10 for 10% off your first service bundle • Direct WhatsApp & Phone Link: +233 50 183 6303',
      promoCode: 'ERNEST10',
      promoDiscountPct: 10,
      phone: '+233 50 183 6303',
      whatsappNumber: '233501836303',
      email: 'ernestboakye080@gmail.com',
      location: 'Accra, Ghana',
      ghsRate: 15.5,
      portfolioUrl: '../index.html',
      adminPassHash: '',
    },

    socials: [
      { name: 'LinkedIn', url: 'https://www.linkedin.com', active: true },
      { name: 'Instagram', url: 'https://www.instagram.com', active: true },
      { name: 'Behance', url: 'https://www.behance.net', active: true },
      { name: 'GitHub', url: 'https://github.com/ernestoig', active: true },
    ],

    serviceCategories: [
      {
        id: 'design',
        slug: 'design',
        title: 'Graphic Design & Branding',
        badge: 'Creative Studio',
        subtitle: 'Flyers & event posters, banners, logos, packaging & brand identity',
        description:
          'Professionally categorized visual design: Flyers & Event Posters, Product Packaging & Ads, and Logos & Brand Identity.',
        image: '../assets/service-design.jpg',
      },
      {
        id: 'networking',
        slug: 'networking',
        title: 'Networking & Technical IT',
        badge: 'Cisco & Systems',
        subtitle: 'Cisco routing & switching, internet cabling, Wi-Fi, hardware & cybersecurity',
        description:
          'Enterprise-grade Cisco routing & switching, structured LAN/Ethernet cabling, office Wi-Fi, hardware/OS tune-ups, and network security.',
        image: '../assets/service-networking.jpg',
      },
      {
        id: 'cctv-safety',
        slug: 'cctv-safety',
        title: 'CCTV & Fire Safety Technician',
        badge: 'Cameras & Fire Safety',
        subtitle: 'CCTV camera systems, fire extinguishers, smoke alarms & safety equipment',
        description:
          'Dedicated technician installation for HD/IP CCTV surveillance cameras, mobile viewing, fire extinguishers, smoke detectors, and workplace safety gear.',
        image: '../assets/service-cctv-safety.jpg',
      },
      {
        id: 'va',
        slug: 'va',
        title: 'Virtual Assistant & Ops',
        badge: 'ALX Certified',
        subtitle: 'Inbox & calendar ops, client onboarding, CRM & executive reporting',
        description:
          'Structured executive support, CRM & Notion workspace setup, scheduling, and research briefs that keep founders focused.',
        image: '../assets/service-va.jpg',
      },
      {
        id: 'content',
        slug: 'content',
        title: 'Content Creation & AI',
        badge: 'AI & Copy',
        subtitle: 'Social media content packs, campaign copy & AI productivity workflows',
        description:
          'Campaign copywriting, social content calendars, and practical AI workflow setups tailored for modern businesses.',
        image: '../assets/drive/design-02.png',
      },
    ],

    catalogItems: [
      // ── 1. GRAPHIC DESIGN & BRANDING ──
      {
        id: 'des-red-cups',
        serviceId: 'design',
        subCategory: 'Flyers & Event Posters',
        sku: 'DES-001',
        title: 'Red Cups Night Event Flyer',
        subtitle: 'Nightlife, Concert & Club Promo Flyer',
        description:
          'Bold, high-contrast event flyer with custom typography, talent spotlight, ticket pricing badge, and social-ready export.',
        image: '../assets/drive/red-cups-night.png',
        basePrice: 45,
        rating: 4.9,
        reviews: 34,
        tiers: [
          { name: 'Standard Flyer (PNG + PDF)', delta: 0 },
          { name: 'Print + IG Story + Square Pack', delta: 25 },
          { name: 'Full Event Kit + Editable Source', delta: 55 },
        ],
      },
      {
        id: 'des-sportshow',
        serviceId: 'design',
        subCategory: 'Flyers & Event Posters',
        sku: 'DES-002',
        title: 'Sportshow MVP Matchday Poster',
        subtitle: 'Sports Highlights & Player Spotlight Flyer',
        description:
          'Dynamic sports poster featuring player cutout, sponsor strip, and bold matchday typography for clubs and leagues.',
        image: '../assets/drive/design-04.png',
        basePrice: 50,
        rating: 4.8,
        reviews: 16,
        tiers: [
          { name: 'Single Matchday Graphic', delta: 0 },
          { name: 'Reusable Club Template', delta: 40 },
          { name: 'Full Season Media Pack', delta: 85 },
        ],
      },
      {
        id: 'des-hiring-flyer',
        serviceId: 'design',
        subCategory: 'Flyers & Event Posters',
        sku: 'DES-003',
        title: 'Corporate Recruitment Flyer',
        subtitle: 'Hiring & Job Announcement Flyer',
        description:
          'Structured hiring flyer with clear role bullets, requirements, and application contact bar for businesses and schools.',
        image: '../assets/drive/design-05.png',
        basePrice: 45,
        rating: 4.9,
        reviews: 22,
        tiers: [
          { name: 'Single Hiring Poster', delta: 0 },
          { name: 'Poster + LinkedIn Banner', delta: 25 },
          { name: 'Editable Canva/PSD Template', delta: 50 },
        ],
      },
      {
        id: 'des-grow-gardening',
        serviceId: 'design',
        subCategory: 'Flyers & Event Posters',
        sku: 'DES-004',
        title: 'Grow & Gardening Service Flyer',
        subtitle: 'Agri-Business & Local Service Flyer',
        description:
          'Fresh, trust-building service flyer with circular photo collage, clear value proposition, and contact strip.',
        image: '../assets/drive/design-03.png',
        basePrice: 40,
        rating: 4.8,
        reviews: 15,
        tiers: [
          { name: 'Standard Digital Flyer', delta: 0 },
          { name: 'Print-Ready A4 + Social', delta: 25 },
          { name: 'Service Brochure (4-Page)', delta: 65 },
        ],
      },
      {
        id: 'des-rex-perfume',
        serviceId: 'design',
        subCategory: 'Banners & Product Ads',
        sku: 'DES-005',
        title: 'Rex Luxury Perfumes Banner & Ad',
        subtitle: 'E-Commerce Product Banner & Fragrance Ad',
        description:
          'Editorial luxury product showcase designed to highlight bottle details, brand voice, and direct-to-WhatsApp CTA.',
        image: '../assets/drive/design-11.png',
        basePrice: 55,
        rating: 5.0,
        reviews: 28,
        tiers: [
          { name: 'Single Hero Banner / Ad', delta: 0 },
          { name: '3-Slide Carousel Campaign', delta: 35 },
          { name: 'Full Product Launch Suite', delta: 75 },
        ],
      },
      {
        id: 'des-name12-juice',
        serviceId: 'design',
        subCategory: 'Banners & Product Ads',
        sku: 'DES-006',
        title: 'Name 12 Juice Packaging & Banner',
        subtitle: 'Bottle Label, Roll-Up Banner & Flavor Lineup',
        description:
          'Clean, vibrant beverage label and banner system with ingredient callouts, flavor color-coding, and print-ready exports.',
        image: '../assets/drive/design-06.png',
        basePrice: 75,
        rating: 4.9,
        reviews: 21,
        tiers: [
          { name: '1 Flavor Label / Banner', delta: 0 },
          { name: '3-Flavor Lineup Pack', delta: 45 },
          { name: 'Full Packaging + 3D Mockups', delta: 90 },
        ],
      },
      {
        id: 'des-sisi-pop',
        serviceId: 'design',
        subCategory: 'Logos & Brand Identity',
        sku: 'DES-007',
        title: 'Sisi Pop Logo & Brand Identity',
        subtitle: 'Custom Logo, Color System & Social Kit',
        description:
          'Playful yet sharp visual identity package including primary logo, secondary mark, color palette, and social launch templates.',
        image: '../assets/sisi-pop.jpg',
        basePrice: 95,
        rating: 5.0,
        reviews: 27,
        tiers: [
          { name: 'Core Logo + Color Palette', delta: 0 },
          { name: 'Logo + 5 Brand Templates', delta: 50 },
          { name: 'Complete Brand Guidelines', delta: 110 },
        ],
      },
      {
        id: 'des-esto-editorial',
        serviceId: 'design',
        subCategory: 'Logos & Brand Identity',
        sku: 'DES-008',
        title: 'ESTO Personal Brand & Logo Kit',
        subtitle: 'Personal Brand Direction & Signature Graphics',
        description:
          'Gen-Z editorial brand kit combining custom wordmark/logo styling, layered typography, and crisp social banners.',
        image: '../assets/drive/design-02.png',
        basePrice: 60,
        rating: 4.9,
        reviews: 19,
        tiers: [
          { name: 'Signature Editorial Graphic', delta: 0 },
          { name: 'Logo Mark + Social Banners', delta: 30 },
          { name: 'Full Personal Brand Kit', delta: 70 },
        ],
      },

      // ── 2. NETWORKING & TECHNICAL IT ──
      {
        id: 'net-router-wifi',
        serviceId: 'networking',
        subCategory: 'Cisco Routing & Switching',
        sku: 'NET-001',
        title: 'Cisco Router, Switch & Mesh Wi-Fi',
        subtitle: 'Cisco Configuration, VLANs & Dead-Zone Fix',
        description:
          'End-to-end Cisco router and switch setup, VLAN segmentation, guest Wi-Fi isolation, bandwidth prioritization, and mesh access-point placement.',
        image: '../assets/service-networking.jpg',
        basePrice: 95,
        rating: 4.9,
        reviews: 19,
        tiers: [
          { name: 'Home / Studio Router & Wi-Fi Tune', delta: 0 },
          { name: 'Managed Switch + Multi-AP Mesh', delta: 65 },
          { name: 'Multi-VLAN Office Network Setup', delta: 145 },
        ],
      },
      {
        id: 'net-cabling',
        serviceId: 'networking',
        subCategory: 'Internet & LAN Cabling',
        sku: 'NET-002',
        title: 'Internet & LAN Cabling Setup',
        subtitle: 'Cat6 Ethernet Drops, Patch Panels & Testing',
        description:
          'Clean, structured internet cabling for homes, studios, and offices — including RJ45 termination, trunking, and line speed verification.',
        image: '../assets/service-networking.jpg',
        basePrice: 85,
        rating: 5.0,
        reviews: 24,
        tiers: [
          { name: '1–4 Ethernet Drops (Labor & Termination)', delta: 0 },
          { name: '5–10 Drops + Patch Panel Setup', delta: 75 },
          { name: 'Full Office Cabling & Labeling', delta: 165 },
        ],
      },
      {
        id: 'net-hardware-os',
        serviceId: 'networking',
        subCategory: 'Hardware, OS & Cybersecurity',
        sku: 'NET-003',
        title: 'Computer Hardware & OS Support',
        subtitle: 'Diagnostics, SSD/RAM Upgrades & OS Install',
        description:
          'Fast troubleshooting for slow or failing workstations, clean Windows/Linux OS installation, driver tuning, and hardware upgrade advice.',
        image: '../assets/service-networking.jpg',
        basePrice: 65,
        rating: 4.9,
        reviews: 31,
        tiers: [
          { name: 'Single PC/Laptop Tune-Up & OS', delta: 0 },
          { name: 'Workstation + Backup & Software', delta: 35 },
          { name: 'Small Team (Up to 5 Devices)', delta: 115 },
        ],
      },
      {
        id: 'net-cyber-audit',
        serviceId: 'networking',
        subCategory: 'Hardware, OS & Cybersecurity',
        sku: 'NET-004',
        title: 'Cybersecurity & Network Audit',
        subtitle: 'Firewall Hardening & Endpoint Protection',
        description:
          'Practical security review of your office or studio network: router firewall rules, WPA3/Wi-Fi hardening, DNS filtering, and backup hygiene.',
        image: '../assets/service-networking.jpg',
        basePrice: 110,
        rating: 5.0,
        reviews: 14,
        tiers: [
          { name: 'Network & Wi-Fi Security Audit', delta: 0 },
          { name: 'Audit + Firewall & DNS Hardening', delta: 55 },
          { name: 'Full Office Security & Staff Checklist', delta: 120 },
        ],
      },

      // ── 3. CCTV & FIRE SAFETY TECHNICIAN ──
      {
        id: 'sec-cctv-install',
        serviceId: 'cctv-safety',
        subCategory: 'CCTV Camera Installation',
        sku: 'SEC-001',
        title: 'CCTV Camera & DVR/NVR Installation',
        subtitle: 'HD/IP Surveillance, Cabling & Phone Viewing (₵1,500)',
        description:
          'Professional technician installation of indoor/outdoor CCTV cameras, DVR/NVR recording setup, clean cabling, and live smartphone viewing.',
        image: '../assets/service-cctv-safety.jpg',
        basePrice: 96.77,
        rating: 5.0,
        reviews: 29,
        tiers: [
          { name: 'Standard CCTV Installation (₵1,500)', delta: 0 },
          { name: '4–8 Camera Pro Setup + Mobile App', delta: 48.39 },
          { name: 'Commercial Multi-Zone Surveillance', delta: 116.13 },
        ],
      },
      {
        id: 'sec-fire-safety',
        serviceId: 'cctv-safety',
        subCategory: 'Fire Safety Equipment Installation',
        sku: 'SEC-002',
        title: 'Fire Extinguisher & Safety Equipment',
        subtitle: 'Extinguisher Mounting, Smoke Alarms & Signage (₵1,500)',
        description:
          'Certified installation of fire extinguishers, smoke/heat detectors, fire blankets, and emergency exit signage for homes, shops, and offices.',
        image: '../assets/service-cctv-safety.jpg',
        basePrice: 96.77,
        rating: 5.0,
        reviews: 21,
        tiers: [
          { name: 'Standard Fire Safety Setup (₵1,500)', delta: 0 },
          { name: 'Multi-Room Alarms & Extinguishers', delta: 48.39 },
          { name: 'Full Office Fire Compliance Pack', delta: 116.13 },
        ],
      },
      {
        id: 'sec-cctv-fire-bundle',
        serviceId: 'cctv-safety',
        subCategory: 'Combined Security & Safety Bundles',
        sku: 'SEC-003',
        title: 'Complete CCTV + Fire Safety Bundle',
        subtitle: 'Full Camera Surveillance & Fire Protection Setup',
        description:
          'All-in-one technician visit combining CCTV camera installation, DVR/NVR mobile access, fire extinguishers, and smoke alarm setup.',
        image: '../assets/service-cctv-safety.jpg',
        basePrice: 170.97,
        rating: 5.0,
        reviews: 18,
        tiers: [
          { name: 'Home / Shop Combined Bundle (₵2,650)', delta: 0 },
          { name: 'Medium Office Security & Fire Pack', delta: 64.52 },
          { name: 'Enterprise Site-Wide Protection', delta: 145.16 },
        ],
      },

      // ── 4. VIRTUAL ASSISTANT & EXECUTIVE OPS ──
      {
        id: 'va-inbox-calendar',
        serviceId: 'va',
        subCategory: 'Executive Support',
        sku: 'VA-001',
        title: 'Inbox & Calendar Operations',
        subtitle: 'Email Triage, Scheduling & Daily Briefs',
        description:
          'Stay on top of client messages, meeting bookings, time-zone coordination, and daily priority summaries without living in your inbox.',
        image: '../assets/service-va.jpg',
        basePrice: 120,
        rating: 5.0,
        reviews: 22,
        tiers: [
          { name: '1-Week Sprint (10 hrs)', delta: 0 },
          { name: 'Bi-Weekly Retainer (20 hrs)', delta: 100 },
          { name: 'Monthly Executive Ops (40 hrs)', delta: 240 },
        ],
      },
      {
        id: 'va-client-onboarding',
        serviceId: 'va',
        subCategory: 'CRM & Client Systems',
        sku: 'VA-002',
        title: 'Client Onboarding & CRM Setup',
        subtitle: 'Intake Forms, Notion & Google Drive Systems',
        description:
          'Organize your client pipeline with clean Google Drive folders, automated intake forms, and structured follow-up trackers.',
        image: '../assets/service-va.jpg',
        basePrice: 140,
        rating: 4.9,
        reviews: 17,
        tiers: [
          { name: 'Workspace & Drive Cleanup', delta: 0 },
          { name: 'Full Notion / CRM Pipeline Build', delta: 80 },
          { name: 'CRM + Ongoing Weekly Admin', delta: 175 },
        ],
      },
      {
        id: 'va-research-reports',
        serviceId: 'va',
        subCategory: 'Research & Reporting',
        sku: 'VA-003',
        title: 'Research & Executive Reporting',
        subtitle: 'Competitor Briefs, Data Entry & Slides',
        description:
          'Clean spreadsheet formatting, vendor/market research, and presentation-ready Google Slides or Docs summaries.',
        image: '../assets/service-va.jpg',
        basePrice: 95,
        rating: 4.9,
        reviews: 15,
        tiers: [
          { name: 'Single Research Brief / Deck', delta: 0 },
          { name: '3-Report Market Pack', delta: 65 },
          { name: 'Monthly Research Support', delta: 150 },
        ],
      },

      // ── 5. CONTENT CREATION & AI WORKFLOWS ──
      {
        id: 'con-social-pack',
        serviceId: 'content',
        subCategory: 'Social Media & Copy',
        sku: 'CON-001',
        title: 'Social Media Content Pack',
        subtitle: 'Captions, Content Calendar & Visual Direction',
        description:
          'Cohesive 30-day social media plan with scroll-stopping hooks, brand-aligned captions, and hashtag sets ready to publish.',
        image: '../assets/drive/design-02.png',
        basePrice: 90,
        rating: 4.9,
        reviews: 18,
        tiers: [
          { name: '10 Posts Copy + Calendar', delta: 0 },
          { name: '10 Posts Copy + Matching Flyers', delta: 75 },
          { name: 'Full 30-Day Content Engine', delta: 160 },
        ],
      },
      {
        id: 'con-campaign-copy',
        serviceId: 'content',
        subCategory: 'Social Media & Copy',
        sku: 'CON-002',
        title: 'Brand Story & Campaign Copy',
        subtitle: 'Launch Headlines, Bios & Product Descriptions',
        description:
          'Sharp, persuasive copy for websites, product launches, WhatsApp broadcasts, and founder bios that sound unmistakably yours.',
        image: '../assets/drive/design-11.png',
        basePrice: 70,
        rating: 4.9,
        reviews: 16,
        tiers: [
          { name: 'Product / Bio Copy Pack', delta: 0 },
          { name: 'Full Landing Page Copy', delta: 55 },
          { name: 'Launch Copy + Email Sequence', delta: 115 },
        ],
      },
      {
        id: 'con-ai-workflows',
        serviceId: 'content',
        subCategory: 'AI Productivity Workflows',
        sku: 'CON-003',
        title: 'AI Productivity & Prompt Setup',
        subtitle: 'Custom AI Workflows & Team Playbooks',
        description:
          'Practical AI Career Essentials-backed workflows for customer replies, content drafting, and daily admin automation.',
        image: '../assets/drive/design-01.png',
        basePrice: 80,
        rating: 5.0,
        reviews: 13,
        tiers: [
          { name: 'Custom Prompt Playbook', delta: 0 },
          { name: 'Playbook + 1-on-1 Team Walkthrough', delta: 45 },
          { name: 'Full Business AI Workflow Kit', delta: 110 },
        ],
      },
    ],
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStoreCMS() {
    try {
      const raw = global.localStorage.getItem(CMS_KEY);
      if (!raw) return deepClone(DEFAULT_CMS);
      const parsed = JSON.parse(raw);
      return {
        settings: Object.assign({}, DEFAULT_CMS.settings, parsed.settings || {}),
        socials:
          Array.isArray(parsed.socials) && parsed.socials.length
            ? parsed.socials
            : deepClone(DEFAULT_CMS.socials),
        serviceCategories:
          Array.isArray(parsed.serviceCategories) && parsed.serviceCategories.length
            ? parsed.serviceCategories
            : deepClone(DEFAULT_CMS.serviceCategories),
        catalogItems:
          Array.isArray(parsed.catalogItems) && parsed.catalogItems.length
            ? parsed.catalogItems
            : deepClone(DEFAULT_CMS.catalogItems),
      };
    } catch (_) {
      return deepClone(DEFAULT_CMS);
    }
  }

  function saveStoreCMS(data) {
    global.localStorage.setItem(CMS_KEY, JSON.stringify(data));
  }

  function resetStoreCMS() {
    const fresh = deepClone(DEFAULT_CMS);
    saveStoreCMS(fresh);
    return fresh;
  }

  async function sha256Hex(str) {
    const buf = new TextEncoder().encode(str);
    const hashBuf = await global.crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  global.EBStoreCMS = {
    CMS_KEY,
    DEFAULT_CMS,
    loadStoreCMS,
    saveStoreCMS,
    resetStoreCMS,
    sha256Hex,
  };
})(window);
