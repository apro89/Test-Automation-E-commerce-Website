import type { Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutStepOnePage } from "../pages/CheckoutStepOnePage";
import { CheckoutStepTwoPage } from "../pages/CheckoutStepTwoPage";
import { CheckoutCompletePage } from "../pages/CheckoutCompletePage";

export type PageType =
  | "login"
  | "inventory"
  | "cart"
  | "checkout-step-one"
  | "checkout-step-two"
  | "checkout-complete";

/**
 * Factory for creating Page Object instances by type.
 * Use when you need a page dynamically (e.g. after navigation) without adding a new fixture.
 */
export class PageFactory {
  static create(page: Page, type: PageType) {
    switch (type) {
      case "login":
        return new LoginPage(page);
      case "inventory":
        return new InventoryPage(page);
      case "cart":
        return new CartPage(page);
      case "checkout-step-one":
        return new CheckoutStepOnePage(page);
      case "checkout-step-two":
        return new CheckoutStepTwoPage(page);
      case "checkout-complete":
        return new CheckoutCompletePage(page);
      default: {
        const _exhaustive: never = type;
        throw new Error(`Unknown page type: ${_exhaustive}`);
      }
    }
  }
}
