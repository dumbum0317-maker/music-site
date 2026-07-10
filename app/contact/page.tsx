import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { AmbientButton } from "@/components/AmbientButton";
import { Atmosphere } from "@/components/Atmosphere";
import { SectionHeader } from "@/components/SectionHeader";
import { site, socials } from "@/data/site";

const channels = [
  "DJ Booking / 演出邀约",
  "Music Production / 音乐制作",
  "Remix / 重混合作",
  "Sound Design / 声音设计",
];

export default function ContactPage() {
  return (
    <main className="px-5 pb-24 pt-32 sm:px-8">
      <Atmosphere />
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Open Channel / 打开频道"
          title="Contact"
          zh="Booking / Collaboration / Transmission"
          text="Use the placeholder email and social links now. Replace them later with real booking information and platform profiles."
        />

        <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal className="border border-bone/10 bg-bone/[0.025] p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-blood">
              Transmission Types
            </p>
            <div className="mt-10 grid gap-3">
              {channels.map((channel) => (
                <div
                  key={channel}
                  data-reveal
                  className="border border-bone/10 px-4 py-4 text-sm text-bone"
                >
                  {channel}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <AmbientButton href={`mailto:${site.email}`}>Send Signal</AmbientButton>
            </div>
          </div>

          <div data-reveal className="border border-bone/10 bg-bone/[0.025] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-bone">
              <Mail size={18} />
              <p className="font-display text-2xl uppercase tracking-[0.12em]">
                {site.email}
              </p>
            </div>
            <p className="mt-6 max-w-2xl text-base leading-7 text-ash">
              For booking, production, remix, and sound project enquiries.
              如需演出、制作、Remix 或声音项目合作，可通过邮箱或社交平台联系。
            </p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  data-reveal
                  className="flex items-center justify-between border border-bone/10 px-4 py-4 text-sm uppercase tracking-[0.16em] text-ash transition hover:border-blood/60 hover:text-bone"
                >
                  {social.label}
                  <ArrowUpRight size={15} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
