import { expect, test } from "@playwright/test";

test("@smoke home e artigo convidam para o desafio semanal", async ({ page }) => {
  for (const path of ["/", "/blog/the-three-faces-of-qa-2027"]) {
    await page.goto(path);
    await expect(page.locator("main").getByRole("link", { name: "Quero o desafio" }), path).toHaveAttribute("href", "/desafio-da-semana");
  }
});

test("@smoke a página do desafio abre com os Labs desligados", async ({ page }) => {
  expect((await page.goto("/desafio-da-semana"))?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Um desafio de QA por semana" })).toBeVisible();
});

test("@smoke a loja tem os 3 bugs do desafio 1 e fica fora do Google", async ({ page }) => {
  expect((await page.goto("/desafio-da-semana/loja"))?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const add = (name: string) => page.getByRole("button", { name: `Adicionar ${name}` }).click();

  // Bug 1: R$ 100 cravados deveriam ter frete grátis.
  await add("Ampulheta");
  await add("Ampulheta");
  await add("Termômetro");
  await expect(page.getByTestId("produtos")).toHaveText(/100,00/);
  await expect(page.getByTestId("frete")).toHaveText(/15,00/);

  // Bug 2: o desconto não acompanha o carrinho.
  await page.getByLabel("Cupom").fill("QA10");
  await page.getByRole("button", { name: "Aplicar" }).click();
  await expect(page.getByTestId("desconto")).toHaveText(/10,00/);
  await add("Microscópio");
  await expect(page.getByTestId("produtos")).toHaveText(/180,00/);
  await expect(page.getByTestId("desconto")).toHaveText(/10,00/);

  // Bug 3: o botão para em 5, o campo não.
  for (let i = 0; i < 4; i += 1) await page.getByRole("button", { name: "Aumentar Microscópio" }).click();
  await expect(page.getByRole("button", { name: "Aumentar Microscópio" })).toBeDisabled();
  await page.getByLabel("Quantidade de Microscópio").fill("6");
  await expect(page.getByTestId("produtos")).toHaveText(/580,00/);
});
