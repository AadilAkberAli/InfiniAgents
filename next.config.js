// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'your-project-id.supabase.co', // replace with your Supabase project ID
      'lh3.googleusercontent.com',    // Google OAuth avatars
      'avatars.githubusercontent.com', // GitHub OAuth avatars
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // Redirect /signup to /login (single auth page)
  async redirects() {
    return [
      { source: '/signup', destination: '/login', permanent: true },
      { source: '/register', destination: '/login', permanent: true },
    ]
  },
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
