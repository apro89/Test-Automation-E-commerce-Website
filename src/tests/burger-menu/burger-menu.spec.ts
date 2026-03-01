import { testWithAuth, expect } from "../../fixtures/base.fixture";
import { PageTitles, MenuItems } from "../../constants/texts";
import { Urls } from "../../constants/urls";
import type { InventoryPage } from "../../pages/InventoryPage";
import type { LoginPage } from "../../pages/LoginPage";

testWithAuth.describe("Burger Menu", () => {
  testWithAuth("should open and close burger menu", async ({
    pages,
    burgerMenu,
  }) => {
    await burgerMenu.open();
    await expect(burgerMenu.allItemsLink).toBeVisible();
    await expect(burgerMenu.aboutLink).toBeVisible();
    await expect(burgerMenu.logoutLink).toBeVisible();
    await expect(burgerMenu.resetAppStateLink).toBeVisible();
    await burgerMenu.close();
    await expect(burgerMenu.openButton).toBeVisible();
  });

  testWithAuth("should navigate to All Items from burger menu", async ({
    pages,
    burgerMenu,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await burgerMenu.open();
    await burgerMenu.clickAllItems();
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
  });

  testWithAuth("should open About link and navigate to saucelabs.com", async ({
    page,
    burgerMenu,
  }) => {
    await burgerMenu.open();
    await Promise.all([
      page.waitForURL(Urls.SAUCELABS),
      burgerMenu.aboutLink.click(),
    ]);
    await expect(page).toHaveURL(Urls.SAUCELABS);
  });

  testWithAuth("should logout and redirect to login", async ({
    page,
    pages,
    burgerMenu,
  }) => {
    const loginPage = pages.create("login") as LoginPage;
    await burgerMenu.open();
    await burgerMenu.clickLogout();
    await expect(page).toHaveURL(Urls.SAUCEDEMO);
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });
});
