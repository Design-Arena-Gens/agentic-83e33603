"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Sparkles, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const stats = [
  { label: "Products launched", value: "28" },
  { label: "Revenue unlocked", value: "$14.2M" },
  { label: "Teams led", value: "5" },
];

const expertise = [
  {
    title: "Experience Architecture",
    description:
      "I shape product journeys that feel cinematic—anticipating intent, choreographing interactions, and translating complexity into delight.",
    tags: ["Service design", "Design systems", "Accessibility-first", "Experimentation"],
  },
  {
    title: "Fullstack Engineering",
    description:
      "Hands-on with React, Next.js, Node, GraphQL, tRPC, and edge runtimes to deliver resilient apps that scale across users and teams.",
    tags: ["TypeScript everywhere", "Edge-ready APIs", "Observability", "AI-assisted flows"],
  },
  {
    title: "Tech Leadership",
    description:
      "I connect roadmap vision with engineering reality—leading pods, coaching talent, and establishing creative cultures that ship.",
    tags: ["North star metrics", "Inclusive rituals", "Rapid prototyping", "Story-driven demos"],
  },
];

const experience = [
  {
    company: "ArcLight Labs",
    timeframe: "2022 → Present",
    title: "Head of Product Engineering",
    impact:
      "Scaled the flagship SaaS from MVP to a platform adopted by 90K creators, spearheading a modular design system and atomic DX tooling.",
    results: ["-29% churn in two quarters", "+34 NPS lift", "Delivery cadence ×1.7"],
    stack: ["Next 14", "React Server Components", "Postgres", "Edge Functions", "GraphQL"],
  },
  {
    company: "Nova Systems",
    timeframe: "2019 → 2022",
    title: "Lead Fullstack Engineer",
    impact:
      "Architected connected health experiences across web, kiosk, and wearable devices—built real-time digital twins for clinicians.",
    results: ["<120ms critical latency", "Unified 6 surface areas", "HIPAA-grade observability"],
    stack: ["TypeScript", "gRPC", "WebGL", "Temporal", "Kubernetes"],
  },
  {
    company: "Freelance Collective",
    timeframe: "2016 → 2019",
    title: "Senior Product Engineer",
    impact:
      "Partnered with pre-seed teams to validate product narratives, ship native-feeling PWAs, and secure investor confidence.",
    results: ["7 funded startups", "Time-to-MVP < 6 weeks", "First design hires mentored"],
    stack: ["React", "Node", "Storybook", "Firebase", "Netlify"],
  },
];

const projects = [
  {
    name: "HaloSense OS",
    description:
      "Command center for autonomous smart buildings. Modeled energy flows, occupancy, and predictive maintenance with cinematic UX.",
    metrics: ["42% utility savings", "30K sensor network", "Dynamic theming in <120ms"],
    stack: ["Next.js", "Edge APIs", "Tailwind", "d3.js"],
    link: "https://halosense.co",
    palette: "from-[#8E7CFF]/40 via-[#1E1B4B]/80 to-[#0F172A]/95",
  },
  {
    name: "Forma Composer",
    description:
      "Visual AI orchestrator for product teams to prototype workflows using natural language and rapid iteration lanes.",
    metrics: ["Team velocity +63%", "75% prompt success rate", "Realtime co-op sessions"],
    stack: ["Next.js", "LangChain", "Supabase", "WebRTC"],
    link: "https://forma.tools",
    palette: "from-[#2DD4BF]/35 via-[#0F766E]/70 to-[#031817]/95",
  },
  {
    name: "Atlas UI Library",
    description:
      "A living design system bridging marketing, product, and docs with token pipelines, dark mode harmony, and motion grammar.",
    metrics: ["Design debt ↓88%", "Theme switch <50ms", "Storybook 100% coverage"],
    stack: ["React", "Stencil", "Radix", "TSDoc"],
    link: "https://atlas.design",
    palette: "from-[#F97316]/30 via-[#7C2D12]/70 to-[#1C1917]/95",
  },
];

const testimonials = [
  {
    quote:
      "Aiden is the rare builder who blends systems thinking with emotional storytelling. He routinely turned ambiguous spaces into signature product moments.",
    author: "Nora Alvarez",
    role: "VP of Product, ArcLight Labs",
  },
  {
    quote:
      "He designed an engineering culture where craft and velocity coexist. Our release train became the benchmark for satellite teams.",
    author: "Joon Park",
    role: "Director of Engineering, Nova Systems",
  },
];

