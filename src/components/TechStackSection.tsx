import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const layers = [
  { layer: "Frontend", techs: "Next.js 14, TypeScript, Tailwind CSS" },
  { layer: "Backend", techs: "Node.js, Express, Python" },
  { layer: "Languages", techs: "JS, TS, Python, Java, Go, Rust, C++" },
  { layer: "AI Framework", techs: "CodeBERT, GraphCodeBERT, Tree-sitter" },
  { layer: "Security", techs: "Semgrep, CodeQL" },
  { layer: "Integrations", techs: "GitHub, GitLab, Bitbucket, Azure DevOps" },
];

const TechStackSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="stack" className="py-32 px-6" ref={ref}>
      <div className={`max-w-4xl mx-auto ${isVisible ? "" : "opacity-0"}`}>
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in" : ""}`}>
          <span className="text-sm text-primary font-medium code-text uppercase tracking-widest">Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-foreground">Technology</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {layers.map((l, i) => (
            <div
              key={l.layer}
              className={`glass-card rounded-xl p-5 ${isVisible ? "animate-fade-in" : ""}`}
              style={{ animationDelay: `${0.08 * i}s` }}
            >
              <div className="text-xs text-primary code-text uppercase tracking-wider mb-2">{l.layer}</div>
              <div className="text-foreground text-sm font-medium">{l.techs}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
