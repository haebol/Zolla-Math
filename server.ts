import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { handleCfAdminAuthRequest } from './shared/cfAdminAuth.ts';

function loadDotEnvIfNeeded(): void {
  if (process.env.ADMIN_PASSCODE) return;
  for (const filename of ['.env.local', '.env']) {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) continue;
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const eqIdx = line.indexOf('=');
        if (eqIdx <= 0) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (!(key in process.env)) {
          process.env[key] = val;
        }
      }
    } catch {
      // Ignore .env read errors
    }
  }
}

async function startServer(): Promise<void> {
  loadDotEnvIfNeeded();

  const app = express();
  const port = Number(process.env.PORT || 3000);

  app.use('/api/admin/auth', express.json({ limit: '16kb' }), async (req, res) => {
    try {
      const origin = `http://${req.headers.host || `localhost:${port}`}`;
      const targetUrl = new URL(req.originalUrl, origin).toString();
      const headers = new Headers();

      const authHeader = req.headers.authorization;
      if (typeof authHeader === 'string' && authHeader) {
        headers.set('Authorization', authHeader);
      }
      const contentType = req.headers['content-type'];
      if (typeof contentType === 'string' && contentType) {
        headers.set('Content-Type', contentType);
      }
      if (req.ip) {
        headers.set('X-Forwarded-For', req.ip);
      }

      const method = req.method.toUpperCase();
      const hasBody = method !== 'GET' && method !== 'HEAD';
      const webReq = new Request(targetUrl, {
        method,
        headers,
        body: hasBody ? JSON.stringify(req.body ?? {}) : undefined,
      });

      const webRes = await handleCfAdminAuthRequest(webReq, {
        ADMIN_PASSCODE: process.env.ADMIN_PASSCODE,
        ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
      });

      res.status(webRes.status);
      webRes.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });
      const text = await webRes.text();
      res.send(text);
    } catch (error) {
      console.error('Admin auth handler error:', error);
      res.status(500).json({ error: '관리자 인증 처리 중 오류가 발생했습니다.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
