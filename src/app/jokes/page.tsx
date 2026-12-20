import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { AdBanner } from "@/components/AdBanner";
import { jokeCollections } from "@/data/joke-collections";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "جوک خنده‌دار و کوتاه | آرشیو مجموعه‌های جوک فارسی",
  description: "مجموعه‌ای از جوک‌های کوتاه، بامزه و خانوادگی فارسی؛ هر صفحه شامل ۱۰ جوک گلچین‌شده از زندگی روزمره، خانواده و تکنولوژی در مستر طنز.",
  alternates: { canonical: `${siteConfig.url}/jokes/` },
  openGraph: {
    title: "آرشیو جوک‌های خنده‌دار فارسی | مستر طنز",
    description: "مجموعه‌های ۱۰تایی جوک کوتاه و خانوادگی برای چند دقیقه خنده و سرگرمی.",
    type: "website",
    url: `${siteConfig.url}/jokes/`,
  },
};

export default function JokesPage() {
  const totalJokes = jokeCollections.reduce((total, collection) => total + collection.jokes.length, 0);

  return (
    <div className="container-main py-8 md:py-12">
      <nav aria-label="مسیر صفحه" className="mb-7 flex items-center gap-2 text-sm text-text-muted">
        <Link href="/" className="hover:text-accent-primary">خانه</Link>
        <span aria-hidden="true">‹</span>
        <span className="font-semibold text-text-primary">جوک‌ها</span>
      </nav>

      <header className="mb-8 rounded-3xl border border-border bg-gradient-to-br from-white to-amber-50 p-6 sm:p-9">
        <span className="mb-3 inline-flex rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-bold text-accent-primary">آرشیو سرگرمی مستر طنز</span>
        <h1 className="mb-4 text-3xl font-black sm:text-4xl">جوک‌های کوتاه و خنده‌دار</h1>
        <p className="max-w-3xl text-base leading-8 text-text-secondary">
          گاهی یک شوخی کوتاه کافی است تا حال‌وهوای روز عوض شود. اینجا جوک‌ها را در مجموعه‌های منظم ده‌تایی می‌خوانید؛ با موضوع‌های روزمره، خانوادگی و فناوری، بدون محتوای بزرگسالانه.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm text-text-muted">
          <span className="rounded-full border border-border bg-white px-3 py-1">{jokeCollections.length} مجموعه</span>
          <span className="rounded-full border border-border bg-white px-3 py-1">{totalJokes} جوک</span>
          <span className="rounded-full border border-border bg-white px-3 py-1">هر صفحه ۱۰ جوک</span>
        </div>
      </header>

      <AdBanner index={0} className="mb-7" />

      <section aria-labelledby="collections-heading">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 id="collections-heading" className="text-xl font-extrabold sm:text-2xl">مجموعه‌های جوک</h2>
            <p className="mt-1 text-sm text-text-muted">یک مجموعه را انتخاب کن و از اول تا آخر بخوان.</p>
          </div>
          <span className="text-xs text-text-muted">به‌روزرسانی تدریجی</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {jokeCollections.map((collection) => (
            <article key={collection.slug} className="group flex h-full flex-col rounded-2xl border border-border bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary/10 text-lg font-black text-accent-primary">{String(collection.number).padStart(2, "0")}</span>
                <span className="rounded-full bg-surface-elevated px-3 py-1 text-xs font-semibold text-text-secondary">{collection.category}</span>
              </div>
              <h3 className="mb-2 text-lg font-extrabold group-hover:text-accent-primary">{collection.title}</h3>
              <p className="mb-5 flex-1 text-sm leading-7 text-text-secondary">{collection.description}</p>
              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="text-xs text-text-muted">{collection.jokes.length} جوک کوتاه</span>
                <Link href={`/jokes/${collection.slug}/`} className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-4 py-2 text-sm font-bold text-white hover:opacity-90">
                  خواندن مجموعه <span aria-hidden="true">←</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AdSlot slot="JOKE_INLINE_AD" className="mx-auto my-8" />

      <section className="mt-8 rounded-2xl border border-border bg-surface-elevated p-5">
        <h2 className="mb-2 text-base font-bold">جوک خوب چه ویژگی‌ای دارد؟</h2>
        <p className="text-sm leading-7 text-text-secondary">
          شوخی خوب به موقعیت‌های آشنا نگاه تازه‌ای می‌دهد؛ کوتاه است، نیاز به توضیح طولانی ندارد و قرار نیست برای خنداندن یک نفر، دیگری را تحقیر کند. مجموعه‌های مستر طنز با همین رویکرد انتخاب و نوشته می‌شوند.
        </p>
      </section>
    </div>
  );
}
