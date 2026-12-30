export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectSlot {
  id: string;
  slotLabel: string;
  brandName: string;
  name: string;
  category: string;
  workCompleted: string;
  description: string;
  liveUrl: string;
  previewImageUrl: string;
  /** CSS positioning/scale class to frame pure product photography cleanly inside the browser preview window. */
  previewImageClass?: string;
  previewTheme?: 'light' | 'dark';
  highlights: string[];
  accentTint: string;
  isPlaceholder: boolean;
}

export interface ResultSlot {
  id: string;
  title: string;
  clientLabel: string;
  metricValue: string;
  metricDelta?: string;
  secondaryMetric?: string;
  metricPlaceholder: string;
  metricContext: string;
  timeframeLabel: string;
  workPerformed: string;
  screenshotUrl: string;
  evidenceCategory: string;
  featured?: boolean;
  isPlaceholder: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  benefit: string;
  deliverables?: string[];
  featured?: boolean;
  isConsultation?: boolean;
}

export const BRAND_PROFILE = {
  name: 'Damilare Faruq',
  initials: 'DF',
  roleLine: 'E-commerce Expert · Shopify Specialist · Digital Marketing Strategist',
  availability: 'Open for Shopify builds, website audits & growth partnerships',
  portraitUrl: '/assets/aistudio/Gemini_Generated_Image_52dfa769d53599dd_18f5f076.jpeg',
  portraitAlt: 'Portrait of Damilare Faruq, E-commerce Expert and Shopify Specialist',
  locationNote: 'Working remotely with e-commerce brands worldwide',
  year: new Date().getFullYear(),
};

export const CONTACT_LINKS = {
  whatsappUrl:
    'https://wa.me/2348136205544?text=Hi%20Damilare%2C%20I%27d%20like%20to%20discuss%20my%20Shopify%20store.',
  whatsappBase: 'https://wa.me/2348136205544',
  whatsappDisplay: '+234 813 620 5544',
  whatsappLabel: 'Chat With Me on WhatsApp',
  whatsappIsPlaceholder: false,
  facebookUrl: 'https://facebook.com/damilarefaruq01',
  facebookLabel: 'Connect on Facebook',
  facebookIsPlaceholder: false,
};

export const NAV_ITEMS: NavItem[] = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Projects', href: '#projects'},
  {label: 'Results', href: '#results'},
  {label: 'Services', href: '#services'},
  {label: 'Contact', href: '#contact'},
];

export const FOCUS_NICHES = [
  'Shopify Store Development',
  'Website Auditing',
  'Beauty & Skincare Brands',
  'Fashion & Apparel',
  'Organic Skincare',
  'E-commerce SEO',
  'Paid Advertising',
  'Conversion Optimization',
  'Sales Growth Strategy',
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Audit & Strategize',
    description:
      'Reviewing your store UX, site speed, SEO gaps, product pages, and ad funnels to uncover the highest-leverage revenue opportunities.',
  },
  {
    index: '02',
    title: 'Build & Optimize',
    description:
      'Designing fast, mobile-first Shopify storefronts and conversion-focused product experiences built to earn trust and reduce friction.',
  },
  {
    index: '03',
    title: 'Market & Scale',
    description:
      'Launching targeted Meta, Instagram, TikTok, and Google Ads alongside compounding SEO to bring qualified buyers back consistently.',
  },
];

export const EXPERTISE_LEDGER = [
  {
    role: 'Shopify Store Development',
    focus: 'Custom storefronts, theme setup & launch',
    stage: 'Core',
  },
  {
    role: 'Website Auditing & CRO',
    focus: 'UX, speed, checkout & funnel diagnostics',
    stage: 'Core',
  },
  {
    role: 'E-commerce SEO',
    focus: 'Technical, on-page & product page ranking',
    stage: 'Growth',
  },
  {
    role: 'Paid Ads & Campaign Management',
    focus: 'Facebook, Instagram, TikTok & Google Ads',
    stage: 'Growth',
  },
];

