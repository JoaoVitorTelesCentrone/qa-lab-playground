import { expect, test } from "@playwright/test";

test("@smoke análise salva reaparece no caderno e pode ser retomada", async ({ page }) => {
  await page.goto("/explorar/analisar?item=ferramenta%3Aplaywright");
  await page.getByRole("textbox", { name: "Pergunta de análise" }).fill("Quais evidências mostram que o fluxo funciona?");
  await page.getByRole("button", { name: "Salvar neste navegador" }).click();
  await expect(page.getByRole("status")).toContainText("Análise salva neste navegador.");

  await page.goto("/explorar/caderno");
  await expect(page.getByRole("link", { name: /Playwright.*Quais evidências/ })).toBeVisible();
  await page.getByRole("link", { name: /Playwright.*Quais evidências/ }).click();
  await expect(page.getByRole("textbox", { name: "Pergunta de análise" })).toHaveValue("Quais evidências mostram que o fluxo funciona?");
});

test("@smoke comparador mostra as ferramentas escolhidas", async ({ page }) => {
  await page.goto("/explorar/comparar");
  await page.getByRole("combobox", { name: "Primeira ferramenta" }).selectOption("postman");
  await page.getByRole("combobox", { name: "Segunda ferramenta" }).selectOption("bruno");
  await page.getByRole("button", { name: "Atualizar comparação" }).click();
  const table = page.getByRole("table", { name: "Comparação das ferramentas selecionadas" });
  await expect(table.getByRole("columnheader", { name: "Postman" })).toBeVisible();
  await expect(table.getByRole("columnheader", { name: "Bruno" })).toBeVisible();
});

test("@smoke avaliação de projeto é salva, retomada e exportada", async ({ page }) => {
  await page.goto("/explorar/projetos/analisar");
  await page.getByRole("button", { name: "Nova análise de projeto" }).click();
  await page.getByRole("textbox", { name: "Nome do projeto" }).fill("Portal de agendamentos");
  await page.getByRole("textbox", { name: "Riscos e hipóteses" }).fill("Dois horários podem ser reservados ao mesmo tempo.");
  await expect(page.getByRole("status")).toContainText("Alterações salvas neste navegador.");

  await page.goto("/explorar/caderno");
  await page.getByRole("link", { name: /Portal de agendamentos/ }).click();
  await expect(page.getByRole("textbox", { name: "Riscos e hipóteses" })).toHaveValue("Dois horários podem ser reservados ao mesmo tempo.");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Exportar Markdown" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("analise-projeto-portal-de-agendamentos.md");
});

test("@smoke CTA abre a página oficial do QA Lab no LinkedIn", async ({ page }) => {
  await page.goto("/explorar");
  const cta = page.getByRole("link", { name: /Seguir QA Lab no LinkedIn/ });
  await expect(cta).toHaveAttribute("href", "https://www.linkedin.com/company/qa-lab-oficial/");
  await expect(cta).toHaveAttribute("target", "_blank");
});
