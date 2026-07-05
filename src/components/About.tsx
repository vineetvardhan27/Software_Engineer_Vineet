const About = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-signal">
            About
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Trajectory, not adjectives.
          </h2>
          <div className="mt-6 space-y-4 font-body text-base leading-relaxed text-mist sm:text-lg">
            <p>
              Started with competitive programming — 600+ problems, top 8.5% on LeetCode —
              which built the algorithmic instinct I bring to every system I design.
            </p>
            <p>
              Then shipped two full-stack products: a B2B SaaS invoicing platform with an
              AI-powered OCR pipeline, and a real-time collaborative coding-interview tool
              with WebSocket state synchronization.
            </p>
            <p>
              At my internship, I applied ML to industry problems — computer vision for
              fraud detection, gradient-boosted models for profitability forecasting — and
              owned the pipeline from data ingestion to REST API delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;