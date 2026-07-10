import { Play } from "lucide-react";

type ReleaseCardProps = {
  release: {
    id: string;
    title: string;
    type: string;
    bpm: string;
    year: string;
    mood: string;
    zh: string;
    featured?: boolean;
  };
};

export function ReleaseCard({ release }: ReleaseCardProps) {
  return (
    <article
      data-reveal
      data-buddha-tone={release.featured ? "blood" : "bone"}
      className="group relative overflow-hidden border border-bone/10 bg-bone/[0.025] p-5 transition hover:border-blood/50 hover:bg-blood/[0.035]"
    >
      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blood to-transparent" />
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blood/20 blur-3xl" />
      </div>

      <div className="relative flex min-h-[260px] flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-ash">
            <span>{release.id}</span>
            <span>{release.year}</span>
          </div>
          <div className="mt-8 aspect-square max-w-56 border border-bone/10 bg-[radial-gradient(circle_at_50%_50%,rgba(122,15,20,0.45),transparent_28%),radial-gradient(circle_at_50%_50%,rgba(230,224,212,0.14),transparent_2px),#090706] shadow-low">
            <div className="h-full w-full bg-[repeating-radial-gradient(circle_at_50%_50%,rgba(230,224,212,0.09)_0_1px,transparent_1px_9px)] opacity-55" />
          </div>
        </div>

        <div className="relative mt-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.22em] text-blood">
              {release.type} / {release.bpm}
            </p>
            <button
              type="button"
              aria-label={`Play ${release.title}`}
              className="flex h-10 w-10 items-center justify-center border border-bone/15 text-bone transition group-hover:border-blood/60 group-hover:bg-blood/15"
            >
              <Play size={15} fill="currentColor" />
            </button>
          </div>
          <h2 className="font-display text-2xl uppercase leading-tight text-bone">
            {release.title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-ash">{release.mood}</p>
          <p className="mt-1 text-sm leading-6 text-bone/60">{release.zh}</p>
        </div>
      </div>
    </article>
  );
}
