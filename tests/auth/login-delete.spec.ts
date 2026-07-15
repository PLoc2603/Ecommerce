import { test, expect } from '@playwright/test';

// Dữ liệu cố định (Hard-coded) theo yêu cầu của bạn
const VALID_EMAIL = 'loc12345@gmail.com';
const VALID_PASSWORD = 'loc12345';

test('TC_LOGIN_01: Login and Delete Account', async ({ page }) => {
    // 1 & 2. Truy cập trang chủ
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 3 & 4. Click Login button
    await page.locator('a[href="/login"]').click();
    await expect(page.locator('h2:text("Login to your account")')).toBeVisible();

    // 5 & 6. Nhập thông tin đăng nhập
    await page.locator('input[data-qa="login-email"]').fill(VALID_EMAIL);
    await page.locator('input[data-qa="login-password"]').fill(VALID_PASSWORD);
    await page.locator('button[data-qa="login-button"]').click();

    // 7. Xác nhận đã đăng nhập thành công
    await expect(page.locator('a:has-text("Logged in as")')).toBeVisible();

    // 8 & 9. Xóa tài khoản
    await page.locator('a[href="/delete_account"]').click();
    await expect(page.locator('h2[data-qa="account-deleted"]')).toBeVisible();
    await page.locator('a[data-qa="continue-button"]').click();
});