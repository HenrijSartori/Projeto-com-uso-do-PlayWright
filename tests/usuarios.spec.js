import {test, expect} from '@playwright/test';

const usuariosValidos = [
    'standard_user',
    'problem_user',
    'performance_glitch_user',
];

for (const usuario of usuariosValidos) {
    test(`login funciona para ${usuario}`, async ({ page }) => {
        await page.goto('/');
        await page.getByTestId('username').fill(usuario);
        await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD);
        await page.getByTestId('login-button').click();

        await expect(page.getByTestId('title')).toHaveText('Products', { timeout: 10000 });
    });
}

test('mostra erro para usuário bloqueado', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill('locked_out_user');
    await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD);
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('user has been locked out');
});

test('mostra erro para usuário inexistente', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill('virtual_user');
    await page.getByTestId('password').fill(process.env.SAUCE_PASSWORD);
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toContainText('do not match any user');
});