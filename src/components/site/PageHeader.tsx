import { Reveal } from "./Reveal";

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <header className="shell grid gap-6 pb-12 pt-10 md:gap-8 md:pb-24 md:pt-24 lg:grid-cols-12">
      <Reveal className="lg:col-span-7">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="mt-4 font-serif md:mt-5 text-h1 text-night">{title}</h1>
      </Reveal>
      {intro ? (
        <Reveal className="self-end lg:col-span-4 lg:col-start-9" delay={0.1}>
          <span className="rule-gold mb-5 md:mb-6" aria-hidden="true" />
          <p className="text-base leading-relaxed text-muted md:text-[1.05rem]">{intro}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
