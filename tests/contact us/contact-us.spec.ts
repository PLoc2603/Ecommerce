import { test, expect } from '@playwright/test';
import path from 'path';

test('TC_CONTACT_01: Contact Us Form Submission', async ({ page }) => {
    // 1 & 2. Truy cập trang chủ
    await page.goto('https://automationexercise.com');
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 3 & 4. Click 'Contact Us'
    await page.locator('a[href="/contact_us"]').click();
    await expect(page.locator('h2:text("GET IN TOUCH")')).toBeVisible();

    // 5 & 6. Điền thông tin
    await page.locator('input[data-qa="name"]').fill('QA Manager');
    await page.locator('input[data-qa="email"]').fill('tester@example.com');
    await page.locator('input[data-qa="subject"]').fill('Test Inquiry');
    await page.locator('textarea[data-qa="message"]').fill('Hello, this is a test message.');

    // 7. Upload file (sử dụng đường dẫn tương đối)
    // Hãy chắc chắn bạn có một file 'test_file.txt' trong thư mục project
    const filePath = path.join(__dirname, '../../fixtures/upload/test_file.txt');
    await page.locator('input[name="upload_file"]').setInputFiles(filePath);

    // 8 & 9. Submit và xử lý Dialog (nút OK)
    page.on('dialog', dialog => dialog.accept()); // Tự động click OK trên alert box
    await page.locator('input[data-qa="submit-button"]').click();

    // 10. Verify thông báo thành công
    await expect(page.locator('.status.alert-success')).toBeVisible();
    await expect(page.locator('.status.alert-success')).toContainText('Success! Your details have been submitted successfully.');

    // 11. Quay về trang chủ
    await page.locator('a.btn-success').click();
    await expect(page).toHaveURL('https://automationexercise.com/');
});