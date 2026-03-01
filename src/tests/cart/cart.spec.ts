import { testWithAuth, expect } from "../../fixtures/base.fixture";
import {
  PageTitles,
  ProductNames,
  Buttons,
  CartProductDetails,
  CheckoutComplete,
} from "../../constants/texts";
import { Urls } from "../../constants/urls";
import { checkoutFormData } from "../../data/checkout";
import type { InventoryPage } from "../../pages/InventoryPage";
import type { CartPage } from "../../pages/CartPage";
import type { CheckoutStepOnePage } from "../../pages/CheckoutStepOnePage";
import type { CheckoutStepTwoPage } from "../../pages/CheckoutStepTwoPage";
import type { CheckoutCompletePage } from "../../pages/CheckoutCompletePage";

testWithAuth.describe("Add to cart", () => {
  testWithAuth("should add one item to cart and show badge count", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BACKPACK);
    const badgeCount = await inventoryPage.getCartBadgeCount();
    expect(badgeCount).toBe(1);
  });

  testWithAuth("should add multiple items and update badge", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BACKPACK);
    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BIKE_LIGHT);
    const badgeCount = await inventoryPage.getCartBadgeCount();
    expect(badgeCount).toBe(2);
  });

  testWithAuth("should remove item from cart and update badge", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BACKPACK);
    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BIKE_LIGHT);
    await inventoryPage.removeItemFromCart(ProductNames.SAUCE_LABS_BACKPACK);
    const badgeCount = await inventoryPage.getCartBadgeCount();
    expect(badgeCount).toBe(1);
  });

  testWithAuth("should display added items in cart page", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    const cartPage = pages.create("cart") as CartPage;
    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BACKPACK);
    await inventoryPage.goToCart();
    await expect(cartPage.title).toHaveText(PageTitles.YOUR_CART);
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);
    await expect(cartPage.checkoutButton).toBeVisible();
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.continueShoppingButton).toHaveText(
      Buttons.CONTINUE_SHOPPING
    );
    await expect(cartPage.firstItemRemoveButton).toBeVisible();
    await expect(cartPage.firstItemRemoveButton).toHaveText(Buttons.REMOVE);
    await expect(cartPage.firstItemQuantity).toHaveText("1");
    await expect(cartPage.firstItemNameLink).toBeVisible();
    await expect(cartPage.firstItemNameLink).toHaveText(
      ProductNames.SAUCE_LABS_BACKPACK
    );
    await expect(cartPage.firstItemNameLink).toHaveAttribute("href", "#");
    await expect(cartPage.firstItemDescription).toHaveText(
      CartProductDetails.SAUCE_LABS_BACKPACK_DESC
    );
    await expect(cartPage.firstItemPrice).toContainText(
      CartProductDetails.SAUCE_LABS_BACKPACK_PRICE
    );
    await expect(cartPage.firstItemPrice).toContainText(
      CartProductDetails.CURRENCY_SYMBOL
    );
  });
});
