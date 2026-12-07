import { createTranslator } from "@/lib/i18n/translate";
import type { Locale } from "@/lib/i18n/shared";

export const PROJECT_ASSESSMENTS_KEY = "qa-lab:project-assessments";

export type ProjectAssessment = {
  id: string;
  name: string;
  url: string;
  context: string;
  criticalFlow: string;
  risks: string;
  testApproach: string;
  evidence: string;
  nextStep: string;
  updatedAt: string;
};

export function newProjectAssessment(): ProjectAssessment {
  return { id: crypto.randomUUID(), name: "", url: "", context: "", criticalFlow: "", risks: "", testApproach: "", evidence: "", nextStep: "", updatedAt: new Date().toISOString() };
}

export function parseProjectAssessments(raw: string | null): ProjectAssessment[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.flatMap((entry) => {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return [];
      const data = entry as Record<string, unknown>;
      if (typeof data.id !== "string" || !data.id) return [];
      const field = (key: keyof ProjectAssessment) => typeof data[key] === "string" ? data[key] as string : "";
      return [{ id: data.id, name: field("name"), url: field("url"), context: field("context"), criticalFlow: field("criticalFlow"), risks: field("risks"), testApproach: field("testApproach"), evidence: field("evidence"), nextStep: field("nextStep"), updatedAt: field("updatedAt") }];
    });
  } catch { return []; }
}

export function projectAssessmentMarkdown(item: ProjectAssessment, locale: Locale = "pt"): string {
  const t = createTranslator(locale);
  return `# ${t("Análise de projeto")}: ${item.name.trim() || t("Projeto sem título")}\n\n` +
    `${t("Fonte")}: ${item.url.trim() || t("Não informada")}\n\n` +
    [
      ["Contexto e objetivo", item.context], ["Usuários e fluxo crítico", item.criticalFlow],
      ["Riscos e hipóteses", item.risks], ["Estratégia de teste", item.testApproach],
      ["Evidências e lacunas", item.evidence], ["Próxima decisão ou ação", item.nextStep],
    ].map(([label, value]) => `## ${t(label)}\n${value}\n`).join("\n");
}
