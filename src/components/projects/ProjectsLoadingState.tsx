import { Box, Card, CardContent, Grid, Skeleton, Stack } from "@mui/material";
import ProjectsSectionHeader from "./ProjectsSectionHeader";

const loadingCards = Array.from({ length: 3 });

const SkeletonProjectCard = () => {
  return (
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
        <Skeleton variant="text" height={28} sx={{ bgcolor: "rgba(255, 255, 255, 0.12)" }} />
        <Skeleton
          variant="text"
          height={20}
          sx={{ bgcolor: "rgba(255, 255, 255, 0.08)", mt: 1 }}
        />
        <Skeleton variant="text" height={20} sx={{ bgcolor: "rgba(255, 255, 255, 0.08)" }} />
        <Stack direction={{ xs: "column" }} spacing={1} sx={{ mt: "auto", pt: 2 }}>
          <Skeleton variant="rounded" height={32} sx={{ bgcolor: "rgba(255, 255, 255, 0.12)" }} />
          <Skeleton variant="rounded" height={32} sx={{ bgcolor: "rgba(255, 255, 255, 0.08)" }} />
        </Stack>
      </CardContent>
    </Card>
  );
};

type Props = {
  completedTitle: string;
  learningTitle: string;
};

const ProjectsLoadingState = ({ completedTitle, learningTitle }: Props) => {
  return (
    <>
      <ProjectsSectionHeader title={completedTitle} />
      <Grid container spacing={2} direction="row" justifyContent="center" alignItems="center">
        {loadingCards.map((_, index) => (
          <Grid key={`completed-skeleton-${index}`} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
            <SkeletonProjectCard />
          </Grid>
        ))}
      </Grid>

      <Box mt={4}>
        <ProjectsSectionHeader title={learningTitle} />
      </Box>
      <Grid container spacing={2} direction="row" justifyContent="center" alignItems="center">
        {loadingCards.map((_, index) => (
          <Grid key={`learning-skeleton-${index}`} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
            <SkeletonProjectCard />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default ProjectsLoadingState;
