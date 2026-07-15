import { test, expect } from '@playwright/test';

test('TC_PROD_01: Verify All Products and product detail page', async ({ page }) => {
    // 1 & 2. Truy cập trang chủ
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 3 & 4. Click 'Products'
    await page.locator('a[href="/products"]').click();
    
    // 5 & 6. Verify trang 'ALL PRODUCTS' và danh sách sản phẩm
    await expect(page).toHaveURL(/.*products/);
    await expect(page.locator('h2:text("All Products")')).toBeVisible();
    await expect(page.locator('.features_items')).toBeVisible();

    // 7. Click 'View Product' của sản phẩm đầu tiên
    const firstProduct = page.locator('.choose > .nav > li > a').first();
    await firstProduct.click();

    // 8. Verify đã vào trang chi tiết sản phẩm
    await expect(page).toHaveURL(/.*product_details/);

    // 9. Verify chi tiết sản phẩm (Name, Category, Price, Availability, Condition, Brand)
    const productInfo = page.locator('.product-information');
    await expect(productInfo.locator('h2')).toBeVisible(); // Product Name
    await expect(productInfo.locator('p:has-text("Category")')).toBeVisible();
    await expect(productInfo.locator('span > span')).toBeVisible(); // Price
    await expect(productInfo.locator('p:has-text("Availability")')).toBeVisible();
    await expect(productInfo.locator('p:has-text("Condition")')).toBeVisible();
    await expect(productInfo.locator('p:has-text("Brand")')).toBeVisible();
});