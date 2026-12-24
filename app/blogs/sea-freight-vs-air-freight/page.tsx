import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  FileText,
  Layers,
  Plane,
  Scale,
  Ship,
} from 'lucide-react';
import {
  SeoBlogFaqSection,
  SeoBlogQuoteCta,
  SeoBlogShell,
  seoBlogH2Class,
  seoBlogLinkClass,
  seoBlogPClass,
} from '@/components/blogs/SeoBlogPrimitives';

const PAGE_URL = 'https://kpsgroups.net/blogs/sea-freight-vs-air-freight';
const PUBLISHED_DATE = '2026-12-06';
const COVER_IMAGE = encodeURI('/images/Sea Freight vs Air Freight Comparison.webp');
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'Sea freight vs air freight: compare cost, speed, reliability, cargo suitability and when to use each, with a simple decision checklist.';

export const metadata: Metadata = {
  title: 'Sea Freight vs Air Freight: Which Is Better? | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Sea Freight vs Air Freight: Which Is Better? | KPS',
    description: META_DESCRIPTION,
    url: PAGE_URL,
    type: 'article',
    publishedTime: PUBLISHED_DATE,
    modifiedTime: PUBLISHED_DATE,
    images: [
      {
        url: COVER_IMAGE_URL,
        width: 1254,
        height: 1254,
        alt: 'Sea Freight vs Air Freight: Which Is Better for Your Shipment? cover illustration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sea Freight vs Air Freight: Which Is Better? | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'Is sea freight cheaper than air freight?',
    answer:
      'Per unit of cargo, usually yes, especially for heavy and bulky goods. For high-value, lightweight or time-sensitive goods, air can cost less overall once stock holding and delay costs are counted.',
  },
  {
    question: 'Is air freight always faster door to door?',
    answer:
      'Usually, but not always. Customs, handling, cut-off times and flight availability all affect the total time. Ask for a door-to-door estimate.',
  },
  {
    question: 'Can perishable goods go by sea?',
    answer:
      'Sometimes, in reefer (temperature-controlled) containers, if the shelf life and route allow it. Short shelf life goods usually go by air.',
  },
  {
    question: 'Can I send dangerous goods by air or sea?',
    answer:
      'Both modes have strict rules, and some items are restricted or limited by air. Check with your forwarder before booking.',
  },
  {
    question: 'How do I compare quotes for both?',
    answer:
      'Ask for a written quote for each mode, with the same scope: pickup, freight, port and terminal charges, customs and delivery. Compare the total and the door-to-door time.',
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Sea Freight vs Air Freight: Which Is Better for Your Shipment?',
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
        { '@type': 'ListItem', position: 3, name: 'Sea Freight vs Air Freight', item: PAGE_URL },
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
  { id: 'at-a-glance', label: 'Sea Freight vs Air Freight at a Glance' },
  { id: 'when-to-choose-sea', label: 'When to Choose Sea Freight' },
  { id: 'when-to-choose-air', label: 'When to Choose Air Freight' },
  { id: 'how-the-cost-compares', label: 'How the Cost Compares' },
  { id: 'speed-door-to-door', label: 'Speed Is More Than Transit Time' },
  { id: 'fcl-or-lcl', label: 'Sea Freight Options: FCL or LCL' },
  { id: 'mix-the-two', label: "Can't Decide? Mix the Two" },
  { id: 'decision-checklist', label: 'A Simple Decision Checklist' },
  { id: 'documents-and-customs', label: 'Documents and Customs for Both Modes' },
  { id: 'how-kps-can-help', label: 'How KPS Can Help' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const comparisonRows = [
  {
    factor: 'Speed',
    sea: 'Slower, with longer transit and schedules set by sailing dates',
    air: 'Faster, with frequent departures on many routes',
  },
  {
    factor: 'Cost',
    sea: 'Lower cost per unit of cargo, especially for heavy and bulky goods',
    air: 'Higher cost per kilogram',
  },
  {
    factor: 'Best for',
    sea: 'Heavy, bulky, low to medium value, non-urgent cargo',
    air: 'Urgent, high-value, lightweight or perishable cargo',
  },
  {
    factor: 'Size and weight',
    sea: 'Can take very large and heavy cargo, including break bulk and project cargo',
    air: 'Limited by aircraft size and weight rules',
  },
  {
    factor: 'How it is priced',
    sea: 'By container (FCL) or by volume or weight (LCL)',
    air: 'By chargeable weight, the higher of actual and volumetric weight',
  },
  {
    factor: 'Transport document',
    sea: 'Bill of lading',
    air: 'Air waybill',
  },
  {
    factor: 'Handling',
    sea: 'More handling steps, especially for LCL',
    air: 'Fewer handling steps, but strict cut-off times',
  },
  {
    factor: 'Environmental impact',
    sea: 'Generally lower emissions per tonne of cargo',
    air: 'Generally higher emissions per tonne of cargo',
  },
];

const seaUseCases = [
  'Your cargo is heavy or bulky, such as machinery, raw materials or large volumes of goods',
  'Cost per unit matters more than speed',
  'You can plan ahead and keep stock on hand',
  'You ship regularly and can book in advance',
  'The cargo is too large or heavy for an aircraft, including oversized and project cargo',
  'You want a lower-emission option',
];

const airUseCases = [
  'The cargo is urgent, such as a production-line part, a replacement or a time-sensitive order',
  'The goods are high in value but low in weight, such as electronics or pharmaceuticals',
  'The goods are perishable or have a short shelf life',
  'You need to ship samples or a first order quickly',
  'A missed delivery date would cost more than the extra freight charge',
  'You want to keep less stock because you can restock fast',
];

const landedCostItems = [
  'Charges at both ends, such as terminal handling, documentation and customs',
  'Inland transport to and from the port or airport',
  'Insurance',
  'The cost of holding stock for longer by sea',
  'The cost of a stock-out or a missed deadline',
];

const doorToDoorStages = [
  'Pickup and packing',
  'Export customs clearance and cut-off times',
  'Port or airport handling',
  'Sailing or flight schedules',
  'Import customs clearance at the destination',
  'Delivery to the final address',
];

const mixedModeOptions = [
  'Split the shipment: send the urgent part by air and the bulk by sea.',
  'Use air for the first order or samples, then switch to sea once demand is steady.',
  'Combine modes on one route, such as sea and air together on some lanes, where your forwarder offers it.',
  'Use road and rail for the legs on either end, which a multimodal plan can coordinate.',
];

const decisionRows = [
  {
    question: 'Is the deadline fixed and close?',
    leanToward: 'Air',
  },
  {
    question: 'Is the cargo heavy, bulky or low in value per kilogram?',
    leanToward: 'Sea',
  },
  {
    question: 'Does the cargo perish quickly?',
    leanToward: 'Air, or a reefer container by sea if the route and shelf life allow',
  },
  {
    question: 'Is the cargo too large or heavy for an aircraft?',
    leanToward: 'Sea',
  },
  {
    question: 'Can you plan weeks ahead and hold stock?',
    leanToward: 'Sea',
  },
  {
    question: 'Would a delay cost more than the extra freight?',
    leanToward: 'Air',
  },
];

export default function SeaFreightVsAirFreightBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="Sea Freight vs Air Freight: Which Is Better for Your Shipment?"
      breadcrumbTitle="Sea Freight vs Air Freight"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'Sea Freight vs Air Freight: Which Is Better for Your Shipment? cover illustration',
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 6, 2026"
      intro="The short answer: choose air freight when speed matters most, and sea freight when cost matters most. Air suits urgent, high-value, lightweight or perishable cargo. Sea suits heavy, bulky and cost-sensitive cargo, and it can move almost any size of shipment. Many businesses use both, and the right choice depends on your cargo, deadline and budget. This guide compares them and gives you a simple way to decide."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/containerized-cargo',
        label: 'Explore Sea Freight Services',
      }}
    >
      {/* Sea Freight vs Air Freight at a Glance */}
      <section className="space-y-5">
        <h2 id="at-a-glance" className={seoBlogH2Class}>
          Sea Freight vs Air Freight at a Glance
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/4">
                    Factor
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-3/8 text-brand-yellow">
                    Sea freight
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-3/8">
                    Air freight
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={row.factor}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}
                  >
                    <td className="py-3.5 px-5 font-bold text-brand-green-dark align-top">
                      {row.factor}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.sea}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.air}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* When to Choose Sea Freight */}
      <section className="space-y-5">
        <h2 id="when-to-choose-sea" className={seoBlogH2Class}>
          When to Choose Sea Freight
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Ship className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Best suited for sea freight</h3>
          </div>
          <ul className="space-y-3">
            {seaUseCases.map((item) => (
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
      </section>

      {/* When to Choose Air Freight */}
      <section className="space-y-5">
        <h2 id="when-to-choose-air" className={seoBlogH2Class}>
          When to Choose Air Freight
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-yellow space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Plane className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Best suited for air freight</h3>
          </div>
          <ul className="space-y-3">
            {airUseCases.map((item) => (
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
          For step-by-step airport handling, chargeable weight rules, required documents and cost tips, see our{' '}
          <Link href="/blogs/air-freight-guide-india" className={seoBlogLinkClass}>
            practical air freight guide for Indian shippers
          </Link>
          .
        </p>
      </section>

      {/* How the Cost Compares */}
      <section className="space-y-5">
        <h2 id="how-the-cost-compares" className={seoBlogH2Class}>
          How the Cost Compares
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-[#fbfcfc] p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Scale className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Sea freight is priced by the container for full container loads, or by volume or weight for
            shared containers. Air freight is priced by chargeable weight, which is the greater of the
            actual weight and the volumetric weight, so a light but bulky parcel can cost more than its
            weight suggests.
          </p>
        </div>
        <p className={seoBlogPClass}>
          Per unit, sea is usually cheaper. But compare the total landed cost, not just the freight
          rate:
        </p>
        <ul className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          {landedCostItems.map((item) => (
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
        <p className={seoBlogPClass}>
          For high-value or time-sensitive goods, air freight can be cheaper overall once these are
          counted.
        </p>
      </section>

      {/* Speed Is More Than Transit Time */}
      <section className="space-y-5">
        <h2 id="speed-door-to-door" className={seoBlogH2Class}>
          Speed Is More Than Transit Time
        </h2>
        <p className={seoBlogPClass}>
          Air is faster in the air, but door-to-door time includes more than the flight or voyage:
        </p>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {doorToDoorStages.map((stage, idx) => (
            <li
              key={stage}
              className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-center gap-3.5"
            >
              <span
                className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <span className="text-[15px] text-brand-gray-dark font-medium leading-snug">
                {stage}
              </span>
            </li>
          ))}
        </ol>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-3.5">
          <Clock className="w-5 h-5 text-brand-green flex-shrink-0 mt-1" aria-hidden="true" />
          <p className={seoBlogPClass}>
            Sea schedules can be affected by port congestion, weather and sailing frequency, and air by
            flight availability. Customs affects both, so complete, consistent documents matter in
            either case. Ask your forwarder for a door-to-door estimate, not just the transit time.
          </p>
        </div>
      </section>

      {/* Sea Freight Options: FCL or LCL */}
      <section className="space-y-4">
        <h2 id="fcl-or-lcl" className={seoBlogH2Class}>
          Sea Freight Options: FCL or LCL
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-green flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Layers className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            If you choose sea, you will also choose between a full container and a shared one. FCL (full
            container load) gives you a container to yourself and suits larger or more fragile
            shipments. LCL (less than container load) lets you share a container and pay for the space
            you use, with more handling and a consolidation schedule. See our guides to{' '}
            <Link href="/fcl-shipping-chennai" className={seoBlogLinkClass}>
              FCL shipping from Chennai
            </Link>{' '}
            and{' '}
            <Link href="/lcl-shipping-chennai" className={seoBlogLinkClass}>
              LCL shipping from Chennai
            </Link>
            , or read our dedicated{' '}
            <Link href="/blogs/fcl-vs-lcl-shipping-guide" className={seoBlogLinkClass}>
              FCL vs LCL shipping guide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Can't Decide? Mix the Two */}
      <section className="space-y-5">
        <h2 id="mix-the-two" className={seoBlogH2Class}>
          Can&apos;t Decide? Mix the Two
        </h2>
        <p className={seoBlogPClass}>You do not always have to pick one:</p>
        <ul className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          {mixedModeOptions.map((option) => (
            <li
              key={option}
              className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
            >
              <CheckCircle2
                className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                aria-hidden="true"
              />
              <span>{option}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* A Simple Decision Checklist */}
      <section className="space-y-5">
        <h2 id="decision-checklist" className={seoBlogH2Class}>
          A Simple Decision Checklist
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/2">
                    Ask yourself
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/2">
                    If yes, lean toward
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {decisionRows.map((row, idx) => (
                  <tr
                    key={row.question}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}
                  >
                    <td className="py-3.5 px-5 font-semibold text-brand-green-dark align-top">
                      {row.question}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.leanToward}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Documents and Customs for Both Modes */}
      <section className="space-y-4">
        <h2 id="documents-and-customs" className={seoBlogH2Class}>
          Documents and Customs for Both Modes
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <FileText className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Whichever mode you pick, you will need a commercial invoice, packing list, the transport
            document (a bill of lading for sea or an air waybill for air), your Importer Exporter Code
            (IEC) and the customs declaration. Dangerous goods and some regulated products have extra
            rules, and some items allowed by sea are restricted or limited by air, so check with your
            forwarder before you book. For the full picture, read our guide to the{' '}
            <Link
              href="/blogs/customs-clearance-process-in-india"
              className={seoBlogLinkClass}
            >
              customs clearance process in India
            </Link>
            .
          </p>
        </div>
      </section>

      {/* How KPS Can Help */}
      <section className="space-y-5">
        <h2 id="how-kps-can-help" className={seoBlogH2Class}>
          How KPS Can Help
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-7 space-y-4 border-l-4 border-l-brand-yellow">
          <p className={seoBlogPClass}>
            KPS Worldwide Logistics has handled cargo for Indian trade from Chennai since 1985. Our{' '}
            <Link href="/services/freight-forwarding" className={seoBlogLinkClass}>
              freight forwarding
            </Link>{' '}
            team compares sea and air for your cargo and recommends the option that balances cost, speed
            and risk. For containers, see our{' '}
            <Link href="/services/containerized-cargo" className={seoBlogLinkClass}>
              sea freight services
            </Link>
            , and for heavy or oversized cargo that cannot fly, our{' '}
            <Link href="/services/project-logistics" className={seoBlogLinkClass}>
              project cargo logistics
            </Link>
            . If you are new to the process, start with our guide to{' '}
            <Link
              href="/blogs/what-is-freight-forwarding-guide-for-indian-businesses"
              className={seoBlogLinkClass}
            >
              what freight forwarding is
            </Link>
            . For oversized, heavy-lift or break bulk consignments, see our guide to{' '}
            <Link href="/blogs/project-cargo-logistics-in-india" className={seoBlogLinkClass}>
              project cargo logistics in India
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <SeoBlogFaqSection faqs={faqs} />

      {/* Not Sure Which Mode to Pick? CTA */}
      <SeoBlogQuoteCta
        headingId="not-sure-which-mode-heading"
        heading="Not Sure Which Mode to Pick?"
        body="Tell us what you are shipping, where it is going and when it must arrive, and we will compare sea and air and send a clear plan with a written quote."
      />
    </SeoBlogShell>
  );
}
