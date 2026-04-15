import { ShieldCheck, Zap, Paintbrush, Bug, Lightbulb, Brain } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const features = [
  { icon: ShieldCheck, title: "Security Vulnerability Scan", description: "Detects OWASP Top 10, injection flaws, and authentication vulnerabilities automatically." },
  { icon: Zap, title: "Performance Anti-pattern Detection", description: "Identifies inefficient loops, memory leaks, and synchronous blocking operations." },
  { icon: Paintbrush, title: "Style Consistency Enforcement", description: "Ensures all code adheres to established team conventions automatically." },
  { icon: Bug, title: "Logic Error Detection", description: "Flags off-by-one errors, null pointer risks, and concurrency race conditions." },
  { icon: Lightbulb, title: "Best Practice Suggestions", description: "Recommends modern design patterns and flags deprecated API usage." },
  { icon: Brain, title: "Learning from Past Reviews", description: "Continuously improves suggestions by incorporating accepted reviewer feedback." },
];

const FeaturesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="features" className="py-32 px-6" ref={ref}>
      <div className={`max-w-6xl mx-auto ${isVisible ? "" : "opacity-0"}`}>
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in" : ""}`}>
          <span className="text-sm text-primary font-medium code-text uppercase tracking-widest">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-foreground">Your first line of defence</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Six AI-powered engines working in concert on every pull request.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`glass-card rounded-xl p-6 hover:border-primary/30 transition-all duration-300 group ${isVisible ? "animate-fade-in" : ""}`}
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
