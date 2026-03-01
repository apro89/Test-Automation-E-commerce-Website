/**
 * URL path patterns for navigation and assertions (toHaveURL, waitForURL, etc.).
 * Use with expect(page).toHaveURL(Urls.CHECKOUT_STEP_TWO).
 */
export const Urls = {
  INVENTORY: /inventory\.html/,
  CHECKOUT_STEP_TWO: /checkout-step-two\.html/,
  CHECKOUT_COMPLETE: /checkout-complete\.html/,
  SAUCELABS: /saucelabs\.com/,
  SAUCEDEMO: /.*saucedemo\.com/,
} as const;
