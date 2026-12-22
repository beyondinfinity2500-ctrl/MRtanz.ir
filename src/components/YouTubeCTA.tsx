import { youtubeConfig } from "@/data/site";

export function YouTubeCTA() {
  return (
    <div className="relative">
      <a
        href={youtubeConfig.comedyPlaylistUrl} aria-label="گلچین بهترین کلیپ‌های طنز و کمدی ایرانی در یوتیوب مستر طنز"
        target="_blank"
        rel="noopener noreferrer"
        title="گلچین بهترین کلیپ های طنز و کمدی ایرانی در یوتیوب مستر طنز" className="group inline-flex items-center gap-3 rounded-md px-5 py-3 text-sm font-bold transition-all duration-200"
      >
        <svg className="w-5 h-5 text-yt group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>

        <span className="flex flex-col text-right"><strong>گلچین بهترین کلیپ های طنز</strong><span>بهترین کلیپ های طنز و کمدی ایرانی 🤣 مستر طنز (MrTanz.ir)</span></span>
      </a>
    </div>
  );
}