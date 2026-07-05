import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* ─── Code Runner Widget ─── */

const CODE_LINES = [
  { text: "def two_sum(nums, target):", indent: 0, type: "def" },
  { text: "seen = {}", indent: 1, type: "code" },
  { text: "for i, num in enumerate(nums):", indent: 1, type: "code" },
  { text: "complement = target - num", indent: 2, type: "code" },
  { text: "if complement in seen:", indent: 2, type: "keyword" },
  { text: "return [seen[complement], i]", indent: 3, type: "return" },
  { text: "seen[num] = i", indent: 2, type: "code" },
  { text: "return []", indent: 1, type: "return" },
] as const;

const OUTPUT_LINES = [
  ">>> two_sum([2, 7, 11, 15], 9)",
  "[0, 1]",
  "✓ Accepted — runtime 0ms, beats 100%",
];

const getTokenColor = (type: string): string => {
  switch (type) {
    case "def": return "text-signal";
    case "keyword": return "text-ember";
    case "return": return "text-signal";
    default: return "text-ink/80";
  }
};

const CodeRunner = ({ onComplete }: { onComplete?: () => void }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [activeLine, setActiveLine] = useState(-1);
  const [outputVisible, setOutputVisible] = useState<number[]>([]);
  const [showCursor, setShowCursor] = useState(true);
  const hasRun = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const runCode = useCallback(() => {
    if (isRunning) return;
    setIsRunning(true);
    setOutputVisible([]);
    setActiveLine(0);

    if (prefersReducedMotion) {
      // Show everything instantly
      setActiveLine(-1);
      setOutputVisible([0, 1, 2]);
      setIsRunning(false);
      return;
    }

    let lineIdx = 0;
    const lineInterval = setInterval(() => {
      lineIdx++;
      if (lineIdx >= CODE_LINES.length) {
        clearInterval(lineInterval);
        setActiveLine(-1);
        // Show output lines sequentially
        OUTPUT_LINES.forEach((_, i) => {
          setTimeout(() => {
            setOutputVisible((prev) => [...prev, i]);
            if (i === OUTPUT_LINES.length - 1) {
              setIsRunning(false);
            }
          }, (i + 1) * 300);
        });
      } else {
        setActiveLine(lineIdx);
      }
    }, 180);
  }, [isRunning, prefersReducedMotion]);

  // Auto-run once after hero animation completes
  useEffect(() => {
    if (!hasRun.current) {
      hasRun.current = true;
      const timer = setTimeout(() => {
        runCode();
        onComplete?.();
      }, prefersReducedMotion ? 100 : 1800);
      return () => clearTimeout(timer);
    }
  }, [runCode, onComplete, prefersReducedMotion]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-[var(--code-bg)] shadow-lg">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
          </div>
          <span className="ml-2 font-mono text-xs text-mist/60">solution.py</span>
        </div>
        <button
          onClick={runCode}
          disabled={isRunning}
          className="flex items-center gap-1.5 rounded-md bg-signal/10 px-3 py-1 font-mono text-xs font-medium text-signal transition-all duration-200 hover:bg-signal/20 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-signal"
          aria-label="Run code"
        >
          <svg className="h-3 w-3" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <polygon points="2,0 12,6 2,12" />
          </svg>
          Run
        </button>
      </div>

      {/* Code area */}
      <div className="px-4 py-3">
        <pre className="text-[13px] leading-6 sm:text-sm sm:leading-7">
          {CODE_LINES.map((line, idx) => (
            <div
              key={idx}
              className={`flex items-center transition-all duration-150 rounded-sm -mx-1 px-1 ${
                activeLine === idx ? "bg-signal/10" : ""
              }`}
            >
              <span className="mr-3 inline-block w-4 select-none text-right font-mono text-xs text-mist/30">
                {idx + 1}
              </span>
              <span className={`font-mono ${getTokenColor(line.type)}`}>
                {"  ".repeat(line.indent)}
                {line.text}
              </span>
            </div>
          ))}
        </pre>
      </div>

      {/* Output area */}
      {outputVisible.length > 0 && (
        <div className="border-t border-border px-4 py-3">
          <div className="mb-1 font-mono text-[10px] font-medium uppercase tracking-widest text-mist/40">
            Output
          </div>
          {outputVisible.map((lineIdx) => (
            <div key={lineIdx} className="font-mono text-[13px] leading-6 sm:text-sm sm:leading-7">
              {lineIdx === 2 ? (
                <span className="text-emerald-500">{OUTPUT_LINES[lineIdx]}</span>
              ) : lineIdx === 0 ? (
                <span className="text-mist">{OUTPUT_LINES[lineIdx]}</span>
              ) : (
                <span className="font-semibold text-ember">{OUTPUT_LINES[lineIdx]}</span>
              )}
            </div>
          ))}
          <span
            className={`inline-block h-4 w-[2px] bg-signal transition-opacity ${
              showCursor ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
};

/* ─── Hero Section ─── */

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  // Orchestrated stagger: widget → text → CTA
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.2,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center pt-16"
    >
      {/* Subtle gradient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-signal/5 blur-[100px]" />
        <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-ember/5 blur-[100px]" />
      </div>

      <motion.div
        className="container relative mx-auto grid gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Left: Text content */}
        <div className="order-2 lg:order-1">
          <motion.p
            variants={itemVariants}
            className="mb-4 font-mono text-sm font-medium text-signal"
          >
            &gt; hello world
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
          >
            Vineet Vardhan
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-md font-body text-lg leading-relaxed text-mist"
          >
            Full-stack engineer who ships products and solves problems at scale.
            From OCR pipelines to real-time collaboration — I build things that work.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-2.5 font-body text-sm font-semibold text-white shadow-md shadow-signal/20 transition-all duration-200 hover:shadow-lg hover:shadow-signal/30 hover:bg-signal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              View Projects
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-panel px-5 py-2.5 font-body text-sm font-semibold text-ink transition-all duration-200 hover:border-signal/40 hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* Quick stats row */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap gap-6 border-t border-border pt-6"
          >
            {[
              { value: "2", label: "Shipped Products" },
              { value: "1783", label: "LeetCode Rating" },
              { value: "600+", label: "Problems Solved" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-bold text-ink">
                  {stat.value}
                </div>
                <div className="font-mono text-xs text-mist/70">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Code Runner Widget */}
        <motion.div
          variants={itemVariants}
          className="order-1 lg:order-2"
        >
          <CodeRunner />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;