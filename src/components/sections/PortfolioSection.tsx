import React, { useEffect, useState } from 'react';
import { ArrowDownRight, CheckCircle2, Eye, Info, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  type PortfolioCategoryKey,
  type PortfolioItem,
} from '../../data/portfolioData';
import { InteractiveBeforeAfterDemo, PortfolioCardArtwork } from '../brand/PortfolioVisuals';

interface PortfolioSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectService }) => {
  const [selectedFilter, setSelectedFilter] = useState<PortfolioCategoryKey>('all');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    selectedFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedFilter);

  useEffect(() => {
    if (!activeModalItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalItem]);

  return (
    <section
      id="san-pham"
      aria-labelledby="portfolio-heading"
      className="bg-white py-20 sm:py-26 border-t border-[#DCEEFF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-[#BFDFFF] bg-[#EDF6FF] px-3.5 py-1 text-xs font-bold tracking-wider text-[#1F4E79] uppercase shadow-[inset_0_1px_0_#FFFFFF]">
            Sản phẩm & Tình huống minh họa
          </span>
          <h2
            id="portfolio-heading"
            className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-3xl lg:text-4xl"
          >
            Những việc Trạm đã làm.
          </h2>
          <p className="mt-3 text-base text-[#33506D]">
            Dưới đây là các sản phẩm mẫu minh họa năng lực thực hiện của Trạm theo từng nhóm nhu cầu,
            giúp bạn dễ hình dung kết quả bàn giao thực tế.
          </p>

          <div className="mt-4 inline-flex items-start gap-2.5 rounded-2xl bg-[#F5F9FC] px-4 py-3 text-xs leading-relaxed text-[#4C6A87] border border-[#DCEEFF] shadow-[inset_0_1px_0_#FFFFFF]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E79]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#16324F]">Minh bạch danh mục mẫu:</strong> Để
              tôn trọng quyền riêng tư của khách hàng, các dự án dưới đây là{' '}
              <strong className="font-semibold text-[#16324F]">
                bản dựng minh họa (Demo Project)
              </strong>{' '}
              mô phỏng những bài toán thực tế tại Trạm.
            </span>
          </div>
        </div>

        {/* Sân khấu kéo Trước & Sau 3 chủ đề */}
        <div className="mt-10">
          <InteractiveBeforeAfterDemo />
        </div>

        {/* Khay lọc 7 nhóm Portfolio dạng Tactile Pill Tray */}
        <div
          role="tablist"
          aria-label="Lọc danh mục sản phẩm mẫu"
          className="mt-10 inline-flex flex-wrap gap-1.5 rounded-3xl bg-[#F5F9FC] p-1.5 border border-[#DCEEFF] shadow-[inset_0_1.5px_3px_rgba(22,50,79,0.04)]"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isSelected = selectedFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedFilter(filter.id)}
                className={`relative min-h-10 cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  isSelected ? 'text-white' : 'text-[#33506D] hover:text-[#16324F]'
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="active-portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="btn-tactile-primary absolute inset-0 rounded-full"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Lưới 7 nhóm sản phẩm mẫu chất liệu 3D Porcelain */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="porcelain-3d-card group flex flex-col justify-between rounded-[2rem] p-5 sm:p-6"
            >
              <div>
                <PortfolioCardArtwork variant={item.visualVariant} />

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1F4E79]">{item.categoryLabel}</span>
                  <span className="rounded-full border border-[#BFDFFF] bg-[#EDF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#16324F] shadow-[inset_0_1px_0_#FFFFFF]">
                    {item.demoBadge}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base sm:text-lg font-extrabold text-[#16324F] leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#33506D]">{item.subtitle}</p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#DCEEFF] pt-4">
                <button
                  type="button"
                  onClick={() => setActiveModalItem(item)}
                  className="cursor-pointer inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-[#33506D] transition-colors hover:bg-[#EDF6FF] hover:text-[#16324F]"
                >
                  <Eye className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                  <span>Xem cách xử lý</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectService(item.relatedServiceTitle)}
                  className="btn-tactile-secondary cursor-pointer inline-flex min-h-10 items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-bold text-[#1F4E79]"
                >
                  <span>Nhờ làm tương tự</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Hộp thoại xem chi tiết quy trình xử lý mẫu */}
      {activeModalItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16324F]/55 p-4 backdrop-blur-sm"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="elevated-3d-stage relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-[2.25rem] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#DCEEFF] px-3 py-1 text-xs font-bold text-[#1F4E79]">
                    {activeModalItem.categoryLabel}
                  </span>
                  <span className="rounded-full bg-[#F5F9FC] px-3 py-1 text-xs font-medium text-[#4C6A87] border border-[#DCEEFF]">
                    {activeModalItem.demoBadge}
                  </span>
                </div>
                <h3
                  id="portfolio-modal-title"
                  className="mt-3 text-xl font-extrabold text-[#16324F]"
                >
                  {activeModalItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                aria-label="Đóng cửa sổ chi tiết sản phẩm mẫu"
                className="btn-tactile-secondary inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <PortfolioCardArtwork variant={activeModalItem.visualVariant} />
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="rounded-2xl bg-[#F5F9FC] p-4 border border-[#DCEEFF] shadow-[inset_0_1px_0_#FFFFFF]">
                <h4 className="text-xs font-bold tracking-wide text-[#4C6A87] uppercase">
                  Đề bài mô phỏng
                </h4>
                <p className="mt-1.5 leading-relaxed text-[#16324F]">
                  {activeModalItem.scenarioBrief}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold tracking-wide text-[#4C6A87] uppercase">
                  Cách Trạm thực hiện
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeModalItem.howTramSolvedIt.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-[#33506D]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6A53]"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#DCEEFF]/60 p-4 border border-[#BFDFFF] shadow-[inset_0_1px_0_#FFFFFF]">
                <h4 className="text-xs font-bold tracking-wide text-[#1F4E79] uppercase">
                  Thành phẩm bàn giao
                </h4>
                <p className="mt-1 font-semibold text-[#16324F]">
                  {activeModalItem.deliverableSummary}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse justify-end gap-3 border-t border-[#DCEEFF] pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="btn-tactile-secondary min-h-11 cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                Đóng lại
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetService = activeModalItem.relatedServiceTitle;
                  setActiveModalItem(null);
                  onSelectService(targetService);
                }}
                className="btn-tactile-primary min-h-11 cursor-pointer inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                <span>Nhờ Trạm làm việc tương tự</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
