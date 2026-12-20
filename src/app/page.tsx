import { VideoCard } from "@/components/YouTubeEmbed";
import { PlaylistCard, ArticleCard } from "@/components/Card";
import { AdSlot } from "@/components/AdSlot";
import { YouTubeCTA } from "@/components/YouTubeCTA";
import { featuredVideo, popularVideos } from "@/data/videos";
import { featuredPlaylists } from "@/data/playlists";
import { articles } from "@/data/articles";
import { getFeaturedJoke } from "@/data/jokes";
import { siteConfig } from "@/data/site";
import Link from "next/link";

export const metadata = {
  title: `${siteConfig.name} - سایت خنده و استندآپ کمدی`,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      {/* === HERO === */}
      <section className="relative isolate overflow-hidden border-b border-border/70 bg-gradient-to-br from-[#fff8e6] via-[#fffdf8] to-[#f8f4eb]">
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-accent-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-accent-secondary/10 blur-3xl" />
        <div className="container-main relative grid items-center gap-8 py-10 sm:py-14 md:grid-cols-[1.15fr_.85fr] md:gap-12 md:py-20">
          <div className="text-center md:text-right">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-primary/25 bg-white/80 px-3 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-yt" />
              <span className="text-xs font-semibold text-text-secondary">پخش جدید هر هفته</span>
            </div>

            <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
              <img src="/mrtanz-logo.svg" alt="" width="68" height="68" className="h-14 w-14 sm:h-16 sm:w-16" />
              <h1 className="text-4xl font-black leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
                مستر <span className="text-accent-primary">طنز</span>
              </h1>
            </div>

            <p className="mx-auto mb-7 max-w-xl text-base leading-8 text-text-secondary sm:text-lg md:mx-0">
              بهترین کلیپ‌های طنز فارسی، استندآپ کمدی، و جوک‌های خنده‌دار
              <br className="hidden sm:block" />
              از کانال یوتیوب مستر طنز
            </p>

            <div className="flex flex-col items-stretch justify-center gap-3 min-[420px]:flex-row min-[420px]:items-center md:justify-start">
              <a
                href="https://youtube.com/iraniandiaspora?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-yt px-6 py-3 text-sm font-bold text-white shadow-lg shadow-yt/15 transition hover:-translate-y-0.5 hover:bg-yt/90"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 23.498 6.186zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                سابسکرایب یوتیوب
              </a>
              <Link
                href="/videos/"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3 text-sm font-bold text-text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-accent-primary/60 hover:text-accent-primary"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                مشاهده ویدیوها
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-text-muted md:justify-start sm:text-sm">
              <span className="inline-flex items-center gap-1.5"><span className="text-accent-primary">✓</span> طنز تمیز و سالم</span>
              <span className="inline-flex items-center gap-1.5"><span className="text-accent-primary">✓</span> بروزرسانی هفتگی</span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm md:max-w-md">
            <div className="relative rounded-[2rem] border border-white/80 bg-white/75 p-4 shadow-[0_24px_70px_rgba(70,55,20,0.12)] backdrop-blur-sm sm:p-6">
              <div className="absolute -left-3 -top-3 rounded-2xl bg-accent-primary px-3 py-2 text-xs font-black text-[#33270b] shadow-md">لبخند روزانه :)</div>
              <div className="rounded-2xl bg-[#fff8e6] p-5 text-center sm:p-7">
                <img src="/mrtanz-logo.svg" alt="نشان مستر طنز" width="180" height="180" className="mx-auto h-36 w-36 sm:h-44 sm:w-44" />
                <p className="mt-3 text-base font-extrabold leading-8 text-text-primary sm:text-lg">خنده بر هر درد بی درمان دواست</p>
                <span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-text-muted">مستر طنز</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === FEATURED VIDEO === */}
      {featuredVideo && (
        <section className="container-main py-8 md:py-12">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary mb-1">ویدیوی منتخب</h2>
              <p className="text-text-muted text-sm">جدیدترین کلیپ طنز مستر طنز</p>
            </div>
            <Link
              href="/videos/"
              className="text-xs sm:text-sm text-accent-primary hover:text-accent-primary/80 font-medium transition-colors"
            >
              همه ویدیوها ←
            </Link>
          </div>
          <VideoCard video={featuredVideo} />
        </section>
      )}

      {/* === POPULAR VIDEOS === */}
      <section className="container-main py-8 md:py-12">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary mb-1">ویدیوهای محبوب</h2>
            <p className="text-text-muted text-sm">پربازدیدترین کلیپ‌های طنز</p>
          </div>
          <Link
            href="/videos/"
            className="text-xs sm:text-sm text-accent-primary hover:text-accent-primary/80 font-medium transition-colors"
          >
            همه ویدیوها ←
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {popularVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* === PLAYLISTS === */}
      <section className="container-main py-8 md:py-12">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary mb-1">پلی‌لیست‌ها</h2>
            <p className="text-text-muted text-sm">مجموعه‌های موضوعی طنز</p>
          </div>
          <Link
            href="/playlists/"
            className="text-xs sm:text-sm text-accent-primary hover:text-accent-primary/80 font-medium transition-colors"
          >
            همه پلی‌لیست‌ها ←
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {featuredPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>

      {/* === FEATURED JOKE === */}
      {getFeaturedJoke() && (
        <section className="container-main py-8 md:py-12">
          <div className="card p-6 sm:p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-4 left-4 text-6xl sm:text-7xl text-accent-primary/10 font-extrabold select-none pointer-events-none" aria-hidden="true">
              ؟
            </div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent-primary/10 text-accent-primary text-xs font-bold">
                  ✦ جوک روز
                </span>
                <Link
                  href="/jokes/"
                  className="text-xs sm:text-sm text-accent-primary hover:text-accent-primary/80 font-medium transition-colors"
                >
                  آرشیو جوک ←
                </Link>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-3 leading-relaxed">
                {getFeaturedJoke()?.title}
              </h2>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-4">
                {getFeaturedJoke()?.content}
              </p>
              <Link
                href={`/jokes/${getFeaturedJoke()?.slug}/`}
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-primary hover:text-accent-primary/80 transition-colors"
              >
                مشاهده کامل
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* === FEATURED ARTICLES === */}
      <section className="container-main py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary mb-1">مقالات</h2>
            <p className="text-text-muted text-sm">مقالات انتخاب شده مستر طنز</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* === INLINE AD === */}
      <AdSlot slot="VIDEO_INLINE_AD" className="my-6 mx-auto container-main" />

      {/* === YOUTUBE CTA === */}
      <section className="container-main py-8 md:py-12">
        <div className="card p-6 sm:p-8 md:p-10 text-center">
          <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-yt/10 flex items-center justify-center">
            <svg className="w-7 h-7 text-yt" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary mb-2">
            مستر طنز در یوتیوب
          </h2>
          <p className="text-text-muted text-sm sm:text-base mb-6 max-w-lg mx-auto">
            برای تماشای تمام کلیپ‌های طنز و استندآپ کمدی، کانال یوتیوب ما را سابسکرایب کنید
          </p>
          <YouTubeCTA />
        </div>
      </section>

      {/* === INTERNAL LINKS === */}
      <section className="container-main py-8 md:py-12">
        <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary mb-5">دسترسی سریع</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <Link href="/videos/" className="card p-4 text-center hover:shadow-md transition-shadow group">
            <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">آرشیو ویدیوهای طنز</span>
          </Link>
          <Link href="/playlists/" className="card p-4 text-center hover:shadow-md transition-shadow group">
            <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">پلی‌لیست‌های مستر طنز</span>
          </Link>
          <Link href="/jokes/" className="card p-4 text-center hover:shadow-md transition-shadow group">
            <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">گلچین جوک‌های مستر طنز</span>
          </Link>
          <Link href="/articles/" className="card p-4 text-center hover:shadow-md transition-shadow group">
            <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">مطالب طنز</span>
          </Link>
          <Link href="/about/" className="card p-4 text-center hover:shadow-md transition-shadow group">
            <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">درباره مستر طنز</span>
          </Link>
          <Link href="/contact/" className="card p-4 text-center hover:shadow-md transition-shadow group">
            <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">تماس با ما</span>
          </Link>
          <Link href="/advertise/" className="card p-4 text-center hover:shadow-md transition-shadow group">
            <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">تبلیغ در مستر طنز</span>
          </Link>
          <Link href="/digikala.html/" className="card p-4 text-center hover:shadow-md transition-shadow group">
            <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">حمایت از مستر طنز</span>
          </Link>
        </div>
      </section>
    </>
  );
}
