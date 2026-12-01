import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type { IncomingMessage, ServerResponse } from 'http';
import { defineConfig, loadEnv } from 'vite';

function createDevVerifyAdminMiddleware(adminPasscode: string) {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const reqPath = (req.url || '').split('?')[0];
    if (reqPath !== '/api/verify-admin') {
      next();
      return;
    }
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }));
      return;
    }
    if (!adminPasscode) {
      res.statusCode = 503;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify({ ok: false, error: 'ADMIN_PASSCODE_NOT_CONFIGURED' }));
      return;
    }

    let rawBody = '';
    req.on('data', (chunk) => {
      rawBody += chunk;
      if (rawBody.length > 4096) {
        req.destroy();
      }
    });
    req.on('end', () => {
      let submitted = '';
      try {
        const parsed = JSON.parse(rawBody || '{}') as { passcode?: unknown };
        submitted = typeof parsed.passcode === 'string' ? parsed.passcode.trim() : '';
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ ok: false, error: 'INVALID_REQUEST' }));
        return;
      }

      if (!submitted) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ ok: false, error: 'INVALID_PASSCODE' }));
        return;
      }

      const a = crypto.createHash('sha256').update(submitted).digest();
      const b = crypto.createHash('sha256').update(adminPasscode).digest();
      const matched = crypto.timingSafeEqual(a, b);

      res.statusCode = matched ? 200 : 401;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(
        JSON.stringify(matched ? { ok: true } : { ok: false, error: 'INVALID_PASSCODE' })
      );
    });
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const devAdminPasscode = (
    env.ADMIN_PASSCODE ||
    process.env.ADMIN_PASSCODE ||
    ''
  ).trim();

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'dev-verify-admin-endpoint',
        configureServer(server) {
          server.middlewares.use(createDevVerifyAdminMiddleware(devAdminPasscode));
        },
        configurePreviewServer(server) {
          server.middlewares.use(createDevVerifyAdminMiddleware(devAdminPasscode));
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      allowedHosts: true as const,
    },
  };
});
