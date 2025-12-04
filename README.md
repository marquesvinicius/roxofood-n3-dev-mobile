# Atividade Avaliativa N3 - Mobile Food App

Este é um projeto Flutter desenvolvido como parte da Atividade Avaliativa N3. O aplicativo é uma migração de um sistema Web (React) para Mobile, mantendo as funcionalidades de catálogo, carrinho de compras e checkout.

## 📱 Sobre o Projeto

O aplicativo foi desenvolvido utilizando Widgets nativos do Flutter e segue os requisitos acadêmicos propostos:

*   **Navegação**: Utiliza Rotas Nomeadas e `BottomNavigationBar`.
*   **Layout**: Substituição de `div/flex` por `Column`, `Row`, `SizedBox`, `GridView` e `ListView`.
*   **Gerenciamento de Estado**: Uso de `StatefulWidget` e `InheritedWidget` (CartProvider) para gerenciar o carrinho globalmente.
*   **Dados**: Réplica exata dos produtos e preços do projeto original.

## 🚀 Como Rodar o Projeto

Como este projeto foi gerado manualmente sem o comando `flutter create` (devido a restrições de ambiente), você precisará restaurar as pastas de plataforma (android, ios, web, etc) antes de rodar.

1.  **Restaurar pastas de plataforma**:
    Abra o terminal na raiz do projeto e execute:
    ```bash
    flutter create .
    ```
    *Isso irá gerar as pastas `android/`, `ios/`, `macos/`, `web/`, etc., mantendo o código em `lib/`.*

2.  **Instalar dependências**:
    ```bash
    flutter pub get
    ```

3.  **Executar o App**:
    ```bash
    flutter run
    ```

## 📂 Estrutura do Código (`lib/main.dart`)

O código está consolidado em `lib/main.dart` para facilitar a correção acadêmica, contendo:

1.  **Modelos**: Classes `Product` e `CartItem`.
2.  **Estado**: `CartProvider` (InheritedWidget) e `CartStateContainer`.
3.  **App**: `MaterialApp` com Configuração de Tema e Rotas.
4.  **Telas**:
    *   `LoginPage`: Formulário com validação simples.
    *   `HomePage`: Gerencia as abas Menu e Carrinho.
    *   `MenuTab`: Exibição em Grade (`GridView`) dos produtos.
    *   `CartTab`: Lista Dinâmica (`ListView`) dos itens adicionados.
    *   `CheckoutPage`: Tela de confirmação de pedido.

## 🎨 Identidade Visual

As cores foram mantidas fielmente ao projeto Web original:
*   **Primária**: Roxo (`#7E22CE`)
*   **Fundo**: Cinza Claro (`#F9FAFB`)
*   **Texto**: Cinza Escuro (`#1F2937`)
