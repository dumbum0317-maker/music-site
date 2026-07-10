import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type AmbientButtonProps = {
  href: string;
  children: React.ReactNode;
};

export function AmbientButton({ href, children }: AmbientButtonProps) {
  return (
    <Link
      href={href}
      className="hero-cta group text-bone"
    >
      <span className="hero-cta__glow" />
      <span className="relative">{children}</span>
      <ArrowUpRight size={16} className="relative transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
