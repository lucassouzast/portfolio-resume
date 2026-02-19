import { Box, Paper, Typography } from "@mui/material";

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
        width: "100%",
        maxWidth: maxWidth ?? 360,
        mx: "auto",
        p: 2.5,
        height: 460,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background:
          "linear-gradient(160deg, rgba(30, 41, 59, 0.92), rgba(15, 23, 42, 0.92))",
        border: "1px solid rgba(99, 102, 241, 0.25)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 16px 40px rgba(15, 23, 42, 0.55)",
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
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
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
        <Typography variant="h6" sx={{ fontWeight: 700, color: "#ffffff" }}>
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
                sx={{
                  px: 1.2,
                  py: 0.4,
                  borderRadius: 999,
                  backgroundColor: "rgba(99, 102, 241, 0.2)",
                  border: "1px solid rgba(99, 102, 241, 0.35)",
                  fontSize: 12,
                  color: "#ffffff",
                }}
              >
                {tech}
              </Box>
            ))}
          </Box>
        )}
      </Box>

      <Box sx={{ mt: 2, display: "flex", gap: 2, flexWrap: "wrap" }}>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            style={{ color: "#ffffff", fontWeight: 600 }}
          >
            Live
          </a>
        )}
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            style={{ color: "#ffffff", fontWeight: 600 }}
          >
            GitHub
          </a>
        )}
      </Box>
    </Paper>
  );
};

export default ProjectCard;
