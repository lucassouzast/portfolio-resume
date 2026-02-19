import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import type { Project } from "../../services/portfolioApi";

type Props = {
  project: Project | null;
  open: boolean;
  onClose: () => void;
  onOpenGalleryViewer: (index: number) => void;
};

const ProjectDetailsDialog = ({ project, open, onClose, onOpenGalleryViewer }: Props) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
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
          {project?.title}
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
            {project?.image && (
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
                  src={project.image}
                  alt={project.title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </Box>
            )}

            <Typography sx={{ color: "#e2e8f0", mb: 2 }}>{project?.description}</Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
              {(project?.technologies ?? []).map((tech, index) => (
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
              {project?.liveUrl && (
                <Button
                  component="a"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="contained"
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    textTransform: "none",
                    fontWeight: 700,
                    flex: { xs: "1 1 100%", sm: "1 1 auto" },
                    background: "linear-gradient(120deg, #f97316 0%, #ef4444 100%)",
                    transition:
                      "transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease",
                    boxShadow: "0 10px 24px rgba(239, 68, 68, 0.28)",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-35%",
                      width: "30%",
                      height: "100%",
                      background:
                        "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)",
                      transform: "skewX(-18deg)",
                      transition: "left 0.45s ease",
                    },
                    "&:hover": {
                      transform: "translateY(-2px) scale(1.02)",
                      filter: "brightness(1.06)",
                      boxShadow: "0 16px 32px rgba(239, 68, 68, 0.38)",
                      "&::before": {
                        left: "120%",
                      },
                    },
                    "&:active": {
                      transform: "translateY(0) scale(0.99)",
                    },
                    "&:focus-visible": {
                      outline: "2px solid rgba(255,255,255,0.9)",
                      outlineOffset: 2,
                    },
                  }}
                >
                  Ir ao site
                </Button>
              )}
              {project?.githubLink && (
                <Button
                  component="a"
                  href={project.githubLink}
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
                  Repositorio
                </Button>
              )}
            </Box>
          </Box>

          <Box>
            {project?.images && project.images.length > 0 ? (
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
                  {project.images.map((item, index) => (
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
                      onClick={() => onOpenGalleryViewer(index)}
                    >
                      <Box
                        component="img"
                        src={item.imageUrl}
                        alt={`${project.title}-galeria-${index + 1}`}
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
                  Este projeto ainda nao possui imagens na galeria.
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailsDialog;
