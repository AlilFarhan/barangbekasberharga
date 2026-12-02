export const DEFAULT_N8N_WEBHOOK_URL =
  'https://otomasi-n8n.skup2t.easypanel.host/webhook/858980d0-3f21-42cd-8051-0b50b2128dfe';

export interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

export interface N8nWebhookPayload {
  action: 'sendMessage';
  sessionId: string;
  chatInput: string;
  message: string;
  history: ChatTurn[];
  source: 'barang-bekas-barang-berharga';
}

export interface WebhookErrorMapping {
  httpStatus: number;
  userMessage: string;
}

const SESSION_ID_PATTERN = /^[a-zA-Z0-9_-]{4,100}$/;
const MAX_MESSAGE_LENGTH = 1200;
const MAX_HISTORY_TURNS = 10;
const MAX_REPLY_LENGTH = 8000;

function isDisallowedHost(hostname: string): boolean {
  const lower = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!lower) return true;

  if (
    lower === 'localhost' ||
    lower.endsWith('.localhost') ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }

  // Reject raw IPv6 literals (loopback ::1, ULA fc00::/7, link-local fe80::/10, etc.)
  if (lower.includes(':')) {
    return true;
  }

  // Check IPv4 dotted quad for loopback, private, link-local, unspecified, CGNAT
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(lower);
  if (ipv4Match) {
    const octets = ipv4Match.slice(1).map((part) => Number(part));
    if (octets.some((o) => Number.isNaN(o) || o < 0 || o > 255)) {
      return true;
    }
    const [a, b] = octets;
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }

  return false;
}

export function validateWebhookUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new Error('URL webhook tidak boleh kosong.');
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('Format URL webhook tidak valid.');
  }

  if (parsed.protocol !== 'https:') {
    throw new Error('URL webhook wajib menggunakan protokol HTTPS.');
  }

  if (parsed.username || parsed.password) {
    throw new Error('URL webhook tidak boleh menyertakan kredensial inline.');
  }

  if (isDisallowedHost(parsed.hostname)) {
    throw new Error('Host tujuan webhook tidak diizinkan.');
  }

  return parsed.toString();
}

export function sanitizeSessionId(raw: unknown): string {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (SESSION_ID_PATTERN.test(trimmed)) {
      return trimmed;
    }
  }
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `sess_${Date.now().toString(36)}_${randomPart}`;
}

export function sanitizeChatHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw
    .filter(
      (item): item is ChatTurn =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as { role?: unknown }).role === 'user' ||
          (item as { role?: unknown }).role === 'model') &&
        typeof (item as { text?: unknown }).text === 'string' &&
        (item as { text: string }).text.trim().length > 0
    )
    .slice(-MAX_HISTORY_TURNS)
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, MAX_MESSAGE_LENGTH),
    }));
}

export function buildN8nWebhookPayload(params: {
  message: string;
  sessionId: string;
  history: ChatTurn[];
}): N8nWebhookPayload {
  const cleanMessage = params.message.trim().slice(0, MAX_MESSAGE_LENGTH);
  const cleanSessionId = sanitizeSessionId(params.sessionId);
  const cleanHistory = sanitizeChatHistory(params.history);

  return {
    action: 'sendMessage',
    sessionId: cleanSessionId,
    chatInput: cleanMessage,
    message: cleanMessage,
    history: cleanHistory,
    source: 'barang-bekas-barang-berharga',
  };
}

const DIRECT_REPLY_KEYS = [
  'output',
  'reply',
  'text',
  'response',
  'answer',
  'content',
  'message',
] as const;

const NESTED_CONTAINER_KEYS = ['data', 'json', 'result', 'body'] as const;

