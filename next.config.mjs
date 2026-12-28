import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname
  },
  // Home used to live at /main, and /social duplicated /connect-with-us.
  async redirects() {
    return [
      { source: '/main', destination: '/', permanent: false },
      { source: '/social', destination: '/connect-with-us', permanent: false },
    ];
  },
};

export default nextConfig;
