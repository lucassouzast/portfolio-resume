import { Box, Link, Tooltip } from "@mui/material";

const skills = [
  {
    href: "https://www.w3.org/html/",
    src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg",
    alt: "html5",
  },
  {
    href: "https://www.w3schools.com/css/",
    src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original-wordmark.svg",
    alt: "css3",
  },
  {
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
    alt: "javascript",
  },
  {
    href: "https://www.typescriptlang.org/",
    src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
    alt: "typescript",
  },
  {
    href: "https://reactjs.org/",
    src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg",
    alt: "react",
  },
  {
    href: "https://reactnative.dev/",
    src: "https://reactnative.dev/img/header_logo.svg",
    alt: "reactnative",
  },
  {
    href: "https://redux.js.org",
    src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg",
    alt: "redux",
  },
  {
    href: "https://axios-http.com/",
    src: "https://axios-http.com/assets/logo.svg",
    alt: "axios",
  },

  {
    href: "https://tailwindcss.com/",
    src: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
    alt: "tailwind",
  },
  {
    href: "https://styled-components.com/",
    src: "https://raw.githubusercontent.com/styled-components/brand/master/styled-components.png",
    alt: "styled-components",
  },
  {
    href: "https://www.chartjs.org",
    src: "https://www.chartjs.org/media/logo-title.svg",
    alt: "chartjs",
  },
  {
    href: "https://git-scm.com/",
    src: "https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg",
    alt: "git",
  },
  {
    href: "https://postman.com",
    src: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
    alt: "postman",
  },
  {
    href: "https://www.linux.org/",
    src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg",
    alt: "linux",
  },
];

export function SkillsIcons() {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: { xs: 2, sm: 3, md: 4 },
        mt: 4,
      }}
    >
      {skills.map((skill) => (
        <Tooltip title={skill.alt} key={skill.alt}>
          <Link
            href={skill.href}
            target="_blank"
            rel="noreferrer"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexBasis: {
                xs: "30%",
                sm: "22%",
                md: "15%",
              },
              background:
                "linear-gradient(135deg, rgba(14, 19, 27, 0.8), rgba(15,23,42,0.8))",
              backdropFilter: "blur(10px)",
              minWidth: 80,
              maxWidth: 120,
              aspectRatio: "1 / 1",
              borderRadius: 2,
              padding: 4,
              border: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: 1,
              transition: "transform 0.2s ease-in-out",
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: 4,
              },
            }}
          >
            <Box
              component="img"
              src={skill.src}
              alt={skill.alt}
              sx={{
                width: { xs: 60, sm: 50, md: 60 },
                height: "auto",
              }}
            />
          </Link>
        </Tooltip>
      ))}
    </Box>
  );
}
