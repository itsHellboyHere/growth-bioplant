// Plants pages ke saare chhote icons — ek jagah (stroke wale, currentColor)
const PATHS = {
  shield: "M12 3 4.5 6v6c0 4.4 3.2 7.9 7.5 9 4.3-1.1 7.5-4.6 7.5-9V6L12 3Zm-3.2 9.2 2.2 2.2 4.4-4.4",
  sprout: "M12 21v-7m0 0c0-4 3-7 7-7 0 4-3 7-7 7Zm0 1c0-3.3-2.5-6-6-6 0 3.3 2.5 6 6 6Z",
  box: "M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Zm0 0L12 12m0 0 8.5-4.5M12 12v9",
  truck: "M3 6h11v9H3zM14 9h4l3 3v3h-7M7 19.3a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Zm10 0a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z",
  factory: "M3 21V10l5 3V10l5 3V10l5 3V5h3v16H3Zm4-4h2m4 0h2",
  fruit: "M12 8c-4.4 0-7 3-7 6.5S8 21 12 21s7-3 7-6.5S16.4 8 12 8Zm0 0c0-2 1-4 3-5m-3 5c-.5-1.5-2-2.5-4-2.5",
  tree: "M12 21v-5m0 0-3-3m3 3 3-3m-3 3c-4.4 0-7-2.4-7-5.5C5 7.3 8 4 12 3c4 1 7 4.3 7 7.5S16.4 16 12 16Z",
  calendar: "M4 6.5h16V20H4zM4 10h16M8 3.5v4m8-4v4",
  drop: "M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5Z",
  grid: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm4.6-1.9L20 20",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  check: "M5 12.5 9.5 17 19 7.5",
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15m-1-1 7-7",
  land: "M3 18c3-2 6-2 9 0s6 2 9 0M3 13.5c3-2 6-2 9 0s6 2 9 0M12 4v5m0-5 3 3m-3-3L9 7",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2",
  phone: "M6.6 3.5h2.6l1.4 4-1.9 1.3a11 11 0 0 0 6.5 6.5l1.3-1.9 4 1.4v2.6a1.8 1.8 0 0 1-1.9 1.8C10.4 18.6 5.4 13.6 4.8 5.4a1.8 1.8 0 0 1 1.8-1.9Z",
  chat: "M4 19.5 5.2 16A7.5 7.5 0 1 1 8 18.8L4 19.5Z",
  ruler: "M3 16.5 16.5 3 21 7.5 7.5 21 3 16.5Zm4-1 1.5 1.5m1-4 1.5 1.5m1-4 1.5 1.5",
};

export default function Icon({ name, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
