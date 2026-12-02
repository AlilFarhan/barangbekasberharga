import { useMemo, useState } from 'react';
import { Check, MessageCircle, Recycle, RefreshCw, ShieldCheck } from 'lucide-react';
import { CAMPAIGN_PILLARS, ZERO_WASTE_HABITS } from '../data/content';
import { calculateAnnualImpact } from '../utils/zeroWaste';
import { RevealSection } from './RevealSection';

interface ImpactSectionProps {
  onAskChatbotWithPrompt: (prompt: string) => void;
}

const PILLAR_ICONS = [ShieldCheck, Recycle, RefreshCw];
const HOUSEHOLD_OPTIONS = [
  { size: 1, label: '1 Orang' },
  { size: 2, label: '2 Orang' },
  { size: 3, label: '3 Orang' },
  { size: 4, label: '4+ Orang' },
];

export function ImpactSection({ onAskChatbotWithPrompt }: ImpactSectionProps) {
  const [selectedHabits, setSelectedHabits] = useState<string[]>([
    'tumbler',
    'totebag',
    'compost',
  ]);
  const [householdSize, setHouseholdSize] = useState<number>(2);

  const impact = useMemo(
    () => calculateAnnualImpact(selectedHabits, householdSize),
    [selectedHabits, householdSize]
  );

  const toggleHabit = (habitId: string) => {
    setSelectedHabits((prev) =>
      prev.includes(habitId)
        ? prev.filter((id) => id !== habitId)
        : [...prev, habitId]
    );
  };

  const handleDiscussPlan = () => {
    const habitNames = ZERO_WASTE_HABITS.filter((h) =>
      selectedHabits.includes(h.id)
    ).map((h) => h.label);
    const prompt =
      habitNames.length > 0
        ? `Saya ingin mulai kebiasaan ${habitNames.join(', ')} untuk rumah tangga ${householdSize} orang (estimasi hemat ${impact.annualKg.toLocaleString('id-ID')} kg sampah/tahun). Tips praktis untuk minggu pertama apa saja?`
        : 'Saya baru mau mulai gaya hidup minim sampah di rumah. Langkah pertama paling mudah apa ya?';
    onAskChatbotWithPrompt(prompt);
  };

  return (
    <section
      id="kampanye"
      className="scroll-mt-16 py-16 sm:py-20 lg:py-24 eco-band-surface border-y border-[#DCE5DC] dark:border-[#22352B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#40916C] dark:text-[#74C69D]">
              Pilar Gerakan Hidup Minim Sampah
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B4332] dark:text-[#F3F6F3] [text-wrap:balance]">
              Tiga Pendekatan Nyata untuk Mengubah Kebiasaan Harian
            </h2>
            <p className="mt-3 text-base text-[#4B5563] dark:text-[#B4C7BC]">
              Tidak perlu sempurna sejak hari pertama. Kami merancang transisi zero waste
              yang terukur, ramah di kantong, dan relevan dengan keseharian di Indonesia.
            </p>
          </div>

          {/* 3 Core Pillars */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAMPAIGN_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || Recycle;
              return (
                <article
                  key={pillar.number}
                  className="flex flex-col justify-between rounded-2xl border border-[#DCE4DC] dark:border-[#263B30] bg-white dark:bg-[#18261F] p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-sm font-semibold text-[#40916C] dark:text-[#74C69D]">
                        {pillar.number}.
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F4F0] dark:bg-[#21342A] text-[#1B4332] dark:text-[#74C69D]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#1B4332] dark:text-[#F3F6F3]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#40916C] dark:text-[#74C69D]">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[#B4C7BC]">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-5 pt-4 border-t border-[#EDF2ED] dark:border-[#263B30] text-xs font-medium text-[#1F2937] dark:text-[#D5E3DA]">
                    {pillar.actionTip}
                  </p>
                </article>
              );
            })}
          </div>
        </RevealSection>

        {/* Interactive Zero-Waste Savings Calculator */}
        <RevealSection delayMs={60} className="mt-14 sm:mt-16">
          <div className="rounded-2xl border border-[#DCE4DC] dark:border-[#263B30] bg-white dark:bg-[#18261F] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E8EFE8] dark:border-[#263B30]">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-[#40916C] dark:text-[#74C69D]">
                  Kalkulator Dampak Interaktif
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B4332] dark:text-[#F3F6F3]">
                  Estimasi Sampah yang Bisa Kamu Hemat
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] dark:text-[#B4C7BC]">
                  Pilih kebiasaan harian yang siap kamu terapkan dan sesuaikan jumlah
                  anggota rumah untuk melihat proyeksi pengurangan sampah per tahun.
                </p>
              </div>

              {/* Household Size Segmented Selector */}
              <div className="shrink-0">
                <span className="block text-xs font-medium text-[#4B5563] dark:text-[#A3B8AC] mb-2">
                  Skala Rumah Tangga
                </span>
                <div
                  role="group"
                  aria-label="Pilih jumlah anggota rumah tangga"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F0F4F0] dark:bg-[#111C16] p-1"
                >
                  {HOUSEHOLD_OPTIONS.map((opt) => {
                    const active = householdSize === opt.size;
                    return (
                      <button
                        key={opt.size}
                        type="button"
                        onClick={() => setHouseholdSize(opt.size)}
                        aria-pressed={active}
                        className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#40916C] ${
                          active
                            ? 'bg-[#1B4332] dark:bg-[#40916C] text-white dark:text-[#08130E]'
                            : 'text-[#4B5563] dark:text-[#A3B8AC] hover:text-[#1B4332] dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Habit Checkboxes */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ZERO_WASTE_HABITS.map((habit) => {
                  const checked = selectedHabits.includes(habit.id);
                  return (
                    <button
                      key={habit.id}
                      type="button"
                      onClick={() => toggleHabit(habit.id)}
                      aria-pressed={checked}
                      className={`group flex items-start gap-3.5 rounded-xl border p-4 text-left transition-colors min-h-[88px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C] ${
                        checked
                          ? 'border-[#40916C] bg-[#F0F4F0] dark:bg-[#1E3328] dark:border-[#52B788]'
                          : 'border-[#E2E8E2] dark:border-[#263B30] bg-[#FAF9F6]/60 dark:bg-[#131F19] hover:border-[#B6C9B8] dark:hover:border-[#375444]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          checked
                            ? 'border-[#1B4332] bg-[#1B4332] dark:border-[#52B788] dark:bg-[#52B788] text-white dark:text-[#08130E]'
                            : 'border-[#9CA3AF] dark:border-[#4B6356] bg-white dark:bg-[#0D1511]'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#1F2937] dark:text-[#F3F6F3]">
                          {habit.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563] dark:text-[#A3B8AC]">
                          {habit.shortDesc}
                        </p>
                        <p className="mt-2 font-mono-tabular text-xs font-medium text-[#1B4332] dark:text-[#74C69D]">
                          ~{habit.annualKg.toLocaleString('id-ID')} kg/orang/tahun
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Live Result Summary */}
              <div
                data-testid="calculator-summary"
                className="lg:col-span-5 rounded-2xl bg-[#1B4332] dark:bg-[#10281E] p-6 sm:p-7 text-[#F3F6F3]"
              >
                <div className="flex items-center justify-between text-xs text-[#B7DEC5]">
                  <span>Proyeksi Dampak Tahunan</span>
                  <span className="font-mono-tabular">
                    {impact.selectedCount} dari {ZERO_WASTE_HABITS.length} kebiasaan
                  </span>
                </div>

                <div className="mt-4">
                  <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white tabular-nums">
                    {impact.annualKg.toLocaleString('id-ID', {
                      maximumFractionDigits: 1,
                    })}{' '}
                    <span className="text-xl font-semibold text-[#95D5B2]">kg</span>
                  </p>
                  <p className="mt-1 text-sm text-[#D8EAE0]">
                    Estimasi sampah rumah tangga berkurang per tahun
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="mt-5">
                  <div className="flex justify-between text-xs text-[#B7DEC5] mb-1.5">
                    <span>Tingkat Transisi Minim Sampah</span>
                    <span className="font-mono-tabular">{impact.progressPercent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-[#74C69D] transition-all duration-300"
                      style={{ width: `${impact.progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-white/15">
                  <div>
                    <p className="font-mono-tabular text-xl font-bold text-white">
                      {impact.annualItems.toLocaleString('id-ID')}+
                    </p>
                    <p className="mt-0.5 text-xs text-[#C7E2D2]">
                      Kemasan sekali pakai dihindari
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-xl font-bold text-white">
                      {impact.annualCo2Kg.toLocaleString('id-ID', {
                        maximumFractionDigits: 1,
                      })}{' '}
                      kg
                    </p>
                    <p className="mt-0.5 text-xs text-[#C7E2D2]">
                      Estimasi emisi CO₂e dicegah
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDiscussPlan}
                  className="mt-6 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D97757] hover:bg-[#E4886A] px-4 py-2.5 text-sm font-semibold text-[#120A07] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Tanyakan Strategi Ini ke Asisten</span>
                </button>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
