# language: pt
Funcionalidade: Autenticação de usuário

    Cenário: Impedir acesso com credenciais inválidas
        Dado que acesso a página de login
        Quando tento entrar com credenciais inválidas
        Então a aplicação informa que as credenciais são inválidas