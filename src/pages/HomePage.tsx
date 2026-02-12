import Container from "@mui/material/Container";
import devSvg from "../assets/code_typing-amico.svg";
import { Divider, CssBaseline, Typography, Box } from "@mui/material";
import { TypeAnimation } from "react-type-animation";
import ParticlesBackground from "../components/ParticlesBackground";
import { SkillsIcons } from "../components/Skills";
import ResponsiveAppBar from "../components/ResponsiveAppBar";
import { ProjectSection } from "../components/Projects";
import Footer from "../components/Footer";

const pageBackgroundSx = {
  minHeight: "100vh",
  background:
    "radial-gradient(1200px 600px at 20% -10%, rgba(255, 181, 167, 0.35), transparent 60%), radial-gradient(1200px 600px at 110% 10%, rgba(120, 149, 255, 0.35), transparent 60%), linear-gradient(180deg, #0f172a 0%, #111827 100%)",
  color: "#fff",
  position: "relative",
  overflow: "hidden",
} as const;

const glassPanelSx = {
  boxShadow: "0 20px 60px rgba(15, 23, 42, 0.45)",
  backdropFilter: "blur(10px)",
  borderRadius: 2,
} as const;

const primaryGradientTextSx = {
  background: "linear-gradient(120deg, #f97316 0%, #ef4444 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  WebkitTextFillColor: "transparent",
} as const;

function App() {
  return (
    <>
      <CssBaseline />
      <Box id="home" sx={pageBackgroundSx}>
        <ParticlesBackground />
        <ResponsiveAppBar />

        <Container sx={{ pt: 12, pb: 6, position: "relative", zIndex: 1 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: { xs: 4, md: 6 },
              mt: 10,
              ...glassPanelSx,
              backgroundColor: "transparent",
              backdropFilter: "none",
              px: { xs: 2.5, md: 4 },
              py: { xs: 3, md: 4 },
            }}
          >
            <Box
              sx={{
                flex: 1,
                textAlign: { xs: "center", md: "left" },
              }}
            >
              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  display: "inline-block",
                  ...primaryGradientTextSx,
                  fontWeight: 800,
                }}
              >
                <TypeAnimation
                  sequence={[
                    "Olá, tudo bem?",
                    1200,
                    "",
                    250,
                    "Desenvolvedor Full Stack",
                    2000,
                    "",
                    250,
                  ]}
                  speed={55}
                  repeat={Infinity}
                  cursor
                  wrapper="span"
                />
              </Typography>
              <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
                sx={{ fontSize: { xs: "2rem", md: "2.5rem" } }}
              >
                Lucas Souza
              </Typography>
              <Typography
                variant="body1"
                mt={2}
                sx={{ fontSize: { xs: "1rem", md: "1.1rem" } }}
              >
                Desenvolvedor Full Stack com experiência prática no front-end
                (React, Next.js, TypeScript, Tailwind, Material UI e Styled
                Components) e no back-end (Node.js e Express). Já desenvolvi
                aplicações com integrações via APIs REST, CRUD e autenticação
                JWT, utilizando MongoDB, além de aplicar boas práticas como
                componentização, Clean Code e SEO no dia a dia. Atualmente estou
                aprendendo React Native e já desenvolvi pequenos projetos para
                evoluir na criação de apps móveis.
              </Typography>
            </Box>
            <Box sx={{ flex: 1, textAlign: "center" }}>
              <Box
                component="img"
                src={devSvg}
                alt="Ilustração desenvolvedor"
                sx={{
                  maxWidth: "100%",
                  height: "auto",
                  borderRadius: 2,
                  boxShadow: "0 16px 40px rgba(15, 23, 42, 0.35)",
                }}
              />
            </Box>
          </Box>

          <Typography
            variant="h6"
            align="center"
            mt={8}
            sx={{
              fontStyle: "italic",
              fontSize: { xs: "1rem", md: "1.25rem" },
              px: { xs: 2, md: 0 },
            }}
          >
            "O sucesso é a soma de pequenos esforços repetidos dia após dia." —
            Robert Collier
          </Typography>

          <Divider sx={{ my: 8 }} />

          <Box textAlign="center" id="skills">
            <Typography
              variant="h5"
              fontWeight="bold"
              gutterBottom
              sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}
            >
              Habilidades Profissionais
            </Typography>
            <Box
              sx={{
                ...glassPanelSx,
                p: { xs: 2.5, md: 4 },
                mt: 4,
              }}
            >
              <SkillsIcons />
            </Box>
            <Box
              sx={{
                ...glassPanelSx,
                py: 6,
                px: 4,
                color: "white",
                p: { xs: 2.5, md: 4 },
                mt: 4,
              }}
            >
              <ProjectSection />
            </Box>
          </Box>
        </Container>
        <Footer />
      </Box>
    </>
  );
}

export default App;
