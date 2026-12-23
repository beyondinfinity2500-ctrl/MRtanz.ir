"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/data/site";

const humorQuotes = [
  { text: "بخند به روی دنیا، دنیا به روت بخنده.", source: "گفته‌ای مردمی" },
  { text: "خنده بر هر درد بی‌درمان دواست.", source: "ضرب‌المثل فارسی" },
  { text: "خنده بزن بر بهار غم رو فراموش بکن.", source: "از پیشنهادهای مخاطبان مستر طنز" },
  { text: "خنده، زبان مشترک دل‌هاست.", source: "مستر طنز" },
  { text: "طنز، گاهی حقیقت را روشن‌تر از هزار سخنرانی نشان می‌دهد.", source: "مستر طنز" },
  { text: "از همه روزها، روزی که در آن نخندیده‌ایم از دست‌رفته‌تر است.", source: "نیکولا شامفور" },
  { text: "نژاد بشر یک سلاح واقعاً مؤثر دارد: خنده.", source: "منسوب به مارک تواین" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    setQuoteIndex(Math.floor(Math.random() * humorQuotes.length));
    const interval = window.setInterval(() => {
      setQuoteIndex((current) => (current + 1) % humorQuotes.length);
    }, 8000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const quote = humorQuotes[quoteIndex];

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="container-main header-main">
        <Link href="/" className="header-brand" aria-label="مستر طنز، صفحه اصلی">
          <img src="/mrtanz-logo.svg" alt="" width="40" height="40" className="h-9 w-9" />
          <span className="text-xl font-black text-brand-lapis">مستر <span className="text-brand-teal">طنز</span></span>
        </Link>
        <div className="yalda-greeting" role="note" aria-label="تبریک شب یلدا">
          <span className="yalda-flame" aria-hidden="true">✦</span>
          <span className="yalda-message">یلدا خجسته باد</span>
          <span className="yalda-flame" aria-hidden="true">✦</span>
        </div>
        <nav className="header-desktop-nav" aria-label="منوی اصلی">
          {navigationItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`header-nav-link ${active ? "is-active" : ""}`}>{item.label}</Link>;
          })}
        </nav>
        <button type="button" className={`header-menu-button ${mobileMenuOpen ? "is-open" : ""}`} onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"} aria-expanded={mobileMenuOpen} aria-controls="mobile-primary-navigation">
          {mobileMenuOpen ? <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg> : <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>}
        </button>
      </div>
      <div className="quote-ticker" dir="rtl" role="status" aria-live="polite" aria-atomic="true">
        <span className="quote-ticker-mark" aria-hidden="true">❝</span>
        <p key={quoteIndex} className="quote-ticker-text quote-ticker-enter">{quote.text}</p>
        <span className="quote-ticker-source">{quote.source}</span>
        <span className="quote-ticker-mark" aria-hidden="true">❞</span>
      </div>
    </header>
      {mobileMenuOpen && (
        <div className="mobile-menu-layer md:hidden">
          <button type="button" className="mobile-menu-backdrop" aria-label="بستن منو" onClick={() => setMobileMenuOpen(false)} />
          <nav id="mobile-primary-navigation" className="mobile-menu-panel" aria-label="منوی موبایل" dir="rtl">
            <div className="mobile-menu-heading">
              <div><p className="text-base font-black text-brand-lapis">دسترسی سریع</p><p className="mt-1 text-xs text-text-muted">به بخش موردنظرتان بروید</p></div>
              <span className="mobile-menu-count">{navigationItems.length} بخش</span>
            </div>
            <div className="mobile-menu-links">
              {navigationItems.map((item, index) => {
                const active = isActivePath(pathname, item.href);
                const symbols = ["⌂", "▶", "▤", "؟", "▧", "✉"];
                return (
                  <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`mobile-menu-link ${active ? "is-active" : ""}`}>
                    <span className="mobile-menu-icon" aria-hidden="true">{symbols[index] || "•"}</span>
                    <span className="flex-1">{item.label}</span>
                    {active && <span className="mobile-menu-current">شما اینجایید</span>}
                    <svg className="h-4 w-4 opacity-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
                  </Link>
                );
              })}
            </div>
            <a href="https://youtube.com/@iraniandiaspora?sub_confirmation=1" target="_blank" rel="noopener noreferrer" className="mobile-menu-youtube">
              <span aria-hidden="true">▶</span> عضویت در کانال یوتیوب مستر طنز
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
