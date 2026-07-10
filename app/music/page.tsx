import { Atmosphere } from "@/components/Atmosphere";
import { ReleaseCard } from "@/components/ReleaseCard";
import { SectionHeader } from "@/components/SectionHeader";
import { releases } from "@/data/site";

export default function MusicPage() {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8">
      <Atmosphere />
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Frequencies / 频率档案"
          title="Music"
          zh="Techno / Hard Techno 作品与 Mix 占位"
          text="Placeholder releases are structured as frequency records. Replace them later with real covers, platform links, previews, and release notes."
        />

        <div data-reveal className="mb-16 border border-bone/10 bg-bone/[0.025] p-5 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-blood">
                Featured Transmission
              </p>
              <h2 className="mt-8 font-display text-5xl uppercase leading-none text-bone sm:text-7xl">
                Black Pressure
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-ash">
                A 148 BPM descent built for late rooms, closed eyes, and heavy
                movement. 这里后续可替换为真实发行介绍。
              </p>
            </div>
            <div className="h-28 overflow-hidden border-y border-bone/10">
              <div className="sound-bars flex h-full items-end gap-1">
                {Array.from({ length: 58 }).map((_, index) => (
                  <span
                    key={index}
                    className="w-full bg-gradient-to-t from-blood to-bone/45"
                    style={{
                      animationDelay: `${index * 24}ms`,
                      height: `${12 + ((index * 17) % 82)}%`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {releases.map((release) => (
            <ReleaseCard key={release.id} release={release} />
          ))}
        </div>
      </div>
    </main>
  );
}
