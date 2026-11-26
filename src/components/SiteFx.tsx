"use client";

import { useEffect } from "react";
import type * as T from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { Lang } from "@/lib/content";
import type { ProjectVisual } from "@/lib/visuals";

export type FxProject = {
  index: string;
  title: string;
  status: string;
  description: string;
  tags: string[];
  demo?: string;
  demoLabel?: string;
  github?: string;
  visual: ProjectVisual;
};

type Props = {
  lang: Lang;
  projects: FxProject[];
  labels: { demoDefault: string; closed: string };
};

/* ------------------------------------------------------------------ */
/* Proje şeridi ayarları (masaüstü / mobil)                            */
/* ------------------------------------------------------------------ */
const RB_DESK = {
  VEL_NORM: 400, V_SMOOTH: 0.35, VTWIST: 0.9, VEL_BULGE: 0.5, REAR_Y: 0.05, REAR_Z: 0.1,
  DEPTH: 0.12, SPAN: 1.15, SHIFT: -0.2, BANK: -0.1, DOOR: -0.06, TAIL: 1, sheetC: 1, DIAG_X: 0.18,
  shadeA: 0.5, shadeS: 3, warmth: 0.16, lightX: -0.09, lightY: 1, lightZ: 0.61, SPEC: 0.31, DIFF: 0.3, GLOSS: 48,
  radius: 6, DENT: 0.065, DENT_R: 0.24, DENT_FOLLOW: 0.41, DENT_LIT: 0.55, capFrom: 0.28, capTo: 0.62,
};
const RB_MOB = { ...RB_DESK, DIAG_X: 0, BANK: 0, REAR_Y: 0, VTWIST: 0.15, DEPTH: 0.08, DOOR: -0.03 };
type RB = typeof RB_DESK;
const CAM = { fov: 53.4, z: 41.18 };

const SHEET_GLSL = /* glsl */ `
  const float PI = 3.141592653589793;
  uniform float uSW, uSD, uST, uSC, uSP, uSV, uLA, uLW, uBank, uRY, uRZ, uVT, uTail, uShift, uDiag;
  uniform vec2 uRes; uniform float uHover, uDent, uDentR; uniform vec2 uMouse;
  float q5(float t){ return t*t*t*(t*(t*6.0-15.0)+10.0); }
  float edgeM(float x, float span, float band){ return q5(clamp(x*span/band,0.0,1.0))*q5(clamp((1.0-x)*span/band,0.0,1.0)); }
  float dentF(vec2 uv){
    float asp = uRes.x/max(uRes.y,0.0001); vec2 d = (uv-uMouse)*vec2(asp,1.0); float r2 = max(uDentR*uDentR,0.0001);
    float m = edgeM(uv.x,asp,0.25)*edgeM(uv.y,1.0,0.25);
    float am = 0.5+0.5*edgeM(uMouse.x,asp,0.45)*edgeM(uMouse.y,1.0,0.45);
    return am*exp(-dot(d,d)/r2)*m;
  }
  float sq(float a){ return a/max(uSW,0.0001)*uST+uShift; }
  float shp(float q){ return mix(1.0-q*q, sin(PI*q), uSC)*exp(-uTail*q*q); }
  float slp(float q){ float g=exp(-uTail*q*q); float bowl=-2.0*q*(1.0+uTail*(1.0-q*q)); float ess=PI*cos(PI*q)-2.0*uTail*q*sin(PI*q); return mix(bowl,ess,uSC)*g; }
  float lramp(float s){ s=clamp(s,-1.0,1.0); return s*(1.5-0.5*s*s); }
  float lslope(float s){ s=min(abs(s),1.0); return 1.5*(1.0-s*s); }
  float rollA(float a){ return uSW<0.001 ? 0.0 : uBank*slp(sq(a))/PI*uSC*uSP; }
`;
const VERT = SHEET_GLSL + /* glsl */ `
  varying vec2 vUv; varying vec3 vFlat;
  void main(){
    vUv = uv;
    vFlat = (modelMatrix*vec4(position,1.0)).xyz;
    vec3 p = position;
    if(uHover>0.0001) p.z -= uHover*uDent*uRes.y*dentF(uv);
    vec4 w = modelMatrix*vec4(p,1.0);
    vec3 r = vec3(-w.y, w.x, w.z);
    float a = rollA(r.x);
    if(uSV>0.001 && uSW>0.001){ float qe=r.x/uSW; a += uVT*uSV*smoothstep(0.3,0.9,abs(qe))*sign(qe)*uSP; }
    float s=sin(a), c=cos(a); r = vec3(r.x, r.y*c-r.z*s, r.y*s+r.z*c);
    r.z += -uSD*shp(sq(r.x))*uSP;
    if(uSW>0.001 && uSV>0.001){ float m=1.0-smoothstep(-1.0,0.3,r.x/uSW); r.y += uRY*uSW*uSV*m*uSP; r.z += uRZ*uSW*uSV*m*uSP; }
    if(uLW>0.001) r.z += uLA*lramp(r.x/uLW)*uSP;
    vec4 o = vec4(r.y, -r.x, r.z, 1.0);
    o.x += uDiag*o.y*uSP;
    gl_Position = projectionMatrix*viewMatrix*o;
  }`;
