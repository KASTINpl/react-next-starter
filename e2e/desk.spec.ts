import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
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
test("opens a sample from the project guide", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "React Next Starter.",
  );
  await page.getByRole("link", { name: "Run it locally" }).click();
  await expect(page).toHaveURL(/#setup$/);
  await page.getByRole("link", { name: "Plum & clay" }).click();
  await expect(page).toHaveURL(/\/desk\?/);
  await expect(page.getByLabel("Text color")).toHaveValue("#512942");
});
