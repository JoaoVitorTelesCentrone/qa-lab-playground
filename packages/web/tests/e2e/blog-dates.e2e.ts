import { expect, test } from "@playwright/test";
test.use({ locale: "en-US" });

test("@smoke cards, artigo e home mostram a data editorial", async ({ page }) => {
  await page.goto("/blog/artigos");
  const card = page.locator('.qa-editorial-story-card[href="/blog/the-three-faces-of-qa-2027"]');
  await expect(card.locator(".qa-editorial-story-card-top")).toContainText("07 Dec 2026");

  await page.goto("/blog/the-three-faces-of-qa-2027");
  await expect(page.locator('time[datetime="2026-12-07"]')).toContainText("December 7, 2026");

  await page.goto("/");
  const latest = page.locator('a[href="/blog/the-three-faces-of-qa-2027"]').first();
  await expect(latest).toContainText("The Three Faces of QA: What to Expect in 2027");
  await expect(latest).toContainText("December 7, 2026");
});
