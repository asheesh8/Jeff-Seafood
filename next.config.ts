import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Photos are shrunk in the browser before upload, but menu PDFs are sent
      // as they are. Vercel caps a request at 4.5 MB, so stay just under it.
      bodySizeLimit: '4mb',
    },
  },
};

export default nextConfig;
