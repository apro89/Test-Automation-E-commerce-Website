import { type Locator, type Page } from "@playwright/test";

export class CheckoutStepTwoPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.subtotal = page.locator(".summary_subtotal_label");
    this.tax = page.locator(".summary_tax_label");
    this.total = page.locator(".summary_total_label");
  }

  async finish() {
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }
}
