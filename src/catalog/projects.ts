import type { Project, ProjectType } from "../services/portfolioApi";
import published from "./published.json";
import { captions, caseNotes } from "./editions";

const notes: Record<string, [string, string]> = {
  katallo: ["SaaS para restaurantes", "Um pedido passa pela cozinha, pelo caixa e pela impressora. No Katallo, conectei essas etapas em tempo real, com dados separados por restaurante."],
  "grego-burgue": ["Delivery e atendimento no salão", "O cliente pode pedir por QR Code na mesa, para entrega ou retirada. A cozinha acompanha a fila, e o cliente acumula pontos a cada pedido."],
  "abdiel-ferreira": ["Site de psicologia", "Um espaço para conhecer a abordagem do psicólogo Abdiel Ferreira e entender como funciona o acompanhamento antes do primeiro contato."],
  primeburguer: ["Cardápio e gestão de pedidos", "O pedido montado no cardápio segue para o WhatsApp. No painel, a equipe acompanha as vendas e imprime as comandas."],
  "alfred-chat": ["Site de produto", "Uma página para apresentar a empresas como o Alfred automatiza o atendimento pelo WhatsApp."],
  "jl-solutec": ["Site institucional", "Serviços prediais, empresas parceiras e um caminho direto para solicitar orçamento por e-mail."],
  portfolio: ["Gestão de conteúdo", "O painel e a API deste portfólio. Consigo publicar projetos e organizar suas imagens sem alterar o código da página."],
  "poupa-mais": ["Finanças pessoais", "Um painel para registrar transações, filtrar lançamentos e entender o que mudou no saldo ao longo do mês."],
};

const corrections: Record<string, string> = {
  "Porfolio Painel": "Painel do portfólio",
  "Psicologo Abdiel Ferreira": "Psicólogo Abdiel Ferreira",
};
const known = new Map(published.map(p => [p._id, p]));

export function webUrl(value?: string) {
  const raw = value?.trim();
  if (!raw) return;
  try {
    const url = new URL(/^[\w.-]+\.[a-z]{2,}(?:[/?#]|$)/i.test(raw) ? "https://" + raw : raw);
    if (["https:", "http:"].includes(url.protocol)) return url.href;
  } catch {
    return;
  }
}

function present(p: Project) {
  const source = known.get(p._id);
  const slug = source?.slug ?? p._id;
  const base = "/projetos/" + slug + "/";
  const localImage = (url?: string) => {
    if (source && url) {
      const index = source.images.findIndex(item => item.imageUrl === url);
      if (index !== -1) return base + (index + 1) + ".webp";
      if (url === source.image && url.startsWith("https://res.cloudinary.com/")) return base + "capa.webp";
    }
    return webUrl(url);
  };
  const title = corrections[p.title] ?? p.title;
  const sameText = source?.title === p.title && source.description === p.description;
  const original = p.description.replace(/\p{Cc}+/gu, " ").trim();
  const description = sameText ? caseNotes[slug]?.join("•") ?? original : original;
  const gallery = [...new Set((p.images ?? []).map(img => localImage(img.imageUrl)).filter((src): src is string => !!src))];
  const cover = localImage(p.image);
  const art = source && source.image === p.image && source.title === p.title &&
    source.images.every((entry, i) => p.images?.[i]?.imageUrl === entry.imageUrl);
  const [category, intro] = sameText
    ? notes[slug] ?? [] : [];
  const technologies = Array.isArray(p.technologies) ? p.technologies.filter(t => typeof t === "string") : [];
  const liveUrl = webUrl(p.liveUrl);
  const githubLink = webUrl(p.githubLink);
  return {
    id: p._id, slug, title, description, liveUrl, githubLink, technologies,
    type: p.type, category: category ?? technologies.slice(0, 3).join(" · "),
    intro: intro ?? description.split("•")[0],
    thumb: art ? base + "miniatura.webp" : cover ?? gallery[0],
    phone: art && slug === "katallo" ? base + "1.webp" : undefined,
    gallery: gallery.length ? gallery : cover ? [cover] : [],
    captions: art ? captions[slug] : undefined,
  };
}

export type Work = ReturnType<typeof present>;

export function prepareProjects(items: Project[]) {
  if (!Array.isArray(items)) throw new Error("Formato de catálogo inválido");
  return items.filter(item => item && typeof item._id === "string" &&
      typeof item.title === "string" && typeof item.description === "string")
    .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
    .map(present);
}

export const archive = prepareProjects(published.map(p => ({ ...p, type: p.type as ProjectType })));
