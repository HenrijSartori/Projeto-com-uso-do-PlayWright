import { test, expect } from '@playwright/test';
import { ProdutosPage } from '../pages/ProdutosPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.use({ storageState: 'playwright/.auth/usuario.json' });

test('Compra uma mochila do começo ao fim', async ({ page }) => {
    const produtos = new ProdutosPage(page);
    const checkout = new CheckoutPage(page);

    await test.step('Adiciona a mochila ao carrinho', async () => {
        await page.goto('/inventory.html');
        await produtos.adicionar('sauce-labs-backpack');    
        await expect(produtos.contadorCarrinho).toHaveText('1');
    });

    await test.step('Vai para o carrinho', async () => {
        await produtos.irParaCarrinho();
        await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    });

    await test.step('Preenche o formulário de checkout', async () => {
        await checkout.botaoCheckout.click();
        await checkout.preencherFormulario('Henrique', 'Silva', '12345');
    });

    await test.step('Finaliza a compra', async () => {
        await checkout.botaoFinalizar.click();
        await expect(checkout.mensagemFinal).toHaveText('Thank you for your order!');
    });
});