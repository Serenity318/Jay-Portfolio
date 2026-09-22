type Job = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

const jobs: Job[] = [
  {
    role: "Full-Stack Software Engineer",
    company: "DJava Factory Sdn Bhd",
    period: "Jan 2026 – Present",
    highlights: [
      "Engineered a decoupled Kafka fan-out architecture replacing monolithic batch processing, reducing data latency and ensuring high fault tolerance for dynamic EDIFACT file generation (COPARN, APERAK, COARRI).",
      "Performed critical code audits and database logic updates within the scss-gatein software system. Resolved complex container size mapping issues across 10-foot to 45-foot container types, successfully maintaining 100% core system uptime.",
      "Configured AWS EC2 instances, managed UAT environment data migrations, and resolved critical containerization bugs during a system migration to JasperReports 7 within a Linux Docker environment.",
      "Developed native microservice endpoints dynamically aggregating relational entity data into secure, downloadable ZIP/PDF reports, utilizing cryptographic hashing to obfuscate sensitive supplier data.",
    ],
  },
  {
    role: "Software Engineer (Internship)",
    company: "Revenue Harvest Sdn Bhd",
    period: "Sept 2025 – Jan 2026",
    highlights: [
      "Delivered full-stack features by building React.js interfaces and scaling secure transactional backend APIs via Spring Boot, ensuring strict data integrity for consumer onboarding and payment authorization flows.",
      "Resolved UI filtering issues and backend bugs within the Fraud Monitoring System (FMS) using Spring Boot and React. Implemented robust audit trailing and timestamp logging to ensure precise tracking of system operations.",
      "Developed ECR integration logic in C++ establishing seamless communication between payment terminals and POS systems, successfully executing complex DuitNow QR payment flows.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-content px-6 py-16">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        Professional Experience
      </h2>

      <ol className="mt-8 space-y-8 border-l border-border pl-6">
        {jobs.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-base font-semibold text-foreground">
                {job.role}
                <span className="text-muted"> · {job.company}</span>
              </h3>
              <span className="font-mono text-xs text-muted">
                {job.period}
              </span>
            </div>

            <ul className="mt-3 space-y-2">
              {job.highlights.map((point, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-sm leading-relaxed text-muted"
                >
                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-muted" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
