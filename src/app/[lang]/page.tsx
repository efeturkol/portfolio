import SiteFx, { type FxProject } from "@/components/SiteFx";
import { content, type Lang } from "@/lib/content";
import { projectVisuals } from "@/lib/visuals";

const EMAIL = "mahmutefeturkol@hotmail.com";
const headOf = (label: string) => label.split("— ")[1] ?? label;
// "Kurum — Rol" başlıklarını iki satıra böler: kurum büyük, rol altında küçük
const splitRole = (title: string) => {
  const m = title.match(/^(.*?)\s+[—-]\s+(.*)$/);
  return m ? { org: m[1], role: m[2] } : { org: title, role: "" };
};

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Lang;
  const t = content[lang];
  const skillsFlat = t.skills.groups.flatMap((g) => g.items);
  const ribbonText = skillsFlat.map((s) => ` • ${s}`).join("");

  const projects: FxProject[] = t.projects.items.map((p) => ({
    index: p.index,
    title: p.title,
    status: p.status,
    description: p.description,
    tags: p.tags,
    demo: p.demo,
    demoLabel: p.demoLabel,
    github: p.github,
    visual: projectVisuals[p.index],
  }));

  return (
    <>
      {/* İmza girişi */}
      <div id="intro" aria-hidden="true">
        <div className="sig sig-full">Mahmut Efe Türkol</div>
        <div className="sig sig-met">MET</div>
      </div>

      <header className="nav px" id="nav">
        <nav className="nav-l" aria-label={lang === "tr" ? "Bölümler" : "Sections"}>
          {t.nav.links.filter((l) => [`#${t.projects.id}`, `#${t.websites.id}`].includes(l.href)).map((l) => (
            <a className="chip" href={l.href} key={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="brand" href={t.nav.homeHref} aria-label="Mahmut Efe Türkol">
          MET
        </a>
        <div className="nav-r">
          <span className="avail">{t.hero.status}</span>
          <a className="lang" href={t.nav.switchHref} aria-label={t.nav.switchAria} hrefLang={lang === "tr" ? "en" : "tr"}>
            {t.nav.switchLabel}
          </a>
          <a className="talk" href={`#${t.contact.id}`}>
            {t.nav.contactCta} <i aria-hidden="true">↗</i>
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero px" id={t.hero.id}>
          <div className="loop l1" aria-hidden="true">
            <svg viewBox="0 0 300 420">
              <path d="M40 400 C 10 260, 260 300, 230 170 C 205 60, 60 80, 90 170 C 120 260, 280 210, 280 40" />
            </svg>
          </div>
          <div className="loop l2" aria-hidden="true">
            <svg viewBox="0 0 300 420">
              <path d="M30 20 C 20 160, 250 120, 240 240 C 230 350, 70 330, 100 250 C 130 170, 290 260, 270 410" />
            </svg>
          </div>
          <h1 className="headline" aria-label="Mahmut Efe Türkol" lang="tr">
            <span className="ln" aria-hidden="true"><span>Mahmut</span></span>
            <span className="ln" aria-hidden="true"><span>Efe</span></span>
            <span className="ln" aria-hidden="true"><span>Türkol</span></span>
          </h1>
          <p className="role rv">{t.hero.role}</p>
          <p className="hero-sub rv">{t.hero.bio}</p>
          <div className="hero-cta rv">
            <a className="pill solid" href={t.hero.cvHref} download>
              {t.hero.cvLabel} ↓
            </a>
            <a className="pill ghost" href={t.hero.projectsHref}>
              {t.hero.projectsLabel}
            </a>
            <a className="pill ghost" href={t.hero.contactHref}>
              {t.hero.contactLabel}
            </a>
          </div>
        </section>

        {/* Kıvrımlı kurdele: yetenekler */}
        <div className="ribbon" aria-hidden="true">
          <svg viewBox="0 0 1440 260" preserveAspectRatio="none">
            <path id="rpath" className="band" d="M-120 210 C 300 40, 900 10, 1560 120" />
            <text dy="17" lang="en">
              <textPath id="rtext" href="#rpath" startOffset="0">
                {ribbonText + ribbonText}
              </textPath>
            </text>
          </svg>
        </div>

        {/* HAKKIMDA */}
        <section className="about px" id={t.about.id}>
          <h2 className="sr-only">{headOf(t.about.label)}</h2>
          <p className="about-text">{t.about.body.trim()}</p>
        </section>

        {/* DENEYİM */}
        <section className="exp px" id={t.timeline.id}>
          <div className="sec-head">
            <h2 className="h-big">{headOf(t.timeline.label)}</h2>
          </div>
          <div>
            {t.timeline.entries.map((e) => (
              <div className="row rv" key={e.title}>
                <span className="yr label">{e.year}</span>
                <span className="t">
                  {splitRole(e.title).org}
                  {splitRole(e.title).role && <span className="r">{splitRole(e.title).role}</span>}
                </span>
                <span className="d">{e.description}</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJELER */}
        <section className="work px" id={t.projects.id}>
          <div className="sec-head">
            <h2 className="h-big">{t.projects.heading}</h2>
            <a className="see-all" href="https://github.com/efeturkol" target="_blank" rel="noopener noreferrer">
              {t.projects.allGithub} →
            </a>
          </div>
          <div className="track" id="track">
            {projects.map((p, i) => (
              <article className="proj" key={p.index}>
                <div className="pcap">
                  <span className="pt">{p.title}</span>
                  <span className="ps">{p.status}</span>
                </div>
                <a className="pcard" href={p.github ?? p.demo ?? "#"} data-i={i} aria-label={p.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.visual.cover[lang]} alt={p.title} loading="lazy" decoding="async" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* WEB SİTELERİ */}
        <section className="sites px" id={t.websites.id}>
          <div className="sec-head">
            <h2 className="h-big">{t.websites.heading}</h2>
          </div>
          <div className="sites-lead rv">
            <p>{t.websites.lead}</p>
            <a className="pill solid" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.websites.mailSubject)}`}>
              {t.websites.cta} →
            </a>
          </div>
          <div className="site-grid">
            {t.websites.items.map((s) => (
              <a className="site rv" key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" style={{ "--site": s.accent } as React.CSSProperties}>
                <div className="site-win">
                  <div className="site-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{s.host}</span>
                  </div>
                  <div className="site-view">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt={s.name} loading="lazy" decoding="async" />
                  </div>
                </div>
                <div className="site-meta">
                  <div className="site-head">
                    <h3>{s.name}</h3>
                    <span className="site-open">{t.websites.open} ↗</span>
                  </div>
                  <p>{s.description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* YETENEKLER */}
        <section className="skills px" id={t.skills.id}>
          <div className="sec-head">
            <h2 className="h-big">{headOf(t.skills.label)}</h2>
          </div>
          <div className="sk-grid">
            {t.skills.groups.map((g) => (
              <div className="sk rv" key={g.category}>
                <h3>{g.category}</h3>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* İLETİŞİM */}
        <section className="contact px" id={t.contact.id}>
          <h2 className="say">
            {t.contact.lines[0]}
            <br />
            {t.contact.lines.slice(1).join(" ")}
          </h2>
          <p>{t.contact.body}</p>
          <a className="pill" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.contact.mailSubject)}`}>
            {t.contact.button}
          </a>
          <span className="mail">{EMAIL}</span>
          <footer className="foot">
            <div className="links">
              <a href="https://github.com/efeturkol" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href="https://linkedin.com/in/efeturkol" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={t.hero.cvHref} download>
                CV ↓
              </a>
            </div>
            <span className="label">© {new Date().getFullYear()} Mahmut Efe Türkol</span>
          </footer>
        </section>
      </main>

      {/* Proje paneli: karta tıklayınca açılır */}
      <div className="pj" id="pj" hidden role="dialog" aria-modal="true" aria-labelledby="pjTitle">
        <button className="pj-close" id="pjClose" type="button">
          {lang === "tr" ? "Kapat ✕" : "Close ✕"}
        </button>
        <div className="pj-in">
          <div>
            <h3 id="pjTitle" />
            <span className="pst" id="pjSt" />
            <p id="pjDesc" />
            <div className="tags" id="pjTags" />
            <div className="links" id="pjLinks" />
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img id="pjImg" alt="" />
          </figure>
        </div>
      </div>

      <SiteFx
        lang={lang}
        projects={projects}
        labels={{ demoDefault: t.projects.demoDefault, closed: t.projects.closedLabel }}
      />
    </>
  );
}
