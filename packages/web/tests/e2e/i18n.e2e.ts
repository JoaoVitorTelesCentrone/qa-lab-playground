import { expect, test } from "@playwright/test";

test.describe("English browser", () => {
  test.use({ locale: "en-US" });
  test("@smoke English is rendered on the server and includes the full guide", async ({ page }) => {
  const response = await page.goto("/ferramentas/playwright");
  expect(await response!.text()).toContain('lang="en-US"');
  await expect(page.getByRole("heading", { name: "What to study first" })).toBeVisible();
  await expect(page).toHaveTitle(/documentation, courses and videos/);
  await expect(page.locator("main")).toContainText("Role- and text-based locators");
});

});

test("@smoke language choice persists across navigation and reloads", async ({ page }) => {
  await page.goto("/explorar?q=playwright");
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Find. Read. Question. Apply.");
  await expect(page).toHaveURL(/q=playwright/);
  await page.goto("/sobre");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Who makes QA Lab");
  await page.reload();
  await expect(page.getByRole("button", { name: "English" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Português" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Quem faz o QA Lab");
});

test("@smoke mobile menu and language selector remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "English" }).click();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog")).toContainText("Library");
  await page.getByRole("button", { name: "Close", exact: true }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("@smoke article follows the global language selection", async ({ page }) => {
  await page.goto("/blog/the-three-faces-of-qa-2027");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("As três faces de QA: o que esperar de 2027");
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Three Faces of QA: What to Expect in 2027");
  await expect(page.locator(".qa-article-body")).toContainText("It's the ability to ask better questions.");
  await expect(page.getByTestId("author-byline")).toContainText("João Centrone");
  await expect(page.getByTestId("author-byline")).not.toContainText("Gustavo");
});

test("@smoke saved notes survive language changes without being translated", async ({ page }) => {
  await page.goto("/explorar/analisar?item=ferramenta%3Aplaywright");
  const question = page.getByRole("textbox", { name: "Pergunta de análise" });
  await question.fill("Pergunta");
  await page.getByRole("button", { name: "Salvar neste navegador" }).click();
  await expect(page.getByRole("status")).toContainText("Análise salva");
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.getByRole("textbox", { name: "Analysis question" })).toHaveValue("Pergunta");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export Markdown" }).click();
  const artifact = await download;
  const stream = await artifact.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  expect(Buffer.concat(chunks).toString("utf8")).toContain("## Question\nPergunta");
});

test("@smoke filtered library counts and descriptions are fully translated", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "qa-lab-locale", value: "en", url: baseURL! }]);
  await page.goto("/biblioteca?q=flaky&tema=automacao");
  await expect(page.getByTestId("library-count")).toContainText(/references? found for “flaky” about automated testing/);
  await expect(page.getByTestId("library-count")).not.toContainText("referência");
});

test("@smoke language buttons stay visible at every width", async ({ page }) => {
  for (const width of [320, 360, 390, 640, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/ferramentas");
    for (const name of ["Português", "English"]) await expect(page.getByRole("button", { name }), `${name} em ${width}px`).toBeInViewport({ ratio: 1 });
    const fits = await page.getByRole("banner").evaluate((header) => [...header.querySelectorAll("a, button")].every((el) => el.getBoundingClientRect().right <= window.innerWidth));
    expect(fits, `cabeçalho cabe em ${width}px`).toBe(true);
  }
});

test("@smoke blog home shows the language buttons on small and large screens", async ({ page }) => {
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/blog");
    for (const name of ["Português", "English"]) await expect(page.getByRole("button", { name }), `${name} em ${width}px`).toBeInViewport({ ratio: 1 });
  }
});

test("@smoke home has no horizontal scroll and keeps the hero title", async ({ page }) => {
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "Qualidade de software, do teste ao processo." })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `rolagem lateral em ${width}px`).toBe(true);
  }
});
