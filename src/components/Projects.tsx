import { ExternalLinkIcon, GitHubIcon } from "@/components/icons";

type Project = {
  name: string;
  description: string;
  tags: string[];
  repoUrl?: string;
};

const projects: Project[] = [
  {
    name: "Tax Q&A Assistant with RAG",
    description:
      "Take-home case study: a CRM with an assistant that answers Malaysian e-Invoice, income tax and SST questions from five official documents, with page-level citations. On a 10-question evaluation, 6 of 7 answerable questions were fully correct and all 3 out-of-scope questions were refused.",
    tags: ["RAG", "Gemini", "pgvector", "Next.js", "TypeScript"],
    repoUrl: "https://github.com/Serenity318/Case_Study",
  },
  {
    name: "GLStudio_Webapp",
    description:
      "Developed and deployed a React and Supabase application to run end-to-end operations for a service agency. Engineered frontend components, database logic, and authentication roles to manage customer service operations, live order listings, and financial settlement tracking.",
    tags: ["React", "Supabase", "Auth", "PostgreSQL"],
    repoUrl: "https://github.com/Serenity318/GLStudio_Webapp",
  },
  {
    name: "Construction Material Logistics Platform",
    description:
      "Contributed to a full-stack Next.js and Supabase PostgreSQL application that digitizes material ordering for construction sites, working on parts of the database schema and frontend.",
    tags: ["Next.js", "Supabase", "PostgreSQL", "TypeScript"],
  },
  {
    name: "Game Auction Bid Calculator",
    description:
      "Built a Python (pandas) command-line tool that estimates the value of in-game auction lots from revealed clues and recommends a bid each round.",
    tags: ["Python", "pandas", "CLI"],
    repoUrl: "https://github.com/Serenity318/game-auction-bid-calculator",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-content px-6 py-16">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        Technical Projects
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col justify-between rounded-lg border border-border bg-surface p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-foreground">
                  {project.name}
                </h3>
                {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`View ${project.name} on GitHub`}
                  className="flex-none text-muted transition-colors hover:text-accent"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border px-2 py-1 font-mono text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              View repository
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
