import { type Locator, type Page } from "@playwright/test";

const SELECTORS = {
  openButton: "#react-burger-menu-btn",
  closeButton: "#react-burger-cross-btn",
  allItems: "#inventory_sidebar_link",
  about: "#about_sidebar_link",
  logout: "#logout_sidebar_link",
  resetAppState: "#reset_sidebar_link",
} as const;

export class BurgerMenu {
  readonly page: Page;
  readonly openButton: Locator;
  readonly closeButton: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.openButton = page.locator(SELECTORS.openButton);
    this.closeButton = page.locator(SELECTORS.closeButton);
    this.allItemsLink = page.locator(SELECTORS.allItems);
    this.aboutLink = page.locator(SELECTORS.about);
    this.logoutLink = page.locator(SELECTORS.logout);
    this.resetAppStateLink = page.locator(SELECTORS.resetAppState);
  }

  async open() {
    await this.openButton.click();
    await this.closeButton.waitFor({ state: "visible" });
  }

  async close() {
    await this.closeButton.click();
    await this.openButton.waitFor({ state: "visible" });
  }

  async clickAllItems() {
    await this.allItemsLink.click();
  }

  async clickAbout() {
    await this.aboutLink.click();
  }

  async clickLogout() {
    await this.logoutLink.click();
  }

  async clickResetAppState() {
    await this.resetAppStateLink.click();
  }
}
