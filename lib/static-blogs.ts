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
