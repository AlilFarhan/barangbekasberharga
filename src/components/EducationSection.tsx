import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import {
  EDUCATION_GUIDES,
  EducationGuide,
  GUIDE_CATEGORIES,
  GuideCategory,
} from '../data/content';
import { filterGuidesByCategory } from '../utils/zeroWaste';
import { RevealSection } from './RevealSection';

interface EducationSectionProps {
  onAskChatbotWithPrompt: (prompt: string) => void;
}

export function EducationSection({
  onAskChatbotWithPrompt,
}: EducationSectionProps) {
  const [activeCategory, setActiveCategory] = useState<GuideCategory>('Semua');
  const [selectedGuide, setSelectedGuide] = useState<EducationGuide | null>(null);

  const visibleGuides = useMemo(
    () => filterGuidesByCategory(EDUCATION_GUIDES, activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (!selectedGuide) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedGuide(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedGuide]);

  return (
    <section
      id="edukasi"
      className="scroll-mt-16 py-16 sm:py-20 lg:py-24"
    >
      <div id="upcycling" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#40916C] dark:text-[#74C69D]">
                Pusat Edukasi &amp; Kreasi Barang Bekas
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B4332] dark:text-[#F3F6F3] [text-wrap:balance]">
                Panduan Praktis Zero Waste, Upcycling &amp; Kompos Rumah
              </h2>
              <p className="mt-3 text-base text-[#4B5563] dark:text-[#B4C7BC]">
                Baca langkah demi langkah yang langsung bisa dipraktikkan di rumah,
                kost, maupun apartemen tanpa perlu peralatan rumit.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter kategori panduan edukasi"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F0F4F0] dark:bg-[#14201A] p-1.5 border border-[#E2E8E2] dark:border-[#263B30]"
            >
              {GUIDE_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#40916C] ${
                      active
                        ? 'bg-[#1B4332] dark:bg-[#40916C] text-white dark:text-[#08130E]'
                        : 'text-[#4B5563] dark:text-[#A3B8AC] hover:text-[#1B4332] dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guide Cards Grid */}
          <div
            data-testid="education-grid"
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleGuides.map((guide, index) => (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8E2] dark:border-[#263B30] bg-white dark:bg-[#18261F] p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* Clean Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#40916C] dark:text-[#74C69D]">
                    <span>{guide.category}</span>
                    <span aria-hidden="true" className="text-[#9CA3AF] dark:text-[#557061]">
                      ·
                    </span>
                    <span className="text-[#4B5563] dark:text-[#A3B8AC]">
                      {guide.readTime}
                    </span>
                    <span aria-hidden="true" className="text-[#9CA3AF] dark:text-[#557061]">
                      ·
                    </span>
                    <span className="text-[#4B5563] dark:text-[#A3B8AC]">
                      {guide.difficulty}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg sm:text-xl font-bold leading-snug text-[#1B4332] dark:text-[#F3F6F3]">
                    {String(index + 1).padStart(2, '0')}. {guide.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#B4C7BC]">
                    {guide.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EDF2ED] dark:border-[#263B30] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#4B5563] dark:text-[#A3B8AC] line-clamp-1">
                    {guide.steps.length} langkah praktis
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedGuide(guide)}
                    aria-label={`Baca panduan ${guide.title}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F0F4F0] dark:bg-[#21342A] hover:bg-[#1B4332] hover:text-white dark:hover:bg-[#40916C] dark:hover:text-[#08130E] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1B4332] dark:text-[#E8F3EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
                  >
                    <span>Baca Panduan</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>

      {/* Interactive Guide Modal */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs"
          onClick={() => setSelectedGuide(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-hidden rounded-2xl border border-[#DCE4DC] dark:border-[#263B30] bg-[#FAF9F6] dark:bg-[#14201A] text-[#1F2937] dark:text-[#F3F6F3] shadow-2xl flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8E2] dark:border-[#263B30] px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#40916C] dark:text-[#74C69D]">
                  <span>{selectedGuide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedGuide.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>Tingkat {selectedGuide.difficulty}</span>
                </div>
                <h3
                  id="guide-modal-title"
                  className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#1B4332] dark:text-[#F3F6F3]"
                >
                  {selectedGuide.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                aria-label="Tutup panduan"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE4DC] dark:border-[#263B30] text-[#4B5563] dark:text-[#A3B8AC] hover:bg-[#F0F4F0] dark:hover:bg-[#1E3128] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-[#4B5563] dark:text-[#B4C7BC]">
                {selectedGuide.summary}
              </p>

              <div className="rounded-xl bg-[#F0F4F0] dark:bg-[#1B2C23] p-4 border border-[#DCE4DC] dark:border-[#294034]">
                <p className="text-xs font-semibold text-[#1B4332] dark:text-[#74C69D]">
                  Dampak Lingkungan
                </p>
                <p className="mt-1 text-sm text-[#1F2937] dark:text-[#E8F3EC]">
                  {selectedGuide.impactNote}
                </p>
              </div>

              {/* Materials */}
              <div>
                <h4 className="font-display text-base font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                  Alat &amp; Bahan yang Dibutuhkan
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedGuide.materials.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#374151] dark:text-[#C7D7CE]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#40916C] dark:text-[#74C69D]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Numbered Steps */}
              <div>
                <h4 className="font-display text-base font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                  Langkah Praktik
                </h4>
                <ol className="mt-3 space-y-3">
                  {selectedGuide.steps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#374151] dark:text-[#C7D7CE]"
                    >
                      <span className="font-mono-tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1B4332] dark:bg-[#40916C] text-xs font-bold text-white dark:text-[#08130E]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Pro Tip */}
              <div className="rounded-xl border border-[#DCE4DC] dark:border-[#263B30] bg-white dark:bg-[#18261F] p-4">
                <p className="text-xs font-semibold text-[#B8563A] dark:text-[#E4886A]">
                  Tips Praktis Edukator
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#374151] dark:text-[#D5E3DA]">
                  {selectedGuide.proTip}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[#E2E8E2] dark:border-[#263B30] px-5 py-4 sm:px-7 bg-white/70 dark:bg-[#101A15]">
              <button
                type="button"
                onClick={() => {
                  const title = selectedGuide.title;
                  setSelectedGuide(null);
                  onAskChatbotWithPrompt(
                    `Saya baru membaca panduan "${title}". Ada tips tambahan atau alternatif bahan di rumah untuk mempraktikkannya?`
                  );
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#1B4332] dark:bg-[#40916C] hover:bg-[#143326] dark:hover:bg-[#52B788] px-4 py-2 text-sm font-semibold text-white dark:text-[#08130E] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Tanya Asisten Soal Panduan Ini</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#DCE4DC] dark:border-[#263B30] px-4 py-2 text-sm font-semibold text-[#1F2937] dark:text-[#E8F3EC] hover:bg-[#F0F4F0] dark:hover:bg-[#1E3128] transition-colors whitespace-nowrap"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
