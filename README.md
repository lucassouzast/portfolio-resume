# Portfólio · Lucas Pereira de Souza

Aplicação React e TypeScript com Vite, React Router e Axios. A página pública conecta os trabalhos de Lucas à sua experiência em interfaces, serviços e dados. O painel administrativo é carregado sob demanda.

- [GitHub](https://github.com/lucassouzast) · [LinkedIn](https://www.linkedin.com/in/lucassouza-js/) · [API](https://github.com/lucassouzast/portfolio-api)
- Endereço da versão publicada anteriormente: https://lucassouzast.onrender.com/

## Desenvolvimento e build

Use Node.js e npm (validado com Node 24). Este repositório não contém o servidor de dados.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

A build é gerada em `dist/`. A hospedagem deve encaminhar as rotas do aplicativo, inclusive `/painel`, para `index.html`, sem reescrever os caminhos dos estáticos.

## Catálogo e painel

- Configure `VITE_API_BASE_URL` com a URL pública da API **antes** da build para usar o catálogo vivo e a administração. Não inclua credenciais nesta variável: valores `VITE_*` são enviados ao navegador.
- O servidor local padrão é `http://localhost:3000`. Em desenvolvimento, a página tenta buscar `GET /projects`; sem resposta, mantém a seleção local e permite atualizar. Em build sem a variável, o catálogo é estático; o painel precisa da API para funcionar.
- A seleção inicial em `src/catalog/published.json` registra o catálogo público na data da revisão: seis trabalhos e dois estudos. As telas convertidas para WebP estão em `public/projetos`. O conteúdo técnico vem do portfólio e do [estudo do Katallo](https://github.com/lucassouzast/katallo-architecture-case).
- O catálogo remoto prevalece quando disponível, inclusive quando vazio. As descrições editadas valem para o texto de origem conhecido, e as imagens locais correspondem a URLs específicas. Alterações do administrador passam a ter prioridade. Para retirar definitivamente um conteúdo da cópia offline, também atualize o JSON e os arquivos correspondentes antes da próxima build.
- `/painel` mantém o contrato original de autenticação JWT, gestão dos projetos e envio de capa e galeria. O servidor é responsável por autorizar as operações.
- As fontes Manrope e IBM Plex Mono são locais, via Fontsource. A ilustração da página inicial é conceitual. As capturas de produtos não são geradas: vêm do catálogo de Lucas.

## Testes

```sh
npx playwright install chromium
npm test
```

Para usar o Chrome já instalado, em PowerShell: `$env:PW_CHANNEL='chrome'; npm test`. A suíte inicia o Vite na porta 4196 e intercepta a API no navegador. Não exige credenciais nem altera dados remotos. Inclui navegação por teclado, galeria, menu móvel, filtros, catálogo alternativo, painel, uploads e verificações automatizadas do axe. Não substitui avaliação por leitores de tela ou integração autenticada em homologação.
