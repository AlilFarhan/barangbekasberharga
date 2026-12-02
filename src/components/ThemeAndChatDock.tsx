import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  MessageCircle,
  Moon,
  RotateCcw,
  Send,
  Sun,
  SunMoon,
  X,
} from 'lucide-react';
import { CHAT_QUICK_PROMPTS } from '../data/content';
import { ResolvedTheme, ThemeMode } from '../utils/theme';
import {
  DEFAULT_N8N_WEBHOOK_URL,
  buildN8nWebhookPayload,
  classifyWebhookError,
  extractWebhookReply,
  parseChatInlineSegments,
  validateWebhookUrl,
} from '../utils/webhookChat';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface ThemeAndChatDockProps {
  themeMode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  themeStatusLabel: string;
  onChangeThemeMode: (mode: ThemeMode) => void;
  chatOpen: boolean;
  onSetChatOpen: (open: boolean) => void;
  pendingPrompt: string | null;
  onConsumePendingPrompt: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Halo! Saya Lestari, asisten & konsultan zero waste dari Barang Bekas Barang Berharga. Kamu bisa langsung berkonsultasi di sini soal hidup minim sampah, mengolah minyak jelantah jadi lilin aromaterapi, kreasi barang bekas, atau rekomendasi produk Toko Hijau.',
};

function createChatSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `bb_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `bb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function getClientFallbackWebhookUrl(): string {
  const configured =
    typeof import.meta.env.VITE_N8N_WEBHOOK_URL === 'string'
      ? import.meta.env.VITE_N8N_WEBHOOK_URL.trim()
      : '';
  return validateWebhookUrl(configured || DEFAULT_N8N_WEBHOOK_URL);
}

function renderFormattedMessage(text: string): React.ReactNode {
  const segments = parseChatInlineSegments(text);
  return segments.map((seg, idx) => {
    if (seg.type === 'bold') {
      return (
        <strong key={idx} className="font-semibold">
          {seg.value}
        </strong>
      );
    }
    if (seg.type === 'italic') {
      return (
        <em key={idx} className="italic">
          {seg.value}
        </em>
      );
    }
    return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
  });
}

