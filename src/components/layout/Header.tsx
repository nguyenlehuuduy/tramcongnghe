import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { BrandLogo } from '../brand/BrandLogo';

interface HeaderProps {
  onNavigateToForm: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateToForm }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('trang-chu');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      const sectionIds = [...SITE_CONFIG.navigation.map((n) => n.sectionId), 'ghe-tram'];
      let current = 'trang-chu';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            current = id === 'ghe-tram' ? 'lien-he' : id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Liên kết bỏ qua điều hướng hỗ trợ người dùng bàn phím / trình đọc màn hình */}
      <a
        href="#noi-dung-chinh"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#16324F] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Chuyển đến nội dung chính
      </a>

      {/* Floating Pill Capsule Navbar — Quiet Luxury Aesthetic */}
      <header className="sticky top-0 z-40 w-full px-3 pt-2.5 sm:px-6 sm:pt-3.5 transition-all duration-300">
        <div
          className={`mx-auto max-w-7xl transition-all duration-300 ${
            isScrolled || mobileMenuOpen
              ? 'luxury-pill-glass rounded-3xl sm:rounded-full px-4 py-2.5 sm:px-5'
              : 'rounded-full border border-[#DCEEFF]/70 bg-white/75 backdrop-blur-md px-4 py-2.5 sm:px-5 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="#trang-chu"
              className="rounded-full py-0.5 transition-transform duration-200 hover:scale-[1.01]"
              aria-label={`${SITE_CONFIG.brand.officialName} — Về đầu trang`}
            >
              <BrandLogo size="md" />
            </a>

            {/* Điều hướng Desktop dạng Khay Sứ Nổi (Tactile Segmented Pill Tray) */}
            <nav
              aria-label="Điều hướng chính"
              className="hidden lg:flex lg:items-center lg:gap-1 rounded-full bg-[#F5F9FC]/90 p-1 border border-[#DCEEFF] shadow-[inset_0_1px_2px_rgba(22,50,79,0.04)]"
            >
              {SITE_CONFIG.navigation.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.sectionId}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-[#16324F]'
                        : 'text-[#33506D] hover:text-[#16324F]'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="active-nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white border border-[#BFDFFF]/90 shadow-[0_2px_6px_rgba(31,78,121,0.1),inset_0_1px_0_#FFFFFF]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Nút kêu gọi hành động 3D Tactile: Ghé Trạm */}
            <div className="hidden lg:flex lg:items-center">
              <a
                href="#ghe-tram"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToForm();
                }}
                className="btn-tactile-primary inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <span>Ghé Trạm</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Nút mở menu trên thiết bị di động */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              className="btn-tactile-secondary inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Ngăn điều hướng Mobile tích hợp mượt trong khung kính sương */}
          {mobileMenuOpen ? (
            <div
              id="mobile-navigation-drawer"
              className="mt-3 border-t border-[#DCEEFF] pt-3 pb-2 lg:hidden"
            >
              <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
                {SITE_CONFIG.navigation.map((item) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <a
                      key={item.sectionId}
                      href={item.href}
                      onClick={handleMobileNavClick}
                      className={`flex min-h-11 items-center rounded-2xl px-4 py-2.5 text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#DCEEFF]/85 text-[#16324F] shadow-[inset_0_1px_0_#FFFFFF]'
                          : 'text-[#33506D] hover:bg-[#F5F9FC] hover:text-[#16324F]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-3 pt-3 border-t border-[#DCEEFF]">
                <a
                  href="#ghe-tram"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onNavigateToForm();
                  }}
                  className="btn-tactile-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-base font-semibold"
                >
                  <span>Ghé Trạm</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </header>
    </>
  );
};