export const DEFAULT_PROJECTS: ProjectSlot[] = [
  {
    id: 'godly-virtue',
    slotLabel: 'Project 01',
    brandName: 'Godly Virtue',
    name: 'Fashion and Clothing Store',
    category: 'Fashion & Apparel',
    workCompleted: 'E-commerce Storefront · Visual Merchandising',
    description:
      'A refined fashion and clothing online store showcasing structured apparel collections, clean lookbook navigation, and a smooth mobile shopping flow.',
    liveUrl: 'https://www.godlyvirtue.com/',
    previewImageUrl: '/src/assets/images/preview_fashion_store_1798632812233.jpg',
    previewImageClass: 'object-cover object-[50%_20%] scale-[1.14]',
    previewTheme: 'light',
    highlights: ['Clean apparel catalog', 'Mobile-first shopping flow'],
    accentTint: '#f5f5f4',
    isPlaceholder: false,
  },
  {
    id: 'pendantify',
    slotLabel: 'Project 02',
    brandName: 'Pendantify',
    name: 'Jewelry Store',
    category: 'Jewelry & Accessories',
    workCompleted: 'Store Design · Product Presentation',
    description:
      'An elegant jewelry storefront built to present pendants, rings, and everyday pieces with strong visual clarity and trust-focused product pages.',
    liveUrl: 'https://pendantify.com/',
    previewImageUrl: '/src/assets/images/preview_jewelry_store_1798632812982.jpg',
    previewImageClass: 'object-cover object-[86%_22%] scale-[1.85]',
    previewTheme: 'light',
    highlights: ['Editorial product showcase', 'Refined neutral palette'],
    accentTint: '#f7f4ee',
    isPlaceholder: false,
  },
  {
    id: 'benks',
    slotLabel: 'Project 03',
    brandName: 'Benks',
    name: 'Gadget Store',
    category: 'Tech & Gadgets',
    workCompleted: 'Conversion Layout · Collection Structure',
    description:
      'A sleek gadget and accessories storefront designed to organize smartphone protection, chargers, and desk essentials for quick product discovery.',
    liveUrl: 'https://www.benks.com/',
    previewImageUrl: '/src/assets/images/preview_gadget_store_1798632814735.jpg',
    previewImageClass: 'object-cover object-[78%_28%] scale-[1.68]',
    previewTheme: 'dark',
    highlights: ['High-contrast tech visuals', 'Clear category navigation'],
    accentTint: '#12151a',
    isPlaceholder: false,
  },
  {
    id: 'shopmy',
    slotLabel: 'Project 04',
    brandName: 'ShopMy',
    name: 'Multipurpose Store',
    category: 'Multipurpose & Lifestyle',
    workCompleted: 'Catalog Organization · User Experience',
    description:
      'A versatile multipurpose shopping destination bringing together beauty, skincare, eyewear, homeware, and fashion finds in a clean curated layout.',
    liveUrl: 'https://shopmy.us/home',
    previewImageUrl: '/src/assets/images/preview_multipurpose_store_1798632812872.jpg',
    previewImageClass: 'object-cover object-[50%_62%] scale-[1.55]',
    previewTheme: 'light',
    highlights: ['Multi-category browsing', 'Curated product grids'],
    accentTint: '#f7f7f5',
    isPlaceholder: false,
  },
];

