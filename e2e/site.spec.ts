import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";
const firstSlug = "umbral-cromatico";
const firstTitle = "Umbral cromático";
const secondSlug = "marea-de-silencio";
const secondTitle = "Marea de silencio";

async function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );
  expect(serious).toEqual([]);
}

test("loads the gallery without browser errors", async ({ page }) => {
  const errors = await collectErrors(page);
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "Portales que también existen en el servidor" }),
  ).toBeVisible();
  await expect(page.locator("[data-testid^=photo-card-]")).toHaveCount(6);
  expect(errors).toEqual([]);
});

test("opens an intercepted modal, navigates between pieces and closes back to the gallery", async ({
  page,
}) => {
  const errors = await collectErrors(page);
  await page.goto("/");

  const firstCard = page.getByTestId(`photo-card-${firstSlug}`);
  await firstCard.click();

  const dialog = page.getByRole("dialog", { name: firstTitle });
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`/photos/${firstSlug}$`));
  await expect(page.locator("#galeria")).toBeAttached();

  const overflow = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
  expect(overflow).toBe("hidden");

  const focusInside = await page.evaluate(() => {
    const openDialog = document.querySelector("dialog[open]");
    return Boolean(
      openDialog && document.activeElement && openDialog.contains(document.activeElement),
    );
  });
  expect(focusInside).toBe(true);

  await dialog.getByRole("link", { name: new RegExp(secondTitle) }).click();
  await expect(page).toHaveURL(new RegExp(`/photos/${secondSlug}$`));
  const secondDialog = page.getByRole("dialog", { name: secondTitle });
  await expect(secondDialog).toBeVisible();
  await expect(secondDialog.getByRole("heading", { name: secondTitle })).toBeVisible();

  await page.getByRole("button", { name: "Cerrar vista rápida" }).click();
  await expect(page.getByRole("dialog", { name: secondTitle })).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
  await expect(firstCard).toBeFocused();
  expect(errors).toEqual([]);
});

test("closes the modal with Escape and restores focus to the card", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId(`photo-card-${firstSlug}`).click();
  await expect(page.getByRole("dialog", { name: firstTitle })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: firstTitle })).toBeHidden();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByTestId(`photo-card-${firstSlug}`)).toBeFocused();
});

test("serves a full server-rendered page on direct navigation", async ({ page }) => {
  const response = await page.request.get(`/photos/${firstSlug}`);
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain("<title>Umbral cromático · Portal Lab SSR</title>");
  expect(html).toContain("Un arco de luz que separa dos atmósferas");
  expect(html).toContain("Me gusta");
  expect(html).toContain("Serigrafía digital");

  await page.goto(`/photos/${firstSlug}`);
  await expect(page.getByRole("heading", { level: 1, name: firstTitle })).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveTitle(`Umbral cromático · Portal Lab SSR`);

  const like = page.getByRole("button", { name: "Me gusta" });
  await expect(like).toHaveAttribute("aria-pressed", "false");
  await like.click();
  await expect(like).toHaveAttribute("aria-pressed", "true");
});

test("falls back to the full page when JavaScript is disabled", async ({ browser }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto("/");
  await page.getByTestId(`photo-card-${firstSlug}`).click();

  await expect(page).toHaveURL(new RegExp(`/photos/${firstSlug}$`));
  await expect(page.getByRole("heading", { level: 1, name: firstTitle })).toBeVisible();
  await expect(page.getByText("Serigrafía digital")).toBeVisible();

  await context.close();
});

test("returns 404 for an unknown piece", async ({ page }) => {
  const response = await page.goto("/photos/pieza-inexistente");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Pieza no encontrada" })).toBeVisible();
});

test("has no serious accessibility violations on home, modal and full page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expectNoSeriousAxeViolations(page);

  await page.getByTestId(`photo-card-${firstSlug}`).click();
  await expect(page.getByRole("dialog", { name: firstTitle })).toBeVisible();
  await expectNoSeriousAxeViolations(page);

  await page.goto(`/photos/${firstSlug}`);
  await expect(page.getByRole("heading", { level: 1, name: firstTitle })).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test("does not overflow horizontally on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const checkOverflow = async () => {
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  };

  await checkOverflow();

  await page.getByTestId(`photo-card-${firstSlug}`).click();
  await expect(page.getByRole("dialog", { name: firstTitle })).toBeVisible();
  await checkOverflow();

  await page.keyboard.press("Escape");
  await page.goto(`/photos/${firstSlug}`);
  await expect(page.getByRole("heading", { level: 1, name: firstTitle })).toBeVisible();
  await checkOverflow();
});
