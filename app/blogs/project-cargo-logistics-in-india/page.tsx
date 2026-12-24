import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Anchor,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Scale,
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

const PAGE_URL = 'https://kpsgroups.net/blogs/project-cargo-logistics-in-india';
const PUBLISHED_DATE = '2026-12-06';
const COVER_IMAGE = encodeURI('/images/Project Cargo Logistics in India.webp');
const COVER_IMAGE_URL = `https://kpsgroups.net${COVER_IMAGE}`;
const META_DESCRIPTION =
  'A complete guide to project cargo logistics in India: break bulk, RoRo, ODC road moves, permits, customs, costs and how to choose a provider.';

export const metadata: Metadata = {
  title: 'Project Cargo Logistics in India: A Complete Guide | KPS',
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Project Cargo Logistics in India: A Complete Guide | KPS',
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
        alt: 'Project Cargo Logistics in India: A Complete Guide cover illustration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Project Cargo Logistics in India: A Complete Guide | KPS',
    description: META_DESCRIPTION,
    images: [COVER_IMAGE_URL],
  },
};

const faqs = [
  {
    question: 'What is project cargo?',
    answer:
      'Cargo that is too large, heavy, valuable or complex for standard shipping, usually as part of an industrial or infrastructure project. Examples include machinery, transformers, turbines and large fabricated units.',
  },
  {
    question: 'What is break bulk cargo?',
    answer:
      'Cargo that is loaded onto a vessel piece by piece because it is too large or heavy for a container.',
  },
  {
    question: 'Do I need permission to move oversized cargo by road in India?',
    answer:
      'Usually yes. Cargo that exceeds the legal dimension or weight limits generally needs permission from the relevant transport or highway authorities, and it may need pilot or escort vehicles. Your provider should tell you what applies to your route.',
  },
  {
    question: 'How early should I plan a project cargo move?',
    answer:
      'As early as you can, ideally as soon as the equipment specifications and the delivery date are known. Surveys, permissions and vessel bookings all take time.',
  },
  {
    question: 'How is project cargo priced?',
    answer:
      "There is no standard rate. The price depends on the cargo's size and weight, the route, the equipment, port handling, permits, timing and insurance. A written quote should list each part.",
  },
];

