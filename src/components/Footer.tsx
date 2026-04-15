const Footer = () => (
  <footer className="border-t border-border py-12 px-6">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold text-foreground">AIForge</span>
        <span className="text-muted-foreground text-sm">CodeReview</span>
      </div>
      <p className="text-xs text-muted-foreground code-text">
        AIForge Technical Suite · Confidential · April 2026
      </p>
    </div>
  </footer>
);

export default Footer;
