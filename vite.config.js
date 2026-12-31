import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function readJson(path) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
}

// One page per row of src/content/languages.json, with its title and description from
// src/content/translations.json.
const translations = readJson('./src/content/translations.json');
const translate = (key, language) => translations.find((row) => row.key === key)[language];

const PAGES = readJson('./src/content/languages.json').map(({ code, direction }) => ({
  language: code,
  direction,
  title: translate('page.title', code),
  description: translate('page.description', code),
}));

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/**
 * Writes en/index.html and ar/index.html next to index.html in the build, each with its
 * own language, direction, title and description, so that /en/ and /ar/ work on any static
 * host. The dev server already answers /en/ and /ar/ with index.html.
 */
function languagePages() {
  return {
    name: 'language-pages',
    apply: 'build',
    // After the build has written its files, so that dist/index.html is final.
    writeBundle({ dir }) {
      const html = readFileSync(join(dir, 'index.html'), 'utf8');
      PAGES.forEach(({ language, direction, title, description }) => {
        const source = html
          .replace('<html lang="en">', `<html lang="${language}" dir="${direction}">`)
          .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
          .replace(
            /(<meta\s+name="description"\s+content=")[^"]*"/,
            `$1${escapeHtml(description)}"`,
          );
        mkdirSync(join(dir, language), { recursive: true });
        writeFileSync(join(dir, language, 'index.html'), source);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), languagePages()],
});
