"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Major Progress", href: "/major-progress" },
  { label: "Recommendations", href: "/recommendations" },
  { label: "Schedule", href: "/schedule" },
  { label: "Study Match", href: "/study-match" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="w-full bg-slate-900">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-white font-semibold tracking-wide">
          SmartCourse AI
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {tabs.map((t) => {
            const active = pathname === t.href || pathname.startsWith(t.href + "/");
            return (
              <Link
                key={t.href}
                href={t.href}
                className={[
                  "text-sm transition-colors",
                  active ? "text-white" : "text-slate-300 hover:text-white",
                ].join(" ")}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>

        <div className="text-slate-300 text-sm hidden md:block">Demo</div>
      </div>
    </header>
  );
}