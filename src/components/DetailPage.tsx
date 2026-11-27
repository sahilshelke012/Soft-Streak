import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, CircleHelp, LayoutGrid } from 'lucide-react';
import { publicPageAt } from '../data/publicPages';
import type { PageSection, PublicPage } from '../data/publicPages';
import { CrmPreview } from './CrmPreview';
import featureCartoon from '../assets/softstreak-feature-cartoon.png';

const cardClass = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7';

function PageSections({ sections, article = false }: { sections: PageSection[]; article?: boolean }) {
  if (!sections.length) return null;

  return (
    <div className={article ? 'mx-auto max-w-4xl space-y-5' : 'grid gap-5 md:grid-cols-2'}>
      {sections.map(({ title, points }) => (
        <section key={title} className={cardClass}>
          <h2 className="text-xl font-bold">{title}</h2>
          {title === 'How it works' || title === 'Example workflow' ? (
            <ol className="mt-4 space-y-3">
              {points.map((point, index) => (
                <li key={point} className="flex gap-3 leading-relaxed text-[#626773]">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-red-50 text-sm font-bold text-[#E52430]">{index + 1}</span>
                  {point}
                </li>
              ))}
            </ol>
          ) : points.length > 1 && !article ? (
            <ul className="mt-4 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed text-[#626773]">
                  <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#E52430]" />
                  {point}
                </li>
              ))}
            </ul>
          ) : (
            points.map((point) => <p key={point} className="mt-3 leading-relaxed text-[#626773]">{point}</p>)
          )}
        </section>
      ))}
    </div>
  );
}

function RelatedPages({ page }: { page: PublicPage }) {
  const destinations = page.related.flatMap((path) => {
    const match = publicPageAt(path);
    if (match) return [match];
    if (path === '/who-we-serve') {
      return [{ path, title: 'Who We Serve', description: 'Explore the Softstreak audiences and their business needs.', category: 'Audience' }];
    }
    return [];
  });
  if (!destinations.length) return null;

  const categories = page.directory ? [...new Set(destinations.map((item) => item.category))] : ['Related pages'];
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-extrabold">{page.directory ? 'Explore the directory' : 'Related pages'}</h2>
      {categories.map((category) => (
        <div key={category}>
          {page.directory && <h3 className="mb-3 text-lg font-bold">{category}</h3>}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.filter((item) => !page.directory || item.category === category).map((item) => (
              <li key={item.path}>
                <a href={item.path} className={`group flex h-full flex-col hover:border-red-300 ${cardClass}`}>
                  <span className="flex items-start justify-between gap-3 font-bold group-hover:text-[#E52430]">
                    {item.title}
                    <ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#E52430]" />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-[#626773]">{item.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function DetailPage({ page, onOpenDemo }: { page: PublicPage; onOpenDemo: (subject?: string) => void }) {
  const article = page.group === 'Learn' && !page.directory;
  const Icon = page.group === 'Learn' ? BookOpen : LayoutGrid;
  const groupPath = page.group === 'Product' ? '/features' : page.group === 'Solutions' ? '/#solutions' : '/learn/blog';
  const showCartoon = page.path === '/features';
  const heroColumns = page.preview ? 'lg:grid-cols-2' : showCartoon ? 'md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]' : '';
  const ctaLabel = page.request ?? 'Get a Free Demo';
  const requestDemo = () => onOpenDemo(page.title);

  return (
    <article className="mx-auto max-w-7xl space-y-12 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#626773]">
        <a href="/" className="hover:text-[#E52430]">Home</a>
        <ChevronRight aria-hidden="true" className="h-4 w-4" />
        {groupPath !== page.path && (
          <>
            <a href={groupPath} className="hover:text-[#E52430]">{page.group}</a>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </>
        )}
        <span aria-current="page">{page.title}</span>
      </nav>

      <header className={`grid items-center gap-9 ${heroColumns}`}>
        <div className="min-w-0 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#E52430]">
            <Icon aria-hidden="true" className="h-4 w-4" />
            {page.category}
          </div>
          <h1 className="break-words text-4xl font-extrabold leading-tight sm:text-5xl">{page.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-[#626773]">{page.description}</p>
          <button onClick={requestDemo} className="btn-primary mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm font-bold">
            {ctaLabel}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        {showCartoon && (
          <img
            src={featureCartoon}
            alt=""
            width={720}
            height={480}
            decoding="async"
            className="mx-auto h-auto w-full max-w-80 object-contain md:max-w-md"
          />
        )}

        {page.preview && (
          <figure className="min-w-0">
            <CrmPreview initialTab={page.preview} example onOpenDemo={onOpenDemo} />
            <figcaption className="mt-2 text-sm text-[#626773]">Interactive Softstreak CRM preview with example records.</figcaption>
          </figure>
        )}
      </header>

      {page.note && (
        <aside aria-label="Availability" className="rounded-2xl border border-red-100 bg-red-50/80 p-5 leading-relaxed text-[#252832]">
          <strong className="text-[#171923]">Availability</strong>
          <p className="mt-1">{page.note}</p>
        </aside>
      )}

      <PageSections sections={page.sections} article={article} />
      <RelatedPages page={page} />

      {page.faq && (
        <section className="mx-auto max-w-4xl space-y-3">
          <h2 className="mb-4 text-2xl font-extrabold">Frequently asked questions</h2>
          {page.faq.map(([question, answer]) => (
            <details key={question} className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-soft-sm">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="mt-3 text-sm leading-relaxed text-[#626773]">{answer}</p>
            </details>
          ))}
        </section>
      )}

      <section className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-red-100 bg-white p-6 shadow-soft sm:p-8">
        <div>
          <CircleHelp aria-hidden="true" className="mb-2 h-5 w-5 text-[#E52430]" />
          <h2 className="text-xl font-extrabold">Discuss your workflow with Softstreak</h2>
          <p className="mt-2 text-sm text-[#626773]">Bring an example of the process you want to improve.</p>
        </div>
        <button onClick={requestDemo} className="btn-primary px-6 py-3 text-sm font-bold">{ctaLabel}</button>
      </section>
    </article>
  );
}
