import { Box, Grid } from "@mui/material";
import type { Project } from "../../services/portfolioApi";
import ProjectCard from "../ProjectCard";
import ProjectsSectionHeader from "./ProjectsSectionHeader";

type Props = {
  title: string;
  projects: Project[];
  onProjectClick: (project: Project) => void;
  py?: number;
};

const ProjectsListSection = ({ title, projects, onProjectClick, py }: Props) => {
  return (
    <Grid
      container
      spacing={2}
      direction="row"
      justifyContent="center"
      alignItems="center"
      sx={py ? { py } : undefined}
    >
      <ProjectsSectionHeader title={title} />

      {projects.map((project) => (
        <Grid key={project._id} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
          <Box onClick={() => onProjectClick(project)} sx={{ cursor: "pointer" }}>
            <ProjectCard project={project} />
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export default ProjectsListSection;
