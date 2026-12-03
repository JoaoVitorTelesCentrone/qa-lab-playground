import { describe, expect, it } from "bun:test";
import { getExploreItems } from "./explore";
import { resolveStudySteps, studyPaths } from "./study-paths";

describe("percursos de estudo", () => {
  it("usa apenas materiais disponíveis no lançamento público", () => {
    const items = getExploreItems();
    for (const path of studyPaths) {
      const steps = resolveStudySteps(path, items);
      expect(steps.length).toBeGreaterThan(0);
      expect(steps.every((step) => step.item)).toBe(true);
      expect(new Set(steps.map((step) => step.itemId)).size).toBe(steps.length);
    }
  });

  it("conecta mais de um tipo de material em cada percurso", () => {
    for (const path of studyPaths) {
      const kinds = new Set(resolveStudySteps(path).map((step) => step.item?.kind));
      expect(kinds.size).toBeGreaterThan(1);
    }
  });
});
