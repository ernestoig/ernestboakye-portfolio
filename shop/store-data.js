/* ==========================================================================
   Ernest Boakye Studio Store — Shared CMS Data Layer
   Shared between Storefront (shop/index.html) and Superadmin (shop/admin.html)
   ========================================================================== */

(function (global) {
  const CMS_KEY = 'eb-store-cms-v1';
  const PASS_HASH_KEY = 'eb-admin-pass-hash';
  // Matches portfolio Superadmin passcode hash
  const DEFAULT_PASS_HASH = 'cc8530f4ab298a3fbf47ff5765f63ba52b7a611b29f9cc6ae131511ba0c4e56f';

  async function sha256Hex(text) {
    const bytes = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  const DEFAULT_CMS = {
    settings: {
      storeName: 'Ernesto Connect',
      storeTagline: 'Studio Store',
      heroTitle: 'Curated Designs & Bespoke Services, Ready to Commission.',
      heroSub: 'Browse signature flyers, packaging, and brand campaigns—or book Cisco IT networking, virtual assistance, and content packages. Every request connects straight to Ernest’s phone and transitions you back to his portfolio.',
      phoneDisplay: '+233 50 183 6303',
      phoneRaw: '233501836303',
      email: 'boakyeernestkweku@gmail.com',
      promoCode: 'ERNEST10',
      promoDiscountPct: 10,
      ghsRate: 15.5,
      expressFeeUsd: 20,
      portfolioUrl: '../index.html'
    },
    socials: [
      { id: 'soc-behance', name: 'Behance', url: 'https://www.behance.net/ernestboakye5', active: true },
      { id: 'soc-ig', name: 'Instagram', url: 'https://www.instagram.com/ernestotrends?igsh=MXFvYzUyYWF0eGJ2', active: true },
      { id: 'soc-tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@ernestomyguy?_r=1&_t=ZS-9CTMWc68ziA', active: true }
    ],
    designs: [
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
    ],
    services: [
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
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStoreCMS() {
    try {
      const raw = localStorage.getItem(CMS_KEY);
      if (!raw) return clone(DEFAULT_CMS);
      const parsed = JSON.parse(raw);
      return {
        settings: { ...clone(DEFAULT_CMS.settings), ...(parsed.settings || {}) },
        socials: Array.isArray(parsed.socials) ? parsed.socials : clone(DEFAULT_CMS.socials),
        designs: Array.isArray(parsed.designs) ? parsed.designs : clone(DEFAULT_CMS.designs),
        services: Array.isArray(parsed.services) ? parsed.services : clone(DEFAULT_CMS.services)
      };
    } catch {
      return clone(DEFAULT_CMS);
    }
  }

  function saveStoreCMS(data) {
    localStorage.setItem(CMS_KEY, JSON.stringify(data));
  }

  function resetStoreCMS() {
    const fresh = clone(DEFAULT_CMS);
    saveStoreCMS(fresh);
    return fresh;
  }

  global.EBStoreCMS = {
    CMS_KEY,
    PASS_HASH_KEY,
    DEFAULT_PASS_HASH,
    DEFAULT_CMS,
    sha256Hex,
    loadStoreCMS,
    saveStoreCMS,
    resetStoreCMS,
    clone
  };
})(window);
