import { expect, test } from "@playwright/test";
import { labsEnabled, mentorshipEnabled } from "./helpers/features";

// Com FEATURE_MENTORSHIP desligada, a mentoria, os planos e o checkout somem da
// experiência pública: páginas e APIs respondem 404. Código e tabelas ficam.
test.describe("mentoria desligada", () => {
  test.skip(mentorshipEnabled, "Só vale com FEATURE_MENTORSHIP desligada.");

  for (const path of ["/mentoria/lista-de-interesse", "/mentoria/inscricao", "/mentoria/app", "/planos", "/cursos", "/portfolio/qualquer/mentoria/abc"]) {
    test(`@smoke ${path} responde 404`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
    });
  }

  test("@smoke APIs de mentoria e cobrança respondem 404", async ({ request }) => {
    for (const [method, path] of [
      ["post", "/api/v1/mentorship/applications"],
      ["post", "/api/v1/mentorship/checkout"],
      ["post", "/api/billing/mercado-pago/checkout"],
      ["get", "/api/cron/mentorship-emails"],
    ] as const) {
      const response = await request[method](path, method === "post" ? { data: {} } : undefined);
      expect(response.status(), path).toBe(404);
    }
  });

  test("@smoke bancadas de prática sob /mentoria continuam abertas", async ({ page }) => {
    for (const path of ["/mentoria/labs/oraculo", "/mentoria/performance"]) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(labsEnabled ? 200 : 404);
    }
  });

  test("@smoke /mentoria apresenta o pré-lançamento e quem conduz", async ({ page }) => {
    const response = await page.goto("/mentoria");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: /O que diferencia é você/ })).toBeVisible();
    await expect(page.getByRole("heading", { level: 3, name: "João Centrone" })).toBeVisible();
    await expect(page.getByText("Mentor", { exact: true })).toHaveCount(2);
    await expect(page.getByRole("heading", { level: 3, name: "Gustavo Alves" })).toBeVisible();
  });

  test("@smoke home, artigo e guia convidam para a mentoria", async ({ page }) => {
    for (const path of ["/", "/blog/the-three-faces-of-qa-2027", "/ferramentas/playwright"]) {
      await page.goto(path);
      await expect(page.locator("main").getByRole("link", { name: "Conhecer a mentoria" }), path).toHaveAttribute("href", "/mentoria");
    }
  });

  test("@smoke navegação leva à mentoria, mas não oferece planos", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.getByRole("navigation", { name: "Navegação principal" }).first().getByRole("link", { name: "Mentoria", exact: true })).toHaveAttribute("href", "/mentoria");
    await expect(page.locator('a[href="/planos"]')).toHaveCount(0);
  });
});
