/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // "हमारे बारे में" ab "कैसे उगाते हैं" mein — purana link toote nahi
  async redirects() {
    return [
      { source: "/about", destination: "/how-we-grow", permanent: true },
      { source: "/en/about", destination: "/en/how-we-grow", permanent: true },
      { source: "/hi/about", destination: "/how-we-grow", permanent: true },
    ];
  },
};

export default nextConfig;
