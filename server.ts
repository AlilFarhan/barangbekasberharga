import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  DEFAULT_N8N_WEBHOOK_URL,
  buildN8nWebhookPayload,
  classifyWebhookError,
  extractWebhookReply,
  sanitizeChatHistory,
  sanitizeSessionId,
  validateWebhookUrl,
} from './src/utils/webhookChat.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';
const WEBHOOK_TIMEOUT_MS = 30_000;

function resolveN8nWebhookUrl(): string {
  const configured = process.env.N8N_WEBHOOK_URL?.trim();
  return validateWebhookUrl(configured || DEFAULT_N8N_WEBHOOK_URL);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req, res) => {
    const controller = new AbortController();
    const timeoutHandle = setTimeout(() => {
      controller.abort();
    }, WEBHOOK_TIMEOUT_MS);

    try {
      const { message, history, sessionId } = req.body as {
        message?: unknown;
        history?: unknown;
        sessionId?: unknown;
      };

      if (typeof message !== 'string' || message.trim().length === 0) {
        res.status(400).json({
          error: 'Pesan tidak boleh kosong. Silakan tulis pertanyaan kamu.',
        });
        return;
      }

      let webhookUrl: string;
      try {
        webhookUrl = resolveN8nWebhookUrl();
      } catch (configErr) {
        console.error(
          '[api/chat] Invalid webhook URL configuration:',
          configErr instanceof Error ? configErr.message : 'unknown error'
        );
        res.status(500).json({
          error: 'Konfigurasi alamat webhook chatbot pada server tidak valid.',
        });
        return;
      }

      const safeSessionId = sanitizeSessionId(sessionId);
      const safeHistory = sanitizeChatHistory(history);
      const payload = buildN8nWebhookPayload({
        message,
        sessionId: safeSessionId,
        history: safeHistory,
      });

      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const rawBody = await upstream.text();

      if (!upstream.ok) {
        console.error('[api/chat] n8n webhook error status:', upstream.status);
        const mapped = classifyWebhookError(upstream.status, rawBody);
        res.status(mapped.httpStatus).json({ error: mapped.userMessage });
        return;
      }

      const reply = extractWebhookReply(
        rawBody,
        upstream.headers.get('content-type')
      );

      if (!reply) {
        console.error(
          '[api/chat] n8n webhook returned an empty or unsupported reply payload.'
        );
        res.status(502).json({
          error:
            'Webhook n8n merespons tanpa teks balasan. Pastikan respons webhook mengembalikan field "output", "reply", "text", atau "message".',
        });
        return;
      }

      res.json({ reply, sessionId: safeSessionId });
    } catch (err: unknown) {
      const isAbort =
        err instanceof Error &&
        (err.name === 'AbortError' || err.message.includes('aborted'));

      if (isAbort) {
        console.error('[api/chat] n8n webhook request timed out.');
        res.status(504).json({
          error:
            'Webhook chatbot n8n terlalu lama merespons. Silakan coba kirim ulang pesan kamu.',
        });
        return;
      }

      console.error(
        '[api/chat] n8n webhook request failed:',
        err instanceof Error ? err.message : 'unknown error'
      );
      res.status(502).json({
        error:
          'Gagal terhubung ke webhook chatbot n8n. Periksa status layanan n8n lalu coba lagi.',
      });
    } finally {
      clearTimeout(timeoutHandle);
    }
  });

  const distPath = path.resolve(__dirname, 'dist');
  const distIndexPath = path.join(distPath, 'index.html');

  const serveStaticDist = () => {
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(distIndexPath);
    });
  };

  if (isProd) {
    serveStaticDist();
  } else {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch (viteErr) {
      if (fs.existsSync(distIndexPath)) {
        console.warn(
          '[server] Vite unavailable; falling back to static dist/ bundle.'
        );
        serveStaticDist();
      } else {
        throw viteErr;
      }
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Barang Bekas Barang Berharga running at http://localhost:${PORT}`
    );
  });
}

startServer();
