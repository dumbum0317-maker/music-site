type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  zh?: string;
  text?: string;
};

export function SectionHeader({ eyebrow, title, zh, text }: SectionHeaderProps) {
  return (
    <div data-reveal className="mb-10 max-w-3xl">
      <p className="mb-4 text-xs uppercase tracking-[0.28em] text-blood">
        {eyebrow}
      </p>
      <h1 className="font-display text-4xl uppercase leading-none text-bone sm:text-6xl md:text-7xl">
        {title}
      </h1>
      {zh ? <p className="mt-4 text-lg text-bone/75">{zh}</p> : null}
      {text ? <p className="mt-5 max-w-2xl text-base leading-7 text-ash">{text}</p> : null}
    </div>
  );
}
