/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
 
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Serve the static redesign (public/index.html) at the root URL.
  // The previous v0 page now lives at /v0-classic.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/index.html' },
        // The edition before this one, kept whole.
        { source: '/archive/2026', destination: '/archive/2026/index.html' },
        // Client site, hosted here as a demo.
        { source: '/work/laptop-bazar', destination: '/work/laptop-bazar/index.html' },
      ],
    }
  },
}

export default nextConfig