import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { jokeCollections, getJokeCollectionBySlug } from "@/data/joke-collections";
import { jokes, getJokeBySlug, getRelatedJokes } from "@/data/jokes";
import { JokeCard } from "@/components/Card";
import { siteConfig } from "@/data/site";

interface JokePageProps {
  params: Promise<{ slug: string }>;
}

function renderJokeLinks(text: string) {
  return text.split(/(مترو|پول|فوتبال)/g).map((part, index) => {
    if (part === "مترو") {
      return <a key={index} href="https://gp3.ir/city/tehran/" className="font-semibold text-accent-primary underline decoration-dotted underline-offset-4 hover:opacity-80">مترو</a>;
    }
    if (part === "پول") {
      return <a key={index} href="https://gp3.ir/tools/market/" className="font-semibold text-accent-primary underline decoration-dotted underline-offset-4 hover:opacity-80">پول</a>;
    }
    if (part === "فوتبال") {
      return <a key={index} href="https://gp3.ir/football/" className="font-semibold text-accent-primary underline decoration-dotted underline-offset-4 hover:opacity-80">فوتبال</a>;
    }
    return part;
  });
}

export function generateStaticParams() {
  return [
    ...jokeCollections.map(({ slug }) => ({ slug })),
    ...jokes.map(({ slug }) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: JokePageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getJokeCollectionBySlug(slug);

  if (collection) {
    const title = `${collection.title} | مستر طنز`;
    return {
      title,
      description: collection.description,
      alternates: { canonical: `${siteConfig.url}/jokes/${collection.slug}/` },
      openGraph: {
        title,
        description: collection.description,
        type: "article",
        url: `${siteConfig.url}/jokes/${collection.slug}/`,
      },
    };
  }

  const joke = getJokeBySlug(decodeURIComponent(slug));
  if (!joke) return { title: "جوک پیدا نشد | مستر طنز" };

  return {
    title: `${joke.title} | جوک فارسی | مستر طنز`,
    description: joke.content.length > 150 ? `${joke.content.substring(0, 147)}...` : joke.content,
    alternates: { canonical: `${siteConfig.url}/jokes/${joke.slug}/` },
  };
}

export default async function JokePage({ params }: JokePageProps) {
  const { slug } = await params;
  const collection = getJokeCollectionBySlug(slug);

  if (collection) {
    const nextCollection = jokeCollections.find((item) => item.number === collection.number + 1);
    const canonicalUrl = `${siteConfig.url}/jokes/${collection.slug}/`;
    const shareText = `${collection.title} - ${canonicalUrl}`;

    return (
      <div className="container-main py-8 md:py-12">
        <nav aria-label="مسیر صفحه" className="mb-7 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="hover:text-accent-primary">خانه</Link>
          <span aria-hidden="true">‹</span>
          <Link href="/jokes/" className="hover:text-accent-primary">آرشیو جوک</Link>
          <span aria-hidden="true">‹</span>
          <span className="line-clamp-1 font-semibold text-text-primary">{collection.title}</span>
        </nav>

        <header className="mb-7 rounded-3xl border border-border bg-gradient-to-br from-white to-amber-50 p-6 sm:p-8">
          <span className="mb-3 inline-flex rounded-full bg-accent-primary/10 px-3 py-1 text-xs font-bold text-accent-primary">مجموعه {collection.number} · {collection.category}</span>
          <h1 className="mb-3 text-2xl font-black sm:text-3xl">{collection.title}</h1>
          <p className="max-w-3xl text-sm leading-8 text-text-secondary">{collection.description}</p>
          <p className="mt-3 text-xs font-semibold text-text-muted">{collection.jokes.length} جوک در این مجموعه</p>
        </header>

        <div className="space-y-4">
          {collection.jokes.map((joke, index) => (
            <article key={index} className="flex gap-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:gap-5 sm:p-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-primary/10 text-sm font-black text-accent-primary">{index + 1}</span>
              <div className="min-w-0"><h2 className="mb-1 text-sm font-bold text-text-secondary">{joke.title}</h2><p className="text-base leading-8 text-text-primary sm:text-lg">{["joke-2", "joke-6"].includes(collection.slug) ? renderJokeLinks(joke.content) : joke.content}</p></div>
            </article>
          ))}
        </div>


        <section className="mt-8 rounded-2xl border border-border bg-surface-elevated p-5">
          <h2 className="mb-3 text-base font-bold">این مجموعه را با دوستانت به اشتراک بگذار</h2>
          <div className="flex flex-wrap gap-2">
            <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500/10 px-4 py-2 text-sm font-bold text-green-700 hover:bg-green-500/20">واتس‌اپ</a>
            <a href={`https://t.me/share/url?url=${encodeURIComponent(canonicalUrl)}&text=${encodeURIComponent(collection.title)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-sky-500/10 px-4 py-2 text-sm font-bold text-sky-700 hover:bg-sky-500/20">تلگرام</a>
          </div>
        </section>

        <nav aria-label="پیمایش مجموعه‌های جوک" className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <Link href="/jokes/" className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text-secondary hover:border-accent-primary">همه مجموعه‌ها</Link>
          {collection.number > 1 && (
            <Link href={`/jokes/joke-${collection.number - 1}/`} className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:border-accent-primary">مجموعه قبلی ←</Link>
          )}
          {nextCollection && <Link href={`/jokes/${nextCollection.slug}/`} className="rounded-lg bg-accent-primary px-4 py-2 text-sm font-bold text-white hover:opacity-90">مجموعه بعدی ←</Link>}
        </nav>
      </div>
    );
  }

  // Keep previously published single-joke URLs working while the archive moves to ten-joke collections.
  const joke = getJokeBySlug(decodeURIComponent(slug));
  if (!joke) notFound();
  const relatedJokes = getRelatedJokes(joke, 3);

  return (
    <div className="container-main py-8 md:py-12">
      <nav className="mb-6 flex items-center gap-2 text-sm text-text-muted">
        <Link href="/" className="hover:text-accent-primary">خانه</Link><span>‹</span>
        <Link href="/jokes/" className="hover:text-accent-primary">جوک‌ها</Link><span>‹</span>
        <span className="line-clamp-1 text-text-primary">{joke.title}</span>
      </nav>
      <article className="card mb-8 p-6 sm:p-8">
        <h1 className="mb-4 text-2xl font-extrabold">{joke.title}</h1>
        <p className="mb-6 text-lg leading-9 text-text-secondary">{joke.content}</p>
        <div className="flex flex-wrap gap-2">
          <a href={`https://wa.me/?text=${encodeURIComponent(`${joke.title} - ${siteConfig.url}/jokes/${joke.slug}/`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500/10 px-3 py-2 text-xs font-bold text-green-700">واتس‌اپ</a>
          <Link href="/jokes/" className="rounded-lg border border-border px-3 py-2 text-xs font-bold">بازگشت به آرشیو مجموعه‌ها</Link>
        </div>
      </article>
      {relatedJokes.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-bold">جوک‌های مرتبط قدیمی</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedJokes.map((related) => <JokeCard key={related.id} joke={related} />)}
          </div>
        </section>
      )}
    </div>
  );
}