const FRAG = SHEET_GLSL + /* glsl */ `
  uniform sampler2D uTex, uTexB; uniform vec2 uSize, uSizeB; uniform float uFade, uAlpha, uShade, uShadeS, uSheen, uCorner, uDentLit, uGloss, uSpec, uDiff;
  uniform vec3 uShadeColor, uLight, uSpecTint, uDiffTint;
  varying vec2 vUv; varying vec3 vFlat;
  vec2 cover(vec2 pl, vec2 im, vec2 uv){ float pr=pl.x/pl.y, ir=im.x/im.y;
    vec2 ns = pr<ir ? vec2(im.x*(pl.y/im.y), pl.y) : vec2(pl.x, im.y*(pl.x/im.x));
    vec2 of = (pr<ir ? vec2((ns.x-pl.x)/2.0,0.0) : vec2(0.0,(ns.y-pl.y)/2.0))/ns; return uv*pl/ns+of; }
  float rbox(vec2 p, vec2 mid, float r){ vec2 q=abs(p-mid)-(mid-r); return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
  vec2 dentGrad(vec2 uv){
    if(uHover<0.0001) return vec2(0.0);
    float e=0.002; float f0=dentF(uv); float fx=(dentF(uv+vec2(e,0.0))-f0)/e; float fy=(dentF(uv+vec2(0.0,e))-f0)/e;
    float k=-uHover*uDent*uRes.y; return vec2(k*fx/max(uRes.x,0.0001), k*fy/max(uRes.y,0.0001));
  }
  void main(){
    vec4 tex = texture2D(uTex, cover(uRes,uSize,vUv));
    if(uFade>0.0001) tex = mix(tex, texture2D(uTexB, cover(uRes,uSizeB,vUv)), uFade);
    float al = -vFlat.y;
    if(uShade>0.001 && uSD>0.001){
      float z = -uSD*shp(sq(al));
      float depth = clamp((uSD-z)/(2.0*uSD),0.0,1.0)*uSP;
      if(uHover>0.0001) depth += uHover*uDent*1.3*dentF(vUv);
      depth = clamp(depth,0.0,1.0);
      tex.rgb = mix(tex.rgb, uShadeColor, uShade*0.8*pow(depth,uShadeS));
    }
    if(uHover>0.0001 && uDentLit>0.001){
      vec3 nd = normalize(vec3(-dentGrad(vUv),1.0)); float rel = dot(nd,uLight)-uLight.z;
      tex.rgb *= 1.0+uDentLit*min(rel,0.0); tex.rgb += (1.0-tex.rgb)*uDentLit*max(rel,0.0)*uSpecTint;
    }
    if(uSheen>0.001){
      vec2 g = dentGrad(vUv);
      float dzdx=-g.y, dzdy=g.x;
      if(uSW>0.001 && uSD>0.001) dzdx += -uSD*slp(sq(al))*uST/uSW*uSP;
      if(uLW>0.001) dzdx += (uLA/uLW)*lslope(al/uLW)*uSP;
      vec3 n = normalize(vec3(-dzdx,-dzdy,1.0));
      float ra = rollA(al); if(abs(ra)>0.0001){ float s=sin(ra), c=cos(ra); n=vec3(n.x, n.y*c-n.z*s, n.y*s+n.z*c); }
      n = vec3(n.y,-n.x,n.z); float kk=uDiag*uSP; n = normalize(vec3(n.x, n.y-kk*n.x, n.z));
      float off = -uSD*shp(sq(al))*uSP + (uLW>0.001 ? uLA*lramp(al/uLW)*uSP : 0.0);
      vec3 ps = vFlat+vec3(0.0,0.0,off); ps.x += uDiag*ps.y*uSP;
      vec3 v = normalize(cameraPosition-ps);
      float d = dot(n,uLight)*0.5+0.5;
      tex.rgb *= 1.0-uDiff*uSheen*(1.0-d)*uDiffTint;
      vec3 h = normalize(uLight+v);
      tex.rgb += pow(max(dot(n,h),0.0),uGloss)*uSpec*uSheen*uSpecTint;
    }
    float alpha = uAlpha;
    if(uCorner>0.0001){
      vec2 sz = vec2(uRes.x/max(uRes.y,0.0001),1.0); vec2 mid=sz*0.5; float r=min(uCorner,min(mid.x,mid.y));
      float d = rbox(vUv*sz,mid,r); float aa = max(fwidth(d),0.0001); alpha *= 1.0-smoothstep(-aa,aa,d);
    }
    gl_FragColor = vec4(tex.rgb, alpha);
  }`;

