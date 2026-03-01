import { testWithAuth, expect } from "../../fixtures/base.fixture";
import { PageTitles, SortOptions } from "../../constants/texts";
import type { InventoryPage } from "../../pages/InventoryPage";

testWithAuth.describe("Products page", () => {
  testWithAuth("should display Products title and inventory list", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await expect(inventoryPage.title).toHaveText(PageTitles.PRODUCTS);
    const count = await inventoryPage.inventoryItems.count();
    expect(count).toBeGreaterThan(0);
  });

  testWithAuth("should have sort dropdown with default Name (A to Z)", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await expect(inventoryPage.sortSelect).toBeVisible();
    await expect(inventoryPage.sortSelect).toHaveValue("az");
  });

  testWithAuth("should sort products by Name (Z to A)", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await inventoryPage.selectSort(SortOptions.NAME_Z_A);
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  });

  testWithAuth("should sort products by Price (low to high)", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await inventoryPage.selectSort(SortOptions.PRICE_LOW_HIGH);
    const prices = await inventoryPage.getProductPrices();
    expect(prices.length).toBeGreaterThan(0);
    const sortedAsc = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedAsc);
  });

  testWithAuth("should sort products by Price (high to low)", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await inventoryPage.selectSort(SortOptions.PRICE_HIGH_LOW);
    const prices = await inventoryPage.getProductPrices();
    expect(prices.length).toBeGreaterThan(0);
    const sortedDesc = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedDesc);
  });

  testWithAuth("should sort products by Name (A to Z)", async ({
    pages,
  }) => {
    const inventoryPage = pages.create("inventory") as InventoryPage;
    await inventoryPage.selectSort(SortOptions.NAME_Z_A);
    await inventoryPage.selectSort(SortOptions.NAME_A_Z);
    const names = await inventoryPage.getProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });
});
