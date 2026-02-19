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
  const marqueeSkills = [...skills, ...skills];

  return (
    <Box
      sx={{
        mt: 4,
        position: "relative",
      }}
    >
      <Box
        sx={{
          width: "100%",
          overflow: "hidden",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "stretch",
            width: "max-content",
            gap: { xs: 2, sm: 3, md: 4 },
            animation: "skillsMarquee 38s linear infinite",
            "@keyframes skillsMarquee": {
              "0%": { transform: "translateX(0)" },
              "100%": { transform: "translateX(-50%)" },
            },
          }}
        >
          {marqueeSkills.map((skill, index) => (
            <Tooltip title={skill.alt} key={`${skill.alt}-${index}`}>
              <Link
                href={skill.href}
                target="_blank"
                rel="noreferrer"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: "0 0 auto",
                  width: { xs: 88, sm: 104, md: 120 },
                  height: { xs: 88, sm: 104, md: 120 },
                  background:
                    "linear-gradient(135deg, rgba(14, 19, 27, 0.8), rgba(15,23,42,0.8))",
                  backdropFilter: "blur(10px)",
                  borderRadius: 2,
                  padding: 2.2,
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
                    width: "100%",
                    maxWidth: { xs: 56, sm: 64, md: 72 },
                    height: "auto",
                  }}
                />
              </Link>
            </Tooltip>
          ))}
        </Box>
      </Box>
      <Box
        sx={{
          mt: 1.5,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: 136,
            height: 3,
            borderRadius: 999,
            background:
              "linear-gradient(90deg, rgba(249,115,22,0.2), rgba(249,115,22,0.95), rgba(249,115,22,0.2))",
            animation: "skillsPulse 2.2s ease-in-out infinite",
            "@keyframes skillsPulse": {
              "0%": { opacity: 0.6, transform: "scaleX(0.9)" },
              "50%": { opacity: 1, transform: "scaleX(1)" },
              "100%": { opacity: 0.6, transform: "scaleX(0.9)" },
            },
          }}
        />
      </Box>
    </Box>
  );
}
