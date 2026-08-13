# Portfólio — Lucas Pereira de Souza

Portfólio profissional desenvolvido para apresentar minha trajetória, stack, experiências e projetos como **Desenvolvedor Full Stack**.

Este repositório contém o front-end da aplicação.

## Aplicação

https://lucassouzast.onrender.com/

## Funcionalidades

- Página pública de apresentação profissional
- Exibição de projetos
- Integração com API própria
- Painel administrativo
- Navegação com React Router
- Interface responsiva
- Animações e elementos visuais interativos
- Consumo de dados com Axios

## Tecnologias

- React
- TypeScript
- Vite
- Material UI
- Emotion
- React Router
- Axios
- tsParticles
- React Type Animation
- ESLint

## Estrutura

```text
src/
├── assets/
├── components/
├── pages/
│   ├── HomePage.tsx
│   └── AdminPanelPage.tsx
├── services/
├── App.tsx
├── main.tsx
└── styles.css
```

## Arquitetura

```text
portfolio-resume
      │
      │ HTTP / REST
      ▼
portfolio-api
      │
      ├── MongoDB
      └── Cloudinary
```

O front-end consome uma API própria responsável pelo gerenciamento dos projetos exibidos no portfólio.

## Painel administrativo

O projeto possui uma área administrativa utilizada para gerenciamento do conteúdo exibido no portfólio.

## Back-end

https://github.com/lucassouzast/portfolio-api

## Executando localmente

```bash
git clone https://github.com/lucassouzast/portfolio-resume.git
cd portfolio-resume
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Objetivo

Além de funcionar como meu portfólio profissional, este projeto demonstra integração entre React, TypeScript, API REST, autenticação administrativa, gerenciamento dinâmico de projetos e upload de imagens.

## Autor

**Lucas Pereira de Souza**

GitHub: https://github.com/lucassouzast  
LinkedIn: https://www.linkedin.com/in/lucassouza-js/
