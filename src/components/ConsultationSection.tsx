import { ArrowUpRight, Bot, Check, MessageSquareText, Sparkles } from 'lucide-react';
import { CONSULTATION_PACKAGES } from '../data/content';
import { RevealSection } from './RevealSection';

interface ConsultationSectionProps {
  onAskChatbotWithPrompt: (prompt: string) => void;
}

const INSTANT_BOT_TOPICS = [
  {
    title: 'Olah Minyak Jelantah Jadi Lilin Mewah',
    subtitle: 'Takaran bahan, teknik penyaringan, & pilihan aroma atsiri',
    prompt:
      'Halo Lestari, saya ingin konsultasi langkah detail mengolah minyak jelantah rumah tangga menjadi lilin aromaterapi mewah yang harum dan layak jual.',
  },
  {
    title: 'Audit Sampah Dapur & Kompos Apartemen',
    subtitle: 'Strategi pilah sampah organik tanpa bau di ruang terbatas',
    prompt:
      'Halo Lestari, saya tinggal di rumah kecil/apartemen dan ingin mulai mengompos sisa makanan dapur tanpa bau. Apa langkah pertama terbaiknya?',
  },
  {
    title: 'Ide Upcycling Barang Bekas Bernilai Jual',
    subtitle: 'Mengubah botol kaca, kardus, & kain perca jadi karya estetik',
    prompt:
      'Halo Lestari, berikan 3 ide kreasi upcycling barang bekas rumah tangga yang praktis dibuat dan punya nilai jual tinggi.',
  },
  {
    title: 'Transisi Zero Waste untuk Kafe & UMKM',
    subtitle: 'Pengurangan kemasan sekali pakai yang hemat biaya operasional',
    prompt:
      'Halo Lestari, saya pengelola UMKM/kafe yang ingin mengurangi kemasan plastik sekali pakai secara bertahap. Bagaimana strategi awalnya?',
  },
];

export function ConsultationSection({
  onAskChatbotWithPrompt,
}: ConsultationSectionProps) {
  return (
    <section
      id="konsultasi"
      className="scroll-mt-16 py-16 sm:py-20 lg:py-24 bg-[#1B4332]/95 dark:bg-[#0F241B]/95 text-[#F3F6F3] relative overflow-hidden"
    >
      {/* Subtle Organic Radial Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#40916C]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#D97757]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Bot Consultation Programs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#95D5B2]">
                  <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Konsultasi Eksklusif via Bot Asisten Lestari</span>
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Konsultasi Zero Waste &amp; Upcycling Langsung di Bot, Tanpa Formulir
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#D8EAE0]">
                  Tidak perlu menunggu balasan manual atau mengisi formulir jadwal.
                  Seluruh sesi konsultasi gaya hidup minim sampah dan pemanfaatan
                  barang bekas kini dilayani instan 24 jam langsung oleh Bot Lestari.
                </p>
              </div>

              {/* 2 Bot Consultation Tracks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {CONSULTATION_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-5 sm:p-6 backdrop-blur-xs hover:bg-white/[0.09] transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-xs font-medium text-[#B7DEC5]">
                          {pkg.duration}
                        </span>
                        <span className="font-mono-tabular text-xs font-semibold text-[#F4B393]">
                          {pkg.priceLabel}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold text-white leading-snug">
                        {pkg.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#DCECE3]">
                        {pkg.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {pkg.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#E7F3EC]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#95D5B2]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => onAskChatbotWithPrompt(pkg.botPrompt)}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#95D5B2] hover:bg-[#B7E4C7] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0D2118] transition-colors whitespace-nowrap"
                      >
                        <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Konsultasi Paket Ini di Bot</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Instant Bot Consultation Launcher */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DCE4DC]/30 dark:border-[#2C4537] bg-[#FAF8F3] dark:bg-[#14201A] p-6 sm:p-7 text-[#1F2937] dark:text-[#F3F6F3] shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B4332] dark:bg-[#40916C] text-white dark:text-[#08130E]">
                    <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                      Mulai Sesi Bot Lestari
                    </h3>
                    <p className="text-xs font-medium text-[#40916C] dark:text-[#74C69D]">
                      Konsultasi interaktif · Jawaban terstruktur &amp; praktis
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[#A3B8AC]">
                  Pilih salah satu topik konsultasi cepat di bawah ini, atau buka ruang
                  obrolan bebas untuk mendiskusikan kebutuhan minim sampahmu secara langsung.
                </p>

                <div className="mt-5 space-y-2.5">
                  {INSTANT_BOT_TOPICS.map((topic) => (
                    <button
                      key={topic.title}
                      type="button"
                      onClick={() => onAskChatbotWithPrompt(topic.prompt)}
                      className="group flex w-full items-start justify-between gap-3 rounded-xl border border-[#DCE5DC] dark:border-[#263B30] bg-white dark:bg-[#192820] px-4 py-3 text-left hover:border-[#40916C] hover:bg-[#F3F7F2] dark:hover:bg-[#1F3228] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1B4332] dark:text-[#F3F6F3] group-hover:text-[#2D6A4F] dark:group-hover:text-[#95D5B2]">
                          {topic.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#4B5563] dark:text-[#9CB3A6]">
                          {topic.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#40916C] dark:text-[#74C69D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8E2] dark:border-[#263B30]">
                  <button
                    type="button"
                    onClick={() =>
                      onAskChatbotWithPrompt(
                        'Halo Lestari, saya ingin berkonsultasi mengenai gaya hidup minim sampah dan pengolahan barang bekas di rumah. Tolong pandu saya dari langkah pertama.'
                      )
                    }
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#B8563A] hover:bg-[#9F472E] dark:bg-[#D97757] dark:hover:bg-[#E4886A] px-5 py-3 text-sm sm:text-base font-semibold text-white dark:text-[#120A07] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8563A]"
                  >
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Mulai Konsultasi di Bot</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
