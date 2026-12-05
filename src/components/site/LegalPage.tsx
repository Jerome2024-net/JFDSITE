export function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string[] }[] }) {
  return (
    <div className="shell grid gap-8 pb-20 pt-10 md:gap-12 md:pb-28 md:pt-24 lg:grid-cols-12">
      <h1 className="font-serif text-h1 text-night lg:col-span-4">{title}</h1>
      <div className="space-y-10 md:space-y-12 lg:col-span-7 lg:col-start-6">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-serif text-h3 text-night">{s.h}</h2>
            {s.p.map((p, i) => (
              <p key={i} className="mt-4 leading-relaxed text-ink/85">{p}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
