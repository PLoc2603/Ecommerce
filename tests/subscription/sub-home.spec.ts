import { test, expect } from '@playwright/test';

test('TC_SUB_01: Verify Subscription in home page', async ({ page }) => {
    // 1. Điều hướng đến trang chủ
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 2. Cuộn đến chân trang (footer) để hiển thị form Subscription
    // Sử dụng scrollIntoViewIfNeeded để đảm bảo phần tử xuất hiện trong viewport
    const subscriptionSection = page.locator('.single-widget h2:has-text("Subscription")');
    await subscriptionSection.scrollIntoViewIfNeeded();
    
    // 3. Verify text 'Subscription'
    await expect(subscriptionSection).toBeVisible();
    await expect(subscriptionSection).toHaveText('Subscription');

    // 4. Nhập email và click mũi tên
    const email = 'tester_automation_15year@example.com';
    await page.locator('#susbscribe_email').fill(email);
    await page.locator('#subscribe').click();

    // 5. Verify thông báo thành công
    const successMessage = page.locator('#success-subscribe .alert-success');
    await expect(successMessage).toBeVisible();
    await expect(successMessage).toHaveText('You have been successfully subscribed!');
});