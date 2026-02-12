import {
    Box,
    Typography,
    Button,
    Card,
    CardContent,
    CardMedia,
    Stack,
    Grid,
    Skeleton,
} from "@mui/material";
import { useEffect, useState } from "react";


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
      const res = await fetch("https://portfolio-api-fs6p.onrender.com/projects");
      const data: Project[] = await res.json();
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
            <Box sx={{ py: 3 }} id="projects">
                <Box mb={2} textAlign="center" width="100%">
                    <Typography variant="h4" fontWeight="bold">
                        Projetos Principais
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
                        <Grid key={`completed-skeleton-${index}`} size={{ sm: 12, md: 6, lg: 4 }}>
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
                        <Grid key={`learning-skeleton-${index}`} size={{ sm: 12, md: 6, lg: 4 }}>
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
        <Box sx={{ py: 3 }} id="projects">
            <Grid
                container
                spacing={2}
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
            >
                <Box mb={2} textAlign="center" width="100%">
                    <Typography variant="h4" fontWeight="bold">
                        Projetos Principais
                    </Typography>
                </Box>
                {completedProjects.map((project) => (
                    <Grid key={project._id} size={{ sm: 12, md: 6, lg: 4 }}>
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
                                sx={{
                                    objectFit: "contain",
                                    p: 2,
                                    bgcolor: "#283e51",
                                }}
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
                                <Typography
                                    variant="h6"
                                    gutterBottom
                                    sx={{ color: "#fff" }}
                                >
                                    {project.title}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{ color: "#aaa", minHeight: 60 }}
                                >
                                    {project.description}
                                </Typography>

                                <Stack
                                    direction={{ xs: "column" }}
                                    spacing={1}
                                    sx={{ mt: "auto", pt: 2 }}
                                >
                                    {project.githubLink ? (
                                        <>
                                            <Button
                                                variant="contained"
                                                size="small"
                                                href={project.githubLink}
                                                target="_blank"
                                            >
                                                GitHub
                                            </Button>
                                            {project.liveUrl && (
                                                <Button
                                                    variant="outlined"
                                                    size="small"
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    sx={{
                                                        color: "#fff",
                                                        borderColor: "#fff",
                                                    }}
                                                >
                                                    Demo
                                                </Button>
                                            )}
                                        </>
                                    ) : (
                                        project.liveUrl && (
                                            <Button
                                                variant="contained"
                                                size="small"
                                                href={project.liveUrl}
                                                target="_blank"
                                            >
                                                Link
                                            </Button>
                                        )
                                    )}
                                </Stack>
                            </CardContent>
                        </Card>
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
                    <Grid key={project._id} size={{ sm: 12, md: 6, lg: 4 }}>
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
                                sx={{
                                    objectFit: "contain",
                                    p: 2,
                                    bgcolor: "#283e51",
                                }}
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
                                <Typography
                                    variant="h6"
                                    gutterBottom
                                    sx={{ color: "#fff" }}
                                >
                                    {project.title}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{ color: "#aaa", minHeight: 60 }}
                                >
                                    {project.description}
                                </Typography>

                                <Stack
                                    direction={{ xs: "column" }}
                                    spacing={1}
                                    sx={{ mt: "auto", pt: 2 }}
                                >
                                    {project.githubLink ? (
                                        <>
                                            <Button
                                                variant="contained"
                                                size="small"
                                                href={project.githubLink}
                                                target="_blank"
                                            >
                                                GitHub
                                            </Button>

                                            {project.liveUrl && (
                                                <Button
                                                    variant="outlined"
                                                    size="small"
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    sx={{
                                                        color: "#fff",
                                                        borderColor: "#fff",
                                                    }}
                                                >
                                                    Demo
                                                </Button>
                                            )}
                                        </>
                                    ) : (
                                        project.liveUrl && (
                                            <Button
                                                variant="contained"
                                                size="small"
                                                href={project.liveUrl}
                                                target="_blank"
                                            >
                                                Link
                                            </Button>
                                        )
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
