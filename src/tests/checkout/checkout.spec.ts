import { testWithAuth, expect } from "../../fixtures/base.fixture";
import {
  PageTitles,
  CheckoutComplete,
  ProductNames,
  Buttons,
} from "../../constants/texts";
import { Urls } from "../../constants/urls";
import { checkoutFormData } from "../../data/checkout";
import type { InventoryPage } from "../../pages/InventoryPage";
import type { CartPage } from "../../pages/CartPage";
import type { CheckoutStepOnePage } from "../../pages/CheckoutStepOnePage";
import type { CheckoutStepTwoPage } from "../../pages/CheckoutStepTwoPage";
import type { CheckoutCompletePage } from "../../pages/CheckoutCompletePage";

testWithAuth.describe("Checkout", () => {
  testWithAuth("should complete full checkout flow with fixed form data", async ({
    pages,
    page,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    const cartPage = pages.create("cart") as CartPage;
    const checkoutStepOnePage = pages.create(
      "checkout-step-one"
    ) as CheckoutStepOnePage;
    const checkoutStepTwoPage = pages.create(
      "checkout-step-two"
    ) as CheckoutStepTwoPage;
    const checkoutCompletePage = pages.create(
      "checkout-complete"
    ) as CheckoutCompletePage;

    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BACKPACK);
    await inventoryPage.goToCart();
    await expect(cartPage.title).toHaveText(PageTitles.YOUR_CART);
    await cartPage.proceedToCheckout();

    await expect(checkoutStepOnePage.title).toHaveText(
      PageTitles.CHECKOUT_INFO
    );
    await checkoutStepOnePage.fillForm(checkoutFormData);
    await checkoutStepOnePage.submit();

    await expect(page).toHaveURL(Urls.CHECKOUT_STEP_TWO);
    await expect(checkoutStepTwoPage.title).toHaveText(
      PageTitles.CHECKOUT_OVERVIEW
    );
    const itemCount = await checkoutStepTwoPage.getCartItemCount();
    expect(itemCount).toBe(1);
    await expect(checkoutStepTwoPage.cartItems).toContainText(
      ProductNames.SAUCE_LABS_BACKPACK
    );
    await expect(checkoutStepTwoPage.subtotal).toBeVisible();
    await expect(checkoutStepTwoPage.tax).toBeVisible();
    await expect(checkoutStepTwoPage.total).toBeVisible();
    await expect(checkoutStepTwoPage.finishButton).toBeVisible();
    await expect(checkoutStepTwoPage.finishButton).toHaveText(Buttons.FINISH);

    await checkoutStepTwoPage.finish();
    await expect(page).toHaveURL(Urls.CHECKOUT_COMPLETE);

    await expect(checkoutCompletePage.title).toHaveText(
      PageTitles.CHECKOUT_COMPLETE
    );
    await expect(checkoutCompletePage.completeHeader).toHaveText(
      CheckoutComplete.THANK_YOU_HEADER
    );
    await expect(
      page.getByText(CheckoutComplete.ORDER_DISPATCH_MESSAGE)
    ).toBeVisible();
    await expect(checkoutCompletePage.backToProductsButton).toBeVisible();
    await expect(checkoutCompletePage.backToProductsButton).toHaveText(
      CheckoutComplete.BACK_HOME_BUTTON
    );
    await expect(checkoutCompletePage.cartBadge).not.toBeVisible();

    await checkoutCompletePage.backToProducts();
    await expect(page).toHaveURL(Urls.INVENTORY);
  });

  testWithAuth("should navigate back from checkout step one to cart", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    const cartPage = pages.create("cart") as CartPage;
    const checkoutStepOnePage = pages.create(
      "checkout-step-one"
    ) as CheckoutStepOnePage;

    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BIKE_LIGHT);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.cancel();
    await expect(cartPage.title).toHaveText(PageTitles.YOUR_CART);
  });

  testWithAuth("should navigate back to inventory from checkout step two on cancel", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    const cartPage = pages.create("cart") as CartPage;
    const checkoutStepOnePage = pages.create(
      "checkout-step-one"
    ) as CheckoutStepOnePage;
    const checkoutStepTwoPage = pages.create(
      "checkout-step-two"
    ) as CheckoutStepTwoPage;

    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BIKE_LIGHT);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.fillForm(checkoutFormData);
    await checkoutStepOnePage.submit();
    await checkoutStepTwoPage.cancel();
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
  });

  testWithAuth("should return to products from completion page", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    const cartPage = pages.create("cart") as CartPage;
    const checkoutStepOnePage = pages.create(
      "checkout-step-one"
    ) as CheckoutStepOnePage;
    const checkoutStepTwoPage = pages.create(
      "checkout-step-two"
    ) as CheckoutStepTwoPage;
    const checkoutCompletePage = pages.create(
      "checkout-complete"
    ) as CheckoutCompletePage;

    await inventoryPage.addItemToCart(ProductNames.SAUCE_LABS_BACKPACK);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.fillForm(checkoutFormData);
    await checkoutStepOnePage.submit();
    await checkoutStepTwoPage.finish();
    await checkoutCompletePage.backToProducts();
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
  });
});
