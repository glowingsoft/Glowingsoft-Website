import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalDocumentLayoutProps {
  title: string;
  description: string;
  updatedAt: string;
  sections: LegalSection[];
  relatedPath: string;
  relatedLabel: string;
}

const LegalDocumentLayout = ({
  title,
  description,
  updatedAt,
  sections,
  relatedPath,
  relatedLabel,
}: LegalDocumentLayoutProps) => (
  <div>
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-red-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-white/70">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link className="transition-colors hover:text-white" to="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {title}
            </li>
          </ol>
        </nav>

        <div className="mt-10 max-w-3xl">
          <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-red-100">
            Legal information
          </p>
          <h1 className="font-righteous text-4xl leading-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            {description}
          </p>
          <p className="mt-6 text-sm text-white/60">{updatedAt}</p>
        </div>
      </div>
    </section>

    <section className="bg-slate-50">
      <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
              Glowingsoft Technologies
            </div>

            <div className="prose prose-slate max-w-none prose-headings:font-righteous prose-headings:tracking-tight prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-3 prose-p:my-5 prose-p:leading-8 prose-ul:my-5 prose-li:my-2 prose-li:leading-8 prose-a:text-primary">
              {sections.map((section) => (
                <section aria-labelledby={`${section.id}-heading`} key={section.id}>
                  <h2 id={`${section.id}-heading`}>{section.title}</h2>
                  {section.content}
                </section>
              ))}
            </div>
          </article>

          <aside aria-label="Related information" className="space-y-5">
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Related information
              </p>
              <Link
                className="mt-3 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
                to={relatedPath}
              >
                {relatedLabel}
                <span aria-hidden="true">→</span>
              </Link>
            </section>

            <section className="rounded-3xl bg-slate-900 p-6 text-white shadow-sm">
              <h2 className="font-righteous text-xl">Have a question?</h2>
              <p className="mt-3 text-sm leading-6 text-white/75">
                Contact our team and send us a message using the form.
              </p>
              <Link
                className="mt-5 inline-flex rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                to="/contact-us#contact-form"
              >
                Contact us
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </section>
  </div>
);

export default LegalDocumentLayout;
