import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { HERO_IMAGE_URL, IMPACT_STATS } from '../data/content';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="beranda"
      className="relative scroll-mt-16 pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#40916C] dark:text-[#74C69D] tracking-wide mb-3 sm:mb-4">
              Gerakan Hidup Minim Sampah Indonesia
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-[#1B4332] dark:text-[#F3F6F3] leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.65rem)' }}
            >
              Langkah Kecil Hari Ini, Bumi Lestari Selamanya.
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#B4C7BC] max-w-xl">
              <strong className="font-semibold text-[#1B4332] dark:text-[#E8F3EC]">
                Barang Bekas Barang Berharga
              </strong>{' '}
              mendampingi keluarga, komunitas, dan UMKM Indonesia mengurangi sampah
              harian, mengolah barang bekas seperti minyak jelantah dan kemasan lama
              menjadi benda bernilai, serta beralih ke produk ramah lingkungan tanpa beban.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#produk"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#B8563A] hover:bg-[#9F472E] dark:bg-[#D97757] dark:hover:bg-[#E4886A] px-5 py-3 text-sm sm:text-base font-semibold text-white dark:text-[#120A07] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8563A]"
              >
                <span>Jelajahi Produk Ramah Lingkungan</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href="#edukasi"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#CBD6CB] dark:border-[#2C4537] bg-white/85 dark:bg-[#14201A]/90 hover:bg-[#EFF4EE] dark:hover:bg-[#1C2D24] px-5 py-3 text-sm sm:text-base font-semibold text-[#1B4332] dark:text-[#E8F3EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
              >
                <BookOpen className="h-4 w-4 shrink-0" />
                <span>Ikuti Kampanye &amp; Edukasi</span>
              </a>
            </div>
          </div>

          {/* Right Editorial Visual Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 w-full overflow-hidden rounded-2xl border border-[#DCE5DC] dark:border-[#263B30] bg-[#E8EFE8] dark:bg-[#14201A] min-h-[250px] sm:min-h-[360px] lg:min-h-[420px]">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Dapur minim sampah bernuansa alami Indonesia dengan toples kaca, peralatan bambu, tas jaring katun, dan tanaman hijau"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E4EFE6] to-[#D2E3D6] dark:from-[#16271F] dark:to-[#1F352A]">
                  <span className="font-display text-lg font-bold text-[#1B4332] dark:text-[#E8F3EC]">
                    Dapur &amp; Keseharian Minim Sampah
                  </span>
                  <span className="mt-1 text-sm text-[#4B5563] dark:text-[#A3B8AC]">
                    Barang Bekas Barang Berharga
                  </span>
                </div>
              )}

              {/* Subtle High-Contrast Bottom Scrim Caption on Tablet/Desktop */}
              <div className="hidden sm:block pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-white/95">
                  Dapur &amp; kebiasaan harian minim sampah — mulai dari wadah guna ulang,
                  kreasi minyak jelantah, hingga kompos rumahan.
                </p>
              </div>
            </div>
            <p className="sm:hidden mt-2.5 text-xs leading-relaxed text-[#4B5563] dark:text-[#A3B8AC]">
              Dapur &amp; kebiasaan harian minim sampah — wadah guna ulang, kreasi barang bekas, dan kompos rumahan.
            </p>
          </div>
        </div>

        {/* Full-Width Impact Proof Strip Below Hero Split */}
        <div className="mt-10 sm:mt-14 rounded-2xl border border-[#DCE5DC] dark:border-[#263B30] bg-white/80 dark:bg-[#14201A]/85 backdrop-blur-xs px-6 py-6 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE4DC] dark:divide-[#263B30]">
            {IMPACT_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`${index > 0 ? 'pt-5 sm:pt-0 sm:pl-8' : ''}`}
              >
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1B4332] dark:text-[#74C69D] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1F2937] dark:text-[#F3F6F3]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-[#4B5563] dark:text-[#A3B8AC]">
                  {stat.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