export const RESULT_SLOTS: ResultSlot[] = [
  {
    id: 'result-annual-sales',
    title: 'Annual Revenue & Order Growth',
    clientLabel: 'Shopify Analytics Snapshot',
    metricValue: '$467,484.6',
    metricDelta: '+513% sales',
    secondaryMetric: '5.86K orders (+333%)',
    metricPlaceholder: '$467,484.6',
    metricContext: 'Total sales and order growth captured over a 365-day Shopify reporting period.',
    timeframeLabel: 'Last 365 days',
    workPerformed:
      'Sustained year-over-year revenue expansion paired with rising order volume across the tracked Shopify dashboard.',
    screenshotUrl: '/assets/aistudio/download__2__e8f0e30a.jfif',
    evidenceCategory: 'Annual Revenue',
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'result-daily-peak',
    title: 'High-Volume Sales & Conversion Peak',
    clientLabel: 'Shopify Analytics Snapshot',
    metricValue: '$110,257.8',
    metricDelta: '+32% sales',
    secondaryMetric: '5.44% conversion rate (+36%)',
    metricPlaceholder: '$110,257.8',
    metricContext: 'Single-day revenue snapshot showing high conversion efficiency with 338 active visitors.',
    timeframeLabel: 'Yesterday snapshot',
    workPerformed:
      'Peak daily revenue alongside a 5.44% conversion rate, reflecting streamlined merchandising and checkout performance.',
    screenshotUrl:
      '/assets/aistudio/I_do_Shopify_website_design__Shopify_redesign__dropshipping_stores__Shopify_websites__e60bcf0c.jfif',
    evidenceCategory: 'Conversion & Revenue',
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'result-single-day-orders',
    title: 'Daily Sales & Order Volume',
    clientLabel: 'Shopify Analytics Snapshot',
    metricValue: '$41,088.58',
    secondaryMetric: '1.11K orders · 2.16% CVR',
    metricPlaceholder: '$41,088.58',
    metricContext: 'Single-day Shopify dashboard showing strong mid-day traffic spike and order throughput.',
    timeframeLabel: 'Today snapshot',
    workPerformed:
      'Over 1,100 orders processed in a single tracked day while holding a steady 2.16% conversion rate.',
    screenshotUrl: '/assets/aistudio/download__1__3e08d5ba.jfif',
    evidenceCategory: 'Order Volume',
    isPlaceholder: false,
  },
  {
    id: 'result-international-momentum',
    title: 'Sales & Order Acceleration',
    clientLabel: 'Shopify Analytics Snapshot',
    metricValue: '$12,732.88',
    metricDelta: '+198% sales',
    secondaryMetric: '167 orders (+221%) · 1.7% CVR',
    metricPlaceholder: '$12,732.88',
    metricContext: 'Daily dashboard snapshot capturing upward revenue trend and first international order from Australia.',
    timeframeLabel: 'Today snapshot',
    workPerformed:
      'Sharp intraday climb driving 167 orders and expanding international buyer reach.',
    screenshotUrl: '/assets/aistudio/download_47107ff6.jfif',
    evidenceCategory: 'Store Growth',
    isPlaceholder: false,
  },
  {
    id: 'result-sales-surge',
    title: 'Rapid Sales & Conversion Lift',
    clientLabel: 'Shopify Analytics Snapshot',
    metricValue: '$8,433.19',
    metricDelta: '+592% sales',
    secondaryMetric: '227 orders (+588%) · 1.93% CVR',
    metricPlaceholder: '$8,433.19',
    metricContext: 'Yesterday Shopify dashboard highlighting rapid evening sales momentum.',
    timeframeLabel: 'Yesterday snapshot',
    workPerformed:
      'Strong upward jump in both sales and order volume compared against the prior period.',
    screenshotUrl:
      '/assets/aistudio/Shopify_Sales_Tips___Winning_strategies_a1befc0d.jfif',
    evidenceCategory: 'Sales Surge',
    isPlaceholder: false,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'shopify-development',
    index: '01',
    title: 'Shopify Store Development',
    shortTitle: 'Shopify Store Development',
    description:
      'Building professional, responsive, user-friendly Shopify stores designed to provide seamless shopping experiences and support long-term growth.',
    benefit:
      'Launch with a clean, trustworthy storefront tailored for mobile shoppers and effortless order management.',
    deliverables: [
      'Custom store setup & responsive theme design',
      'Product, collection & navigation architecture',
      'Payment, shipping & essential app configuration',
    ],
    featured: true,
  },
  {
    id: 'website-auditing',
    index: '02',
    title: 'Website Auditing',
    shortTitle: 'Website Auditing',
    description:
      'A structured review of your live store covering speed, mobile usability, product page clarity, trust signals, technical SEO, and checkout friction.',
    benefit:
      'Stop guessing why visitors leave—get a clear, prioritized action plan focused on fixing conversion leaks first.',
    deliverables: [
      'UX, navigation & mobile layout review',
      'Speed, broken links & technical SEO checks',
      'Prioritized recommendations for quick wins',
    ],
  },
  {
    id: 'ecommerce-seo',
    index: '03',
    title: 'E-commerce SEO',
    shortTitle: 'E-commerce SEO',
    description:
      'Optimizing Shopify stores for search engines through technical SEO, on-page structure, keyword research, and product page optimization.',
    benefit:
      'Attract compounding organic traffic from high-intent buyers actively searching for your products.',
    deliverables: [
      'Keyword research & collection mapping',
      'Meta titles, descriptions & alt-text hygiene',
      'Internal linking & technical crawl improvements',
    ],
  },
  {
    id: 'paid-advertising',
    index: '04',
    title: 'Paid Advertising & Campaign Management',
    shortTitle: 'Paid Advertising & Campaign Management',
    description:
      'Planning, launching, managing, and optimizing performance-driven campaigns across Facebook, Instagram, TikTok, and Google Ads.',
    benefit:
      'Reach qualified audiences with structured testing and clearer reporting focused on profitable sales.',
    deliverables: [
      'Facebook & Instagram Ads',
      'TikTok Ads',
      'Google Search & Shopping Ads',
    ],
  },
  {
    id: 'store-optimization',
    index: '05',
    title: 'Store Optimization & Rebuilding',
    shortTitle: 'Store Optimization & Rebuilding',
    description:
      'Upgrading existing Shopify stores through stronger visual hierarchy, faster load times, cleaner navigation, and conversion-focused restructuring.',
    benefit:
      'Turn underperforming traffic into higher conversion rates and stronger average order value without starting from scratch.',
  },
  {
    id: 'sales-growth',
    index: '06',
    title: 'E-commerce Sales Growth',
    shortTitle: 'E-commerce Sales Growth',
    description:
      'Identifying revenue opportunities across acquisition, product merchandising, checkout completion, and customer retention.',
    benefit:
      'Build a repeatable growth roadmap connecting your storefront experience directly to measurable sales goals.',
  },
  {
    id: 'free-consultation',
    index: '07',
    title: 'Free E-commerce Consultation',
    shortTitle: 'Free E-commerce Consultation',
    description:
      'An initial discovery session to review your current store challenges, pinpoint practical opportunities, and outline next steps for growth.',
    benefit:
      'Walk away with honest, actionable guidance tailored to your business before committing to a project.',
    isConsultation: true,
  },
];

export const SERVICE_OPTIONS = SERVICES.map((service) => service.shortTitle);