function extractFromParsedValue(value: unknown, depth = 0): string | null {
  if (depth > 4 || value == null) {
    return null;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed.slice(0, MAX_REPLY_LENGTH) : null;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const candidate = extractFromParsedValue(item, depth + 1);
      if (candidate) return candidate;
    }
    return null;
  }

  if (typeof value === 'object') {
    const record = value as Record<string, unknown>;

    for (const key of DIRECT_REPLY_KEYS) {
      const candidate = record[key];
      if (typeof candidate === 'string' && candidate.trim().length > 0) {
        return candidate.trim().slice(0, MAX_REPLY_LENGTH);
      }
      if (candidate && typeof candidate === 'object') {
        const nested = extractFromParsedValue(candidate, depth + 1);
        if (nested) return nested;
      }
    }

    for (const containerKey of NESTED_CONTAINER_KEYS) {
      if (containerKey in record) {
        const nested = extractFromParsedValue(record[containerKey], depth + 1);
        if (nested) return nested;
      }
    }
  }

  return null;
}

export function extractWebhookReply(
  rawBody: string,
  contentType?: string | null
): string | null {
  const trimmed = rawBody.trim();
  if (!trimmed) {
    return null;
  }

  const lowerType = (contentType || '').toLowerCase();
  const looksLikeJson =
    lowerType.includes('application/json') ||
    lowerType.includes('+json') ||
    trimmed.startsWith('{') ||
    trimmed.startsWith('[');

  if (looksLikeJson) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      const extracted = extractFromParsedValue(parsed);
      if (extracted) {
        return extracted;
      }
      return null;
    } catch {
      // Fall through to plain-text handling if invalid JSON
    }
  }

  const lowerBody = trimmed.toLowerCase();
  if (lowerBody.startsWith('<!doctype html') || lowerBody.startsWith('<html')) {
    return null;
  }

  return trimmed.slice(0, MAX_REPLY_LENGTH);
}

export function classifyWebhookError(
  status: number,
  rawBody: string
): WebhookErrorMapping {
  const lowerBody = rawBody.toLowerCase();

  if (
    status === 404 &&
    (lowerBody.includes('execute workflow') || lowerBody.includes('test mode'))
  ) {
    return {
      httpStatus: 502,
      userMessage:
        'Webhook uji (webhook-test) n8n belum menunggu permintaan. Klik tombol "Execute workflow" di editor n8n lalu klik coba kirim ulang.',
    };
  }

  if (
    status === 404 &&
    (lowerBody.includes('not registered') ||
      lowerBody.includes('must be active') ||
      lowerBody.includes('webhook'))
  ) {
    return {
      httpStatus: 502,
      userMessage:
        'Webhook chatbot n8n belum aktif. Pastikan workflow n8n sudah diaktifkan (toggle Active menyala) lalu coba kirim pesan lagi.',
    };
  }

  if (status === 401 || status === 403) {
    return {
      httpStatus: 502,
      userMessage:
        'Permintaan ke webhook chatbot n8n ditolak. Periksa pengaturan akses pada node webhook n8n kamu.',
    };
  }

  if (status === 429) {
    return {
      httpStatus: 429,
      userMessage:
        'Permintaan chatbot sedang padat. Tunggu beberapa detik lalu coba kirim ulang.',
    };
  }

  if (status === 504 || status === 408) {
    return {
      httpStatus: 504,
      userMessage:
        'Webhook chatbot n8n membutuhkan waktu terlalu lama untuk merespons. Silakan coba kirim ulang.',
    };
  }

  return {
    httpStatus: 502,
    userMessage:
      'Maaf, layanan chatbot n8n sedang mengalami gangguan sementara. Silakan coba beberapa saat lagi.',
  };
}

export interface ChatTextSegment {
  type: 'text' | 'bold' | 'italic';
  value: string;
}

export function parseChatInlineSegments(text: string): ChatTextSegment[] {
  if (!text) return [];
  const pattern = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;
  const segments: ChatTextSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(pattern)) {
    const token = match[0];
    const index = match.index ?? 0;

    if (index > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, index) });
    }

    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      segments.push({ type: 'bold', value: token.slice(2, -2) });
    } else if (
      token.startsWith('*') &&
      token.endsWith('*') &&
      token.length > 2
    ) {
      segments.push({ type: 'italic', value: token.slice(1, -1) });
    } else {
      segments.push({ type: 'text', value: token });
    }

    lastIndex = index + token.length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return segments;
}

