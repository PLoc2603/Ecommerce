import { test, expect } from '@playwright/test';

// Sử dụng giá trị cố định đã thỏa thuận
const VALID_EMAIL = 'loc12345@gmail.com';
const VALID_PASSWORD = 'loc12345';

test('TC_LOGOUT_01: Logout User', async ({ page }) => {
    // 1 & 2. Truy cập và đăng nhập
    await page.goto('https://automationexercise.com/login');
    await page.locator('input[data-qa="login-email"]').fill(VALID_EMAIL);
    await page.locator('input[data-qa="login-password"]').fill(VALID_PASSWORD);
    await page.locator('button[data-qa="login-button"]').click();

    // 3. Verify đã đăng nhập thành công
    await expect(page.locator('a:has-text("Logged in as")')).toBeVisible();

    // 4. Click 'Logout'
    await page.locator('a[href="/logout"]').click();

    // 5. Verify chuyển hướng về trang Login thành công
    // Kiểm tra URL hoặc nội dung trang login
    await expect(page).toHaveURL(/.*login/);
    await expect(page.locator('h2:text("Login to your account")')).toBeVisible();
});