"use client";

import { useEffect, useState } from "react";

const quotes = [
  "بخند به روی دنیا، دنیا به روت بخنده",
  "خنده بر هر درد بی‌درمان دواست.",
  "خنده بزن، بهارِ دل از راه می‌رسد.",
  "به جهان خرم از آنم که جهان خرم از اوست؛ سعدی",
  "گاهی یک لبخند، آغازِ دوباره‌ی امید است.",
  "طنز، آینه‌ای است که حقیقت را با لبخند نشان می‌دهد.",
  "غم اگر لشکر انگیزد، به خنده می‌توان شکستش داد.",
  "دنیا همیشه جای خندیدن نیست؛ اما همیشه جایی برای پیدا کردن یک لبخند هست.",
  "لبخند، کوتاه‌ترین فاصله میان دو دل است.",
  "با کمی شوخی، سنگینیِ روز را سبک‌تر کن.",
  "خنده را دست‌کم نگیر؛ گاهی شجاعانه‌ترین پاسخ به سختی‌های زندگی است.",
  "خنده بزن، غصه را پشت در بگذار."
];

export function QuoteTicker() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setQuoteIndex((current) => {
        const next = Math.floor(Math.random() * (quotes.length - 1));
        return next >= current ? next + 1 : next;
      });
    }, 7000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="quote-ticker" role="region" aria-label="جمله‌های طنز و شادی">
      <span className="quote-ticker-mark" aria-hidden="true">❝</span>
      <p key={quoteIndex} className="quote-ticker-text" aria-live="polite">{quotes[quoteIndex]}</p>
      <span className="quote-ticker-mark" aria-hidden="true">❞</span>
    </div>
  );
}
