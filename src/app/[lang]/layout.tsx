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
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mahmut Efe Türkol",
  jobTitle: "Jr. Backend Developer",
  url: siteUrl,
  email: "mailto:mahmutefeturkol@hotmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "İnönü Üniversitesi",
  },
  sameAs: [
    "https://github.com/efeturkol",
    "https://linkedin.com/in/efeturkol",
  ],
};

export default async function RootLayout({ children, params }: LayoutProps) {
  const lang = (await params).lang as Lang;

  return (
    <html lang={lang} className={`${outfit.variable} ${inter.variable} ${dafoe.variable}`} suppressHydrationWarning>
      <body>
        {/* JS açıksa giriş perdesi ve görünme animasyonları devreye girer; kapalıysa içerik doğrudan görünür */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
