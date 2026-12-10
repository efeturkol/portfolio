import type { Metadata } from "next";
import { Outfit, Inter, Mr_Dafoe } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { content, langs, type Lang } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "../globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});

const dafoe = Mr_Dafoe({
  variable: "--font-dafoe",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  const meta = content[lang].meta;
  // "/" Türkçe sayfaya rewrite edilir; /tr yerine kök adres kanonik kabul edilir
  const path = lang === "tr" ? "/" : "/en";
  const ogImage = {
    url: `/og-${lang}.png?v=2`,
    width: 1200,
    height: 630,
    alt: meta.title,
  };

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    verification: {
      google: "rN1FGTrEVQo6Ukzco_qgY4QJL7xx_W06LdANnathmuA",
    },
    alternates: {
      canonical: path,
      languages: { tr: "/", en: "/en" },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: path,
      siteName: "Mahmut Efe Türkol",
      locale: meta.ogLocale,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogImage],
    },
  };
}

// Yapılandırılmış veri: kişi + freelance web tasarım hizmeti + yapılan siteler
function jsonLd(lang: Lang) {
  const t = content[lang];
  const pageUrl = lang === "tr" ? siteUrl : `${siteUrl}/en`;
  const personId = `${siteUrl}/#person`;
  const tr = lang === "tr";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Mahmut Efe Türkol",
        jobTitle: tr ? "Yazılım Mühendisi" : "Software Engineer",
        worksFor: { "@type": "Organization", name: "Finrix" },
        url: siteUrl,
        email: "mailto:mahmutefeturkol@hotmail.com",
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Marmara Üniversitesi" },
          { "@type": "CollegeOrUniversity", name: "İnönü Üniversitesi" },
        ],
        knowsAbout: ["Software Engineering", "AI", "LLM", "RAG", "Machine Learning", "Data Analysis", "Backend Development", "Web Design"],
        sameAs: ["https://github.com/efeturkol", "https://linkedin.com/in/efeturkol"],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#web-design`,
        name: tr ? "Mahmut Efe Türkol — Freelance Web Tasarım" : "Mahmut Efe Türkol — Freelance Web Design",
        url: `${pageUrl}#${t.websites.id}`,
        description: t.websites.lead,
        image: `${siteUrl}/icon.png`,
        email: "mahmutefeturkol@hotmail.com",
        areaServed: { "@type": "Country", name: tr ? "Türkiye" : "Turkey" },
        founder: { "@id": personId },
        priceRange: "₺₺",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: tr ? "Web tasarım hizmetleri" : "Web design services",
          itemListElement: (tr
            ? ["Kurumsal web sitesi", "Kişisel web sitesi ve blog", "SEO uyumlu, mobil uyumlu site", "Web sitesi yenileme"]
            : ["Corporate website", "Personal website and blog", "SEO-friendly, mobile-ready website", "Website redesign"]
          ).map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
        },
      },
      {
        "@type": "ItemList",
        name: t.websites.heading,
        itemListElement: t.websites.items.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "WebSite", name: s.name, url: s.url, description: s.description, creator: { "@id": personId } },
        })),
      },
    ],
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const lang = (await params).lang as Lang;

  return (
    <html lang={lang} className={`${outfit.variable} ${inter.variable} ${dafoe.variable}`} suppressHydrationWarning>
      <body>
        {/* JS açıksa giriş perdesi ve görünme animasyonları devreye girer; kapalıysa içerik doğrudan görünür */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');if('scrollRestoration'in history)history.scrollRestoration='manual';" }} />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
