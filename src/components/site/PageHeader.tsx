import { Reveal } from "./Reveal";

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <header className="shell grid gap-8 pb-16 pt-14 md:pb-24 md:pt-24 lg:grid-cols-12">
      <Reveal className="lg:col-span-7">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="mt-5 font-serif text-h1 text-night">{title}</h1>
      </Reveal>
      {intro ? (
        <Reveal className="self-end lg:col-span-4 lg:col-start-9" delay={0.1}>
          <span className="rule-gold mb-6" aria-hidden="true" />
          <p className="text-[1.05rem] leading-relaxed text-muted">{intro}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
