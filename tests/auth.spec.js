import { test, expect } from "@playwright/test";
import { email, pass, wrongEmail, wrongPass } from "../user.js";

test.describe("Netology.ru Authorization Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://netology.ru/?modal=sign_in');
    await expect(page.getByText("Вход в личный кабинет")).toBeVisible();    
  });

  test("Successful authorization with valid user", async ({
    page,
  }) => {
    await page.getByRole("textbox", { name: "Email" }).fill(email);
    await page.getByRole("textbox", { name: "Пароль" }).fill(pass);
    await page.getByTestId("login-submit-btn").click();
    
    await expect(page).toHaveURL(/profile/);
    await expect(
      page.getByRole("heading", { name: "Моё обучение" })
    ).toBeVisible();
  });

    test("Fail authorization with invalid email", async ({
    page,
  }) => {
    await page.getByRole("textbox", { name: "Email" }).fill(wrongEmail);
    await page.getByRole("textbox", { name: "Пароль" }).fill(pass);
    await page.getByTestId("login-submit-btn").click();
    
    await expect(page.getByTestId("login-error-hint")).toHaveText(
      "Вы ввели неправильно логин или пароль."
    ); 
  });

      test("Fail authorization with invalid pass", async ({
    page,
  }) => {
    await page.getByRole("textbox", { name: "Email" }).fill(email);
    await page.getByRole("textbox", { name: "Пароль" }).fill(wrongPass);
    await page.getByTestId("login-submit-btn").click();
    
    await expect(page.getByTestId("login-error-hint")).toHaveText(
      "Вы ввели неправильно логин или пароль."
    ); 
  });
});