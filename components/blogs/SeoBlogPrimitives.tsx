import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Folder,
  HelpCircle,
  Home,
  Phone,
  User,
} from 'lucide-react';
import PageHero from '@/components/common/PageHero';

export const SEO_BLOG_PHONE_HREF = 'tel:04445088099';
export const SEO_BLOG_HERO_BG =
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80';

export const seoBlogLinkClass =
  'text-brand-green font-semibold underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-green-light transition-colors';
export const seoBlogH2Class =
  'text-2xl sm:text-3xl font-extrabold text-brand-green-dark tracking-tight scroll-mt-28';
export const seoBlogPClass = 'text-[15px] sm:text-[17px] text-brand-gray-dark leading-[1.78]';

export interface SeoBlogTocSection {
  id: string;
  label: string;
}

export interface SeoBlogFaqEntry {
  question: string;
  answer: string;
}

interface SeoBlogShellProps {
  heroTitle: string;
  breadcrumbTitle: string;
  badge?: string;
  publishedDate: string;
  publishedLabel: string;
  lastReviewed?: {
    label: string;
    isPending?: boolean;
  };
  complianceNotice?: string;
  category?: string;
  author?: string;
  coverImage?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  intro: string;
  tocSections: SeoBlogTocSection[];
  schema: Record<string, unknown>;
  secondaryFooterLink: {
    href: string;
    label: string;
  };
  children: ReactNode;
}