const ss = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / Math.max(1e-6, b - a)));
  return t * t * (3 - 2 * t);
};
const loadImg = (src: string) =>
  new Promise<HTMLImageElement | null>((r) => {
    const i = new Image();
    i.decoding = "async";
    i.onload = () => r(i);
    i.onerror = () => r(null);
    i.src = src;
  });

/** Projenin adını, kendi renginde büyük harflerle yazan başlık kartı (kart içi geçişte kullanılır) */
function titleCanvas(name: string, v: ProjectVisual, lang: Lang, family: string, sigFamily: string) {
  const W = 1600, H = 900;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const x = cv.getContext("2d");
  if (!x) return cv;
  x.fillStyle = v.color; x.fillRect(0, 0, W, H);
  if (v.sig) {
    // girişteki imza gibi: el yazısıyla tam ad, ortada
    const text = "Mahmut Efe Türkol";
    x.font = `400 220px ${sigFamily}`;
    const fs = Math.min(260, (220 * (W * 0.8)) / x.measureText(text).width);
    x.font = `400 ${fs}px ${sigFamily}`;
    x.fillStyle = v.ink; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(text, W / 2, H * 0.5);
    return cv;
  }
  const lines = name.toLocaleUpperCase(v.titleLang ?? lang).split(" ");
  let fs = 400;
  x.font = `800 ${fs}px ${family}`;
  const maxW = Math.max(...lines.map((l) => x.measureText(l).width));
  fs = Math.min((fs * (W * 0.84)) / maxW, (H * 0.74) / (lines.length * 0.9));
  x.font = `800 ${fs}px ${family}`;
  x.fillStyle = v.ink;
  const lh = fs * 0.9, y0 = (H - lh * lines.length) / 2 + fs * 0.78;
  lines.forEach((l, i) => x.fillText(l, W * 0.08, y0 + i * lh));
  return cv;
}

