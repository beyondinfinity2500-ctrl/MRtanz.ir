"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { activeAdvertisements, type Advertisement } from "@/data/ads";

const AdSelectionContext = createContext<Advertisement[]>([]);

function selectRandomAdvertisements(): Advertisement[] {
  const shuffled = [...activeAdvertisements];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled.slice(0, 2);
}

export function AdBannerProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [selectedAdvertisements, setSelectedAdvertisements] = useState<
    Advertisement[]
  >([]);

  useEffect(() => {
    setSelectedAdvertisements(selectRandomAdvertisements());
  }, [pathname]);

  return (
    <AdSelectionContext.Provider value={selectedAdvertisements}>
      {children}
    </AdSelectionContext.Provider>
  );
}

interface AdBannerProps {
  index?: number;
  className?: string;
}

export function AdBanner({ index = 0, className = "" }: AdBannerProps) {
  const selectedAdvertisements = useContext(AdSelectionContext);
  const ad = selectedAdvertisements[index];

  if (!ad) {
    return null;
  }

  return (
    <aside
      className={className}
      role="complementary"
      aria-label="تبلیغات"
    >
      <a
        href={ad.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="card p-5 flex flex-col gap-2 hover:shadow-md transition-shadow group border border-border"
      >
        <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">
          تبلیغات
        </span>
        <span className="text-sm font-bold text-text-primary group-hover:text-accent-primary transition-colors">
          {ad.title}
        </span>
        <span className="text-xs text-text-muted leading-relaxed">
          {ad.description}
        </span>
        <span className="text-[10px] text-accent-primary mt-auto">
          {ad.domain}
        </span>
      </a>
    </aside>
  );
}
