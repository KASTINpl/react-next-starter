import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("shows a static specimen and still changes the template", async ({
    page,
  }) => {
    await page.goto("/#templates");
    await expect(page.locator(".previewPanel noscript p")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Menu", exact: true }),
    ).toBeHidden();
    await page.getByRole("button", { name: /^Studio/ }).click();
    await expect(page.locator("html")).toHaveAttribute(
      "data-template",
      "studio",
    );
  });
  test("checks and shares a pair", async ({ page }) => {
    await page.goto("/desk");
    await page.getByLabel("Text color").fill("000");
    await page.getByLabel("Background color").fill("#fff");
    await page.getByRole("button", { name: "Check contrast" }).click();
    await expect(page.getByTestId("ratio")).toHaveText("21.00 : 1");
    await page.reload();
    await expect(page.getByLabel("Text color")).toHaveValue("#000000");
    await page.getByRole("link", { name: "Mist & slate" }).click();
    await expect(page.getByText("Fail", { exact: true }).first()).toBeVisible();
    await page.goBack();
    await expect(page.getByTestId("ratio")).toHaveText("21.00 : 1");
  });
});
test("recovers from an invalid shared link", async ({ page }) => {
  await page.goto("/?ink=00&ink=fff");
  await expect(
    page.getByRole("alert").filter({ hasText: "invalid color" }),
  ).toBeVisible();
  await expect(page.getByTestId("ratio")).toHaveCount(0);
  await page.getByRole("link", { name: "Ink & citron" }).click();
  await expect(page.getByRole("table")).toBeVisible();
});
test("supports keyboard navigation and accessible defaults", async ({
  page,
}) => {
  await page.goto("/desk");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Text color")).toBeFocused();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});
test("returns a real 404 with a way home", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: "Return to the desk" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Contrast desk.",
  );
});
test("links to the template, local setup and example app", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "React Next Starter.",
  );
  await expect(
    page.getByRole("link", { name: "Use this template" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/KASTINpl/react-next-starter/generate",
  );
  await page.getByRole("link", { name: "Run it locally" }).click();
  await expect(page).toHaveURL(/#setup$/);
  await expect(
    page.getByRole("region", { name: "Run it locally" }),
  ).toContainText("npm run dev");
  await page.getByRole("link", { name: "Example app" }).click();
  await page.getByRole("link", { name: "Plum & clay" }).click();
  await expect(page).toHaveURL(/\/desk\?/);
  await expect(page.getByLabel("Text color")).toHaveValue("#512942");
});

test("switches site templates and uses the live controls", async ({ page }) => {
  await page.goto("/#templates");
  const theme = page.locator("html");
  await expect(theme).toHaveAttribute("data-template", "apple");
  await page.getByRole("button", { name: /^Editorial/ }).click();
  await expect(theme).toHaveAttribute("data-template", "editorial");
  await page.reload();
  await expect(theme).toHaveAttribute("data-template", "editorial");
  const face = page.getByRole("combobox", { name: "Typeface" });
  await face.selectOption("Mono");
  const heading = page.getByRole("heading", { name: "Form & function." });
  await expect(heading).toHaveCSS("font-family", /monospace/);
  const slider = page.getByRole("slider", { name: /Type size/ });
  await slider.focus();
  await slider.press("End");
  await expect(heading).toHaveCSS("font-size", "72px");
  await page.getByRole("button", { name: "Type guide" }).click();
  await expect(page.getByText("Choosing a typeface")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByText("Choosing a typeface")).toBeHidden();
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.click();
  const drawer = page.getByRole("dialog", { name: "Preview menu" });
  await expect(drawer).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await drawer.getByRole("link", { name: "Libraries" }).click();
  await expect(drawer).toBeHidden();
  await expect(page).toHaveURL(/#libraries$/);
  const libraries = page.getByRole("region", { name: "Libraries" });
  await expect(libraries.getByRole("listitem")).toHaveCount(6);
  await expect(
    libraries.getByRole("link", { name: "TypeScript" }),
  ).toBeVisible();
  for (const card of await libraries.getByRole("listitem").all()) {
    await expect(card.getByRole("heading")).toHaveText(/v\d+$/);
  }
  await page.getByRole("button", { name: /^Studio/ }).click();
  await expect(theme).toHaveAttribute("data-template", "studio");
  await page.goto("/desk");
  await expect(theme).toHaveAttribute("data-template", "studio");
});

test("uses a fresh script nonce and a share image for each page", async ({
  page,
}) => {
  const seenNonces = new Set<string>();
  for (const path of ["/", "/desk", "/desk"]) {
    const response = await page.goto(path);
    const policy = await response?.headerValue("content-security-policy");
    const nonce = policy?.match(/'nonce-([^']+)'/)?.[1] ?? "";
    expect(nonce).toBeTruthy();
    expect(seenNonces.has(nonce)).toBe(false);
    seenNonces.add(nonce);
    expect(
      await page
        .locator("script[src]")
        .first()
        .evaluate((el) => (el as HTMLScriptElement).nonce),
    ).toBe(nonce);
    const image = await page
      .locator('meta[property="og:image"]')
      .getAttribute("content");
    expect(image).toMatch(/^https?:\/\/[^/]+\/opengraph-image(?:\?|$)/);
  }
});