export function ThemeAndChatDock({
  themeMode,
  resolvedTheme,
  themeStatusLabel,
  onChangeThemeMode,
  chatOpen,
  onSetChatOpen,
  pendingPrompt,
  onConsumePendingPrompt,
}: ThemeAndChatDockProps) {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string>(() => createChatSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const themeMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, chatOpen]);

  useEffect(() => {
    if (chatOpen) {
      setThemeMenuOpen(false);
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [chatOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (themeMenuOpen) setThemeMenuOpen(false);
        if (chatOpen) onSetChatOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [themeMenuOpen, chatOpen, onSetChatOpen]);

  useEffect(() => {
    if (!themeMenuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        themeMenuRef.current &&
        !themeMenuRef.current.contains(event.target as Node)
      ) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [themeMenuOpen]);

  const sendMessage = async (rawText: string, options?: { isRetry?: boolean }) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const isRetry = Boolean(options?.isRetry);
    setErrorMsg(null);
    setLastFailedPrompt(null);

    const baseMessages = isRetry
      ? messages.slice(0, messages.length - 1)
      : messages;

    const historyPayload = baseMessages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    if (!isRetry) {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
    }
    setLoading(true);

    try {
      const requestViaDirectWebhook = async (): Promise<{
        reply?: string;
        error?: string;
      }> => {
        const directUrl = getClientFallbackWebhookUrl();
        const payload = buildN8nWebhookPayload({
          message: trimmed,
          sessionId,
          history: historyPayload,
        });
        const directRes = await fetch(directUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json, text/plain;q=0.9',
          },
          body: JSON.stringify(payload),
        });
        const rawBody = await directRes.text();
        if (!directRes.ok) {
          const mapped = classifyWebhookError(directRes.status, rawBody);
          return { error: mapped.userMessage };
        }
        const reply = extractWebhookReply(
          rawBody,
          directRes.headers.get('content-type')
        );
        if (!reply) {
          return {
            error:
              'Webhook n8n merespons tanpa teks balasan. Silakan coba kirim ulang.',
          };
        }
        return { reply };
      };

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          sessionId,
          history: historyPayload,
        }),
      });

      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      const apiRouteMissing =
        response.status === 404 ||
        response.status === 405 ||
        contentType.includes('text/html');

      let data: { reply?: string; error?: string };
      if (apiRouteMissing) {
        data = await requestViaDirectWebhook();
      } else {
        data = (await response.json().catch(() => ({}))) as {
          reply?: string;
          error?: string;
        };
      }

      if ((!apiRouteMissing && !response.ok) || !data.reply) {
        setErrorMsg(
          data.error ||
            'Maaf, asisten belum merespons. Silakan coba lagi sebentar lagi.'
        );
        setLastFailedPrompt(trimmed);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
        },
      ]);
    } catch {
      setErrorMsg(
        'Koneksi ke layanan asisten terputus. Periksa jaringan lalu coba lagi.'
      );
      setLastFailedPrompt(trimmed);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (chatOpen && pendingPrompt) {
      const promptToSend = pendingPrompt;
      onConsumePendingPrompt();
      void sendMessage(promptToSend);
    }
  }, [chatOpen, pendingPrompt]);

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleResetChat = () => {
    setSessionId(createChatSessionId());
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg(null);
    setLastFailedPrompt(null);
  };

  const CurrentThemeIcon =
    themeMode === 'auto' ? SunMoon : resolvedTheme === 'dark' ? Moon : Sun;

  return (
    <>
      {/* Compact Bottom-Right Dock (Auto Theme + Chatbot Launcher) */}
      <div className="fixed bottom-4 right-4 z-40 flex items-end gap-2.5 sm:bottom-6 sm:right-6">
        {/* Auto Dark Mode Switcher Popover */}
        <div ref={themeMenuRef} className="relative">
          {themeMenuOpen && (
            <div
              role="dialog"
              aria-label="Pengaturan mode gelap otomatis"
              className="absolute bottom-14 right-0 w-64 rounded-2xl border border-[#DCE4DC] dark:border-[#263B30] bg-[#FAF9F6] dark:bg-[#14201A] p-3 shadow-xl text-[#1F2937] dark:text-[#F3F6F3]"
            >
              <div className="px-2 pb-2 mb-2 border-b border-[#E2E8E2] dark:border-[#263B30]">
                <p className="font-display text-xs font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                  Mode Tampilan
                </p>
                <p className="text-[11px] text-[#40916C] dark:text-[#74C69D]">
                  Aktif: {themeStatusLabel}
                </p>
              </div>
              <div className="space-y-1">
                {(
                  [
                    {
                      id: 'auto',
                      label: 'Otomatis',
                      desc: 'Ikuti sistem & malam (18.00–06.00)',
                      Icon: SunMoon,
                    },
                    {
                      id: 'light',
                      label: 'Mode Terang',
                      desc: 'Latar hangat alami sepanjang hari',
                      Icon: Sun,
                    },
                    {
                      id: 'dark',
                      label: 'Mode Gelap',
                      desc: 'Nyaman di mata saat cahaya redup',
                      Icon: Moon,
                    },
                  ] as const
                ).map(({ id, label, desc, Icon }) => {
                  const active = themeMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onChangeThemeMode(id);
                        setThemeMenuOpen(false);
                      }}
                      aria-pressed={active}
                      className={`flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                        active
                          ? 'bg-[#1B4332] dark:bg-[#40916C] text-white dark:text-[#08130E]'
                          : 'hover:bg-[#F0F4F0] dark:hover:bg-[#1E3128] text-[#1F2937] dark:text-[#E8F3EC]'
                      }`}
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold">{label}</p>
                        <p
                          className={`text-[11px] ${
                            active
                              ? 'text-white/85 dark:text-[#08130E]/80'
                              : 'text-[#4B5563] dark:text-[#A3B8AC]'
                          }`}
                        >
                          {desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setThemeMenuOpen((prev) => !prev)}
            aria-expanded={themeMenuOpen}
            aria-label={`Ubah mode tema (${themeStatusLabel})`}
            title={`Tema: ${themeStatusLabel}`}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#CBD6CB] dark:border-[#2C4537] bg-[#FAF9F6]/95 dark:bg-[#14201A]/95 text-[#1B4332] dark:text-[#E8F3EC] shadow-md backdrop-blur-md hover:bg-[#F0F4F0] dark:hover:bg-[#1E3128] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
          >
            <CurrentThemeIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Chatbot Trigger Button */}
        <button
          type="button"
          onClick={() => onSetChatOpen(!chatOpen)}
          aria-expanded={chatOpen}
          aria-controls="lestari-chatbot-panel"
          aria-label={
            chatOpen
              ? 'Tutup asisten zero waste Lestari'
              : 'Buka asisten zero waste Lestari'
          }
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#1B4332] hover:bg-[#143326] dark:bg-[#40916C] dark:hover:bg-[#52B788] px-4 text-sm font-semibold text-white dark:text-[#08130E] shadow-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
        >
          {chatOpen ? (
            <X className="h-5 w-5 shrink-0" />
          ) : (
            <MessageCircle className="h-5 w-5 shrink-0" />
          )}
          <span className="hidden sm:inline">
            {chatOpen ? 'Tutup Asisten' : 'Tanya Lestari'}
          </span>
        </button>
      </div>

      {/* Responsive Chatbot Panel */}
      {chatOpen && (
        <section
          id="lestari-chatbot-panel"
          role="dialog"
          aria-label="Asisten Zero Waste Lestari"
          className="fixed bottom-20 right-3 left-3 sm:left-auto sm:right-6 sm:bottom-22 z-50 flex h-[min(560px,calc(100dvh-108px))] sm:w-[396px] flex-col overflow-hidden rounded-2xl border border-[#DCE4DC] dark:border-[#263B30] bg-[#FAF9F6] dark:bg-[#14201A] text-[#1F2937] dark:text-[#F3F6F3] shadow-2xl"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 bg-[#1B4332] dark:bg-[#10281E] px-4 py-3.5 text-white">
            <div>
              <h3 className="font-display text-sm font-bold">
                Lestari · Asisten Zero Waste
              </h3>
              <p className="text-xs text-[#B7DEC5]">
                Edukasi minim sampah, upcycling &amp; produk eco
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                aria-label="Reset percakapan chatbot"
                title="Mulai percakapan baru"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#D8EAE0] hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSetChatOpen(false)}
                aria-label="Tutup jendela chatbot"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#D8EAE0] hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages List */}
          <div
            data-testid="chat-messages"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#1B4332] dark:bg-[#40916C] text-white dark:text-[#08130E] rounded-br-sm'
                        : 'bg-white dark:bg-[#1C2D24] border border-[#E2E8E2] dark:border-[#2A4135] text-[#1F2937] dark:text-[#E8F3EC] rounded-bl-sm'
                    }`}
                  >
                    {isUser ? msg.text : renderFormattedMessage(msg.text)}
                  </div>
                </div>
              );
            })}

            {/* Starter Prompts when conversation is fresh */}
            {messages.length === 1 && !loading && (
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-medium text-[#4B5563] dark:text-[#A3B8AC]">
                  Pertanyaan populer:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {CHAT_QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-xl border border-[#DCE4DC] dark:border-[#2B4336] bg-white dark:bg-[#18261F] hover:border-[#40916C] dark:hover:border-[#74C69D] px-3 py-1.5 text-left text-xs font-medium text-[#1B4332] dark:text-[#D5E3DA] transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#E2E8E2] dark:border-[#2A4135] bg-white dark:bg-[#1C2D24] px-3.5 py-2.5 text-xs text-[#4B5563] dark:text-[#A3B8AC]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#40916C]" />
                  <span>Lestari sedang menyiapkan jawaban...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-[#FECACA] dark:border-[#7F1D1D] bg-[#FEF2F2] dark:bg-[#2A1515] p-3 text-xs text-[#991B1B] dark:text-[#FCA5A5] space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={() =>
                      void sendMessage(lastFailedPrompt, { isRetry: true })
                    }
                    className="font-semibold underline hover:no-underline"
                  >
                    Coba kirim ulang
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 border-t border-[#E2E8E2] dark:border-[#263B30] bg-white dark:bg-[#101A15] p-3"
          >
            <label htmlFor="chatbot-input" className="sr-only">
              Tulis pertanyaan untuk asisten Lestari
            </label>
            <input
              ref={inputRef}
              id="chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Tanya soal zero waste, kompos, produk..."
              className="min-h-[42px] flex-1 rounded-xl border border-[#CBD6CB] dark:border-[#2C4537] bg-[#FAF9F6] dark:bg-[#14201A] px-3.5 py-2 text-sm text-[#1F2937] dark:text-[#F3F6F3] placeholder:text-[#9CA3AF] dark:placeholder:text-[#607A6B] focus:outline-2 focus:outline-offset-0 focus:outline-[#40916C] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || input.trim().length === 0}
              aria-label="Kirim pesan"
              className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#B8563A] hover:bg-[#9F472E] dark:bg-[#D97757] dark:hover:bg-[#E4886A] text-white dark:text-[#120A07] disabled:opacity-45 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8563A]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
