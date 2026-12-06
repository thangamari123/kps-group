import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, FileText, Scale } from 'lucide-react';
import {
  SeoBlogFaqSection,
  SeoBlogQuoteCta,
  SeoBlogShell,
  seoBlogH2Class,
  seoBlogLinkClass,
  seoBlogPClass,
} from '@/components/blogs/SeoBlogPrimitives';

const PAGE_URL =
  'https://kpsgroups.net/blogs/what-is-freight-forwarding-guide-for-indian-businesses';
const PUBLISHED_DATE = '2026-12-06';
const COVER_IMAGE = encodeURI('/images/Freight Forwarding Guide for India.webp');
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'What is freight forwarding? Learn what a freight forwarder does, the documents, modes, costs and how to choose one for Indian businesses.';

export const metadata: Metadata = {
  title: 'What Is Freight Forwarding? A Guide for India | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'What Is Freight Forwarding? A Guide for India | KPS',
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
        alt: 'What Is Freight Forwarding? A Guide for Indian Businesses cover illustration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What Is Freight Forwarding? A Guide for India | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'Is a freight forwarder the same as a shipping line?',
    answer:
      'No. A shipping line owns and operates the vessels. A freight forwarder arranges the whole journey on your behalf, including booking space with the carrier, documents and transport.',
  },
  {
    question: 'Do I need a freight forwarder to export or import goods?',
    answer:
      "In some cases you can book directly with a carrier, but most businesses use a forwarder because it handles bookings, documents and coordination, and can combine your cargo with others' so smaller volumes are still practical.",
  },
  {
    question: 'What is the difference between freight forwarding and logistics?',
    answer:
      'Logistics is the wider field and includes storage, inventory and transport planning. Freight forwarding focuses on arranging the movement of cargo between locations.',
  },
  {
    question: 'How long does freight forwarding take?',
    answer:
      'It depends on the route, the mode, the carrier schedule and customs. Sea freight is generally slower than air. Ask your forwarder for a realistic timeline with the quote.',
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'What Is Freight Forwarding? A Guide for Indian Businesses',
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
        { '@type': 'ListItem', position: 3, name: 'What Is Freight Forwarding?', item: PAGE_URL },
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
  { id: 'what-a-freight-forwarder-does', label: 'What a Freight Forwarder Does' },
  {
    id: 'forwarder-carrier-broker-difference',
    label: 'Freight Forwarder, Shipping Line and Customs Broker',
  },
  { id: 'modes-of-freight-forwarding', label: 'Modes of Freight Forwarding' },
  { id: 'how-freight-forwarding-works', label: 'How Freight Forwarding Works, Step by Step' },
  { id: 'key-documents', label: 'Key Documents You Will Meet' },
  { id: 'incoterms', label: 'Incoterms: Who Pays for What' },
  { id: 'who-needs-a-freight-forwarder', label: 'Who Needs a Freight Forwarder?' },
  { id: 'what-does-freight-forwarding-cost', label: 'What Does Freight Forwarding Cost?' },
  { id: 'how-to-choose-a-freight-forwarder', label: 'How to Choose a Freight Forwarder' },
  { id: 'how-kps-handles-freight-forwarding', label: 'How KPS Handles Freight Forwarding' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const forwarderResponsibilities = [
  'Recommends the best route and mode of transport for your cargo, budget and deadline.',
  'Books space with shipping lines, airlines and road transporters.',
  'Prepares and checks shipping documents.',
  'Coordinates customs clearance, either in-house or through a licensed customs broker.',
  'Arranges pickup, port handling and delivery by road.',
  'Combines smaller shipments into shared containers (consolidation).',
  'Arranges cargo insurance if you want it.',
  'Tracks the shipment and keeps you informed.',
];

const roleComparisonRows = [
  {
    who: 'Shipping line or airline (carrier)',
    role: 'Owns and operates the vessels or aircraft that carry the cargo',
  },
  {
    who: 'Freight forwarder',
    role: 'Plans and arranges the whole journey on your behalf',
  },
  {
    who: 'Customs broker (CHA)',
    role: 'Files customs declarations and handles clearance with customs',
  },
  {
    who: 'Transporter',
    role: 'Moves cargo by road, for example from the factory to the port',
  },
];

const forwardingModes = [
  {
    mode: 'Sea freight (FCL)',
    bestFor: 'Large, heavy or cost-sensitive cargo',
    notes: 'You book a whole container, and transit is slower than air',
  },
  {
    mode: 'Sea freight (LCL)',
    bestFor: 'Smaller shipments',
    notes: 'You share a container and pay for the space you use, with more handling',
  },
  {
    mode: 'Air freight',
    bestFor: 'Urgent, high-value or lightweight goods',
    notes: 'Faster, but the cost per kilogram is higher',
  },
  {
    mode: 'Road transport',
    bestFor: 'Moving cargo to and from ports and between cities',
    notes: 'Often the first and last leg of an international move',
  },
  {
    mode: 'Multimodal',
    bestFor: 'Cargo that needs more than one mode',
    notes: 'One plan covers the handovers, for example truck, ship and truck',
  },
];

const workflowSteps = [
  {
    title: 'Enquiry and quote',
    body: 'You share the cargo details, destination and ready date, and the forwarder sends a quote.',
  },
  {
    title: 'Booking',
    body: 'The forwarder books space with the carrier for the route you agree.',
  },
  {
    title: 'Pickup and loading',
    body: 'The cargo is collected, packed or loaded, and sealed if it is in a container.',
  },
  {
    title: 'Documents and customs',
    body: 'The forwarder prepares the shipping documents and arranges export clearance.',
  },
  {
    title: 'Port or airport handling',
    body: 'The cargo is delivered to the terminal and loaded.',
  },
  {
    title: 'Transit and tracking',
    body: 'You receive updates while the cargo is on its way.',
  },
  {
    title: 'Delivery and paperwork',
    body: 'The cargo reaches the buyer or agent, and the paperwork is closed out.',
  },
];

const keyDocuments = [
  {
    label: 'Commercial invoice',
    detail: "The seller's bill for the goods.",
  },
  {
    label: 'Packing list',
    detail: 'What is in each package, with weights and dimensions.',
  },
  {
    label: 'Bill of lading (sea) or air waybill (air)',
    detail: 'The transport document issued by the carrier.',
  },
  {
    label: 'Shipping Bill (export) or Bill of Entry (import)',
    detail: 'The customs declaration filed through ICEGATE.',
  },
  {
    label: 'Importer Exporter Code (IEC)',
    detail: 'The code most commercial importers and exporters need.',
  },
  {
    label: 'Certificates',
    detail: 'A certificate of origin, quality certificate or permit, if your product or buyer requires one.',
  },
];

const targetUsers = [
  'First-time exporters and importers who do not know the process or the paperwork.',
  'Small and mid-sized businesses whose shipments are too small to book directly with a carrier.',
  'Manufacturers who ship regularly and want one team to plan every move.',
  'Project shippers moving heavy or oversized equipment, where planning matters as much as transport.',
];

const costFactors = [
  'The mode (sea, air or road), the route and the distance.',
  'The weight, volume and type of cargo.',
  'Container size and type, or the chargeable weight for air freight.',
  'Port, terminal and handling charges.',
  'Documentation and customs service fees.',
  'Inland transport at either end.',
  'Insurance and any storage or delay charges.',
];

export default function WhatIsFreightForwardingBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="What Is Freight Forwarding? A Guide for Indian Businesses"
      breadcrumbTitle="What Is Freight Forwarding?"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'What Is Freight Forwarding? A Guide for Indian Businesses cover illustration',
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 6, 2026"
      intro="Freight forwarding is the service of arranging the movement of goods from one place to another on behalf of a business. A freight forwarder books space with shipping lines, airlines and truckers, prepares the paperwork, coordinates customs clearance and keeps the shipment moving until it is delivered. For importers and exporters, it replaces dozens of separate calls with one coordinated plan. This guide explains how it works, what it costs and when you need it."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/freight-forwarding',
        label: 'Explore Freight Forwarding Services',
      }}
    >
      {/* What a Freight Forwarder Does */}
      <section className="space-y-5">
        <h2 id="what-a-freight-forwarder-does" className={seoBlogH2Class}>
          What a Freight Forwarder Does
        </h2>
        <p className={seoBlogPClass}>
          A freight forwarder usually does not own the ships or aircraft. Instead, it plans and manages
          the journey for you:
        </p>
        <ul className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          {forwarderResponsibilities.map((item) => (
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
          The value is coordination. One missed document or late booking can hold up an entire shipment,
          and a forwarder&apos;s job is to prevent that.
        </p>
      </section>

      {/* Freight Forwarder, Shipping Line and Customs Broker: What Is the Difference? */}
      <section className="space-y-5">
        <h2 id="forwarder-carrier-broker-difference" className={seoBlogH2Class}>
          Freight Forwarder, Shipping Line and Customs Broker: What Is the Difference?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/3">
                    Who
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/3">
                    What they do
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {roleComparisonRows.map((row, idx) => (
                  <tr key={row.who} className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}>
                    <td className="py-3.5 px-5 font-bold text-brand-green-dark align-top">{row.who}</td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={seoBlogPClass}>
          Many forwarders also provide customs clearance and transport, so you deal with one company
          instead of several.
        </p>
      </section>

      {/* Modes of Freight Forwarding */}
      <section className="space-y-5">
        <h2 id="modes-of-freight-forwarding" className={seoBlogH2Class}>
          Modes of Freight Forwarding
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/4">
                    Mode
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/3">
                    Best for
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-5/12">
                    Things to know
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {forwardingModes.map((row, idx) => (
                  <tr key={row.mode} className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}>
                    <td className="py-3.5 px-5 font-bold text-brand-green-dark align-top">{row.mode}</td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.bestFor}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray align-top leading-relaxed">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={seoBlogPClass}>
          When cargo is too large or heavy for a standard container, a forwarder can also arrange
          specialist options such as break bulk, flat rack containers or oversized road transport.
          See our guide to{' '}
          <Link href="/blogs/project-cargo-logistics-in-india" className={seoBlogLinkClass}>
            project cargo logistics in India
          </Link>{' '}
          for how those moves are planned.
        </p>
      </section>

      {/* How Freight Forwarding Works, Step by Step */}
      <section className="space-y-6">
        <h2 id="how-freight-forwarding-works" className={seoBlogH2Class}>
          How Freight Forwarding Works, Step by Step
        </h2>
        <p className={seoBlogPClass}>
          Here is a typical export. Imports follow the same steps in reverse.
        </p>
        <ol className="space-y-4">
          {workflowSteps.map((step, idx) => (
            <li
              key={step.title}
              className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-green flex gap-4"
            >
              <span
                className="w-9 h-9 rounded-full bg-brand-green text-brand-yellow font-extrabold text-sm flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <div className="space-y-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-brand-green-dark tracking-tight">
                  {idx + 1}. {step.title}
                </h3>
                <p className="text-[15px] sm:text-base text-brand-gray leading-relaxed">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Key Documents You Will Meet */}
      <section className="space-y-5">
        <h2 id="key-documents" className={seoBlogH2Class}>
          Key Documents You Will Meet
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {keyDocuments.map((doc) => (
            <li
              key={doc.label}
              className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-4 sm:p-5 flex items-start gap-3"
            >
              <FileText
                className="w-4 h-4 text-brand-green flex-shrink-0 mt-1"
                aria-hidden="true"
              />
              <span className="text-[15px] text-brand-gray-dark leading-relaxed">
                <strong className="text-brand-green-dark font-bold">{doc.label}:</strong> {doc.detail}
              </span>
            </li>
          ))}
        </ul>
        <p className={seoBlogPClass}>
          The forwarder tells you exactly which documents your cargo needs, and checks that they agree
          with each other before filing. To see how Indian customs reviews those filings and clears
          shipments on ICEGATE, read our guide to the{' '}
          <Link href="/blogs/customs-clearance-process-in-india" className={seoBlogLinkClass}>
            customs clearance process in India
          </Link>
          .
        </p>
      </section>

      {/* Incoterms: Who Pays for What */}
      <section className="space-y-4">
        <h2 id="incoterms" className={seoBlogH2Class}>
          Incoterms: Who Pays for What
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-[#fbfcfc] p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0"
            aria-hidden="true"
          >
            <Scale className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Incoterms are standard trade terms, such as FOB or CIF, that say who arranges and pays for each
            stage of the journey and who carries the risk. Agree on them with your buyer or supplier
            before you book. A forwarder can explain what each term means for your shipment and quote
            accordingly.
          </p>
        </div>
      </section>

      {/* Who Needs a Freight Forwarder? */}
      <section className="space-y-5">
        <h2 id="who-needs-a-freight-forwarder" className={seoBlogH2Class}>
          Who Needs a Freight Forwarder?
        </h2>
        <ul className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          {targetUsers.map((item) => (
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
          If you only ship occasionally, a forwarder&apos;s coordination usually costs less than a delay or
          a rejected document.
        </p>
      </section>

      {/* What Does Freight Forwarding Cost? */}
      <section className="space-y-5">
        <h2 id="what-does-freight-forwarding-cost" className={seoBlogH2Class}>
          What Does Freight Forwarding Cost?
        </h2>
        <p className={seoBlogPClass}>There is no standard price. The main factors are:</p>
        <ul className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs space-y-3">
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
        <p className={seoBlogPClass}>
          Customs duty is paid to the government and is separate from the forwarder&apos;s fee. Ask for a
          written quote that lists each charge, so you can compare providers on a like-for-like basis.
        </p>
      </section>

      {/* How to Choose a Freight Forwarder */}
      <section className="space-y-4">
        <h2 id="how-to-choose-a-freight-forwarder" className={seoBlogH2Class}>
          How to Choose a Freight Forwarder
        </h2>
        <p className={seoBlogPClass}>
          Look for experience with your type of cargo, a licence you can check for customs work, a named
          contact, a clear written quote and references.
        </p>
        <p className={seoBlogPClass}>
          Our guide on{' '}
          <Link
            href="/blogs/how-to-choose-a-logistics-company-in-chennai"
            className={seoBlogLinkClass}
          >
            how to choose a logistics company in Chennai
          </Link>{' '}
          has a 10-point checklist you can use for any forwarder.
        </p>
      </section>

      {/* How KPS Handles Freight Forwarding */}
      <section className="space-y-5">
        <h2 id="how-kps-handles-freight-forwarding" className={seoBlogH2Class}>
          How KPS Handles Freight Forwarding
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-7 space-y-4 border-l-4 border-l-brand-yellow">
          <p className={seoBlogPClass}>
            KPS Worldwide Logistics has handled cargo for Indian trade from Chennai since 1985. Our{' '}
            <Link href="/services/freight-forwarding" className={seoBlogLinkClass}>
              freight forwarding
            </Link>{' '}
            service combines sea, air and road transport with documentation,{' '}
            <Link href="/services/customs-brokerage" className={seoBlogLinkClass}>
              customs clearance
            </Link>{' '}
            and shipment tracking, so one team manages the move.
          </p>
          <p className={seoBlogPClass}>
            For containers, see our{' '}
            <Link href="/services/containerized-cargo" className={seoBlogLinkClass}>
              sea freight services
            </Link>
            , and for heavy or oversized equipment, our{' '}
            <Link href="/services/project-logistics" className={seoBlogLinkClass}>
              project cargo logistics
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <SeoBlogFaqSection faqs={faqs} />

      {/* Ready to Ship? CTA */}
      <SeoBlogQuoteCta
        headingId="ready-to-ship-heading"
        heading="Ready to Ship?"
        body="Tell us what you are moving, where it is going and when it needs to arrive, and we will send a clear plan and written quote."
      />
    </SeoBlogShell>
  );
}
