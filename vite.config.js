import { readdirSync, statSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Added to the built page only: the dev server needs inline scripts this would block.
const csp = "default-src 'self'; base-uri 'none'; form-action 'none'";

// The version people get is the one app file in public/. The page takes its number and size from it.
const folder = new URL('public/', import.meta.url);
const files = readdirSync(folder).filter((name) => name.endsWith('.apk'));
const version = files[0]?.match(/^FunX-(\d+\.\d+\.\d+)\.apk$/)?.[1];
if (files.length !== 1 || !version) {
  throw new Error(`public/ needs exactly one app file, named like FunX-1.0.0.apk. It has: ${files.join(', ') || 'none'}`);
}
const app = { file: files[0], version, mb: Math.round(statSync(new URL(files[0], folder)).size / 1e6) };

export default defineConfig({
  define: { APP: app },
  base: './', // relative links, so the built site works from any folder or domain
  build: { assetsInlineLimit: 0 }, // pictures stay files, which the policy above allows
  plugins: [
    react(),
    {
      name: 'content-security-policy',
      apply: 'build',
      transformIndexHtml: (html) =>
        html.replace('<head>', `<head>\n  <meta http-equiv="Content-Security-Policy" content="${csp}">`),
    },
  ],
});
