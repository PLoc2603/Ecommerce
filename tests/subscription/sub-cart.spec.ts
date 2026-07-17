import { test, expect } from '@playwright/test';

test('TC_SUB_02: Verify Subscription in Cart page', async ({ page }) => {
    // 1. Điều hướng đến trang chủ và verify
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 2. Chuyển đến trang Cart
    await page.locator('header a[href="/view_cart"]').click();
    await expect(page).toHaveURL(/.*view_cart/);

    // 3. Cuộn đến footer và verify 'SUBSCRIPTION'
    const subscriptionSection = page.locator('.single-widget h2:has-text("Subscription")');
    await subscriptionSection.scrollIntoViewIfNeeded();
    await expect(subscriptionSection).toBeVisible();

    // 4. Nhập email (Sử dụng Date.now() để luôn tạo dữ liệu mới)
    const uniqueEmail = `test_${Date.now()}@example.com`;
    await page.locator('#susbscribe_email').fill(uniqueEmail);
    await page.locator('#subscribe').click();

    // 5. Verify thông báo thành công
    const successMessage = page.locator('#success-subscribe .alert-success');
    await expect(successMessage).toBeVisible();
    await expect(successMessage).toHaveText('You have been successfully subscribed!');
});