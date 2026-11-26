export type Lang = "tr" | "en";

export const langs: Lang[] = ["tr", "en"];

export type ProjectItem = {
  index: string;
  title: string;
  titleLang?: string;
  description: string;
  tags: string[];
  image?: string;
  demo?: string;
  demoLabel?: string;
  github?: string;
  status: string;
};

type SiteContent = {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogLocale: string;
  };
  nav: {
    homeHref: string;
    links: { label: string; href: string }[];
    contactCta: string;
    menuOpen: string;
    menuClose: string;
    switchLabel: string;
    switchHref: string;
    switchAria: string;
  };
  hero: {
    id: string;
    status: string;
    role: string;
    bio: string;
    cvHref: string;
    cvLabel: string;
    projectsLabel: string;
    projectsHref: string;
    contactLabel: string;
    contactHref: string;
    scroll: string;
  };
  stats: { value: number; label: string; lang?: string }[];
  about: {
    id: string;
    label: string;
    lines: string[];
    body: string;
  };
  timeline: {
    id: string;
    label: string;
    entries: { year: string; title: string; description: string }[];
  };
  projects: {
    id: string;
    label: string;
    hint: string;
    heading: string;
    demoDefault: string;
    closedLabel: string;
    allGithub: string;
    items: ProjectItem[];
  };
  websites: {
    id: string;
    label: string;
    heading: string;
    lead: string;
    cta: string;
    mailSubject: string;
    open: string;
    items: {
      name: string;
      url: string;
      host: string;
      description: string;
      image: string;
      accent: string;
    }[];
  };
  skills: {
    id: string;
    label: string;
    groups: { category: string; items: string[] }[];
  };
  contact: {
    id: string;
    label: string;
    lines: string[];
    body: string;
    button: string;
    mailSubject: string;
    copyHint: string;
    copied: string;
  };
  ogTagline: string;
};

