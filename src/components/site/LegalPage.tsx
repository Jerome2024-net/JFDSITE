export function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string[] }[] }) {
  return (
    <div className="shell grid gap-12 pb-28 pt-14 md:pt-24 lg:grid-cols-12">
      <h1 className="font-serif text-h1 text-night lg:col-span-4">{title}</h1>
      <div className="space-y-12 lg:col-span-7 lg:col-start-6">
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
