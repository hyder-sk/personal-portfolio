"use client";

const LOGOS: { name: string; src: string }[] = [
  { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "NestJS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "TensorFlow", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
  { name: "MySQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
  { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "Neo4j", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/neo4j/neo4j-original.svg" },
  { name: "AWS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "OpenAI", src: "https://cdn.simpleicons.org/openai/412991" },
  { name: "Langchain", src: "https://cdn.simpleicons.org/langchain/1C3C3C" },
  { name: "Pulumi", src: "https://cdn.simpleicons.org/pulumi/8A3395" },
  { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "C++", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
];

function LogoItem({ name, src }: Readonly<{ name: string; src: string }>) {
  return (
    <div className="flex shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-4 transition hover:border-white/20 hover:bg-white/10">
      <img
        src={src}
        alt={name}
        title={name}
        className="h-8 w-8 object-contain sm:h-10 sm:w-10"
        width={40}
        height={40}
      />
      <span className="ml-3 text-sm font-medium text-muted sm:text-foreground">{name}</span>
    </div>
  );
}

export default function LogoMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-6">
      <div className="flex animate-marquee gap-6">
        {[...LOGOS, ...LOGOS].map((logo, i) => (
          <LogoItem key={`${logo.name}-${i}`} name={logo.name} src={logo.src} />
        ))}
      </div>
    </section>
  );
}
