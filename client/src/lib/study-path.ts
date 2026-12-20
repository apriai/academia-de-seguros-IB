export const STUDY_PATH_ORDER = [
  "Capítulo 1",
  "Capítulo 2",
  "Capítulo 3",
  "Capítulo 4",
  "Capítulo 5 - Parte 1",
  "Capítulo 5 - Parte 2",
  "Capítulo 6",
  "Examen General",
] as const;

export const CHAPTER_GUIDES: Record<string, { href: string; extra?: { href: string; label: string }[] }> = {
  "Capítulo 1": { href: "/docs/Guia_Estudio_Cap1_Solicitud_Suscripcion_Entrega.pdf" },
  "Capítulo 2": {
    href: "/docs/Guia_Estudio_Cap2_Seguros_de_Vida.pdf",
    extra: [{ href: "/docs/Capitulo2_Hoja_Adicional.pdf", label: "Hoja adicional" }],
  },
  "Capítulo 3": { href: "/docs/Capitulo_3_Anexos_Disposiciones_Exclusiones.pdf" },
  "Capítulo 4": { href: "/docs/Guia_Estudio_Cap4_Seguros_de_Vida.pdf" },
  "Capítulo 5 - Parte 1": { href: "/docs/Guia_Estudio_Cap5_Parte1_Seguros_de_Vida.pdf" },
  "Capítulo 5 - Parte 2": { href: "/docs/Guia_Estudio_Cap5_Parte2_Seguros_de_Vida.pdf" },
  "Capítulo 6": { href: "/docs/Guia_Estudio_Cap6_Seguros_de_Vida.pdf" },
  "Examen General": { href: "/docs/Examen_General_Recapitulacion.pdf" },
};

export type LastActivity = {
  href: string;
  label: string;
  chapterName: string;
  kind: "study" | "quiz" | "simulacro" | "docs";
  updatedAt: number;
};

const LAST_ACTIVITY_KEY = "academia-last-activity";
const CELEBRATIONS_KEY = "academia-celebrations";

export function saveLastActivity(activity: Omit<LastActivity, "updatedAt">) {
  const payload: LastActivity = { ...activity, updatedAt: Date.now() };
  localStorage.setItem(LAST_ACTIVITY_KEY, JSON.stringify(payload));
}

export function readLastActivity(): LastActivity | null {
  try {
    const raw = localStorage.getItem(LAST_ACTIVITY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LastActivity;
    if (!parsed?.href || !parsed?.label) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function celebrationsEnabled() {
  return localStorage.getItem(CELEBRATIONS_KEY) === "on";
}

export function setCelebrationsEnabled(enabled: boolean) {
  localStorage.setItem(CELEBRATIONS_KEY, enabled ? "on" : "off");
}

export function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export function shouldIgnoreShortcut(event: KeyboardEvent) {
  return event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target);
}
