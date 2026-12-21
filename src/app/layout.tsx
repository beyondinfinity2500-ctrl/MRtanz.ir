import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AdBanner, AdBannerProvider } from "@/components/AdBanner";
import { BottomNav } from "@/components/BottomNav";

export const metadata: Metadata = {
  title: { default: "کلیپ طنز، استندآپ و جوک فارسی | مستر طنز", template: "%s | مستر طنز" },
  description: "کلیپ خنده‌دار، استندآپ کمدی، دوبلهٔ طنز و جوک کوتاه فارسی در مستر طنز",
  metadataBase: new URL(siteConfig.url),
  openGraph: { type: "website", locale: siteConfig.locale, url: siteConfig.url, siteName: siteConfig.name, title: "کلیپ طنز، استندآپ و جوک فارسی | مستر طنز", description: "کلیپ خنده‌دار، استندآپ کمدی، دوبلهٔ طنز و جوک کوتاه فارسی در مستر طنز", images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }] },
  twitter: { card: "summary_large_image", title: "کلیپ طنز، استندآپ و جوک فارسی | مستر طنز", description: "کلیپ خنده‌دار، استندآپ کمدی، دوبلهٔ طنز و جوک کوتاه فارسی در مستر طنز", images: [siteConfig.ogImage] },
  robots: { index: true, follow: true },
  alternates: { canonical: siteConfig.url },
};

const websiteJsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: siteConfig.name, url: siteConfig.url, description: siteConfig.description, inLanguage: siteConfig.language };
const organizationJsonLd = { "@context": "https://schema.org", "@type": "Organization", name: siteConfig.name, url: siteConfig.url, logo: `${siteConfig.url}/og-default.png`, sameAs: ["https://youtube.com/@iraniandiaspora", "https://www.instagram.com/y22.ir"] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.language} dir={siteConfig.dir}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </head>
      <body className="flex min-h-screen flex-col">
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
