import { test, expect } from '@playwright/test';

test('TC_SEARCH_01: Search Product', async ({ page }) => {
    // 1 & 2. Truy cập trang
    await page.goto('https://automationexercise.com/products');
    await expect(page).toHaveURL(/.*products/);

    // 3. Nhập từ khóa tìm kiếm
    const searchKeyword = 'Blue Top';
    await page.locator('input[name="search"]').fill(searchKeyword);
    await page.locator('#submit_search').click();

    // 4. Verify tiêu đề 'SEARCHED PRODUCTS'
    const searchTitle = page.locator('h2.title');
    await expect(searchTitle).toBeVisible();
    await expect(searchTitle).toContainText('Searched Products');

    // 5. Verify các sản phẩm hiển thị liên quan đến từ khóa
    // Lấy tất cả tên sản phẩm hiện ra sau khi tìm kiếm
    const productNames = page.locator('.productinfo p');
    const count = await productNames.count();

    // Dùng vòng lặp để kiểm tra từng sản phẩm
    for (let i = 0; i < count; i++) {
        const productName = await productNames.nth(i).textContent();
        // Kiểm tra xem tên sản phẩm có chứa từ khóa không (chuyển về lowercase để so sánh cho chính xác)
        expect(productName?.toLowerCase()).toContain(searchKeyword.toLowerCase());
    }
});