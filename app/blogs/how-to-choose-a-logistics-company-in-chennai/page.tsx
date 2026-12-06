import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  SeoBlogFaqSection,
  SeoBlogQuoteCta,
  SeoBlogShell,
  seoBlogH2Class,
  seoBlogLinkClass,
  seoBlogPClass,
} from '@/components/blogs/SeoBlogPrimitives';

const PAGE_URL = 'https://kpsgroups.net/blogs/how-to-choose-a-logistics-company-in-chennai';
const PUBLISHED_DATE = '2026-12-06';
const COVER_IMAGE = encodeURI('/images/Chennai Logistics Company Checklist.webp');
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;

export const metadata: Metadata = {
  title: 'How to Choose a Logistics Company in Chennai | KPS',
  description:
    'A 10-point checklist for choosing a logistics company in Chennai: licences, experience, customs, quotes and red flags to avoid.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'How to Choose a Logistics Company in Chennai | KPS',
    description:
      'A 10-point checklist for choosing a logistics company in Chennai: licences, experience, customs, quotes and red flags to avoid.',
    url: PAGE_URL,
    type: 'article',
    publishedTime: PUBLISHED_DATE,
    modifiedTime: PUBLISHED_DATE,
    images: [
      {
        url: COVER_IMAGE_URL,
        width: 1254,
        height: 1254,
        alt: 'How to Choose a Logistics Company in Chennai: A 10-Point Checklist cover illustration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Choose a Logistics Company in Chennai | KPS',
    description:
      'A 10-point checklist for choosing a logistics company in Chennai: licences, experience, customs, quotes and red flags to avoid.',
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'How much does a logistics company in Chennai charge?',
    answer:
      'There is no standard rate. The cost depends on the cargo, the route, the mode of transport, port and terminal charges, customs and documentation, and any inland transport. Ask for a written quote with a breakdown.',
  },
  {
    question: 'Do I need a customs broker if I already use a freight forwarder?',
    answer:
      'Customs declarations must be filed by the importer or exporter, or by a licensed customs broker on their behalf. Many forwarders have their own customs team or a partner, so ask who does the filing.',
  },
  {
    question: 'Is the cheapest quote the best choice?',
    answer:
      'Not always. Compare what each quote includes, because a low price that leaves out port charges, documentation or customs can end up costing more.',
  },
  {
    question: 'How early should I contact a provider?',
    answer:
      'As early as you can, ideally before the cargo is ready. Early planning lets the provider line up documents, bookings and cut-off dates.',
  },
];

// JSON-LD @graph matches visible article content and FAQs; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'How to Choose a Logistics Company in Chennai: A 10-Point Checklist',
      description:
        'A 10-point checklist for choosing a logistics company in Chennai: licences, experience, customs, quotes and red flags to avoid.',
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
        {
          '@type': 'ListItem',
          position: 3,
          name: 'How to Choose a Logistics Company in Chennai',
          item: PAGE_URL,
        },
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
  { id: 'start-with-what-you-need-to-move', label: 'Start With What You Need to Move' },
  { id: 'providers-in-chennai', label: 'What Kinds of Logistics Providers Work in Chennai' },
  { id: 'ten-things-to-check', label: '10 Things to Check Before You Choose' },
  { id: 'red-flags', label: 'Red Flags to Watch For' },
  { id: 'questions-to-ask', label: 'Questions to Ask Before You Appoint' },
  { id: 'scorecard', label: 'A Simple Scorecard for Comparing Providers' },
  { id: 'how-kps-approaches-it', label: 'How KPS Approaches It' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const cargoBasics = [
  {
    label: 'Cargo',
    detail:
      'type, weight, dimensions and value, and any special handling such as temperature control, fragile goods or oversized pieces.',
  },
  {
    label: 'Direction',
    detail: 'import, export or domestic.',
  },
  {
    label: 'Volume and frequency',
    detail: 'a one-off shipment or a regular programme.',
  },
  {
    label: 'Timeline',
    detail: 'the date the cargo is ready, the date it must arrive and what happens if it is late.',
  },
  {
    label: 'Route',
    detail: 'origin, destination and the ports or airports involved.',
  },
];

const providerTypes = [
  {
    provider: 'Freight forwarder',
    does: 'Arranges sea, air and road transport, bookings and documents',
    when: 'Moving cargo between countries or cities',
  },
  {
    provider: 'Customs broker (CHA)',
    does: 'Files customs declarations and handles clearance',
    when: 'Every import and export',
  },
  {
    provider: 'Transporter',
    does: 'Moves cargo by road, including oversized loads',
    when: 'Port to factory, plant to port',
  },
  {
    provider: 'Warehousing or 3PL provider',
    does: 'Stores and handles goods',
    when: 'Stock held before sale or dispatch',
  },
  {
    provider: 'Project cargo specialist',
    does: 'Plans heavy and oversized moves',
    when: 'Machinery, turbines, plant equipment',
  },
];

const checklistPoints = [
  {
    title: 'Licences and registrations',
    body: 'For customs work, the provider or its customs broker must hold a valid customs broker licence. Ask for the licence number and the customs office that issued it, and check that it is current. Also ask which other registrations apply to the services they offer.',
  },
  {
    title: 'Experience with your type of cargo',
    body: 'A company that moves containers well may not be set up for heavy machinery or temperature-sensitive goods. Ask for examples of similar cargo they have handled.',
  },
  {
    title: 'Coverage at your port or airport',
    body: 'Chennai Port, Kamarajar Port and Kattupalli are different gateways, and the airport cargo terminal has its own procedures. Check which ones the provider uses regularly, and whether it has offices or partners where you need them.',
  },
  {
    title: 'Customs capability',
    body: 'Customs delays are one of the most common causes of lost time and storage charges. Ask whether clearance is handled by the same team or passed to another firm, and who answers when customs raises a query.',
  },
  {
    title: 'Equipment and handling',
    body: 'Check that the provider can supply what your cargo needs: the right containers (open top, flat rack or reefer), trailers for oversized cargo, and supervision of loading and lashing.',
  },
  {
    title: 'Communication',
    body: 'You should know who handles your file, how to reach them and how often you will be updated. Slow answers at the quote stage usually mean slow answers during a delay.',
  },
  {
    title: 'A clear, written quote',
    body: "The quote should show what is included and what is not: freight, port and terminal charges, documentation, the customs service fee, transport, and charges that may apply if cargo is delayed. Customs duty is paid to the government, so it should be shown separately from the provider's own fee.",
  },
  {
    title: 'Documentation and tracking',
    body: 'Ask how you will receive documents such as the bill of lading, air waybill and invoices, and how you can track the shipment.',
  },
  {
    title: 'Insurance and liability',
    body: 'Ask what is covered if cargo is damaged or lost, and whether cargo insurance is available. Read the liability terms before you sign.',
  },
  {
    title: 'References and track record',
    body: 'Ask for client references or case studies, and check independent reviews. A provider with long experience will usually have both.',
  },
];

const redFlags = [
  'The provider cannot or will not show a licence for customs work.',
  'The quote is only verbal, or has no breakdown.',
  "The price is far below everyone else's, which can mean charges are added later.",
  'Answers are vague about who does the customs work.',
  'You are not given a named contact.',
  'Fixed transit or clearance times are promised whatever the port, customs or carrier situation. Good providers give realistic estimates and explain what could change them.',
];

const appointmentQuestions = [
  'Who will handle my shipment, and how do I reach them?',
  'Is customs clearance done in-house, and can I see the licence?',
  'Have you moved cargo like mine before, and can you share an example?',
  'What exactly does your quote include, and what could be charged extra?',
  'What happens if the cargo is held at the port or customs raises a query?',
  'How will I be updated, and how often?',
  'What insurance cover is available?',
  'Can you give me references from current clients?',
];

const scorecardRows = [
  {
    criterion: 'Scope',
    standard: 'The quote lists every service and charge included',
  },
  {
    criterion: 'Customs',
    standard: 'In-house or clearly named customs partner, with a licence you can check',
  },
  {
    criterion: 'Cargo experience',
    standard: 'Specific examples of similar shipments',
  },
  {
    criterion: 'Communication',
    standard: 'A named contact and a clear update routine',
  },
  {
    criterion: 'Terms',
    standard: 'Free storage time, payment terms and liability set out in writing',
  },
  {
    criterion: 'Proof',
    standard: 'References, case studies and independent reviews',
  },
];

const kpsServices = [
  { label: 'Freight Forwarding', href: '/services/freight-forwarding' },
  { label: 'Sea Freight', href: '/services/containerized-cargo' },
  { label: 'Customs Clearance', href: '/services/customs-brokerage' },
  { label: 'Project Cargo Logistics', href: '/services/project-logistics' },
  { label: 'Over Dimensional Cargo', href: '/services/odc' },
  { label: 'Warehousing', href: '/services/ftwz' },
];

export default function ChooseLogisticsCompanyChennaiBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="How to Choose a Logistics Company in Chennai: A 10-Point Checklist"
      breadcrumbTitle="How to Choose a Logistics Company in Chennai"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'How to Choose a Logistics Company in Chennai: A 10-Point Checklist cover illustration',
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 6, 2026"
      intro="The right logistics company in Chennai gets your cargo through the port, customs and onward transport without surprises. The wrong one costs you in delays, storage charges and missed deadlines. This guide gives you a 10-point checklist, the red flags to watch for and the questions to ask before you sign anything."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/logistics-company-chennai',
        label: 'Explore Logistics Services in Chennai',
      }}
    >
      {/* Start With What You Need to Move */}
      <section className="space-y-5">
        <h2 id="start-with-what-you-need-to-move" className={seoBlogH2Class}>
          Start With What You Need to Move
        </h2>
        <p className={seoBlogPClass}>
          Before you compare providers, write down the basics. A provider can only quote accurately if
          you can answer these:
        </p>
        <ul className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          {cargoBasics.map((item) => (
            <li
              key={item.label}
              className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5" aria-hidden="true" />
              <span>
                <strong className="text-brand-green-dark font-bold">{item.label}:</strong> {item.detail}
              </span>
            </li>
          ))}
        </ul>
        <p className={seoBlogPClass}>
          These answers also show you which services you need, which makes it easier to judge who can
          really help.
        </p>
      </section>

      {/* What Kinds of Logistics Providers Work in Chennai */}
      <section className="space-y-5">
        <h2 id="providers-in-chennai" className={seoBlogH2Class}>
          What Kinds of Logistics Providers Work in Chennai
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/4">
                    Provider
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-5/12">
                    What it does
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/3">
                    When you need it
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {providerTypes.map((row, idx) => (
                  <tr key={row.provider} className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}>
                    <td className="py-3.5 px-5 font-bold text-brand-green-dark align-top">
                      {row.provider}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.does}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray align-top leading-relaxed">
                      {row.when}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={seoBlogPClass}>
          Some companies cover several of these. One team handling freight, customs and transport means
          fewer handovers and fewer places for a shipment to stall. If you are deciding whether you need
          a freight forwarder to coordinate those stages, read our guide on{' '}
          <Link
            href="/blogs/what-is-freight-forwarding-guide-for-indian-businesses"
            className={seoBlogLinkClass}
          >
            what is freight forwarding
          </Link>
          .
        </p>
      </section>

      {/* 10 Things to Check Before You Choose */}
      <section className="space-y-6">
        <h2 id="ten-things-to-check" className={seoBlogH2Class}>
          10 Things to Check Before You Choose
        </h2>
        <ol className="space-y-4">
          {checklistPoints.map((point, idx) => (
            <li
              key={point.title}
              className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-green flex gap-4"
            >
              <span
                className="w-9 h-9 rounded-full bg-brand-green text-brand-yellow font-extrabold text-sm flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <div className="space-y-1.5 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-brand-green-dark tracking-tight">
                  {idx + 1}. {point.title}
                </h3>
                <p className="text-[15px] sm:text-base text-brand-gray leading-relaxed">
                  {point.body}
                  {point.title === 'Customs capability' && (
                    <>
                      {' '}
                      Read our step-by-step guide to the{' '}
                      <Link
                        href="/blogs/customs-clearance-process-in-india"
                        className={seoBlogLinkClass}
                      >
                        customs clearance process in India
                      </Link>{' '}
                      to see how declarations and examinations work.
                    </>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Red Flags to Watch For */}
      <section className="space-y-5">
        <h2 id="red-flags" className={seoBlogH2Class}>
          Red Flags to Watch For
        </h2>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6">
          <ul className="space-y-3">
            {redFlags.map((flag) => (
              <li
                key={flag}
                className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
              >
                <AlertTriangle
                  className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-1.5"
                  aria-hidden="true"
                />
                <span>{flag}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions to Ask Before You Appoint */}
      <section className="space-y-5">
        <h2 id="questions-to-ask" className={seoBlogH2Class}>
          Questions to Ask Before You Appoint
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {appointmentQuestions.map((question, idx) => (
            <li
              key={question}
              className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-4 sm:p-5 flex items-start gap-3"
            >
              <span
                className="w-7 h-7 rounded-full bg-brand-green-bg text-brand-green-dark font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <span className="text-[15px] text-brand-gray-dark font-medium leading-relaxed">
                {question}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* A Simple Scorecard for Comparing Providers */}
      <section className="space-y-5">
        <h2 id="scorecard" className={seoBlogH2Class}>
          A Simple Scorecard for Comparing Providers
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/3">
                    What to compare
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/3">
                    What good looks like
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {scorecardRows.map((row, idx) => (
                  <tr key={row.criterion} className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}>
                    <td className="py-3.5 px-5 font-bold text-brand-green-dark align-top">
                      {row.criterion}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.standard}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={seoBlogPClass}>
          Score each provider against these six rows instead of comparing price alone.
        </p>
      </section>

      {/* How KPS Approaches It */}
      <section className="space-y-5">
        <h2 id="how-kps-approaches-it" className={seoBlogH2Class}>
          How KPS Approaches It
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-7 space-y-5 border-l-4 border-l-brand-yellow">
          <p className={seoBlogPClass}>
            KPS Worldwide Logistics has handled cargo for Indian trade from Chennai since 1985. Our
            freight, customs and transport teams work together, so documents, cargo and deadlines stay
            aligned.
          </p>
          <div className="space-y-2.5">
            <p className="text-sm font-bold text-brand-green-dark uppercase tracking-wide">
              We handle:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {kpsServices.map((service) => (
                <li
                  key={service.href}
                  className="flex items-center gap-2 rounded-xl bg-white border border-brand-gray-muted px-3.5 py-2.5 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" aria-hidden="true" />
                  <Link href={service.href} className={seoBlogLinkClass}>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className={seoBlogPClass}>
            To see how we work, read more about KPS as a{' '}
            <Link href="/logistics-company-chennai" className={seoBlogLinkClass}>
              logistics company in Chennai
            </Link>
            . If your shipment involves heavy machinery or oversized equipment, see our guide to{' '}
            <Link href="/blogs/project-cargo-logistics-in-india" className={seoBlogLinkClass}>
              project cargo logistics in India
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <SeoBlogFaqSection faqs={faqs} />

      {/* Planning a Shipment? CTA */}
      <SeoBlogQuoteCta
        headingId="planning-a-shipment-heading"
        heading="Planning a Shipment?"
        body="Tell us what you are moving, where it is going and when it needs to arrive, and we will give you a clear plan and a written quote."
      />
    </SeoBlogShell>
  );
}
