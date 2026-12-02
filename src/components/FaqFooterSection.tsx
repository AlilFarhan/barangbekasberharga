import { useState } from 'react';
import { ChevronDown, Moon, Sun, SunMoon } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { ThemeMode } from '../utils/theme';
import { RevealSection } from './RevealSection';

interface FaqFooterSectionProps {
  themeMode: ThemeMode;
  themeStatusLabel: string;
  onChangeThemeMode: (mode: ThemeMode) => void;
}

export function FaqFooterSection({
  themeMode,
  themeStatusLabel,
  onChangeThemeMode,
}: FaqFooterSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* FAQ Section */}
      <section
        id="faq"
        className="scroll-mt-16 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-[#40916C] dark:text-[#74C69D]">
                Pertanyaan yang Sering Diajukan
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B4332] dark:text-[#F3F6F3] [text-wrap:balance]">
                Masih Ragu Memulai Hidup Minim Sampah?
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E2E8E2] dark:divide-[#263B30] rounded-2xl border border-[#DCE5DC] dark:border-[#263B30] bg-white/90 dark:bg-[#16261E]/92 backdrop-blur-xs">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div key={item.id} className="px-5 sm:px-7">
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#1B4332] dark:text-[#F3F6F3]">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[#40916C] dark:text-[#74C69D] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      id={panelId}
                      hidden={!isOpen}
                      className="pb-5 pr-4 text-sm sm:text-base leading-relaxed text-[#4B5563] dark:text-[#B4C7BC]"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#DCE5DC] dark:border-[#22352B] eco-band-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
            {/* Brand & Mission */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5 font-display text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 28 28"
                  className="h-6 w-6 shrink-0 text-[#1B4332] dark:text-[#52B788]"
                  fill="none"
                >
                  <rect
                    width="28"
                    height="28"
                    rx="8"
                    className="fill-[#1B4332]/10 dark:fill-[#52B788]/15"
                  />
                  <path
                    d="M8.5 19.5C8.5 13 13 8.5 20 8C19.5 15 15 19.5 8.5 19.5Z"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.5 19.5L15 13"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                </svg>
                <span>Barang Bekas Barang Berharga</span>
              </div>
              <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#A3B8AC] max-w-sm">
                Gerakan edukasi gaya hidup minim sampah, kreasi barang bekas jadi
                bernilai guna, produk ramah lingkungan, dan konsultasi instan lewat
                asisten bot untuk Indonesia yang lebih lestari.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                Navigasi Cepat
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#4B5563] dark:text-[#A3B8AC]">
                <li>
                  <a href="#beranda" className="hover:text-[#1B4332] dark:hover:text-white transition-colors">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#kampanye" className="hover:text-[#1B4332] dark:hover:text-white transition-colors">
                    Kampanye &amp; Kalkulator
                  </a>
                </li>
                <li>
                  <a href="#edukasi" className="hover:text-[#1B4332] dark:hover:text-white transition-colors">
                    Panduan Upcycling &amp; Kompos
                  </a>
                </li>
                <li>
                  <a href="#produk" className="hover:text-[#1B4332] dark:hover:text-white transition-colors">
                    Toko Hijau (Produk Eco)
                  </a>
                </li>
                <li>
                  <a href="#konsultasi" className="hover:text-[#1B4332] dark:hover:text-white transition-colors">
                    Konsultasi via Bot
                  </a>
                </li>
              </ul>
            </div>

            {/* Theme & Social */}
            <div className="md:col-span-4 space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-display text-sm font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                    Mode Tampilan
                  </span>
                  <span className="text-xs font-medium text-[#40916C] dark:text-[#74C69D]">
                    {themeStatusLabel}
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-[#14201A] border border-[#DCE4DC] dark:border-[#263B30] p-1">
                  {(
                    [
                      { id: 'auto', label: 'Otomatis', Icon: SunMoon },
                      { id: 'light', label: 'Terang', Icon: Sun },
                      { id: 'dark', label: 'Gelap', Icon: Moon },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const active = themeMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onChangeThemeMode(id)}
                        aria-pressed={active}
                        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#1B4332] dark:bg-[#40916C] text-white dark:text-[#08130E]'
                            : 'text-[#4B5563] dark:text-[#A3B8AC] hover:text-[#1B4332] dark:hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-1.5 text-xs text-[#4B5563] dark:text-[#8DA598]">
                  Mode Otomatis mengikuti pengaturan perangkat atau aktif gelap otomatis
                  pada malam hari (18.00–06.00).
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                  Komunitas &amp; Media Sosial
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-4 text-sm font-medium text-[#4B5563] dark:text-[#A3B8AC]">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1B4332] dark:hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                  <span aria-hidden="true" className="text-[#CBD6CB] dark:text-[#2E4639]">
                    ·
                  </span>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1B4332] dark:hover:text-white transition-colors"
                  >
                    TikTok
                  </a>
                  <span aria-hidden="true" className="text-[#CBD6CB] dark:text-[#2E4639]">
                    ·
                  </span>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1B4332] dark:hover:text-white transition-colors"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#DCE4DC] dark:border-[#1E2F26] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4B5563] dark:text-[#8DA598]">
            <p>© 2026 Barang Bekas Barang Berharga. Seluruh hak cipta dilindungi.</p>
            <p>Edukasi Hidup Minim Sampah, Upcycling &amp; Ekonomi Sirkular Indonesia.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
