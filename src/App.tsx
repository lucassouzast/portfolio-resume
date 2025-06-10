import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import devSvg from "../public/Code typing-amico.svg";
import { CssBaseline, Box, Divider } from "@mui/material";
import { SkillsIcons } from "./components/Skills";

function App() {
  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          background: "linear-gradient(45deg, #283e51, #485563)",
          minHeight: "100vh",
          color: "#fff",
        }}
      >
        <AppBar
          position="fixed"
          color="primary"
          elevation={3}
          sx={{ bgcolor: "#1e1e2f" }}
        >
          <Toolbar>
            <Typography
              variant="h6"
              sx={{
                flexGrow: 1,
                fontWeight: 700,
                fontFamily: "Roboto, sans-serif",
              }}
            >
              Lucas Souza
            </Typography>
            {[
              ["Home", <HomeIcon />],
              ["Sobre", <PersonIcon />],
              ["Projetos", <BusinessCenterIcon />],
              ["Contato", <AlternateEmailIcon />],
            ].map(([label, icon]) => (
              <Button
                color="inherit"
                startIcon={icon}
                sx={{
                  mx: 1,
                  "&:hover": {
                    backgroundColor: "rgba(253, 253, 253, 0.1)",
                  },
                }}
              >
                {label}
              </Button>
            ))}
          </Toolbar>
        </AppBar>

        <Container sx={{ pt: 12, pb: 6 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: 6,
              mt: 10,
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Typography variant="h3" fontWeight="bold" gutterBottom>
                Olá! Eu sou Lucas Souza
              </Typography>
              <Typography variant="h5" color="" gutterBottom>
                Desenvolvedor Front-End
              </Typography>
              <Typography variant="body1" mt={2} sx={{ fontSize: "1.1rem" }}>
                Estou em transição de carreira para a área de desenvolvimento.
                Sou apaixonado por tecnologia, aprendizado contínuo e resolução
                de problemas. Busco minha primeira oportunidade como
                desenvolvedor júnior para aplicar meus conhecimentos, crescer
                profissionalmente e contribuir com equipes inovadoras.
              </Typography>
            </Box>
            <Box sx={{ flex: 1, textAlign: "center" }}>
              <img
                src={devSvg}
                alt="Ilustração desenvolvedor"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                  borderRadius: "12px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                }}
              />
            </Box>
          </Box>
          <Typography
            variant="h6"
            align="center"
            mt={8}
            sx={{ fontStyle: "italic" }}
          >
            "O sucesso é a soma de pequenos esforços repetidos dia após dia." —
            Robert Collier
          </Typography>

          <Divider sx={{ my: 8 }} />

          <Box textAlign="center">
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Habilidades Profissionais
            </Typography>
            <Box
              sx={{
                backgroundColor: "#ffffff",
                p: 4,
                borderRadius: 2,
                boxShadow: "0px 4px 16px rgba(0,0,0,0.1)",
                mt: 4,
              }}
            >
              <SkillsIcons />
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}

export default App;
