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

export function projectAssessmentMarkdown(item: ProjectAssessment): string {
  return `# Análise de projeto: ${item.name.trim() || "Projeto sem título"}\n\n` +
    `Fonte: ${item.url.trim() || "Não informada"}\n\n` +
    `## Contexto e objetivo\n${item.context}\n\n` +
    `## Usuários e fluxo crítico\n${item.criticalFlow}\n\n` +
    `## Riscos e hipóteses\n${item.risks}\n\n` +
    `## Estratégia de teste\n${item.testApproach}\n\n` +
    `## Evidências e lacunas\n${item.evidence}\n\n` +
    `## Próxima decisão ou ação\n${item.nextStep}\n`;
}
