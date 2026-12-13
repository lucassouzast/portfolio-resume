import { webUrl } from "../../catalog/projects";
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CreateProjectService,
  DeleteProjectService,
  UpdateProjectService,
  UploadProjectImageService,
  UploadProjectImagesService,
  type Project,
  type ProjectImage,
  type ProjectType,
} from "../../services/portfolioApi";

type Props = {
  token: string;
  project?: Project;
  onFinish: (message: string) => void;
  onClose: () => void;
};

type Media = File | ProjectImage;

function Preview({ image, alt }: { image: Media; alt: string }) {
  const [preview, setPreview] = useState<string>();
  useLayoutEffect(() => {
    if (!(image instanceof File)) return;
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const src = image instanceof File ? preview : image.imageUrl;
  return src ? <img src={src} alt={alt} /> : null;
}

function Modal({ labelId, onCancel, children }: {
  labelId: string;
  onCancel: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelId}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onCancel();
      }}
    >
      {children}
    </dialog>
  );
}

function failMessage(error: unknown, fallback: string) {
  if (!(error instanceof Error)) return fallback;
  if (/network|timeout/i.test(error.message)) return "O servidor não respondeu. Confira a conexão e tente novamente.";
  if (/token|unauthorized|401/i.test(error.message)) return "Sessão inválida. Entre novamente no painel.";
  if (/413|too large/i.test(error.message)) return "Arquivo muito grande. Escolha uma imagem menor.";
  return fallback;
}

