import { test, expect } from "@playwright/test";
import path from "path";
import { pathToFileURL } from "url";

const page_url = pathToFileURL(path.resolve("index.html")).href;

test("counts clicks and resets", async ({ page }) => {
  await page.goto(page_url);
  const count = page.getByTestId("count");

  await page.getByRole("button", { name: "Add one" }).click();
  await page.getByRole("button", { name: "Add one" }).click();
  await expect(count).toHaveText("2");

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(count).toHaveText("0");
});
