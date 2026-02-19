import { Box, Typography } from "@mui/material";

type Props = {
  title: string;
};

const ProjectsSectionHeader = ({ title }: Props) => {
  return (
    <Box mb={2} textAlign="center" width="100%">
      <Typography
        variant="h4"
        fontWeight="bold"
        fontSize={{ xs: "1.5rem", sm: "1.75rem", md: "2rem" }}
      >
        {title}
      </Typography>
      <Box
        sx={{
          mt: 1.2,
          mx: "auto",
          width: { xs: "120px" },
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
  );
};

export default ProjectsSectionHeader;
