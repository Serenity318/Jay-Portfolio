import { DownloadIcon } from "@/components/icons";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-6 py-4">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-foreground hover:text-accent transition-colors"
        >
          Jay Lieow
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm text-muted sm:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/jay-lieow-resume.pdf"
          download
          className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <DownloadIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Download Resume</span>
          <span className="sm:hidden">Resume</span>
        </a>
      </div>
    </header>
  );
}
