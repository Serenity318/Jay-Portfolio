import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

const socials = [
  {
    href: "https://github.com/Serenity318",
    label: "GitHub",
    icon: GitHubIcon,
  },
  {
    href: "https://www.linkedin.com/in/jay-lieow-4574152bb/",
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
  {
    href: "mailto:jaylieow318@gmail.com",
    label: "Email",
    icon: MailIcon,
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-content px-6 pb-16 pt-20 sm:pt-28"
    >
      <p className="font-mono text-sm text-accent">Hi, my name is</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Jay Lieow
      </h1>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-muted sm:text-3xl">
        Full-Stack Software Engineer
      </h2>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        Full-Stack Software Engineer specializing in scalable enterprise
        microservices and high-performance web applications. Proven track
        record of architecting decoupled backend systems, migrating legacy
        infrastructure, and deploying robust data interchange pipelines.
      </p>

      <div className="mt-8 flex items-center gap-4">
        {socials.map(({ href, label, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </section>
  );
}
