import type { Lang } from "./content";

// Proje kartlarının görsel ayarları (proje index'ine göre).
// Kapaklar Figma'da tasarlandı: public/covers altında.
export type ProjectVisual = {
  key: string;
  color: string; // başlık kartının zemini
  ink: string; // başlık kartının yazı rengi
  titleLang?: Lang; // büyük harfe çevirirken kullanılacak dil
  sig?: boolean; // başlık kartında proje adı yerine el yazısı imza
  cover: Record<Lang, string>;
};

export const projectVisuals: Record<string, ProjectVisual> = {
  "01": { key: "def", color: "#3b0d14", ink: "#f6e2dd", cover: { tr: "/covers/def-tr.jpg", en: "/covers/def-en.jpg" } },
  "02": { key: "rag", color: "#8e1b2e", ink: "#f6e2dd", cover: { tr: "/covers/rag.jpg", en: "/covers/rag.jpg" } },
  "03": { key: "pan", color: "#e6b9b9", ink: "#3b0d14", cover: { tr: "/covers/pan-tr.jpg", en: "/covers/pan-en.jpg" } },
  "04": { key: "ins", color: "#1c2a4a", ink: "#e7c27a", titleLang: "tr", cover: { tr: "/covers/ins.jpg", en: "/covers/ins.jpg" } },
  "05": { key: "gez", color: "#1f4a36", ink: "#f3efe6", titleLang: "en", cover: { tr: "/covers/gez.jpg", en: "/covers/gez.jpg" } },
  "06": { key: "far", color: "#5c0f1d", ink: "#f6e2dd", cover: { tr: "/covers/far.jpg", en: "/covers/far.jpg" } },
  "07": { key: "por", color: "#f6e2dd", ink: "#8e1b2e", sig: true, cover: { tr: "/covers/por.jpg", en: "/covers/por.jpg" } },
};
