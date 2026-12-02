import { useEffect } from 'react';
import {
  BookOpen,
  Bot,
  HelpCircle,
  Home,
  Leaf,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Percent,
  ShoppingBag,
  Sun,
  SunMoon,
  X,
} from 'lucide-react';
import { BRAND_NAME } from '../data/content';
import { ThemeMode } from '../utils/theme';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  activeSection: string;
  priceEditMode: boolean;
  onTogglePriceEditMode: () => void;
  onStartBotConsultation: () => void;
  themeMode: ThemeMode;
  themeStatusLabel: string;
  onChangeThemeMode: (mode: ThemeMode) => void;
}

const SIDEBAR_LINKS = [
  { id: 'beranda', href: '#beranda', label: 'Beranda', Icon: Home },
  { id: 'kampanye', href: '#kampanye', label: 'Kampanye & Dampak', Icon: Leaf },
  { id: 'edukasi', href: '#edukasi', label: 'Edukasi & Upcycling', Icon: BookOpen },
  { id: 'produk', href: '#produk', label: 'Toko Hijau', Icon: ShoppingBag },
  { id: 'konsultasi', href: '#konsultasi', label: 'Konsultasi Bot', Icon: Bot },
  { id: 'faq', href: '#faq', label: 'Tanya Jawab (FAQ)', Icon: HelpCircle },
];

const THEME_OPTIONS = [
  { id: 'auto' as const, label: 'Auto', Icon: SunMoon },
  { id: 'light' as const, label: 'Terang', Icon: Sun },
  { id: 'dark' as const, label: 'Gelap', Icon: Moon },
];

