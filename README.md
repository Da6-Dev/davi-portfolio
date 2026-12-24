<div align="center">
  <img src="https://github.com/Da6-Dev/davi-portfolio/blob/master/public/apple-touch-icon.png?raw=true" alt="Logo" width="100">
  <h1><b>Portfólio Pessoal v2</b></h1>
  <p>Uma aplicação web moderna, dinâmica e multilíngue para exibir os meus projetos e competências.</p>

  <p>
    <a href="https://davipsss.netlify.app" target="_blank">
      <img src="https://img.shields.io/badge/Ver%20Ao%20Vivo-3b82f6?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Demo">
    </a>
    <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License">
    [![Build Check](https://github.com/Da6-Dev/davi-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Da6-Dev/davi-portfolio/actions/workflows/ci.yml)
  </p>

  <p><a href="README.en.md">🇺🇸 Read in English</a></p>
</div>

<br>

<div align="center">
  <em>Uma pré-visualização do portfólio em ação.</em>
  <br><br>
  <img src="https://github.com/Da6-Dev/davi-portfolio/blob/master/cover.png?raw=true&v=2" alt="Pré-visualização do Portfólio">
</div>

---

## 🚀 Sobre o Projeto

Este projeto é a segunda versão do meu portfólio pessoal, reconstruído do zero para ser uma plataforma robusta e escalável que reflete as minhas competências em desenvolvimento web moderno. O principal objetivo é ter um hub central que se atualiza automaticamente à medida que desenvolvo novos projetos, sem a necessidade de alterar o código do portfólio.

<br>

## ✨ Funcionalidades Principais

* **🎨 Design Responsivo:** Interface totalmente adaptável, com barra de navegação lateral no desktop e barra inferior no mobile.
* **🌗 Tema Claro e Escuro:** Seletor de tema que persiste a escolha do usuário no `localStorage`.
* **🌍 Suporte Multilíngue (i18n):** Conteúdo disponível em Português e Inglês, com detecção automática do idioma do navegador e seletor manual.
* **🔗 Projetos Dinâmicos do GitHub:** A seção de projetos consome a API do GitHub em tempo real. Para adicionar um novo projeto, basta:
  1. Adicionar o tópico `portfolio` ao repositório.
  2. Incluir uma imagem de capa `cover.png`.
  3. (Opcional) Adicionar um arquivo `description.json` para descrições multilíngues.
* **📄 Páginas de Detalhe de Projetos:** Cada projeto tem uma página dedicada que carrega e renderiza o seu `README.md`.
* **📊 Contadores em Tempo Real com Firebase:**
  * **Visualizações Únicas:** Registra cada novo visitante (uma vez por navegador).
  * **Likes:** Botão interativo na página inicial usando Firestore.
* **🏷️ Títulos de Página Dinâmicos:** Atualiza o título da aba conforme a página visitada.

<br>

## 🛠️ Tecnologias Utilizadas

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase">
  <img src="https://img.shields.io/badge/i18next-26A69A?style=for-the-badge&logo=i18next&logoColor=white" alt="i18next">
  <img src="https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Netlify">
</div>

<br>

## ⚙️ Como Executar o Projeto Localmente

### Pré-requisitos
* [Node.js](https://nodejs.org/) (versão 18 ou superior)
* [Git](https://git-scm.com/)

### Instalação

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Da6-Dev/davi-portfolio.git
   ```

2. **Navegue até a pasta do projeto:**
   ```bash
   cd davi-portfolio
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto com suas credenciais do Firebase:
   ```env
   VITE_FIREBASE_API_KEY="SUA_API_KEY"
   VITE_FIREBASE_AUTH_DOMAIN="SEU_AUTH_DOMAIN"
   VITE_FIREBASE_PROJECT_ID="SEU_PROJECT_ID"
   VITE_FIREBASE_STORAGE_BUCKET="SEU_STORAGE_BUCKET"
   VITE_FIREBASE_MESSAGING_SENDER_ID="SEU_MESSAGING_SENDER_ID"
   VITE_FIREBASE_APP_ID="SEU_APP_ID"
   ```

5. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Abra [http://localhost:5173](http://localhost:5173) no navegador.

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

<p align="center">
  Desenvolvido por <a href="https://github.com/Da6-Dev">Davi Passos</a>.
</p>
