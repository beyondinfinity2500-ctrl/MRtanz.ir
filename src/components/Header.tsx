"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    setQuoteIndex(Math.floor(Math.random() * humorQuotes.length));
    const interval = window.setInterval(() => {
      setQuoteIndex((current) => (current + 1) % humorQuotes.length);
    }, 9000);
    return () => window.clearInterval(interval);
  }, []);

  const quote = humorQuotes[quoteIndex];

  return (
    <>
      <div className="quote-ticker" role="status" aria-live="polite" aria-atomic="true">
        <span className="quote-ticker-mark" aria-hidden="true">❝</span>
        <p className="quote-ticker-text">{quote.text}</p>
        <span className="quote-ticker-source">{quote.source}</span>
        <span className="quote-ticker-mark" aria-hidden="true">❞</span>
      </div>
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
            {navigationItems.map((item) => <Link key={item.href} href={item.href} className="text-sm font-semibold text-brand-lapis hover:text-brand-teal">{item.label}</Link>)}
          </nav>
          <button type="button" className="header-menu-button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"} aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18" /></svg> : <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>}
          </button>
        </div>
        {mobileMenuOpen && <nav className="border-t border-border bg-white px-4 py-2 shadow-lg md:hidden" aria-label="منوی موبایل">{navigationItems.map((item) => <Link key={item.href} href={item.href} className="block min-h-11 rounded-lg px-3 py-2 text-sm font-semibold text-brand-lapis hover:bg-soft-band" onClick={() => setMobileMenuOpen(false)}>{item.label}</Link>)}</nav>}
      </header>
    </>
  );
}
