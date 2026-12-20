import Link from "next/link";
import { navigationItems, socialLinks, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white py-10 sm:py-12">
      <div className="container-main">
        <div className="grid grid-cols-1 gap-9 border-b border-border pb-8 md:grid-cols-3">
          <div>
            <Link href="/" className="mb-4 inline-flex items-center gap-2.5">
              <img src="/mrtanz-logo.svg" alt="" width="48" height="48" className="h-11 w-11" />
              <span className="flex flex-col leading-tight">
                <span className="text-xl font-black text-text-primary">مستر <span className="text-accent-primary">طنز</span></span>
                <span className="mt-1 text-[10px] text-text-muted">خنده بر هر درد بی‌درمان دواست</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-8 text-text-secondary">{siteConfig.shortDescription}</p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-extrabold">دسترسی سریع</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-text-secondary hover:text-accent-primary">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-extrabold">شبکه‌های اجتماعی</h2>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-text-secondary hover:text-accent-primary">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. تمامی حقوق محفوظ است.</p>
          <a href="https://www.y22.ir" target="_blank" rel="noopener noreferrer"
            className="hover:text-accent-primary">طراحی توسط سایت راهنمای تهران</a>
        </div>
      </div>
    </footer>
  );
}
