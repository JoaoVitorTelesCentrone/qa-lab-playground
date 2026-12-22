import { expect, test } from "@playwright/test";

test("@smoke índice contém apenas o artigo enviado", async ({ page }) => {
  await page.goto("/blog/artigos");
  const cards = page.locator(".qa-editorial-story-card");
  await expect(cards).toHaveCount(1);
  await expect(cards).toHaveAttribute("href", "/blog/the-three-faces-of-qa-2027");
});

test("@smoke artigos anteriores retornam 404", async ({ page }) => {
  for (const slug of ["qa-antes-de-executar-testes", "gargalo-do-teste-qa-de-bombeiro-a-parceiro-estrategico", "modo-bugado", "modo-bugado/en"]) {
    expect((await page.goto(`/blog/${slug}`))?.status()).toBe(404);
  }
});
