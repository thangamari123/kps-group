export interface StaticBlogArticle {
  id: string;
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  featuredImageUrl: string;
  tags: string[];
  ctaLabel: string;
}

export const STATIC_BLOG_ARTICLES: StaticBlogArticle[] = [
  {
    id: 'break-bulk-vs-roro-shipping',
    slug: 'break-bulk-vs-roro-shipping',
    href: '/blogs/break-bulk-vs-roro-shipping',
    title: 'Break Bulk vs RoRo Shipping: What They Are and When to Use Each',
    excerpt:
      'Break bulk vs RoRo shipping explained: what each is, what cargo suits it, how it is handled and priced, and how to choose.',
    category: 'Project Cargo',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-24',
    featuredImageUrl: '/images/break-bulk-vs-roro-shipping.webp',
    tags: ['Break Bulk', 'RoRo Shipping', 'Project Cargo'],
    ctaLabel: 'Compare Break Bulk vs RoRo',
  },
  {
    id: 'air-freight-guide-india',
    slug: 'air-freight-guide-india',
    href: '/blogs/air-freight-guide-india',
    title: 'Air Freight for Indian Shippers: A Practical Guide to Costs, Documents and Tips',
    excerpt:
      'Air freight explained for Indian shippers: how it works, chargeable weight, documents, costs, restricted goods and when to choose air.',
    category: 'Logistics Guide',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-24',
    featuredImageUrl: '/images/air-freight-guide-india.webp',
    tags: ['Air Freight', 'Chargeable Weight', 'India Export'],
    ctaLabel: 'Read Air Freight Guide',
  },
  {
    id: 'cha-vs-customs-broker',
    slug: 'cha-vs-customs-broker',
    href: '/blogs/cha-vs-customs-broker',
    title: 'CHA vs Customs Broker: What Is the Difference?',
    excerpt:
      'CHA vs customs broker: why the names differ, what the licence rules say, and how to choose a licensed agent for imports and exports.',
    category: 'Customs Clearance',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-24',
    featuredImageUrl: '/images/cha-vs-customs-broker.webp',
    tags: ['CHA vs Customs Broker', 'Customs Clearance', 'Chennai Customs'],
    ctaLabel: 'Understand CHA vs Broker',
  },
  {
    id: 'ftwz-vs-bonded-warehouse-india',
    slug: 'ftwz-vs-bonded-warehouse-india',
    href: '/blogs/ftwz-vs-bonded-warehouse-india',
    title: 'FTWZ vs Bonded Warehouse in India: Which Should You Use?',
    excerpt:
      'FTWZ vs bonded warehouse in India: how each treats customs duty, storage time and handling, and which suits importers and re-exporters.',
    category: 'Warehousing & FTWZ',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-24',
    featuredImageUrl: '/images/ftwz-vs-bonded-warehouse-india.webp',
    tags: ['FTWZ vs Bonded Warehouse', 'Duty Deferral', 'Chennai Logistics'],
    ctaLabel: 'Compare FTWZ vs Bonded',
  },
  {
    id: 'fcl-vs-lcl-shipping-guide',
    slug: 'fcl-vs-lcl-shipping-guide',
    href: '/blogs/fcl-vs-lcl-shipping-guide',
    title: 'FCL vs LCL Shipping: Which Is Better for Your Shipment?',
    excerpt:
      'FCL vs LCL shipping explained: cost, handling, transit, risk and when to choose each, with a simple checklist for Indian shippers.',
    category: 'Logistics Guide',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-24',
    featuredImageUrl: '/images/fcl-vs-lcl-shipping-guide.webp',
    tags: ['FCL vs LCL', 'Container Shipping', 'Sea Freight'],
    ctaLabel: 'Compare FCL vs LCL',
  },
  {
    id: 'project-cargo-logistics-in-india',
    slug: 'project-cargo-logistics-in-india',
    href: '/blogs/project-cargo-logistics-in-india',
    title: 'Project Cargo Logistics in India: A Complete Guide',
    excerpt:
      'A complete guide to project cargo logistics in India: break bulk, RoRo, ODC road moves, permits, customs, costs and how to choose a provider.',
    category: 'Project Cargo',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-06',
    featuredImageUrl: encodeURI('/images/Project Cargo Logistics in India.webp'),
    tags: ['Project Cargo', 'Break Bulk & RoRo', 'ODC Transport'],
    ctaLabel: 'Read Project Cargo Guide',
  },
  {
    id: 'sea-freight-vs-air-freight',
    slug: 'sea-freight-vs-air-freight',
    href: '/blogs/sea-freight-vs-air-freight',
    title: 'Sea Freight vs Air Freight: Which Is Better for Your Shipment?',
    excerpt:
      'Sea freight vs air freight: compare cost, speed, reliability, cargo suitability and when to use each, with a simple decision checklist.',
    category: 'Logistics Guide',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-06',
    featuredImageUrl: encodeURI('/images/Sea Freight vs Air Freight Comparison.webp'),
    tags: ['Sea Freight', 'Air Freight', 'Mode Comparison'],
    ctaLabel: 'Compare Sea vs Air Freight',
  },
  {
    id: 'customs-clearance-process-in-india',
    slug: 'customs-clearance-process-in-india',
    href: '/blogs/customs-clearance-process-in-india',
    title: 'Customs Clearance Process in India: Documents and Steps',
    excerpt:
      'Step-by-step guide to the customs clearance process in India for imports and exports: documents, duties, ICEGATE filing and common delays.',
    category: 'Customs Clearance',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-06',
    featuredImageUrl: encodeURI('/images/Customs Clearance Process in India.webp'),
    tags: ['Customs Clearance', 'ICEGATE', 'Import & Export'],
    ctaLabel: 'Read Customs Clearance Guide',
  },
  {
    id: 'what-is-freight-forwarding-guide-for-indian-businesses',
    slug: 'what-is-freight-forwarding-guide-for-indian-businesses',
    href: '/blogs/what-is-freight-forwarding-guide-for-indian-businesses',
    title: 'What Is Freight Forwarding? A Guide for Indian Businesses',
    excerpt:
      'What is freight forwarding? Learn what a freight forwarder does, the documents, modes, costs and how to choose one for Indian businesses.',
    category: 'Logistics Guide',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-06',
    featuredImageUrl: encodeURI('/images/Freight Forwarding Guide for India.webp'),
    tags: ['Freight Forwarding', 'India Trade', 'Logistics Guide'],
    ctaLabel: 'Read Freight Forwarding Guide',
  },
  {
    id: 'how-to-choose-a-logistics-company-in-chennai',
    slug: 'how-to-choose-a-logistics-company-in-chennai',
    href: '/blogs/how-to-choose-a-logistics-company-in-chennai',
    title: 'How to Choose a Logistics Company in Chennai: A 10-Point Checklist',
    excerpt:
      'A 10-point checklist for choosing a logistics company in Chennai: licences, experience, customs, quotes and red flags to avoid.',
    category: 'Logistics Guide',
    author: 'KPS Worldwide Logistics',
    publishedAt: '2026-12-06',
    featuredImageUrl: encodeURI('/images/Chennai Logistics Company Checklist.webp'),
    tags: ['Chennai Logistics', 'Selection Checklist', 'Customs'],
    ctaLabel: 'Read Selection Checklist',
  },
];

export function resolveStaticBlogBySlug(slug?: string | null): StaticBlogArticle | null {
  if (!slug) return null;
  const normalized = slug.trim().replace(/^\/+|\/+$/g, '').replace(/\.html$/i, '').toLowerCase();
  return STATIC_BLOG_ARTICLES.find((article) => article.slug.toLowerCase() === normalized) || null;
}
