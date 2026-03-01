import { type Locator, type Page } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortSelect = page.locator("select.product_sort_container");
  }

  async addItemToCart(itemName: string) {
    const item = this.inventoryItems.filter({ hasText: itemName });
    await item.getByRole("button", { name: "Add to cart" }).click();
  }

  async removeItemFromCart(itemName: string) {
    const item = this.inventoryItems.filter({ hasText: itemName });
    await item.getByRole("button", { name: "Remove" }).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async selectSort(optionLabel: string) {
    await this.sortSelect.selectOption({ label: optionLabel });
  }

  async getProductNames(): Promise<string[]> {
    const names = await this.inventoryItems
      .locator(".inventory_item_name")
      .allTextContents();
    return names.map((s) => s.trim());
  }

  /** Returns product prices as numbers (e.g. 29.99) in current DOM order */
  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.inventoryItems
      .locator(".inventory_item_price")
      .allTextContents();
    return priceTexts.map((s) => parseFloat(s.replace(/[^0-9.]/g, "") || "0"));
  }

  async getCartBadgeCount(): Promise<number> {
    const text = await this.cartBadge.textContent();
    return text ? parseInt(text, 10) : 0;
  }
}
