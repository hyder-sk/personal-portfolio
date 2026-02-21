const ITEMS = [
  {
    degree: "MSC(CS), Computer Science",
    school: "Quaid-i-Azam University",
    period: "Feb 2020 – Mar 2022",
  },
  {
    degree: "Associate's degree, Computer Science",
    school: "Superior College",
    period: "Oct 2017 – Dec 2019",
  },
];

export default function Education() {
  return (
    <section id="education" className="px-6 py-16 sm:px-10 md:px-16">
      <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold text-foreground mb-8">
        Education
      </h2>
      <ul className="space-y-6 max-w-2xl">
        {ITEMS.map((item) => (
          <li key={item.school} className="border-l-2 border-accent/30 pl-6">
            <p className="font-medium text-foreground">{item.degree}</p>
            <p className="text-muted">{item.school}</p>
            <p className="text-sm text-muted mt-1">{item.period}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
