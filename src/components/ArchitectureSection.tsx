import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const aiComponents = [
  { name: "Vulnerability Detection", method: "Graph Neural Networks", purpose: "Identifies security anti-patterns within the code's structural graph" },
  { name: "Code Understanding", method: "Transformer Models", purpose: "Analyzes code semantics to detect logical errors and subtle defects" },
  { name: "Performance Analysis", method: "Static Code Analysis", purpose: "Detects inefficient patterns, memory leaks, and blocking operations" },
  { name: "Style Enforcement", method: "Automated Rule Learning", purpose: "Learns and enforces team-specific style conventions organically" },
  { name: "Best Practice Checking", method: "Knowledge Graph", purpose: "Benchmarks code against curated industry standards" },
];

const ArchitectureSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="architecture" className="py-32 px-6 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      <div className={`max-w-5xl mx-auto relative z-10 ${isVisible ? "" : "opacity-0"}`}>
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in" : ""}`}>
          <span className="text-sm text-accent font-medium code-text uppercase tracking-widest">Architecture</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-foreground">AI Integration</h2>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-4 px-6 py-3 text-xs text-muted-foreground code-text uppercase tracking-wider">
            <span>Component</span><span>Method</span><span>Purpose</span>
          </div>
          {aiComponents.map((c, i) => (
            <div
              key={c.name}
              className={`grid grid-cols-3 gap-4 glass-card rounded-lg px-6 py-4 items-center hover:border-primary/20 transition-colors ${isVisible ? "animate-fade-in" : ""}`}
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <span className="font-semibold text-foreground text-sm">{c.name}</span>
              <span className="text-primary code-text text-sm">{c.method}</span>
              <span className="text-muted-foreground text-sm">{c.purpose}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