const toolbox = [
  "Next.js + React Server Components",
  "TypeScript · Zod",
  "GraphQL · tRPC · REST",
  "Postgres · PlanetScale",
  "Edge + Serverless runtimes",
  "Tailwind CSS · Radix UI",
  "Figma Tokens Studio",
  "Cypress · Playwright",
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent-violet/25 blur-[140px]" />
        <div className="absolute -bottom-32 left-12 h-96 w-96 rounded-full bg-accent-emerald/25 blur-[120px]" />
        <div className="absolute top-24 -right-32 h-[440px] w-[440px] rounded-full bg-accent-amber/20 blur-[130px]" />
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <header className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#111429]/90 via-[#0d122a]/80 to-[#090b18]/95 px-8 py-12 shadow-[0_18px_60px_-35px_rgba(0,0,0,0.85)] sm:px-12 md:flex md:items-center md:justify-between">
          <div className="space-y-6 md:w-3/5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
              <Sparkles className="h-3 w-3 text-accent-violet" />
              Available for select collaborations
            </span>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Aiden Carter crafts immersive digital experiences that fuse storytelling, fullstack
              engineering, and purposeful motion.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Fullstack product engineer shaping venture-backed platforms, shipping elegant systems
              end-to-end, and uplifting teams that value craft.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="mailto:hello@aidencarter.dev"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-violet via-indigo-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
              >
                <Mail className="h-4 w-4" />
                Book a discovery call
              </Link>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Link
                  href="https://github.com/aidencarter"
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-white/30 hover:bg-white/10"
                >
                  <Github className="h-5 w-5 transition group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/aidencarter"
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-white/30 hover:bg-white/10"
                >
                  <Linkedin className="h-5 w-5 transition group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 md:mt-0 md:w-2/5 md:pl-10">
            <div className="relative mx-auto aspect-square max-w-[260px] overflow-hidden rounded-[2rem] border border-white/5 bg-gradient-to-br from-white/5 via-white/0 to-white/10 p-[1px] shadow-[0_25px_65px_-35px_rgba(62,39,99,0.85)]">
              <div className="absolute -top-8 left-6 h-24 w-24 rounded-full bg-accent-violet/40 blur-3xl" />
              <div className="absolute bottom-12 right-6 h-24 w-24 rounded-full bg-accent-emerald/40 blur-3xl" />
              <Image
                src="/portrait.svg"
                alt="Abstract portrait of Aiden Carter"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center text-sm text-muted-foreground">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/5 bg-white/[0.04] py-4">
                  <div className="text-xl font-semibold text-white">{item.value}</div>
                  <div>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </header>

        <section className="grid gap-8 md:grid-cols-3">
          {expertise.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.6 }}
              className="glass-panel flex h-full flex-col rounded-3xl p-8"
            >
              <div className="text-sm uppercase tracking-[0.18em] text-accent-emerald">Focus</div>
              <h2 className="mt-4 text-2xl font-semibold text-white">{item.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Product leadership
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Operator timeline</h2>
            </div>
            <Link
              href="https://read.cv/aidencarter"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-white"
            >
              View detailed résumé
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-6">
            {experience.map((item) => (
              <motion.article
                key={item.company}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.5 }}
                className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-white/[0.07] via-white/[0.02] to-white/[0.04] p-8 md:p-10"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-2">
                    <div className="text-sm uppercase tracking-[0.32em] text-muted-foreground">
                      {item.timeframe}
                    </div>
                    <h3 className="text-2xl font-semibold text-white">
                      {item.title} · {item.company}
                    </h3>
                    <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {item.impact}
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {item.results.map((result) => (
                      <li key={result} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent-violet" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 flex flex-wrap gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Selected builds
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Flagship work</h2>
            </div>
            <Link
              href="https://dribbble.com/aidencarter"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-white"
            >
              Explore prototype reels
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.4 }}
                className={`relative overflow-hidden rounded-[26px] border border-white/5 bg-gradient-to-br ${project.palette} p-[1px]`}
              >
                <div className="h-full rounded-[24px] bg-[rgba(6,8,15,0.92)] p-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                    <Link
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                      href={project.link}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="mt-6 space-y-1 text-sm text-muted-foreground">
                    {project.metrics.map((metric) => (
                      <li key={metric} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-accent-emerald" />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
            className="glass-panel rounded-3xl p-10"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Voices
            </div>
            <h2 className="mt-2 text-3xl font-semibold text-white">What partners share</h2>
            <div className="mt-8 space-y-8">
              {testimonials.map((testimonial) => (
                <blockquote key={testimonial.author} className="space-y-4">
                  <p className="text-lg leading-relaxed text-white/90">“{testimonial.quote}”</p>
                  <footer className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    {testimonial.author} · {testimonial.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.35 }}
            className="flex flex-col justify-between rounded-3xl border border-white/5 bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-transparent p-10"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Toolbox
              </div>
              <h2 className="mt-2 text-3xl font-semibold text-white">Craft enablers</h2>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-muted-foreground">
              {toolbox.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.04] px-4 py-3"
                >
                  <span>{item}</span>
                  <span className="text-xs uppercase tracking-[0.24em] text-white/50">core</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#131528] via-[#0c1022] to-[#090b17] px-8 py-14 sm:px-12">
          <div className="absolute inset-0 opacity-60">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(142,124,255,0.22),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(54,241,205,0.18),transparent_55%)]" />
          </div>
          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-accent-emerald" />
                Next chapter
              </span>
              <h2 className="text-4xl font-semibold text-white">
                Building the next signature experience? Let’s architect it together.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                From high-gloss marketing moments to mission-critical product ecosystems, I partner
                with founders and design leaders to deliver ambitious digital experiences that feel
                inevitable.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@aidencarter.dev?subject=Let's build something remarkable"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-[0_16px_50px_-28px_rgba(255,255,255,0.8)] transition hover:-translate-y-0.5 hover:bg-slate-100"
              >
                <Mail className="h-4 w-4" />
                Compose an intro
              </a>
              <a
                href="https://cal.com/aidencarter/discovery"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                <ArrowUpRight className="h-4 w-4" />
                Schedule a 30-minute jam
              </a>
            </div>
          </div>
        </section>

        <footer className="flex flex-col-reverse items-center justify-between gap-6 border-t border-white/5 pt-8 text-xs uppercase tracking-[0.28em] text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} Aiden Carter. Crafting humane technology.</div>
          <div className="flex items-center gap-4">
            <Link href="mailto:hello@aidencarter.dev" className="transition hover:text-white">
              hello@aidencarter.dev
            </Link>
            <Link href="https://read.cv/aidencarter" className="transition hover:text-white">
              Read.cv
            </Link>
            <Link href="https://cal.com/aidencarter/discovery" className="transition hover:text-white">
              Cal.com
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
