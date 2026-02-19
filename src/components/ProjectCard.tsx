import { Box, Button, Paper, Typography } from "@mui/material";

export type ProjectCardData = {
  _id?: string;
  title: string;
  description: string;
  image?: string;
  githubLink?: string;
  liveUrl?: string;
  technologies?: string[];
};

type Props = {
  project: ProjectCardData;
  maxWidth?: number | string;
};

const ProjectCard = ({ project, maxWidth }: Props) => {
  return (
    <Paper
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: maxWidth ?? 360,
        mx: "auto",
        p: 2.5,
        height: 460,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        cursor: "pointer",
        background:
          "linear-gradient(160deg, rgba(30, 41, 59, 0.92), rgba(15, 23, 42, 0.92))",
        border: "1px solid rgba(99, 102, 241, 0.25)",
        transition: "transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          borderRadius: 2,
          pointerEvents: "none",
          opacity: 0,
          transition: "opacity 0.24s ease",
          background:
            "radial-gradient(500px 120px at 50% -10%, rgba(251, 146, 60, 0.22), transparent 60%)",
        },
        "&:hover": {
          transform: "translateY(-6px)",
          borderColor: "rgba(251, 146, 60, 0.45)",
          boxShadow: "0 18px 46px rgba(15, 23, 42, 0.62)",
          "&::before": {
            opacity: 1,
          },
          "& .project-image": {
            transform: "scale(1.04)",
          },
          "& .project-title": {
            color: "#fef3c7",
          },
          "& .project-chip": {
            backgroundColor: "rgba(251, 146, 60, 0.2)",
            borderColor: "rgba(251, 146, 60, 0.42)",
          },
        },
        "&:active": {
          transform: "translateY(-2px)",
        },
      }}
    >
      {project.image && (
        <Box
          sx={{
            width: "100%",
            height: 180,
            borderRadius: 2,
            overflow: "hidden",
            border: "1px solid rgba(148, 163, 184, 0.25)",
            mb: 2,
          }}
        >
          <Box
            component="img"
            src={project.image}
            alt={project.title}
            className="project-image"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: "transform 0.32s ease",
            }}
          />
        </Box>
      )}

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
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
        <Typography
          variant="h6"
          className="project-title"
          sx={{ fontWeight: 700, color: "#ffffff", transition: "color 0.24s ease" }}
        >
          {project.title}
        </Typography>
        <Typography sx={{ color: "#ffffff", mt: 0.5 }}>
          {project.description}
        </Typography>

        {Array.isArray(project.technologies) && project.technologies.length > 0 && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1.5 }}>
            {project.technologies.map((tech, index) => (
              <Box
                key={`${project._id ?? project.title}-tech-${index}`}
                className="project-chip"
                sx={{
                  px: 1.2,
                  py: 0.4,
                  borderRadius: 999,
                  backgroundColor: "rgba(99, 102, 241, 0.2)",
                  border: "1px solid rgba(99, 102, 241, 0.35)",
                  fontSize: 12,
                  color: "#ffffff",
                  transition: "background-color 0.24s ease, border-color 0.24s ease",
                }}
              >
                {tech}
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Box sx={{ mt: 2, display: "flex", gap: { xs: 1, sm: 1.5 }, flexWrap: "wrap" }}>
        {project.liveUrl && (
          <Button
            variant="contained"
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: { xs: "0.78rem", sm: "0.875rem" },
              px: { xs: 1.2, sm: 1.8 },
              py: { xs: 0.4, sm: 0.7 },
              minHeight: { xs: 30, sm: 36 },
              background: "linear-gradient(120deg, #fb923c 0%, #f43f5e 100%)",
              "&:hover": {
                background: "linear-gradient(120deg, #f97316 0%, #ef4444 100%)",
                boxShadow: "0 12px 30px rgba(239, 68, 68, 0.4)",
              },
            }}
          >
            Ver Projeto
          </Button>
        )}
        {project.githubLink && (
          <Button
            component="a"
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            variant="outlined"
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: { xs: "0.78rem", sm: "0.875rem" },
              px: { xs: 1.2, sm: 1.8 },
              py: { xs: 0.4, sm: 0.7 },
              minHeight: { xs: 30, sm: 36 },
              color: "#e2e8f0",
              borderColor: "rgba(226, 232, 240, 0.35)",
            }}
          >
            GitHub
          </Button>
        )}
      </Box>
    </Paper>
  );
};

export default ProjectCard;
