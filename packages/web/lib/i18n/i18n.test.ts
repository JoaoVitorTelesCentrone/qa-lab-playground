import { describe, expect, test } from "bun:test";
import { preferredLocale } from "./shared";
import { createTranslator, message, translateMetadata } from "./translate";
import { getExploreItems, searchExplore } from "@/lib/explore";
import { filterLibrary, getLibraryEntries } from "@/lib/reference-library";
import { projectAssessmentMarkdown, newProjectAssessment } from "@/lib/project-assessments";
import { formatDate, formatShortDate } from "@/lib/format-date";

describe("language selection", () => {
  test("saved choice overrides browser language", () => {
    expect(preferredLocale("pt", "en-US,en;q=0.9")).toBe("pt");
    expect(preferredLocale("en", "pt-BR")).toBe("en");
  });
  test("negotiates supported languages and ignores disabled choices", () => {
    expect(preferredLocale(undefined, "fr;q=1,en-US;q=0.8,pt;q=0.7")).toBe("en");
    expect(preferredLocale(undefined, "en;q=0,pt-BR;q=0.5")).toBe("pt");
    expect(preferredLocale("invalid", "fr")).toBe("pt");
  });
  test("translators do not share mutable request state", () => {
    expect(createTranslator("en")("Biblioteca")).toBe("Library");
    expect(createTranslator("pt")("Biblioteca")).toBe("Biblioteca");
    expect(createTranslator("en")("Biblioteca")).toBe("Library");
  });
});

describe("localized content", () => {
  const t = createTranslator("en");
  test("translates full copy and interpolates values without treating them as replacement syntax", () => {
    expect(message(t, "Foto de {0}", "$& João")).toBe("Photo of $& João");
    expect(t("  Guias de ferramentas  ")).toBe("  Tool guides  ");
    expect(t("JMeter do Zero: Como realizar teste de performance na prática | GUIA COMPLETO")).toStartWith("JMeter from Scratch");
  });
  test("metadata follows the selected language", () => {
    expect(translateMetadata({ title: "Sobre João Centrone", openGraph: { locale: "pt_BR" } }, t)).toEqual({ title: "About João Centrone", openGraph: { locale: "en_US" } });
  });
  test("identifiers, unknown names and URLs stay intact", () => {
    expect(t("/biblioteca?tema=automacao")).toBe("/biblioteca?tema=automacao");
    expect(t("João Centrone")).toBe("João Centrone");
    expect(t(45)).toBe(45);
  });
  test("explore searches English content and retains Portuguese search terms", () => {
    const items = getExploreItems("en");
    expect(searchExplore(items, "browser automation", "ferramenta").some((item) => item.id === "ferramenta:playwright")).toBe(true);
    expect(searchExplore(items, "navegador", "ferramenta").some((item) => item.id === "ferramenta:playwright")).toBe(true);
  });
  test("library can search translated editorial summaries", () => {
    expect(filterLibrary(getLibraryEntries(), { q: "random inputs" }).length).toBeGreaterThan(0);
  });
  test("dates use the requested locale", () => {
    expect(formatDate("2026-12-07", "en")).toBe("December 7, 2026");
    expect(formatDate("2026-12-07", "pt")).toBe("7 de dezembro de 2026");
    expect(formatShortDate("2026-12-07", "en")).toBe("07 Dec 2026");
  });
  test("Markdown export translates headings and preserves user content", () => {
    const item = { ...newProjectAssessment(), name: "Meu projeto", context: "Pergunta", risks: "Não traduzir minhas notas" };
    const markdown = projectAssessmentMarkdown(item, "en");
    expect(markdown).toContain("# Project analysis: Meu projeto");
    expect(markdown).toContain("## Context and goal\nPergunta");
    expect(markdown).toContain("Não traduzir minhas notas");
  });
});
