const stackGroups = [
  {
    title: "Languages",
    items: ["Java", "JavaScript/TypeScript", "C++", "SQL", "Python"],
  },
  {
    title: "AI / LLM",
    items: ["RAG", "Embeddings", "Vector search (pgvector)", "Gemini API", "Prompt design", "LLM evaluation"],
  },
  {
    title: "Frameworks",
    items: [
      "Spring Boot",
      "Spring Cloud",
      "React.js",
      "Next.js",
      "Google Web Toolkit (GWT)",
      "Hibernate",
    ],
  },
  {
    title: "Architecture & DB",
    items: [
      "Microservices",
      "RESTful APIs",
      "Apache Kafka",
      "Apache Camel",
      "Oracle",
      "MySQL",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    title: "Tools & DevOps",
    items: [
      "Docker",
      "Git",
      "Maven",
      "JasperReports",
      "Jira",
      "Postman",
      "AWS EC2",
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="mx-auto max-w-content px-6 py-16">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        Tech Stack
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
        {stackGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              {group.title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
