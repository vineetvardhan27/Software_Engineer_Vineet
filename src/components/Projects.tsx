import { useState, useEffect, useRef } from "react";

/* ─── Project Data ─── */

interface Project {
  id: string;
  title: string;
  tagline: string;
  stack: string[];
  problem: string;
  decision: string;
  tradeoff: string;
  outcome: string;
  links: { label: string; href: string; external?: boolean }[];
}

const PROJECTS: Project[] = [
  {
    id: "digibill",
    title: "Digibill",
    tagline: "B2B SaaS Invoicing Platform",
    stack: ["React 18", "TypeScript", "Node.js", "MongoDB", "Groq Vision API", "Twilio"],
    problem:
      "Small businesses waste hours on manual invoice entry — transcribing GST fields, matching suppliers, chasing late payments. Existing tools were either too heavyweight or lacked AI-powered automation.",
    decision:
      "Integrated Groq Vision API for OCR-based invoice scanning with automatic GST field extraction (CGST/SGST/IGST). Built a fuzzy supplier matching system so scanned invoices auto-link to the right vendor even with name variations.",
    tradeoff:
      "The Groq Vision API returned inconsistent field positions across different invoice formats. Rather than over-engineering a universal parser, I built a confidence-scoring layer that flags low-confidence extractions for manual review — preserving the ~80% automation rate while avoiding silent errors.",
    outcome:
      "Production-deployed with dual-account JWT architecture, role-based access control, cron-based SMS/email payment reminders, and a Recharts analytics dashboard with 30/90-day cash flow forecasting.",
    links: [
      { label: "GitHub", href: "https://github.com/vineetvardhan27/Digibill", external: true },
      { label: "Live", href: "https://digibill.vercel.app/", external: true },
    ],
  },
  {
    id: "interviewpad",
    title: "InterviewPad",
    tagline: "Real-Time Collaborative Coding Interview Tool",
    stack: ["React 18", "Node.js", "Express", "Socket.io", "Monaco Editor", "Judge0 API"],
    problem:
      "Remote coding interviews need real-time collaboration with zero-lag code synchronization — but existing tools either had noticeable latency or lacked proper code execution across multiple languages.",
    decision:
      "Used Socket.io with optimized event batching for bidirectional state sync instead of raw WebSockets. Integrated Monaco Editor (the engine behind VS Code) with Judge0 API so candidates execute C++, Java, or Python in sandboxed cloud environments — no local runtime needed.",
    tradeoff:
      "Naïve socket broadcasts caused cursor-jump conflicts when both users typed simultaneously. Implemented debounced state diffing with per-character operation ordering — not full CRDT complexity, but enough to eliminate visible conflicts in interview-length sessions.",
    outcome:
      "Room-based architecture with session lifecycle management, clean state resets between interviews, and reconnection logic for dropped connections. Multi-language IDE with live execution and shared output.",
    links: [
      { label: "GitHub", href: "https://github.com/vineetvardhan27/InterviewPad", external: true },
    ],
  },
  {
    id: "trustlens",
    title: "TrustLens",
    tagline: "AI-Powered Fraud Detection & Profitability Forecasting",
    stack: ["Python", "FastAPI", "Google SynthID", "CNNs", "Gradient Boosting", "REST API"],
    problem:
      "A hospitality client (OYO) needed to detect AI-generated fraudulent property images and forecast profitability of potential new locations — two distinct ML problems requiring a unified backend architecture.",
    decision:
      "Designed a two-stage ML backend: Stage 1 (Binary Classification) uses Google SynthID + CNN ensemble for image authenticity detection. Stage 2 (Regression) applies gradient-boosted models to predict location profitability from operational KPIs. Both stages share a common data pipeline but have independent inference endpoints.",
    tradeoff:
      "SynthID alone had a ~12% false-positive rate on heavily compressed images. Instead of retraining the entire model, I added a preprocessing normalization step that standardizes compression artifacts before inference — reducing false positives to ~4% without degrading true-positive recall.",
    outcome:
      "Delivered 2 technical feasibility reports, designed REST API contracts for downstream consumption, and translated engineering specs into client-ready pitch decks. System architecture owned end-to-end from ingestion to inference.",
    links: [
      { label: "GitHub", href: "https://github.com/vineetvardhan27/Trustlens", external: true },
    ],
  },
];

/* ─── Scroll-triggered reveal hook ─── */

const useRevealOnScroll = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
};

/* ─── Project Case Study ─── */

const ProjectCaseStudy = ({ project, index }: { project: Project; index: number }) => {
  const { ref, isVisible } = useRevealOnScroll(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <article
      ref={ref}
      className={`group relative transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="rounded-2xl border border-border bg-panel p-6 transition-all duration-300 hover:border-signal/30 sm:p-8 md:p-10">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {project.title}
              </h3>
              {/* Accent line that reveals on hover */}
              <div
                className={`h-[3px] rounded-full bg-signal transition-all duration-500 ${hovered ? "w-12" : "w-0"
                  }`}
                aria-hidden="true"
              />
            </div>
            <p className="mt-1 font-body text-sm text-mist">{project.tagline}</p>
          </div>
          <div className="flex gap-2">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-panel px-3 py-1.5 font-mono text-xs font-medium text-mist transition-all duration-200 hover:border-signal/40 hover:text-signal focus-visible:outline-2 focus-visible:outline-signal"
              >
                {link.label}
                {link.external && (
                  <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3.5 1.5h7m0 0v7m0-7L1.5 10.5" />
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="mb-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-muted px-2.5 py-1 font-mono text-[11px] text-mist transition-colors duration-200 group-hover:text-ink"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Case study content */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-widest text-signal/70">
              Problem
            </div>
            <p className="font-body text-sm leading-relaxed text-mist">
              {project.problem}
            </p>
          </div>
          <div>
            <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-widest text-signal/70">
              Key Technical Decision
            </div>
            <p className="font-body text-sm leading-relaxed text-mist">
              {project.decision}
            </p>
          </div>
          <div>
            <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-widest text-ember/70">
              Bug / Tradeoff Solved
            </div>
            <p className="font-body text-sm leading-relaxed text-mist">
              {project.tradeoff}
            </p>
          </div>
          <div>
            <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-widest text-emerald-500/70">
              Outcome
            </div>
            <p className="font-body text-sm leading-relaxed text-mist">
              {project.outcome}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

/* ─── Projects Section ─── */

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-signal">
            Projects
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Case studies, not cards.
          </h2>
          <p className="mt-4 font-body text-base text-mist sm:text-lg">
            Each project below follows a real engineering narrative: what was
            the problem, what decision I made, what broke, and what I shipped.
          </p>
        </div>

        <div className="space-y-8">
          {PROJECTS.map((project, index) => (
            <ProjectCaseStudy key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;