import { expect, test } from "@playwright/test";
test.use({ locale: "en-US" });
const slug = "the-three-faces-of-qa-2027";

test("@smoke artigo enviado renderiza completo com autoria exclusiva", async ({ page }) => {
  await page.goto(`/blog/${slug}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Three Faces of QA: What to Expect in 2027");
  await expect(page.getByTestId("reading-time")).toContainText(/\d+ min read/);
  await expect(page.locator("main")).toHaveAttribute("lang", "en");
  await expect(page.getByTestId("author-byline")).toContainText("João Centrone");
  await expect(page.getByTestId("author-byline")).not.toContainText("Gustavo");
  await expect(page.locator(".qa-article-body table")).toBeVisible();
  await expect(page.locator(".qa-article-body")).toContainText("Three faces. One purpose: quality.");
  await expect(page.locator(".qa-article-body")).not.toContainText("EDITORIAL");
  const schema = JSON.parse(await page.locator('main script[type="application/ld+json"]').textContent() ?? "{}");
  expect(schema.author.map((person: { name: string }) => person.name)).toEqual(["João Centrone"]);
});

test("@smoke idioma principal usa URL canônica", async ({ page }) => {
  await page.goto(`/blog/${slug}/pt`);
  await expect(page).toHaveURL(new RegExp(`/blog/${slug}$`));
  await page.goto(`/blog/${slug}/en`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Three Faces of QA: What to Expect in 2027");
  await page.getByRole("combobox", { name: "Site language" }).selectOption("pt");
  await expect(page).toHaveURL(new RegExp(`/blog/${slug}$`));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("As três faces de QA: o que esperar de 2027");
  expect((await page.goto(`/blog/${slug}/es`))?.status()).toBe(404);
});
