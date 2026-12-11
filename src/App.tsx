import React, { useCallback, useState } from 'react';
import { SERVICE_CATEGORIES } from './data/servicesData';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingContactDock } from './components/layout/FloatingContactDock';
import { HeroSection } from './components/sections/HeroSection';
import { EmpathyStorySection } from './components/sections/EmpathyStorySection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { AboutSection } from './components/sections/AboutSection';
import { FaqSection } from './components/sections/FaqSection';
import { RequestFormSection } from './components/sections/RequestFormSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';

export const App: React.FC = () => {
  const [preselectedService, setPreselectedService] = useState<string>(
    SERVICE_CATEGORIES[0].title,
  );
  const [promptHint, setPromptHint] = useState<string>(SERVICE_CATEGORIES[0].customerPromptHint);
  const [selectionSignal, setSelectionSignal] = useState<number>(0);

  const scrollToRequestForm = useCallback(() => {
    const formElement = document.getElementById('ghe-tram');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceAndScroll = useCallback(
    (serviceTitle: string, customPromptHint?: string) => {
      const matched = SERVICE_CATEGORIES.find((item) => item.title === serviceTitle);
      setPreselectedService(matched ? matched.title : serviceTitle);
      setPromptHint(
        customPromptHint ||
          matched?.customerPromptHint ||
          SERVICE_CATEGORIES[0].customerPromptHint,
      );
      setSelectionSignal((prev) => prev + 1);
      scrollToRequestForm();
    },
    [scrollToRequestForm],
  );

  return (
    <div className="flex min-h-dvh flex-col bg-[#F5F9FC] text-[#16324F]">
      {/* Section 01 — Navigation */}
      <Header onNavigateToForm={scrollToRequestForm} />

      <main id="noi-dung-chinh" className="flex-1">
        {/* Section 02 — Hero */}
        <HeroSection
          onPrimaryCta={scrollToRequestForm}
          onSelectService={handleSelectServiceAndScroll}
        />

        {/* Khúc dạo đầu đồng cảm — Nhịp thở kết nối con người trước khi nói về công cụ */}
        <EmpathyStorySection />

        {/* Section 03 — Services */}
        <ServicesSection onSelectService={handleSelectServiceAndScroll} />

        {/* Section 04 — How It Works */}
        <ProcessSection onStartRequest={scrollToRequestForm} />

        {/* Section 05 — Portfolio */}
        <PortfolioSection onSelectService={handleSelectServiceAndScroll} />

        {/* Section 06 — About Trạm (Bức thư ngỏ từ người giữ Trạm) */}
        <AboutSection />

        {/* Section 07 — FAQ */}
        <FaqSection onAskDirectly={scrollToRequestForm} />

        {/* Section 08 — Customer Request Form */}
        <RequestFormSection
          preselectedService={preselectedService}
          promptHint={promptHint}
          selectionSignal={selectionSignal}
        />

        {/* Section 09 — Final CTA */}
        <FinalCtaSection onFallbackToForm={scrollToRequestForm} />
      </main>

      {/* Section 10 — Footer */}
      <Footer />

      {/* Thanh nổi kính sương Quiet-Luxury kết nối nhanh Zalo / Messenger / Nhắn Trạm */}
      <FloatingContactDock onNavigateToForm={scrollToRequestForm} />
    </div>
  );
};

export default App;
