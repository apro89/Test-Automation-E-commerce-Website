import { test as base } from "@playwright/test";
import type { PageType } from "../factories/PageFactory";
import { PageFactory } from "../factories/PageFactory";
import type { LoginPage } from "../pages/LoginPage";
import { BurgerMenu } from "../components/BurgerMenu";
import { standardUser } from "../data/users";

type PageFixtures = {
  burgerMenu: BurgerMenu;
  /** Creates Page Object by type. Use `pages.create("login")`, etc. (named "pages" to avoid clashing with Playwright's built-in `page`). */
  pages: {
    create: (type: PageType) => ReturnType<typeof PageFactory.create>;
  };
};

export const test = base.extend<PageFixtures>({
  burgerMenu: async ({ page }, use) => {
    await use(new BurgerMenu(page));
  },
  pages: async ({ page }, use) => {
    await use({
      create: (type: PageType) => PageFactory.create(page, type),
    });
  },
});

/** Fixture: page with user already logged in (standard_user) on Products page */
export const testWithAuth = test.extend({
  page: async ({ page }, use) => {
    const loginPage = PageFactory.create(page, "login") as LoginPage;
    await loginPage.goto();
    await loginPage.login(standardUser.username, standardUser.password);
    await use(page);
  },
});

export { expect } from "@playwright/test";
