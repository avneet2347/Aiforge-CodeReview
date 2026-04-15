const layers = [
  { layer: "Frontend", techs: "Next.js 14, TypeScript, Tailwind CSS" },
  { layer: "Backend", techs: "Node.js, Express, Python" },
  { layer: "Languages", techs: "JS, TS, Python, Java, Go, Rust, C++" },
  { layer: "AI Framework", techs: "CodeBERT, GraphCodeBERT, Tree-sitter" },
  { layer: "Security", techs: "Semgrep, CodeQL" },
  { layer: "Integrations", techs: "GitHub, GitLab, Bitbucket, Azure DevOps" },
];

const TechStackSection = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm text-primary font-medium code-text uppercase tracking-widest">Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-foreground">Technology</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {layers.map((l) => (
            <div key={l.layer} className="glass-card rounded-xl p-5">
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
