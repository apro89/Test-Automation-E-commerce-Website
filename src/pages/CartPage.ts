import { type Locator, type Page } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  /** First cart item container */
  readonly firstCartItem: Locator;
  readonly firstItemQuantity: Locator;
  readonly firstItemNameLink: Locator;
  readonly firstItemDescription: Locator;
  readonly firstItemPrice: Locator;
  readonly firstItemRemoveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.firstCartItem = this.cartItems.first();
    this.firstItemQuantity = this.firstCartItem.locator(".cart_quantity");
    this.firstItemNameLink = this.firstCartItem.getByRole("link").first();
    this.firstItemDescription = this.firstCartItem.locator(".inventory_item_desc");
    this.firstItemPrice = this.firstCartItem.locator(".inventory_item_price");
    this.firstItemRemoveButton = this.firstCartItem.getByRole("button", {
      name: "Remove",
    });
  }

  async goto() {
    await this.page.goto("/cart.html");
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async removeItem(itemName: string) {
    const item = this.cartItems.filter({ hasText: itemName });
    await item.getByRole("button", { name: "Remove" }).click();
  }

  getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }
}
