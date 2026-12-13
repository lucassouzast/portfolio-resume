import { useEffect, useState, type FormEvent } from "react";
import { webUrl } from "../catalog/projects";
import ProjectEditor from "../components/admin/ProjectEditor";
import {
  GetProjectByIdService,
  ListProjectsService,
  LoginService,
  type Project,
} from "../services/portfolioApi";
import "./admin.css";

function Login({ onLogin }: { onLogin: (token: string) => void }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username")).trim();
    const password = String(form.get("password"));
    if (!username) {
      setError("Informe seu usuário.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { data } = await LoginService({ username, password });
      if (!data.token) throw new Error();
      onLogin(data.token);
    } catch (err) {
      setError(err instanceof Error && /network|timeout/i.test(err.message)
        ? "O servidor não respondeu. Verifique a conexão e tente novamente."
        : "Não foi possível entrar. Confira o usuário e a senha e tente novamente.");
      setBusy(false);
    }
  }

  return (
    <main className="adm-login">
      <form onSubmit={submit}>
        <h1>Entrar no painel</h1>
        <label>
          Usuário
          <input name="username" autoComplete="username" required readOnly={busy} />
        </label>
        <label>
          Senha
          <input name="password" type="password" autoComplete="current-password" required readOnly={busy} />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="adm-primary" disabled={busy} type="submit">
          {busy ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}

function ProjectLink({ url, label, title }: { url?: string; label: string; title: string }) {
  const href = webUrl(url);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${title} (nova aba)`}>
      {label}
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16">
        <path d="M3 13 13 3M4 3h9v9" />
      </svg>
    </a>
  );
}

function ProjectList({ token }: { token: string }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState(false);
  const [opening, setOpening] = useState("");
  const [openError, setOpenError] = useState("");
  const [editor, setEditor] = useState<Project | "new" | null>(null);
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let active = true;
    ListProjectsService(token)
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error();
        if (active) setProjects([...data].reverse());
      })
      .catch(() => { if (active) setListError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token, refresh]);

  function reload() {
    setListError(false);
    setLoading(true);
    setRefresh((version) => version + 1);
  }

  async function edit(id: string) {
    if (opening) return;
    setStatus("");
    setOpenError("");
    setOpening(id);
    try {
      const { data } = await GetProjectByIdService(token, id);
      if (data._id !== id) throw new Error();
      setEditor(data);
    } catch {
      setOpenError(id);
    } finally {
      setOpening("");
    }
  }

  function finish(message: string) {
    setEditor(null);
    setStatus(message);
    setQuery("");
    reload();
  }

  const term = query.trim().toLocaleLowerCase("pt-BR");
  const matches = projects.filter((project) =>
    [project.title, ...(project.technologies ?? [])].some(
      (value) => value.toLocaleLowerCase("pt-BR").includes(term),
    ),
  );

  return (
    <main className="adm-projects">
      <div className="adm-toolbar">
        <h1>Projetos</h1>
        <button
          className="adm-primary"
          type="button"
          disabled={Boolean(opening)}
          onClick={() => {
            setOpenError("");
            setStatus("");
            setEditor("new");
          }}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
            <path d="M9 2v14M2 9h14" />
          </svg>
          Novo projeto
        </button>
      </div>
      {status && <p className="adm-success" role="status">{status}</p>}
      {loading ? (
        <p className="adm-notice" role="status">Carregando projetos…</p>
      ) : listError ? (
        <div className="adm-notice">
          <p role="alert">Não foi possível carregar a lista de projetos.</p>
          <button type="button" onClick={reload}>Tentar novamente</button>
        </div>
      ) : projects.length === 0 ? (
        <p className="adm-notice">Use “Novo projeto” para cadastrar o primeiro trabalho do portfólio.</p>
      ) : (
        <>
          <div className="adm-search">
            <input
              type="search"
              aria-label="Buscar por título ou tecnologia"
              placeholder="Buscar por título ou tecnologia"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <span role="status" className="adm-count">
              {matches.length} {matches.length === 1 ? "projeto" : "projetos"}
            </span>
          </div>
          {!matches.length && (
            <div className="adm-notice">
              Nenhum projeto encontrado.
              <button type="button" onClick={() => setQuery("")}>Limpar busca</button>
            </div>
          )}
          <ul className="adm-list">
            {matches.map((project) => (
              <li key={project._id}>
                <div className="adm-row">
                  <span className="adm-thumbnail">
                    {project.image && <img alt="" src={project.image} loading="lazy" />}
                  </span>
                  <span className="adm-summary">
                    <strong>{project.title}</strong>
                    <span className="adm-excerpt">{project.description}</span>
                    <span className="adm-tech">{project.technologies?.join(", ")}</span>
                  </span>
                  <span className="adm-type">{project.type === "learning" ? "Acadêmico" : "Completo"}</span>
                  <button
                    type="button"
                    className="adm-edit"
                    aria-label={`${opening === project._id ? "Abrindo" : "Editar"} ${project.title}`}
                    aria-disabled={Boolean(opening)}
                    onClick={() => edit(project._id)}
                  >
                    {opening === project._id ? "Abrindo…" : "Editar"}
                  </button>
                </div>
                {(project.githubLink || project.liveUrl) && (
                  <div className="adm-links">
                    <ProjectLink title={project.title} label="GitHub" url={project.githubLink} />
                    <ProjectLink title={project.title} label="Ver projeto" url={project.liveUrl} />
                  </div>
                )}
                {openError === project._id && (
                  <p role="alert">Não foi possível abrir o projeto. Tente novamente ou entre de novo no painel.</p>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      {editor && (
        <ProjectEditor
          project={editor === "new" ? undefined : editor}
          token={token}
          onFinish={finish}
          onClose={() => setEditor(null)}
        />
      )}
    </main>
  );
}

export default function AdminPanelPage() {
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem("token") ?? "";
    } catch {
      return "";
    }
  });

  function changeSession(value: string) {
    setToken(value);
    try {
      if (value) localStorage.setItem("token", value);
      else localStorage.removeItem("token");
    } catch {
      // Se o navegador bloquear o armazenamento, a sessão dura somente até a página ser recarregada.
    }
  }

  return (
    <div className="adm" lang="pt-BR">
      <header className="adm-header">
        <a href="/">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
            <path d="M18 10H2m7-7-7 7 7 7" />
          </svg>
          Portfólio
        </a>
        {token && <button type="button" onClick={() => changeSession("")}>Sair</button>}
      </header>
      {token ? <ProjectList token={token} /> : <Login onLogin={changeSession} />}
    </div>
  );
}
