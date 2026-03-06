import { test, devices } from "@playwright/test";

// test.use({ ...devices["iPad Air 5"] });

test("test", async ({ page }) => {
  await page.goto("https://webdriveruniversity.com/");
  const page1Promise = page.waitForEvent("popup");
  await page.getByRole("link", { name: "CONTACT US Contact Us Form" }).click();
  const page1 = await page1Promise;
  await page1.getByRole("textbox", { name: "First Name" }).click();
  await page1.getByRole("textbox", { name: "First Name" }).fill("Hanumant");
  await page1.getByRole("textbox", { name: "Last Name" }).click();
  await page1.getByRole("textbox", { name: "Last Name" }).fill("bhojane");
  await page1.getByRole("textbox", { name: "Email Address" }).click();
  await page1
    .getByRole("textbox", { name: "Email Address" })
    .fill("bhanumant@gmail.com");
  await page1.getByRole("textbox", { name: "Comments" }).click();
  await page1
    .getByRole("textbox", { name: "Comments" })
    .fill("Playwright Practice");
  await page1.getByRole("button", { name: "SUBMIT" }).click();
  await page1
    .getByRole("heading", { name: "Thank You for your Message!" })
    .click();
});
