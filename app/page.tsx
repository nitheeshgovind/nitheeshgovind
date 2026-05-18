import {
  aboutPoints,
  contactLinks,
  metrics,
  projects,
  writings
} from "@/lib/site";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-line bg-white/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.28em] text-muted backdrop-blur">
      <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_18px_rgba(139,156,255,0.9)]" />
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl space-y-5">
      <SectionLabel>{eyebrow}</SectionLabel>
      <div className="space-y-4">
        <h2 className="text-3xl font-semibold tracking-[-0.04em] text-text sm:text-4xl">
          {title}
        </h2>
        <p className="text-base leading-8 text-muted sm:text-lg">{description}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-canvas text-text">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,156,255,0.16),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(110,231,249,0.09),transparent_25%)]" />
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:64px_64px] opacity-30" />

      <div className="pointer-events-none absolute left-[-8rem] top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl animate-pulseSoft" />
      <div className="pointer-events-none absolute right-[-6rem] top-80 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl animate-float" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-24 pt-6 sm:px-8 lg:px-10">
        <header className="sticky top-6 z-20 mb-16">
          <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-line bg-slate-950/65 px-5 py-4 shadow-panel backdrop-blur-xl">
            <div>
              <p className="text-sm font-semibold tracking-[0.24em] text-text uppercase">
                Nitheesh Govind
              </p>
              <p className="mt-1 font-mono text-xs text-muted">
                Building systems with signal, speed, and restraint.
              </p>
            </div>

            <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
              <a className="transition hover:text-text" href="#about">
                About
              </a>
              <a className="transition hover:text-text" href="#projects">
                Projects
              </a>
              <a className="transition hover:text-text" href="#writing">
                Writing
              </a>
              <a className="transition hover:text-text" href="#contact">
                Contact
              </a>
            </nav>
          </div>
        </header>

        <section className="grid min-h-[calc(100vh-10rem)] items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-8 animate-rise">
            <SectionLabel>Software Engineer • SaaS Builder</SectionLabel>

            <div className="space-y-6">
              <p className="font-mono text-sm uppercase tracking-[0.22em] text-accentSoft">
                Technical founder vibe. Product-minded execution.
              </p>
              <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-balance text-text sm:text-6xl lg:text-7xl">
                Building scalable systems and practical SaaS tools for real
                businesses.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                I design and ship backend-heavy products with clean interfaces,
                durable architecture, and a bias toward outcomes over noise.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex items-center justify-center rounded-full bg-text px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px] hover:bg-white"
                href="#projects"
              >
                Explore selected work
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-line bg-white/5 px-6 py-3 text-sm font-semibold text-text backdrop-blur transition hover:border-white/30 hover:bg-white/10"
                href="#contact"
              >
                Start a conversation
              </a>
            </div>
          </div>

          <div className="animate-rise [animation-delay:120ms]">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-panel backdrop-blur-2xl">
              <div className="grid gap-4 sm:grid-cols-2">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-3xl border border-white/10 bg-slate-950/55 p-5"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
                      {metric.label}
                    </p>
                    <p className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-text">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(139,156,255,0.18),rgba(15,23,42,0.3))] p-6">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-accentSoft">
                  Operating Principle
                </p>
                <p className="mt-4 text-lg leading-8 text-slate-100">
                  Systems should be simple to reason about, resilient under
                  growth, and useful to people paying for real outcomes.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="grid gap-10 border-t border-white/10 py-24 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <SectionHeading
            eyebrow="About"
            title="Engineering focus with product-level judgment."
            description="I work at the intersection of architecture, delivery, and business reality. That usually means shipping fast without creating fragile systems that hurt later."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {aboutPoints.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
              >
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-accentSoft">
                  {item.kicker}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-text">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className="grid gap-10 border-t border-white/10 py-24"
        >
          <SectionHeading
            eyebrow="Projects"
            title="Selected products, platforms, and system builds."
            description="A mix of SaaS tooling, internal platforms, and infrastructure-minded engineering work designed for real usage and long-term maintainability."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.name}
                className="group rounded-[1.9rem] border border-white/10 bg-white/[0.045] p-6 shadow-panel backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.065]"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-accentSoft">
                      {project.category}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-text">
                      {project.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                    {project.year}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-slate-950/65 px-3 py-1 text-xs text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-8 text-sm font-medium text-slate-200">
                  {project.impact}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="writing"
          className="grid gap-10 border-t border-white/10 py-24 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <SectionHeading
            eyebrow="Writing"
            title="Notes on systems, shipping, and practical software."
            description="Ideas, breakdowns, and technical writing that help teams build with more clarity and less accidental complexity."
          />

          <div className="grid gap-4">
            {writings.map((entry) => (
              <article
                key={entry.title}
                className="rounded-[1.75rem] border border-white/10 bg-slate-950/45 p-6 backdrop-blur"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-2xl">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-accentSoft">
                      {entry.category}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-text">
                      {entry.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {entry.summary}
                    </p>
                  </div>
                  <p className="text-sm text-muted">{entry.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="grid gap-10 border-t border-white/10 py-24 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <SectionHeading
            eyebrow="Contact"
            title="Open to thoughtful product, platform, and SaaS conversations."
            description="If you're building software for real customers and want engineering that scales with the business, let's connect."
          />

          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 shadow-panel backdrop-blur-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  className="rounded-3xl border border-white/10 bg-slate-950/55 p-5 transition hover:border-white/20 hover:bg-slate-900/70"
                  href={link.href}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-accentSoft">
                    {link.label}
                  </p>
                  <p className="mt-3 text-lg font-semibold text-text">
                    {link.value}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {link.description}
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-dashed border-white/10 p-5">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
                Availability
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                Best fit for backend systems, SaaS products, platform
                engineering, and early-stage technical execution that needs both
                speed and architecture discipline.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
