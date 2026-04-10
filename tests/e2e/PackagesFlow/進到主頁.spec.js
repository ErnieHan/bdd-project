import { test, expect } from '@playwright/test'

test('進入主頁 -> 點擊按鈕 -> 驗證結果', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('PackagesFlow')).toBeVisible()

    await page.getByRole('button', { name: '確認' }).click()
    await expect(page.getByTestId('confirm-result')).toHaveText('已確認')
})
