import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site, socials } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-bone/10 px-5 py-10 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-display text-xl uppercase tracking-[0.24em] text-bone">
            {site.artist}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ash">
            {site.style} from {site.city}. 黑暗脉冲，重型节奏，深夜频率。
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {socials.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              className="inline-flex items-center gap-2 border border-bone/10 px-3 py-2 text-xs uppercase tracking-[0.16em] text-ash transition hover:border-blood/60 hover:text-bone"
            >
              {social.label}
              <ArrowUpRight size={13} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
