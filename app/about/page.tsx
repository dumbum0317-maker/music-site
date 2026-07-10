import { Atmosphere } from "@/components/Atmosphere";
import { SectionHeader } from "@/components/SectionHeader";
import { site, soundTraits, timeline } from "@/data/site";

export default function AboutPage() {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8">
      <Atmosphere />
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="The Source / 声音源头"
          title="Pressure, Shadow, Speed"
          zh="压力、阴影、速度"
          text={site.introZh}
        />

        <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal className="border border-bone/10 bg-bone/[0.025] p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-blood">
              Artist Statement
            </p>
            <p className="mt-10 text-2xl leading-snug text-bone">
              The sound moves between tension and release, built from repetition,
              pressure, and the quiet violence of bass.
            </p>
            <p className="mt-6 text-lg leading-8 text-ash">
              声音游走在紧张与释放之间，由重复、压力，以及低频中安静的暴力构成。
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {soundTraits.map((trait) => (
              <div
                key={trait.title}
                data-reveal
                className="border border-bone/10 bg-void/35 p-5"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-blood">
                  {trait.zh}
                </p>
                <h2 className="mt-7 font-display text-2xl uppercase text-bone">
                  {trait.title}
                </h2>
                <p className="mt-4 text-sm leading-6 text-ash">{trait.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[320px_1fr]">
          <div data-reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-blood">
              Timeline / 时间线
            </p>
            <h2 className="mt-5 font-display text-4xl uppercase text-bone">
              Field Notes
            </h2>
          </div>
          <div className="grid gap-4">
            {timeline.map((item) => (
              <article
                key={`${item.year}-${item.title}`}
                data-reveal
                className="grid gap-5 border border-bone/10 bg-bone/[0.02] p-5 sm:grid-cols-[110px_1fr]"
              >
                <p className="font-display text-3xl text-blood">{item.year}</p>
                <div>
                  <h3 className="text-xl text-bone">{item.title}</h3>
                  <p className="mt-2 text-sm text-ash">{item.zh}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
