import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Loading from "../components/Loading";
import ProjectCard from "../components/ProjectCard";
import {
  CreateProjectService,
  DeleteProjectService,
  GetProjectByIdService,
  ListProjectsService,
  LoginService,
  type Project,
  type ProjectImage,
  type ProjectType,
  UpdateProjectService,
  UploadProjectImageService,
  UploadProjectImagesService,
} from "../services/portfolioApi";

const textFieldSx = {
  "& .MuiInputBase-input": { color: "#ffffff" },
  "& .MuiInputLabel-root": { color: "#ffffff" },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#ffffff",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#ffffff",
  },
} as const;

const loginPageSx = {
  background: "linear-gradient(45deg, #0f172a, #111827)",
} as const;

const loginPaperSx = {
  p: 4,
  width: 320,
  background:
    "linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(17, 24, 39, 0.95))",
  border: "1px solid rgba(148, 163, 184, 0.2)",
  boxShadow: "0 20px 60px rgba(15, 23, 42, 0.6)",
} as const;

const primaryGradientButtonSx = {
  py: 1.2,
  fontWeight: 700,
  textTransform: "none",
  background: "linear-gradient(120deg, #f97316 0%, #ef4444 100%)",
  boxShadow: "0 12px 30px rgba(239, 68, 68, 0.4)",
  "&:hover": {
    background: "linear-gradient(120deg, #fb923c 0%, #f43f5e 100%)",
  },
} as const;

const adminPageContainerSx = {
  minHeight: "100vh",
  background:
    "radial-gradient(1200px 600px at 20% -10%, rgba(255, 181, 167, 0.35), transparent 60%), radial-gradient(1200px 600px at 110% 10%, rgba(120, 149, 255, 0.35), transparent 60%), linear-gradient(180deg, #0f172a 0%, #111827 100%)",
  color: "#ffffff",
  px: { xs: 2, md: 8 },
  py: { xs: 2, md: 4 },
} as const;

const adminFormPaperSx = {
  p: { xs: 2.5, md: 3 },
  width: "100%",
  background:
    "linear-gradient(145deg, rgba(30, 41, 59, 0.95), rgba(17, 24, 39, 0.95))",
  border: "1px solid rgba(148, 163, 184, 0.2)",
  boxShadow: "0 20px 60px rgba(15, 23, 42, 0.6)",
} as const;

const logoutButtonSx = {
  borderColor: "rgba(248, 113, 113, 0.6)",
  color: "#fecaca",
  "&:hover": {
    borderColor: "#f87171",
    backgroundColor: "rgba(248, 113, 113, 0.12)",
  },
} as const;

const submitButtonSx = {
  py: 1.4,
  fontWeight: 700,
  textTransform: "none",
  background: "linear-gradient(120deg, #f97316 0%, #ef4444 100%)",
  boxShadow: "0 12px 30px rgba(239, 68, 68, 0.4)",
  "&:hover": {
    background: "linear-gradient(120deg, #fb923c 0%, #f43f5e 100%)",
  },
  "&.Mui-disabled": {
    background: "rgba(148, 163, 184, 0.25)",
    color: "rgba(255, 255, 255, 0.7)",
  },
} as const;

const uploadSelectButtonSx = {
  py: 1.1,
  fontWeight: 700,
  textTransform: "none",
  borderColor: "rgba(248, 113, 113, 0.55)",
  color: "#fecaca",
  backgroundColor: "rgba(248, 113, 113, 0.08)",
  "&:hover": {
    borderColor: "rgba(248, 113, 113, 0.85)",
    backgroundColor: "rgba(248, 113, 113, 0.16)",
  },
} as const;

const AdminPanelPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [error, setError] = useState("");
  const [projectsLoading, setProjectsLoading] = useState(
    Boolean(localStorage.getItem("token")),
  );
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [galleryImages, setGalleryImages] = useState<ProjectImage[]>([]);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [githubLink, setGithubLink] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [projectActionLoading, setProjectActionLoading] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [type, setType] = useState<ProjectType>("completed");
  const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null);
  const [galleryFilePreviews, setGalleryFilePreviews] = useState<string[]>([]);
  const imageFileInputRef = useRef<HTMLInputElement | null>(null);
  const galleryFileInputRef = useRef<HTMLInputElement | null>(null);

  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    if (!token) {
      setProjects([]);
      setProjectsLoading(false);
      return;
    }

    const fetchProjects = async () => {
      setProjectsLoading(true);
      try {
        const response = await ListProjectsService(token);
        setProjects(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchProjects();
  }, [token]);

  useEffect(() => {
    if (!submitSuccess) return;
    const timerId = window.setTimeout(() => {
      setSubmitSuccess("");
    }, 2000);

    return () => window.clearTimeout(timerId);
  }, [submitSuccess]);

  useEffect(() => {
    if (!imageFile) {
      setCoverPreviewUrl(null);
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setCoverPreviewUrl(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  useEffect(() => {
    if (galleryFiles.length === 0) {
      setGalleryFilePreviews([]);
      return;
    }

    const previewUrls = galleryFiles.map((file) => URL.createObjectURL(file));
    setGalleryFilePreviews(previewUrls);
    return () => previewUrls.forEach((url) => URL.revokeObjectURL(url));
  }, [galleryFiles]);

  const refreshProjects = async () => {
    const response = await ListProjectsService(token);
    setProjects(response.data);
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setImage("");
    setImageFile(null);
    setGalleryImages([]);
    setGalleryFiles([]);
    setGithubLink("");
    setLiveUrl("");
    setTechnologies("");
    setType("completed");
    setSelectedProjectId(null);
    setUploadError("");
    setUploadSuccess("");
    if (imageFileInputRef.current) {
      imageFileInputRef.current.value = "";
    }
    if (galleryFileInputRef.current) {
      galleryFileInputRef.current.value = "";
    }
  };

  const handleOpenCreateModal = () => {
    resetForm();
    setSubmitError("");
    setUploadError("");
    setUploadSuccess("");
    setFormModalOpen(true);
  };

  const handleCloseFormModal = () => {
    setFormModalOpen(false);
    resetForm();
  };

  const handleSelectProject = async (projectId: string) => {
    setSubmitError("");
    setUploadError("");
    setUploadSuccess("");
    setProjectActionLoading(true);

    try {
      const response = await GetProjectByIdService(token, projectId);
      const project = response.data;
      setSelectedProjectId(project._id);
      setTitle(project.title ?? "");
      setDescription(project.description ?? "");
      setImage(project.image ?? "");
      setImageFile(null);
      setGalleryFiles([]);
      setGalleryImages(project.images ?? []);
      setGithubLink(project.githubLink ?? "");
      setLiveUrl(project.liveUrl ?? "");
      setTechnologies((project.technologies ?? []).join(", "));
      setType(project.type ?? "completed");
      if (imageFileInputRef.current) {
        imageFileInputRef.current.value = "";
      }
      if (galleryFileInputRef.current) {
        galleryFileInputRef.current.value = "";
      }
      setFormModalOpen(true);
    } catch (err: any) {
      setSubmitError(err.message || "Erro ao carregar projeto");
    } finally {
      setProjectActionLoading(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    setSubmitError("");
    setSubmitSuccess("");
    setProjectActionLoading(true);

    try {
      await DeleteProjectService(token, projectId);
      if (selectedProjectId === projectId) {
        resetForm();
      }
      await refreshProjects();
      setSubmitSuccess("Projeto removido com sucesso!");
    } catch (err: any) {
      setSubmitError(err.message || "Erro ao remover projeto");
    } finally {
      setProjectActionLoading(false);
    }
  };

  const handleOpenDeleteDialog = (project: Project) => {
    setProjectToDelete(project);
    setDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setProjectToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!projectToDelete?._id) return;
    await handleDeleteProject(projectToDelete._id);
    handleCloseDeleteDialog();
    setFormModalOpen(false);
  };

  const handleRemoveGalleryImage = (imageUrl: string) => {
    setGalleryImages((current) =>
      current.filter((item) => item.imageUrl !== imageUrl),
    );
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await LoginService({ username, password });
      localStorage.setItem("token", response.data.token);
      setToken(response.data.token);
      setError("");
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!token) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={loginPageSx}
      >
        <Paper sx={loginPaperSx}>
          <Typography
            variant="h5"
            gutterBottom
            textAlign="center"
            sx={{ color: "#ffffff" }}
          >
            Login do Painel
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <Box
            component="form"
            onSubmit={handleLogin}
            sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              label="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              fullWidth
              sx={textFieldSx}
            />
            <TextField
              label="Senha"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              sx={textFieldSx}
            />
            <Button variant="contained" type="submit" sx={primaryGradientButtonSx}>
              Entrar
            </Button>
          </Box>
        </Paper>
      </Box>
    );
  }

  if (projectsLoading) {
    return (
      <Loading
        label="Carregando painel"
        subLabel="Buscando todos os projetos..."
      />
    );
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");
    setUploadError("");
    setUploadSuccess("");
    setSubmitLoading(true);
    let coverUploadCompleted = false;
    let galleryUploadCompleted = false;

    try {
      if (imageFile || galleryFiles.length > 0) {
        setUploadLoading(true);
      }

      let imageValue = image.trim();
      let imagePublicId: string | undefined;
      let imagesValue: ProjectImage[] = [...galleryImages];

      if (imageFile) {
        const uploadResponse = await UploadProjectImageService(token, imageFile);
        imageValue = uploadResponse.data.imageUrl;
        imagePublicId = uploadResponse.data.imagePublicId;
        coverUploadCompleted = true;
        setUploadSuccess("Imagem enviada com sucesso.");
      }

      if (galleryFiles.length > 0) {
        const galleryUploadResponse = await UploadProjectImagesService(
          token,
          galleryFiles,
        );
        imagesValue = [...imagesValue, ...galleryUploadResponse.data.images];
        galleryUploadCompleted = true;
        setUploadSuccess("Imagens enviadas com sucesso.");
      }

      if (!imageValue) {
        throw new Error("Envie uma imagem de capa para o projeto.");
      }

      const payload = {
        title: title.trim(),
        description: description.trim(),
        image: imageValue,
        imagePublicId,
        images: imagesValue,
        githubLink: githubLink.trim() || undefined,
        liveUrl: liveUrl.trim() || undefined,
        technologies: technologies
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean),
        type,
      };

      if (selectedProjectId) {
        await UpdateProjectService(token, selectedProjectId, payload);
        setSubmitSuccess("Projeto atualizado com sucesso!");
      } else {
        await CreateProjectService(token, payload);
        setSubmitSuccess("Projeto adicionado com sucesso!");
      }

      setFormModalOpen(false);
      resetForm();
      await refreshProjects();
    } catch (err: any) {
      if (
        (imageFile && !coverUploadCompleted) ||
        (galleryFiles.length > 0 && !galleryUploadCompleted)
      ) {
        setUploadError(err.message || "Erro ao enviar imagem");
      }
      setSubmitError(err.message || "Erro ao enviar projeto");
    } finally {
      setUploadLoading(false);
      setSubmitLoading(false);
    }
  };

  return (
    <Box sx={adminPageContainerSx}>
      <Box sx={{ maxWidth: 1280, mx: "auto" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: "#ffffff" }}>
               Painel
            </Typography>
            <Button
              variant="contained"
              onClick={handleOpenCreateModal}
              sx={primaryGradientButtonSx}
              disabled={projectActionLoading || submitLoading || uploadLoading}
            >
              Adicionar Projeto
            </Button>
          </Box>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "nowrap" }}>
            <Button
              variant="outlined"
              onClick={() => {
                window.location.href = "/";
              }}
              sx={{
                borderColor: "rgba(148, 163, 184, 0.6)",
                color: "#e2e8f0",
                "&:hover": {
                  borderColor: "#cbd5e1",
                  backgroundColor: "rgba(148, 163, 184, 0.12)",
                },
              }}
            >
              Voltar para Home
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={handleLogout}
              sx={logoutButtonSx}
            >
              Logout
            </Button>
          </Box>
        </Box>

        {submitError && <Alert severity="error" sx={{ mb: 2 }}>{submitError}</Alert>}
        {submitSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {submitSuccess}
          </Alert>
        )}

        <Dialog
          open={formModalOpen}
          onClose={handleCloseFormModal}
          fullWidth
          maxWidth="sm"
          PaperProps={{
            sx: {
              ...adminFormPaperSx,
              background:
                "linear-gradient(145deg, rgba(30, 41, 59, 0.98), rgba(17, 24, 39, 0.98))",
            },
          }}
        >
          <DialogTitle sx={{ color: "#ffffff", fontWeight: 700 }}>
            {selectedProjectId ? "Editar Projeto" : "Adicionar Projeto"}
          </DialogTitle>
          <DialogContent>
            <Typography sx={{ color: "#ffffff", mb: 2 }}>
              Preencha os campos e publique sua nova entrega.
            </Typography>
            {uploadError && <Alert severity="error">{uploadError}</Alert>}
            {uploadSuccess && <Alert severity="success">{uploadSuccess}</Alert>}

            <Box
              component="form"
              onSubmit={handleAddProject}
              sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}
            >
              <TextField
                label="Titulo"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                fullWidth
                sx={textFieldSx}
              />
              <TextField
                label="Descricao"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                fullWidth
                multiline
                minRows={3}
                sx={textFieldSx}
              />

              <Box>
                <Typography variant="body2" sx={{ color: "#ffffff", mb: 1 }}>
                  Upload de imagem
                </Typography>
                <Button
                  variant="outlined"
                  component="label"
                  fullWidth
                  sx={uploadSelectButtonSx}
                >
                  Escolher capa
                  <input
                    ref={imageFileInputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      setUploadError("");
                      setUploadSuccess("");
                      setImageFile(e.target.files?.[0] || null);
                    }}
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{
                    mt: 1,
                    display: "block",
                    color: imageFile ? "#cbd5e1" : "#fca5a5",
                  }}
                >
                  {imageFile
                    ? `Arquivo selecionado: ${imageFile.name}`
                    : "Nenhum arquivo selecionado"}
                </Typography>
                {(coverPreviewUrl || image) && (
                  <Box
                    sx={{
                      mt: 1.2,
                      width: 120,
                      height: 80,
                      borderRadius: 1.5,
                      border: "1px solid rgba(148, 163, 184, 0.3)",
                      backgroundColor: "rgba(15, 23, 42, 0.85)",
                      overflow: "hidden",
                      p: 0.5,
                    }}
                  >
                    <Box
                      component="img"
                      src={coverPreviewUrl || image}
                      alt="Preview da capa"
                      sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Box>
                )}
              </Box>

              <Box>
                <Typography variant="body2" sx={{ color: "#ffffff", mb: 1 }}>
                  Galeria de imagens
                </Typography>
                <Button
                  variant="outlined"
                  component="label"
                  fullWidth
                  sx={uploadSelectButtonSx}
                >
                  Selecionar imagens (multiplas)
                  <input
                    ref={galleryFileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      setGalleryFiles(files);
                      setUploadError("");
                      setUploadSuccess("");
                    }}
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{
                    mt: 1,
                    display: "block",
                    color: galleryFiles.length > 0 ? "#cbd5e1" : "#fca5a5",
                  }}
                >
                  {galleryFiles.length > 0
                    ? `${galleryFiles.length} arquivo(s) selecionado(s) para upload`
                    : "Nenhuma imagem nova selecionada"}
                </Typography>
                {galleryFilePreviews.length > 0 && (
                  <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {galleryFilePreviews.map((previewUrl, index) => (
                      <Box
                        key={`${previewUrl}-${index}`}
                        sx={{
                          width: 72,
                          height: 56,
                          borderRadius: 1.2,
                          border: "1px solid rgba(148, 163, 184, 0.3)",
                          backgroundColor: "rgba(15, 23, 42, 0.85)",
                          overflow: "hidden",
                          p: 0.4,
                        }}
                      >
                        <Box
                          component="img"
                          src={previewUrl}
                          alt={`Preview upload ${index + 1}`}
                          sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                        />
                      </Box>
                    ))}
                  </Box>
                )}
                {galleryImages.length > 0 && (
                  <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {galleryImages.map((galleryImage, index) => (
                      <Box
                        key={galleryImage.imageUrl}
                        sx={{
                          width: 72,
                          height: 56,
                          position: "relative",
                          borderRadius: 1.2,
                          border: "1px solid rgba(148, 163, 184, 0.3)",
                          backgroundColor: "rgba(15, 23, 42, 0.85)",
                          overflow: "hidden",
                          p: 0.4,
                        }}
                      >
                        <Box
                          component="img"
                          src={galleryImage.imageUrl}
                          alt={`Imagem da galeria ${index + 1}`}
                          sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                        />
                        <Button
                          size="small"
                          color="error"
                          onClick={() => handleRemoveGalleryImage(galleryImage.imageUrl)}
                          sx={{
                            minWidth: 0,
                            position: "absolute",
                            top: 2,
                            right: 2,
                            width: 20,
                            height: 20,
                            p: 0,
                            fontSize: 11,
                            lineHeight: 1,
                            borderRadius: "50%",
                            backgroundColor: "rgba(127, 29, 29, 0.85)",
                            color: "#fecaca",
                            "&:hover": { backgroundColor: "rgba(185, 28, 28, 0.95)" },
                          }}
                        >
                          x
                        </Button>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>

              <TextField
                label="Link do GitHub"
                value={githubLink}
                onChange={(e) => setGithubLink(e.target.value)}
                fullWidth
                sx={textFieldSx}
              />
              <TextField
                label="URL online"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                fullWidth
                sx={textFieldSx}
              />
              <TextField
                label="Tecnologias (separadas por virgula)"
                value={technologies}
                onChange={(e) => setTechnologies(e.target.value)}
                required
                fullWidth
                sx={textFieldSx}
              />
              <TextField
                select
                label="Tipo do Projeto"
                value={type}
                onChange={(e) => setType(e.target.value as ProjectType)}
                SelectProps={{ native: true }}
                fullWidth
                required
                sx={{
                  "& .MuiInputBase-input": { color: "#fff" },
                  "& .MuiInputLabel-root": { color: "#fff" },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(255, 255, 255, 0.5)",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#ffffff",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#ffffff",
                  },
                  "& .MuiSvgIcon-root": { color: "#ffffff" },
                }}
              >
                <option value="completed">Completo</option>
                <option value="learning">Academico</option>
              </TextField>

              <Button
                variant="contained"
                type="submit"
                disabled={submitLoading || uploadLoading || projectActionLoading}
                sx={submitButtonSx}
              >
                {uploadLoading
                  ? "Enviando imagem..."
                  : submitLoading
                    ? "Salvando..."
                    : selectedProjectId
                      ? "Salvar alteracoes"
                      : "Adicionar Projeto"}
              </Button>
              <Button
                variant="outlined"
                onClick={handleCloseFormModal}
                disabled={submitLoading || uploadLoading || projectActionLoading}
                sx={logoutButtonSx}
              >
                Cancelar
              </Button>
              {selectedProjectId && (
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => {
                    const currentProject = projects.find(
                      (project) => project._id === selectedProjectId,
                    );
                    if (currentProject) {
                      handleOpenDeleteDialog(currentProject);
                    }
                  }}
                  disabled={submitLoading || uploadLoading || projectActionLoading}
                  sx={{ textTransform: "none", fontWeight: 700 }}
                >
                  Excluir Projeto
                </Button>
              )}
            </Box>
          </DialogContent>
        </Dialog>

        <Dialog
          open={deleteDialogOpen}
          onClose={handleCloseDeleteDialog}
          fullWidth
          maxWidth="xs"
          PaperProps={{
            sx: {
              ...adminFormPaperSx,
              background:
                "linear-gradient(145deg, rgba(30, 41, 59, 0.98), rgba(17, 24, 39, 0.98))",
            },
          }}
        >
          <DialogTitle sx={{ color: "#ffffff", fontWeight: 700 }}>
            Confirmar exclusão
          </DialogTitle>
          <DialogContent>
            <Typography sx={{ color: "#ffffff" }}>
              Tem certeza que deseja excluir o projeto{" "}
              <Box component="span" sx={{ fontWeight: 700 }}>
                {projectToDelete?.title}
              </Box>
              ?
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              variant="outlined"
              onClick={handleCloseDeleteDialog}
              disabled={projectActionLoading}
              sx={logoutButtonSx}
            >
              Cancelar
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleConfirmDelete}
              disabled={projectActionLoading}
              sx={{ textTransform: "none", fontWeight: 700 }}
            >
              {projectActionLoading ? "Excluindo..." : "Excluir"}
            </Button>
          </DialogActions>
        </Dialog>

        <Box sx={{ width: "100%" }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#ffffff" }}>
              Projetos cadastrados
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr" },
              gap: 2,
            }}
          >
            {[...projects].reverse().map((project: Project) => (
              <Box key={project._id}>
                <Box
                  onClick={() => handleSelectProject(project._id)}
                  sx={{ cursor: "pointer" }}
                >
                  <ProjectCard project={project} maxWidth="100%" />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AdminPanelPage;
