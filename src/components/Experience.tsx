export default function Experience() {
  const bullets = [
    "Building and maintaining scalable backend APIs with JavaScript, TypeScript, and NestJS.",
    "Working with relational and graph data: MySQL via TypeORM, and Neo4j for complex relationship models.",
    "Implementing RAG systems and fine-tuning LLMs to power AI-driven product features.",
    "Developing and optimizing ML models with TensorFlow; leading R&D in both generative and discriminative AI.",
    "Running data pipelines: preprocessing, annotation, and visualization (e.g. Fiftyone); shipping object detection, image classification, and regression models.",
    "Shipping end-to-end features: scanning and recommendation flows, and professional networks backed by graph DBs and RAG.",
    "Building a chat experience over combined PDF and health data from wearable apps — using OpenAI, Vector store, NestJS, Langchain, PostgreSQL, and S3.",
    "Using AWS services including Lambda, IAM, RDS, EC2, and S3 to build and run scalable applications.",
    "Defining and managing AWS infrastructure as code (IaC) with Pulumi",
  ];

  return (
    <section id="experience" className="px-6 py-16 sm:px-10 md:px-16">
      <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold text-foreground mb-2">
        Experience
      </h2>
      <p className="text-muted text-lg mb-8">
        Software Engineer · Technology Rivers, Islamabad · Dec 2022 – Present
      </p>
      <ul className="space-y-3 max-w-3xl">
        {bullets.map((item) => (
          <li key={item} className="flex gap-3 text-muted leading-relaxed">
            <span className="text-accent mt-1.5 shrink-0">·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
