// tests/e2e_register_flow.spec.ts
import { test, expect } from '@playwright/test';

// Sử dụng giá trị cố định theo yêu cầu của bạn
const FIXED_EMAIL = 'qa_manager_test@example.com';
const FIXED_PASSWORD = 'Password123';

test('E2E: Luồng đăng ký và xóa tài khoản hoàn chỉnh', async ({ page }) => {
    // 1. Truy cập trang web
    await page.goto('https://automationexercise.com/login');

    // 2. Thao tác Đăng ký
    await page.locator('input[data-qa="signup-name"]').fill('QA Manager');
    await page.locator('input[data-qa="signup-email"]').fill(FIXED_EMAIL);
    await page.locator('button[data-qa="signup-button"]').click();

    // Điền chi tiết tài khoản
    await page.locator('#id_gender1').check();
    await page.locator('#password').fill(FIXED_PASSWORD);
    await page.locator('#days').selectOption('15');
    await page.locator('#months').selectOption('January');
    await page.locator('#years').selectOption('2000');
    
    // Thông tin địa chỉ
    await page.locator('#first_name').fill('QA');
    await page.locator('#last_name').fill('Manager');
    await page.locator('#address1').fill('Dong Nai');
    await page.locator('#country').selectOption('United States');
    await page.locator('#state').fill('California');
    await page.locator('#city').fill('Los Angeles');
    await page.locator('#zipcode').fill('90001');
    await page.locator('#mobile_number').fill('0123456789');

    // Hoàn tất đăng ký
    await page.locator('button[data-qa="create-account"]').click();
    await expect(page.locator('h2[data-qa="account-created"]')).toBeVisible();
    await page.locator('a[data-qa="continue-button"]').click();

    // 3. Xác nhận đã đăng nhập thành công
    await expect(page.locator('a:has-text("Logged in as")')).toBeVisible();

    // 4. Thao tác Xóa tài khoản
    await page.locator('a[href="/delete_account"]').click();
    await expect(page.locator('h2[data-qa="account-deleted"]')).toBeVisible();
    await page.locator('a[data-qa="continue-button"]').click();
});