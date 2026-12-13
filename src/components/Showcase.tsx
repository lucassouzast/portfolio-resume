import { useEffect, useState } from "react";
import { archive, prepareProjects, type Work } from "../catalog/projects";
import type { ProjectType } from "../services/portfolioApi";
import { Icon } from "./Icon";
import ProjectDialog, { ProjectImage } from "./ProjectDialog";

const groups = [
  { key: "completed", label: "Trabalhos" },
  { key: "learning", label: "Estudos" },
] as const;

function WorkButton({ work, onOpen, feature }: { work: Work; onOpen: () => void; feature: boolean }) {
  return (
    <button type="button" className={feature ? "work feature" : "work"}
      aria-haspopup="dialog" onClick={onOpen}>
      <span className="work-visual" data-kind={work.slug} aria-hidden="true">
        <span className="work-window">
          <ProjectImage src={work.thumb} alt=""/>
        </span>
        {feature && work.phone && <span className="work-phone"><ProjectImage src={work.phone} alt=""/></span>}
      </span>
      <span className="work-copy">
        <span className="work-heading"><strong>{work.title}</strong><Icon name="external" size={24}/></span>
        {work.category && <span className="work-category">{work.category}</span>}
        {feature && <>
          <span className="work-pitch">{work.intro}</span>
          <span className="text-link">Ver projeto <Icon name="arrow" size={18}/></span>
        </>}
      </span>
    </button>
  );
}

export default function Showcase() {
  const [items, setItems] = useState(archive);
  const [group, setGroup] = useState<ProjectType>("completed");
  const [project, setProject] = useState<Work>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!import.meta.env.VITE_API_BASE_URL && !import.meta.env.DEV) return;
    const controller = new AbortController();
    import("../services/api")
      .then(({ api }) => api.get("/projects", { signal: controller.signal, timeout: 45000 }))
      .then(({ data }) => {
        if (!controller.signal.aborted) setItems(prepareProjects(data));
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [attempt]);

  const visible = items.filter(p => group === (p.type ?? "completed"));
  return (
    <section className="showcase bound section" id="projects" aria-labelledby="project-heading">
      <div className="section-top">
        <h2 id="project-heading">Projetos</h2>
        <div className="groups" role="group" aria-label="Filtrar projetos">
          {groups.map(({ key, label }) => <button type="button" key={key}
            aria-pressed={group === key} onClick={() => setGroup(key)}>
            {label} <span className="mono">{items.filter(i => key === (i.type ?? "completed")).length}</span>
          </button>)}
        </div>
      </div>
      {failed && <div className="cache-note" role="status">Exibindo a seleção salva. <button type="button" className="text-link" onClick={() => { setFailed(false); setAttempt(i => i + 1); }}>Atualizar</button></div>}
      <div className="works">
        {visible.map((work, i) => <WorkButton work={work} key={work.id} onOpen={() => setProject(work)} feature={i === 0}/>)}
        {!visible.length && <p role="status">Ainda não há projetos nesta seleção.</p>}
      </div>
      {project && <ProjectDialog project={project} onDismiss={() => setProject(undefined)} />}
    </section>
  );
}
