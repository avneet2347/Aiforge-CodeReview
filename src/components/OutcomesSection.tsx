import { CheckCircle2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const outcomes = [
  "Reduce manual code review time by 70%, enabling engineers to focus on complex design decisions",
  "Decrease security vulnerabilities reaching production by 90%",
  "Improve codebase-wide consistency and style compliance across all contributors",
  "Accelerate onboarding of new developers through consistent, automated, educational feedback",
];

const OutcomesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="outcomes" className="py-32 px-6 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-accent/[0.02] to-transparent" />
      <div className={`max-w-3xl mx-auto relative z-10 ${isVisible ? "" : "opacity-0"}`}>
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in" : ""}`}>
          <span className="text-sm text-accent font-medium code-text uppercase tracking-widest">Impact</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-foreground">Expected Outcomes</h2>
        </div>

        <div className="space-y-5">
          {outcomes.map((o, i) => (
            <div
              key={o}
              className={`flex items-start gap-4 glass-card rounded-xl p-5 ${isVisible ? "animate-fade-in-left" : ""}`}
              style={{ animationDelay: `${0.15 * i}s` }}
            >
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <p className="text-foreground leading-relaxed">{o}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OutcomesSection;
