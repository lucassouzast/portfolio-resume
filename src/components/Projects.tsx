import {
    Box,
    Typography,
    Card,
    CardContent,
    Stack,
    Grid,
    Skeleton,
} from "@mui/material";
import { useEffect, useState } from "react";
import { ListProjectsService } from "../services/portfolioApi";
import ProjectCard from "./ProjectCard";

const projectsContainerSx = {
    py: 3,
    px: 6,
    borderRadius: 2,
    position: "relative",
    "&::before": {
        content: '""',
        position: "absolute",
        inset: 0,
        borderRadius: 2,
        padding: "1px",
        background:
            "linear-gradient(120deg, #283e51 40%, #f97316 60%, #ef4444 100%)",
        WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        pointerEvents: "none",
    },
} as const;


interface Project {
  _id: string;
  title: string;
  description: string;
  image: string;
  githubLink?: string;
  liveUrl: string;
  technologies: string[];
  type: "completed" | "learning"; 
  createdAt: string;
  updatedAt: string;
}


export function ProjectSection() {

    const [completedProjects, setCompletedProjects] = useState<Project[]>([]);
    const [learningProjects, setLearningProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const loadingCards = Array.from({ length: 3 });

    useEffect(() => {
  const fetchProjects = async () => {
    try {
            const response = await ListProjectsService();
            const data: Project[] = response.data as Project[];
            const sorted = [...data].sort(
                (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );

            setCompletedProjects(sorted.filter((p) => p.type === "completed"));
            setLearningProjects(sorted.filter((p) => p.type === "learning"));
    } catch (err) {
      console.error("Erro ao buscar projetos:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchProjects();
}, []);


    if (loading) {
        return (
            <Box sx={projectsContainerSx} id="projects">
                <Box mb={2} textAlign="center" width="100%">
                    <Typography variant="h4" fontWeight="bold">
                        Trabalhos Realizados
                    </Typography>
                </Box>
                <Grid
                    container
                    spacing={2}
                    direction={"row"}
                    justifyContent={"center"}
                    alignItems={"center"}
                >
                    {loadingCards.map((_, index) => (
                        <Grid key={`completed-skeleton-${index}`} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                            <Card
                                sx={{
                                    width: 300,
                                    margin: "auto",
                                    height: 400,
                                    bgcolor: "#1c1c24",
                                    boxShadow: 3,
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    transition: "all 0.3s ease",
                                    backdropFilter: "blur(10px)",
                                    borderRadius: 2,
                                    color: "white",
                                    padding: 2,
                                    border: "1px solid rgba(255, 255, 255, 0.1)",
                                }}
                            >
                                <Skeleton
                                    variant="rectangular"
                                    height={120}
                                    sx={{ bgcolor: "rgba(255, 255, 255, 0.08)", borderRadius: 1 }}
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
                                    <Skeleton
                                        variant="text"
                                        height={28}
                                        sx={{ bgcolor: "rgba(255, 255, 255, 0.12)" }}
                                    />
                                    <Skeleton
                                        variant="text"
                                        height={20}
                                        sx={{ bgcolor: "rgba(255, 255, 255, 0.08)", mt: 1 }}
                                    />
                                    <Skeleton
                                        variant="text"
                                        height={20}
                                        sx={{ bgcolor: "rgba(255, 255, 255, 0.08)" }}
                                    />
                                    <Stack direction={{ xs: "column" }} spacing={1} sx={{ mt: "auto", pt: 2 }}>
                                        <Skeleton
                                            variant="rounded"
                                            height={32}
                                            sx={{ bgcolor: "rgba(255, 255, 255, 0.12)" }}
                                        />
                                        <Skeleton
                                            variant="rounded"
                                            height={32}
                                            sx={{ bgcolor: "rgba(255, 255, 255, 0.08)" }}
                                        />
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                <Box mb={2} mt={4} textAlign="center" width="100%">
                    <Typography variant="h4" fontWeight="bold">
                        Projetos Acadêmicos
                    </Typography>
                </Box>
                <Grid
                    container
                    spacing={2}
                    direction={"row"}
                    justifyContent={"center"}
                    alignItems={"center"}
                >
                    {loadingCards.map((_, index) => (
                        <Grid key={`learning-skeleton-${index}`} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                            <Card
                                sx={{
                                    width: 300,
                                    margin: "auto",
                                    height: 400,
                                    bgcolor: "#1c1c24",
                                    boxShadow: 3,
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    transition: "all 0.3s ease",
                                    backdropFilter: "blur(10px)",
                                    borderRadius: 2,
                                    color: "white",
                                    padding: 2,
                                    border: "1px solid rgba(255, 255, 255, 0.1)",
                                }}
                            >
                                <Skeleton
                                    variant="rectangular"
                                    height={120}
                                    sx={{ bgcolor: "rgba(255, 255, 255, 0.08)", borderRadius: 1 }}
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
                                    <Skeleton
                                        variant="text"
                                        height={28}
                                        sx={{ bgcolor: "rgba(255, 255, 255, 0.12)" }}
                                    />
                                    <Skeleton
                                        variant="text"
                                        height={20}
                                        sx={{ bgcolor: "rgba(255, 255, 255, 0.08)", mt: 1 }}
                                    />
                                    <Skeleton
                                        variant="text"
                                        height={20}
                                        sx={{ bgcolor: "rgba(255, 255, 255, 0.08)" }}
                                    />
                                    <Stack direction={{ xs: "column" }} spacing={1} sx={{ mt: "auto", pt: 2 }}>
                                        <Skeleton
                                            variant="rounded"
                                            height={32}
                                            sx={{ bgcolor: "rgba(255, 255, 255, 0.12)" }}
                                        />
                                        <Skeleton
                                            variant="rounded"
                                            height={32}
                                            sx={{ bgcolor: "rgba(255, 255, 255, 0.08)" }}
                                        />
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        );
    }

    return (
        <Box sx={projectsContainerSx} id="projects">
            <Grid
                container
                spacing={2}
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
            >
                <Box mb={2} textAlign="center" width="100%">
                    <Typography variant="h4" fontWeight="bold">
                        Trabalhos Realizados
                    </Typography>
                </Box>
                {completedProjects.map((project) => (
                    <Grid key={project._id} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                        <ProjectCard project={project} />
                    </Grid>
                ))}

               
            </Grid>
             <Grid
                container
                spacing={2}
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
                sx={{py:3}}
            >
                <Box mb={2} textAlign="center" width="100%">
                    <Typography variant="h4" fontWeight="bold">
                        Projetos Acadêmicos
                    </Typography>
                </Box>
                {learningProjects.map((project) => (
                    <Grid key={project._id} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                        <ProjectCard project={project} />
                    </Grid>
                ))}

               
            </Grid>
        </Box>
    );
}
