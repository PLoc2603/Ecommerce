import { test, expect } from '@playwright/test';

// Email đã được đăng ký từ các test case trước đó
const EXISTING_EMAIL = 'loc12345@gmail.com';

test('TC_REG_02: Register User with existing email', async ({ page }) => {
    // 1 & 2. Truy cập trang chủ
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 3 & 4. Click 'Signup / Login'
    await page.locator('a[href="/login"]').click();
    await expect(page.locator('h2:text("New User Signup!")')).toBeVisible();

    // 5 & 6. Nhập tên và email ĐÃ TỒN TẠI
    await page.locator('input[data-qa="signup-name"]').fill('QA Manager');
    await page.locator('input[data-qa="signup-email"]').fill(EXISTING_EMAIL);
    await page.locator('button[data-qa="signup-button"]').click();

    // 7. Xác nhận thông báo lỗi xuất hiện
    const errorMsg = page.locator('p:has-text("Email Address already exist!")');
    await expect(errorMsg).toBeVisible();
});