function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className="h-7 w-7 shrink-0 text-[#1B4332] dark:text-[#52B788]"
      fill="none"
    >
      <rect
        width="28"
        height="28"
        rx="8"
        className="fill-[#1B4332]/12 dark:fill-[#52B788]/15"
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
  );
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  activeSection,
  priceEditMode,
  onTogglePriceEditMode,
  onStartBotConsultation,
  themeMode,
  themeStatusLabel,
  onChangeThemeMode,
}: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  const handlePriceShortcut = () => {
    onTogglePriceEditMode();
    onCloseMobile();
    const produkEl = document.getElementById('produk');
    if (produkEl) {
      produkEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBotShortcut = () => {
    onCloseMobile();
    onStartBotConsultation();
  };

  return (
    <>
      {/* Desktop Sticky Left Sidebar */}
      <aside
        aria-label="Sidebar navigasi"
        data-testid="desktop-sidebar"
        className={`hidden lg:flex shrink-0 flex-col sticky top-0 h-screen border-r border-[#DCE5DC]/90 dark:border-[#24382E] bg-[#FAF8F3]/90 dark:bg-[#0E1813]/92 backdrop-blur-md transition-[width] duration-200 z-30 ${
          collapsed ? 'w-[74px]' : 'w-64'
        }`}
      >
        {/* Top Brand + Collapse Button */}
        <div
          className={`flex min-h-[64px] items-center border-b border-[#DCE5DC]/80 dark:border-[#24382E] px-3 py-2 ${
            collapsed ? 'justify-center' : 'justify-between gap-2'
          }`}
        >
          {!collapsed && (
            <a
              href="#beranda"
              className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
            >
              <BrandMark />
              <div className="min-w-0 leading-tight">
                <p className="font-display text-xs font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] leading-snug">
                  {BRAND_NAME}
                </p>
                <p className="text-[11px] font-medium text-[#40916C] dark:text-[#74C69D]">
                  Hidup Minim Sampah
                </p>
              </div>
            </a>
          )}

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Lebarkan sidebar' : 'Ciutkan sidebar'}
            title={collapsed ? 'Lebarkan sidebar' : 'Ciutkan sidebar'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DCE5DC] dark:border-[#263B30] text-[#1B4332] dark:text-[#C5DACD] hover:bg-[#EFF4EE] dark:hover:bg-[#192A22] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C]"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Menu bagian halaman"
          className="flex-1 overflow-y-auto px-2.5 py-4 space-y-1"
        >
          {!collapsed && (
            <p className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#7C998A]">
              Jelajahi
            </p>
          )}
          {SIDEBAR_LINKS.map(({ id, href, label, Icon }) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={href}
                title={collapsed ? label : undefined}
                aria-current={isActive ? 'location' : undefined}
                className={`flex min-h-[42px] items-center rounded-xl px-2.5 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C] ${
                  collapsed ? 'justify-center' : 'gap-3'
                } ${
                  isActive
                    ? 'bg-[#1B4332] text-white dark:bg-[#234334] dark:text-[#F3F6F3] font-semibold'
                    : 'text-[#374151] dark:text-[#B4C7BC] hover:bg-[#EFF4EE] dark:hover:bg-[#16261E] hover:text-[#1B4332] dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{label}</span>}
              </a>
            );
          })}

          {/* Quick Action Shortcuts */}
          <div className="pt-4 mt-4 border-t border-[#E2E8E2] dark:border-[#24382E] space-y-1.5">
            {!collapsed && (
              <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#7C998A]">
                Aksi Cepat
              </p>
            )}
            <button
              type="button"
              onClick={handlePriceShortcut}
              aria-pressed={priceEditMode}
              title={collapsed ? 'Edit Harga & Diskon' : undefined}
              className={`flex min-h-[42px] w-full items-center rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8563A] ${
                collapsed ? 'justify-center' : 'gap-2.5'
              } ${
                priceEditMode
                  ? 'bg-[#B8563A] text-white dark:bg-[#D97757] dark:text-[#120A07]'
                  : 'border border-[#DCE5DC] dark:border-[#263B30] bg-white/80 dark:bg-[#16261E] text-[#1B4332] dark:text-[#E8F3EC] hover:border-[#B8563A]/60 hover:bg-[#FDF6F2] dark:hover:bg-[#22352B]'
              }`}
            >
              <Percent className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!collapsed && (
                <span className="truncate">
                  {priceEditMode ? 'Mode Edit Harga Aktif' : 'Edit Harga & Diskon'}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleBotShortcut}
              title={collapsed ? 'Mulai Konsultasi Bot' : undefined}
              className={`flex min-h-[42px] w-full items-center rounded-xl bg-[#40916C] hover:bg-[#2D6A4F] dark:bg-[#40916C] dark:hover:bg-[#52B788] px-2.5 py-2 text-sm font-semibold text-white dark:text-[#08130E] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40916C] ${
                collapsed ? 'justify-center' : 'gap-2.5'
              }`}
            >
              <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!collapsed && <span className="truncate">Mulai Konsultasi Bot</span>}
            </button>
          </div>
        </nav>

        {/* Bottom Theme Selector */}
        <div className="border-t border-[#DCE5DC]/80 dark:border-[#24382E] p-3">
          {collapsed ? (
            <button
              type="button"
              onClick={() =>
                onChangeThemeMode(
                  themeMode === 'auto'
                    ? 'light'
                    : themeMode === 'light'
                    ? 'dark'
                    : 'auto'
                )
              }
              aria-label={`Ubah mode tema (${themeStatusLabel})`}
              title={`Tema: ${themeStatusLabel}`}
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5DC] dark:border-[#263B30] bg-white/80 dark:bg-[#16261E] text-[#1B4332] dark:text-[#74C69D] hover:bg-[#EFF4EE] dark:hover:bg-[#1F342A]"
            >
              {themeMode === 'light' ? (
                <Sun className="h-4 w-4" />
              ) : themeMode === 'dark' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <SunMoon className="h-4 w-4" />
              )}
            </button>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-[#4B5563] dark:text-[#A3B8AC]">
                  Tema Tampilan
                </span>
                <span className="font-medium text-[#1B4332] dark:text-[#74C69D] truncate">
                  {themeStatusLabel}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#EEF3ED] dark:bg-[#14201A] p-1">
                {THEME_OPTIONS.map(({ id, label, Icon }) => {
                  const active = themeMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeThemeMode(id)}
                      aria-pressed={active}
                      className={`flex min-h-[34px] items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-white dark:bg-[#23372C] text-[#1B4332] dark:text-[#F3F6F3] shadow-xs'
                          : 'text-[#4B5563] dark:text-[#9CB3A6] hover:text-[#1B4332] dark:hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-black/55 backdrop-blur-xs"
          onClick={onCloseMobile}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Sidebar navigasi seluler"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-[290px] max-w-[85vw] flex-col border-r border-[#DCE5DC] dark:border-[#24382E] bg-[#FAF8F3] dark:bg-[#0E1813] text-[#1F2937] dark:text-[#F3F6F3] shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between gap-2 border-b border-[#DCE5DC] dark:border-[#24382E] px-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <BrandMark />
                <div className="min-w-0 leading-tight">
                  <p className="font-display text-xs font-extrabold tracking-tight text-[#1B4332] dark:text-[#E8F3EC] truncate">
                    {BRAND_NAME}
                  </p>
                  <p className="text-[11px] font-medium text-[#40916C] dark:text-[#74C69D] truncate">
                    Hidup Minim Sampah
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Tutup sidebar navigasi"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE5DC] dark:border-[#263B30] hover:bg-[#EFF4EE] dark:hover:bg-[#192A22]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Menu navigasi seluler"
              className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
            >
              {SIDEBAR_LINKS.map(({ id, href, label, Icon }) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={href}
                    onClick={onCloseMobile}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1B4332] text-white dark:bg-[#234334] font-semibold'
                        : 'text-[#374151] dark:text-[#B4C7BC] hover:bg-[#EFF4EE] dark:hover:bg-[#16261E]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                );
              })}

              <div className="pt-4 mt-4 border-t border-[#E2E8E2] dark:border-[#24382E] space-y-2">
                <button
                  type="button"
                  onClick={handlePriceShortcut}
                  aria-pressed={priceEditMode}
                  className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    priceEditMode
                      ? 'bg-[#B8563A] text-white dark:bg-[#D97757] dark:text-[#120A07]'
                      : 'border border-[#DCE5DC] dark:border-[#263B30] bg-white dark:bg-[#16261E] text-[#1B4332] dark:text-[#E8F3EC]'
                  }`}
                >
                  <Percent className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {priceEditMode ? 'Tutup Editor Harga' : 'Edit Harga & Diskon'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleBotShortcut}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#40916C] hover:bg-[#2D6A4F] px-3 py-2.5 text-sm font-semibold text-white dark:text-[#08130E]"
                >
                  <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Mulai Konsultasi Bot</span>
                </button>
              </div>
            </nav>

            <div className="border-t border-[#DCE5DC] dark:border-[#24382E] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#4B5563] dark:text-[#A3B8AC]">
                  Tampilan Tema
                </span>
                <span className="font-medium text-[#1B4332] dark:text-[#74C69D]">
                  {themeStatusLabel}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#EEF3ED] dark:bg-[#14201A] p-1">
                {THEME_OPTIONS.map(({ id, label, Icon }) => {
                  const active = themeMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeThemeMode(id)}
                      aria-pressed={active}
                      className={`flex min-h-[38px] items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-white dark:bg-[#23372C] text-[#1B4332] dark:text-[#F3F6F3] shadow-xs'
                          : 'text-[#4B5563] dark:text-[#9CB3A6]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
