import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://goodeyefor.org',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
  server: { port: 8864 },
  // Lugares virou Aprender em 2026-12-12: os endereços antigos, já publicados, levam aos novos.
  // Os livros, que eram uma página só (/learn/books/), viraram duas: design e arte.
  redirects: {
    '/places': '/learn/',
    '/places/books': '/learn/design-books/',
    '/learn/books': '/learn/design-books/',
    '/places/glossary': '/learn/glossary/',
    '/places/glossary/[slug]': '/learn/glossary/[slug]',
    '/pt/lugares': '/pt/aprender/',
    '/pt/lugares/livros': '/pt/aprender/livros-de-design/',
    '/pt/aprender/livros': '/pt/aprender/livros-de-design/',
    '/pt/lugares/glossario': '/pt/aprender/glossario/',
    '/pt/lugares/glossario/[slug]': '/pt/aprender/glossario/[slug]',
  },
  devToolbar: { enabled: false },
});
