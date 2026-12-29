/* ==========================================================================
   EBStoreCMS — Shared LocalStorage CMS for Ernesto Connect Portfolio & Store
   Service-Category-Driven Architecture (v2)
   ========================================================================== */

(function (global) {
  const CMS_KEY = 'eb-store-cms-v3';

  const DEFAULT_CMS = {
    settings: {
      brandName: 'Ernesto Connect',
      heroName: 'Ernest Boakye',
      heroBadge: 'Accra, Ghana • Open for Freelance & Retainers',
      heroHeadline: 'I craft bold visuals, seamless networks & calm operations.',
      heroSubhead:
        'Graphic designer, Cisco-certified IT & networking specialist, and ALX-certified Virtual Assistant helping brands look unmistakable and run effortlessly.',
      heroBio:
        'From high-converting brand flyers and packaging to structured internet cabling, router setups, and executive operations — tap any service in the studio store to explore deliverables and pricing.',
      heroImage: '../assets/ernest-portrait.jpg',
      heroBannerImage: '../assets/ernest-banner.jpg',
      heroBannerCaption: 'Design • Networking • Operations',
      heroSkills: [
        'Graphic Design',
        'Networking & Cabling',
        'Virtual Assistant',
        'AI & Content Ops',
      ],
      footerBrand: 'Ernesto Connect',
      footerTagline: 'Design Studio • IT & Networking • Virtual Operations',
      footerCopyright: '© 2026 Ernestboakye • Accra, Ghana',

      storeBrand: 'Ernesto Connect',
      storeSubtitle: 'Service-Driven Studio Store',
      storeHeroBadge: 'Curated Services • Transparent Pricing • Instant Phone Link',
      storeHeroTitle: 'Pick a service. Explore every deliverable & price.',
      storeHeroSub:
        'Tap any service category below — from Graphic Design & Branding to Internet Cabling & Networking — to view available packages, customize specs, and link your request directly to +233 50 183 6303.',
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
        subtitle: 'Event flyers, product packaging, social posters & brand identity',
        description:
          'High-impact visual design crafted for events, consumer brands, luxury promos, and digital campaigns.',
        image: '../assets/service-design.jpg',
      },
      {
        id: 'networking',
        slug: 'networking',
        title: 'Networking, CCTV & Technical IT',
        badge: 'Cisco & Technician',
        subtitle: 'CCTV & safety equipment installation, internet cabling, router & switch setup, hardware & OS support',
        description:
          'On-site CCTV & safety equipment installation, structured LAN cabling, Cisco router & switch configuration, Wi-Fi optimization, and hardware diagnostics.',
        image: '../assets/service-networking.jpg',
      },
      {
        id: 'va',
        slug: 'va',
        title: 'Virtual Assistant & Ops',
        badge: 'ALX Certified',
        subtitle: 'Inbox & calendar management, client onboarding, research & admin workflows',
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
        sku: 'DES-001',
        title: 'Red Cups Night Event Flyer',
        subtitle: 'Nightlife, Concert & Club Promo Poster',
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
        id: 'des-rex-perfume',
        serviceId: 'design',
        sku: 'DES-002',
        title: 'Rex Luxury Perfumes Campaign',
        subtitle: 'E-Commerce Product & Fragrance Ad Design',
        description:
          'Editorial luxury product showcase designed to highlight bottle details, brand voice, and direct-to-WhatsApp CTA.',
        image: '../assets/drive/design-11.png',
        basePrice: 55,
        rating: 5.0,
        reviews: 28,
        tiers: [
          { name: 'Single Hero Ad Graphic', delta: 0 },
          { name: '3-Slide Carousel Campaign', delta: 35 },
          { name: 'Full Product Launch Suite', delta: 75 },
        ],
      },
      {
        id: 'des-name12-juice',
        serviceId: 'design',
        sku: 'DES-003',
        title: 'Name 12 Juice Packaging',
        subtitle: 'Bottle Label & Flavor Lineup Design',
        description:
          'Clean, vibrant beverage label system with ingredient callouts, flavor color-coding, and print-ready die-line exports.',
        image: '../assets/drive/design-06.png',
        basePrice: 75,
        rating: 4.9,
        reviews: 21,
        tiers: [
          { name: '1 Flavor Label Design', delta: 0 },
          { name: '3-Flavor Lineup Pack', delta: 45 },
          { name: 'Full Packaging + 3D Mockups', delta: 90 },
        ],
      },
      {
        id: 'des-esto-editorial',
        serviceId: 'design',
        sku: 'DES-004',
        title: 'ESTO Bold Editorial Poster',
        subtitle: 'Personal Brand & Creative Direction Graphic',
        description:
          'Gen-Z editorial poster combining oversized layered typography, subject cut-out depth, and crisp brand callouts.',
        image: '../assets/drive/design-02.png',
        basePrice: 60,
        rating: 4.9,
        reviews: 19,
        tiers: [
          { name: 'Single Editorial Poster', delta: 0 },
          { name: 'Poster + Social Banner Set', delta: 30 },
          { name: 'Full Personal Brand Kit', delta: 70 },
        ],
      },
      {
        id: 'des-sportshow',
        serviceId: 'design',
        sku: 'DES-005',
        title: 'Sportshow MVP Matchday Poster',
        subtitle: 'Sports Highlights & Player Spotlight Graphic',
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
        sku: 'DES-006',
        title: 'Corporate Recruitment Flyer',
        subtitle: 'Hiring & Job Announcement Poster',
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
        sku: 'DES-007',
        title: 'Grow & Gardening Service Flyer',
        subtitle: 'Agri-Business & Local Service Promo',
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
        id: 'des-sisi-pop',
        serviceId: 'design',
        sku: 'DES-008',
        title: 'Sisi Pop Brand Identity',
        subtitle: 'Logo, Color System & Social Kit',
        description:
          'Playful yet sharp visual identity package including primary logo, secondary mark, color palette, and social launch templates.',
        image: '../assets/sisi-pop.jpg',
        basePrice: 95,
        rating: 5.0,
        reviews: 27,
        tiers: [
          { name: 'Core Logo + Palette', delta: 0 },
          { name: 'Brand Identity + 5 Templates', delta: 50 },
          { name: 'Complete Brand Guidelines', delta: 110 },
        ],
      },

      // ── 2. NETWORKING, CCTV & TECHNICAL IT ──
      {
        id: 'net-cctv-safety',
        serviceId: 'networking',
        sku: 'TEC-001',
        title: 'Technician: CCTV & Safety Equipment',
        subtitle: 'CCTV cameras, alarms & safety gear installation (₵1,500)',
        description:
          'Complete on-site technician installation of CCTV security cameras, DVR/NVR recording, remote mobile viewing setup, and home or workplace safety equipment.',
        image: '../assets/service-networking.jpg',
        basePrice: 96.77,
        rating: 5.0,
        reviews: 29,
        tiers: [
          { name: 'Standard CCTV & Safety Installation (₵1,500)', delta: 0 },
          { name: 'Multi-Camera + Remote App & Cabling', delta: 48.39 },
          { name: 'Full Commercial Security & Safety Suite', delta: 116.13 },
        ],
      },
      {
        id: 'net-cabling',
        serviceId: 'networking',
        sku: 'NET-001',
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
        id: 'net-router-wifi',
        serviceId: 'networking',
        sku: 'NET-002',
        title: 'Router, Switch & Mesh Wi-Fi',
        subtitle: 'Cisco Configuration, VLANs & Dead-Zone Fix',
        description:
          'End-to-end router and switch setup, guest Wi-Fi isolation, bandwidth prioritization, and mesh access-point placement for zero drop-offs.',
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
        id: 'net-hardware-os',
        serviceId: 'networking',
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

      // ── 3. VIRTUAL ASSISTANT & EXECUTIVE OPS ──
      {
        id: 'va-inbox-calendar',
        serviceId: 'va',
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

      // ── 4. CONTENT CREATION & AI WORKFLOWS ──
      {
        id: 'con-social-pack',
        serviceId: 'content',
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
        id: 'con-ai-workflows',
        serviceId: 'content',
        sku: 'CON-002',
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
      {
        id: 'con-campaign-copy',
        serviceId: 'content',
        sku: 'CON-003',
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
