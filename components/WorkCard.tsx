type WorkCardProps = {
  work: {
    title: string;
    kind: string;
    city: string;
    year: string;
    text: string;
    zh: string;
  };
};

export function WorkCard({ work }: WorkCardProps) {
  return (
    <article
      data-reveal
      data-buddha-tone="ash"
      className="group relative overflow-hidden border border-bone/10 bg-bone/[0.02] p-5 transition hover:border-blood/50"
    >
      <div className="mb-16 h-44 overflow-hidden bg-smoke">
        <div className="h-full w-full scale-105 bg-[radial-gradient(circle_at_38%_36%,rgba(122,15,20,0.54),transparent_18%),radial-gradient(circle_at_74%_70%,rgba(37,26,46,0.58),transparent_26%),linear-gradient(135deg,#030303,#140508_48%,#050505)] opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />
      </div>
      <div className="flex items-center justify-between gap-5 text-[11px] uppercase tracking-[0.22em] text-blood">
        <span>{work.kind}</span>
        <span>{work.city} / {work.year}</span>
      </div>
      <h2 className="mt-5 font-display text-2xl uppercase leading-tight text-bone">
        {work.title}
      </h2>
      <p className="mt-4 text-sm leading-6 text-ash">{work.text}</p>
      <p className="mt-2 text-sm leading-6 text-bone/60">{work.zh}</p>
    </article>
  );
}
