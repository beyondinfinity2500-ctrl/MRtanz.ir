import Link from "next/link";

const items = [
  { href: "/", label: "خانه", icon: "⌂" },
  { href: "/videos/", label: "ویدیوها", icon: "▶" },
  { href: "/jokes/", label: "جوک", icon: "؟" },
  { href: "/playlists/", label: "پلی‌لیست", icon: "▤" },
  { href: "/articles/", label: "بیشتر", icon: "⋯" },
];

export function BottomNav() {
  return (
    <nav aria-label="ناوبری اصلی موبایل" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_18px_rgba(23,36,74,0.07)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-xl grid-cols-5">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-brand-lapis hover:text-brand-teal">
              <span aria-hidden="true" className="text-lg leading-6">{item.icon}</span>
              <span className="text-[10px] font-semibold">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
