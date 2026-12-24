import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  Anchor,
  CheckCircle2,
  ClipboardCheck,
  Globe2,
  Lock,
  Scale,
  ShieldAlert,
  Warehouse,
} from 'lucide-react';
import {
  SeoBlogFaqSection,
  SeoBlogQuoteCta,
  SeoBlogShell,
  seoBlogH2Class,
  seoBlogLinkClass,
  seoBlogPClass,
} from '@/components/blogs/SeoBlogPrimitives';

const PAGE_URL = 'https://kpsgroups.net/blogs/ftwz-vs-bonded-warehouse-india';
const PUBLISHED_DATE = '2026-12-24';
const COVER_IMAGE = '/images/ftwz-vs-bonded-warehouse-india.webp';
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'FTWZ vs bonded warehouse in India: how each treats customs duty, storage time and handling, and which suits importers and re-exporters.';

export const metadata: Metadata = {
  title: 'FTWZ vs Bonded Warehouse in India: Key Differences | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'FTWZ vs Bonded Warehouse in India: Key Differences | KPS',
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
        alt: 'FTWZ vs Bonded Warehouse in India: Which Should You Use? cover illustration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FTWZ vs Bonded Warehouse in India: Key Differences | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'Is an FTWZ the same as a bonded warehouse?',
    answer:
      'No. Both defer customs duty, but an FTWZ is a special category of SEZ for trading, warehousing and re-export and allows value-added handling, while a bonded warehouse is mainly for storing imported goods until duty is paid and has storage time limits.',
  },
  {
    question: 'Can I re-export goods from an FTWZ?',
    answer:
      'Yes. Goods re-exported from an FTWZ can leave without Indian customs duty, following the customs procedure.',
  },
  {
    question: 'Do I pay duty when goods enter an FTWZ?',
    answer:
      'No duty is charged at that point. Duty and taxes become payable when the goods are released into the domestic market.',
  },
  {
    question: 'Which is cheaper?',
    answer:
      'It depends on the storage period, handling and compliance costs, and the duty you defer. Compare the total cost, not just the storage rate.',
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'FTWZ vs Bonded Warehouse in India: Which Should You Use?',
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
        { '@type': 'ListItem', position: 3, name: 'FTWZ vs Bonded Warehouse', item: PAGE_URL },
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
  { id: 'what-is-a-bonded-warehouse', label: 'What Is a Bonded Warehouse?' },
  { id: 'what-is-an-ftwz', label: 'What Is an FTWZ?' },
  { id: 'key-differences', label: 'Key Differences' },
  { id: 'when-a-bonded-warehouse-fits', label: 'When a Bonded Warehouse Fits' },
  { id: 'when-an-ftwz-fits', label: 'When an FTWZ Fits' },
  { id: 'what-about-a-regular-warehouse', label: 'What About a Regular Warehouse?' },
  { id: 'questions-to-ask-before-you-choose', label: 'Questions to Ask Before You Choose' },
  { id: 'compliance-and-tax-get-advice', label: 'Compliance and Tax: Get Advice' },
  { id: 'how-kps-helps', label: 'How KPS Helps' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const differenceRows = [
  {
    factor: 'Purpose',
    bonded: 'Storing imported goods under customs control until duty is paid',
    ftwz: 'Warehousing, trading and re-export',
  },
  {
    factor: 'Customs duty',
    bonded: 'Deferred until the goods are cleared for domestic use',
    ftwz: 'Deferred until the goods are released into the domestic market',
  },
  {
    factor: 'Storage time',
    bonded: 'Time limits apply, with extensions subject to approval',
    ftwz: 'Depends on the approval and terms of the unit',
  },
  {
    factor: 'Value-added work',
    bonded: 'Limited',
    ftwz: 'Repacking, relabelling, kitting and consolidation allowed',
  },
  {
    factor: 'Re-export',
    bonded: 'Possible, following the procedure',
    ftwz: 'Possible without Indian customs duty, following the procedure',
  },
  {
    factor: 'Part release',
    bonded: 'Possible, following the procedure',
    ftwz: 'Release in parts as sales require',
  },
  {
    factor: 'Best for',
    bonded: 'Simple duty deferral on imports',
    ftwz: 'Traders, distributors and re-exporters holding stock',
  },
];

const bondedFits = [
  'You import goods and want to defer duty until you sell or use them',
  'You do not need much handling or processing of the goods',
  'Your storage period is short and predictable',
  'You are comfortable with the bond conditions and the compliance duties',
];

const ftwzFits = [
  'You hold stock for uncertain demand and want to release it in parts',
  'You re-export to other countries from an Indian hub',
  'You import high-value or slow-moving goods and want to avoid paying duty up front',
  'You need to repack, relabel or consolidate goods before sale',
];

const evaluationQuestions = [
  'How long do I expect to hold the goods, and does the facility allow it?',
  'Will I release the goods in parts, re-export them or both?',
  'Do I need repacking, relabelling or consolidation?',
  'What approvals and paperwork does the facility require from me?',
  'What are the storage, handling and compliance costs compared with the duty I would defer?',
  'How are GST and other taxes treated for my kind of transaction? Confirm this with your tax adviser.',
  'Who handles the customs filings for movement into and out of the facility?',
];

export default function FtwzVsBondedWarehouseIndiaBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="FTWZ vs Bonded Warehouse in India: Which Should You Use?"
      breadcrumbTitle="FTWZ vs Bonded Warehouse"
      badge="Customs & Warehousing Guide"
      category="Warehousing & FTWZ"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'FTWZ vs Bonded Warehouse in India: Which Should You Use? cover illustration',
        width: 1024,
        height: 1024,
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 24, 2026"
      lastReviewed={{
        label: 'Pending Customs, Tax & KPS Role Confirmation',
        isPending: true,
      }}
      complianceNotice="Publication Gate Notice: This guide provides general editorial context on FTWZ and bonded warehousing and is not legal, customs, or tax advice. Rules, approvals, GST treatment, and facility terms vary and change over time. Before production publication, have a qualified customs adviser or chartered accountant review the comparison table and tax wording, and confirm KPS Worldwide Logistics's exact operational role in FTWZ and bonded storage."
      intro="Both a bonded warehouse and a Free Trade Warehousing Zone (FTWZ) let importers store goods without paying customs duty up front. The difference is in what you can do with the goods while they are there, how long you can keep them and how the facility is regulated. In general, a bonded warehouse suits straightforward duty deferral on imported goods, while an FTWZ suits traders and distributors who hold stock for later sale, re-export or value-added handling. This guide compares them, and you should confirm current rules with a customs adviser before you decide."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/ftwz',
        label: 'Explore FTWZ Warehousing Services',
      }}
    >
      {/* What Is a Bonded Warehouse? */}
      <section className="space-y-4">
        <h2 id="what-is-a-bonded-warehouse" className={seoBlogH2Class}>
          What Is a Bonded Warehouse?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4 border-l-4 border-l-brand-green">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Lock className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            A customs bonded warehouse is a licensed facility where imported goods can be stored
            under customs control. Duty is deferred, and it becomes payable when the goods are
            cleared for use in the domestic market. If the goods are exported again, they can leave
            without the domestic duty being paid. Storage time limits apply, and the importer has to
            meet the conditions of the bond.
          </p>
        </div>
      </section>

      {/* What Is an FTWZ? */}
      <section className="space-y-4">
        <h2 id="what-is-an-ftwz" className={seoBlogH2Class}>
          What Is an FTWZ?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs flex items-start gap-4 border-l-4 border-l-brand-yellow">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Globe2 className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            An FTWZ is a special category of Special Economic Zone created for warehousing, trading
            and re-export, rather than manufacturing, under the SEZ Act, 2005. Goods can enter the
            zone without customs duty being charged at that point. Duty and taxes are payable when
            goods are released into the domestic market, and goods that are re-exported leave without
            Indian customs duty, subject to the procedures. Value-added handling such as repacking,
            relabelling, kitting and consolidation can be done while the goods stay duty-deferred,
            subject to the facility&apos;s applicable approvals and procedures.
          </p>
        </div>
      </section>

      {/* Key Differences */}
      <section className="space-y-5">
        <h2 id="key-differences" className={seoBlogH2Class}>
          Key Differences
        </h2>
        <p className={seoBlogPClass}>
          This is a general comparison. Rules, approvals and tax treatment vary by facility and
          change over time, so confirm the details for your case.
        </p>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/5">
                    Feature
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/5">
                    Customs bonded warehouse
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/5">
                    FTWZ
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {differenceRows.map((row, idx) => (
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
                      {row.bonded}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.ftwz}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* When a Bonded Warehouse Fits */}
      <section className="space-y-5">
        <h2 id="when-a-bonded-warehouse-fits" className={seoBlogH2Class}>
          When a Bonded Warehouse Fits
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Lock className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Best suited for customs bonded storage</h3>
          </div>
          <ul className="space-y-3">
            {bondedFits.map((item) => (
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

      {/* When an FTWZ Fits */}
      <section className="space-y-5">
        <h2 id="when-an-ftwz-fits" className={seoBlogH2Class}>
          When an FTWZ Fits
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-yellow space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Globe2 className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Best suited for an FTWZ hub</h3>
          </div>
          <ul className="space-y-3">
            {ftwzFits.map((item) => (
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

      {/* What About a Regular Warehouse? */}
      <section className="space-y-4">
        <h2 id="what-about-a-regular-warehouse" className={seoBlogH2Class}>
          What About a Regular Warehouse?
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-[#fbfcfc] p-5 sm:p-6 flex items-start gap-4">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Warehouse className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            If your goods are cleared at the port and duty is paid on arrival, a regular industrial
            warehouse is simpler and more flexible, because there are no bond or zone conditions to
            meet. It makes the most sense when goods move quickly to customers, or when the duty on
            the goods is low compared with the cost of the extra compliance. See our page on{' '}
            <Link href="/industrial-warehousing-chennai" className={seoBlogLinkClass}>
              industrial warehousing in Chennai
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Questions to Ask Before You Choose */}
      <section className="space-y-5">
        <h2 id="questions-to-ask-before-you-choose" className={seoBlogH2Class}>
          Questions to Ask Before You Choose
        </h2>
        <ol className="space-y-3.5">
          {evaluationQuestions.map((question, idx) => (
            <li
              key={question}
              className="rounded-2xl border border-brand-gray-muted bg-white p-4 sm:p-5 shadow-xs flex items-start gap-3.5"
            >
              <span
                className="w-8 h-8 rounded-full bg-brand-green text-brand-yellow font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <span className="text-[15px] sm:text-base text-brand-gray-dark leading-relaxed font-medium">
                {idx + 1}. {question}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Compliance and Tax: Get Advice */}
      <section className="space-y-4">
        <h2 id="compliance-and-tax-get-advice" className={seoBlogH2Class}>
          Compliance and Tax: Get Advice
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4 border-l-4 border-l-brand-yellow">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <Scale className="w-5 h-5" />
          </span>
          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-bold text-brand-green-dark">
              Confirm facility terms and tax position in writing
            </h3>
            <p className={seoBlogPClass}>
              Duty deferral is only part of the picture. Tax treatment, reporting duties and the
              conditions of the bond or zone vary with your business and the goods, and they can
              change. Before you commit, speak to a customs adviser or chartered accountant, and ask
              the facility operator for its current terms in writing.
            </p>
          </div>
        </div>
      </section>

      {/* How KPS Helps */}
      {/* EDITORIAL GATE: Confirm KPS's exact operational role in FTWZ and bonded storage with the client before public publication. */}
      <section className="space-y-5">
        <h2 id="how-kps-helps" className={seoBlogH2Class}>
          How KPS Helps
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-7 space-y-4 border-l-4 border-l-brand-yellow">
          <div className="flex items-start gap-3">
            <Anchor className="w-5 h-5 text-brand-green flex-shrink-0 mt-1" aria-hidden="true" />
            <p className={seoBlogPClass}>
              KPS Worldwide Logistics has handled cargo for Indian trade from Chennai since 1985. We
              coordinate the freight, the customs filings and the transport around storage, so the
              cargo moves from the port to the facility to your customer under one plan. See our{' '}
              <Link href="/services/ftwz" className={seoBlogLinkClass}>
                FTWZ warehousing
              </Link>{' '}
              page and our explainer on{' '}
              <Link href="/free-trade-warehousing-chennai" className={seoBlogLinkClass}>
                free trade warehousing in Chennai
              </Link>
              , and read about{' '}
              <Link href="/import-customs-clearance-chennai" className={seoBlogLinkClass}>
                import customs clearance
              </Link>
              .
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm">
            {[
              { href: '/services/ftwz', label: 'FTWZ Warehousing Services' },
              {
                href: '/free-trade-warehousing-chennai',
                label: 'Free Trade Warehousing in Chennai',
              },
              { href: '/industrial-warehousing-chennai', label: 'Industrial Warehousing in Chennai' },
              { href: '/import-customs-clearance-chennai', label: 'Import Customs Clearance' },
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

      {/* Not Sure Which Fits Your Cargo? CTA */}
      <SeoBlogQuoteCta
        headingId="not-sure-which-fits-heading"
        heading="Not Sure Which Fits Your Cargo?"
        body="Tell us what you import, how much and for how long you need to store it, and we will help you compare the options."
      />

      {/* Visible footer editorial & compliance review status note */}
      <div
        role="note"
        className="rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs sm:text-sm text-brand-gray-dark flex items-start gap-2.5"
      >
        <ShieldAlert className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-brand-green-dark">
            Last reviewed: 24 December 2026 — editorial review. Customs and tax review pending.
          </p>
          <p className="text-xs text-brand-gray leading-relaxed flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-[#B45309] flex-shrink-0" aria-hidden="true" />
            <span>
              Requires review by a customs adviser or accountant and KPS operational-role
              confirmation prior to public release.
            </span>
          </p>
        </div>
      </div>
    </SeoBlogShell>
  );
}
