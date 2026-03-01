/**
 * UI texts and messages (English) — single source of truth for assertions.
 */
export const PageTitles = {
  PRODUCTS: "Products",
  YOUR_CART: "Your Cart",
  CHECKOUT_INFO: "Checkout: Your Information",
  CHECKOUT_OVERVIEW: "Checkout: Overview",
  CHECKOUT_COMPLETE: "Checkout: Complete!",
} as const;

export const AuthErrors = {
  LOCKED_OUT: "Sorry, this user has been locked out.",
  INVALID_CREDENTIALS: "Username and password do not match any user in this service",
  REQUIRED_USERNAME: "Epic sadface: Username is required",
  REQUIRED_PASSWORD: "Epic sadface: Password is required",
} as const;

export const Buttons = {
  ADD_TO_CART: "Add to cart",
  REMOVE: "Remove",
  CHECKOUT: "Checkout",
  CONTINUE: "Continue",
  FINISH: "Finish",
  CANCEL: "Cancel",
  CONTINUE_SHOPPING: "Continue Shopping",
  BACK_TO_PRODUCTS: "Back to products",
} as const;

export const MenuItems = {
  ALL_ITEMS: "All Items",
  ABOUT: "About",
  LOGOUT: "Logout",
  RESET_APP_STATE: "Reset App State",
} as const;

export const CheckoutComplete = {
  THANK_YOU_HEADER: "Thank you for your order!",
  ORDER_DISPATCH_MESSAGE: "Your order has been dispatched, and will arrive just as fast as the pony can get there!",
  BACK_HOME_BUTTON: "Back Home",
} as const;

export const SortOptions = {
  NAME_A_Z: "Name (A to Z)",
  NAME_Z_A: "Name (Z to A)",
  PRICE_LOW_HIGH: "Price (low to high)",
  PRICE_HIGH_LOW: "Price (high to low)",
} as const;

/** Product names (Saucedemo inventory) for add to cart, assertions, etc. */
export const ProductNames = {
  SAUCE_LABS_BACKPACK: "Sauce Labs Backpack",
  SAUCE_LABS_BIKE_LIGHT: "Sauce Labs Bike Light",
} as const;

/** Cart product details (description, price) for assertions */
export const CartProductDetails = {
  SAUCE_LABS_BACKPACK_DESC:
    "carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.",
  SAUCE_LABS_BACKPACK_PRICE: "29.99",
  CURRENCY_SYMBOL: "$",
} as const;
