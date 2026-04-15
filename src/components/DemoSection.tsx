import { useState } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";

const codeLines = [
  { num: 1, text: 'import express from "express";', issue: null },
  { num: 2, text: "const app = express();", issue: null },
  { num: 3, text: "", issue: null },
  { num: 4, text: 'app.get("/user", async (req, res) => {', issue: null },
  { num: 5, text: "  const userId = req.query.id;", issue: { type: "security", severity: "error", message: "Unsanitized user input used directly — SQL injection risk. Use parameterized queries." } },
  { num: 6, text: '  const query = `SELECT * FROM users WHERE id = ${userId}`;', issue: { type: "security", severity: "error", message: "String interpolation in SQL query — critical injection vulnerability. Use prepared statements." } },
  { num: 7, text: "  const result = await db.query(query);", issue: null },
  { num: 8, text: "", issue: null },
  { num: 9, text: "  var userData = result.rows[0];", issue: { type: "style", severity: "warn", message: "Use 'const' or 'let' instead of 'var'. Var has function-level scoping issues." } },
  { num: 10, text: "  for (var i = 0; i < result.rows.length; i++) {", issue: { type: "performance", severity: "info", message: "Consider using Array.map() or for...of for cleaner iteration." } },
  { num: 11, text: "    console.log(result.rows[i]);", issue: { type: "best-practice", severity: "warn", message: "Remove console.log from production code. Use a structured logger instead." } },
  { num: 12, text: "  }", issue: null },
  { num: 13, text: "  res.json(userData);", issue: null },
  { num: 14, text: "});", issue: null },
];

const severityConfig = {
  error: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10 border-destructive/30" },
  warn: { icon: AlertTriangle, color: "text-yellow-400", bg: "bg-yellow-400/10 border-yellow-400/30" },
  info: { icon: Info, color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/30" },
};

const DemoSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [activeLine, setActiveLine] = useState<number | null>(6);

  const activeIssue = codeLines.find((l) => l.num === activeLine)?.issue;

  return (
    <section id="demo" className="py-32 px-6 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      <div className={`max-w-5xl mx-auto relative z-10 ${isVisible ? "" : "opacity-0"}`}>
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in" : ""}`}>
          <span className="text-sm text-primary font-medium code-text uppercase tracking-widest">Live Preview</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-foreground">Interactive Demo</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Click on highlighted lines to see what AIForge catches.
          </p>
        </div>

        <div className={`grid lg:grid-cols-5 gap-6 ${isVisible ? "animate-fade-in" : ""}`} style={{ animationDelay: "0.2s" }}>
          {/* Code panel */}
          <div className="lg:col-span-3 glass-card rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
              <div className="w-3 h-3 rounded-full bg-primary/60" />
              <span className="ml-2 text-xs text-muted-foreground code-text">server.js — Pull Request #247</span>
            </div>
            <div className="p-4 overflow-x-auto">
              {codeLines.map((line) => (
                <div
                  key={line.num}
                  onClick={() => line.issue && setActiveLine(line.num)}
                  className={`flex items-start gap-3 px-2 py-0.5 rounded transition-colors ${
                    line.issue
                      ? "cursor-pointer hover:bg-secondary/50"
                      : ""
                  } ${activeLine === line.num ? "bg-secondary/70" : ""}`}
                >
                  <span className="text-xs text-muted-foreground code-text w-6 text-right shrink-0 pt-0.5 select-none">
                    {line.num}
                  </span>
                  <div className="flex items-center gap-2 min-w-0">
                    {line.issue && (() => {
                      const cfg = severityConfig[line.issue.severity as keyof typeof severityConfig];
                      const Icon = cfg.icon;
                      return <Icon className={`w-3.5 h-3.5 shrink-0 ${cfg.color}`} />;
                    })()}
                    <code className="text-sm code-text text-foreground/90 whitespace-pre">{line.text}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Annotation panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {activeIssue ? (
              <div className={`glass-card rounded-xl p-5 border ${severityConfig[activeIssue.severity as keyof typeof severityConfig].bg} animate-scale-in`}>
                <div className="flex items-center gap-2 mb-3">
                  {(() => {
                    const cfg = severityConfig[activeIssue.severity as keyof typeof severityConfig];
                    const Icon = cfg.icon;
                    return <Icon className={`w-5 h-5 ${cfg.color}`} />;
                  })()}
                  <span className={`text-sm font-semibold capitalize ${severityConfig[activeIssue.severity as keyof typeof severityConfig].color}`}>
                    {activeIssue.severity === "error" ? "Critical" : activeIssue.severity === "warn" ? "Warning" : "Suggestion"}
                  </span>
                  <span className="text-xs text-muted-foreground code-text ml-auto uppercase">{activeIssue.type}</span>
                </div>
                <p className="text-sm text-foreground leading-relaxed">{activeIssue.message}</p>
                <div className="mt-4 text-xs text-muted-foreground code-text">Line {activeLine}</div>
              </div>
            ) : (
              <div className="glass-card rounded-xl p-5 flex items-center justify-center text-muted-foreground text-sm">
                Click a highlighted line to inspect
              </div>
            )}

            {/* Summary */}
            <div className="glass-card rounded-xl p-5">
              <h4 className="text-sm font-semibold text-foreground mb-3">Review Summary</h4>
              <div className="space-y-2">
                {[
                  { label: "Critical", count: 2, color: "text-destructive" },
                  { label: "Warnings", count: 2, color: "text-yellow-400" },
                  { label: "Suggestions", count: 1, color: "text-blue-400" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{s.label}</span>
                    <span className={`text-sm font-bold code-text ${s.color}`}>{s.count}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-border/50 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">Review completed in 1.2s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
