import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    output: 'standalone',
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    async redirects() {
      return [
        {
          source: '/service/passport/passport-required-document',
          destination: '/services/passport/passport-required-document',
          permanent: true,
        },
        {
          source: '/np/service/passport/passport-required-document',
          destination: '/np/services/passport/passport-required-document',
          permanent: true,
        },
        {
          source: '/services/national-id/naya-darta/required-documents',
          destination: '/services/national-id/required-documents',
          permanent: true,
        },
        {
          source: '/np/services/national-id/naya-darta/required-documents',
          destination: '/np/services/national-id/required-documents',
          permanent: true,
        },
      ];
    },
    async headers() {
      return [
        {
          source: '/ads.txt',
          headers: [
            { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
            { key: 'X-Robots-Tag', value: 'all' },
            { key: 'X-Content-Type-Options', value: 'nosniff' },
          ],
        },
        {
          source: '/:path*',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          ],
        },
      ];
    },
  };
}
