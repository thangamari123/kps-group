import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  SeoBlogFaqSection,
  SeoBlogQuoteCta,
  SeoBlogShell,
  seoBlogH2Class,
  seoBlogLinkClass,
  seoBlogPClass,
} from '@/components/blogs/SeoBlogPrimitives';

const PAGE_URL = 'https://kpsgroups.net/blogs/customs-clearance-process-in-india';
const PUBLISHED_DATE = '2026-12-06';
const COVER_IMAGE = encodeURI('/images/Customs Clearance Process in India.webp');
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'Step-by-step guide to the customs clearance process in India for imports and exports: documents, duties, ICEGATE filing and common delays.';

export const metadata: Metadata = {
  title: 'Customs Clearance Process in India: Documents & Steps | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Customs Clearance Process in India: Documents & Steps | KPS',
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
        alt: 'Customs Clearance Process in India: Documents and Steps cover illustration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Customs Clearance Process in India: Documents & Steps | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'How long does customs clearance take in India?',
    answer:
      'There is no fixed time. It depends on whether the declaration is cleared automatically or selected for examination, how complete the documents are and when duty is paid.',
  },
  {
    question: 'What is a Bill of Entry?',
    answer:
      'It is the import declaration filed with customs, usually through ICEGATE. It describes the goods, their value and classification and is used to assess and pay duty.',
  },
  {
    question: 'What is a Shipping Bill?',
    answer:
      'It is the export declaration filed with customs, usually through ICEGATE, before goods are exported.',
  },
  {
    question: 'What is a Let Export Order?',
    answer:
      "It is customs' final permission for export cargo to be loaded onto the vessel or aircraft.",
  },
  {
    question: 'Is an IEC mandatory?',
    answer:
      'Most commercial importers and exporters need an Importer Exporter Code. Check the requirement for your own case with your customs broker or an adviser.',
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Customs Clearance Process in India: Documents and Steps',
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
        { '@type': 'ListItem', position: 3, name: 'Customs Clearance Process in India', item: PAGE_URL },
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
  { id: 'what-is-customs-clearance', label: 'What Is Customs Clearance?' },
  { id: 'who-files-the-declaration', label: 'Who Files the Declaration?' },
  { id: 'import-customs-clearance', label: 'Import Customs Clearance: Step by Step' },
  { id: 'export-customs-clearance', label: 'Export Customs Clearance: Step by Step' },
  { id: 'documents-required', label: 'Documents Required' },
  { id: 'customs-duty-and-taxes', label: 'Customs Duty and Taxes on Imports' },
  { id: 'selected-for-examination', label: 'What Happens If Your Consignment Is Selected for Examination?' },
  { id: 'common-reasons-for-delay', label: 'Common Reasons for Delay' },
  { id: 'tips-for-smooth-clearance', label: 'Tips for Smooth Clearance' },
  { id: 'do-you-need-a-customs-broker', label: 'Do You Need a Customs Broker?' },
  { id: 'how-kps-helps', label: 'How KPS Helps' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const importSteps = [
  {
    title: 'Get your IEC and documents ready.',
    body: 'Collect the commercial invoice, packing list, bill of lading or air waybill, and any licences or certificates the product needs.',
  },
  {
    title: 'Classify and value the goods.',
    body: 'The goods are classified under an HS code and valued for duty. This decides the rate of duty and which rules apply.',
  },
  {
    title: 'File the Bill of Entry on ICEGATE.',
    body: 'This is the import declaration. It is filed electronically by the importer or the customs broker.',
  },
  {
    title: 'Assessment and risk check.',
    body: 'Customs reviews the declaration. Some consignments pass without examination, while others are selected for document checks, scanning or physical examination.',
  },
  {
    title: 'Pay the duty.',
    body: 'Once the declaration is assessed, the duty is paid.',
  },
  {
    title: 'Out of Charge (OOC).',
    body: 'Customs gives final permission for the goods to leave customs control.',
  },
  {
    title: 'Delivery.',
    body: 'The goods move from the port, airport or warehouse to your premises.',
  },
];

const exportSteps = [
  {
    title: 'Registration and documents.',
    body: 'You need a valid IEC, and your bank details registered with customs for export filing. Prepare the commercial invoice, packing list and export order or contract.',
  },
  {
    title: 'File the Shipping Bill on ICEGATE.',
    body: 'This is the export declaration. Supporting documents are uploaded electronically.',
  },
  {
    title: 'Assessment and risk check.',
    body: 'Customs reviews the declaration, and some consignments are selected for examination.',
  },
  {
    title: 'Gate-in and examination.',
    body: 'The cargo reaches the port or container freight station and is examined if customs orders it.',
  },
  {
    title: 'Duty, if applicable.',
    body: 'A few products attract export duty or cess, and where that applies it is paid before the export order is issued.',
  },
  {
    title: 'Let Export Order (LEO).',
    body: 'Customs gives final permission for the goods to be loaded. Without it, the carrier cannot load the cargo.',
  },
  {
    title: 'Loading and transport document.',
    body: 'The cargo is loaded, and the carrier issues the bill of lading or air waybill.',
  },
];

const documentComparisonRows = [
  {
    importDoc: 'Commercial invoice',
    exportDoc: 'Commercial invoice',
  },
  {
    importDoc: 'Packing list',
    exportDoc: 'Packing list',
  },
  {
    importDoc: 'Bill of lading or air waybill',
    exportDoc: 'Shipping Bill details and transport details',
  },
  {
    importDoc: 'Importer Exporter Code (IEC)',
    exportDoc: 'Importer Exporter Code (IEC) and bank code details',
  },
  {
    importDoc: 'Licences, certificates or test reports, where the product needs them',
    exportDoc: 'Certificate of origin or other certificates, where the buyer or product requires them',
  },
  {
    importDoc: 'Purchase order or contract, if customs asks for it',
    exportDoc: 'Export order, purchase order or contract',
  },
];

const delayReasons = [
  'A wrong or unclear HS classification',
  'An invoice that does not match the packing list or transport document',
  'A missing certificate, licence or test report',
  'A valuation query from customs',
  'Duty not paid on time',
  'A customs query that nobody answers quickly',
  'Cargo reaching the port after the cut-off, for exports',
];

const smoothClearanceTips = [
  'Check the HS code and the rules for your product before you ship.',
  'Make sure every document shows the same value, quantity and description.',
  'Share the documents with your customs broker early, ideally before the cargo arrives or reaches the port.',
  'Confirm which licences or certificates the product needs.',
  'Plan around vessel and flight cut-off dates for exports.',
  'Respond to customs queries the same day.',
  'Keep copies of the final clearance documents for your records.',
];

export default function CustomsClearanceProcessIndiaBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="Customs Clearance Process in India: Documents and Steps"
      breadcrumbTitle="Customs Clearance Process in India"
      badge="Customs Guide"
      category="Customs Clearance"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'Customs Clearance Process in India: Documents and Steps cover illustration',
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 6, 2026"
      lastReviewed={{
        label: 'Pending KPS Customs Team Review',
        isPending: true,
      }}
      complianceNotice="Editorial & Compliance Note: This overview explains the general customs clearance process in India and is not legal, tax, or tariff advice. Customs rules, duty rates, notifications, and documentation requirements can change. Technical review by the KPS Customs Brokerage team is pending before public publication."
      intro="Customs clearance is the process of getting goods approved by Indian customs to enter or leave the country. It involves a customs declaration, a check of your documents, payment of any duty and, for some consignments, a physical examination. This guide walks through the import and export process step by step, lists the documents you need and explains the most common reasons for delay."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/customs-brokerage',
        label: 'Explore Customs Clearance Services',
      }}
    >
      {/* What Is Customs Clearance? */}
      <section className="space-y-4">
        <h2 id="what-is-customs-clearance" className={seoBlogH2Class}>
          What Is Customs Clearance?
        </h2>
        <p className={seoBlogPClass}>
          When goods cross India&apos;s border, customs checks that they are correctly described, valued
          and classified, that the right duty is paid and that any rules for that product are met. Until
          customs releases the goods, they cannot leave the port, airport or container freight station (for
          imports) or be loaded onto the vessel or aircraft (for exports).
        </p>
        <p className={seoBlogPClass}>
          Most declarations are filed electronically through ICEGATE, the online portal of Indian customs.
        </p>
      </section>

      {/* Who Files the Declaration? */}
      <section className="space-y-4">
        <h2 id="who-files-the-declaration" className={seoBlogH2Class}>
          Who Files the Declaration?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0"
            aria-hidden="true"
          >
            <ShieldCheck className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            The declaration is filed by the importer or exporter, or by a customs broker acting for them.
            A customs broker, also known as a Customs House Agent (CHA), is licensed to deal with customs
            on your behalf. Most businesses appoint one because the rules are technical and mistakes can
            be costly. You will also usually need an Importer Exporter Code (IEC) for commercial imports
            and exports.
          </p>
        </div>
      </section>

      {/* Import Customs Clearance: Step by Step */}
      <section className="space-y-6">
        <h2 id="import-customs-clearance" className={seoBlogH2Class}>
          Import Customs Clearance: Step by Step
        </h2>
        <ol className="space-y-4">
          {importSteps.map((step, idx) => (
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
        <div className="rounded-2xl border border-brand-gray-muted bg-[#f2f8f4] p-5 sm:p-6 border-l-4 border-l-brand-green">
          <p className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed">
            Keep the Out of Charge copy of the Bill of Entry. Your accountant will usually need it to
            claim GST input tax credit, so confirm this with them.
          </p>
        </div>
      </section>

      {/* Export Customs Clearance: Step by Step */}
      <section className="space-y-6">
        <h2 id="export-customs-clearance" className={seoBlogH2Class}>
          Export Customs Clearance: Step by Step
        </h2>
        <ol className="space-y-4">
          {exportSteps.map((step, idx) => (
            <li
              key={step.title}
              className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-yellow flex gap-4"
            >
              <span
                className="w-9 h-9 rounded-full bg-brand-green-dark text-brand-yellow font-extrabold text-sm flex items-center justify-center flex-shrink-0 mt-0.5"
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

      {/* Documents Required */}
      <section className="space-y-5">
        <h2 id="documents-required" className={seoBlogH2Class}>
          Documents Required
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/2">
                    For imports
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/2">
                    For exports
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {documentComparisonRows.map((row, idx) => (
                  <tr
                    key={`${row.importDoc}-${idx}`}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}
                  >
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.importDoc}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.exportDoc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={seoBlogPClass}>
          Customs checks that these documents agree with each other, so the value, quantity and
          description should match across all of them.
        </p>
      </section>

      {/* Customs Duty and Taxes on Imports */}
      <section className="space-y-5">
        <h2 id="customs-duty-and-taxes" className={seoBlogH2Class}>
          Customs Duty and Taxes on Imports
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-start gap-3.5">
            <span
              className="w-9 h-9 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <Scale className="w-5 h-5" />
            </span>
            <div className="space-y-3">
              <p className={seoBlogPClass}>
                The duty on imported goods usually includes Basic Customs Duty, IGST and a social welfare
                surcharge, and some goods also attract anti-dumping or other duties. The amount depends on
                the HS classification, the declared value and the rules in force on the date of filing.
              </p>
              <p className={seoBlogPClass}>
                Customs duty is paid to the government. A customs broker&apos;s service fee is separate, so
                a good quote shows both.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens If Your Consignment Is Selected for Examination? */}
      <section className="space-y-4">
        <h2 id="selected-for-examination" className={seoBlogH2Class}>
          What Happens If Your Consignment Is Selected for Examination?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-[#fbfcfc] p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0"
            aria-hidden="true"
          >
            <FileSearch className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Customs uses a risk-based system to decide which consignments to check. If yours is selected,
            an officer may verify the documents, have the goods scanned or examine them physically at the
            port or container freight station. This is routine and does not mean anything is wrong, but it
            adds time. Complete, consistent documents make the process shorter.
          </p>
        </div>
      </section>

      {/* Common Reasons for Delay */}
      <section className="space-y-5">
        <h2 id="common-reasons-for-delay" className={seoBlogH2Class}>
          Common Reasons for Delay
        </h2>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6">
          <ul className="space-y-3">
            {delayReasons.map((reason) => (
              <li
                key={reason}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <AlertTriangle
                  className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={seoBlogPClass}>
          Each day cargo waits can add storage, demurrage or detention charges, so small errors become
          expensive quickly.
        </p>
      </section>

      {/* Tips for Smooth Clearance */}
      <section className="space-y-5">
        <h2 id="tips-for-smooth-clearance" className={seoBlogH2Class}>
          Tips for Smooth Clearance
        </h2>
        <ol className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3.5">
          {smoothClearanceTips.map((tip, idx) => (
            <li key={tip} className="flex items-start gap-3.5 text-[15px] sm:text-base text-brand-gray-dark">
              <span
                className="w-7 h-7 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <span className="leading-relaxed">{tip}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Do You Need a Customs Broker? */}
      <section className="space-y-4">
        <h2 id="do-you-need-a-customs-broker" className={seoBlogH2Class}>
          Do You Need a Customs Broker?
        </h2>
        <p className={seoBlogPClass}>
          Some importers and exporters file their own declarations, but most appoint a customs broker
          because the filing is technical and errors are costly. If you appoint one, check that they hold
          a valid licence, ask who your contact will be and ask for a written quote.
        </p>
        <p className={seoBlogPClass}>
          Our guide to{' '}
          <Link
            href="/blogs/how-to-choose-a-logistics-company-in-chennai"
            className={seoBlogLinkClass}
          >
            choosing a logistics company in Chennai
          </Link>{' '}
          covers what to ask, our page on choosing a{' '}
          <Link href="/customs-broker-chennai" className={seoBlogLinkClass}>
            customs broker in Chennai
          </Link>{' '}
          goes into more detail, and you can also read our guide on{' '}
          <Link
            href="/blogs/what-is-freight-forwarding-guide-for-indian-businesses"
            className={seoBlogLinkClass}
          >
            what freight forwarding covers and how it coordinates with customs
          </Link>
          .
        </p>
      </section>

      {/* How KPS Helps */}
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
              KPS Worldwide Logistics has handled cargo for Indian trade from Chennai since 1985. Our
              customs team prepares documents, files declarations, advises on classification and duty, and
              coordinates with the terminal until release, while our freight and transport teams move the
              cargo.
            </p>
          </div>
          <p className={seoBlogPClass}>
            Read more about our{' '}
            <Link href="/services/customs-brokerage" className={seoBlogLinkClass}>
              customs clearance services
            </Link>
            , or the step-by-step detail for{' '}
            <Link href="/import-customs-clearance-chennai" className={seoBlogLinkClass}>
              import customs clearance
            </Link>{' '}
            and{' '}
            <Link href="/export-customs-clearance-chennai" className={seoBlogLinkClass}>
              export customs clearance
            </Link>{' '}
            in Chennai. If you are not sure what a CHA does, see{' '}
            <Link href="/customs-house-agent-chennai" className={seoBlogLinkClass}>
              what a customs house agent does
            </Link>
            . For heavy or oversized industrial shipments that pair customs filing with route planning and port handling, see our{' '}
            <Link href="/blogs/project-cargo-logistics-in-india" className={seoBlogLinkClass}>
              project cargo logistics guide
            </Link>
            .
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm">
            {[
              { href: '/services/customs-brokerage', label: 'Customs Clearance Services' },
              { href: '/import-customs-clearance-chennai', label: 'Import Customs Clearance in Chennai' },
              { href: '/export-customs-clearance-chennai', label: 'Export Customs Clearance in Chennai' },
              { href: '/customs-house-agent-chennai', label: 'Customs House Agent (CHA) Guide' },
            ].map((item) => (
              <li
                key={item.href}
                className="flex items-center gap-2 rounded-xl bg-white border border-brand-gray-muted px-3.5 py-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" aria-hidden="true" />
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

      {/* Need Help With Customs Clearance? CTA */}
      <SeoBlogQuoteCta
        headingId="need-help-with-customs-clearance-heading"
        heading="Need Help With Customs Clearance?"
        body="Tell us what you are importing or exporting and when it needs to move, and we will send a clear plan and written quote."
      />
    </SeoBlogShell>
  );
}
