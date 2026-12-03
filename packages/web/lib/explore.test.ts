import { describe, expect, it } from "bun:test";
import { searchExplore, type ExploreItem } from "./explore";

const items: ExploreItem[] = [
  { id: "1", kind: "artigo", title: "Teste exploratório", description: "Investigação de riscos", href: "/blog/1", context: "Artigo", question: "?", terms: [] },
  { id: "2", kind: "ferramenta", title: "Playwright", description: "Automação web", href: "/ferramentas/2", context: "Web", question: "?", terms: ["teste exploratório"] },
  { id: "3", kind: "projeto", title: "API de treino", description: "Contratos e dados", href: "/sobre", context: "Projeto", question: "?", terms: [] },
];

describe("busca do acervo", () => {
  it("ignora acentos e prioriza correspondências no título", () => {
    expect(searchExplore(items, "exploratorio").map((item) => item.id)).toEqual(["1", "2"]);
  });

  it("combina termos e filtro por tipo", () => {
    expect(searchExplore(items, "teste exploratorio", "ferramenta").map((item) => item.id)).toEqual(["2"]);
    expect(searchExplore(items, "contratos", "artigo")).toEqual([]);
  });
});
