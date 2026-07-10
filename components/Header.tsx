"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-bone/10 bg-void/55 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-3 font-display text-sm uppercase tracking-[0.28em] text-bone"
          onClick={() => setOpen(false)}
        >
          <span>{site.artist}</span>
          <span className="hidden text-[10px] text-ash group-hover:text-bone sm:inline">
            Shenzhen
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                  active ? "text-bone" : "text-ash hover:text-bone"
                }`}
              >
                <span className="mr-2 text-[10px] text-blood">{item.index}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center border border-bone/15 text-bone transition hover:border-bone/40 md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-bone/10 bg-void/95 px-5 py-5 backdrop-blur-xl md:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border border-bone/10 px-4 py-4 text-sm uppercase tracking-[0.2em] text-bone"
              >
                {item.label}
                <span className="text-[11px] text-blood">{item.index}</span>
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
