import { useEffect, useRef, useState } from "react";
import { GitHub, Icon } from "../components/Icon";
import Showcase from "../components/Showcase";

const social = {
  LinkedIn: "https://www.linkedin.com/in/lucassouza-js/",
  GitHub: "https://github.com/lucassouzast",
  Instagram: "https://www.instagram.com/lucassouza.__/",
};

const layers = [
  {
    name: "Interface",
    headline: "Do cardápio à cozinha",
    text: "No Grego Burgue, o pedido pode começar em casa, no balcão ou por um QR Code na mesa. Desenvolvi o checkout para esses caminhos e o painel que organiza a fila em tempo real.",
    tools: "React, TypeScript, Material UI, Vite",
  },
  {
    name: "Serviços",
    headline: "O pedido não pode parar",
    text: "No Katallo, separei a liberação do pedido, o preparo e a impressão em filas de processamento. O Socket.IO leva as mudanças de estado às telas da operação.",
    tools: "Node.js, Express, Socket.IO, Redis, BullMQ",
  },
  {
    name: "Dados",
    headline: "Um banco por restaurante",
    text: "Projetei o Katallo com dados isolados por estabelecimento. Nas integrações com Mercado Pago e Asaas, tratei confirmações repetidas e a reconciliação dos eventos de pagamento.",
    tools: "MongoDB, Mongoose, APIs REST, webhooks",
  },
];

function Masthead() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header className="masthead bound" onKeyDown={event => {
      if (open && event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <a className="brand" href="#home" aria-label="Lucas Souza, início" onClick={() => setOpen(false)}>
        <img src="/ls.svg" width="55" height="32" alt=""/>
      </a>
      <button type="button" className="menu-button" aria-controls="navigation" ref={menuButton}
        aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Fechar" : "Menu"} <Icon name={open ? "close" : "menu"} />
      </button>
      <nav id="navigation" data-open={open} aria-label="Navegação principal" onClick={() => setOpen(false)}>
        <a href="#projects">Projetos</a>
        <a href="#skills">Experiência</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="linkedin text-link" href={social.LinkedIn} target="_blank" rel="noreferrer">LinkedIn <Icon name="external" size={15}/></a>
    </header>
  );
}

function ExplodedView({ onSelect }: { onSelect: (index: number) => void }) {
  return (
    <div className="diagram" role="group" aria-label="Conheça minha experiência por camada">
      <div className="plot" aria-hidden="true"/>
      <img className="machine" src="/stack.webp" srcSet="/stack-480.webp 480w, /stack-720.webp 720w, /stack.webp 1180w"
        sizes="(max-width: 760px) 65vw, (max-width: 1540px) 35vw, 510px" width="1180" height="1180" fetchPriority="high"
        alt="Ilustração de três placas sobrepostas: interface, serviços e dados." />
      {layers.map(({ name }, index) =>
        <a key={name} href="#skills" className={"pin pin-" + index} onClick={() => onSelect(index)}
          aria-label={"Ver experiência: " + name}>
          <span>{name}</span><i aria-hidden="true"/>
        </a>
      )}
    </div>
  );
}

function Experience({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  return (
    <section className="bound section experience" id="skills" aria-labelledby="experience-title">
      <div className="bio">
        <h2 id="experience-title">Experiência</h2>
        <p>Sou Lucas Pereira de Souza. Desenvolvo produtos web com React e Node.js, de sites institucionais a sistemas que recebem pedidos, processam pagamentos e imprimem comandas.</p>
        <p>Também trabalho com Next.js, Tailwind e Styled Components. Estou estudando React Native para levar essa experiência ao celular.</p>
        <a className="text-link" href="https://github.com/lucassouzast/katallo-architecture-case" target="_blank" rel="noreferrer">Arquitetura do Katallo <Icon name="external" size={16}/></a>
      </div>
      <div className="chapters">
        {layers.map(({ name, headline, text, tools }, index) => {
          const expanded = selected === index;
          return <div className="chapter" key={name}>
            <h3><button type="button" aria-expanded={expanded} aria-controls={"layer-" + index}
              onClick={() => onSelect(expanded ? -1 : index)}>
              <span>{name}</span><Icon name={expanded ? "minus" : "plus"} />
            </button></h3>
            <div className="details" id={"layer-" + index} hidden={!expanded}>
              <h4>{headline}</h4><p>{text}</p><p className="mono">{tools}</p>
            </div>
          </div>;
        })}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contato" className="contact">
      <div className="bound">
        <div className="contact-message">
          <h2>Vamos conversar<span>?</span></h2>
          <div className="social">
            {Object.entries(social).map(([title, url]) =>
              <a key={url} className="text-link" href={url} target="_blank" rel="noreferrer">
                {title} <Icon name="external" size={17} />
              </a>)}
          </div>
        </div>
        <div className="signoff">
          <span>© {new Date().getFullYear()} Lucas Souza</span>
          <a className="text-link" href="#home">Voltar ao início <Icon name="up" size={16}/></a>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="portfolio" id="home">
      <a className="skip" href="#main">Pular para o conteúdo</a>
      <Masthead/>
      <main id="main">
        <section className="hero bound" aria-labelledby="name">
          <div className="hero-copy">
            <h1 id="name">Lucas<br/>Souza<span>.</span></h1>
            <p className="role">Desenvolvedor Full Stack</p>
            <p className="statement">Crio sistemas em React e Node.js, do pedido no celular à impressão na cozinha.</p>
            <div className="actions">
              <a className="primary" href="#projects">Ver projetos <Icon name="down" size={18}/></a>
              <a className="text-link" href={social.GitHub} target="_blank" rel="noreferrer"><GitHub/> GitHub <Icon name="external" size={14}/></a>
            </div>
          </div>
          <ExplodedView onSelect={setSelected}/>
        </section>
        <Showcase/>
        <Experience selected={selected} onSelect={setSelected}/>
      </main>
      <Contact/>
    </div>
  );
}
