import { test, expect } from "../../fixtures/base.fixture";
import { users, PASSWORD, invalidCredentials } from "../../data/users";
import { PageTitles, AuthErrors } from "../../constants/texts";
import type { LoginPage } from "../../pages/LoginPage";
import type { InventoryPage } from "../../pages/InventoryPage";

test.describe("Authentication", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should login successfully with standard_user", async ({
    pages,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await loginPage.login(users.standard_user.username, PASSWORD);
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
  });

  test("should login successfully with problem_user", async ({
    pages,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await loginPage.login(users.problem_user.username, PASSWORD);
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
  });

  test("should login successfully with performance_glitch_user", async ({
    pages,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await loginPage.login(users.performance_glitch_user.username, PASSWORD);
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
  });

  test("should login successfully with error_user", async ({
    pages,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await loginPage.login(users.error_user.username, PASSWORD);
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
  });

  test("should login successfully with visual_user", async ({
    pages,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await loginPage.login(users.visual_user.username, PASSWORD);
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
  });

  test("should show error for locked_out_user", async ({ pages }) => {
    const loginPage = pages.create("login") as LoginPage;
    await loginPage.login(users.locked_out_user.username, PASSWORD);
    await expect(loginPage.errorMessage).toContainText(AuthErrors.LOCKED_OUT);
  });

  test("should show error for invalid credentials", async ({
    pages,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    await loginPage.login(invalidCredentials.username, invalidCredentials.password);
    await expect(loginPage.errorMessage).toContainText(
      AuthErrors.INVALID_CREDENTIALS
    );
  });

  test("should show error when username is required", async ({
    pages,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    await loginPage.passwordInput.fill(PASSWORD);
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage).toContainText(
      AuthErrors.REQUIRED_USERNAME
    );
  });

  test("should show error when password is required", async ({
    pages,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    await loginPage.usernameInput.fill(users.standard_user.username);
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage).toContainText(
      AuthErrors.REQUIRED_PASSWORD
    );
  });
});
