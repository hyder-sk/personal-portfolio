export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex flex-col justify-center px-6 pt-24 pb-16 sm:px-10 md:px-16"
    >
      <p className="text-accent font-medium text-sm uppercase tracking-widest mb-4">
        Hi, I&apos;m
      </p>
      <h1 className="font-[family-name:var(--font-syne)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
        Muhammad Haider Shahab
      </h1>
      <p className="mt-4 text-xl sm:text-2xl text-muted font-medium">
        AWS Certified · AI/ML Engineer · Backend Engineer
      </p>
      <p className="mt-6 max-w-xl text-muted text-lg">
        Building intelligent systems and scalable backends.
      </p>
    </section>
  );
}
