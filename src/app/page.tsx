import { PlaylistCard, ArticleCard } from "@/components/Card";
import { AdSlot } from "@/components/AdSlot";
import { YouTubeCTA } from "@/components/YouTubeCTA";
import { featuredVideo, popularVideos, getVideoCategories } from "@/data/videos";
import { featuredPlaylists } from "@/data/playlists";
import { articles } from "@/data/articles";
import { getFeaturedJoke } from "@/data/jokes";
import { siteConfig } from "@/data/site";
import Link from "next/link";

export const metadata = {
  title: "کلیپ طنز، استندآپ و جوک فارسی | مستر طنز",
  description: "کلیپ خنده‌دار، استندآپ کمدی، دوبلهٔ طنز و جوک کوتاه فارسی در مستر طنز",
  alternates: { canonical: siteConfig.url },
};

const categories = getVideoCategories();
const featuredJoke = getFeaturedJoke();
const homeVideos = popularVideos.filter((video) => video.id !== featuredVideo?.id).slice(0, 4);

export default function HomePage() {
  return (
    <>
      <section className="home-intro">
        <div className="container-main py-7 sm:py-10">
          <p className="mb-2 text-sm font-bold text-brand-teal">مستر طنز</p>
          <h1 className="max-w-3xl text-[1.75rem] sm:text-4xl">مستر طنز؛ کلیپ طنز و جوک فارسی</h1>
          <p className="mt-3 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base">
            تماشای کلیپ‌های طنز، دوبله‌های خنده‌دار و استندآپ کمدی؛
            به‌همراه مجموعه‌ای از جوک‌های کوتاه فارسی.
          </p>
        </div>
      </section>

      {featuredVideo && (
        <section className="container-main py-7 sm:py-10">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold sm:text-2xl">ویدیوی منتخب</h2>
              <p className="mt-1 text-sm text-text-muted">پیشنهاد مستر طنز برای تماشا</p>
            </div>
            <Link href="/videos/" className="shrink-0 text-sm font-bold text-brand-teal">همه ویدیوها ←</Link>
          </div>
          <article className="overflow-hidden rounded-2xl border border-border bg-white">
            <Link href={`/videos/${featuredVideo.slug}/`} className="group block">
              <div className="relative aspect-video overflow-hidden bg-soft-band">
                {featuredVideo.thumbnail && <img src={featuredVideo.thumbnail} alt={featuredVideo.title} width="960" height="540" fetchPriority="high" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />}
                {featuredVideo.duration && <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-xs text-white">{featuredVideo.duration}</span>}
                <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-pomegranate text-white shadow-lg" aria-hidden="true">▶</span></span>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-lg font-extrabold leading-8">{featuredVideo.title}</h3>
                <p className="mt-1 text-sm text-text-secondary">{featuredVideo.description}</p>
              </div>
            </Link>
          </article>
        </section>
      )}

      <section className="soft-section py-6">
        <div className="container-main">
          <h2 className="mb-4 text-lg font-extrabold">دسته‌بندی ویدیوها</h2>
          <div className="category-scroller flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Link key={category} href="/videos/" className="shrink-0 rounded-full border border-brand-teal/20 bg-white px-4 py-2 text-sm font-semibold text-brand-lapis hover:border-brand-teal hover:text-brand-teal">{category}</Link>
            ))}
          </div>
        </div>
      </section>

      {homeVideos.length > 0 && (
        <section className="container-main py-8 sm:py-10">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div><h2 className="text-xl font-extrabold sm:text-2xl">ویدیوهای محبوب</h2><p className="mt-1 text-sm text-text-muted">چند ویدیوی پرطرفدار برای تماشا</p></div>
            <Link href="/videos/" className="shrink-0 text-sm font-bold text-brand-teal">آرشیو ویدیوها ←</Link>
          </div>
          <div className="space-y-3">
            {homeVideos.map((video) => (
              <Link key={video.id} href={`/videos/${video.slug}/`} className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-white p-2 transition-colors hover:border-brand-teal/50">
                <div className="aspect-video w-28 shrink-0 overflow-hidden rounded-lg bg-soft-band sm:w-40">
                  {video.thumbnail ? <img src={video.thumbnail} alt={video.title} width="320" height="180" loading="lazy" className="h-full w-full object-cover" /> : <span className="grid h-full min-h-16 place-items-center text-xs text-text-muted">تصویر موجود نیست</span>}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-sm font-bold leading-6 text-brand-lapis sm:text-base">{video.title}</h3>
                  <p className="mt-1 text-xs text-text-muted">{video.category}{video.duration ? ` · ${video.duration}` : ""}</p>
                </div>
                <span className="px-1 text-brand-teal" aria-hidden="true">‹</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {featuredJoke && (
        <section className="container-main py-7 sm:py-10">
          <div className="joke-feature">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="rounded-full bg-saffron/20 px-3 py-1 text-xs font-extrabold text-brand-lapis">جوک روز</span>
              <Link href="/jokes/" className="text-sm font-bold text-brand-teal">آرشیو جوک‌ها ←</Link>
            </div>
            <h2 className="mb-3 text-xl font-extrabold">{featuredJoke.title}</h2>
            <details className="group">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center rounded-lg bg-brand-teal px-5 py-2 text-sm font-bold text-white marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lapis">
                جوابش چی بود؟
              </summary>
              <p className="mt-4 border-t border-brand-teal/15 pt-4 text-base leading-8 text-brand-lapis">{featuredJoke.content}</p>
            </details>
            <Link href={`/jokes/${featuredJoke.slug}/`} className="mt-4 inline-block text-sm font-semibold text-brand-teal">خواندن جوک و دیدن جوک‌های بیشتر</Link>
          </div>
        </section>
      )}

      {featuredPlaylists.length > 0 && (
        <section className="soft-section py-8 sm:py-10">
          <div className="container-main">
            <div className="mb-4 flex items-end justify-between gap-3"><h2 className="text-xl font-extrabold sm:text-2xl">پلی‌لیست‌ها</h2><Link href="/playlists/" className="text-sm font-bold text-brand-teal">همه پلی‌لیست‌ها ←</Link></div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{featuredPlaylists.map((playlist) => <PlaylistCard key={playlist.id} playlist={playlist} />)}</div>
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="container-main py-8 sm:py-10">
          <div className="mb-4 flex items-end justify-between gap-3"><div><h2 className="text-xl font-extrabold sm:text-2xl">مطالب و مقاله‌ها</h2><p className="mt-1 text-sm text-text-muted">خواندنی‌های مستر طنز</p></div><Link href="/articles/" className="text-sm font-bold text-brand-teal">همه مقاله‌ها ←</Link></div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{articles.slice(0, 3).map((article) => <ArticleCard key={article.id} article={article} />)}</div>
        </section>
      )}

      <AdSlot slot="VIDEO_INLINE_AD" className="container-main my-5" />

      <section className="container-main py-8 sm:py-10">
        <div className="rounded-2xl border border-border bg-white px-5 py-7 text-center sm:px-8">
          <h2 className="text-xl font-extrabold sm:text-2xl">مستر طنز را دنبال کنید</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-text-secondary">برای دیدن ویدیوهای تازه و کلیپ‌های طنز، کانال‌های مستر طنز را دنبال کنید.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3"><YouTubeCTA /><a href="https://www.aparat.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-brand-teal px-5 py-2 text-sm font-bold text-brand-teal">تماشای آپارات</a></div>
        </div>
      </section>
    </>
  );
}
