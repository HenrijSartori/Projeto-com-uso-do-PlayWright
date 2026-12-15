import { expect, test as setupTest } from '@playwright/test';

const arquivoLogin = 'playwright/.auth/usuario.json';

setupTest('faz login e salva o estado', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill(process.env.SAUCE_USER);
    await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD);
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('title')).toHaveText('Products');
    await page.context().storageState({ path: arquivoLogin });
});