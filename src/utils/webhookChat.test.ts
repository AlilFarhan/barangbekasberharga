import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_N8N_WEBHOOK_URL,
  buildN8nWebhookPayload,
  classifyWebhookError,
  extractWebhookReply,
  sanitizeChatHistory,
  sanitizeSessionId,
  validateWebhookUrl,
} from './webhookChat';

test('validateWebhookUrl accepts the configured HTTPS n8n webhook URL', () => {
  assert.equal(
    validateWebhookUrl(DEFAULT_N8N_WEBHOOK_URL),
    DEFAULT_N8N_WEBHOOK_URL
  );
});

test('validateWebhookUrl rejects non-HTTPS, private, loopback, and metadata URLs', () => {
  const disallowed = [
    '',
    'http://otomasi-n8n.skup2t.easypanel.host/webhook/123',
    'https://localhost/webhook/123',
    'https://127.0.0.1/webhook/123',
    'https://169.254.169.254/latest/meta-data/',
    'https://10.0.0.5/webhook/123',
    'https://172.16.0.10/webhook/123',
    'https://192.168.1.1/webhook/123',
    'https://[::1]/webhook/123',
    'https://user:pass@otomasi-n8n.skup2t.easypanel.host/webhook/123',
  ];

  for (const url of disallowed) {
    assert.throws(() => validateWebhookUrl(url), `Expected ${url} to be rejected`);
  }
});

test('sanitizeSessionId keeps valid IDs and generates safe fallbacks', () => {
  assert.equal(sanitizeSessionId('bb_abc123-XYZ'), 'bb_abc123-XYZ');

  const fallback = sanitizeSessionId('bad session/with?chars');
  assert.match(fallback, /^sess_[a-z0-9_]+$/);
});

test('sanitizeChatHistory keeps valid turns and caps length to 10', () => {
  const input = [
    ...Array.from({ length: 12 }, (_, idx) => ({
      role: idx % 2 === 0 ? 'user' : 'model',
      text: `Pesan ke-${idx + 1}`,
    })),
    { role: 'system', text: 'Harus dibuang' },
    { role: 'user', text: '   ' },
  ];

  const clean = sanitizeChatHistory(input);
  assert.equal(clean.length, 10);
  assert.equal(clean[0].text, 'Pesan ke-3');
  assert.equal(clean[9].text, 'Pesan ke-12');
});

test('buildN8nWebhookPayload produces n8n Chat Trigger and Webhook compatible fields', () => {
  const payload = buildN8nWebhookPayload({
    message: '  Cara buat lilin dari minyak jelantah?  ',
    sessionId: 'bb_session_01',
    history: [{ role: 'user', text: 'Halo' }],
  });

  assert.equal(payload.action, 'sendMessage');
  assert.equal(payload.sessionId, 'bb_session_01');
  assert.equal(payload.chatInput, 'Cara buat lilin dari minyak jelantah?');
  assert.equal(payload.message, 'Cara buat lilin dari minyak jelantah?');
  assert.equal(payload.history.length, 1);
  assert.equal(payload.source, 'barang-bekas-barang-berharga');
});

test('extractWebhookReply parses common n8n JSON and plain-text response formats', () => {
  assert.equal(
    extractWebhookReply(
      JSON.stringify({ output: 'Halo dari n8n!' }),
      'application/json'
    ),
    'Halo dari n8n!'
  );

  assert.equal(
    extractWebhookReply(
      JSON.stringify([{ output: 'Jawaban dalam array n8n' }]),
      'application/json'
    ),
    'Jawaban dalam array n8n'
  );

  assert.equal(
    extractWebhookReply(
      JSON.stringify({ data: { reply: 'Balasan bersarang' } }),
      'application/json'
    ),
    'Balasan bersarang'
  );

  assert.equal(
    extractWebhookReply(
      JSON.stringify([{ json: { text: 'Format item n8n' } }]),
      'application/json'
    ),
    'Format item n8n'
  );

  assert.equal(
    extractWebhookReply('Balasan teks biasa dari webhook', 'text/plain'),
    'Balasan teks biasa dari webhook'
  );

  assert.equal(
    extractWebhookReply('<!DOCTYPE html><html><body>Error</body></html>', 'text/html'),
    null
  );

  assert.equal(extractWebhookReply('   ', 'application/json'), null);
});

test('classifyWebhookError recognizes inactive production and test-mode n8n webhooks', () => {
  const testMode = classifyWebhookError(
    404,
    JSON.stringify({
      code: 404,
      message: 'The requested webhook "858980d0" is not registered.',
      hint: "Click the 'Execute workflow' button on the canvas, then try again. (In test mode, the webhook only works for one call after you click this button)",
    })
  );
  assert.equal(testMode.httpStatus, 502);
  assert.match(testMode.userMessage, /Execute workflow/i);

  const inactive = classifyWebhookError(
    404,
    JSON.stringify({
      code: 404,
      message: 'The requested webhook "POST 858980d0" is not registered.',
      hint: 'The workflow must be active for a production URL to run successfully.',
    })
  );
  assert.equal(inactive.httpStatus, 502);
  assert.match(inactive.userMessage, /Active/i);

  const rateLimited = classifyWebhookError(429, 'Too many requests');
  assert.equal(rateLimited.httpStatus, 429);
});

test('parseChatInlineSegments safely extracts bold and italic spans without HTML', async () => {
  const { parseChatInlineSegments } = await import('./webhookChat.ts');
  const segments = parseChatInlineSegments(
    'Halo **Tips zero waste** dan *progress over perfection*!'
  );
  assert.deepEqual(segments, [
    { type: 'text', value: 'Halo ' },
    { type: 'bold', value: 'Tips zero waste' },
    { type: 'text', value: ' dan ' },
    { type: 'italic', value: 'progress over perfection' },
    { type: 'text', value: '!' },
  ]);
});
