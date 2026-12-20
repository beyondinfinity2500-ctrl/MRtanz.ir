"use client";

import { useState } from "react";
import Link from "next/link";
import { navigationItems, youtubeConfig } from "@/data/site";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 shadow-sm backdrop-blur-md">
      <div className="container-main flex min-h-16 sm:min-h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5" aria-label="مستر طنز، صفحه اصلی">
          <img src="/mrtanz-logo.svg" alt="" width="48" height="48" className="h-9 w-9 sm:h-12 sm:w-12" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="text-lg sm:text-2xl font-black tracking-tight text-text-primary">
              مستر <span className="text-accent-primary">طنز</span>
            </span>
            <span className="mt-1 block whitespace-nowrap text-[9px] leading-4 font-medium text-text-muted sm:text-[10px]">
              خنده بر هر درد بی‌درمان دواست
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}
              className="text-sm font-semibold text-text-secondary hover:text-accent-primary">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={youtubeConfig.subscribeUrl} target="_blank" rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-yt px-4 py-2 text-xs font-bold text-white shadow-sm hover:brightness-95">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 23.498 6.186zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            عضویت در یوتیوب
          </a>
          <button className="md:hidden rounded-lg p-2 text-text-primary hover:bg-background"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18" /></svg>
            ) : (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-surface px-4 py-2 shadow-lg">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}
              className="block rounded-lg px-3 py-3 text-sm font-medium text-text-secondary hover:bg-background hover:text-accent-primary"
              onClick={() => setMobileMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a href={youtubeConfig.subscribeUrl} target="_blank" rel="noopener noreferrer"
            className="my-2 flex items-center gap-2 rounded-lg bg-yt/5 px-3 py-3 text-sm font-bold text-yt">
            عضویت در کانال یوتیوب
          </a>
        </nav>
      )}
    </header>
  );
}
