import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { figureCaptions } from './src/lib/figure-captions.mjs';
import redirects from './src/data/redirects.json' with { type: 'json' };

export default defineConfig({
  site: 'https://blog.web3labs.com',
  trailingSlash: 'always',
  redirects,
  image: { layout: 'constrained', responsiveStyles: true },
  markdown: {
    // Leave quotes and dashes exactly as authored: posts are full of CLI flags.
    processor: satteri({ features: { smartPunctuation: false }, hastPlugins: [figureCaptions] }),
    shikiConfig: { theme: 'github-dark' },
  },
});