export default function ProjectEditor({ token, project, onFinish, onClose }: Props) {
  const [cover, setCover] = useState<Media | undefined>(() =>
    project?.image ? { imageUrl: project.image, imagePublicId: project.imagePublicId } : undefined,
  );
  const [gallery, setGallery] = useState<Media[]>(project?.images ?? []);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState("");
  const [confirm, setConfirm] = useState<"delete" | "discard" | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [dirty, setDirty] = useState(false);
  const busy = Boolean(progress);

  useEffect(() => {
    if (!dirty && !busy) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, busy]);

  function close() {
    if (busy) return;
    if (dirty) setConfirm("discard");
    else onClose();
  }

  async function removeProject() {
    if (!project || busy) return;
    setProgress("Excluindo…");
    setDeleteError("");
    try {
      await DeleteProjectService(token, project._id);
      onFinish("Projeto excluído.");
    } catch (err) {
      setDeleteError(failMessage(err, "Não foi possível excluir o projeto. Tente novamente."));
      setProgress("");
    }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || confirm) return;
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    const title = field("title");
    const description = field("description");
    const technologies = field("technologies").split(",").map((tech) => tech.trim()).filter(Boolean);
    const githubLink = field("githubLink");
    const liveUrl = field("liveUrl");
    const type = field("type") as ProjectType;

    if (!title || !description || !technologies.length) {
      setError("Preencha o título, a descrição e pelo menos uma tecnologia.");
      return;
    }
    if ([githubLink, liveUrl].some((link) => link && !/^https?:\/\//i.test(link))) {
      setError("Use links que comecem com https:// ou http://.");
      return;
    }
    if (!cover) {
      setError("Escolha uma imagem de capa.");
      return;
    }

    setError("");
    let failure = "Não foi possível enviar a capa. Tente novamente.";
    try {
      // Guarde cada envio concluído para não repetir os uploads se a próxima requisição falhar.
      let uploaded = cover;
      if (uploaded instanceof File) {
        setProgress("Enviando capa…");
        const { data } = await UploadProjectImageService(token, uploaded);
        if (!data.imageUrl) throw new Error();
        uploaded = data;
        setCover(uploaded);
      }
      const images = gallery.filter((image): image is ProjectImage => !(image instanceof File));
      const files = gallery.filter((image): image is File => image instanceof File);
      if (files.length) {
        failure = "Não foi possível enviar a galeria completa. Tente novamente.";
        setProgress("Enviando galeria…");
        const { data } = await UploadProjectImagesService(token, files);
        if (data.images?.length !== files.length || data.images.some((image) => !image.imageUrl)) {
          throw new Error();
        }
        images.push(...data.images);
        setGallery(images);
      }

      failure = "Não foi possível salvar o projeto. Confira os dados e tente novamente.";
      setProgress("Salvando…");
      const payload = {
        title,
        description,
        technologies,
        type,
        image: uploaded.imageUrl,
        imagePublicId: uploaded.imagePublicId,
        images,
        githubLink: githubLink || (project?.githubLink ? "" : undefined),
        liveUrl: liveUrl || (project?.liveUrl ? "" : undefined),
      };
      if (project) {
        await UpdateProjectService(token, project._id, payload);
        onFinish("Alterações salvas.");
      } else {
        await CreateProjectService(token, payload);
        onFinish("Projeto cadastrado.");
      }
    } catch (err) {
      setProgress("");
      setError(failMessage(err, failure));
    }
  }

  return (
    <Modal labelId="adm-editor-title" onCancel={close}>
      <form className="adm-editor" onSubmit={save} onChange={() => setDirty(true)}>
        <header>
          <h2 id="adm-editor-title">{project ? "Editar projeto" : "Novo projeto"}</h2>
          <button type="button" aria-label="Fechar" disabled={busy} onClick={close}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
              <path d="M3 3l14 14M17 3 3 17" />
            </svg>
          </button>
        </header>
        <div className="adm-fields">
          <fieldset disabled={busy}>
            <label>
              Título
              <input name="title" required defaultValue={project?.title} />
            </label>
            <label>
              Descrição
              <textarea name="description" rows={3} required defaultValue={project?.description} />
            </label>
            <div className="adm-classification">
              <label>
                Tecnologias
                <input
                  name="technologies"
                  placeholder="Separe por vírgulas"
                  required
                  defaultValue={project?.technologies?.join(", ")}
                />
              </label>
              <label>
                Tipo de projeto
                <select name="type" defaultValue={project?.type ?? "completed"}>
                  <option value="completed">Completo</option>
                  <option value="learning">Acadêmico</option>
                </select>
              </label>
            </div>
            <label>
              GitHub (opcional)
              <input type="url" name="githubLink" placeholder="https://" defaultValue={project?.githubLink} />
            </label>
            <label>
              Site do projeto (opcional)
              <input type="url" name="liveUrl" placeholder="https://" defaultValue={webUrl(project?.liveUrl) ?? project?.liveUrl} />
            </label>
          </fieldset>
          <fieldset className="adm-media" disabled={busy}>
            <div>
              <h3>Imagem de capa</h3>
              <label className="adm-picker adm-cover">
                {cover && <Preview image={cover} alt="Prévia da capa" />}
                <span>{cover ? "Trocar capa" : "Escolher capa"}</span>
                <input
                  type="file"
                  accept="image/*"
                  aria-label={cover ? "Trocar capa" : "Escolher capa"}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    event.target.value = "";
                    if (file.type && !file.type.startsWith("image/")) {
                      setError("Escolha uma imagem para a capa.");
                      return;
                    }
                    setError("");
                    setCover(file);
                  }}
                />
              </label>
              {cover instanceof File && <p className="adm-filename">{cover.name}</p>}
            </div>
            <div>
              <h3>Galeria (opcional)</h3>
              <label className="adm-picker">
                Adicionar imagens
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  aria-label="Adicionar imagens"
                  onChange={(event) => {
                    const files = Array.from(event.target.files ?? []);
                    event.target.value = "";
                    if (files.some((file) => file.type && !file.type.startsWith("image/"))) {
                      setError("Selecione apenas imagens para a galeria.");
                      return;
                    }
                    setError("");
                    setGallery((current) => [...current, ...files]);
                  }}
                />
              </label>
              {gallery.length > 0 && (
                <ul className="adm-gallery">
                  {gallery.map((image, index) => (
                    <li key={index}>
                      <Preview image={image} alt={`Imagem ${index + 1}`} />
                      <button
                        type="button"
                        aria-label={`Remover imagem ${index + 1}`}
                        onClick={() => {
                          setDirty(true);
                          setGallery((current) => current.filter((_, i) => i !== index));
                        }}
                      >
                        Remover
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {project && (
              <button type="button" className="adm-danger-link" onClick={() => {
                setDeleteError("");
                setConfirm("delete");
              }}>
                Excluir projeto
              </button>
            )}
          </fieldset>
        </div>
        <footer>
          {error && <p role="alert">{error}</p>}
          <div className="adm-actions">
            <button type="button" disabled={busy} onClick={close}>Cancelar</button>
            <button className="adm-primary" type="submit" disabled={busy} aria-live="polite">
              {progress || (project ? "Salvar alterações" : "Adicionar projeto")}
            </button>
          </div>
        </footer>
      </form>
      {confirm && (
        <Modal labelId="adm-confirm-title" onCancel={() => { if (!busy) setConfirm(null); }}>
          <div className="adm-confirm">
            <h2 id="adm-confirm-title">{confirm === "delete" ? "Excluir projeto?" : "Descartar alterações?"}</h2>
            {confirm === "delete" ? (
              <p>Você vai excluir <strong>{project?.title}</strong> do portfólio. Essa ação não pode ser desfeita.</p>
            ) : (
              <p>As alterações que você fez ainda não foram salvas.</p>
            )}
            {deleteError && confirm === "delete" && <p role="alert">{deleteError}</p>}
            <div className="adm-actions">
              <button type="button" disabled={busy} onClick={() => setConfirm(null)}>Cancelar</button>
              <button
                type="button"
                className="adm-destructive"
                disabled={busy}
                onClick={confirm === "delete" ? removeProject : onClose}
              >
                {confirm === "delete" ? progress || "Excluir" : "Descartar"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </Modal>
  );
}
