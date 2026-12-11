// Social icons — line style, currentColor
const ICONS = {
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </>
  ),
  facebook: (
    <path d="M14 8.5h2.5V5H14c-2.2 0-3.6 1.6-3.6 3.8V11H8v3.4h2.4V21h3.4v-6.6h2.6l.5-3.4h-3.1V9.2c0-.4.3-.7.7-.7Z" fill="currentColor" />
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="m10.3 9.3 4.6 2.7-4.6 2.7V9.3Z" fill="currentColor" />
    </>
  ),
};

export default function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
      {ICONS[name]}
    </svg>
  );
}
