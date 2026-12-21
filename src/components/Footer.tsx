import Link from "next/link";
import { navigationItems, socialLinks, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white py-8 sm:py-10">
      <div className="container-main">
        <div className="grid grid-cols-1 gap-7 border-b border-border pb-7 sm:grid-cols-3">
          <div>
            <Link href="/" className="mb-3 inline-flex items-center gap-2">
              <img src="/mrtanz-logo.svg" alt="" width="40" height="40" className="h-10 w-10" />
              <span className="text-xl font-black text-brand-lapis">مستر طنز</span>
            </Link>
            <p className="max-w-xs text-sm leading-7 text-text-secondary">{siteConfig.shortDescription}</p>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-extrabold">دسترسی سریع</h2>
            <ul className="grid grid-cols-2 gap-3">
              {navigationItems.map((item) => <li key={item.href}><Link href={item.href} className="text-sm text-text-secondary hover:text-brand-teal">{item.label}</Link></li>)}
              <li><a href="/digikala.html/" rel="sponsored" className="text-sm text-text-secondary hover:text-brand-teal">دیجی‌کالا</a></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-extrabold">شبکه‌های اجتماعی</h2>
            <ul className="space-y-3">{socialLinks.map((link) => <li key={link.name}><a href={link.url} target="_blank" rel="noopener noreferrer" className="text-sm text-text-secondary hover:text-brand-teal">{link.name}</a></li>)}</ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-xs text-text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. تمامی حقوق محفوظ است.</p>
          <a href="https://www.y22.ir" target="_blank" rel="nofollow noopener noreferrer" className="hover:text-brand-teal">Y22</a>
        </div>
      </div>
    </footer>
  );
}
