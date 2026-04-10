import { createBdd } from 'playwright-bdd'
import { expect } from '@playwright/test'

const { Given, When, Then } = createBdd()

Given('使用者進入主頁', async ({ page }) => {
    await page.goto('/')
})

When('使用者點擊「確認」按鈕', async ({ page }) => {
    await page.getByRole('button', { name: '確認' }).click()
})

Then('畫面應顯示「已確認」', async ({ page }) => {
    await expect(page.getByTestId('confirm-result')).toHaveText('已確認')
})
