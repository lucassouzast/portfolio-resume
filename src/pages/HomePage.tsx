import Container from "@mui/material/Container";
import devSvg from "../assets/code_typing-amico.svg"
import { Divider, CssBaseline, Typography, Box } from "@mui/material";
import { SkillsIcons } from "../components/Skills";
import ResponsiveAppBar from "../components/ResponsiveAppBar";
import { ProjectSection } from "../components/Projects";
import Footer from "../components/Footer";

function App() {
    return (
        <>
            <CssBaseline />
            <Box
                id="home"
                sx={{
                    background: "linear-gradient(45deg, #283e51, #485563)",
                    minHeight: "100vh",
                    color: "#fff",
                }}
            >
                <ResponsiveAppBar />

                <Container sx={{ pt: 12, pb: 6 }}>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", md: "row" },
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: { xs: 4, md: 6 },
                            mt: 10,
                        }}
                    >
                        <Box
                            sx={{
                                flex: 1,
                                textAlign: { xs: "center", md: "left" },
                            }}
                        >
                            <Typography
                                variant="h4"
                                fontWeight="bold"
                                gutterBottom
                                sx={{ fontSize: { xs: "2rem", md: "2.5rem" } }}
                            >
                                Olá! Eu sou Lucas Souza
                            </Typography>
                            <Typography
                                variant="h6"
                                gutterBottom
                                sx={{
                                    fontSize: { xs: "1.25rem", md: "1.5rem" },
                                }}
                            >
                                Desenvolvedor Front-End
                            </Typography>
                            <Typography
                                variant="body1"
                                mt={2}
                                sx={{ fontSize: { xs: "1rem", md: "1.1rem" } }}
                            >
                                Desenvolvedor Front-End com experiência prática
                                em React, TypeScript, JavaScript, HTML e CSS.
                                Consigo entregar interfaces, componentes
                                reutilizáveis e soluções funcionais. Possuo
                                experiência em freelancers e projetos completos.
                                Busco minha primeira oportunidade profissional
                                em desenvolvimento front-end, para crescer como
                                desenvolvedor e contribuir com times de
                                tecnologia.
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
                        sx={{
                            fontStyle: "italic",
                            fontSize: { xs: "1rem", md: "1.25rem" },
                            px: { xs: 2, md: 0 },
                        }}
                    >
                        "O sucesso é a soma de pequenos esforços repetidos dia
                        após dia." — Robert Collier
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
                                background:
                                    "linear-gradient(35deg, rgba(30,41,59,0.8), rgba(15,23,42,0.8))",
                                backdropFilter: "blur(10px)",
                                p: { xs: 2, md: 4 },
                                borderRadius: 2,
                                boxShadow: "0px 4px 16px rgba(0,0,0,0.1)",
                                mt: 4,
                            }}
                        >
                            <SkillsIcons />
                        </Box>
                        <Typography
                            variant="h4"
                            align="center"
                            gutterBottom
                            sx={{
                                color: "#fff",
                                fontWeight: "bold",
                                mb: 4,
                                mt: 4,
                            }}
                            id="projetos"
                        >
                            Meus Projetos Recentes
                        </Typography>
                        <Box
                            sx={{
                                background:
                                    "linear-gradient(35deg, rgba(30,41,59,0.8), rgba(15,23,42,0.8))",
                                backdropFilter: "blur(10px)",
                                py: 6,
                                px: 4,
                                borderRadius: 2,
                                color: "white",
                                p: { xs: 2, md: 4 },
                                boxShadow: "0px 4px 16px rgba(0,0,0,0.1)",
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
