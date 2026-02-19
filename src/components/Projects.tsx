import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Typography,
    Card,
    CardContent,
    Stack,
    Grid,
    Skeleton,
} from "@mui/material";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useEffect, useState } from "react";
import { ListProjectsService, type Project } from "../services/portfolioApi";
import ProjectCard from "./ProjectCard";

const projectsContainerSx = {
    py: 3,
    px: 0,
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

export function ProjectSection() {

    const [completedProjects, setCompletedProjects] = useState<Project[]>([]);
    const [learningProjects, setLearningProjects] = useState<Project[]>([]);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [galleryViewerOpen, setGalleryViewerOpen] = useState(false);
    const [galleryViewerIndex, setGalleryViewerIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const loadingCards = Array.from({ length: 3 });

    useEffect(() => {
  const fetchProjects = async () => {
    try {
            const response = await ListProjectsService();
            const data: Project[] = response.data as Project[];
            const sorted = [...data].sort(
                (a, b) =>
                    new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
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

    const handleOpenProjectModal = (project: Project) => {
        setSelectedProject(project);
    };

    const handleCloseProjectModal = () => {
        setSelectedProject(null);
    };

    const handleOpenGalleryViewer = (index: number) => {
        setGalleryViewerIndex(index);
        setGalleryViewerOpen(true);
    };

    const handleCloseGalleryViewer = () => {
        setGalleryViewerOpen(false);
    };

    const handlePreviousGalleryImage = () => {
        const total = selectedProject?.images?.length ?? 0;
        if (!total) return;
        setGalleryViewerIndex((current) => (current - 1 + total) % total);
    };

    const handleNextGalleryImage = () => {
        const total = selectedProject?.images?.length ?? 0;
        if (!total) return;
        setGalleryViewerIndex((current) => (current + 1) % total);
    };

    if (loading) {
        return (
            <Box sx={projectsContainerSx} >
                <Box  textAlign="center" width="100%">
                    <Typography variant="h4" fontWeight="bold">
                        Trabalhos Realizados
                    </Typography>
                    <Box
                        sx={{
                            mt: 1.2,
                            mx: "auto",
                            width: 36,
                            height: 4,
                            borderRadius: 999,
                            background:
                                "linear-gradient(90deg, rgba(249,115,22,0.2), rgba(249,115,22,0.95), rgba(249,115,22,0.2))",
                            animation: "projectsPulseLine 2.2s ease-in-out infinite",
                            "@keyframes projectsPulseLine": {
                                "0%": { opacity: 0.6, transform: "scaleX(0.9)" },
                                "50%": { opacity: 1, transform: "scaleX(1)" },
                                "100%": { opacity: 0.6, transform: "scaleX(0.9)" },
                            },
                        }}
                    />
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
                    <Typography variant="h4" fontWeight="bold" fontSize={{xs: '1rem', sm: '1.5rem', md: '2rem'}}>
                        Projetos Academicos
                    </Typography>
                    <Box
                        sx={{
                            mt: 1.2,
                            mx: "auto",
                            width: 36,
                            height: 4,
                            borderRadius: 999,
                            background:
                                "linear-gradient(90deg, rgba(249,115,22,0.2), rgba(249,115,22,0.95), rgba(249,115,22,0.2))",
                            animation: "projectsPulseLine 2.2s ease-in-out infinite",
                        }}
                    />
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
        <Box sx={projectsContainerSx}>
            <Grid
                container
                spacing={2}
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
            >
                <Box mb={2} textAlign="center" width="100%">
                    <Typography variant="h4" fontWeight="bold" fontSize={{xs: '1.5rem', sm: '1.75rem', md: '2rem'}}>
                        Trabalhos Realizados
                    </Typography>
                    <Box
                        sx={{
                            mt: 1.2,
                            mx: "auto",
                            width: {xs:'120px'},
                            height: 4,
                            borderRadius: 999,
                            background:
                                "linear-gradient(90deg, rgba(249,115,22,0.2), rgba(249,115,22,0.95), rgba(249,115,22,0.2))",
                            animation: "projectsPulseLine 2.2s ease-in-out infinite",
                            "@keyframes skillsPulse": {
                            "0%": { opacity: 0.6, transform: "scaleX(0.9)" },
                            "50%": { opacity: 1, transform: "scaleX(1)" },
                            "100%": { opacity: 0.6, transform: "scaleX(0.9)" },
                            }}}
                    />
                </Box>
                {completedProjects.map((project) => (
                    <Grid key={project._id} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                        <Box onClick={() => handleOpenProjectModal(project)} sx={{ cursor: "pointer" }}>
                            <ProjectCard project={project} />
                        </Box>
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
                    <Typography variant="h4" fontWeight="bold" fontSize={{xs: '1.5rem', sm: '1.75rem', md: '2rem'}}>
                        Projetos Academicos
                    </Typography>
                    <Box
                        sx={{
                            mt: 1.2,
                            mx: "auto",
                            width: {xs:'120px'},
                            height: 4,
                            borderRadius: 999,
                            background:
                                "linear-gradient(90deg, rgba(249,115,22,0.2), rgba(249,115,22,0.95), rgba(249,115,22,0.2))",
                            animation: "projectsPulseLine 2.2s ease-in-out infinite",
                            "@keyframes skillsPulse": {
                            "0%": { opacity: 0.6, transform: "scaleX(0.9)" },
                            "50%": { opacity: 1, transform: "scaleX(1)" },
                            "100%": { opacity: 0.6, transform: "scaleX(0.9)" },
                            }}}
                    />
                </Box>
                {learningProjects.map((project) => (
                    <Grid key={project._id} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                        <Box onClick={() => handleOpenProjectModal(project)} sx={{ cursor: "pointer" }}>
                            <ProjectCard project={project} />
                        </Box>
                    </Grid>
                ))}

               
            </Grid>
            <Dialog
                open={Boolean(selectedProject)}
                onClose={handleCloseProjectModal}
                maxWidth="lg"
                fullWidth
                TransitionProps={{ timeout: { enter: 320, exit: 180 } }}
                PaperProps={{
                    sx: {
                        background:
                            "linear-gradient(145deg, rgba(30, 41, 59, 0.98), rgba(17, 24, 39, 0.98))",
                        color: "#ffffff",
                        border: "1px solid rgba(148, 163, 184, 0.2)",
                        boxShadow: "0 20px 60px rgba(15, 23, 42, 0.6)",
                        animation: "modalPopIn 0.28s ease-out",
                        "@keyframes modalPopIn": {
                            "0%": { opacity: 0, transform: "translateY(12px) scale(0.98)" },
                            "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
                        },
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        fontWeight: 700,
                        fontSize: { xs: "1.1rem", md: "1.5rem" },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    <Box component="span" sx={{ pr: 1 }}>
                        {selectedProject?.title}
                    </Box>
                    <Typography
                        component="span"
                        sx={{
                            fontWeight: 700,
                            fontSize: { xs: "0.95rem", md: "1.05rem" },
                            color: "#cbd5e1",
                            display: { xs: "none", md: "inline" },
                        }}
                    >
                        Galeria
                    </Typography>
                </DialogTitle>
                <DialogContent>
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                            gap: 3,
                        }}
                    >
                        <Box>
                            {selectedProject?.image && (
                                <Box
                                    sx={{
                                        width: "100%",
                                        maxHeight: 320,
                                        minHeight: { xs: 180, md: 260 },
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderRadius: 2,
                                        border: "1px solid rgba(148, 163, 184, 0.25)",
                                        backgroundColor: "rgba(15, 23, 42, 0.85)",
                                        mb: 2,
                                        p: 1,
                                        overflow: "hidden",
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={selectedProject.image}
                                        alt={selectedProject.title}
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "contain",
                                            display: "block",
                                        }}
                                    />
                                </Box>
                            )}

                            <Typography sx={{ color: "#e2e8f0", mb: 2 }}>
                                {selectedProject?.description}
                            </Typography>

                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
                                {(selectedProject?.technologies ?? []).map((tech, index) => (
                                    <Chip
                                        key={`${tech}-${index}`}
                                        label={tech}
                                        size="small"
                                        sx={{
                                            color: "#ffffff",
                                            backgroundColor: "rgba(99, 102, 241, 0.22)",
                                            border: "1px solid rgba(99, 102, 241, 0.4)",
                                        }}
                                    />
                                ))}
                            </Box>

                            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                                {selectedProject?.liveUrl && (
                                    <Button
                                        component="a"
                                        href={selectedProject.liveUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        variant="contained"
                                        sx={{
                                            textTransform: "none",
                                            fontWeight: 700,
                                            flex: { xs: "1 1 100%", sm: "1 1 auto" },
                                            background:
                                                "linear-gradient(120deg, #f97316 0%, #ef4444 100%)",
                                        }}
                                    >
                                        Ver Projeto
                                    </Button>
                                )}
                                {selectedProject?.githubLink && (
                                    <Button
                                        component="a"
                                        href={selectedProject.githubLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        variant="outlined"
                                        sx={{
                                            textTransform: "none",
                                            fontWeight: 700,
                                            flex: { xs: "1 1 100%", sm: "1 1 auto" },
                                            color: "#e2e8f0",
                                            borderColor: "rgba(226, 232, 240, 0.35)",
                                        }}
                                    >
                                        RepositÃ³rio
                                    </Button>
                                )}
                            </Box>
                        </Box>

                        <Box>
                            {selectedProject?.images && selectedProject.images.length > 0 ? (
                                <Box
                                    sx={{
                                        maxHeight: { xs: 320, md: 520 },
                                        overflowY: "auto",
                                        pr: 0.5,
                                        "&::-webkit-scrollbar": { width: 8 },
                                        "&::-webkit-scrollbar-thumb": {
                                            backgroundColor: "rgba(148, 163, 184, 0.35)",
                                            borderRadius: 999,
                                        },
                                        "&::-webkit-scrollbar-track": {
                                            backgroundColor: "rgba(15, 23, 42, 0.15)",
                                            borderRadius: 999,
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: "grid",
                                            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                                            gap: 1.5,
                                        }}
                                    >
                                        {selectedProject.images.map((item, index) => (
                                            <Box
                                                key={`${item.imageUrl}-${index}`}
                                                sx={{
                                                    width: "100%",
                                                    height: 160,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    backgroundColor: "rgba(15, 23, 42, 0.85)",
                                                    borderRadius: 1.5,
                                                    border: "1px solid rgba(148, 163, 184, 0.22)",
                                                    cursor: "pointer",
                                                    overflow: "hidden",
                                                    p: 1,
                                                }}
                                                onClick={() => handleOpenGalleryViewer(index)}
                                            >
                                                <Box
                                                    component="img"
                                                    src={item.imageUrl}
                                                    alt={`${selectedProject.title}-galeria-${index + 1}`}
                                                    sx={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain",
                                                        display: "block",
                                                    }}
                                                />
                                            </Box>
                                        ))}
                                    </Box>
                                </Box>
                            ) : (
                                <Box
                                    sx={{
                                        p: 2,
                                        borderRadius: 2,
                                        border: "1px dashed rgba(248, 113, 113, 0.45)",
                                        backgroundColor: "rgba(248, 113, 113, 0.08)",
                                    }}
                                >
                                    <Typography sx={{ color: "#fca5a5" }}>
                                        Este projeto ainda não possui imagens na galeria.
                                    </Typography>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </DialogContent>
            </Dialog>
            <Dialog
                open={galleryViewerOpen}
                onClose={handleCloseGalleryViewer}
                maxWidth="lg"
                fullWidth
                TransitionProps={{ timeout: { enter: 280, exit: 160 } }}
                PaperProps={{
                    sx: {
                        background: "rgba(2, 6, 23, 0.96)",
                        color: "#ffffff",
                        border: "1px solid rgba(148, 163, 184, 0.2)",
                        animation: "viewerPopIn 0.24s ease-out",
                        "@keyframes viewerPopIn": {
                            "0%": { opacity: 0, transform: "scale(0.985)" },
                            "100%": { opacity: 1, transform: "scale(1)" },
                        },
                    },
                }}
            >
                <DialogTitle sx={{ fontWeight: 700 }}>
                    {selectedProject?.title} - Galeria
                </DialogTitle>
                <DialogContent>
                    <Box
                        sx={{
                            minHeight: { xs: 260, md: 480 },
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            position: "relative",
                            backgroundColor: "rgba(15, 23, 42, 0.8)",
                            borderRadius: 2,
                            border: "1px solid rgba(148, 163, 184, 0.2)",
                            p: 2,
                            overflow: "hidden",
                        }}
                    >
                        <Box
                            onClick={handlePreviousGalleryImage}
                            sx={{
                                position: "absolute",
                                left: 0,
                                top: 0,
                                bottom: 0,
                                width: { xs: 52, md: 64 },
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                background:
                                    "linear-gradient(90deg, rgba(2, 6, 23, 0.55) 0%, rgba(2, 6, 23, 0) 100%)",
                                zIndex: 2,
                            }}
                        >
                            <IconButton
                                size="small"
                                sx={{
                                    color: "#ffffff",
                                    border: "1px solid rgba(226, 232, 240, 0.35)",
                                    backgroundColor: "rgba(15, 23, 42, 0.55)",
                                    "&:hover": {
                                        backgroundColor: "rgba(15, 23, 42, 0.78)",
                                    },
                                }}
                            >
                                <ChevronLeftRoundedIcon fontSize="small" />
                            </IconButton>
                        </Box>

                        <Box
                            onClick={handleNextGalleryImage}
                            sx={{
                                position: "absolute",
                                right: 0,
                                top: 0,
                                bottom: 0,
                                width: { xs: 52, md: 64 },
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                background:
                                    "linear-gradient(270deg, rgba(2, 6, 23, 0.55) 0%, rgba(2, 6, 23, 0) 100%)",
                                zIndex: 2,
                            }}
                        >
                            <IconButton
                                size="small"
                                sx={{
                                    color: "#ffffff",
                                    border: "1px solid rgba(226, 232, 240, 0.35)",
                                    backgroundColor: "rgba(15, 23, 42, 0.55)",
                                    "&:hover": {
                                        backgroundColor: "rgba(15, 23, 42, 0.78)",
                                    },
                                }}
                            >
                                <ChevronRightRoundedIcon fontSize="small" />
                            </IconButton>
                        </Box>

                        {selectedProject?.images?.[galleryViewerIndex]?.imageUrl && (
                            <Box
                                component="img"
                                src={selectedProject.images[galleryViewerIndex].imageUrl}
                                alt={`${selectedProject.title}-viewer-${galleryViewerIndex + 1}`}
                                sx={{
                                    width: "100%",
                                    maxHeight: { xs: 260, md: 520 },
                                    objectFit: "contain",
                                    display: "block",
                                }}
                            />
                            )}
                    </Box>

                    <Box
                        sx={{
                            mt: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1,
                            flexWrap: "wrap",
                        }}
                    >
                        <Button
                            variant="outlined"
                            onClick={handlePreviousGalleryImage}
                            sx={{ textTransform: "none", color: "#e2e8f0", borderColor: "rgba(226, 232, 240, 0.35)" }}
                        >
                            Anterior
                        </Button>
                        <Typography sx={{ color: "#cbd5e1" }}>
                            {(selectedProject?.images?.length ?? 0) > 0
                                ? `${galleryViewerIndex + 1} / ${selectedProject?.images?.length}`
                                : "0 / 0"}
                        </Typography>
                        <Button
                            variant="outlined"
                            onClick={handleNextGalleryImage}
                            sx={{ textTransform: "none", color: "#e2e8f0", borderColor: "rgba(226, 232, 240, 0.35)" }}
                        >
                            PrÃ³xima
                        </Button>
                    </Box>
                </DialogContent>
            </Dialog>
        </Box>
    );
}
