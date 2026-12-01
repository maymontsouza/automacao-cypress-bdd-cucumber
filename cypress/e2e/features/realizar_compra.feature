
#language:pt
Funcionalidade: Realizar compra

    @realizar_compra
    Cenário: Finalizar compra removendo um produto
        Dado que estou na tela de produtos
        Quando adiciono quatro produtos ao carrinho
        E removo um produto do carrinho
        E finalizo a compra
        Então visualizo a confirmação do pedido


