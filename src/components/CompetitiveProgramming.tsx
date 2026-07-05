import { useState, useEffect, useRef } from "react";

/* ─── Animated Counter Hook ─── */

const useAnimatedCounter = (
  end: number,
  duration: number = 1500,
  shouldStart: boolean = false
) => {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number>();

  useEffect(() => {
    if (!shouldStart) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(end);
      return;
    }

    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [end, duration, shouldStart]);

  return count;
};

/* ─── Scroll Trigger Hook ─── */

const useScrollTrigger = (threshold = 0.2) => {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, triggered };
};

/* ─── Stat Display ─── */

interface StatProps {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
  accentColor?: "signal" | "ember";
  triggered: boolean;
}

const StatBlock = ({ value, suffix = "", label, detail, accentColor = "signal", triggered }: StatProps) => {
  const animatedValue = useAnimatedCounter(value, 1800, triggered);

  const accentClasses = accentColor === "ember" ? "text-ember" : "text-signal";

  return (
    <div className="group relative rounded-xl border border-border bg-panel p-6 transition-all duration-300 hover:border-signal/30 sm:p-8">
      {/* Large number */}
      <div className={`font-display text-5xl font-bold tracking-tight sm:text-6xl ${accentClasses}`}>
        {animatedValue.toLocaleString()}
        {suffix && <span className="text-3xl sm:text-4xl">{suffix}</span>}
      </div>

      {/* Label */}
      <div className="mt-3 font-display text-base font-semibold text-ink sm:text-lg">
        {label}
      </div>

      {/* Detail */}
      <div className="mt-1 font-body text-sm text-mist">
        {detail}
      </div>
    </div>
  );
};

/* ─── Competitive Programming Section ─── */

const CompetitiveProgramming = () => {
  const { ref, triggered } = useScrollTrigger(0.15);

  return (
    <section id="competitive" className="py-24 md:py-32" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-signal">
            Competitive Programming
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Thinking in algorithms.
          </h2>
          <p className="mt-4 font-body text-base text-mist sm:text-lg">
            Consistent contest participation and deep problem solving across platforms.
          </p>
        </div>

        {/* Stats Grid — IDE-inspired structured data panel */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatBlock
            value={1783}
            label="LeetCode Rating"
            detail="Top ~8.5% globally"
            accentColor="signal"
            triggered={triggered}
          />
          <StatBlock
            value={600}
            suffix="+"
            label="Problems Solved"
            detail="LeetCode & GeeksforGeeks"
            accentColor="signal"
            triggered={triggered}
          />
          <StatBlock
            value={597}
            label="CodeChef Global Rank"
            detail="Starters 213 — out of 18,000+"
            accentColor="ember"
            triggered={triggered}
          />
          <StatBlock
            value={18000}
            suffix="+"
            label="Contest Participants"
            detail="Division 4 — Starters 213"
            accentColor="ember"
            triggered={triggered}
          />
        </div>

        {/* Platform details */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {/* LeetCode detail */}
          <div className="rounded-xl border border-border bg-panel p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal/10">
                <svg className="h-5 w-5 text-signal" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l.842.696a1.374 1.374 0 0 0 1.934-.17 1.38 1.38 0 0 0-.17-1.934l-.842-.697c-2.166-1.755-5.25-1.517-7.174.263l-1.292 1.292 5.346-5.088A1.374 1.374 0 0 0 13.483 0z" />
                  <path d="M14.028 19.262l.035-.036a1.381 1.381 0 0 0-1.95-1.953l-.036.035c-1.127 1.128-2.933 1.161-4.103.074l-.04-.038-1.138-1.116a1.38 1.38 0 0 0-1.926-.018 1.376 1.376 0 0 0-.018 1.927l1.138 1.116.04.038c2.228 2.14 5.794 2.107 7.998-.029z" />
                </svg>
              </div>
              <div>
                <div className="font-display text-sm font-semibold text-ink">LeetCode</div>
                <div className="font-mono text-xs text-mist">Max Rating: 1783</div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-mist">Global Percentile</span>
                <span className="font-mono font-medium text-signal">Top 8.5%</span>
              </div>
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-mist">Problems Solved</span>
                <span className="font-mono font-medium text-ink">600+</span>
              </div>
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-mist">Contest Participation</span>
                <span className="font-mono font-medium text-ink">Weekly (consistent)</span>
              </div>
            </div>
          </div>

          {/* CodeChef detail */}
          <div className="rounded-xl border border-border bg-panel p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ember/10">
                <svg className="h-5 w-5 text-ember" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M11.257.004C7.871.113 4.268 1.67 2.91 4.756c-1.086 2.464-.773 5.456.462 7.816 1.199 2.292 3.058 4.14 4.94 5.916 1.453 1.37 2.976 2.67 4.51 3.94.17.14.35.28.52.42.18-.15.36-.3.54-.45 1.54-1.27 3.06-2.57 4.51-3.94 1.89-1.78 3.74-3.62 4.94-5.92 1.24-2.36 1.55-5.35.46-7.81C22.43 1.67 18.83.11 15.44 0c-1.4-.04-2.8.24-4.18.04z" />
                </svg>
              </div>
              <div>
                <div className="font-display text-sm font-semibold text-ink">CodeChef</div>
                <div className="font-mono text-xs text-mist">Starters 213 (Rated)</div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-mist">Global Rank</span>
                <span className="font-mono font-medium text-ember">597 / 18,000+</span>
              </div>
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-mist">Division</span>
                <span className="font-mono font-medium text-ink">Division 4</span>
              </div>
              <div className="flex items-center justify-between font-body text-sm">
                <span className="text-mist">Top Percentile</span>
                <span className="font-mono font-medium text-ember">Top ~3.3%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveProgramming;
