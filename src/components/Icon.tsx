const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  external: "M5 19 19 5M6 5h13v13",
  down: "M12 3v17m-7-7 7 7 7-7",
  up: "M12 21V4M5 11l7-7 7 7",
  prev: "M19 12H5m6-6-6 6 6 6",
  close: "M5 5 19 19M19 5 5 19",
  expand: "M4 9V4h5M15 4h5v5M4 15v5h5m6 0h5v-5",
  reduce: "M4 9h5V4M15 4v5h5M4 15h5v5m6 0v-5h5",
  menu: "M3 8h18M3 16h18",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  layers: "M2 7 12 2l10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export function GitHub() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.18c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.29-1.69-1.29-1.69-1.06-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.04 1.77 2.72 1.26 3.38.96.11-.75.41-1.26.74-1.56-2.58-.29-5.28-1.29-5.28-5.74 0-1.27.45-2.31 1.19-3.13-.12-.29-.52-1.47.11-3.08 0 0 .97-.31 3.19 1.19a11 11 0 0 1 5.8 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.61.23 2.79.11 3.08a4.5 4.5 0 0 1 1.19 3.13c0 4.46-2.71 5.45-5.29 5.74.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
    </svg>
  );
}
