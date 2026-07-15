import { test, expect } from '@playwright/test';

test('TC_LOGIN_02: Login with incorrect credentials', async ({ page }) => {
    // 1 & 2. Truy cập trang chủ
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 3 & 4. Click Login button
    await page.locator('a[href="/login"]').click();
    await expect(page.locator('h2:text("Login to your account")')).toBeVisible();

    // 5 & 6. Nhập thông tin đăng nhập SAI
    await page.locator('input[data-qa="login-email"]').fill('wrong_email@example.com');
    await page.locator('input[data-qa="login-password"]').fill('WrongPassword123');
    await page.locator('button[data-qa="login-button"]').click();

    // 7. Xác nhận thông báo lỗi xuất hiện
    const errorMsg = page.locator('p:has-text("Your email or password is incorrect!")');
    await expect(errorMsg).toBeVisible();
});