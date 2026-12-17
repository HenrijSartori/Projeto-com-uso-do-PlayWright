import {test, expect} from '@playwright/test';

const site = 'https://the-internet.herokuapp.com';

test('Checkbox e Dropdown', async ({ page }) => {
    await page.goto(`${site}/checkboxes`);
    const checkbox = page.getByRole('checkbox').first();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();

    await page.goto(`${site}/dropdown`);
    const dropdown = page.locator('#dropdown');
    await dropdown.selectOption('2');
    await expect(dropdown).toHaveValue('2');    
});

test('Upload de arquivo', async ({ page }) => {
    await page.goto(`${site}/upload`);
    await page.locator('#file-upload').setInputFiles('tests/arquivos/exemplo.txt');
    await page.locator('#file-submit').click();
    await expect(page.locator('#uploaded-files')).toContainText('exemplo.txt');
});

test('Alerta do navegador', async ({ page }) => {
    await page.goto(`${site}/javascript_alerts`);
    page.on('dialog', async dialog => {
        expect(dialog.message()).toBe('I am a JS Alert');
        await dialog.accept();
    });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toContainText('You successfully clicked an alert');
});

test('Nova Aba', async ({ page }) => {
    await page.goto(`${site}/windows`);
    const promessa = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Click Here' }).click();
    const novaAba = await promessa;
    const titulo = novaAba.getByRole('heading', { name: 'New Window' });
    expect(titulo).toBeVisible();

});

test('Iframe', async ({ page }) => {
    await page.goto(`${site}/iframe`);
    const iframe = page.frameLocator('#mce_0_ifr');
    await iframe.locator('#tinymce').fill('Teste de escrita no iframe');
    await expect(iframe.locator('#tinymce')).toContainText('Teste de escrita no iframe');
});

test('Hover', async ({ page }) => {
    await page.goto(`${site}/hovers`);
    const usuario = page.locator('.figure').first();
    const nome = usuario.getByText('name: user1');
    await expect(nome).not.toBeVisible();
    await usuario.hover();
    await expect(nome).toBeVisible();
});

test('Drag and Drop', async ({ page }) => {
    await page.goto(`${site}/drag_and_drop`);
    const colunaA = page.locator('#column-a');
    const colunaB = page.locator('#column-b');
    await colunaA.dragTo(colunaB);
    await expect(colunaA).toContainText('B');
    await expect(colunaB).toContainText('A');
});

test('Tabela pelo Conteúdo', async ({ page }) => {
    await page.goto(`${site}/tables`);
    const tabela = page.locator('#table1').getByRole('row').filter({ hasText: 'Conway' });
    await expect(tabela.getByRole('cell').nth(3)).toHaveText('$50.00');
});
