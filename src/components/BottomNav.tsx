"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "خانه", icon: "⌂" },
  { href: "/videos/", label: "ویدیوها", icon: "▶" },
  { href: "/jokes/", label: "جوک", icon: "؟" },
  { href: "/playlists/", label: "پلی‌لیست", icon: "▤" },
  { href: "/articles/", label: "مقاله‌ها", icon: "▧" },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="ناوبری اصلی موبایل" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_18px_rgba(23,36,74,0.07)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-xl grid-cols-5">
        {items.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link href={item.href} aria-current={active ? "page" : undefined} className={`bottom-nav-link flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 ${active ? "is-active" : ""}`}>
                <span aria-hidden="true" className="text-[22px] leading-7">{item.icon}</span>
                <span className="text-[11px] font-bold">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
