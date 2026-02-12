import { useEffect, useState, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Loading from "../components/Loading";
import ProjectCard from "../components/ProjectCard";
import {
  CreateProjectService,
  ListProjectsService,
  LoginService,
  type Project,
  type ProjectType,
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
  p: { xs: 2, md: 4 },
} as const;

const adminFormPaperSx = {
  p: { xs: 2.5, md: 3 },
  flex: { md: "0 0 430px" },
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

const AdminPanelPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [error, setError] = useState("");
  const [projectsLoading, setProjectsLoading] = useState(
    Boolean(localStorage.getItem("token"))
  );
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [type, setType] = useState<ProjectType>("completed");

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
              label="Usuário"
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
            <Button
              variant="contained"
              type="submit"
              sx={primaryGradientButtonSx}
            >
              Entrar
            </Button>
          </Box>
        </Paper>
      </Box>
    );
  }

  if (projectsLoading) {
    return (
      <Loading label="Carregando painel" subLabel="Buscando todos os projetos..." />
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
    setSubmitLoading(true);

    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        image: image.trim(),
        githubLink: githubLink.trim() || undefined,
        liveUrl: liveUrl.trim(),
        technologies: technologies
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean),
        type,
      };

      await CreateProjectService(token, payload);

      setTitle("");
      setDescription("");
      setImage("");
      setGithubLink("");
      setLiveUrl("");
      setTechnologies("");
      setSubmitSuccess("Projeto adicionado com sucesso!");

      const responseProjects = await ListProjectsService(token);
      setProjects(responseProjects.data);
    } catch (err: any) {
      setSubmitError(err.message || "Erro ao enviar projeto");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <Box sx={adminPageContainerSx}>
      <Box sx={{ maxWidth: 1100, mx: "auto" }}>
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
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, mb: 1, color: "#ffffff" }}
            >
              Painel de Administração
            </Typography>
          </Box>
          <Button
            variant="outlined"
            color="error"
            onClick={handleLogout}
            sx={logoutButtonSx}
          >
            Logout
          </Button>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
            alignItems: "flex-start",
          }}
        >
          <Paper sx={adminFormPaperSx}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#ffffff" }}
              gutterBottom
            >
              Adicionar Projeto
            </Typography>
            <Typography sx={{ color: "#ffffff", mb: 2 }}>
              Preencha os campos e publique sua nova entrega.
            </Typography>
            {submitError && <Alert severity="error">{submitError}</Alert>}
            {submitSuccess && <Alert severity="success">{submitSuccess}</Alert>}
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
                label="Descrição"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                fullWidth
                multiline
                minRows={3}
                sx={textFieldSx}
              />
              <TextField
                label="Imagem"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
                fullWidth
                sx={textFieldSx}
              />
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
                label="Tecnologias (separadas por vírgula)"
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
                disabled={submitLoading}
                sx={submitButtonSx}
              >
                {submitLoading ? "Adicionando..." : "Adicionar Projeto"}
              </Button>
            </Box>
          </Paper>

          <Box sx={{ flex: 1, width: "100%" }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#ffffff" }}>
                Projetos cadastrados
              </Typography>
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
                gap: 2,
              }}
            >
              {[...projects].reverse().map((project: Project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AdminPanelPage;
