import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { AmbientButton } from "@/components/AmbientButton";
import { Atmosphere } from "@/components/Atmosphere";
import { ReleaseCard } from "@/components/ReleaseCard";
import { SectionHeader } from "@/components/SectionHeader";
import { WorkCard } from "@/components/WorkCard";
import { releases, site, soundTraits, works } from "@/data/site";

export default function Home() {
  const featuredRelease = releases.find((release) => release.featured) ?? releases[0];

  return (
    <main>
      <Atmosphere hero />
      <section className="home-hero relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-28 sm:px-8">
        <div className="frequency-lines absolute inset-0 opacity-30" />
        <div className="scroll-haze absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-void to-transparent" />
        <div className="absolute left-0 top-24 hidden w-full rotate-[-4deg] select-none overflow-hidden border-y border-bone/10 py-3 opacity-30 lg:block">
          <div className="kinetic-strip">
            <span>DUMBUM / HARD TECHNO / SHENZHEN / DARK PULSE / </span>
            <span>DUMBUM / HARD TECHNO / SHENZHEN / DARK PULSE / </span>
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_380px] lg:items-end">
          <div className="animate-reveal">
            <p className="mb-5 text-xs uppercase tracking-[0.34em] text-blood">
              {site.style} / {site.city}
            </p>

            <div
              data-parallax-logo
              className="relative -ml-1 max-w-[1040px] py-2 sm:-ml-3"
            >
              <h1 className="sr-only">{site.artist}</h1>
              <div className="absolute inset-x-8 bottom-2 h-12 bg-blood/15 blur-3xl" />
              <Image
                src="/images/dumbum-logo-v3.png"
                alt="Dumbum"
                width={1533}
                height={203}
                priority
                unoptimized
                className="relative h-auto w-full max-w-[94vw] object-contain drop-shadow-[0_0_18px_rgba(230,224,212,0.1)]"
              />
            </div>

            <div className="mt-8 max-w-3xl border-l border-blood/60 pl-5">
              <p className="text-balance text-2xl leading-tight text-bone sm:text-4xl">
                {site.tagline}
              </p>
              <p className="mt-4 text-lg text-ash">{site.taglineZh}</p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <AmbientButton href="/music">Enter Frequencies</AmbientButton>
              <Link href="/about" className="hero-cta hero-cta--secondary group">
                <span className="hero-cta__glow" />
                <span className="relative">The Source</span>
                <ArrowUpRight
                  size={16}
                  className="relative transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          <div data-reveal data-buddha-tone="blood" className="hero-output-panel">
            <div className="flex items-start justify-between gap-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-blood">
                Current Output
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-ash">
                148 BPM
              </p>
            </div>
            <h2 className="mt-9 font-display text-4xl uppercase leading-none text-bone">
              {featuredRelease.title}
            </h2>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-ash">
              {featuredRelease.type} / {featuredRelease.bpm} / {featuredRelease.year}
            </p>
            <div className="mt-8 h-20 overflow-hidden border-y border-bone/10">
              <div className="sound-bars flex h-full items-end gap-1 opacity-80">
                {Array.from({ length: 34 }).map((_, index) => (
                  <span
                    key={index}
                    className="w-full bg-blood/70"
                    style={{
                      animationDelay: `${index * 28}ms`,
                      height: `${18 + ((index * 23) % 62)}%`,
                    }}
                  />
                ))}
              </div>
            </div>
            <p className="mt-7 text-sm leading-6 text-ash">
              {featuredRelease.mood}. {featuredRelease.zh}。
            </p>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-ash sm:flex">
          Scroll
          <ArrowDown size={13} />
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-reveal>
            <SectionHeader
              eyebrow="01 / Frequency Range"
              title="Dark Rhythm Field"
              zh="黑暗节奏场域"
              text={site.intro}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {soundTraits.map((trait) => (
              <article
                key={trait.title}
                data-reveal
                className="group border border-bone/10 bg-bone/[0.025] p-6 transition hover:border-blood/50 hover:bg-blood/[0.03]"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-blood">
                  {trait.zh}
                </p>
                <h2 className="mt-8 font-display text-3xl uppercase text-bone">
                  {trait.title}
                </h2>
                <p className="mt-5 text-sm leading-6 text-ash">{trait.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-reveal>
            <SectionHeader
              eyebrow="02 / Selected Frequencies"
              title="Music"
              zh="频率档案"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {releases.map((release) => (
              <ReleaseCard key={release.id} release={release} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-reveal>
            <SectionHeader
              eyebrow="03 / Fragments"
              title="Works"
              zh="现场碎片"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {works.slice(0, 2).map((work) => (
              <WorkCard key={work.title} work={work} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
