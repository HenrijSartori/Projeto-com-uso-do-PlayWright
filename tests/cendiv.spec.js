import {test, expect} from '@playwright/test';

test.describe('Testes Cenários Diversos', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Senha errada mostra erro', async ({ page }) => {
        await page.getByTestId('username').fill(process.env.SAUCE_USER);
        await page.getByTestId('password').fill('senhaErrada');
        await page.getByTestId('login-button').click();
        await expect(page.getByTestId('error')).toContainText('Username and password do not match any user in this service');
    });

    test('Campos Vazios', async ({ page }) => {
        await page.getByTestId('login-button').click();
        await expect(page.getByTestId('error')).toContainText('Username is required');
    });

    test.describe('logado', () => {
        test.use({ storageState: 'playwright/.auth/usuario.json' });

        test.beforeEach(async ({ page }) => {
            await page.goto('/inventory.html');
        });

        test('Remove do carrinho', async ({ page }) => {
            await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
            await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
            await page.getByTestId('remove-sauce-labs-backpack').click();
            await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
        });

        test('Ordena produtos por preço', async ({ page }) => {
            await page.getByRole('combobox', { name: 'Sort products' }).selectOption('lohi');
            await expect(page.getByTestId('inventory-item-price').first()).toHaveText('$7.99');
        });

        test('Logout', async ({ page }) => {
            await page.getByRole('button', { name: 'Open Menu' }).click();
            await page.getByRole('button', { name: 'Logout' }).click();
            await expect(page.getByTestId('login-button')).toBeVisible();
        });

        test('Compra dois produtos', async ({ page }) => {
            await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
            await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
            await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
            await page.getByTestId('shopping-cart-link').click();
            await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
            await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
            await page.getByTestId('checkout').click();
            await page.getByTestId('firstName').fill('Henrique');
            await page.getByTestId('lastName').fill('Silva');
            await page.getByTestId('postalCode').fill('12345');
            await page.getByTestId('continue').click();
            await expect(page.getByTestId('total-label')).toHaveText('Total: $43.18');
            await expect(page.getByTestId('finish')).toBeVisible();
            await page.getByTestId('finish').click();
            await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
            await expect(page.getByTestId('checkout-complete-container')).toBeVisible();
        });
    });
});