export default function SiteFx({ lang, projects, labels }: Props) {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = matchMedia("(pointer: coarse)").matches;
    const $ = (id: string) => document.getElementById(id);
    const cleanups: (() => void)[] = [];
    let alive = true;
    const on = (t: EventTarget, ev: string, fn: EventListener, opt?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opt);
      cleanups.push(() => t.removeEventListener(ev, fn, opt));
    };

    /* F5'te nerede kalındıysa oradan değil, en baştan başlasın */
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!location.hash) window.scrollTo(0, 0);

    /* ---------------- yumuşak scroll ---------------- */
    gsap.registerPlugin(ScrollTrigger);
    const lenis = reduce ? null : new Lenis({ lerp: 0.09 });
    let tickerFn: ((t: number) => void) | null = null;
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      tickerFn = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
    }
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      on(a, "click", (e) => {
        const id = a.getAttribute("href") ?? "";
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
        else target.scrollIntoView({ behavior: "smooth" });
      });
    });
    const nav = $("nav");
    const navState = () => nav?.classList.toggle("solid", scrollY > 40);
    on(window, "scroll", navState, { passive: true });
    navState();

    /* ---------------- kıvrımlı kurdele (görünürken akar) ---------------- */
    const rtext = $("rtext") as SVGTextPathElement | null;
    const ribbon = document.querySelector(".ribbon");
    let ribbonOn = false, rOff = 0, rLen = 0, lastY = scrollY, ribbonRaf = 0;
    const measureRibbon = () => { if (rtext) rLen = (rtext as unknown as SVGTextContentElement).getComputedTextLength() / 2; };
    const ribbonLoop = () => {
      if (!ribbonOn || !rtext) { ribbonRaf = 0; return; }
      const dy = scrollY - lastY; lastY = scrollY;
      rOff -= 1.2 + Math.min(18, Math.abs(dy) * 0.35);
      if (rLen > 0 && -rOff > rLen) rOff += rLen;
      rtext.setAttribute("startOffset", String(rOff));
      ribbonRaf = requestAnimationFrame(ribbonLoop);
    };
    if (ribbon && rtext && !reduce) {
      const io = new IntersectionObserver(([en]) => {
        ribbonOn = en.isIntersecting;
        if (ribbonOn && !ribbonRaf) ribbonRaf = requestAnimationFrame(ribbonLoop);
      });
      io.observe(ribbon);
      cleanups.push(() => { io.disconnect(); cancelAnimationFrame(ribbonRaf); });
      document.fonts.ready.then(measureRibbon);
      on(window, "resize", measureRibbon);
    }

    /* ---------------- web siteleri: tam sayfa görüntü pencerede kayar ---------------- */
    const sites = [...document.querySelectorAll<HTMLElement>(".site")];
    const fitSite = (s: HTMLElement) => {
      const view = s.querySelector<HTMLElement>(".site-view");
      const img = view?.querySelector("img");
      if (!view || !img || !img.naturalWidth) return;
      const h = view.clientWidth * (img.naturalHeight / img.naturalWidth);
      const shift = Math.max(0, h - view.clientHeight);
      s.style.setProperty("--shift", `${-shift}px`);
      s.style.setProperty("--dur", `${Math.max(4, shift / 160)}s`);
    };
    sites.forEach((s) => {
      const img = s.querySelector("img");
      if (!img) return;
      if (img.complete) fitSite(s); else on(img, "load", () => fitSite(s));
    });
    on(window, "resize", () => sites.forEach(fitSite));
    if (touch && !reduce) {
      // telefonda üstüne gelme yok: ekrana girince kendi kendine kaysın
      const io = new IntersectionObserver((ens) => ens.forEach((en) => en.target.classList.toggle("play", en.intersectionRatio > 0.55)), { threshold: [0, 0.55, 1] });
      sites.forEach((s) => io.observe(s));
      cleanups.push(() => io.disconnect());
    }

    /* ---------------- proje paneli ---------------- */
    let pjOpen = false;
    const pj = $("pj");
    const openProject = (i: number) => {
      const p = projects[i];
      if (!p || !pj) return;
      ($("pjTitle") as HTMLElement).textContent = p.title;
      ($("pjSt") as HTMLElement).textContent = p.status;
      ($("pjDesc") as HTMLElement).textContent = p.description;
      const tags = $("pjTags") as HTMLElement;
      tags.replaceChildren(...p.tags.map((t) => { const e = document.createElement("i"); e.textContent = t; return e; }));
      const links = $("pjLinks") as HTMLElement;
      const ls: HTMLElement[] = [];
      const mk = (href: string, txt: string) => { const a = document.createElement("a"); a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = txt + " ↗"; return a; };
      if (p.demo) ls.push(mk(p.demo, p.demoLabel ?? labels.demoDefault));
      if (p.github) ls.push(mk(p.github, "GitHub"));
      if (!p.demo && !p.github) { const s = document.createElement("span"); s.textContent = labels.closed; ls.push(s); }
      links.replaceChildren(...ls);
      const img = $("pjImg") as HTMLImageElement;
      img.src = p.visual.cover[lang]; img.alt = p.title;
      pj.hidden = false;
      requestAnimationFrame(() => pj.classList.add("open"));
      pj.scrollTop = 0;
      pjOpen = true;
      lenis?.stop();
      document.body.style.overflow = "hidden";
      ($("pjClose") as HTMLElement).focus();
    };
    const closeProject = () => {
      if (!pj || !pjOpen) return;
      pj.classList.remove("open");
      setTimeout(() => { pj.hidden = true; }, 350);
      pjOpen = false;
      document.body.style.overflow = "";
      lenis?.start();
    };
    document.querySelectorAll<HTMLAnchorElement>(".pcard").forEach((a) =>
      on(a, "click", (e) => { e.preventDefault(); openProject(Number(a.dataset.i)); })
    );
    const closeBtn = $("pjClose");
    if (closeBtn) on(closeBtn, "click", closeProject);
    if (pj) on(pj, "click", (e) => { if ((e.target as HTMLElement).id === "pj") closeProject(); });
    on(window, "keydown", (e) => { if ((e as KeyboardEvent).key === "Escape") closeProject(); });

    /* ---------------- WebGL proje şeridi ---------------- */
    let glDispose: (() => void) | null = null;
    const initRibbon = async () => {
      if (reduce) return;
      const work = $(projects.length ? "track" : "");
      if (!work) return;
      // three.js ayrı parça olarak sonradan yüklenir: ilk açılış hafif kalsın
      const THREE = await import("three");
      if (!alive) return;
      // her mount kendi tuvalini oluşturur (StrictMode'da context çakışmasın)
      const canvas = document.createElement("canvas");
      canvas.id = "gl";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      let renderer: T.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !touch, powerPreference: "high-performance" });
      } catch {
        canvas.remove();
        return;
      }
      // telefonda daha düşük çözünürlük ve daha az yüzey detayı: akıcı kalsın
      renderer.setPixelRatio(Math.min(touch ? 1.5 : 2, devicePixelRatio || 1));
      renderer.setClearAlpha(0);
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(CAM.fov, innerWidth / innerHeight, 0.1, 2000);
      cam.position.z = CAM.z;
      let H = Math.tan((CAM.fov * Math.PI) / 360) * CAM.z;
      let W = H * cam.aspect;
      const size = () => {
        renderer.setSize(innerWidth, innerHeight, false);
        cam.aspect = innerWidth / innerHeight;
        cam.updateProjectionMatrix();
        H = Math.tan((CAM.fov * Math.PI) / 360) * CAM.z;
        W = H * cam.aspect;
      };
      size();
      const geo = touch ? new THREE.PlaneGeometry(1, 1, 20, 36) : new THREE.PlaneGeometry(1, 1, 36, 64);
      const U = <T,>(value: T) => ({ value });
      const shared = {
        uSW: U(0), uSD: U(0), uST: U(0), uSC: U(1), uSP: U(1), uSV: U(0), uLA: U(0), uLW: U(0), uBank: U(0), uRY: U(0), uRZ: U(0),
        uVT: U(0), uTail: U(0), uShift: U(0), uDiag: U(0), uShade: U(0), uShadeS: U(3), uShadeColor: U(new THREE.Vector3(0, 0, 0)),
        uSheen: U(touch ? 0.6 : 1), uDent: U(0), uDentR: U(0), uDentLit: U(0), uLight: U(new THREE.Vector3()), uGloss: U(48),
        uSpec: U(0.31), uDiff: U(0.3), uSpecTint: U(new THREE.Vector3(1, 1, 1)), uDiffTint: U(new THREE.Vector3(1, 1, 1)),
      };
      let cfg: RB = RB_DESK;
      const applyCfg = () => {
        cfg = innerWidth < 820 ? RB_MOB : RB_DESK;
        const c = cfg;
        shared.uST.value = c.SPAN; shared.uSC.value = c.sheetC; shared.uBank.value = c.BANK; shared.uRY.value = c.REAR_Y; shared.uRZ.value = c.REAR_Z;
        shared.uVT.value = c.VTWIST; shared.uTail.value = c.TAIL; shared.uShift.value = c.SHIFT; shared.uDiag.value = c.DIAG_X;
        shared.uShade.value = c.shadeA; shared.uShadeS.value = c.shadeS; shared.uDent.value = c.DENT; shared.uDentR.value = c.DENT_R;
        shared.uDentLit.value = c.DENT_LIT; shared.uLight.value.set(c.lightX, c.lightY, c.lightZ).normalize();
        shared.uGloss.value = c.GLOSS; shared.uSpec.value = c.SPEC; shared.uDiff.value = c.DIFF; shared.uDiffTint.value.set(1 - 0.45 * c.warmth, 1, 1);
      };
      applyCfg();
      const onResize = () => { size(); applyCfg(); };
      window.addEventListener("resize", onResize);

      // yazı tipi (next/font'un ürettiği aile adı) başlık kartları için
      try { await document.fonts.ready; } catch {}
      const rootStyle = getComputedStyle(document.documentElement);
      const family = rootStyle.getPropertyValue("--font-outfit").trim() || "sans-serif";
      const sigFamily = rootStyle.getPropertyValue("--font-dafoe").trim() || "cursive";

      // görsel WebGL'de okunamıyorsa (ör. güvenlik) şeridi açma: düz görsel kartlar kalır
      const first = await loadImg(projects[0].visual.cover[lang]);
      if (!first) { renderer.dispose(); canvas.remove(); window.removeEventListener("resize", onResize); return; }

      const rows = [...document.querySelectorAll<HTMLElement>("#track .proj")];
      const textures: T.Texture[] = [];
      const cards = await Promise.all(
        projects.map(async (p, i) => {
          const img = i === 0 ? first : await loadImg(p.visual.cover[lang]);
          const main = img ? new THREE.Texture(img) : new THREE.CanvasTexture(titleCanvas(p.title, p.visual, lang, family, sigFamily));
          main.needsUpdate = true;
          const tcv = titleCanvas(p.title, p.visual, lang, family, sigFamily);
          const title = new THREE.CanvasTexture(tcv);
          for (const t of [main, title]) { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; textures.push(t); }
          const mw = img ? img.naturalWidth : 1600, mh = img ? img.naturalHeight : 900;
          const uni = {
            ...shared,
            uTex: U(main), uSize: U(new THREE.Vector2(mw, mh)), uTexB: U(title), uSizeB: U(new THREE.Vector2(tcv.width, tcv.height)),
            uFade: U(0), uRes: U(new THREE.Vector2(1, 1)), uAlpha: U(1), uCorner: U(0), uHover: U(0), uMouse: U(new THREE.Vector2(0.5, 0.5)),
          };
          const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni, transparent: true, depthTest: false, depthWrite: false });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.frustumCulled = false;
          mesh.visible = false;
          scene.add(mesh);
          const row = rows[i];
          const card = {
            row, hit: row.querySelector<HTMLElement>(".pcard")!, cap: row.querySelector<HTMLElement>(".pcap")!,
            mesh, mat, uni, dx: 0, sk: NaN, hv: 0, hvT: 0, ptr: null as null | { x: number; y: number }, phase: i * 1.3, fade: 0,
          };
          const enter = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            card.ptr = { x: e.clientX, y: e.clientY };
            if (card.hv < 0.05) { const r = card.hit.getBoundingClientRect(); uni.uMouse.value.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height); }
            card.hvT = 1;
          };
          const move = (e: PointerEvent) => { if (card.ptr) card.ptr = { x: e.clientX, y: e.clientY }; };
          const leave = () => { card.ptr = null; card.hvT = 0; };
          card.hit.addEventListener("pointerenter", enter);
          card.hit.addEventListener("pointermove", move);
          card.hit.addEventListener("pointerleave", leave);
          cleanups.push(() => { card.hit.removeEventListener("pointerenter", enter); card.hit.removeEventListener("pointermove", move); card.hit.removeEventListener("pointerleave", leave); });
          return card;
        })
      );
      document.documentElement.classList.add("gl-on");

      // şerit yalnızca projeler bölümü ekrana yakınken çizilir
      const workSec = work.closest("section") ?? work;
      let near = false;
      const io = new IntersectionObserver(([en]) => { near = en.isIntersecting; }, { rootMargin: "50% 0px 50% 0px" });
      io.observe(workSec);

      let Vs = 0, lastT = 0, raf = 0, cleared = false;
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        const r = lastT ? Math.min(3, ((now - lastT) * 60) / 1000) : 1;
        lastT = now;
        if (!near || pjOpen || document.hidden) {
          if (!cleared) { cards.forEach((c) => (c.mesh.visible = false)); renderer.render(scene, cam); cleared = true; }
          return;
        }
        cleared = false;
        const ww = innerWidth, wh = innerHeight, c = cfg;
        const lag = lenis ? lenis.targetScroll - lenis.animatedScroll : 0;
        const vt = Math.min(1, Math.pow(Math.tanh(lag / c.VEL_NORM), 2));
        Vs += (vt - Vs) * (1 - Math.pow(1 - c.V_SMOOTH, r));
        if (Vs < 5e-4) Vs = 0;
        shared.uSW.value = H; shared.uLW.value = H; shared.uSD.value = H * c.DEPTH * (1 + c.VEL_BULGE * Vs); shared.uSV.value = Vs; shared.uLA.value = H * c.DOOR;
        const pxPerUnit = ww / (2 * W);
        for (const cd of cards) {
          const b = cd.hit.getBoundingClientRect();
          const rect = { left: b.left - cd.dx, top: b.top, width: b.width, height: b.height };
          const vis = rect.width > 0 && rect.top < 1.5 * wh && rect.top + rect.height > -0.5 * wh;
          cd.mesh.visible = vis;
          const pw = (2 * W * rect.width) / ww, ph = (2 * H * rect.height) / wh;
          const px = -W + pw / 2 + (rect.left / ww) * 2 * W, py = H - ph / 2 - (rect.top / wh) * 2 * H;
          const dx = Math.round(c.DIAG_X * py * pxPerUnit * 10) / 10;
          if (dx !== cd.dx) { cd.dx = dx; cd.row.style.transform = dx ? `translate3d(${dx}px,0,0)` : ""; }
          const sk = Math.round(c.DIAG_X * (rect.height / 2 - 9));
          if (sk !== cd.sk) { cd.sk = sk; cd.cap.style.translate = sk ? `${sk}px 0` : ""; }
          const capA = ww < 820 ? 1 : (1 - ss(c.capFrom, Math.max(c.capFrom + 0.01, c.capTo), Math.abs(py / H))) * (1 - ss(0.5, 0.8, Math.abs(px / W)));
          cd.cap.style.opacity = capA.toFixed(3);
          if (!vis) continue;
          cd.mesh.position.set(px, py, 0);
          cd.mesh.scale.set(pw, ph, 1);
          const u = cd.uni;
          u.uRes.value.set(pw, ph);
          u.uCorner.value = c.radius / rect.height;
          cd.hv += (cd.hvT - cd.hv) * (1 - Math.pow(1 - 0.12, r));
          if (cd.hv < 1e-4) cd.hv = 0;
          u.uHover.value = cd.hv;
          if (cd.ptr && cd.hv > 5e-4) {
            const m = u.uMouse.value, f = 1 - Math.pow(1 - c.DENT_FOLLOW, r);
            m.x += ((cd.ptr.x - b.left) / b.width - m.x) * f;
            m.y += (1 - (cd.ptr.y - b.top) / b.height - m.y) * f;
          }
          // kart içi geçiş scroll'a bağlı: alttan başlık kartıyla girer, ortaya yaklaşınca ekran görüntüsüne döner
          const mid = (b.top + b.height / 2) / wh;
          const target = mid > 0.7 ? 1 : 0;
          cd.fade += (target - cd.fade) * (1 - Math.pow(1 - 0.32, r));
          u.uFade.value = cd.fade < 0.002 ? 0 : cd.fade;
        }
        renderer.render(scene, cam);
      };
      raf = requestAnimationFrame(loop);

      glDispose = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("resize", onResize);
        cards.forEach((c) => { scene.remove(c.mesh); c.mat.dispose(); c.row.style.transform = ""; c.cap.style.translate = ""; c.cap.style.opacity = ""; });
        textures.forEach((t) => t.dispose());
        geo.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        canvas.remove();
        document.documentElement.classList.remove("gl-on");
      };
    };
    initRibbon().then(() => { if (!alive) glDispose?.(); });

    /* ---------------- giriş animasyonları ---------------- */
    const ctx = gsap.context(() => {});
    const startSite = () => {
      lenis?.start();
      if (reduce) {
        document.querySelectorAll<HTMLElement>(".rv").forEach((e) => { e.style.opacity = "1"; e.style.transform = "none"; });
        return;
      }
      ctx.add(() => {
        gsap.from(".headline .ln > span", { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.09 });
        // kıvrımlar gerçek uzunluklarıyla çizilir (pathLength'e güvenmeyen tarayıcılarda nokta gibi takılmasın)
        document.querySelectorAll<SVGPathElement>(".loop path").forEach((p) => {
          const L = p.getTotalLength();
          // boşluk çizgiden uzun: başta yuvarlak uç bile görünmez
          gsap.fromTo(p, { strokeDasharray: `${L} ${L + 40}`, strokeDashoffset: L + 20 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" });
        });
        // iki kıvrım da yavaşça süzülür
        gsap.to(".loop.l1", { y: -30, rotate: 6, duration: 5, yoyo: true, repeat: -1, ease: "sine.inOut" });
        gsap.to(".loop.l2", { y: 26, rotate: -7, duration: 6, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 0.6 });
        gsap.utils.toArray<HTMLElement>(".rv").forEach((el) =>
          gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } })
        );
      });
      ScrollTrigger.refresh();
    };

    /* ---------------- imza girişi ----------------
       İmza CSS ile ilk boyamadan itibaren çizilir (4.25 sn). JS yalnızca çizim
       bitince perdeyi kaldırır; JS geç yüklense bile imza beklemeden başlar. */
    const intro = $("intro");
    let introT1 = 0, introT2 = 0;
    if (!intro || reduce) {
      intro?.classList.add("lift");
      startSite();
    } else {
      // perde, görünen imzanın çizimi GERÇEKTEN bitince kalkar (yavaş bağlantıda yarım kalmasın)
      let done = false;
      const lift = () => {
        if (done) return;
        done = true;
        intro.classList.add("lift");
        introT2 = window.setTimeout(startSite, 120);
      };
      const sig = [...intro.querySelectorAll<HTMLElement>(".sig")].find((el) => el.offsetParent !== null);
      const anim = sig?.getAnimations?.()[0];
      if (anim && anim.playState !== "finished") {
        anim.finished.then(() => { introT1 = window.setTimeout(lift, 650); }).catch(() => lift());
      } else {
        introT1 = window.setTimeout(lift, 400);
      }
      window.setTimeout(lift, 9000); // her ihtimale karşı üst sınır
    }

    return () => {
      alive = false;
      clearTimeout(introT1);
      clearTimeout(introT2);
      glDispose?.();
      cleanups.forEach((f) => f());
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      document.body.style.overflow = "";
    };
  }, [lang, projects, labels]);

  return null;
}
