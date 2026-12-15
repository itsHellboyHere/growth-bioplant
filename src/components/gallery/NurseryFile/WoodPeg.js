import { forwardRef } from "react";

// File ke kinare par lagi lakdi ki chimti (asli lookbook ke binder-clip ki jagah).
// ViewBox wahi 120×64 rakha hai taaki geometry.js ka jaw/rest hisaab seedha chale.
// springRef: dhaatu ke spring ka gradient — cursor ke saath roshni ghumane ke liye.
const WoodPeg = forwardRef(function WoodPeg({ uid, className, width, style, springRef }, ref) {
  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 120 64"
      width={width}
      height={width * (64 / 120)}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={uid + "wood"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0d3a2" />
          <stop offset=".45" stopColor="#d6a86b" />
          <stop offset="1" stopColor="#a8773f" />
        </linearGradient>
        <linearGradient ref={springRef} id={uid + "spring"} x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(18 .5 .5)">
          <stop offset="0" stopColor="#8b979b" />
          <stop offset=".35" stopColor="#f4f8f9" />
          <stop offset=".6" stopColor="#7b878b" />
          <stop offset="1" stopColor="#dfe7e9" />
        </linearGradient>
        <pattern id={uid + "grain"} width="18" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 2.5c5-1 9 1 18 0" fill="none" stroke="#8a5f2e" strokeOpacity=".22" strokeWidth=".6" />
        </pattern>
      </defs>
      {/* upar wala prong: handle (baayein) khula, pakadne wala sira (daayein) neeche ki taraf */}
      <path d="M10 13c0-3 2.5-5 5.5-4.4L62 17l46 9.5c3.4.7 4.6 4.8 2 7L76 31.5 60 26 14 20.5C11.6 20.2 10 17.5 10 13z" fill={"url(#" + uid + "wood)"} />
      <path d="M10 13c0-3 2.5-5 5.5-4.4L62 17l46 9.5c3.4.7 4.6 4.8 2 7L76 31.5 60 26 14 20.5C11.6 20.2 10 17.5 10 13z" fill={"url(#" + uid + "grain)"} />
      {/* neeche wala prong — upar wale ka aaina */}
      <path d="M10 51c0 3 2.5 5 5.5 4.4L62 47l46-9.5c3.4-.7 4.6-4.8 2-7L76 32.5 60 38 14 43.5C11.6 43.8 10 46.5 10 51z" fill={"url(#" + uid + "wood)"} />
      <path d="M10 51c0 3 2.5 5 5.5 4.4L62 47l46-9.5c3.4-.7 4.6-4.8 2-7L76 32.5 60 38 14 43.5C11.6 43.8 10 46.5 10 51z" fill={"url(#" + uid + "grain)"} />
      {/* handle ke beech ki khaali jagah ki parchhai */}
      <path d="M16 21l44 5.5v11.5L16 43z" fill="#2a1a12" opacity=".28" />
      {/* spring: lipta hua taar + dono taraf ki bhujaayein */}
      <path d="M44 24.5L60 32 44 39.5" fill="none" stroke={"url(#" + uid + "spring)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="60" cy="32" rx="4.5" ry="7.5" fill="none" stroke={"url(#" + uid + "spring)"} strokeWidth="2.2" />
      <ellipse cx="64" cy="32" rx="4.5" ry="7.5" fill="none" stroke={"url(#" + uid + "spring)"} strokeWidth="2.2" />
    </svg>
  );
});

export default WoodPeg;
