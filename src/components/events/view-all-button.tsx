import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ViewAllButtonProps = {
  href: string;
  label?: string;
};

export function ViewAllButton({ href, label = "View All" }: ViewAllButtonProps) {
  return (
    <div className="flex justify-center pt-6">
      <Link
        href={href}
        className="group inline-flex items-center gap-2 rounded-full border border-border px-8 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-text-secondary transition-colors hover:border-primary hover:text-primary"
      >
        {label}
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
