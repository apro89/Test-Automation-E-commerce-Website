# Test Scenarios (Cucumber / Gherkin)

Описание реализованных тестовых случаев в формате Gherkin (Cucumber) для E2E-тестов Saucedemo.

---

## Feature: Authentication

**Ссылка на реализацию:** `src/tests/auth/login.spec.ts`

### Scenario: Successful login with standard_user

- **Given** I am on the login page
- **When** I log in with username "standard_user" and valid password
- **Then** I am on the Products page and the title shows "Products"

### Scenario: Successful login with problem_user

- **Given** I am on the login page
- **When** I log in with username "problem_user" and valid password
- **Then** I am on the Products page and the title shows "Products"

### Scenario: Successful login with performance_glitch_user

- **Given** I am on the login page
- **When** I log in with username "performance_glitch_user" and valid password
- **Then** I am on the Products page and the title shows "Products"

### Scenario: Successful login with error_user

- **Given** I am on the login page
- **When** I log in with username "error_user" and valid password
- **Then** I am on the Products page and the title shows "Products"

### Scenario: Successful login with visual_user

- **Given** I am on the login page
- **When** I log in with username "visual_user" and valid password
- **Then** I am on the Products page and the title shows "Products"

### Scenario: Locked out user cannot log in

- **Given** I am on the login page
- **When** I log in with username "locked_out_user" and valid password
- **Then** an error message is displayed: "Sorry, this user has been locked out."

### Scenario: Invalid credentials show error

- **Given** I am on the login page
- **When** I log in with invalid username and invalid password
- **Then** an error message is displayed about credentials not matching

### Scenario: Error when username is required

- **Given** I am on the login page
- **When** I enter only password and click Login
- **Then** an error message is displayed: "Username is required"

### Scenario: Error when password is required

- **Given** I am on the login page
- **When** I enter only username and click Login
- **Then** an error message is displayed: "Password is required"

---

## Feature: Products page

**Ссылка на реализацию:** `src/tests/products/products.spec.ts`

### Scenario: Products page displays title and inventory list

- **Given** I am logged in and on the Products page
- **Then** the page title is "Products"
- **And** the inventory list contains at least one product

### Scenario: Sort dropdown is visible with default "Name (A to Z)"

- **Given** I am logged in and on the Products page
- **Then** the sort dropdown is visible
- **And** the sort dropdown has default value "Name (A to Z)" (az)

### Scenario: Sort products by Name (Z to A)

- **Given** I am logged in and on the Products page
- **When** I select sort option "Name (Z to A)"
- **Then** product names are displayed in descending alphabetical order

### Scenario: Sort products by Price (low to high)

- **Given** I am logged in and on the Products page
- **When** I select sort option "Price (low to high)"
- **Then** product prices are displayed in ascending order

### Scenario: Sort products by Price (high to low)

- **Given** I am logged in and on the Products page
- **When** I select sort option "Price (high to low)"
- **Then** product prices are displayed in descending order

### Scenario: Sort products by Name (A to Z)

- **Given** I am logged in and on the Products page
- **When** I select "Name (Z to A)" then "Name (A to Z)"
- **Then** product names are displayed in ascending alphabetical order

---

## Feature: Add to cart

**Ссылка на реализацию:** `src/tests/cart/cart.spec.ts`

### Scenario: Add one item to cart and see badge count

- **Given** I am logged in and on the Products page
- **When** I add "Sauce Labs Backpack" to the cart
- **Then** the cart badge shows count 1

### Scenario: Add multiple items and see updated badge

- **Given** I am logged in and on the Products page
- **When** I add "Sauce Labs Backpack" to the cart
- **And** I add "Sauce Labs Bike Light" to the cart
- **Then** the cart badge shows count 2

### Scenario: Remove item from cart and see updated badge

- **Given** I am logged in and on the Products page
- **When** I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
- **And** I remove "Sauce Labs Backpack" from the cart
- **Then** the cart badge shows count 1

### Scenario: Display added items in cart page

- **Given** I am logged in and on the Products page
- **When** I add "Sauce Labs Backpack" to the cart
- **And** I go to the cart
- **Then** the cart page title is "Your Cart"
- **And** the cart contains exactly 1 item
- **And** Checkout and Continue Shopping buttons are visible
- **And** the first item shows Remove button, quantity 1, product name, description, and price with currency

---

## Feature: Checkout

**Ссылка на реализацию:** `src/tests/checkout/checkout.spec.ts`

### Scenario: Complete full checkout flow with fixed form data

- **Given** I am logged in and on the Products page
- **When** I add "Sauce Labs Backpack" to the cart and go to the cart
- **And** I click Checkout
- **And** I fill checkout form with First Name, Last Name, Zip/Postal Code and click Continue
- **Then** I am on Checkout Overview page (checkout-step-two)
- **And** the overview shows 1 item, product name, subtotal, tax, total, and Finish button
- **When** I click Finish
- **Then** I am on Checkout Complete page
- **And** the page shows "Checkout: Complete!", "Thank you for your order!", dispatch message, and Back Home button
- **And** the cart badge is not visible
- **When** I click Back Home
- **Then** I am on the inventory page (inventory.html)

### Scenario: Navigate back from checkout step one to cart

- **Given** I am logged in with an item in the cart
- **When** I go to the cart and click Checkout
- **And** I click Cancel on the checkout information page
- **Then** I am back on the cart page with title "Your Cart"

### Scenario: Navigate back to inventory from checkout step two on cancel

- **Given** I am logged in with an item in the cart
- **When** I go to checkout, fill the form, and continue to Overview
- **And** I click Cancel on the Overview page
- **Then** I am back on the Products page

### Scenario: Return to products from completion page

- **Given** I am logged in and have completed an order (on Checkout Complete page)
- **When** I click Back to products (Back Home)
- **Then** I am on the Products page and the title shows "Products"

---

## Feature: Burger menu

**Ссылка на реализацию:** `src/tests/burger-menu/burger-menu.spec.ts`

### Scenario: Open and close burger menu

- **Given** I am logged in and on the Products page
- **When** I open the burger menu
- **Then** menu items are visible: All Items, About, Logout, Reset App State
- **When** I close the burger menu
- **Then** the menu is closed and the open (burger) button is visible

### Scenario: Navigate to All Items from burger menu

- **Given** I am logged in and on the Products page
- **When** I open the burger menu and click All Items
- **Then** I am on the Products page and the title shows "Products"

### Scenario: Open About link and navigate to saucelabs.com

- **Given** I am logged in and on the Products page
- **When** I open the burger menu and click About
- **Then** I am navigated to a page matching saucelabs.com

### Scenario: Logout and redirect to login

- **Given** I am logged in and on the Products page
- **When** I open the burger menu and click Logout
- **Then** I am on the login page (saucedemo.com)
- **And** username and password inputs are visible
