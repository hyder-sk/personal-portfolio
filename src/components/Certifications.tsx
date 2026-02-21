const CERTS = [
  { name: "Deep Learning Specialization", date: "Apr 2023" },
  { name: "AWS Certified Cloud Practitioner", date: "Aug 2023" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="px-6 py-16 sm:px-10 md:px-16">
      <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold text-foreground mb-8">
        Certifications
      </h2>
      <div className="flex flex-wrap gap-4 max-w-2xl">
        {CERTS.map((c) => (
          <div
            key={c.name}
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 min-w-[200px]"
          >
            <p className="font-medium text-foreground">{c.name}</p>
            <p className="text-sm text-muted mt-1">{c.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
