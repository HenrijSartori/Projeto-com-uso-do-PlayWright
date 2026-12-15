import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const sauceUser = process.env.SAUCE_USER;
const saucePassword = process.env.SAUCE_PASSWORD;

if (!sauceUser || !saucePassword) {
    throw new Error('Defina SAUCE_USER e SAUCE_PASSWORD em .env ou no ambiente.');
}

test.describe('Login', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Entra com o Usuário e Senha', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.entrar(sauceUser, saucePassword);
        await expect(page).toHaveURL(/inventory/);
        await expect(page.getByTestId('title')).toHaveText('Products');
    });

    test('Mostra erro para usuário bloqueado', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.entrar('locked_out_user', saucePassword);
        await expect(loginPage.mensagemErro).toContainText('locked out');
    });
});