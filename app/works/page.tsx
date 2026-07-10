import { Atmosphere } from "@/components/Atmosphere";
import { SectionHeader } from "@/components/SectionHeader";
import { WorkCard } from "@/components/WorkCard";
import { works } from "@/data/site";

export default function WorksPage() {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8">
      <Atmosphere />
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Fragments / 现场碎片"
          title="Works"
          zh="演出、声音合作与暗场档案"
          text="A living archive for DJ sets, mixes, sound design, visual collaborations, and future live documentation."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {works.map((work) => (
            <WorkCard key={work.title} work={work} />
          ))}
        </div>
      </div>
    </main>
  );
}
