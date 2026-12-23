import Link from "next/link";
import type { Metadata } from "next";
import { articles } from "@/data/articles";
import { siteConfig, contactInfo } from "@/data/site";

function renderInlineLinks(value: string) {
  return value.split(/(<a href="[^"]+">.*?<\/a>)/g).map((part, index) => {
    const match = part.match(/^<a href="([^"]+)">([\s\S]*)<\/a>$/);
    if (!match) return part;
    const [, href, label] = match;
    return href.startsWith("/")
      ? <Link key={index} href={href} className="text-accent-primary hover:underline">{label}</Link>
      : <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="text-accent-primary hover:underline">{label}</a>;
  });
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === decodeURIComponent(slug));
  if (!article) {
    return { title: "مقاله یافت نشد" };
  }

  const imageUrl = new URL(article.image || siteConfig.ogImage, siteConfig.url).toString();
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    alternates: {
      canonical: `${siteConfig.url}/articles/${article.slug}/`,
    },
    openGraph: {
      type: "article",
      locale: siteConfig.locale,
      url: `${siteConfig.url}/articles/${article.slug}/`,
      title: article.title,
      description: article.excerpt,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: article.imageAlt || `تصویر شاخص مقاله ${article.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: article.imageAlt || `تصویر شاخص مقاله ${article.title}` }],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === decodeURIComponent(slug));
  if (!article) {
    return;
  }

  // JSON-LD Structured Data for Article
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: {
      "@type": "Organization",
      name: "تحریریه مستر طنز",
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: { "@type": "ImageObject", url: new URL(siteConfig.ogImage, siteConfig.url).toString() },
    },
    datePublished: article.publishedAt,
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    image: new URL(article.image || siteConfig.ogImage, siteConfig.url).toString(),
    imageAlt: article.imageAlt || `تصویر شاخص مقاله ${article.title}`,
    articleSection: article.category,
    keywords: article.tags,
    wordCount: article.sections?.flatMap((section) => [...section.paragraphs, ...(section.subsections ?? []).flatMap((subsection) => subsection.paragraphs)]).join(" ").split(/\s+/).filter(Boolean).length,
    isAccessibleForFree: true,
    inLanguage: siteConfig.language,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/articles/${article.slug}/`,
    },
  };

  const faqJsonLd = article.faqs?.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  } : null;

  const relatedArticles = articles.filter((candidate) => candidate.id !== article.id)
    .map((candidate) => ({ article: candidate, relevance: candidate.tags.filter((tag) => article.tags.includes(tag)).length }))
    .sort((a, b) => b.relevance - a.relevance).slice(0, 3);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "مقالات", item: `${siteConfig.url}/articles/` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${siteConfig.url}/articles/${article.slug}/` },
    ],
  };

  return (
    <div className="container-main py-8 md:py-12">
      {/* Breadcrumb */}
      <nav aria-label="مسیر صفحه" className="flex items-center gap-2 mb-6 text-sm">
        <Link href="/" className="text-text-muted hover:text-accent-primary transition-colors">
          خانه
        </Link>
        <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <Link href="/articles/" className="text-text-muted hover:text-accent-primary transition-colors">
          مقالات
        </Link>
        <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="text-text-primary font-medium line-clamp-1">{article.title}</span>
      </nav>

      {/* Article Content */}
      <article className="card p-6 sm:p-8 mb-8">
        {article.image && article.slug !== "تاریخچه-طنز-ایران" ? <figure className="mb-6 overflow-hidden rounded-2xl border border-border bg-soft-band"><img src={article.image} alt={article.imageAlt || `تصویر شاخص مقاله ${article.title}`} width="1200" height="630" fetchPriority="high" decoding="async" className="aspect-[1200/630] w-full object-cover" /></figure> : null}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-4">
          {article.title}
        </h1>

        <div className="flex items-center gap-2 mb-4">
          <span className="px-2.5 py-1 text-xs font-medium bg-accent-secondary/10 text-accent-secondary rounded-md">
            {article.category}
          </span>
          <span className="text-xs text-text-muted">{article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("fa-IR") : ""}</span>
        </div>

        <div className="mb-6 space-y-6 text-text-secondary text-base sm:text-lg leading-9">
          {article.sections?.length ? article.sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={`article-section-${index}`}>
              <h2 id={`article-section-${index}`} className="text-xl sm:text-2xl font-extrabold text-text-primary mb-3">{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex} className="mb-3">{renderInlineLinks(paragraph)}</p>)}
              {section.bullets?.length ? <ul className="list-disc pr-6 space-y-2 mb-4">{section.bullets.map((item) => <li key={item}>{renderInlineLinks(item)}</li>)}</ul> : null}
              {section.subsections?.map((subsection) => (
                <div key={subsection.heading} className="mt-5">
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-2">{subsection.heading}</h3>
                  {subsection.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex} className="mb-3">{renderInlineLinks(paragraph)}</p>)}
                  {subsection.bullets?.length ? <ul className="list-disc pr-6 space-y-2 mb-4">{subsection.bullets.map((item) => <li key={item}>{renderInlineLinks(item)}</li>)}</ul> : null}
                </div>
              ))}
              {article.slug === "تاریخچه-طنز-ایران" && index === 0 && article.image ? (
                <figure className="my-8 overflow-hidden rounded-2xl border border-border bg-soft-band shadow-sm">
                  <img
                    src={article.image}
                    alt={article.imageAlt || `تصویر شاخص مقاله ${article.title}`}
                    width="1536"
                    height="862"
                    fetchPriority="high"
                    decoding="async"
                    className="h-auto w-full object-cover"
                  />
                  <figcaption className="px-4 py-3 text-center text-sm leading-7 text-text-muted">
                    نمایی از سیر طنز ایرانی؛ از ادبیات کلاسیک و عبید زاکانی تا طنز مطبوعاتی و کمدی معاصر
                  </figcaption>
                </figure>
              ) : null}
            </section>
          )) : article.content.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>

        {article.faqs?.length ? (
          <section className="mt-10 border-t border-border pt-7" aria-labelledby="article-faq-heading">
            <h2 id="article-faq-heading" className="text-xl sm:text-2xl font-extrabold text-text-primary mb-5">پرسش‌های متداول درباره {article.title}</h2>
            <div className="space-y-5">
              {article.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-bold text-text-primary mb-2">{faq.question}</h3>
                  <p className="text-text-secondary leading-8">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {article.slug === "youtube-comedy-video-sponsorship" ? (
          <section className="my-8 rounded-2xl border-2 border-green-600/25 bg-gradient-to-br from-green-50 to-white p-5 sm:p-7" aria-labelledby="sponsorship-contact-heading">
            <h2 id="sponsorship-contact-heading" className="mb-3 text-xl sm:text-2xl font-extrabold text-text-primary">
              برای درخواست اسپانسری و تبلیغات چطور تماس بگیرید؟
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-8 text-text-secondary">
              برای دریافت شرایط همکاری، معرفی برند یا رزرو جایگاه تبلیغاتی در کلیپ‌های مستر طنز، مستقیماً در واتساپ پیام بدهید. لطفاً نام برند، زمینه فعالیت، لینک وب‌سایت یا صفحه اجتماعی، محصول یا خدمت موردنظر و توضیح کوتاهی درباره کمپین را ارسال کنید.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${contactInfo.whatsapp.replace(/^0/, "98")}?text=${encodeURIComponent("سلام، برای اسپانسری و تبلیغات در کلیپ‌های مستر طنز درخواست همکاری دارم. لطفاً شرایط و جزئیات را ارسال کنید.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-green-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-green-700"
              >
                ارسال درخواست همکاری در واتساپ
              </a>
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-pink-500/30 bg-white px-5 py-3 text-sm font-bold text-pink-700 hover:bg-pink-50"
              >
                پیام در اینستاگرام
              </a>
            </div>
            <p className="mt-3 text-xs leading-6 text-text-muted">
              واتساپ: ۰۹۱۲ ۰۲۳ ۳۳۶۵ · اینستاگرام: @y22.ir
            </p>
          </section>
        ) : null}

        {/* Share */}
        <div className="flex flex-wrap gap-2 mb-6">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${article.title} - ${siteConfig.url}/articles/${article.slug}/`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-green-500/10 text-green-400 rounded-lg hover:bg-green-500/20 transition-colors"
          >
            واتس‌اپ
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(`${siteConfig.url}/articles/${article.slug}/`)}&text=${encodeURIComponent(article.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors"
          >
            تلگرام
          </a>
          <a
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${siteConfig.url}/articles/${article.slug}/`)}&text=${encodeURIComponent(article.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-sky-500/10 text-sky-400 rounded-lg hover:bg-sky-500/20 transition-colors"
          >
            X
          </a>
        </div>

        {/* Navigation */}
        <div className="mt-6 pt-6 border-t border-border">
          <Link
            href="/articles/"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-primary hover:text-accent-primary/80 transition-colors"
          >
            ← بازگشت به آرشیو مقالات
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
        </div>
      </article>

      {relatedArticles.length > 0 ? (
        <section className="mb-8 rounded-2xl border border-border bg-white p-5 sm:p-7" aria-labelledby="related-articles-heading">
          <h2 id="related-articles-heading" className="mb-4 text-xl font-extrabold text-text-primary">مطالب مرتبط برای مطالعه بیشتر</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {relatedArticles.map(({ article: related }) => (
              <Link key={related.id} href={`/articles/${related.slug}/`} className="rounded-xl border border-border p-4 transition-colors hover:border-accent-primary">
                <span className="mb-2 block text-xs font-semibold text-accent-primary">{related.category}</span>
                <span className="mb-2 block font-bold text-text-primary">{related.title}</span>
                <span className="block text-sm leading-7 text-text-secondary">{related.excerpt}</span>
              </Link>
            ))}
          </div>
          <Link href="/articles/" className="mt-4 inline-flex text-sm font-bold text-accent-primary hover:underline">مشاهده همه مقاله‌های مستر طنز</Link>
        </section>
      ) : null}

      {/* JSON-LD Structured Data for Article */}
      <script type="application/ld+json">
        {JSON.stringify(articleJsonLd).replace(/</g, "\\u003c")}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c")}
      </script>
      {faqJsonLd ? <script type="application/ld+json">{JSON.stringify(faqJsonLd).replace(/</g, "\\u003c")}</script> : null}
    </div>
  );
}