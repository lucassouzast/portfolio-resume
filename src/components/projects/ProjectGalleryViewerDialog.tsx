import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import type { Project } from "../../services/portfolioApi";

type Props = {
  project: Project | null;
  open: boolean;
  currentIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

const ProjectGalleryViewerDialog = ({
  project,
  open,
  currentIndex,
  onClose,
  onPrevious,
  onNext,
}: Props) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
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
      <DialogTitle sx={{ fontWeight: 700 }}>{project?.title} - Galeria</DialogTitle>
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
            onClick={onPrevious}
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
            onClick={onNext}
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

          {project?.images?.[currentIndex]?.imageUrl && (
            <Box
              component="img"
              src={project.images[currentIndex].imageUrl}
              alt={`${project.title}-viewer-${currentIndex + 1}`}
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
            onClick={onPrevious}
            sx={{ textTransform: "none", color: "#e2e8f0", borderColor: "rgba(226, 232, 240, 0.35)" }}
          >
            Anterior
          </Button>
          <Typography sx={{ color: "#cbd5e1" }}>
            {(project?.images?.length ?? 0) > 0
              ? `${currentIndex + 1} / ${project?.images?.length}`
              : "0 / 0"}
          </Typography>
          <Button
            variant="outlined"
            onClick={onNext}
            sx={{ textTransform: "none", color: "#e2e8f0", borderColor: "rgba(226, 232, 240, 0.35)" }}
          >
            Proxima
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectGalleryViewerDialog;
