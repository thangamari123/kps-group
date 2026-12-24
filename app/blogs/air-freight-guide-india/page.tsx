import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  Box,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Plane,
  Scale,
  ShieldAlert,
  TrendingDown,
} from 'lucide-react';
import {
  SeoBlogFaqSection,
  SeoBlogQuoteCta,
  SeoBlogShell,
  seoBlogH2Class,
  seoBlogLinkClass,
  seoBlogPClass,
} from '@/components/blogs/SeoBlogPrimitives';

const PAGE_URL = 'https://kpsgroups.net/blogs/air-freight-guide-india';
const PUBLISHED_DATE = '2026-12-24';
const COVER_IMAGE = '/images/air-freight-guide-india.webp';
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'Air freight explained for Indian shippers: how it works, chargeable weight, documents, costs, restricted goods and when to choose air.';

export const metadata: Metadata = {
  title: 'Air Freight Guide for Indian Shippers | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Air Freight Guide for Indian Shippers | KPS',
    description: META_DESCRIPTION,
    url: PAGE_URL,
    type: 'article',
    publishedTime: PUBLISHED_DATE,
    modifiedTime: PUBLISHED_DATE,
    images: [
      {
        url: COVER_IMAGE_URL,
        width: 1024,
        height: 1024,
        alt: 'Air cargo unit load devices and freighter loading at an international airport cargo terminal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Air Freight Guide for Indian Shippers | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'What is chargeable weight in air freight?',
    answer:
      'It is the higher of the cargo’s actual weight and its volumetric weight, and it is the weight the airline uses to calculate the charge.',
  },
  {
    question: 'How long does air freight take?',
    answer:
      'It depends on the route, the flight schedule and customs. It is generally much faster than sea freight, but door-to-door time also includes pickup, cut-off times and clearance at both ends. Ask for a door-to-door estimate.',
  },
  {
    question: 'Can I send dangerous goods by air?',
    answer:
      'Some, with the right packaging, labels and declarations. Others are not allowed. Check with your forwarder before you book.',
  },
  {
    question: 'Is air freight always more expensive than sea freight?',
    answer:
      'Per kilogram, yes. But for high-value, urgent or perishable goods, air can cost less overall once stock holding and delay costs are counted.',
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Air Freight for Indian Shippers: A Practical Guide to Costs, Documents and Tips',
      description: META_DESCRIPTION,
      image: COVER_IMAGE_URL,
      datePublished: PUBLISHED_DATE,
      dateModified: PUBLISHED_DATE,
      author: { '@type': 'Organization', name: 'KPS Worldwide Logistics Pvt. Ltd.' },
      publisher: { '@id': 'https://kpsgroups.net/#org' },
      mainEntityOfPage: PAGE_URL,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kpsgroups.net/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://kpsgroups.net/blogs' },
        { '@type': 'ListItem', position: 3, name: 'Air Freight Guide', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

const tocSections = [
  { id: 'how-air-freight-works', label: 'How Air Freight Works' },
  { id: 'what-suits-air-freight', label: 'What Suits Air Freight' },
  { id: 'chargeable-weight-explained', label: 'Chargeable Weight Explained' },
  { id: 'what-affects-the-cost', label: 'What Affects the Cost' },
  { id: 'documents-you-will-need', label: 'Documents You Will Need' },
  { id: 'restricted-and-dangerous-goods', label: 'Restricted and Dangerous Goods' },
  { id: 'packing-and-labelling-tips', label: 'Packing and Labelling Tips' },
  { id: 'tips-to-keep-costs-down', label: 'Tips to Keep Air Freight Costs Down' },
  { id: 'how-kps-helps', label: 'How KPS Helps' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const airFreightSteps = [
  {
    title: 'Enquiry and quote:',
    body: 'you share the cargo details, the origin and destination airports and your deadline.',
  },
  {
    title: 'Booking:',
    body: 'the forwarder books space with an airline for a specific flight.',
  },
  {
    title: 'Pickup and packing:',
    body: 'the cargo is collected, packed and labelled for air transport.',
  },
  {
    title: 'Export clearance:',
    body: 'the Shipping Bill is filed and customs clears the cargo for export.',
  },
  {
    title: 'Airport handling:',
    body: 'the cargo is delivered to the airline’s cargo terminal before the cut-off time, and loaded.',
  },
  {
    title: 'Flight and tracking:',
    body: 'the cargo flies to the destination, and you can track it with the air waybill number.',
  },
  {
    title: 'Import clearance and delivery:',
    body: 'the cargo is cleared at the destination and delivered to the consignee.',
  },
];

const airSuitedCargo = [
  'Urgent shipments, such as production-line parts and replacement equipment',
  'High-value goods in small packages, such as electronics and instruments',
  'Perishable or time-sensitive goods',
  'Samples and first orders',
  'Goods that must reach the market fast to catch a sales window',
];

const costFactors = [
  'Chargeable weight and the route',
  'The service level (a faster or priority service costs more)',
  'Airline surcharges, such as fuel and security, where they apply',
  'Origin and destination airport handling and terminal charges',
  'Export and import customs clearance fees',
  'Pickup and delivery by road',
  'Special handling, such as temperature control or dangerous goods',
  'Insurance',
];

const requiredDocuments = [
  {
    label: 'Air waybill (AWB):',
    detail: 'the transport document issued by the airline or the forwarder',
  },
  {
    label: 'Commercial invoice and packing list:',
    detail: 'value, description, quantities, weights and dimensions',
  },
  {
    label: 'Customs declaration:',
    detail: 'the Shipping Bill for exports or the Bill of Entry for imports, filed through ICEGATE',
  },
  {
    label: 'Importer Exporter Code (IEC):',
    detail: 'needed by most commercial importers and exporters',
  },
  {
    label: 'Certificates or permits:',
    detail: 'such as a certificate of origin, or approvals for regulated goods',
  },
  {
    label: 'Dangerous goods declaration:',
    detail: 'if the cargo falls into a regulated category',
  },
];

const packingTips = [
  'Use strong packaging that protects the goods without adding unnecessary size or weight',
  'Palletise or secure the cargo so it can be handled safely',
  'Label each package with the consignee, destination and the AWB reference',
  'Measure and weigh the final packed cargo, and make sure the figures match the documents',
  'Mark fragile or upright-only cargo clearly',
];

const costSavingTips = [
  'Optimise packaging so the volumetric weight is as low as possible.',
  'Plan ahead, because urgent bookings usually cost more.',
  'Consolidate small shipments into fewer, larger ones where you can.',
  'Choose the right service level for the real deadline.',
  'Check that documents are accurate and complete, to avoid delays and re-handling.',
  'Compare the total landed cost, not only the freight rate.',
  'Consider splitting a shipment, sending only the urgent part by air and the rest by sea.',
];

export default function AirFreightGuideIndiaBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="Air Freight for Indian Shippers: A Practical Guide to Costs, Documents and Tips"
      breadcrumbTitle="Air Freight Guide"
      badge="Air Cargo & Freight Guide"
      category="Logistics Guide"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'Air cargo unit load devices and freighter loading at an international airport cargo terminal',
        width: 1024,
        height: 1024,
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 24, 2026"
      lastReviewed={{
        label: 'Pending KPS Air Freight Scope Confirmation',
        isPending: true,
      }}
      complianceNotice="Publication Notice: This guide outlines general air freight procedures, pricing factors, and documentation without listing carrier-specific rates, volumetric conversion formulas, or transit guarantees. Client confirmation is still required on KPS Worldwide Logistics's direct airline booking and specialised handling scope, as well as final publish-date approval."
      intro="Air freight is the fastest way to move cargo over long distances, and it suits urgent, high-value, lightweight and perishable goods. It costs more per kilogram than sea freight, and the price depends on the cargo’s chargeable weight, not just its actual weight. This guide explains how air freight works, how it is priced, what documents you need and how to keep costs down."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/freight-forwarding',
        label: 'Explore Freight Forwarding Services',
      }}
    >
      {/* How Air Freight Works */}
      <section className="space-y-5">
        <h2 id="how-air-freight-works" className={seoBlogH2Class}>
          How Air Freight Works
        </h2>
        <ol className="space-y-3.5">
          {airFreightSteps.map((step, idx) => (
            <li
              key={step.title}
              className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5"
            >
              <span
                className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <p className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed">
                <span className="font-bold text-brand-green-dark">
                  {idx + 1}. {step.title}
                </span>{' '}
                {step.body}
              </p>
            </li>
          ))}
        </ol>
        <p className={seoBlogPClass}>
          Cut-off times are strict, so late cargo can miss the flight and wait for the next one.
        </p>
      </section>

      {/* What Suits Air Freight */}
      <section className="space-y-5">
        <h2 id="what-suits-air-freight" className={seoBlogH2Class}>
          What Suits Air Freight
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Plane className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Cargo best suited to air transport</h3>
          </div>
          <ul className="space-y-3">
            {airSuitedCargo.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={seoBlogPClass}>
          Air is not suited to very heavy, very bulky or low-value goods, where the freight cost can
          be a large share of the cargo’s value. For those, compare{' '}
          <Link href="/blogs/sea-freight-vs-air-freight" className={seoBlogLinkClass}>
            sea freight and air freight
          </Link>
          .
        </p>
      </section>

      {/* Chargeable Weight Explained */}
      <section className="space-y-4">
        <h2 id="chargeable-weight-explained" className={seoBlogH2Class}>
          Chargeable Weight Explained
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-yellow flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Scale className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Airlines charge by chargeable weight, which is the higher of the cargo’s actual weight
            and its volumetric weight. Volumetric weight is calculated from the package’s dimensions
            using a conversion rule set by the carrier or service, which can vary across airlines
            and routes, so a light but bulky package can be charged as if it were heavier. That is
            why packaging matters: a smaller, denser pack often costs less to ship. Ask your
            forwarder to show how the chargeable weight was worked out on your quote.
          </p>
        </div>
      </section>

      {/* What Affects the Cost */}
      <section className="space-y-5">
        <h2 id="what-affects-the-cost" className={seoBlogH2Class}>
          What Affects the Cost
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          <ul className="space-y-3">
            {costFactors.map((factor) => (
              <li
                key={factor}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={seoBlogPClass}>
          Customs duty is paid to the government and is separate from these charges. Ask for a
          written quote that lists each item.
        </p>
      </section>

      {/* Documents You Will Need */}
      <section className="space-y-5">
        <h2 id="documents-you-will-need" className={seoBlogH2Class}>
          Documents You Will Need
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-green space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <FileText className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Core air freight documentation</h3>
          </div>
          <ul className="space-y-3">
            {requiredDocuments.map((doc) => (
              <li
                key={doc.label}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-brand-green-dark">{doc.label}</strong> {doc.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className={seoBlogPClass}>
          Our guide to the{' '}
          <Link href="/blogs/customs-clearance-process-in-india" className={seoBlogLinkClass}>
            customs clearance process in India
          </Link>{' '}
          explains the filing steps.
        </p>
      </section>

      {/* Restricted and Dangerous Goods */}
      <section className="space-y-4">
        <h2 id="restricted-and-dangerous-goods" className={seoBlogH2Class}>
          Restricted and Dangerous Goods
        </h2>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/75 p-5 sm:p-6 flex items-start gap-4 border-l-4 border-l-[#D97706]">
          <AlertTriangle
            className="w-5 h-5 text-[#B45309] flex-shrink-0 mt-1"
            aria-hidden="true"
          />
          <p className={seoBlogPClass}>
            Air transport has strict safety rules. Some goods are prohibited, while others may only
            be accepted when specific conditions, packaging, labelling and declarations are met—for
            example certain types of batteries, flammable liquids and aerosols depending on their
            specification and carrier rules. Controls are generally tighter than for other modes, and
            airlines can refuse cargo that is wrongly declared. Tell your forwarder exactly what the
            goods are before you book.
          </p>
        </div>
      </section>

      {/* Packing and Labelling Tips */}
      <section className="space-y-5">
        <h2 id="packing-and-labelling-tips" className={seoBlogH2Class}>
          Packing and Labelling Tips
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Box className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Prepare cargo for airport handling</h3>
          </div>
          <ul className="space-y-3">
            {packingTips.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tips to Keep Air Freight Costs Down */}
      <section className="space-y-5">
        <h2 id="tips-to-keep-costs-down" className={seoBlogH2Class}>
          Tips to Keep Air Freight Costs Down
        </h2>
        <div className="flex items-center gap-2.5 text-brand-green-dark">
          <TrendingDown className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
          <p className="text-sm font-bold uppercase tracking-wider text-brand-green">
            Seven practical ways to control air freight spend
          </p>
        </div>
        <ol className="space-y-3.5">
          {costSavingTips.map((tip, idx) => (
            <li
              key={tip}
              className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5"
            >
              <span
                className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
                {idx + 1}. {tip}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* How KPS Helps */}
      {/*
        EDITORIAL TODO FOR KPS FREIGHT TEAM (INTERNAL ONLY — DO NOT EXPOSE IN RENDERED HTML):
        1. Confirm whether KPS books air freight directly with airlines or executes air cargo through partner carriers/consolidators.
        2. Confirm whether KPS handles regulated/dangerous air cargo or temperature-controlled shipments directly.
        3. Confirm whether any verified airline volumetric conversion rule or real KPS shipment example should be added later.
        4. Confirm final publication date/approval and link bidirectionally with the planned dedicated air freight service page once built.
      */}
      <section className="space-y-5">
        <h2 id="how-kps-helps" className={seoBlogH2Class}>
          How KPS Helps
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-7 space-y-4 border-l-4 border-l-brand-yellow">
          <div className="flex items-start gap-3">
            <ClipboardCheck
              className="w-5 h-5 text-brand-green flex-shrink-0 mt-1"
              aria-hidden="true"
            />
            <p className={seoBlogPClass}>
              KPS Worldwide Logistics has handled cargo for Indian trade from Chennai since 1985.
              Within our{' '}
              <Link href="/services/freight-forwarding" className={seoBlogLinkClass}>
                freight forwarding
              </Link>{' '}
              services, our team supports air freight coordination alongside sea and road
              transport, assists with AWB and shipping documentation and customs coordination, and
              helps compare modes for your shipment—while exact airline booking channels and
              specialised handling scope are confirmed per shipment on request. For more detail on
              the process, see{' '}
              <Link
                href="/blogs/what-is-freight-forwarding-guide-for-indian-businesses"
                className={seoBlogLinkClass}
              >
                what freight forwarding is
              </Link>
              , and for customs, our{' '}
              <Link href="/export-customs-clearance-chennai" className={seoBlogLinkClass}>
                export customs clearance
              </Link>{' '}
              and{' '}
              <Link href="/import-customs-clearance-chennai" className={seoBlogLinkClass}>
                import customs clearance
              </Link>{' '}
              guides.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm">
            {[
              { href: '/services/freight-forwarding', label: 'Freight Forwarding Services' },
              {
                href: '/blogs/what-is-freight-forwarding-guide-for-indian-businesses',
                label: 'Freight Forwarding Guide for India',
              },
              { href: '/export-customs-clearance-chennai', label: 'Export Customs Clearance' },
              { href: '/import-customs-clearance-chennai', label: 'Import Customs Clearance' },
            ].map((item) => (
              <li
                key={item.href}
                className="flex items-center gap-2 rounded-xl bg-white border border-brand-gray-muted px-3.5 py-2.5"
              >
                <CheckCircle2
                  className="w-4 h-4 text-brand-green flex-shrink-0"
                  aria-hidden="true"
                />
                <Link href={item.href} className={seoBlogLinkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <SeoBlogFaqSection faqs={faqs} />

      {/* Need to Ship by Air? CTA */}
      <SeoBlogQuoteCta
        headingId="need-to-ship-by-air-heading"
        heading="Need to Ship by Air?"
        body="Tell us what you are shipping, where it is going and when it must arrive, and we will compare air with other options and send a written quote."
      />

      {/* Visible editorial review status note */}
      <div
        role="note"
        className="rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs sm:text-sm text-brand-gray-dark flex items-start gap-2.5"
      >
        <ShieldAlert className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-semibold text-brand-green-dark leading-relaxed">
          Editorial review note: Publication date and KPS Worldwide Logistics&rsquo;s exact air
          freight booking and specialised handling scope require client confirmation before final
          public release.
        </p>
      </div>
    </SeoBlogShell>
  );
}
