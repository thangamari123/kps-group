import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const base = 'https://kpsgroups.net';

// Update lastModified only when a page's content actually changes.
const pages: { path: string; lastModified: string }[] = [
  // Core pages
  { path: '/', lastModified: '2026-11-21' },
  { path: '/about-us', lastModified: '2026-11-21' },
  { path: '/contact-us', lastModified: '2026-11-21' },
  { path: '/quote', lastModified: '2026-11-21' },
  { path: '/services', lastModified: '2026-11-21' },
  { path: '/container-load-calculator', lastModified: '2026-11-21' },

  // Service pages
  { path: '/services/freight-forwarding', lastModified: '2026-11-21' },
  { path: '/services/containerized-cargo', lastModified: '2026-11-21' },
  { path: '/services/customs-brokerage', lastModified: '2026-11-21' },
  { path: '/services/project-logistics', lastModified: '2026-11-21' },
  { path: '/services/odc', lastModified: '2026-11-21' },
  { path: '/services/ftwz', lastModified: '2026-11-21' },
  { path: '/services/transportation', lastModified: '2026-11-21' },
  { path: '/services/warehousing', lastModified: '2026-11-21' },
  { path: '/services/cold-storage', lastModified: '2026-11-21' },

  // Landing pages
  { path: '/logistics-company-chennai', lastModified: '2026-11-21' },
  { path: '/freight-forwarder-chennai', lastModified: '2026-11-21' },
  { path: '/logistics-services-chennai', lastModified: '2026-11-21' },
  { path: '/fcl-shipping-chennai', lastModified: '2026-11-21' },
  { path: '/lcl-shipping-chennai', lastModified: '2026-11-21' },
  { path: '/container-shipping-chennai', lastModified: '2026-11-21' },
  { path: '/customs-broker-chennai', lastModified: '2026-11-21' },
  { path: '/customs-house-agent-chennai', lastModified: '2026-11-21' },
  { path: '/customs-brokerage-chennai', lastModified: '2026-11-21' },
  { path: '/import-customs-clearance-chennai', lastModified: '2026-11-21' },
  { path: '/export-customs-clearance-chennai', lastModified: '2026-11-21' },
  { path: '/industrial-warehousing-chennai', lastModified: '2026-11-21' },
  { path: '/free-trade-warehousing-chennai', lastModified: '2026-11-21' },
  { path: '/customs-clearance-agent-chennai', lastModified: '2026-11-21' },

  // Industry pages
  { path: '/industries/automotive-logistics', lastModified: '2026-11-21' },
  { path: '/industries/automotive-parts-logistics', lastModified: '2026-11-21' },
  { path: '/industries/fmcg-logistics', lastModified: '2026-11-21' },
  { path: '/industries/manufacturing-industrial-logistics', lastModified: '2026-11-21' },
  { path: '/industries/healthcare-logistics', lastModified: '2026-11-21' },
  { path: '/industries/project-cargo-logistics', lastModified: '2026-11-21' },

  // Blog
  { path: '/blogs', lastModified: '2026-12-24' },
  { path: '/blogs/how-to-choose-a-logistics-company-in-chennai', lastModified: '2026-12-06' },
  { path: '/blogs/what-is-freight-forwarding-guide-for-indian-businesses', lastModified: '2026-12-06' },
  { path: '/blogs/customs-clearance-process-in-india', lastModified: '2026-12-06' },
  { path: '/blogs/sea-freight-vs-air-freight', lastModified: '2026-12-06' },
  { path: '/blogs/project-cargo-logistics-in-india', lastModified: '2026-12-06' },
  { path: '/blogs/fcl-vs-lcl-shipping-guide', lastModified: '2026-12-24' },
  { path: '/blogs/ftwz-vs-bonded-warehouse-india', lastModified: '2026-12-24' },
  { path: '/blogs/cha-vs-customs-broker', lastModified: '2026-12-24' },
  { path: '/blogs/air-freight-guide-india', lastModified: '2026-12-24' },
  { path: '/blogs/break-bulk-vs-roro-shipping', lastModified: '2026-12-24' },

  // Corporate, careers, and legal pages
  { path: '/awards', lastModified: '2026-11-21' },
  { path: '/csr', lastModified: '2026-11-21' },
  { path: '/corporate/downloads', lastModified: '2026-11-21' },
  { path: '/corporate/gallery', lastModified: '2026-11-21' },
  { path: '/career', lastModified: '2026-11-21' },
  { path: '/testimonial', lastModified: '2026-11-21' },
  { path: '/privacy-policy', lastModified: '2026-11-21' },
  { path: '/terms-of-service', lastModified: '2026-11-21' },
  { path: '/cookie-policy', lastModified: '2026-11-21' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({
    url: `${base}${path}`,
    lastModified,
  }));
}
