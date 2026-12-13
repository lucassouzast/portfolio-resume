import { useLayoutEffect, useRef, useState } from "react";
import type { Work } from "../catalog/projects";
import { Icon } from "./Icon";

export function ProjectImage({ src, alt, eager = false }: { src?: string; alt: string; eager?: boolean }) {
  const [failed, setFailed] = useState<string>();
  if (!src || src === failed) return <span className="no-image">Imagem indisponível</span>;
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} onError={() => setFailed(src)} />;
}

export default function ProjectDialog({ project, onDismiss }: { project: Work; onDismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [wide, setWide] = useState(false);
  const total = project.gallery.length;
  const touch = useRef<{ x: number; y: number } | null>(null);
  const caption = project.captions?.[index] ?? "Tela " + (index + 1);
  const move = (by: number) => setIndex(i => (i + total + by) % total);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className={"case-dialog" + (wide ? " is-wide" : "")}
      aria-labelledby="case-title"
      onClick={event => {
        if (event.target !== ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) onDismiss();
      }}
      onCancel={event => {
        event.preventDefault();
        if (wide) setWide(false);
        else onDismiss();
      }}
      onKeyDown={event => {
        if (total <= 1) return;
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}>
      <div className="case-top">
        <h2 id="case-title">{project.title}</h2>
        <button type="button" className="round" aria-label="Fechar projeto" onClick={onDismiss}><Icon name="close"/></button>
      </div>
      <div className="case-content">
        {total > 0 && <div className="case-media">
          <div className="case-screen" key={index}
            onTouchStart={event => {
              const point = event.touches[0];
              touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
            }}
            onTouchEnd={event => {
              if (wide || total <= 1 || !touch.current) return;
              const point = event.changedTouches[0];
              const dx = point.clientX - touch.current.x;
              const dy = point.clientY - touch.current.y;
              if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 2)) move(dx < 0 ? 1 : -1);
              touch.current = null;
            }}>
            <ProjectImage src={project.gallery[index]} alt={project.title + ": " + caption} eager/>
          </div>
          <p className="case-caption">{caption}</p>
          <div className="case-controls">
            <button className="text-link" type="button" onClick={() => setWide(!wide)}>
              <Icon name={wide ? "reduce" : "expand"} size={17}/>{wide ? "Reduzir" : "Ampliar"}
            </button>
            {total > 1 && <>
              <button type="button" className="round" aria-label="Imagem anterior" onClick={() => move(-1)}><Icon name="prev"/></button>
              <span className="counter mono" aria-live="polite" aria-atomic="true">{index + 1} / {total}</span>
              <button type="button" className="round" aria-label="Próxima imagem" onClick={() => move(1)}><Icon name="arrow"/></button>
            </>}
          </div>
        </div>}
        {!wide && <article className="case-info">
          {project.category && <h3>{project.category}</h3>}
          {project.description.split("•").filter(Boolean).map((part, i) => <p key={i}>{part.trim()}</p>)}
          {project.technologies.length > 0 && <details>
            <summary>Tecnologias ({project.technologies.length})</summary>
            <p>{project.technologies.join(" · ")}</p>
          </details>}
          <div className="case-links">
            {project.liveUrl && <a className="primary" href={project.liveUrl} target="_blank" rel="noreferrer">Visitar site <Icon name="external" size={17}/></a>}
            {project.githubLink && <a className="text-link" href={project.githubLink} target="_blank" rel="noreferrer">
              {project.githubLink.includes("katallo-architecture-case") ? "Ver arquitetura" : "Ver no GitHub"} <Icon name="external" size={16}/>
            </a>}
          </div>
        </article>}
      </div>
    </dialog>
  );
}
