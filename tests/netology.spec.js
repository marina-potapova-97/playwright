import { test, expect } from "@playwright/test";
const { chromium } = require("playwright");
const { email, password } = require("../user");

test("Successful validation", async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("https://netology.ru");
  await page.getByRole("link", { name: "Войти" }).click();
  await page
    .locator("div")
    .filter({ hasText: /^Другие способы входа$/ })
    .first()
    .click();
  await page.getByText("Войти по почте").click();
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Пароль" }).fill(password);
  await page.getByTestId("login-submit-btn").click();
  await expect(
    page
      .locator('[data-testid="advanced-iframe"]')
      .contentFrame()
      .getByRole("link", { name: "Yandex SmartCaptcha" }),
  ).toBeVisible();
});
test("Unsuccessful validation", async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("https://netology.ru");
  await page.getByRole("link", { name: "Войти" }).click();
  await page
    .locator("div")
    .filter({ hasText: /^Другие способы входа$/ })
    .first()
    .click();
  await page.getByText("Войти по почте").click();
  await page.getByRole("textbox", { name: "Email" }).fill("123");
  await page.getByRole("textbox", { name: "Пароль" }).fill("123");
  await expect(page.getByText("Неверный email")).toBeVisible();
});