export const content: Record<Lang, SiteContent> = {
  tr: {
    meta: {
      title: "Mahmut Efe Türkol — Jr. Backend Developer | AI & LLM Integration",
      description:
        "Marmara Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Backend ve AI/LLM sistemleri geliştiriyor, freelance olarak kurumsal web siteleri tasarlıyorum.",
      keywords: [
        "Freelance Web Tasarım",
        "Web Sitesi Yaptırma",
        "Kurumsal Web Sitesi",
        "Freelance Web Geliştirici",
        "Web Tasarım İstanbul",
        "SEO Uyumlu Web Sitesi",
        "Mahmut Efe Türkol",
        "Backend Developer",
        "AI",
        "LLM",
        "RAG",
        "Yazılım Geliştirici",
        "Bilgisayar Mühendisliği",
        "Portfolyo",
      ],
      ogLocale: "tr_TR",
    },
    nav: {
      homeHref: "#ana-sayfa",
      links: [
        { label: "Hakkımda", href: "#hakkimda" },
        { label: "Deneyim", href: "#deneyim" },
        { label: "Projeler", href: "#projeler" },
        { label: "Web Siteleri", href: "#web-siteleri" },
        { label: "Yetenekler", href: "#yetenekler" },
        { label: "İletişim", href: "#iletisim" },
      ],
      contactCta: "Bana Ulaşın",
      menuOpen: "Menüyü aç",
      menuClose: "Menüyü kapat",
      switchLabel: "EN",
      switchHref: "/en",
      switchAria: "Switch to English",
    },
    hero: {
      id: "ana-sayfa",
      status: "Staj & İş Tekliflerine Açığım",
      role: "Jr. Backend Developer · AI & LLM Integration",
      bio: "Marmara Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Backend geliştirme ve AI/LLM sistemleri üzerine çalışıyorum.",
      cvHref: "/cv.pdf",
      cvLabel: "CV İndir",
      projectsLabel: "Projelerimi Gör",
      projectsHref: "#projeler",
      contactLabel: "İletişime Geç →",
      contactHref: "#iletisim",
      scroll: "Kaydır",
    },
    stats: [
      { value: 6, label: "Proje" },
      { value: 15, label: "Teknoloji" },
      { value: 10, label: "GitHub Repo", lang: "en" },
    ],
    about: {
      id: "hakkimda",
      label: "01 — Hakkımda",
      lines: ["Backend geliştirme ve", "AI/LLM sistemleri üzerine", "çalışıyorum."],
      body: "Marmara Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Backend geliştirme ve AI/LLM sistemleri üzerine çalışıyorum. Üniversite boyunca IEEE ve Google Developer Student Clubs topluluklarının yönetiminde aktif olarak rol aldım, bu süreçte liderlik deneyimi kazandım. Kurumsal yazılım geliştirme ve bulut teknolojileri alanında kendimi sürekli geliştirmeye devam ediyor, yeni teknolojilere açık bir şekilde ilerliyorum. ",
    },
    timeline: {
      id: "deneyim",
      label: "02 — Deneyim",
      entries: [
        {
          year: "Eylül 2026 - Devam Ediyor",
          title: "FINRIX - Yazılım Stajyeri",
          description:
            "FINRIX'te yazılım stajyeri olarak yer alıyorum.",
        },
        {
          year: "Eylül 2026 - Devam Ediyor",
          title: "Marmara Üniversitesi",
          description:
            "Marmara Üniversitesi'nde özel öğrencilik kapsamında eğitimime devam ediyorum.",
        },
        {
          year: "Temmuz - Ağustos 2026",
          title: "Yeşilyurt Belediyesi — Yazılım Stajyeri",
          description:
            "Malatya Yeşilyurt Belediyesi Bilgi İşlem Müdürlüğü'nde yazılım stajyeri olarak yer alıyorum. Backend geliştirme ve sistem entegrasyonu üzerine çalışıyorum.",
        },
        {
          year: "Haziran — Temmuz 2026",
          title: "Microsoft Bulut Yaz Okulu — Yazılım & AI Stajyeri",
          description:
            "Phi-3.5 Mini, Foundry Local ve PostgreSQL kullanarak BDDK dokümanları için RAG asistanı geliştirdim; doküman parçalama, embedding, retrieval ve yanıt üretme süreçlerini uçtan uca uyguladım.",
        },
        {
          year: "Temmuz 2025 — Nisan 2026",
          title: "IEEE İnönü — Co-Lead & Denetleme Kurulu Başkanı",
          description:
            "Teknik etkinlik planlaması ve ekip koordinasyonunu yönettim; üye gelişim süreçlerinden sorumlu oldum.",
        },
        {
          year: "Ağustos 2024 — Temmuz 2025",
          title: "Google Developers Student Club — Co-Lead",
          description:
            "Workshop ve hackathon etkinliklerinin planlanmasına ve yürütülmesine katkı sağladım; proje gruplarının oluşturulması ve koordinasyonunda görev aldım.",
        },
        {
          year: "Ağustos 2023 — Ağustos 2024",
          title: "Google Developers Student Club — Core Team Member",
          description:
            "Etkinlik organizasyonunda ve teknik içerik üretiminde görev aldım.",
        },
        {
          year: "2023",
          title: "İnönü Üniversitesi",
          description: "Bilgisayar Mühendisliği eğitimine başladım.",
        },
      ],
    },
    projects: {
      id: "projeler",
      label: "03 — Projeler",
      hint: "Kaydırmaya devam et",
      heading: "Projeler",
      demoDefault: "Canlı Demo",
      closedLabel: "Kod paylaşıma kapalı",
      allGithub: "Tümü GitHub'da",
      items: [
        {
          index: "01",
          title: "BDDK RAG Sistemi",
          description:
            "Microsoft Bulut Yaz Okulu 2026 kapsamında geliştirilen, tamamen çevrimdışı BDDK & KVKK mevzuat soru-cevap asistanı. Phi-3.5 Mini (Microsoft Foundry Local) ve bu proje için fine-tune edilmiş özel bir embedding modeliyle çalışan RAG sistemi; her yanıtı dayandığı belge ve benzerlik skoruyla birlikte gösterir. FastAPI + React.",
          tags: ["Python", "RAG", "LLM", "FastAPI", "React"],
          image: "/projects/rag.png",
          github: "https://github.com/efeturkol/bddk-rag-assistant",
          status: "Tamamlandı",
        },
        {
          index: "02",
          title: "Pan-Kanser Sınıflandırma",
          description:
            "801 örnek, 20.531 gen ve 5 kanser türü içeren pan-kanser RNA-Seq verisi üzerinde Random Forest modeli. SHAP ile açıklanabilirlik analizi; model ~%99,4 doğruluğa ulaştı.",
          tags: ["Python", "scikit-learn", "Random Forest", "SHAP"],
          status: "Akademik Araştırma",
        },
        {
          index: "03",
          title: "İnşirah",
          description:
            "Namaz vakitleri, dualar, Kur'an ve tesbih özelliklerini bir araya getiren iOS uygulaması. App Store'da yayında; reklam destekli ve tamamen ücretsiz.",
          tags: ["React Native", "Expo", "TypeScript"],
          image: "/projects/insirah.png",
          demo: "https://apps.apple.com/app/id6790176500",
          demoLabel: "App Store",
          status: "App Store'da Yayında",
        },
        {
          index: "04",
          title: "Gezio",
          description:
            "Kullanıcıya özel rota planlama ve interaktif harita entegrasyonu içeren kişiselleştirilmiş Türkiye seyahat planlayıcısı. Web sürümü tamamlandı; mobil uygulama olarak geliştirilmesi sürüyor.",
          tags: ["React", "TypeScript", "Supabase", "Leaflet"],
          image: "/projects/gezio.png",
          demo: "https://gezio-delta.vercel.app",
          status: "Yayında",
        },
        {
          index: "05",
          title: "FarmaIQ",
          description:
            "Türkçe sosyal medya verilerinden olumsuz ilaç reaksiyonlarını tespit eden doğal dil işleme projesi. BERTurk modeli fine-tuning edilerek sınıflandırma gerçekleştirildi.",
          tags: ["Python", "BERTurk", "NLP", "Fine-tuning"],
          github: "https://github.com/efeturkol/farmaiq",
          status: "Tamamlandı",
        },
        {
          index: "06",
          title: "Portfolyo",
          description:
            "Üzerinde bulunduğunuz bu site. Next.js ile geliştirilmiş; iki dilli (TR/EN), Three.js parçacık arka planı ve GSAP animasyonları içeren kişisel portfolyo. SEO, güvenlik başlıkları ve erişilebilirlik gözetilerek Vercel'de yayınlandı.",
          tags: ["Next.js", "TypeScript", "Three.js", "GSAP"],
          github: "https://github.com/efeturkol/portfolio",
          status: "Yayında",
        },
      ],
    },
    websites: {
      id: "web-siteleri",
      label: "04 — Web Siteleri",
      heading: "Web Siteleri",
      lead: "İşletmeler, klinikler ve kişisel markalar için freelance olarak web siteleri tasarlayıp geliştiriyorum. Hızlı açılan, telefonda kusursuz görünen ve Google'da bulunabilen bir site mi istiyorsunuz? Tasarımdan yayına kadar her adımı üstleniyor, uygun fiyatlarla çalışıyorum. Bana ulaşın, sitenizi birlikte planlayalım.",
      cta: "Teklif iste",
      mailSubject: "Web sitesi için teklif",
      open: "Siteyi aç",
      items: [
        {
          name: "Seçkin Dandin",
          url: "https://seckindandin.com.tr/",
          host: "seckindandin.com.tr",
          description: "Gayrimenkul danışmanı için kurumsal web sitesi; hizmet alanları, mülk değerleme formu ve ilan yönlendirmeleri.",
          image: "/sites/seckin.jpg",
          accent: "#b3121f",
        },
        {
          name: "Doç. Dr. Burcu Kök",
          url: "https://www.drburcukok.com/",
          host: "drburcukok.com",
          description: "Psikiyatrist ve psikoterapist için kişisel web sitesi; uzmanlık alanları, yazılar ve randevu.",
          image: "/sites/burcu.jpg",
          accent: "#5e2750",
        },
        {
          name: "Gümüş Metal",
          url: "https://gumusmetal.com.tr/",
          host: "gumusmetal.com.tr",
          description: "Bakır bara üreticisi için kurumsal site; ürün kataloğu, kesit hesaplayıcı ve teklif sihirbazı.",
          image: "/sites/gumus.jpg",
          accent: "#e3761c",
        },
        {
          name: "mahmutefeturkol.com",
          url: "https://mahmutefeturkol.com/",
          host: "mahmutefeturkol.com",
          description: "Şu an gezdiğiniz portfolyo.",
          image: "/sites/portfolio.jpg",
          accent: "#8e1b2e",
        },
      ],
    },
    skills: {
      id: "yetenekler",
      label: "05 — Yetenekler",
      groups: [
        { category: "Diller", items: ["Python", "Java", "Kotlin", "TypeScript"] },
        { category: "AI / LLM", items: ["RAG", "scikit-learn"] },
        {
          category: "Frontend",
          items: ["JavaScript", "React", "HTML", "CSS", "React Native / Expo"],
        },
        { category: "Backend", items: ["Node.js", "REST API"] },
        { category: "Veritabanı", items: ["PostgreSQL", "Supabase"] },
        {
          category: "Araçlar",
          items: ["Git", "Vercel", "Microsoft Azure"],
        },
      ],
    },
    contact: {
      id: "iletisim",
      label: "06 — İletişim",
      lines: ["Bana", "Ulaşın"],
      body: "Staj ve yeni başlayan seviyesindeki iş fırsatları hakkında konuşmak ya da sadece merhaba demek için bana e-posta gönderebilirsiniz. En kısa sürede dönüş yaparım.",
      button: "E-posta Gönder",
      mailSubject: "Merhaba — Portfolyo üzerinden ulaşıyorum",
      copyHint: "Kopyalamak için tıkla",
      copied: "kopyalandı ✓",
    },
    ogTagline: "Backend geliştirme ve AI/LLM sistemleri üzerine çalışıyorum.",
  },
  en: {
    meta: {
      title: "Mahmut Efe Türkol — Jr. Backend Developer | AI & LLM Integration",
      description:
        "4th-year Computer Engineering student at Marmara University. I build backend and AI/LLM systems and design corporate websites as a freelancer.",
      keywords: [
        "Freelance Web Developer",
        "Freelance Web Design",
        "Corporate Website",
        "Website Design Istanbul",
        "SEO Friendly Website",
        "Mahmut Efe Türkol",
        "Backend Developer",
        "AI",
        "LLM",
        "RAG",
        "Software Developer",
        "Computer Engineering",
        "Portfolio",
      ],
      ogLocale: "en_US",
    },
    nav: {
      homeHref: "#home",
      links: [
        { label: "About", href: "#about" },
        { label: "Experience", href: "#experience" },
        { label: "Projects", href: "#projects" },
        { label: "Websites", href: "#websites" },
        { label: "Skills", href: "#skills" },
        { label: "Contact", href: "#contact" },
      ],
      contactCta: "Contact Me",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      switchLabel: "TR",
      switchHref: "/",
      switchAria: "Türkçe sürüme geç",
    },
    hero: {
      id: "home",
      status: "Open to Internship & Job Offers",
      role: "Jr. Backend Developer · AI & LLM Integration",
      bio: "4th-year Computer Engineering student at Marmara University. I work on backend development and AI/LLM systems.",
      cvHref: "/cv-en.pdf",
      cvLabel: "Download CV",
      projectsLabel: "View My Projects",
      projectsHref: "#projects",
      contactLabel: "Get in Touch →",
      contactHref: "#contact",
      scroll: "Scroll",
    },
    stats: [
      { value: 6, label: "Projects" },
      { value: 15, label: "Technologies" },
      { value: 10, label: "GitHub Repos" },
    ],
    about: {
      id: "about",
      label: "01 — About",
      lines: ["I work on backend", "development and", "AI/LLM systems."],
      body: "I'm a 4th-year Computer Engineering student at Marmara University, working on backend development and AI/LLM systems. Throughout university, I took an active role in leading the IEEE and Google Developer Student Clubs communities, gaining hands-on leadership experience along the way. I keep growing in enterprise software development and cloud technologies, staying open to new tools and technologies.",
    },
    timeline: {
      id: "experience",
      label: "02 — Experience",
      entries: [
        {
          year: "September 2026 - Present",
          title: "FINRIX — Software Intern",
          description:
            "Working as a software intern in the FINRIX.",
        },
        {
          year: "September 2026 - Present",
          title: "Marmara University",
          description:
            "I'm continuing my studies at Marmara University as a special student.",
        },
        {
          year: "July - August 2026",
          title: "Yeşilyurt Municipality — Software Intern",
          description:
            "Working as a software intern in the IT Department of Yeşilyurt Municipality (Malatya). Focusing on backend development and system integration.",
        },
        {
          year: "June — July 2026",
          title: "Microsoft Cloud Summer School — Software & AI Intern",
          description:
            "Built a RAG assistant for BDDK compliance documents using Phi-3.5 Mini, Foundry Local, and PostgreSQL; implemented the full pipeline end-to-end: document chunking, embedding, retrieval, and response generation.",
        },
        {
          year: "July 2025 — April 2026",
          title: "IEEE İnönü — Co-Lead & Supervisory Board Chair",
          description:
            "Led technical event planning and internal team coordination; owned member development processes.",
        },
        {
          year: "August 2024 — July 2025",
          title: "Google Developers Student Club — Co-Lead",
          description:
            "Contributed to the planning and execution of workshops and hackathons; took part in forming and coordinating project groups.",
        },
        {
          year: "August 2023 — August 2024",
          title: "Google Developers Student Club — Core Team Member",
          description:
            "Took part in event organization and technical content creation.",
        },
        {
          year: "2023",
          title: "İnönü University",
          description: "Started my Computer Engineering degree.",
        },
      ],
    },
    projects: {
      id: "projects",
      label: "03 — Projects",
      hint: "Keep scrolling",
      heading: "Projects",
      demoDefault: "Live Demo",
      closedLabel: "Source code is private",
      allGithub: "All on GitHub",
      items: [
        {
          index: "01",
          title: "BDDK RAG System",
          description:
            "Fully offline BDDK & KVKK regulatory Q&A assistant built during Microsoft Cloud Summer School 2026. A RAG system running on Phi-3.5 Mini (Microsoft Foundry Local) with a custom embedding model fine-tuned for this project; every answer is shown with its source document and similarity score. FastAPI + React.",
          tags: ["Python", "RAG", "LLM", "FastAPI", "React"],
          image: "/projects/rag.png",
          github: "https://github.com/efeturkol/bddk-rag-assistant",
          status: "Completed",
        },
        {
          index: "02",
          title: "Pan-Cancer Classification",
          description:
            "A Random Forest classifier built on a pan-cancer RNA-Seq dataset with 801 samples, 20,531 genes, and 5 cancer types. SHAP-based explainability added; the model achieved ~99.4% accuracy.",
          tags: ["Python", "scikit-learn", "Random Forest", "SHAP"],
          status: "Academic Research",
        },
        {
          index: "03",
          title: "İnşirah",
          titleLang: "tr",
          description:
            "An iOS app bringing together prayer times, supplications, Quran, and a dhikr counter. Published on the App Store; ad-supported and completely free.",
          tags: ["React Native", "Expo", "TypeScript"],
          image: "/projects/insirah.png",
          demo: "https://apps.apple.com/app/id6790176500",
          demoLabel: "App Store",
          status: "Live on the App Store",
        },
        {
          index: "04",
          title: "Gezio",
          description:
            "A personalized Turkey travel planner featuring custom route planning and interactive map integration. The web version is complete; a mobile version is in development.",
          tags: ["React", "TypeScript", "Supabase", "Leaflet"],
          image: "/projects/gezio.png",
          demo: "https://gezio-delta.vercel.app",
          status: "Live",
        },
        {
          index: "05",
          title: "FarmaIQ",
          description:
            "An NLP project detecting adverse drug reactions from Turkish social media data. A BERTurk model was fine-tuned for classification.",
          tags: ["Python", "BERTurk", "NLP", "Fine-tuning"],
          github: "https://github.com/efeturkol/farmaiq",
          status: "Completed",
        },
        {
          index: "06",
          title: "Portfolio",
          description:
            "The site you're currently on. A personal portfolio built with Next.js — bilingual (TR/EN), featuring a Three.js particle background and GSAP animations. Deployed on Vercel with SEO, security headers, and accessibility in mind.",
          tags: ["Next.js", "TypeScript", "Three.js", "GSAP"],
          github: "https://github.com/efeturkol/portfolio",
          status: "Live",
        },
      ],
    },
    websites: {
      id: "websites",
      label: "04 — Websites",
      heading: "Websites",
      lead: "I design and build websites for businesses, clinics and personal brands as a freelancer. Looking for a site that loads fast, looks flawless on phones and can be found on Google? I handle every step from design to launch, at affordable prices. Get in touch and let's plan your site together.",
      cta: "Request a quote",
      mailSubject: "Website quote request",
      open: "Visit site",
      items: [
        {
          name: "Seçkin Dandin",
          url: "https://seckindandin.com.tr/",
          host: "seckindandin.com.tr",
          description: "Corporate website for a real estate consultant; service areas, a property valuation form and listing links.",
          image: "/sites/seckin.jpg",
          accent: "#b3121f",
        },
        {
          name: "Doç. Dr. Burcu Kök",
          url: "https://www.drburcukok.com/",
          host: "drburcukok.com",
          description: "Personal website for a psychiatrist and psychotherapist; areas of expertise, articles and appointments.",
          image: "/sites/burcu.jpg",
          accent: "#5e2750",
        },
        {
          name: "Gümüş Metal",
          url: "https://gumusmetal.com.tr/",
          host: "gumusmetal.com.tr",
          description: "Corporate site for a copper busbar manufacturer; product catalog, cross-section calculator and quote wizard.",
          image: "/sites/gumus.jpg",
          accent: "#e3761c",
        },
        {
          name: "mahmutefeturkol.com",
          url: "https://mahmutefeturkol.com/",
          host: "mahmutefeturkol.com",
          description: "The portfolio you're browsing right now.",
          image: "/sites/portfolio.jpg",
          accent: "#8e1b2e",
        },
      ],
    },
    skills: {
      id: "skills",
      label: "05 — Skills",
      groups: [
        { category: "Languages", items: ["Python", "Java", "Kotlin", "TypeScript"] },
        { category: "AI / LLM", items: ["RAG", "scikit-learn"] },
        {
          category: "Frontend",
          items: ["JavaScript", "React", "HTML", "CSS", "React Native / Expo"],
        },
        { category: "Backend", items: ["Node.js", "REST API"] },
        { category: "Database", items: ["PostgreSQL", "Supabase"] },
        {
          category: "Tools",
          items: ["Git", "Vercel", "Microsoft Azure"],
        },
      ],
    },
    contact: {
      id: "contact",
      label: "06 — Contact",
      lines: ["Get In", "Touch"],
      body: "Feel free to email me about internships and entry-level opportunities — or just to say hi. I'll get back to you as soon as I can.",
      button: "Send an Email",
      mailSubject: "Hello — Reaching out via your portfolio",
      copyHint: "Click to copy",
      copied: "copied ✓",
    },
    ogTagline: "Working on backend development and AI/LLM systems.",
  },
};
