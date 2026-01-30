const { test, expect } = require("@playwright/test");

test.describe("Singlish to Sinhala Translator Tests", () => {
  test("Pos_Fun_0001 - Simple sentence conversion", async ({ page }) => {
    // 1. Open the website
    await page.goto("https://www.swifttranslator.com/");

    // 2. Locate Singlish input textbox
    const singlishInput = page.getByRole("textbox").first();

    // 3. Enter Singlish text
    await singlishInput.fill("mama gedhara yanavaa");

    // 4. Locate Sinhala output textbox
    const sinhalaOutput = page.getByRole("textbox").nth(1);

    // 5. Wait for output to appear
    await expect(sinhalaOutput).not.toHaveValue("", { timeout: 10000 });

    // 6. Validate output (example expected text - check if value contains the text)
    const outputValue = await sinhalaOutput.inputValue();
    expect(outputValue).toContain("ගෙදර");
  });

  test("Neg_Fun_0001 - Joined words cause incorrect conversion", async ({
    page,
  }) => {
    await page.goto("https://www.swifttranslator.com/");

    const singlishInput = page.getByRole("textbox").first();
    await singlishInput.fill("mamagedharayanavaa");

    const sinhalaOutput = page.getByRole("textbox").nth(1);
    await expect(sinhalaOutput).not.toHaveValue("", { timeout: 10000 });

    // Negative test: output is inaccurate / unclear
    const outputValue = await sinhalaOutput.inputValue();
    expect(outputValue).not.toContain("මම ගෙදර යනවා");
  });

  test("Pos_UI_0001 - Real-time output update", async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/");

    const singlishInput = page.getByRole("textbox").first();
    const sinhalaOutput = page.getByRole("textbox").nth(1);

    await singlishInput.pressSequentially("mama", { delay: 100 });

    // Check output updates while typing
    await expect(sinhalaOutput).not.toHaveValue("", { timeout: 10000 });
  });
});
