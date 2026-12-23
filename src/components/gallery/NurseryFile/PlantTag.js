// Cover ke upar sutli se bandha paudhe ka tag (asli lookbook ke paper-clip ki jagah)
export default function PlantTag({ className, height, label, style }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 112"
      width={height * (40 / 112)}
      height={height}
      style={style}
      aria-hidden="true"
    >
      {/* sutli: file ke kinare ke upar se loop, tag ke chhed tak */}
      <path
        d="M20 2c-9 0-12 8-11 16s5 14 11 22M20 2c8 0 11 9 9 17s-5 13-9 21"
        fill="none"
        stroke="#c9a46a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M20 2c-9 0-12 8-11 16s5 14 11 22" fill="none" stroke="#8a6a3c" strokeWidth="0.7" strokeDasharray="1.6 2.2" />
      {/* tag */}
      <path d="M8 46l12-9 12 9v56a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#f4efe2" stroke="#d8cfb9" strokeWidth="1" />
      <circle cx="20" cy="45" r="2.6" fill="#2a1a12" opacity=".75" />
      <rect x="8" y="94" width="24" height="12" rx="2" fill="#47960a" opacity=".9" />
      {/* naam seedha likha — Hindi bhi padha ja sake; lamba ho to tag ki chaudai mein sikod do */}
      <text
        x="20"
        y="78"
        textAnchor="middle"
        fontFamily="Georgia, 'Noto Sans Devanagari', serif"
        fontWeight="700"
        fontSize="9.5"
        fill="#2a1a12"
        textLength={label.length > 3 ? 20 : undefined}
        lengthAdjust="spacingAndGlyphs"
      >
        {label}
      </text>
    </svg>
  );
}
