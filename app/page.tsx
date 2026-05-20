export default function NitheeshGovindWebsite() {
  const projects = [
    {
      title: "Business Expense Tracker",
      description:
        "A practical SaaS tool helping individuals and small businesses track expenses, generate invoices, and simplify financial workflows.",
      stack: ["Next.js", "PostgreSQL", "AWS", "Node.js"],
    },
    {
      title: "Scalable Backend Systems",
      description:
        "Architecture experiments and production-ready backend systems focused on scalability, reliability, and simplicity.",
      stack: ["AWS", "Redis", "PostgreSQL", "Docker"],
    },
    {
      title: "Automation Tools",
      description:
        "Building lightweight tools that replace repetitive business workflows traditionally handled through Excel and manual operations.",
      stack: ["Node.js", "AWS Lambda", "APIs"],
    },
  ];

  const posts = [
    {
      title: "Why Most Small Businesses Still Use Excel",
      category: "Product Thinking",
    },
    {
      title: "Designing Reliable Backend Systems Without Overengineering",
      category: "System Design",
    },
    {
      title: "Building SaaS Products With Practical Architecture",
      category: "Engineering",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Nitheesh Govind
            </h1>
          </div>

          <nav className="hidden gap-8 text-sm text-white/70 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#writing" className="transition hover:text-white">
              Writing
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-white blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-28 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-sm text-white/70">
              Software Engineer • Systems Thinker • SaaS Builder
            </div>

            <h2 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Building scalable systems and practical software for real businesses.
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70">
              I build backend systems, SaaS products, and automation tools that simplify operations and solve practical business problems.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-2xl bg-white px-6 py-3 font-medium text-black transition hover:scale-105"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="rounded-2xl border border-white/20 px-6 py-3 font-medium transition hover:border-white/40 hover:bg-white/5"
              >
                Work With Me
              </a>
            </div>
          </div>

          {/* Right Side Card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/40">
                  Current Focus
                </p>
                <h3 className="mt-2 text-2xl font-semibold">
                  Building Business Infrastructure Software
                </h3>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <p className="text-sm text-white/50">Now Building</p>
                <h4 className="mt-2 text-xl font-semibold">
                  Expense & Invoice Platform
                </h4>
                <p className="mt-3 text-white/70">
                  Helping small businesses move beyond fragmented Excel workflows.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 p-5">
                  <p className="text-sm text-white/50">Focus Areas</p>
                  <ul className="mt-3 space-y-2 text-sm text-white/80">
                    <li>• Backend Engineering</li>
                    <li>• AWS Infrastructure</li>
                    <li>• System Design</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 p-5">
                  <p className="text-sm text-white/50">Approach</p>
                  <ul className="mt-3 space-y-2 text-sm text-white/80">
                    <li>• Practical</li>
                    <li>• Scalable</li>
                    <li>• Business-Driven</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                About
              </p>
              <h3 className="mt-4 text-4xl font-bold tracking-tight">
                Engineering systems that balance technical depth with business practicality.
              </h3>
            </div>

            <div className="space-y-6 text-lg leading-8 text-white/70">
              <p>
                I’m a software engineer focused on backend systems, scalable architectures, and SaaS products that solve real operational problems.
              </p>

              <p>
                My work revolves around building systems that are reliable, maintainable, and intentionally simple — avoiding unnecessary complexity while still designing for scale.
              </p>

              <p>
                I’m especially interested in tools that help individuals and small businesses digitize workflows, automate repetitive operations, and gain better visibility into their business processes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                Projects
              </p>
              <h3 className="mt-4 text-4xl font-bold tracking-tight">
                Selected Work & Experiments
              </h3>
            </div>

            <p className="max-w-xl text-white/60">
              A growing collection of products, systems, and infrastructure-focused engineering projects.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group rounded-3xl border border-white/10 bg-black/40 p-8 transition duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <h4 className="text-2xl font-semibold">{project.title}</h4>

                <p className="mt-4 leading-7 text-white/65">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Writing */}
      <section id="writing" className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">
              Writing
            </p>
            <h3 className="mt-4 text-4xl font-bold tracking-tight">
              Thoughts on systems, products, and engineering.
            </h3>
          </div>

          <div className="space-y-6">
            {posts.map((post) => (
              <div
                key={post.title}
                className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 p-8 transition hover:border-white/20 md:flex-row md:items-center"
              >
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/40">
                    {post.category}
                  </p>
                  <h4 className="mt-2 text-2xl font-semibold">{post.title}</h4>
                </div>

                <button className="rounded-2xl border border-white/10 px-5 py-3 text-sm transition hover:border-white/30 hover:bg-white/5">
                  Coming Soon
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div className="mx-auto max-w-5xl px-6 py-28 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            Contact
          </p>

          <h3 className="mt-6 text-5xl font-bold tracking-tight md:text-6xl">
            Let’s build something meaningful.
          </h3>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/65">
            Interested in collaborating, consulting, or discussing systems, SaaS products, and engineering challenges?
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:hello@nitheeshgovind.com"
              className="rounded-2xl bg-white px-6 py-3 font-medium text-black transition hover:scale-105"
            >
              Email Me
            </a>

            <a
              href="https://github.com"
              target="_blank"
              className="rounded-2xl border border-white/20 px-6 py-3 font-medium transition hover:border-white/40 hover:bg-white/5"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              className="rounded-2xl border border-white/20 px-6 py-3 font-medium transition hover:border-white/40 hover:bg-white/5"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/40">
        © 2026 Nitheesh Govind. Built with Next.js and Tailwind CSS.
      </footer>
    </div>
  );
}
