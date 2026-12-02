import { Bot, Menu } from 'lucide-react';
import { BRAND_NAME } from '../data/content';

interface NavbarProps {
  onOpenMobileSidebar: () => void;
  onStartBotConsultation: () => void;
}

const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#kampanye', label: 'Kampanye' },
  { href: '#edukasi', label: 'Upcycling' },
  { href: '#produk', label: 'Produk Eco' },
  { href: '#konsultasi', label: 'Konsultasi Bot' },
];

export function Navbar({
  onOpenMobileSidebar,
  onStartBotConsultation,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE5DC]/85 dark:border-[#24382E]/90 bg-[#FAF8F3]/82 dark:bg-[#0D1511]/85 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Sidebar Toggle + Brand Wordmark */}
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka sidebar navigasi"
            className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE4DC] dark:border-[#263B30] text-[#1F2937] dark:text-[#E8F3EC] hover:bg-[#EFF4EE] dark:hover:bg-[#18261F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
          >
            <Menu className="h-5 w-5" />
          </button>

          <a
            href="#beranda"
            className="flex min-w-0 items-center gap-2 font-display text-sm sm:text-base font-bold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#40916C] rounded-md"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              className="h-6 w-6 sm:h-7 sm:w-7 shrink-0 text-[#1B4332] dark:text-[#52B788] lg:hidden"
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
            <span className="truncate">{BRAND_NAME}</span>
          </a>
        </div>

        {/* Center: Clean Single-Line Nav Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#4B5563] dark:text-[#B4C7BC]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#1B4332] dark:hover:text-[#F3F6F3] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#40916C] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#40916C] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Single Primary CTA to Bot Consultation */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onStartBotConsultation}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#1B4332] dark:bg-[#40916C] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#143326] dark:hover:bg-[#52B788] dark:text-[#08130E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
          >
            <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Konsultasi Bot</span>
          </button>
        </div>
      </div>
    </header>
  );
}
