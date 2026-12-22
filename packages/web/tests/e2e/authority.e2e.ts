import { expect, test } from "@playwright/test";
import { labsEnabled } from "./helpers/features";

// Elementos de autoridade: quem construiu o QA Lab aparece em todo Lab e post.
test("@smoke Lab mostra a byline do autor e o botão de compartilhar", async ({ page }) => {
  test.skip(!labsEnabled, "Labs desativados neste ambiente.");
  await page.goto("/labs/101");
  const byline = page.getByTestId("author-byline");
  await expect(byline).toContainText("Feito por");
  await expect(byline).toContainText("João Centrone e Gustavo Alves");
  await expect(byline).toHaveAttribute("href", "/sobre");
  await expect(page.getByRole("link", { name: /Compartilhar no LinkedIn/ })).toHaveAttribute("href", /linkedin\.com\/sharing\/share-offsite\/\?url=.*%2Flabs%2F101/);
});

test("@smoke post do blog é assinado pelo autor", async ({ page }) => {
  await page.goto("/blog/artigos");
  const firstPost = page.locator('a[href^="/blog/"]').first();
  const href = await firstPost.getAttribute("href");
  await page.goto(href!);
  await expect(page.getByTestId("author-byline")).toContainText("João Centrone");
  await expect(page.getByRole("link", { name: /Compartilhar no LinkedIn/ })).toBeVisible();
});

test("@smoke /sobre apresenta os autores, projetos e links do QA Lab", async ({ page }) => {
  await page.goto("/sobre");
  await expect(page.getByRole("heading", { level: 1, name: "Quem faz o QA Lab" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "João Centrone" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "Gustavo Alves" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Do playground à biblioteca" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Com o que a gente trabalha" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "O que a gente construiu" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "QA Lab Playground" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Vamos conversar" })).toBeVisible();
  // O footer tem outro link "LinkedIn" (página da empresa): olhar só os perfis de cada pessoa.
  const joao = page.getByRole("navigation", { name: "Perfis de João Centrone" });
  await expect(joao.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/joao-centrone");
  await expect(joao.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", /^https:\/\/github\.com\//);
  const gustavo = page.getByRole("navigation", { name: "Perfis de Gustavo Alves" });
  await expect(gustavo.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/gustavo-alves-83b621243/");
  const authors = page.getByTestId("project-authors");
  await expect(authors.getByRole("link", { name: "Gustavo Alves" })).toHaveAttribute("href", "https://www.linkedin.com/in/gustavo-alves-83b621243/");
  await expect(page.getByRole("link", { name: "QA Lab no LinkedIn", exact: true })).toHaveAttribute("href", "https://www.linkedin.com/company/qa-lab-oficial/");
  const jsonLd = await page.locator('script[type="application/ld+json"]').evaluate((element) => element.textContent);
  expect(jsonLd).toContain('"@type":"AboutPage"');
});
