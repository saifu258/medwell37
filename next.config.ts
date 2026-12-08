import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';
import { isClientReview, isPublished } from './src/lib/publication';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
const config: NextConfig = {
  poweredByHeader: false,
  ...(isClientReview
    ? { distDir: '.next-client-review' }
    : process.env.MEDWELL_APPOINTMENT_PREVIEW === 'true'
      ? { distDir: '.next-appointments' }
      : {}),
  // The image optimizer's internal requests omit Authorization. Serve the
  // existing compressed WebPs directly behind the gate during client review.
  images: { formats: ['image/webp'], unoptimized: isClientReview },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          ...(!isPublished ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] : []),
        ],
      },
    ];
  },
};
export default withNextIntl(config);