// Single JSON-LD @graph matching visible copy; publisher references site org @id.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Project Cargo Logistics in India: A Complete Guide',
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
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Project Cargo Logistics in India',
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
  { id: 'what-is-project-cargo', label: 'What Is Project Cargo?' },
  { id: 'project-cargo-vs-standard-freight', label: 'Project Cargo vs Standard Freight' },
  { id: 'ways-to-move-project-cargo', label: 'Ways to Move Project Cargo' },
  { id: 'project-cargo-process-step-by-step', label: 'The Project Cargo Process, Step by Step' },
  { id: 'road-moves-in-india-permissions-and-escorts', label: 'Road Moves in India: Permissions and Escorts' },
  { id: 'customs-and-documentation', label: 'Customs and Documentation' },
  { id: 'risks-and-how-to-manage-them', label: 'Risks and How to Manage Them' },
  { id: 'insurance-and-liability', label: 'Insurance and Liability' },
  { id: 'what-affects-the-cost', label: 'What Affects the Cost' },
  { id: 'how-to-choose-a-project-cargo-provider', label: 'How to Choose a Project Cargo Provider' },
  { id: 'industries-that-use-project-cargo-services', label: 'Industries That Use Project Cargo Services' },
  { id: 'how-kps-handles-project-cargo', label: 'How KPS Handles Project Cargo' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const comparisonRows = [
  {
    factor: 'Cargo',
    standard: 'Boxed, palletised or containerised goods',
    project: 'Large, heavy, high-value or irregular pieces',
  },
  {
    factor: 'Planning',
    standard: 'A booking and standard documents',
    project: 'Surveys, drawings, method plans and permissions',
  },
  {
    factor: 'Equipment',
    standard: 'Standard containers and trucks',
    project: 'Special containers, trailers, cranes and lashing',
  },
  {
    factor: 'Risk',
    standard: 'Routine handling risks',
    project: 'High cost of damage or delay to the whole project',
  },
  {
    factor: 'Timing',
    standard: 'A schedule',
    project: 'Tied to project milestones',
  },
];

const movementMethods = [
  {
    method: 'Standard container',
    description: 'A closed 20 ft or 40 ft container',
    bestFor: 'Cargo that fits and does not need special handling',
  },
  {
    method: 'Open top or flat rack container',
    description: 'Containers with no roof, or with no sides or roof',
    bestFor: 'Tall, wide or heavy pieces that cannot be loaded through the doors',
  },
  {
    method: 'Break bulk',
    description: 'Cargo loaded and discharged piece by piece, not in a container',
    bestFor: 'Pieces too large or heavy for a container',
  },
  {
    method: 'RoRo (roll-on, roll-off)',
    description: 'Wheeled or self-propelled cargo driven or towed onto the vessel',
    bestFor: 'Vehicles, trailers and wheeled equipment',
  },
  {
    method: 'Road transport (ODC)',
    description: 'Over dimensional cargo moved on specialised trailers',
    bestFor: 'Port to site, factory to port and site to site moves',
  },
];

const processSteps = [
  {
    title: 'Review the cargo and the project.',
    body: 'Collect dimensions, weight, drawings, lifting points, centre of gravity and the required delivery date.',
  },
  {
    title: 'Survey the route and ports.',
    body: 'Check roads, bridges, turns, overhead lines and port facilities before any equipment is chosen.',
  },
  {
    title: 'Plan the method and the equipment.',
    body: 'Select the vessel or container type, cranes, trailers and lashing to suit the cargo.',
  },
  {
    title: 'Arrange permissions and customs.',
    body: 'Organise road permissions and escorts where needed, and prepare the customs documents.',
  },
  {
    title: 'Book the vessel and the port slot.',
    body: 'Confirm sailing, discharge and handling arrangements.',
  },
  {
    title: 'Load and secure the cargo.',
    body: 'Supervise loading, balance the load and lash it for the journey.',
  },
  {
    title: 'Transit.',
    body: 'The cargo moves by sea, with tracking and updates.',
  },
  {
    title: 'Discharge and port handling.',
    body: 'The cargo is unloaded and cleared through customs.',
  },
  {
    title: 'Move to site.',
    body: 'The cargo travels by road on the approved route with the right escorts.',
  },
  {
    title: 'Deliver and hand over.',
    body: 'The cargo is positioned at the site and the paperwork is closed out.',
  },
];

const roadMovePractices = [
  'A route survey to find bridges, turns and overhead obstructions that could block the move',
  'Pilot or escort vehicles in front of and behind the load, and sometimes a police or transport department escort in sensitive areas',
  'Supervision at bridges and other constraints, with controlled traffic where required',
  'Planning for approval time, because permissions are not automatic',
];

const customsDocuments = [
  'Commercial invoice and a detailed packing list with dimensions and weights',
  'Technical drawings and cargo specifications',
  'Bill of lading (sea) or air waybill (air)',
  'Importer Exporter Code (IEC)',
  'Licences or certificates for regulated equipment',
  'The customs declaration, filed through ICEGATE',
];

const riskRows = [
  {
    risk: 'Damage during handling',
    mitigation: 'Use the right equipment, trained crews and supervised lashing',
  },
  {
    risk: 'A route that cannot take the load',
    mitigation: 'Survey the route before choosing equipment',
  },
  {
    risk: 'Permit delays',
    mitigation: 'Apply early and build approval time into the schedule',
  },
  {
    risk: 'Wrong weight or dimensions declared',
    mitigation: 'Verify measurements and the centre of gravity before booking',
  },
  {
    risk: 'Schedule slips',
    mitigation: 'Plan buffers around sailing dates, customs and road moves',
  },
  {
    risk: 'Uninsured loss',
    mitigation: 'Agree the insurance cover before the cargo moves',
  },
];

const costDrivers = [
  'Weight and dimensions of the cargo',
  'Distance, route and the mode or modes used',
  'Special containers, vessels, cranes or trailers',
  'Port handling, lashing and supervision',
  'Permits, escorts and any road restrictions',
  'Customs and documentation',
  'Timing, including urgent moves and waiting time',
  'Insurance',
];

const providerCriteria = [
  'Experience with cargo like yours, shown through examples or case studies',
  'A clear, written plan for the route, equipment and permissions',
  'In-house or well-managed customs support',
  'A named contact who stays with the project',
  'Realistic timelines, not promises that ignore permits, ports and weather',
  'References from clients who have moved similar cargo',
];

export default function ProjectCargoLogisticsIndiaBlogPage() {
  return (
    <SeoBlogShell
      heroTitle="Project Cargo Logistics in India: A Complete Guide"
      breadcrumbTitle="Project Cargo Logistics in India"
      badge="Project Logistics"
      category="Project Cargo"
      coverImage={{
        src: COVER_IMAGE,
        alt: 'Project Cargo Logistics in India: A Complete Guide cover illustration',
      }}
      publishedDate={PUBLISHED_DATE}
      publishedLabel="December 6, 2026"
      lastReviewed={{
        label: 'Pending KPS Project Team Review',
        isPending: true,
      }}
      complianceNotice="Technical & Compliance Review Pending: The road movement, over dimensional cargo (ODC), statutory permission, escort, and insurance sections in this guide await review by the KPS Project Logistics team before public publication. Rules, permits, and escort conditions vary by state and route—always confirm current requirements for your consignment."
      intro="Project cargo is cargo that is too large, too heavy, too valuable or too complex to move as ordinary freight, usually because it is part of a larger industrial or infrastructure project. Moving it takes planning, specialist equipment, permissions and careful handling at every stage. This guide explains what project cargo is, the ways to move it, how a project move is planned, what the road rules mean in India and how to choose a provider."
      tocSections={tocSections}
      schema={schema}
      secondaryFooterLink={{
        href: '/services/project-logistics',
        label: 'Explore Project Cargo Logistics',
      }}
    >
      {/* What Is Project Cargo? */}
      <section className="space-y-4">
        <h2 id="what-is-project-cargo" className={seoBlogH2Class}>
          What Is Project Cargo?
        </h2>
        <p className={seoBlogPClass}>
          Project cargo is any consignment that needs special planning because of its size, weight,
          value or the project it belongs to. Typical examples include transformers, turbines and
          generators, boilers, pressure vessels, mining and construction equipment, industrial plant
          and large fabricated structures.
        </p>
        <p className={seoBlogPClass}>
          The cargo is often a single piece that cannot be split, and it usually has to arrive on a
          specific date so the rest of the project can proceed. A delay on one item can hold up an
          entire installation.
        </p>
      </section>

      {/* Project Cargo vs Standard Freight */}
      <section className="space-y-5">
        <h2 id="project-cargo-vs-standard-freight" className={seoBlogH2Class}>
          Project Cargo vs Standard Freight
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/5">
                    Factor
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/5">
                    Standard freight
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-2/5">
                    Project cargo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {comparisonRows.map((row, idx) => (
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
                      {row.standard}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.project}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Ways to Move Project Cargo */}
      <section className="space-y-5">
        <h2 id="ways-to-move-project-cargo" className={seoBlogH2Class}>
          Ways to Move Project Cargo
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-green">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-brand-green-dark text-white text-sm">
                  <th scope="col" className="py-3.5 px-5 font-bold w-1/4">
                    Method
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-[38%]">
                    What it is
                  </th>
                  <th scope="col" className="py-3.5 px-5 font-bold w-[37%]">
                    Best for
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-muted text-sm sm:text-[15px]">
                {movementMethods.map((row, idx) => (
                  <tr
                    key={row.method}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-brand-gray-light/60'}
                  >
                    <th
                      scope="row"
                      className="py-3.5 px-5 font-bold text-brand-green-dark align-top"
                    >
                      {row.method}
                    </th>
                    <td className="py-3.5 px-5 text-brand-gray-dark align-top leading-relaxed">
                      {row.description}
                    </td>
                    <td className="py-3.5 px-5 text-brand-gray align-top leading-relaxed">
                      {row.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={seoBlogPClass}>
          Many projects combine methods, for example a flat rack by sea followed by a specialised
          trailer by road. Ask your provider to explain why a method suits your cargo. For a closer
          comparison of crane-lifted piece moves versus wheeled vessel loading, read our guide to{' '}
          <Link href="/blogs/break-bulk-vs-roro-shipping" className={seoBlogLinkClass}>
            break bulk vs RoRo shipping
          </Link>
          .
        </p>
      </section>

      {/* The Project Cargo Process, Step by Step */}
      <section className="space-y-6">
        <h2 id="project-cargo-process-step-by-step" className={seoBlogH2Class}>
          The Project Cargo Process, Step by Step
        </h2>
        <ol className="space-y-4">
          {processSteps.map((step, idx) => (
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

      {/* Road Moves in India: Permissions and Escorts */}
      <section className="space-y-5">
        <h2 id="road-moves-in-india-permissions-and-escorts" className={seoBlogH2Class}>
          Road Moves in India: Permissions and Escorts
        </h2>
        <p className={seoBlogPClass}>
          Over dimensional cargo is cargo carried as a single piece that exceeds the dimension limits
          set under the Central Motor Vehicles Rules, or that sticks out beyond the vehicle
          platform. Moving it on public roads usually needs permission from the transport or highway
          authorities, and the conditions depend on the cargo and the route.
        </p>
        <p className={seoBlogPClass}>In practice that means:</p>
        <ul className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3">
          {roadMovePractices.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
            >
              <Truck className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className={seoBlogPClass}>
          Insurers may also ask for a route survey report before they cover an over dimensional
          movement. Rules and procedures vary by state and route, so confirm the current
          requirements with your provider. Read more on our page about{' '}
          <Link href="/services/odc" className={seoBlogLinkClass}>
            ODC transport in Chennai
          </Link>
          .
        </p>
      </section>

      {/* Customs and Documentation */}
      <section className="space-y-5">
        <h2 id="customs-and-documentation" className={seoBlogH2Class}>
          Customs and Documentation
        </h2>
        <p className={seoBlogPClass}>
          Project shipments usually need more paperwork than standard freight:
        </p>
        <ul className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs border-l-4 border-l-brand-yellow space-y-3">
          {customsDocuments.map((doc) => (
            <li
              key={doc}
              className="flex items-start gap-3 text-[15px] sm:text-base text-brand-gray-dark leading-relaxed"
            >
              <FileText
                className="w-4 h-4 text-brand-green flex-shrink-0 mt-1.5"
                aria-hidden="true"
              />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
        <p className={seoBlogPClass}>
          Clearance is easier when the description, value and weights agree across every document.
          For the details, see our guides to{' '}
          <Link href="/import-customs-clearance-chennai" className={seoBlogLinkClass}>
            import customs clearance
          </Link>{' '}
          and{' '}
          <Link href="/export-customs-clearance-chennai" className={seoBlogLinkClass}>
            export customs clearance
          </Link>
          , and our overview of the{' '}
          <Link href="/blogs/customs-clearance-process-in-india" className={seoBlogLinkClass}>
            customs clearance process in India
          </Link>
          .
        </p>
      </section>

      {/* Risks and How to Manage Them */}
      <section className="space-y-5">
        <h2 id="risks-and-how-to-manage-them" className={seoBlogH2Class}>
          Risks and How to Manage Them
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-white overflow-hidden shadow-xs border-t-4 border-t-brand-yellow">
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

      {/* Insurance and Liability */}
      <section className="space-y-4">
        <h2 id="insurance-and-liability" className={seoBlogH2Class}>
          Insurance and Liability
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 flex items-start gap-4 border-l-4 border-l-brand-green">
          <span
            className="w-10 h-10 rounded-xl bg-brand-green-bg text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <ShieldCheck className="w-5 h-5" />
          </span>
          <p className={seoBlogPClass}>
            Project cargo is high in value, so check what cover applies at each stage: loading, sea
            or air transit, port handling and road movement. Ask what the provider&apos;s liability
            is, what is covered by your own cargo insurance and what evidence (such as a route
            survey report) the insurer needs. Settle this before the cargo moves, not after a claim.
          </p>
        </div>
      </section>

      {/* What Affects the Cost */}
      <section className="space-y-5">
        <h2 id="what-affects-the-cost" className={seoBlogH2Class}>
          What Affects the Cost
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-brand-green-dark">
            <Scale className="w-5 h-5 text-brand-green flex-shrink-0" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-bold">Main project cargo cost factors</h3>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {costDrivers.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl bg-white border border-brand-gray-muted p-3.5 text-[14.5px] sm:text-[15px] text-brand-gray-dark leading-relaxed"
              >
                <CheckCircle2
                  className="w-4 h-4 text-brand-green flex-shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={seoBlogPClass}>
          Ask for a written quote that lists each item, so you can compare providers on the same
          basis.
        </p>
      </section>

      {/* How to Choose a Project Cargo Provider */}
      <section className="space-y-5">
        <h2 id="how-to-choose-a-project-cargo-provider" className={seoBlogH2Class}>
          How to Choose a Project Cargo Provider
        </h2>
        <ul className="rounded-2xl border border-brand-gray-muted bg-white p-5 sm:p-6 shadow-xs space-y-3">
          {providerCriteria.map((item) => (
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
          Our{' '}
          <Link
            href="/blogs/how-to-choose-a-logistics-company-in-chennai"
            className={seoBlogLinkClass}
          >
            checklist for choosing a logistics company in Chennai
          </Link>{' '}
          covers the wider questions to ask.
        </p>
      </section>

      {/* Industries That Use Project Cargo Services */}
      <section className="space-y-4">
        <h2 id="industries-that-use-project-cargo-services" className={seoBlogH2Class}>
          Industries That Use Project Cargo Services
        </h2>
        <p className={seoBlogPClass}>
          Project cargo logistics in India supports energy, infrastructure, mining, automotive and
          manufacturing projects, along with contractors who need heavy equipment delivered to a
          plant or site.
        </p>
      </section>

      {/* How KPS Handles Project Cargo */}
      <section className="space-y-5">
        <h2 id="how-kps-handles-project-cargo" className={seoBlogH2Class}>
          How KPS Handles Project Cargo
        </h2>
        <div className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-7 space-y-4 border-l-4 border-l-brand-yellow">
          <div className="flex items-start gap-3">
            <Anchor className="w-5 h-5 text-brand-green flex-shrink-0 mt-1" aria-hidden="true" />
            <p className={seoBlogPClass}>
              KPS Worldwide Logistics has handled cargo for Indian trade from Chennai since 1985. Our{' '}
              <Link href="/services/project-logistics" className={seoBlogLinkClass}>
                project cargo logistics
              </Link>{' '}
              service covers break bulk operations, port handling and stevedoring coordination, RoRo
              shipping, heavy machinery transportation and static cargo transportation, with route and
              move planning done before the cargo moves. Our team also handles{' '}
              <Link href="/services/odc" className={seoBlogLinkClass}>
                over dimensional cargo
              </Link>{' '}
              on the road and{' '}
              <Link href="/services/containerized-cargo" className={seoBlogLinkClass}>
                sea freight services
              </Link>{' '}
              for container-based moves, together with the customs work, so one team plans the whole
              chain.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1 text-sm">
            {[
              { href: '/services/project-logistics', label: 'Project Cargo Logistics' },
              { href: '/services/odc', label: 'Over Dimensional Cargo (ODC)' },
              { href: '/services/containerized-cargo', label: 'Sea Freight Services' },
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

      {/* Planning a Project Move? CTA */}
      <SeoBlogQuoteCta
        headingId="planning-a-project-move-heading"
        heading="Planning a Project Move?"
        body="Tell us what you need to move, where it is going and when it must arrive, and we will plan the route and the equipment and send a written quote."
      />
    </SeoBlogShell>
  );
}
