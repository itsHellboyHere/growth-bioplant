// Highlights ke 4 icons — line style, currentColor
const PATHS = {
  sprout: "M12 21v-8m0 0c0-4.5 3-7.5 8-8-.3 5-3.4 8-8 8Zm0 2c0-4-2.6-6.6-7-7 .3 4.3 2.9 7 7 7ZM6 21h12",
  yield: "M4 20h16M6 16l4-4 3 3 6-7m0 0h-4m4 0v4",
  farm: "M3 20h18M5 20v-6l7-5 7 5v6M10 20v-4h4v4M12 4v2",
  forest: "M8 20v-3m8 3v-5M8 17c-2.8 0-4-1.6-4-3.4C4 11.5 6 8 8 4c2 4 4 7.5 4 9.6 0 1.8-1.2 3.4-4 3.4Zm8-2c-2.4 0-3.5-1.3-3.5-2.9 0-1.6 1.6-4.4 3.5-7.6 1.9 3.2 3.5 6 3.5 7.6 0 1.6-1.1 2.9-3.5 2.9Z",
};

export default function HighlightIcon({ name, className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
