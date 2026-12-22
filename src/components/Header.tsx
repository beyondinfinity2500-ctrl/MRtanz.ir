"use client";

import { useState } from "react";
import Link from "next/link";
import { navigationItems } from "@/data/site";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="container-main grid min-h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 md:min-h-[68px] md:grid-cols-[auto_minmax(180px,1fr)_auto] md:gap-5">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="مستر طنز، صفحه اصلی">
          <img src="/mrtanz-logo.svg" alt="" width="40" height="40" className="h-9 w-9" />
          <span className="text-xl font-black text-brand-lapis">مستر <span className="text-brand-teal">طنز</span></span>
        </Link>
        <div className="yalda-greeting justify-self-center" role="note" aria-label="تبریک شب یلدا">
          <span className="yalda-flame yalda-flame-start" aria-hidden="true">✦</span>
          <span className="yalda-message">یلدا خجسته باد</span>
          <span className="yalda-flame yalda-flame-end" aria-hidden="true">✦</span>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          {navigationItems.map((item) => <Link key={item.href} href={item.href} className="text-sm font-semibold text-brand-lapis hover:text-brand-teal">{item.label}</Link>)}
        </nav>
        <button type="button" className="grid min-h-11 min-w-11 place-items-center rounded-lg text-brand-lapis hover:bg-soft-band md:hidden" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"} aria-expanded={mobileMenuOpen}>
          {mobileMenuOpen ? <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18" /></svg> : <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>}
        </button>
      </div>
      {mobileMenuOpen && <nav className="border-t border-border bg-white px-4 py-2 shadow-lg md:hidden">{navigationItems.map((item) => <Link key={item.href} href={item.href} className="block min-h-11 rounded-lg px-3 py-2 text-sm font-semibold text-brand-lapis hover:bg-soft-band" onClick={() => setMobileMenuOpen(false)}>{item.label}</Link>)}</nav>}
    </header>
  );
}
