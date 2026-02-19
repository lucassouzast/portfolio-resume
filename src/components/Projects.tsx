import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { ListProjectsService, type Project } from "../services/portfolioApi";
import ProjectDetailsDialog from "./projects/ProjectDetailsDialog";
import ProjectGalleryViewerDialog from "./projects/ProjectGalleryViewerDialog";
import ProjectsListSection from "./projects/ProjectsListSection";
import ProjectsLoadingState from "./projects/ProjectsLoadingState";

const projectsContainerSx = {
  py: 3,
  px: 3,
  borderRadius: 2,
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: 2,
    padding: "1px",
    background: "linear-gradient(120deg, #283e51 40%, #f97316 60%, #ef4444 100%)",
    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
    pointerEvents: "none",
  },
} as const;

const COMPLETED_TITLE = "Trabalhos Realizados";
const LEARNING_TITLE = "Projetos Academicos";

export function ProjectSection() {
  const [completedProjects, setCompletedProjects] = useState<Project[]>([]);
  const [learningProjects, setLearningProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [galleryViewerOpen, setGalleryViewerOpen] = useState(false);
  const [galleryViewerIndex, setGalleryViewerIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await ListProjectsService();
        const data: Project[] = response.data as Project[];
        const sorted = [...data].sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime(),
        );

        setCompletedProjects(sorted.filter((project) => project.type === "completed"));
        setLearningProjects(sorted.filter((project) => project.type === "learning"));
      } catch (error) {
        console.error("Erro ao buscar projetos:", error);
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
    if (!total) {
      return;
    }

    setGalleryViewerIndex((current) => (current - 1 + total) % total);
  };

  const handleNextGalleryImage = () => {
    const total = selectedProject?.images?.length ?? 0;
    if (!total) {
      return;
    }

    setGalleryViewerIndex((current) => (current + 1) % total);
  };

  return (
    <Box sx={projectsContainerSx}>
      {loading ? (
        <ProjectsLoadingState completedTitle={COMPLETED_TITLE} learningTitle={LEARNING_TITLE} />
      ) : (
        <>
          <ProjectsListSection
            title={COMPLETED_TITLE}
            projects={completedProjects}
            onProjectClick={handleOpenProjectModal}
          />
          <ProjectsListSection
            title={LEARNING_TITLE}
            projects={learningProjects}
            onProjectClick={handleOpenProjectModal}
            py={3}
          />
        </>
      )}

      <ProjectDetailsDialog
        project={selectedProject}
        open={Boolean(selectedProject)}
        onClose={handleCloseProjectModal}
        onOpenGalleryViewer={handleOpenGalleryViewer}
      />

      <ProjectGalleryViewerDialog
        project={selectedProject}
        open={galleryViewerOpen}
        currentIndex={galleryViewerIndex}
        onClose={handleCloseGalleryViewer}
        onPrevious={handlePreviousGalleryImage}
        onNext={handleNextGalleryImage}
      />
    </Box>
  );
}
