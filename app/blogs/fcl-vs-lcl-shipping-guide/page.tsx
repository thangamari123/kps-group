import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Anchor,
  Box,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Layers,
  PackageCheck,
  Scale,
} from 'lucide-react';
import {
  SeoBlogFaqSection,
  SeoBlogQuoteCta,
  SeoBlogShell,
  seoBlogH2Class,
  seoBlogLinkClass,
  seoBlogPClass,
} from '@/components/blogs/SeoBlogPrimitives';

const PAGE_URL = 'https://kpsgroups.net/blogs/fcl-vs-lcl-shipping-guide';
const PUBLISHED_DATE = '2026-12-24';
const COVER_IMAGE = '/images/fcl-vs-lcl-shipping-guide.webp';
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'FCL vs LCL shipping explained: cost, handling, transit, risk and when to choose each, with a simple checklist for Indian shippers.';

export const metadata: Metadata = {
  title: 'FCL vs LCL Shipping: Which Is Better? | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'FCL vs LCL Shipping: Which Is Better? | KPS',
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
        alt: 'FCL vs LCL Shipping: Which Is Better for Your Shipment? cover illustration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FCL vs LCL Shipping: Which Is Better? | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'Is LCL always cheaper than FCL?',
    answer:
      'No. LCL is usually cheaper for small shipments, but as your volume grows, a full container can cost less overall. Ask for quotes for both.',
  },
  {
    question: 'Does LCL take longer than FCL?',
    answer:
      'Often, yes. LCL cargo is consolidated before sailing and separated after arrival, and it depends on consolidation schedules. Ask your forwarder for a realistic timeline.',
  },
  {
    question: 'Can I switch from LCL to FCL as my volume grows?',
    answer:
      'Yes. Review each shipment, and ask your forwarder to quote both options as your volume changes.',
  },
  {
    question: 'Can I ship fragile goods as LCL?',
    answer:
      'Yes, but pack them very carefully because LCL cargo is handled more. For very fragile or high-value goods, FCL is often safer.',
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'FCL vs LCL Shipping: Which Is Better for Your Shipment?',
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
        { '@type': 'ListItem', position: 3, name: 'FCL vs LCL Shipping', item: PAGE_URL },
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
  { id: 'what-is-fcl', label: 'What Is FCL?' },
  { id: 'what-is-lcl', label: 'What Is LCL?' },
  { id: 'fcl-vs-lcl-at-a-glance', label: 'FCL vs LCL at a Glance' },
  { id: 'how-the-costs-compare', label: 'How the Costs Compare' },
  { id: 'when-to-choose-fcl', label: 'When to Choose FCL' },
  { id: 'when-to-choose-lcl', label: 'When to Choose LCL' },
  { id: 'packing-and-handling-tips', label: 'Packing and Handling Tips' },
  { id: 'decision-checklist', label: 'A Simple Decision Checklist' },
  { id: 'documents-and-customs', label: 'Documents and Customs' },
  { id: 'how-kps-helps', label: 'How KPS Helps' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const glanceRows = [
  {
    factor: 'Container',
    fcl: 'A whole container for your cargo only',
    lcl: 'Shared with other shippers',
  },
  {
    factor: 'How you pay',
    fcl: 'For the container, whether full or not',
    lcl: 'For the volume or weight of your cargo, often with a minimum charge',
  },
  {
    factor: 'Handling',
    fcl: 'Loaded and sealed once',
    lcl: 'Handled at the origin CFS, consolidated, then separated at the destination CFS',
  },
  {
    factor: 'Schedule',
    fcl: 'Follows your loading date',
    lcl: 'Depends on consolidation cut-offs and other shippers’ cargo',
  },
  {
    factor: 'Risk of damage or loss',
    fcl: 'Lower, with fewer touches',
    lcl: 'Higher, with more handling',
  },
  {
    factor: 'Best for',
    fcl: 'Larger, fragile or high-value consignments',
    lcl: 'Smaller shipments, samples and regular small orders',
  },
];

const quoteCompareItems = [
  'CFS and handling charges at origin and destination',
  'Documentation and customs fees',
  'Inland transport to the port or CFS',
  'Minimum charges for LCL',
  'Container, port and terminal charges for FCL',
];

const fclReasons = [
  'Your cargo fills most of a container, or soon will',
  'The goods are fragile, high in value or sensitive to handling',
  'You want one sealed unit with minimal handling',
  'You need control over the loading date and a predictable schedule',
  'You need specialised equipment such as an open top, flat rack or reefer container',
];

const lclReasons = [
  'Your shipment is small and does not justify a whole container',
  'You are sending samples or trial orders',
  'You ship small quantities regularly',
  'Waiting to fill a container would delay a sale',
  'You want to manage cash flow by paying only for the space you use',
];

const checklistRows = [
  { question: 'Does the cargo fill most of a container?', answer: 'FCL' },
  { question: 'Is the cargo fragile or high in value?', answer: 'FCL' },
  { question: 'Is the shipment small or a sample?', answer: 'LCL' },
  { question: 'Do I ship small quantities often?', answer: 'LCL' },
  { question: 'Do I need a fixed loading date?', answer: 'FCL' },
  { question: 'Is cost per unit the main concern for a small load?', answer: 'LCL' },
];

export default function FclVsLclShippingGuideBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="FCL vs LCL Shipping: Which Is Better for Your Shipment?"
      breadcrumbTitle="FCL vs LCL Shipping"
      badge="Container Shipping Guide"
      category="Logistics Guide"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'FCL vs LCL Shipping: Which Is Better for Your Shipment? cover illustration',
        width: 1024,
        height: 1024,
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 24, 2026"
      intro="The short answer: choose FCL (full container load) when your cargo fills most of a container, is fragile or high in value, or needs to stay sealed from your premises to the destination. Choose LCL (less than container load) when your shipment is smaller and you want to pay only for the space you use. The right choice depends on volume, cost, handling, timing and risk. This guide compares the two and gives you a simple way to decide."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/containerized-cargo',
        label: 'Explore Sea Freight Services',
      }}
    >
      {/* What Is FCL? */}
      <section className="space-y-4">
        <h2 id="what-is-fcl" className={seoBlogH2Class}>
          What Is FCL?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4 border-l-4 border-l-brand-green">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Box className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            FCL means you book a whole 20 ft or 40 ft container for your cargo. It is loaded and
            sealed at your premises or at a container freight station (CFS), and it usually stays sealed
            until it reaches the consignee. You pay for the container whether or not it is completely
            full.
          </p>
        </div>
      </section>

      {/* What Is LCL? */}
      <section className="space-y-4">
        <h2 id="what-is-lcl" className={seoBlogH2Class}>
          What Is LCL?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs flex items-start gap-4 border-l-4 border-l-brand-yellow">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Layers className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            LCL means your cargo shares a container with other shippers&apos; goods. You deliver the
            cargo to a CFS, where it is consolidated with other consignments going to the same
            destination. At the destination, the container is opened at a CFS and each consignee&apos;s
            cargo is separated. You pay for the space your cargo takes up.
          </p>
        </div>
      </section>

      {/* FCL vs LCL at a Glance */}
      <section className="space-y-5">
        <h2 id="fcl-vs-lcl-at-a-glance" className={seoBlogH2Class}>
          FCL vs LCL at a Glance
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/4">
                    Factor
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-[37.5%]">
                    FCL
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-[37.5%]">
                    LCL
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {glanceRows.map((row, idx) => (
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
                      {row.fcl}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.lcl}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How the Costs Compare */}
      <section className="space-y-5">
        <h2 id="how-the-costs-compare" className={seoBlogH2Class}>
          How the Costs Compare
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-[#fbfcfc] p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Scale className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Per unit of cargo, FCL usually gets cheaper as the container fills, because the container
            cost is fixed. LCL charges are based on the volume or weight you ship, so the cost per
            unit tends to be higher, and there are CFS and handling charges at both ends. As your
            volume grows, there comes a point where a full container costs less than paying LCL rates.
            That point depends on current freight rates, the route and the type of cargo, so ask for
            quotes for both.
          </p>
        </div>
        <p className={seoBlogPClass}>
          When you compare quotes, look at the total, not just the freight line. Check for:
        </p>
        <ul className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          {quoteCompareItems.map((item) => (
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
          Customs duty is paid to the government and is separate from these charges.
        </p>
      </section>

      {/* When to Choose FCL */}
      <section className="space-y-5">
        <h2 id="when-to-choose-fcl" className={seoBlogH2Class}>
          When to Choose FCL
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Box className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Best suited for FCL shipping</h3>
          </div>
          <ul className="space-y-3">
            {fclReasons.map((item) => (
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

      {/* When to Choose LCL */}
      <section className="space-y-5">
        <h2 id="when-to-choose-lcl" className={seoBlogH2Class}>
          When to Choose LCL
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-yellow space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Layers className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Best suited for LCL shipping</h3>
          </div>
          <ul className="space-y-3">
            {lclReasons.map((item) => (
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

      {/* Packing and Handling Tips */}
      <section className="space-y-5">
        <h2 id="packing-and-handling-tips" className={seoBlogH2Class}>
          Packing and Handling Tips
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-t-4 border-t-brand-yellow space-y-2.5">
            <div className="flex items-center gap-2 text-brand-green-dark">
              <PackageCheck className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold">For LCL shipments</h3>
            </div>
            <p className={seoBlogPClass}>
              Use sturdy export packing, palletise where possible, and label every package with the
              consignee, destination and package number. Record accurate dimensions and weights, because
              your charge depends on them. Expect more handling than in FCL, so pack accordingly.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 border-t-4 border-t-brand-green space-y-2.5">
            <div className="flex items-center gap-2 text-brand-green-dark">
              <Box className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold">For FCL shipments</h3>
            </div>
            <p className={seoBlogPClass}>
              Plan the loading so weight is spread evenly, brace and secure the cargo, stay within the
              container&apos;s weight limit, and record the seal number once the container is sealed.
            </p>
          </div>
        </div>
      </section>

      {/* A Simple Decision Checklist */}
      <section className="space-y-5">
        <h2 id="decision-checklist" className={seoBlogH2Class}>
          A Simple Decision Checklist
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-green">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/3">
                    Ask yourself
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/3">
                    If yes, lean toward
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {checklistRows.map((row, idx) => (
                  <tr
                    key={row.question}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}
                  >
                    <th
                      scope="row"
                      className="py-3.5 px-5 font-bold text-brand-green-dark align-top"
                    >
                      {row.question}
                    </th>
                    <td className="py-3.5 px-5 text-brand-gray-dark font-semibold align-top">
                      {row.answer}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={seoBlogPClass}>
          If the answers are mixed, ask your forwarder to quote both for the same cargo and compare
          the totals.
        </p>
      </section>

      {/* Documents and Customs */}
      <section className="space-y-4">
        <h2 id="documents-and-customs" className={seoBlogH2Class}>
          Documents and Customs
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <FileText className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            The documents are broadly the same for both: the commercial invoice, packing list, bill of
            lading, your Importer Exporter Code (IEC) and the customs declaration (a Shipping Bill for
            exports and a Bill of Entry for imports). Our guide to the{' '}
            <Link href="/blogs/customs-clearance-process-in-india" className={seoBlogLinkClass}>
              customs clearance process in India
            </Link>{' '}
            explains the steps.
          </p>
        </div>
      </section>

      {/* How KPS Helps */}
      <section className="space-y-5">
        <h2 id="how-kps-helps" className={seoBlogH2Class}>
          How KPS Helps
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-7 space-y-4 border-l-4 border-l-brand-yellow">
          <div className="flex items-start gap-3">
            <Anchor className="w-5 h-5 text-brand-green flex-shrink-0 mt-1" aria-hidden="true" />
            <p className={seoBlogPClass}>
              KPS Worldwide Logistics has handled cargo for Indian trade from Chennai since 1985. We
              arrange both{' '}
              <Link href="/fcl-shipping-chennai" className={seoBlogLinkClass}>
                FCL shipping from Chennai
              </Link>{' '}
              and{' '}
              <Link href="/lcl-shipping-chennai" className={seoBlogLinkClass}>
                LCL shipping from Chennai
              </Link>
              , and can quote both for your cargo. See our wider{' '}
              <Link href="/services/containerized-cargo" className={seoBlogLinkClass}>
                sea freight services
              </Link>{' '}
              and{' '}
              <Link href="/container-shipping-chennai" className={seoBlogLinkClass}>
                container shipping services
              </Link>
              , or read how{' '}
              <Link href="/blogs/sea-freight-vs-air-freight" className={seoBlogLinkClass}>
                sea freight compares with air freight
              </Link>
              .
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm">
            {[
              { href: '/fcl-shipping-chennai', label: 'FCL Shipping from Chennai' },
              { href: '/lcl-shipping-chennai', label: 'LCL Shipping from Chennai' },
              { href: '/services/containerized-cargo', label: 'Sea Freight Services' },
              { href: '/container-shipping-chennai', label: 'Container Shipping in Chennai' },
            ].map((item) => (
              <li
                key={item.href}
                className="flex items-center gap-2 rounded-xl bg-white border border-brand-gray-muted px-3.5 py-2.5"
              >
                <ClipboardCheck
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

      {/* Not Sure Which to Pick? CTA */}
      <SeoBlogQuoteCta
        headingId="not-sure-which-to-pick-heading"
        heading="Not Sure Which to Pick?"
        body="Tell us what you are shipping, where it is going and when it must arrive, and we will compare FCL and LCL and send a written quote."
      />
    </SeoBlogShell>
  );
}
