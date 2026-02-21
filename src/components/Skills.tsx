const GROUPS: { title: string; items: string[] }[] = [
  {
    title: "AI/ML & Data",
    items: [
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "TensorFlow",
      "OpenAI",
      "Voxel51",
      "Langchain",
      "Deep Learning",
      "Data Science",
      "Data Engineering",
      "Feature Engineering",
      "Data Analysis",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "NestJS", "JavaScript", "TypeScript", "TypeORM"],
  },
  {
    title: "Databases",
    items: ["Neo4j", "Graph DBs", "MySQL", "PostgreSQL"],
  },
  {
    title: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "C++", "Java"],
  },
  {
    title: "Cloud & Tools",
    items: ["AWS", "Pulumi", "IaC"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-16 sm:px-10 md:px-16">
      <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold text-foreground mb-8">
        Skills
      </h2>
      <div className="flex flex-col gap-10 max-w-3xl">
        {GROUPS.map((group) => (
          <div key={group.title}>
            <h3 className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
