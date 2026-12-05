"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminNav({ links }: { links: { href: string; label: string; badge?: number }[] }) {
  const path = usePathname();
  return (
    <nav aria-label="Administration">
      <ul className="-mx-2 flex gap-1 overflow-x-auto lg:flex-col">
        {links.map((l) => {
          const active = l.href === "/admin" ? path === "/admin" : path.startsWith(l.href);
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between gap-3 px-3 py-2 text-sm transition-colors ${active ? "bg-white/10 text-ivory" : "text-ivory/70 hover:text-ivory"}`}
              >
                {l.label}
                {l.badge ? <span className="bg-gold px-1.5 text-[0.7rem] font-semibold text-night">{l.badge}</span> : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
