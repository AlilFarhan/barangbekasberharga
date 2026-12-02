/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { useAutoTheme } from './hooks/useAutoTheme';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { EducationSection } from './components/EducationSection';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { ConsultationSection } from './components/ConsultationSection';
import { FaqFooterSection } from './components/FaqFooterSection';
import { ThemeAndChatDock } from './components/ThemeAndChatDock';

const SECTION_IDS = [
  'beranda',
  'kampanye',
  'edukasi',
  'produk',
  'konsultasi',
  'faq',
];

export default function App() {
  const { mode, setMode, resolvedTheme, statusLabel } = useAutoTheme();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [priceEditMode, setPriceEditMode] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleAskChatbotWithPrompt = (prompt: string) => {
    setPendingPrompt(prompt);
    setChatOpen(true);
  };

  const handleStartBotConsultation = () => {
    handleAskChatbotWithPrompt(
      'Halo Lestari, saya ingin berkonsultasi mengenai gaya hidup minim sampah dan pengolahan barang bekas. Tolong bantu mulai sesinya.'
    );
  };

  return (
    <div className="eco-canvas-bg min-h-screen flex text-[#1F2937] dark:text-[#F3F6F3] transition-colors duration-200">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        activeSection={activeSection}
        priceEditMode={priceEditMode}
        onTogglePriceEditMode={() => setPriceEditMode((prev) => !prev)}
        onStartBotConsultation={handleStartBotConsultation}
        themeMode={mode}
        themeStatusLabel={statusLabel}
        onChangeThemeMode={setMode}
      />

      <div className="flex-1 min-w-0 flex flex-col overflow-x-clip">
        <Navbar
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onStartBotConsultation={handleStartBotConsultation}
        />

        <main className="flex-1">
          <HeroSection />
          <ImpactSection onAskChatbotWithPrompt={handleAskChatbotWithPrompt} />
          <EducationSection onAskChatbotWithPrompt={handleAskChatbotWithPrompt} />
          <ProductCatalogSection
            priceEditMode={priceEditMode}
            onSetPriceEditMode={setPriceEditMode}
          />
          <ConsultationSection
            onAskChatbotWithPrompt={handleAskChatbotWithPrompt}
          />
        </main>

        <FaqFooterSection
          themeMode={mode}
          themeStatusLabel={statusLabel}
          onChangeThemeMode={setMode}
        />
      </div>

      <ThemeAndChatDock
        themeMode={mode}
        resolvedTheme={resolvedTheme}
        themeStatusLabel={statusLabel}
        onChangeThemeMode={setMode}
        chatOpen={chatOpen}
        onSetChatOpen={setChatOpen}
        pendingPrompt={pendingPrompt}
        onConsumePendingPrompt={() => setPendingPrompt(null)}
      />
    </div>
  );
}
