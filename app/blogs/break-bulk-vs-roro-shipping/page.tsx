import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  Anchor,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Scale,
  ShieldAlert,
  Ship,
  Truck,
} from 'lucide-react';
import {
  SeoBlogFaqSection,
  SeoBlogQuoteCta,
  SeoBlogShell,
  seoBlogH2Class,
  seoBlogLinkClass,
  seoBlogPClass,
} from '@/components/blogs/SeoBlogPrimitives';

const PAGE_URL = 'https://kpsgroups.net/blogs/break-bulk-vs-roro-shipping';
const PUBLISHED_DATE = '2026-12-24';
const COVER_IMAGE = '/images/break-bulk-vs-roro-shipping.webp';
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'Break bulk vs RoRo shipping explained: what each is, what cargo suits it, how it is handled and priced, and how to choose.';

export const metadata: Metadata = {
  title: 'Break Bulk vs RoRo Shipping: When to Use Each | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Break Bulk vs RoRo Shipping: When to Use Each | KPS',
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
        alt: 'Port logistics illustration comparing break bulk heavy-lift crane loading of industrial machinery with a RoRo vessel stern ramp for wheeled equipment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Break Bulk vs RoRo Shipping: When to Use Each | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'What is the difference between break bulk and RoRo?',
    answer:
      'Break bulk cargo is lifted on and off the vessel piece by piece. RoRo cargo is driven or towed on and off on its own wheels.',
  },
  {
    question: 'Can any vehicle go by RoRo?',
    answer:
      'Only vehicles and equipment that can be driven, towed or rolled, and that meet the carrier’s rules. Check the carrier’s requirements before booking.',
  },
  {
    question: 'When should I use break bulk instead of a container?',
    answer:
      'When the cargo is too large, too heavy or the wrong shape for a container, even an open top or flat rack.',
  },
  {
    question: 'Is break bulk more expensive than container shipping?',
    answer:
      'Often, per unit, because it needs more handling and planning. But for cargo that cannot go in a container, it is the practical option. Compare written quotes for the options that suit your cargo.',
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Break Bulk vs RoRo Shipping: What They Are and When to Use Each',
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
        { '@type': 'ListItem', position: 3, name: 'Break Bulk vs RoRo Shipping', item: PAGE_URL },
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
  { id: 'what-is-break-bulk-shipping', label: 'What Is Break Bulk Shipping?' },
  { id: 'what-is-roro-shipping', label: 'What Is RoRo Shipping?' },
  { id: 'break-bulk-vs-roro-vs-container', label: 'Break Bulk vs RoRo vs Container' },
  { id: 'examples-of-cargo', label: 'Examples of Cargo' },
  { id: 'how-the-cargo-is-handled', label: 'How the Cargo Is Handled' },
  { id: 'documents', label: 'Documents' },
  { id: 'planning-checklist', label: 'Planning Checklist' },
  { id: 'what-affects-the-cost', label: 'What Affects the Cost' },
  { id: 'risks-and-how-to-reduce-them', label: 'Risks and How to Reduce Them' },
  { id: 'how-kps-helps', label: 'How KPS Helps' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const modeComparisonRows = [
  {
    factor: 'How cargo is loaded',
    breakBulk: 'Lifted on piece by piece',
    roro: 'Driven or towed on',
    container: 'Packed into a box that is lifted on',
  },
  {
    factor: 'Typical cargo',
    breakBulk: 'Heavy or oversized pieces and structures',
    roro: 'Vehicles and wheeled equipment',
    container: 'Boxed and palletised goods',
  },
  {
    factor: 'Handling',
    breakBulk: 'Cranes, slings, spreader bars and lashing',
    roro: 'Ramps, driving and deck lashing',
    container: 'Standard terminal equipment',
  },
  {
    factor: 'Planning needed',
    breakBulk: 'High',
    roro: 'Moderate',
    container: 'Low',
  },
  {
    factor: 'Best for',
    breakBulk: 'Cargo that cannot fit or roll',
    roro: 'Cargo that can move on its own wheels',
    container: 'Standard cargo',
  },
];

const documentList = [
  'Bill of lading and cargo manifest',
  'Commercial invoice and packing list with accurate dimensions and weights',
  'Technical drawings, lifting points and centre of gravity for break bulk cargo',
  'Vehicle or equipment identification details for RoRo cargo',
  'Importer Exporter Code (IEC) and the customs declaration',
  'Any certificates or permits the cargo needs',
];

const costDrivers = [
  'Weight, dimensions and the space the cargo takes on the vessel',
  'The route and the sailing schedule',
  'Port handling, cranes and lashing',
  'Special equipment or supervision',
  'Customs and documentation',
  'Inland transport and permissions at either end',
  'Insurance',
];

const riskRows = [
  {
    risk: 'Damage during lifting or lashing',
    mitigation: 'Use the right equipment, trained crews and supervision',
  },
  {
    risk: 'Cargo that does not suit the vessel or port',
    mitigation: 'Confirm dimensions, weights and port facilities before booking',
  },
  {
    risk: 'Wrong dimensions or weight declared',
    mitigation: 'Verify the measurements before the booking and the documents',
  },
  {
    risk: 'Schedule slips',
    mitigation: 'Build buffers around sailing dates, customs and road moves',
  },
  {
    risk: 'Uninsured loss',
    mitigation: 'Agree the cover before the cargo moves',
  },
];

export default function BreakBulkVsRoroShippingBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="Break Bulk vs RoRo Shipping: What They Are and When to Use Each"
      breadcrumbTitle="Break Bulk vs RoRo Shipping"
      badge="Project & Maritime Guide"
      category="Project Cargo"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'Port logistics illustration comparing break bulk heavy-lift crane loading of industrial machinery with a RoRo vessel stern ramp for wheeled equipment',
        width: 1024,
        height: 1024,
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 24, 2026"
      lastReviewed={{
        label: 'Pending KPS Project Team Confirmation',
        isPending: true,
      }}
      complianceNotice="Publication Notice: This guide provides general editorial context on break bulk, RoRo, and container options without publishing carrier-specific acceptance rules, vessel capacities, port equipment limits, rates, or schedules. Handling descriptions and KPS Worldwide Logistics's direct vs partner-coordinated project scope require project-team confirmation before final public release."
      intro="Break bulk and RoRo are two ways to ship cargo that does not go in a standard container. Break bulk cargo is loaded onto the vessel piece by piece, usually by crane. RoRo (roll-on, roll-off) cargo is driven or towed onto the vessel on its own wheels. Which one you need depends mainly on what the cargo is: wheeled equipment goes RoRo, while heavy or oversized pieces that cannot roll go break bulk. This guide explains both and how to choose."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/project-logistics',
        label: 'Explore Project Cargo Logistics',
      }}
    >
      {/* What Is Break Bulk Shipping? */}
      <section className="space-y-4">
        <h2 id="what-is-break-bulk-shipping" className={seoBlogH2Class}>
          What Is Break Bulk Shipping?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4 border-l-4 border-l-brand-green">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Anchor className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Break bulk means cargo is loaded and discharged as individual pieces, not in a container.
            The pieces are lifted on and off the vessel by cranes, secured on the deck or in the
            hold, and lashed for the journey. It is used for cargo that is too large, too heavy or
            the wrong shape for a container, and it needs careful planning of lifting, stowage and
            port handling.
          </p>
        </div>
      </section>

      {/* What Is RoRo Shipping? */}
      <section className="space-y-4">
        <h2 id="what-is-roro-shipping" className={seoBlogH2Class}>
          What Is RoRo Shipping?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs flex items-start gap-4 border-l-4 border-l-brand-yellow">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Truck className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            RoRo stands for roll-on, roll-off. Wheeled or tracked cargo is driven, towed or rolled
            up a ramp onto a specially built vessel, secured on its decks and rolled off at the
            destination. It is quick to load and unload, and it avoids lifting the cargo with
            cranes, subject to the cargo’s mobility and carrier requirements.
          </p>
        </div>
      </section>

      {/* Break Bulk vs RoRo vs Container */}
      <section className="space-y-5">
        <h2 id="break-bulk-vs-roro-vs-container" className={seoBlogH2Class}>
          Break Bulk vs RoRo vs Container
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/5">
                    Comparison
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-4/15">
                    Break bulk
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-4/15">
                    RoRo
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-4/15">
                    Container
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {modeComparisonRows.map((row, idx) => (
                  <tr
                    key={row.factor}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}
                  >
                    <th
                      scope="row"
                      className="py-3.5 px-5 font-bold text-brand-green-dark align-top"
                    >
                      {row.factor}
                    </th>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.breakBulk}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.roro}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.container}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={seoBlogPClass}>
          Open top and flat rack containers sit between the container and break bulk options for
          tall, wide or heavy pieces that still fit within a container’s footprint and weight
          limits, while standard containers remain the normal option for boxed and palletised
          cargo. See our guide to{' '}
          <Link href="/container-shipping-chennai" className={seoBlogLinkClass}>
            container shipping services
          </Link>
          .
        </p>
      </section>

      {/* Examples of Cargo */}
      <section className="space-y-5">
        <h2 id="examples-of-cargo" className={seoBlogH2Class}>
          Examples of Cargo
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-2.5 border-t-4 border-t-brand-green">
            <div className="flex items-center gap-2 text-brand-green-dark">
              <Ship className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold">Break bulk</h3>
            </div>
            <p className={seoBlogPClass}>
              Transformers, turbines and generators, boilers and pressure vessels, large steel
              structures and fabricated units, pipes and heavy plant components.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 space-y-2.5 border-t-4 border-t-brand-yellow shadow-xs">
            <div className="flex items-center gap-2 text-brand-green-dark">
              <Truck className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold">RoRo</h3>
            </div>
            <p className={seoBlogPClass}>
              Cars, trucks and buses, tractors and agricultural machinery, construction and mining
              machinery on wheels or tracks, and trailers.
            </p>
          </div>
        </div>
      </section>

      {/* How the Cargo Is Handled */}
      <section className="space-y-5">
        <h2 id="how-the-cargo-is-handled" className={seoBlogH2Class}>
          How the Cargo Is Handled
        </h2>
        <div className="space-y-4">
          <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-brand-green-dark">
              Break bulk handling
            </h3>
            <p className={seoBlogPClass}>
              The cargo is checked against its drawings and lifting points, lifted by crane or with
              spreader bars and slings, stowed to protect it from shifting, and lashed and secured.
              The vessel, the stowage plan and the port’s cranes all have to suit the cargo’s weight
              and dimensions, as well as the centre of gravity of the piece.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-yellow space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-brand-green-dark">RoRo handling</h3>
            <p className={seoBlogPClass}>
              The cargo is driven or towed up the ramp, positioned on the deck and lashed. Carriers
              set rules for vehicles and equipment, such as fuel level limits and rules on loose
              items, so confirm the carrier’s requirements before you book. At the destination, the
              cargo is driven or towed off.
            </p>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="space-y-5">
        <h2 id="documents" className={seoBlogH2Class}>
          Documents
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-green space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <FileText className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Core shipment and project paperwork</h3>
          </div>
          <ul className="space-y-3">
            {documentList.map((doc) => (
              <li
                key={doc}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={seoBlogPClass}>
          Exact customs filings and supporting permits vary by product and trade lane; see our
          guides to{' '}
          <Link href="/import-customs-clearance-chennai" className={seoBlogLinkClass}>
            import customs clearance
          </Link>{' '}
          and{' '}
          <Link href="/export-customs-clearance-chennai" className={seoBlogLinkClass}>
            export customs clearance
          </Link>{' '}
          for what applies in practice.
        </p>
      </section>

      {/* Planning Checklist */}
      <section className="space-y-5">
        <h2 id="planning-checklist" className={seoBlogH2Class}>
          Planning Checklist
        </h2>
        <ol className="space-y-3.5">
          <li className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5">
            <span
              className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
              1
            </span>
            <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
              1. Confirm the exact dimensions, weight and centre of gravity of every piece.
            </span>
          </li>
          <li className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5">
            <span
              className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
              2
            </span>
            <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
              2. Decide whether the cargo can roll, fits a specialist container, or must be lifted.
            </span>
          </li>
          <li className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5">
            <span
              className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
              3
            </span>
            <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
              3. Check that the loading and discharge ports have the cranes, ramps and space for
              the cargo.
            </span>
          </li>
          <li className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5">
            <span
              className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
              4
            </span>
            <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
              4. Choose a vessel and a sailing that suit the cargo and your schedule.
            </span>
          </li>
          <li className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5">
            <span
              className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
              5
            </span>
            <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
              5. Plan the inland leg, including route surveys and permissions for oversized loads.
              See our page on{' '}
              <Link href="/services/odc" className={seoBlogLinkClass}>
                ODC transport in Chennai
              </Link>
              .
            </span>
          </li>
          <li className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5">
            <span
              className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
              6
            </span>
            <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
              6. Arrange appropriate marine and transit insurance cover across loading, sea
              transit, port handling and road movement, subject to policy terms and survey
              conditions.
            </span>
          </li>
          <li className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5">
            <span
              className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
              7
            </span>
            <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
              7. Prepare customs documents early, and check that every figure matches.
            </span>
          </li>
        </ol>
      </section>

      {/* What Affects the Cost */}
      <section className="space-y-5">
        <h2 id="what-affects-the-cost" className={seoBlogH2Class}>
          What Affects the Cost
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Scale className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Main factors in break bulk and RoRo quotes</h3>
          </div>
          <ul className="space-y-3">
            {costDrivers.map((item) => (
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
          There is no standard rate, so ask for a written quote that lists each item.
        </p>
      </section>

      {/* Risks and How to Reduce Them */}
      <section className="space-y-5">
        <h2 id="risks-and-how-to-reduce-them" className={seoBlogH2Class}>
          Risks and How to Reduce Them
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-green">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/5">
                    Risk
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-3/5">
                    How to reduce it
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {riskRows.map((row, idx) => (
                  <tr
                    key={row.risk}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}
                  >
                    <th
                      scope="row"
                      className="py-3.5 px-5 font-bold text-brand-green-dark align-top"
                    >
                      {row.risk}
                    </th>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.mitigation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How KPS Helps */}
      {/*
        EDITORIAL TODO FOR KPS PROJECT TEAM (INTERNAL ONLY — DO NOT EXPOSE IN RENDERED HTML):
        1. Confirm whether KPS directly arranges break bulk and RoRo bookings or coordinates through carrier partners.
        2. Confirm whether KPS handles stevedoring directly or coordinates with certified port/stevedoring partners.
        3. Confirm whether heavy machinery and static cargo transportation are directly provided or partner-coordinated.
        4. Confirm whether the listed service scope accurately reflects current operations, and replace the generic editorial cover illustration with approved, documented KPS project photography if available.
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
              <Link href="/services/project-logistics" className={seoBlogLinkClass}>
                project cargo logistics
              </Link>{' '}
              services, we act as project freight forwarder and logistics coordinator—planning the
              route and cargo move in advance and coordinating break bulk operations, RoRo
              shipping arrangements, port handling and stevedoring coordination, and heavy
              machinery or static cargo transportation alongside certified port operators, equipment
              providers and marine carriers. For the full picture of how a project move works, read
              our{' '}
              <Link href="/blogs/project-cargo-logistics-in-india" className={seoBlogLinkClass}>
                complete guide to project cargo logistics in India
              </Link>
              .
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm">
            {[
              { href: '/services/project-logistics', label: 'Project Cargo Logistics' },
              {
                href: '/blogs/project-cargo-logistics-in-india',
                label: 'Project Cargo Logistics Guide',
              },
              { href: '/services/odc', label: 'ODC Transport in Chennai' },
              { href: '/container-shipping-chennai', label: 'Container Shipping Services' },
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

      {/* Planning a Heavy or Wheeled Move? CTA */}
      <SeoBlogQuoteCta
        headingId="planning-heavy-or-wheeled-move-heading"
        heading="Planning a Heavy or Wheeled Move?"
        body="Tell us what you are moving, where it is going and when it must arrive, and we will recommend the method and send a written quote."
      />

      {/* Visible editorial review status note */}
      <div
        role="note"
        className="rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs sm:text-sm text-brand-gray-dark flex items-start gap-2.5"
      >
        <ShieldAlert className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-brand-green-dark">
            Editorial review note: Handling, carrier-rule, and KPS direct vs partner-coordinated
            scope details should be confirmed by the KPS project team before final public release.
          </p>
          <p className="text-xs text-brand-gray leading-relaxed flex items-center gap-1.5">
            <AlertTriangle
              className="w-3.5 h-3.5 text-[#B45309] flex-shrink-0"
              aria-hidden="true"
            />
            <span>
              The cover artwork is an editorial port logistics illustration and does not represent a
              documented KPS shipment; approved real project photography can replace it once
              supplied.
            </span>
          </p>
        </div>
      </div>
    </SeoBlogShell>
  );
}
