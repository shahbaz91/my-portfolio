// Data sourced from https://my-portfolio-22tv1544f-shahbaz18.vercel.app
// Edit this file whenever your portfolio content changes — the MCP server
// just reads from here, so you don't need to touch server.ts for updates.

export const profile = {
  name: "Shahbaz Ali",
  title: "Senior Shopware & Frontend Developer",
  tagline: "I build commerce that works.",
  summary:
    "Senior Shopware & E-commerce Developer with 8+ years of web development experience. Worked with Shopware from earlier versions through Shopware 6, collaborating remotely with German and European agencies and businesses on storefronts, custom plugins, migrations, integrations and ongoing e-commerce delivery. Strength is understanding both the technical implementation and the commercial reason behind it.",
  stats: {
    yearsExperience: "8+",
    platformExpertise: "Shopware 4–6",
    storesShowcased: "14+",
  },
  contact: {
    email: "shopshaper91@gmail.com",
    phone: "+92 347 2443419",
    whatsapp: "https://wa.me/923472443419",
    linkedin: "https://www.linkedin.com/in/shahbaz-pisces/",
    github: "https://github.com/shahbaz91",
  },
  availability: "Available for freelance projects",
};

export const services = [
  {
    name: "Shopware Development",
    description:
      "Storefronts, themes, plugins, CMS, custom business logic, updates and platform troubleshooting.",
    stack: ["Shopware 4", "Shopware 5", "Shopware 6"],
  },
  {
    name: "Migrations & Upgrades",
    description:
      "Shopware migrations, version upgrades, data-related work and getting existing stores ready for the next stage.",
    stack: ["Migration", "Updates", "Composer"],
  },
  {
    name: "Frontend Engineering",
    description:
      "Responsive, maintainable interfaces from Figma to production using Twig, SCSS and modern JavaScript.",
    stack: ["HTML", "Twig", "SCSS", "JS", "Vue"],
  },
  {
    name: "Custom Plugins",
    description:
      "Purpose-built Shopware functionality for business requirements that standard platform features cannot cover.",
    stack: ["PHP", "Shopware APIs", "Integrations"],
  },
  {
    name: "Checkout & Payments",
    description:
      "Checkout UX, payment flows, sales-channel rules and integrations around Stripe, PayPal and related services.",
    stack: ["Stripe", "PayPal", "UX"],
  },
  {
    name: "Multi-channel E-commerce",
    description:
      "Localized storefronts, language/region logic, channel-specific pages and customer journeys across markets.",
    stack: ["Sales channels", "i18n", "CMS"],
  },
];

export const projects = [
  {
    name: "GRAF DICHTUNGEN",
    category: "E-commerce · Shopware",
    description:
      "Large product-led storefront with category navigation, product merchandising, store locations, content and conversion-focused commerce sections.",
    tags: ["Shopware", "Frontend", "Custom development"],
    url: "https://www.graf-dichtungen.de/",
  },
  {
    name: "Werkbank360",
    category: "B2B · Shopware",
    description:
      "Industrial B2B storefront with product discovery, editorial merchandising and a strong technical product presentation.",
    tags: ["Shopware", "Theme", "Frontend"],
    url: "https://werkbank360.de/",
  },
  {
    name: "SantaFeTex",
    category: "B2B · Custom Commerce",
    description:
      "Corporate and e-commerce experience for teamwear and textile customization, combining product commerce with lead-generation journeys.",
    tags: ["Shopware", "UX", "Forms"],
    url: "https://santafetex.com/",
  },
  {
    name: "Xortec",
    category: "B2B · Multi-content",
    description:
      "Technology-focused storefront combining product categories, brands, service content, locations, events and editorial sections.",
    tags: ["Shopware", "CMS", "Responsive UI"],
    url: "https://xortec.de/",
  },
  {
    name: "Catalyst24",
    category: "Automotive · Shopware",
    description:
      "Automotive parts commerce with brand navigation, category merchandising and a high-volume product catalog structure.",
    tags: ["Shopware", "Catalog", "Frontend"],
    url: "https://catalyst24.de/",
  },
  {
    name: "Catalyzador",
    category: "Automotive · Localized",
    description:
      "Spanish localized storefront for automotive parts, adapted navigation, merchandising and customer-facing content.",
    tags: ["Shopware", "Localization", "Frontend"],
    url: "http://catalyzador.com/",
  },
  {
    name: "Living Zone",
    category: "Premium E-commerce",
    description:
      "Editorial premium storefront with immersive product storytelling, collections, categories and a refined visual system.",
    tags: ["Shopware", "Frontend", "Editorial UX"],
    url: "https://www.living-zone.fr/",
  },
  {
    name: "Sofortsoftware24",
    category: "Digital Commerce",
    description:
      "Software commerce storefront with promotional landing areas, brand merchandising, product grids and editorial SEO content.",
    tags: ["Shopware", "Merchandising", "SEO"],
    url: "https://www.sofortsoftware24.de/",
  },
  {
    name: "Variakeys",
    category: "Digital Products",
    description:
      "High-conversion digital products storefront with reviews, trust content, promotions, categories and editorial content.",
    tags: ["Shopware", "Conversion UX", "Content"],
    url: "https://variakeys.nl/",
  },
  {
    name: "LicenseLounge24",
    category: "Software Commerce",
    description:
      "Software-focused commerce experience with trust signals, product merchandising, FAQs, benefits and conversion content.",
    tags: ["Shopware", "Frontend", "CMS"],
    url: "https://licenselounge24.de/",
  },
  {
    name: "Caviar House",
    category: "Premium Food · Shopware",
    description:
      "Luxury food e-commerce experience with product discovery, editorial storytelling, physical locations and premium brand presentation.",
    tags: ["Shopware", "Premium UX", "Store locator"],
    url: "https://caviarhouse.com/",
  },
];

export const alsoWorkedOn = [
  { name: "PS Schuhe", url: "https://ps-schuhe.de/" },
  { name: "Dr. Brinkmann", url: "https://dr-brinkmann.com/" },
];

export const customPlugins = [
  {
    name: "Store Locator",
    client: "Caviar House",
    description:
      "Custom store-locator solution combining boutiques, restaurants and seafood bars in one location experience with map results, opening hours, contact details and category filtering.",
    tags: ["Shopware", "Google Maps", "JavaScript", "Store locations"],
    url: "https://caviarhouse.com/",
    productUrl: "https://shebi8.gumroad.com/l/shopwarestorelocator",
  },
  {
    name: "License Manager",
    client: "Variakeys / Sofortsoftware24",
    description:
      "Custom Shopware administration plugin for managing software license keys, products, limits, sales, stock levels and approval status directly inside the Shopware administration.",
    tags: ["Shopware Admin", "Plugin Development", "License Keys", "PHP"],
    urls: ["https://variakeys.nl/", "https://www.sofortsoftware24.de/"],
  },
];

export const tools = [
  "Shopware", "PHP", "JavaScript", "Vue", "React", "Twig", "SCSS",
  "HTML", "Git", "Docker", "Composer", "Figma",
];