/** Shared Server Component layout shell for static SEO blog articles (JSON-LD, hero, breadcrumb, metadata, TOC, footer nav). */
export function SeoBlogShell({
  heroTitle,
  breadcrumbTitle,
  badge = 'Logistics Guide',
  publishedDate,
  publishedLabel,
  lastReviewed,
  complianceNotice,
  category = 'Logistics Guide',
  author = 'KPS Worldwide Logistics Pvt. Ltd.',
  coverImage,
  intro,
  tocSections,
  schema,
  secondaryFooterLink,
  children,
}: SeoBlogShellProps) {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />

      <PageHero title={heroTitle} badge={badge} bgImage={SEO_BLOG_HERO_BG} />

      <section className="py-12 md:py-16 text-brand-gray-dark bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb Trail (mirrors BreadcrumbList schema) */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-brand-gray mb-5 overflow-x-auto pb-1"
            >
              <Link
                href="/"
                className="hover:text-brand-green flex items-center gap-1 flex-shrink-0 transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gray-muted flex-shrink-0" />
              <Link href="/blogs" className="hover:text-brand-green flex-shrink-0 transition-colors">
                Blog
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-brand-gray-muted flex-shrink-0" />
              <span className="text-brand-green-dark font-bold truncate" aria-current="page">
                {breadcrumbTitle}
              </span>
            </nav>

            {/* Back link & Article metadata strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-brand-gray border-y border-brand-gray-muted py-3.5 mb-8">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <div className="flex items-center gap-1.5 font-medium">
                  <Calendar className="w-4 h-4 text-brand-yellow-dark" />
                  <time dateTime={publishedDate}>{publishedLabel}</time>
                </div>
                {lastReviewed && (
                  <div className="flex items-center gap-1.5 font-medium">
                    <Clock
                      className={`w-4 h-4 ${lastReviewed.isPending ? 'text-[#B45309]' : 'text-brand-green'}`}
                      aria-hidden="true"
                    />
                    <span>
                      Last reviewed:{' '}
                      <strong
                        className={
                          lastReviewed.isPending
                            ? 'text-[#B45309] font-semibold'
                            : 'text-brand-green-dark font-semibold'
                        }
                      >
                        {lastReviewed.label}
                      </strong>
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 font-medium">
                  <Folder className="w-4 h-4 text-brand-yellow-dark" />
                  <span>Category: {category}</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                  <User className="w-4 h-4 text-brand-yellow-dark" />
                  <span>Written by: {author}</span>
                </div>
              </div>

              <Link
                href="/blogs"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-green hover:text-brand-green-light transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back to Blog</span>
              </Link>
            </div>

            <article className="space-y-12 md:space-y-14">
              {complianceNotice && (
                <div
                  role="note"
                  className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-brand-gray-dark leading-relaxed"
                >
                  <AlertTriangle
                    className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">{complianceNotice}</p>
                </div>
              )}

              {coverImage ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
                  <figure className="md:col-span-5 w-full max-w-[380px] md:max-w-none mx-auto">
                    <div className="aspect-square w-full rounded-2xl overflow-hidden border border-brand-gray-muted bg-brand-gray-light shadow-md">
                      <img
                        src={coverImage.src}
                        alt={coverImage.alt}
                        width={coverImage.width ?? 1254}
                        height={coverImage.height ?? 1254}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </figure>
                  <p className="md:col-span-7 text-base sm:text-lg text-brand-gray-dark leading-relaxed border-l-4 border-brand-yellow pl-4 sm:pl-6 py-1">
                    {intro}
                  </p>
                </div>
              ) : (
                <p className="text-base sm:text-lg text-brand-gray-dark leading-relaxed border-l-4 border-brand-yellow pl-4 sm:pl-6 py-0.5">
                  {intro}
                </p>
              )}

              {/* Table of Contents */}
              <nav
                aria-label="Article contents"
                className="rounded-2xl border border-brand-gray-muted bg-brand-gray-light p-5 sm:p-6 space-y-3"
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-brand-green-dark">
                  In This Guide
                </p>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  {tocSections.map((section, idx) => (
                    <li key={section.id} className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-brand-yellow-dark flex-shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <a
                        href={`#${section.id}`}
                        className="text-brand-green hover:text-brand-green-light hover:underline underline-offset-2 font-medium transition-colors"
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              {children}

              {/* Footer navigation back to Blog Index */}
              <div className="pt-4 border-t border-brand-gray-muted flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-green-light transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to All Blog Articles</span>
                </Link>
                <Link href={secondaryFooterLink.href} className={`text-sm ${seoBlogLinkClass}`}>
                  {secondaryFooterLink.label}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SeoBlogFaqSection({ faqs }: { faqs: SeoBlogFaqEntry[] }) {
  return (
    <section className="space-y-5">
      <h2 id="faq" className={seoBlogH2Class}>
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {faqs.map((item, idx) => (
          <details
            key={item.question}
            open={idx === 0}
            className="group rounded-2xl border border-brand-gray-muted bg-[#fbfcfc] open:bg-white open:border-brand-green/40 open:shadow-sm transition-colors overflow-hidden"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-4 sm:p-5 text-brand-green-dark [&::-webkit-details-marker]:hidden">
              <h3 className="flex items-center gap-2.5 text-sm sm:text-base font-bold leading-snug">
                <HelpCircle className="w-4 h-4 text-brand-green flex-shrink-0" aria-hidden="true" />
                <span>{item.question}</span>
              </h3>
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-brand-gray-light text-brand-gray group-open:bg-brand-green group-open:text-brand-yellow group-open:rotate-180 transition-transform"
                aria-hidden="true"
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </summary>
            <div className="px-4 pb-4 sm:px-5 sm:pb-5 pl-10 sm:pl-11">
              <p className="text-[14px] sm:text-[15px] text-brand-gray-dark leading-relaxed">{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function SeoBlogQuoteCta({
  headingId,
  heading,
  body,
}: {
  headingId: string;
  heading: string;
  body: string;
}) {
  return (
    <section aria-labelledby={headingId}>
      <div className="relative rounded-2xl sm:rounded-[30px] bg-gradient-to-r from-[#05291E] via-[#084830] to-[#127E4B] text-white shadow-[0_12px_35px_rgba(7,59,44,0.18)] overflow-hidden border border-emerald-800/40 px-5 py-8 sm:px-10 sm:py-12">
        <div className="absolute -right-20 -top-20 w-72 sm:w-96 h-72 sm:h-96 bg-[#22c55e]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4 sm:space-y-5 max-w-2xl">
          <h2 id={headingId} className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-gray-100 leading-relaxed">{body}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/quote"
              className="group inline-flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#FFD54F] active:bg-[#e0a800] text-[#073B2C] font-extrabold px-6 py-3 rounded-xl shadow-xs hover:shadow-md transition-all text-sm"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform stroke-[2.5]" />
            </Link>
            <a
              href={SEO_BLOG_PHONE_HREF}
              aria-label="Call 044 4508 8099"
              className="inline-flex items-center justify-center gap-2 bg-[#073B2C]/50 hover:bg-[#ffc107] hover:text-[#073B2C] border border-[#FFC107]/40 text-white font-bold px-6 py-3 rounded-xl transition-all text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call 044 4508 8099</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
