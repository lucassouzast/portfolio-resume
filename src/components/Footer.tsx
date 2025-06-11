import { Box, Typography, IconButton, Stack, useTheme } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";

export default function FooterSection() {
  const socialLinks = [
    { icon: <GitHubIcon />, url: "https://github.com/lucassouzast" },
    {
      icon: <LinkedInIcon />,
      url: "https://www.linkedin.com/in/lucassouza-js/",
    },
    {
      icon: <InstagramIcon />,
      url: "https://www.instagram.com/lucassouza.__/",
    },
  ];

  return (
    <Box
    id="contato"
      sx={{
        mt: 8,
        background: "linear-gradient(to bottom, #111827, #0f172a)",
        py: 6,
        color: "#e5e7eb",
        textAlign: "center",
        position: "relative",
      }}
    >
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Me encontre em
      </Typography>
      <Typography variant="subtitle1">
        Sinta-se livre para se conectar comigo
      </Typography>

      <Stack direction="row" spacing={3} justifyContent="center" mt={4}>
        {socialLinks.map((link, index) => (
          <IconButton
            key={index}
            href={link.url}
            target="_blank"
            sx={{
              backgroundColor: "#1e293b",
              color: "#fff",
              "&:hover": {
                backgroundColor: "#9333ea",
                color: "#fff",
              },
              width: 48,
              height: 48,
              borderRadius: "50%",
              transition: "0.3s",
            }}
          >
            {link.icon}
          </IconButton>
        ))}
      </Stack>

      <Box
        sx={{
          mt: 6,
          pt: 2,
          borderTop: "1px solid #374151",
          fontSize: 14,
          display: "flex",
          justifyContent: "space-between",
          px: { xs: 2, md: 8 },
          flexWrap: "wrap",
        }}
      >
        <Typography>
          Desenvolvido e projetado por{" "}
          <Box component="span" fontWeight="bold">
            Lucas Souza
          </Box>
        </Typography>
        <Typography>Copyright © 2025 LS</Typography>
      </Box>
    </Box>
  );
}
