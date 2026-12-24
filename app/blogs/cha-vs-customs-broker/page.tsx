import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Scale,
  ShieldAlert,
  ShieldCheck,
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

const PAGE_URL = 'https://kpsgroups.net/blogs/cha-vs-customs-broker';
const PUBLISHED_DATE = '2026-12-24';
const COVER_IMAGE = '/images/cha-vs-customs-broker.webp';
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'CHA vs customs broker: why the names differ, what the licence rules say, and how to choose a licensed agent for imports and exports.';

export const metadata: Metadata = {
  title: 'CHA vs Customs Broker: What Is the Difference? | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'CHA vs Customs Broker: What Is the Difference? | KPS',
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
        alt: 'CHA (Customs House Agent) vs Customs Broker terminology and customs clearance comparison illustration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CHA vs Customs Broker: What Is the Difference? | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'Is a CHA the same as a customs broker?',
    answer:
      'Yes. CHA is the older name, and customs broker is the term used in the current licensing regulations. Both refer to a licensed professional who files customs declarations for importers and exporters.',
  },
  {
    question: 'Is a clearing agent the same as a CHA?',
    answer:
      'The term is used loosely. Always confirm that the person or firm holds a valid customs broker licence.',
  },
  {
    question: 'Can I clear my own goods without a customs broker?',
    answer:
      'Some importers and exporters file their own declarations, but most appoint a customs broker because the filing is technical and errors are costly. Check the rules for your own situation with your adviser.',
  },
  {
    question: 'How do I check that a customs broker is licensed?',
    answer:
      'Ask for the licence number and the issuing customs office, and confirm it with the customs authority if you want to be sure.',
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'CHA vs Customs Broker: What Is the Difference?',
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
        { '@type': 'ListItem', position: 3, name: 'CHA vs Customs Broker', item: PAGE_URL },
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
  { id: 'why-are-there-two-names', label: 'Why Are There Two Names?' },
  { id: 'at-a-glance', label: 'At a Glance' },
  { id: 'what-a-customs-broker-does', label: 'What a Customs Broker Does' },
  { id: 'do-you-need-a-licence', label: 'Do You Need a Licence?' },
  { id: 'cha-vs-freight-forwarder', label: 'CHA vs Freight Forwarder' },
  { id: 'industry-bodies-you-will-hear-about', label: 'Industry Bodies You Will Hear About' },
  { id: 'how-to-choose-a-customs-broker', label: 'How to Choose a Customs Broker' },
  { id: 'how-kps-helps', label: 'How KPS Helps' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const terminologyRows = [
  {
    term: 'CHA (Customs House Agent)',
    meaning: 'The older name for a licensed customs clearance agent, still widely used',
  },
  {
    term: 'Customs broker',
    meaning: 'The term used in the current licensing regulations for the same role',
  },
  {
    term: 'Clearing agent',
    meaning:
      'An everyday description of someone who clears cargo, which may or may not mean they are licensed, so always ask',
  },
  {
    term: 'Freight forwarder',
    meaning: 'A different role: arranges transport, bookings and documents for the journey',
  },
];

const brokerDuties = [
  'Prepares and files the Bill of Entry for imports or the Shipping Bill for exports on ICEGATE',
  'Classifies the goods under the right HS code and works out the duty',
  'Checks that invoices, packing lists and certificates agree with each other',
  'Answers customs queries and arranges examination when it is ordered',
  'Coordinates with the terminal, container freight station, shipping line or airline',
  'Arranges release and delivery or loading',
];

const licenceChecklist = [
  'Ask for the licence number and the customs office that issued it.',
  'Check that the licence is current with the relevant customs authority.',
  'Confirm that the firm filing your declarations is the one named on the licence.',
  'Ask who your day-to-day contact will be.',
];

const selectionPoints = [
  'A valid licence you can check',
  'Experience with your product and type of cargo',
  'A named contact who answers quickly',
  'A written quote that shows the broker’s fee separately from customs duty, which is paid to the government',
  'A clear process for handling queries, examination and delays',
  'References from current clients',
];

export default function ChaVsCustomsBrokerBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="CHA vs Customs Broker: What Is the Difference?"
      breadcrumbTitle="CHA vs Customs Broker"
      badge="Customs Brokerage Guide"
      category="Customs Clearance"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'CHA (Customs House Agent) vs Customs Broker terminology and customs clearance comparison illustration',
        width: 1024,
        height: 1024,
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 24, 2026"
      lastReviewed={{
        label: 'Pending KPS Customs Team Confirmation',
        isPending: true,
      }}
      complianceNotice="Publication Notice: Regulatory citations and terminology history in this explainer are provided for general trade orientation only and are not independent legal advice. Licensing terminology and regulatory references should be confirmed by the KPS customs team before publication, alongside KPS Worldwide Logistics's direct licence scope."
      intro="There is no real difference in the job. CHA stands for Customs House Agent, the older name for the professional who handles customs clearance for importers and exporters in India. Under the current licensing rules the term is customs broker, but most people in the trade still say CHA. Both mean a licensed professional or firm that files customs declarations on your behalf. What matters when you appoint one is the licence, not the label."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/customs-brokerage',
        label: 'Explore Customs Brokerage Services',
      }}
    >
      {/* Why Are There Two Names? */}
      <section className="space-y-4">
        <h2 id="why-are-there-two-names" className={seoBlogH2Class}>
          Why Are There Two Names?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4 border-l-4 border-l-brand-green">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Scale className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Indian customs licensing used to be governed by the Customs House Agents Licensing
            Regulations, 2004, which is where the name CHA comes from. Those rules were later
            replaced by the Customs Brokers Licensing Regulations, 2013, and then by the Customs
            Brokers Licensing Regulations, 2018, which were notified on 14 May 2018. The newer
            rules use the term customs broker. Many businesses kept using the old name, and today you
            will see both in quotes, job titles, association names and online searches.
          </p>
        </div>
      </section>

      {/* At a Glance */}
      <section className="space-y-5">
        <h2 id="at-a-glance" className={seoBlogH2Class}>
          At a Glance
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/3">
                    Term
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/3">
                    What it means
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {terminologyRows.map((row, idx) => (
                  <tr
                    key={row.term}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}
                  >
                    <th
                      scope="row"
                      className="py-3.5 px-5 font-bold text-brand-green-dark align-top"
                    >
                      {row.term}
                    </th>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.meaning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* What a Customs Broker Does */}
      <section className="space-y-5">
        <h2 id="what-a-customs-broker-does" className={seoBlogH2Class}>
          What a Customs Broker Does
        </h2>
        <p className={seoBlogPClass}>Whatever name is used, the work is the same:</p>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          <ul className="space-y-3">
            {brokerDuties.map((duty) => (
              <li
                key={duty}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>{duty}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={seoBlogPClass}>
          See our step-by-step guide to the{' '}
          <Link href="/blogs/customs-clearance-process-in-india" className={seoBlogLinkClass}>
            customs clearance process in India
          </Link>
          .
        </p>
      </section>

      {/* Do You Need a Licence? */}
      <section className="space-y-5">
        <h2 id="do-you-need-a-licence" className={seoBlogH2Class}>
          Do You Need a Licence?
        </h2>
        <p className={seoBlogPClass}>
          A person who carries on business as a customs broker needs a licence under the Customs
          Act and the licensing regulations. Before you appoint anyone to file customs declarations
          for you:
        </p>
        <ol className="space-y-3.5">
          {licenceChecklist.map((step, idx) => (
            <li
              key={step}
              className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5"
            >
              <span
                className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
                {idx + 1}. {step}
              </span>
            </li>
          ))}
        </ol>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/75 p-4 sm:p-5 flex items-start gap-3 border-l-4 border-l-[#D97706]">
          <AlertTriangle
            className="w-5 h-5 text-[#B45309] flex-shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-[14.5px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
            If an agent cannot or will not show a licence, treat that as a red flag. Verify licence
            details directly with the relevant customs authority before authorising filings, and do
            not assume an informal &ldquo;clearing agent&rdquo; holds a valid licence.
          </p>
        </div>
      </section>

      {/* CHA vs Freight Forwarder */}
      <section className="space-y-4">
        <h2 id="cha-vs-freight-forwarder" className={seoBlogH2Class}>
          CHA vs Freight Forwarder
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs flex items-start gap-4 border-l-4 border-l-brand-yellow">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Truck className="w-5 h-5" />
          </span>
          <div className="space-y-3">
            <p className={seoBlogPClass}>
              A CHA, or customs broker, handles customs formalities. A freight forwarder arranges
              the journey itself: carrier bookings, transport, documents and tracking. Holding a
              freight forwarding arrangement does not automatically mean a company holds a customs
              broker licence, as the two roles are licensed and regulated separately. Many
              businesses need both, and where a provider holds the appropriate credentials to offer
              both under one team, documents and cargo can stay aligned. Read more in our guide to{' '}
              <Link
                href="/blogs/what-is-freight-forwarding-guide-for-indian-businesses"
                className={seoBlogLinkClass}
              >
                what freight forwarding is
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Industry Bodies You Will Hear About */}
      <section className="space-y-4">
        <h2 id="industry-bodies-you-will-hear-about" className={seoBlogH2Class}>
          Industry Bodies You Will Hear About
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-[#fbfcfc] p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Building2 className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Customs brokers in India often belong to local associations, such as the Chennai Customs
            Brokers Association, and to a national federation, the Federation of Freight
            Forwarders&rsquo; Associations in India (FFFAI). Membership is not a substitute for a
            licence and does not prove that a firm is licensed, though it can be a useful sign that
            a firm is established in the trade. Always check the customs broker licence separately
            alongside any association memberships.
          </p>
        </div>
      </section>

      {/* How to Choose a Customs Broker */}
      <section className="space-y-5">
        <h2 id="how-to-choose-a-customs-broker" className={seoBlogH2Class}>
          How to Choose a Customs Broker
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <ShieldCheck className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">
              Key checks before appointing an agent
            </h3>
          </div>
          <ul className="space-y-3">
            {selectionPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <FileCheck2
                  className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={seoBlogPClass}>
          Our{' '}
          <Link
            href="/blogs/how-to-choose-a-logistics-company-in-chennai"
            className={seoBlogLinkClass}
          >
            checklist for choosing a logistics company in Chennai
          </Link>{' '}
          covers the wider questions.
        </p>
      </section>

      {/* How KPS Helps */}
      {/*
        EDITORIAL TODO FOR KPS CUSTOMS TEAM (INTERNAL ONLY — DO NOT EXPOSE IN RENDERED HTML):
        1. Confirm whether KPS directly holds the relevant customs broker licence.
        2. Confirm the exact legal entity named on that licence.
        3. Confirm whether the licence number may be published publicly on this page.
        4. Confirm which customs brokerage activities KPS performs directly versus coordinates through partners.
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
              Our customs team supports document preparation, ICEGATE declaration workflows,
              classification and duty guidance, and coordination with terminals until cargo release,
              while our freight and transport teams move the cargo. Exact licence credentials and
              written scope details can be confirmed with our customs desk upon request. Read about{' '}
              <Link href="/customs-house-agent-chennai" className={seoBlogLinkClass}>
                what a customs house agent does in Chennai
              </Link>
              ,{' '}
              <Link href="/customs-broker-chennai" className={seoBlogLinkClass}>
                how to choose a customs broker in Chennai
              </Link>
              , and our{' '}
              <Link href="/services/customs-brokerage" className={seoBlogLinkClass}>
                customs clearance services
              </Link>
              .
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-sm">
            {[
              {
                href: '/customs-house-agent-chennai',
                label: 'CHA Services in Chennai',
              },
              {
                href: '/customs-broker-chennai',
                label: 'Customs Broker in Chennai',
              },
              {
                href: '/services/customs-brokerage',
                label: 'Customs Brokerage Overview',
              },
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

      {/* Need a Customs Broker? CTA */}
      <SeoBlogQuoteCta
        headingId="need-a-customs-broker-heading"
        heading="Need a Customs Broker?"
        body="Tell us what you are importing or exporting and when it needs to move, and we will send a clear plan and written quote."
      />

      {/* Visible editorial review status note */}
      <div
        role="note"
        className="rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs sm:text-sm text-brand-gray-dark flex items-start gap-2.5"
      >
        <ShieldAlert className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-semibold text-brand-green-dark leading-relaxed">
          Licensing terminology and regulatory references should be confirmed by the KPS customs
          team before publication.
        </p>
      </div>
    </SeoBlogShell>
  );
}
