export class LoginPage {
    constructor(page) {
        this.page = page;
        this.usuario = page.getByTestId('username');
        this.senha = page.getByTestId('password');
        this.botaoLogin = page.getByTestId('login-button');
        this.mensagemErro = page.getByTestId('error');
    }

    async entrar(usuario, senha) {
        await this.usuario.fill(usuario);
        await this.senha.fill(senha);
        await this.botaoLogin.click();
    }
}   