import Link from "next/link";
import { Playlist, Joke, Article } from "@/data/types";

interface CardProps {
  className?: string;
  shadow?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}

export function Card({ className, shadow = "md", children }: CardProps) {
  const shadowMap = {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
  };

  return (
    <article
      className={`card ${shadowMap[shadow]} border border-border overflow-hidden transition-shadow ${className}`}
    >
      {children}
    </article>
  );
}

/* Joke Card */
export function JokeCard({ joke, className }: { joke: Joke; className?: string }) {
  return (
    <Link href={`/jokes/${joke.slug}/`} className="block">
      <article
        className={`card ${className} group-hover:shadow-md transition-shadow cursor-pointer border-y border-border`}
      >
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-border rounded px-1.5 py-0.5">{joke.category}</span>
          </div>

          <h2 className="font-bold text-text-primary line-clamp-2 mb-3">{joke.title}</h2>

          <p className="text-text-muted line-clamp-3 text-sm mb-4">
            {joke.content}
          </p>

          <div className="flex items-center gap-2 text-xs text-text-muted">
            <span>•</span>
            <span>خواندن</span>
            <span>•</span>
            <span>اشتراک</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

/* Playlist Card */
export function PlaylistCard({ playlist, className }: { playlist: Playlist; className?: string }) {
  return (
    <article
      className={`card ${className} group hover:shadow-md transition-shadow cursor-pointer`}
    >
      <Link href={`/playlists/${playlist.slug}/`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden rounded-md">
          {playlist.thumbnail ? (
            <img
              src={playlist.thumbnail}
              alt={playlist.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-surface-elevated flex items-center justify-center">
              <svg className="w-12 h-12 text-accent-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          )}
          {playlist.youtubePlaylistId && (
            <div className="absolute top-2 left-2 bg-surface/80 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-accent-primary">
              ← یوتیوب
            </div>
          )}
        </div>

        <div className="p-4">
          <h2 className="font-bold text-text-primary line-clamp-2 mb-1 group-hover:text-accent-primary transition-colors">{playlist.title}</h2>
          <p className="text-text-muted text-sm line-clamp-2 mb-2">
            {playlist.description}
          </p>
          <span className="text-xs text-accent-secondary font-medium">{playlist.category}</span>
        </div>
      </Link>
    </article>
  );
}

/* Article Card */
export function ArticleCard({ article, className }: { article: Article; className?: string }) {
  return (
    <article
      className={`card ${className} group-hover:shadow-md transition-shadow cursor-pointer`}
    >
      <div className="relative overflow-hidden rounded-md">
        {article.image && (
          <Link href={`/articles/${article.slug}/`} aria-label={article.title} className="block">
            <img src={article.image} alt={article.imageAlt || `تصویر شاخص مقاله ${article.title}`} loading="lazy" width="1200" height="630" className="w-full h-48 object-cover transition-opacity group-hover:opacity-90" />
          </Link>
        )}
        {!article.image && (
          <Link href={`/articles/${article.slug}/`} aria-label={article.title} className="flex h-48 items-center justify-center bg-gradient-to-br from-[#eef7f6] via-white to-[#fff3df] px-6 text-center">
            <span className="text-lg font-black leading-8 text-brand-lapis">{article.category || "مقاله مستر طنز"}</span>
          </Link>
        )}

        <div className="absolute top-2 left-2 flex items-center gap-1 bg-surface/80 backdrop-blur-sm rounded-full px-2 py-1">
          <span className="text-xs text-accent-primary">
            {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("fa-IR") : ""}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h2 className="font-bold text-text-primary line-clamp-2 mb-2"><Link href={`/articles/${article.slug}/`} className="hover:text-accent-primary">{article.title}</Link></h2>
        <p className="text-text-muted text-sm line-clamp-3 mb-3">
          {article.excerpt}
        </p>

        <div className="flex items-center gap-2 text-xs text-text-muted">
          <span>{article.category}</span>
          {article.tags && article.tags.length > 0 && (
            <span>•</span>
          )}
          {article.tags && article.tags.length > 0 && (
            <span className="capitalize text-capitalize">{article.tags[0]}</span>
          )}
        </div>

        {article.cta && (
          <Link href={article.cta.href} className="mt-2 inline-flex items-center gap-1 text-xs text-accent-primary hover:underline">
            {article.cta.label}
          </Link>
        )}
      </div>
    </article>
  );
}

/* Digikala Promotional Card */
export function DigikalaCard({ className }: { className?: string }) {
  const DIGIKALA_AFFILIATE_URL = "https://dgkl.io/api/v1/Click/vu2dt";

  return (
    <article className={`card border border-border overflow-hidden ${className || ""}`}>
      <div className="p-5">
        <h3 className="font-bold text-text-primary text-base mb-2">
          از مستر طنز حمایت کن ❤️
        </h3>
        <p className="text-text-muted text-sm leading-relaxed mb-4">
          خرید بعدی‌ات از دیجی‌کالا را از لینک ما انجام بده.
          برای تو هیچ هزینه اضافه‌ای ندارد، اما به ادامه فعالیت مستر طنز کمک می‌کند.
        </p>
        <a
          href={DIGIKALA_AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold bg-accent-primary text-background hover:bg-accent-primary/90 transition-all duration-200"
        >
          خرید از دیجی‌کالا
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </a>
      </div>
    </article>
  );
}