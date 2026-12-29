import type { NextConfig } from 'next';

const config: NextConfig = {
  // GitHub Pages serves files only, so every page is written at build time.
  output: 'export',
};

export default config;
