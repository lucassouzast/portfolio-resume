// Só aplicar ao texto original. Uma edição no painel tem prioridade sobre esta revisão.
export const caseNotes: Record<string, string[]> = {
  katallo: [
    "Projetei uma plataforma que acompanha o pedido da mesa ao fechamento da conta. Cada restaurante tem seu próprio banco de dados. A mesma aplicação gerencia estoque, comandas, pagamentos e assinaturas.",
    "Usei Socket.IO para atualizar as telas em tempo real. Com Redis e BullMQ, separei as filas de liberação, preparo e impressão dos pedidos.",
    "Integrei Mercado Pago e Asaas. Como uma confirmação pode chegar mais de uma vez, tratei eventos duplicados e implementei a reconciliação dos pagamentos.",
    "Também desenvolvi o aplicativo desktop em Electron, as permissões de acesso e testes de cenários críticos. As integrações com iFood e Quero Delivery estão em produção.",
  ],
  "grego-burgue": [
    "Um pedido pode vir do salão, de alguém que vai retirar a refeição ou de quem espera em casa. Criei um checkout que atende às três situações, inclusive quando o cliente lê um QR Code na mesa.",
    "A equipe acompanha os pedidos em tempo real e imprime comandas. Pelo painel, configura pausas, horários e meios de pagamento. Para o cliente, implementei notificações, promoções e o resgate de pontos.",
  ],
  "abdiel-ferreira": [
    "Desenvolvi o site para que pacientes conheçam a abordagem do psicólogo, tirem dúvidas sobre o acompanhamento e encontrem o caminho para o primeiro contato.",
    "Organizei as etapas do atendimento e as informações sobre psicoterapia em uma interface responsiva com React, TypeScript e Material UI.",
  ],
  primeburguer: [
    "O cliente escolhe os itens e adicionais no cardápio, revisa o carrinho e envia o pedido pelo WhatsApp.",
    "No painel que desenvolvi, a equipe organiza produtos e categorias, consulta o histórico de clientes, atualiza os pedidos em tempo real e imprime as comandas.",
  ],
  "alfred-chat": [
    "A Alfred oferece atendimento automatizado para o comércio. Como freelancer, desenvolvi a página que apresenta o produto aos lojistas.",
    "Usei React e TypeScript na interface, Styled Components nos estilos e React Slick no carrossel que demonstra o serviço.",
  ],
  "jl-solutec": [
    "A JL Solutec precisava apresentar os serviços prediais e receber contatos de potenciais clientes. Desenvolvi o site, configurei a hospedagem e as contas de e-mail.",
    "Integrei o formulário com EmailJS e organizei as empresas parceiras em um carrossel.",
  ],
  portfolio: [
    "Criei um painel para manter este portfólio sem precisar editar o site a cada novo projeto. O editor permite publicar trabalhos, alterar informações e administrar galerias.",
    "Integrei o front-end em React a uma API em Node.js e Express. Os projetos ficam no MongoDB, as imagens no Cloudinary e as operações administrativas exigem autenticação por JWT.",
  ],
  "poupa-mais": [
    "Desenvolvi uma aplicação para registrar receitas e despesas por categoria. Além da listagem com filtros, o painel mostra saldo, entradas, saídas e o fluxo mensal em gráficos.",
    "Incluí cadastro, autenticação e gerenciamento do perfil e da segurança da conta.",
  ],
};

// A posição acompanha cada URL da galeria original, nunca uma nova imagem enviada pelo painel.
export const captions: Record<string, string[]> = {
  katallo: ["Cardápio no celular", "Painel de vendas por canal", "Pontos, cupons e recuperação de clientes", "Fila de pedidos em preparo", "Escolha de produto no celular", "Painel de pedidos por etapa"],
  "grego-burgue": ["Carrinho do cliente", "Lista de produtos no celular", "Promoção do dia e clube de pontos"],
  "abdiel-ferreira": ["Apresentação do psicólogo", "Contato e informações de atendimento", "Demandas atendidas", "Etapas do acompanhamento"],
  primeburguer: ["Resumo do carrinho", "Opções de pedido", "Indicadores de vendas", "Vendas por período", "Gestão de produtos", "Lista de itens", "Módulos do painel administrativo", "Página inicial no celular"],
  "alfred-chat": ["Dúvidas frequentes", "Página inicial", "Apresentação do produto", "Benefícios do produto", "Atendimento automatizado", "Comparação com chatbots", "Recursos do agente de IA"],
  "jl-solutec": ["Formulário de contato", "Empresas parceiras", "Tipos de serviço", "Serviços prediais", "Página inicial"],
  portfolio: ["Lista de projetos", "Edição de projeto", "Cadastro de projeto"],
  "poupa-mais": ["Saldo no celular", "Navegação móvel", "Edição de transação", "Categorias", "Histórico de transações", "Fluxo mensal no tema escuro", "Fluxo mensal no tema claro"],
};
