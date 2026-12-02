import { test, expect, Locator } from '@playwright/test';

test('XPATH Demo in Playwright', async ({ page }) => {
  await page.goto('https://tricentis.com');

  // 1. Absolute XPath - Logo
  const absoluteLogo: Locator = page.locator(
    'xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]'
  );
  await expect(absoluteLogo).toBeVisible();

  // 2. Relative XPath - Logo
  const relativeLogo: Locator = page.locator(
    "//img[@alt='Tricentis Demo Web Shop']"
  );
  await expect(relativeLogo).toBeVisible();

  // 3. contains() - Multiple computer products
  const products: Locator = page.locator("//h2/a[contains(@href, 'computer')]");
  const productsCount: number = await products.count();
  console.log('Number of products present:', productsCount);
  expect(productsCount).toBeGreaterThan(0);

  console.log('1st computer product:', await products.first().textContent());
  console.log('Last computer product:', await products.last().textContent());
  console.log('4th computer product:', await products.nth(3).textContent());

  const productTitles: string[] = await products.allTextContents();
  for (const title of productTitles) {
    console.log(title);
  }

  // 4. starts-with() - Products with URLs starting with /build
  const buildingProducts: Locator = page.locator(
    "//h2/a[starts-with(@href, '/build')]"
  );
  const buildCount: number = await buildingProducts.count();
  expect(buildCount).toBeGreaterThan(0);

  // 5. text() - Register link
  const regLink: Locator = page.locator("//a[text()='Register']");
  await expect(regLink).toBeVisible();
});
