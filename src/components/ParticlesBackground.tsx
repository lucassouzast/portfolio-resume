import { useEffect, useMemo, useState } from "react";
import { Box } from "@mui/material";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    setEnabled(!prefersReducedMotion);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setReady(true);
    });
  }, [enabled]);

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        events: {
          onHover: { enable: true, mode: "trail" },
          resize: true,
        },
      },
      particles: {
        number: {
          value: 100,
          density: { enable: true, area: 900 },
        },
        color: { value: "#ef4444" },
        links: {
          enable: true,
          color: "#ffffff",
          distance: 140,
          opacity: 0.25,
          width: 1,
        },
        opacity: {
          value: 0.35,
        },
        size: {
          value: { min: 1, max: 2 },
        },
        move: {
          enable: true,
          speed: 0.35,
          direction: "none",
          random: false,
          straight: false,
          outModes: { default: "out" },
        },
      },
    }),
    []
  );

  if (!enabled || !ready) return null;

  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.55,
      }}
      aria-hidden
    >
      <Particles id="tsparticles" options={options as any} />
    </Box>
  );
}
