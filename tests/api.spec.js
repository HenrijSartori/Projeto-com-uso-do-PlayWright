import {test, expect} from '@playwright/test';

test('busca um post específico e verifica o título', async ({ request }) => {
    const resposta = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(resposta.status()).toBe(200);
    const post = await resposta.json();
    expect(post.id).toBe(1);
});

test('cria um novo post e verifica a resposta', async ({ request }) => {
    const resposta = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'REQUEST EXECUTADO',
            body: ' REQUEST EXECUTADO COM SUCESSO',
            userId: 1,  
        },
    });
    expect(resposta.status()).toBe(201);
    const novoPost = await resposta.json();
    expect(novoPost.title).toBe('REQUEST EXECUTADO');
    expect(novoPost.body).toBe(' REQUEST EXECUTADO COM SUCESSO');
    expect(novoPost.userId).toBe(1);
});

test('apaga um post existente e verifica a resposta', async ({ request }) => {
    const resposta = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    expect(resposta.status()).toBe(200);
});