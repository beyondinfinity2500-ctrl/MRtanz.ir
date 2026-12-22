import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Header } from "@/components/Header";
import { QuoteTicker } from "@/components/QuoteTicker";
import { Footer } from "@/components/Footer";
import { AdBanner, AdBannerProvider } from "@/components/AdBanner";
import { BottomNav } from "@/components/BottomNav";

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;
const logoUrl = new URL(siteConfig.ogImage, siteConfig.url).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: { default: "مستر طنز | کلیپ طنز، استندآپ کمدی و جوک فارسی", template: "%s | مستر طنز" },
  description: "مستر طنز؛ آرشیو کلیپ‌های طنز فارسی، استندآپ کمدی، دوبله‌های خنده‌دار، ویدیوهای سرگرم‌کننده و مجموعه جوک‌های کوتاه.",
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website", locale: siteConfig.locale, url: siteConfig.url, siteName: siteConfig.name,
    title: "مستر طنز | کلیپ طنز، استندآپ کمدی و جوک فارسی",
    description: "تماشای کلیپ‌های طنز فارسی، استندآپ کمدی، دوبله‌های خنده‌دار و خواندن مجموعه جوک‌های کوتاه در مستر طنز.",
    images: [{ url: siteConfig.ogImage, alt: "مستر طنز؛ کلیپ طنز و سرگرمی فارسی" }],
  },
  twitter: {
    card: "summary_large_image", title: "مستر طنز | کلیپ طنز، استندآپ کمدی و جوک فارسی",
    description: "کلیپ طنز فارسی، استندآپ کمدی، دوبله خنده‌دار و جوک کوتاه در مستر طنز.",
    images: [{ url: siteConfig.ogImage, alt: "مستر طنز" }],
  },
  icons: { icon: [{ url: siteConfig.ogImage, type: "image/svg+xml" }] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

const websiteJsonLd = {
  "@context": "https://schema.org", "@type": "WebSite", "@id": websiteId,
  name: siteConfig.name, alternateName: siteConfig.nameEn, url: siteConfig.url,
  description: siteConfig.description, inLanguage: siteConfig.language,
  publisher: { "@id": organizationId },
};
const organizationJsonLd = {
  "@context": "https://schema.org", "@type": "Organization", "@id": organizationId,
  name: siteConfig.name, alternateName: siteConfig.nameEn, url: siteConfig.url,
  logo: { "@type": "ImageObject", url: logoUrl },
  sameAs: ["https://youtube.com/@iraniandiaspora", "https://www.instagram.com/y22.ir"],
};
function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.language} dir={siteConfig.dir}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationJsonLd) }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <QuoteTicker />
        <Header />
        <AdBannerProvider>
          <main className="flex-1">
            <AdBanner index={0} className="container-main pt-4" />
            {children}
            <AdBanner index={1} className="container-main py-6" />
          </main>
        </AdBannerProvider>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
