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
  const carouselItems = [...skills, ...skills];

  return (
    <Box
      sx={{
        mt: 4,
        position: "relative",
        overflow: "hidden",
        px: { xs: 1, sm: 2 },
        "&::before, &::after": {
          content: '""',
          position: "absolute",
          top: 0,
          bottom: 0,
          width: { xs: 24, sm: 48 },
          zIndex: 2,
          pointerEvents: "none",
        },
        "&::before": {
          left: 0,
          background:
            "linear-gradient(90deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0) 100%)",
        },
        "&::after": {
          right: 0,
          background:
            "linear-gradient(270deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0) 100%)",
        },
        "@keyframes skillsCarousel": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "&:hover .skills-track": {
          animationPlayState: "paused",
        },
      }}
    >
      <Box
        className="skills-track"
        sx={{
          width: "max-content",
          display: "flex",
          alignItems: "center",
          gap: { xs: 1.5, sm: 2, md: 2.5 },
          animation: "skillsCarousel 26s linear infinite",
          willChange: "transform",
        }}
      >
        {carouselItems.map((skill, index) => (
          <Tooltip title={skill.alt} key={`${skill.alt}-${index}`}>
            <Link
              href={skill.href}
              target="_blank"
              rel="noreferrer"
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                  "linear-gradient(135deg, rgba(14, 19, 27, 0.8), rgba(15,23,42,0.8))",
                backdropFilter: "blur(10px)",
                width: { xs: 84, sm: 96, md: 108 },
                height: { xs: 84, sm: 96, md: 108 },
                borderRadius: 2,
                p: { xs: 2, sm: 2.5, md: 3 },
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: 1,
                flex: "0 0 auto",
                transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-3px) scale(1.03)",
                  boxShadow: 4,
                },
              }}
            >
              <Box
                component="img"
                src={skill.src}
                alt={skill.alt}
                sx={{
                  width: { xs: 44, sm: 50, md: 56 },
                  height: "auto",
                }}
              />
            </Link>
          </Tooltip>
        ))}
      </Box>
    </Box>
  );
}
