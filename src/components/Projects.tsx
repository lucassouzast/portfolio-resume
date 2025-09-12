import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Grid,
} from "@mui/material";
import Todo from "../assets/ToDo.png";
import Poupa from "../assets/PoupaMais.png";
import JungleGame from "../assets/JungleGame.png";
import Alfred from "../assets/Alfred.png";

const projects = [
  {
    title: "Alfred Chat",
    image: Alfred,
    desc: "O projeto foi realizado como freela para uma empresa que oferece soluções de IA em atendimento automatizado para comércios de diferentes portes. Landing page em React e TypeScript, Styled Components para estilização e React-Slick para o carrossel. ",
    demo: "https://alfredchat.com.br",
  },
  {
    title: "Poupa+",
    image: Poupa,
    desc: "Aplicação de controle financeiro pessoal com React, TypeScript, Material UI e Node.js. Possui autenticação JWT e layout responsivo.",
    github: "https://github.com/lucassouzast/PoupaMais",
    demo: "https://dev-finance.onrender.com/login",
  },
  {
    title: "To-Do List",
    image: Todo,
    desc: "Lista de tarefas com React e Material UI. Permite criar, editar e excluir tarefas com interface limpa e responsiva.",
    github: "https://github.com/lucassouzast/to-do-list",
    demo: "https://to-do-list-lucasst.vercel.app/",
  },
  {
    title: "Jungle Game",
    image: JungleGame,
    desc: "Jogo da memória com tema de selva. Desenvolvido com React e Vite. Responsivo e divertido para testar a memória.",
    github: "https://github.com/lucassouzast/jungle-game-memory",
    demo: "https://jungle-game-memory.vercel.app/",
  },
];

export function ProjectSection() {
  return (
    <Box sx={{ py: 6 }}>
      <Grid
        container
        spacing={2}
        direction={"row"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        {projects.map((project) => (
          <Grid size={{ sm: 12, md: 6, lg: 4 }}>
            <Card
              key={project.title}
              sx={{
                width: 300,
                margin: "auto",
                height: 400,
                bgcolor: "#1c1c24",
                boxShadow: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                "&:hover": {
                  transform: "scale(1.02)",
                  boxShadow: 6,
                },
                transition: "all 0.3s ease",

                backdropFilter: "blur(10px)",
                borderRadius: 2,
                color: "white",
                padding: 2,
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <CardMedia
                component="img"
                height="120"
                image={project.image}
                alt={project.title}
                sx={{ objectFit: "contain", p: 2, bgcolor: "#283e51" }}
              />
              <CardContent
                sx={{
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                  p: 0,
                  pt: 2,
                }}
              >
                <Typography variant="h6" gutterBottom sx={{ color: "#fff" }}>
                  {project.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#aaa", minHeight: 60 }}
                >
                  {project.desc}
                </Typography>

                <Stack
                  direction={{ xs: "column" }}
                  spacing={1}
                  sx={{ mt:"auto",pt: 2 }}
                >
                  {project.github ? (
                    <>
                      <Button
                        variant="contained"
                        size="small"
                        href={project.github}
                        target="_blank"
                      >
                        GitHub
                      </Button>

                      <Button
                        variant="outlined"
                        size="small"
                        href={project.demo}
                        target="_blank"
                        sx={{ color: "#fff", borderColor: "#fff" }}
                      >
                        Demo
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="contained"
                      size="small"
                      href={project.demo}
                      target="_blank"
                    >
                      Link
                    </Button>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
