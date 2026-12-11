import React, { useState } from 'react';
import {
  ArrowDownRight,
  Clapperboard,
  FileText,
  Globe,
  HeartHandshake,
  Image,
  MonitorCheck,
  Presentation,
  Sparkles,
  Store,
  Table2,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SERVICE_CATEGORIES,
  SERVICE_FILTER_TABS,
  type ServiceCategory,
  type ServiceGroupFilter,
} from '../../data/servicesData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, promptHint?: string) => void;
}

function renderServiceIcon(iconName: ServiceCategory['iconName']) {
  const iconClass = 'h-4.5 w-4.5 text-[#1F4E79]';
  switch (iconName) {
    case 'FileText':
      return <FileText className={iconClass} aria-hidden="true" />;
    case 'Table2':
      return <Table2 className={iconClass} aria-hidden="true" />;
    case 'Presentation':
      return <Presentation className={iconClass} aria-hidden="true" />;
    case 'Image':
      return <Image className={iconClass} aria-hidden="true" />;
    case 'Clapperboard':
      return <Clapperboard className={iconClass} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'MonitorCheck':
      return <MonitorCheck className={iconClass} aria-hidden="true" />;
    case 'Store':
      return <Store className={iconClass} aria-hidden="true" />;
    case 'MessageHeart':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
  }
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeGroup, setActiveGroup] = useState<ServiceGroupFilter>('all');

  const visibleServices =
    activeGroup === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((service) => service.group === activeGroup);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="dich-vu"
      aria-labelledby="services-heading"
      className="relative bg-[#F5F9FC] py-18 sm:py-24 border-t border-[#DCEEFF]/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#1F4E79] uppercase">
              10 nhóm dịch vụ theo yêu cầu
            </p>
            <h2
              id="services-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-4xl"
            >
              Hôm nay, Trạm có thể{' '}
              <span className="font-editorial italic font-normal text-[#1F4E79]">
                giúp gì cho bạn?
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#33506D]">
              Chạm vào thẻ phù hợp để chọn nhanh và chuyển thẳng xuống phần mô tả yêu cầu.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc danh mục dịch vụ theo nhóm nhu cầu"
            className="inline-flex flex-wrap gap-1 rounded-full bg-white/90 p-1 border border-[#DCEEFF] shadow-2xs"
          >
            {SERVICE_FILTER_TABS.map((tab) => {
              const isSelected = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(tab.id)}
                  className={`relative min-h-9.5 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected ? 'text-white' : 'text-[#33506D] hover:text-[#16324F]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="active-service-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="btn-tactile-primary absolute inset-0 rounded-full"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* HỆ THỐNG COMPACT FLASHCARDS: Gọn gàng, lướt nhanh trong 1 tầm mắt, không kéo dài lê thê */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const isOpenEndedCard = service.id === 'nhu-cau-cong-nghe-khac';
            const compactTags = service.quickPrompts.map((q) => q.label);

            if (isOpenEndedCard) {
              return (
                <article
                  key={service.id}
                  onClick={() => onSelectService(service.title, service.customerPromptHint)}
                  className="editorial-letter-paper group cursor-pointer sm:col-span-2 lg:col-span-3 rounded-2xl px-5 py-4 sm:px-7 sm:py-5 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="flex items-start gap-3.5 sm:items-center">
                      <div className="icon-jewel-3d inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                        {renderServiceIcon(service.iconName)}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-editorial italic text-sm text-[#9A6520]">10.</span>
                          <h3 className="text-base font-extrabold text-[#16324F] group-hover:text-[#1F4E79]">
                            {service.title}
                          </h3>
                          <span className="rounded-full bg-[#FFF4DF] px-2.5 py-0.5 text-[11px] font-semibold text-[#9A6520]">
                            Chưa rõ tên công cụ? Cứ nhắn Trạm
                          </span>
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-[#33506D]">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService(service.title, service.customerPromptHint);
                      }}
                      className="btn-tactile-primary shrink-0 cursor-pointer inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-bold"
                    >
                      <span>Kể việc riêng của bạn</span>
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={service.id}
                onMouseMove={handleCardMouseMove}
                onClick={() => onSelectService(service.title, service.customerPromptHint)}
                className="porcelain-3d-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-4.5 sm:p-5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(260px circle at var(--spotlight-x, 50%) var(--spotlight-y, 0%), rgba(220, 238, 255, 0.55), transparent 72%)',
                  }}
                />

                <div className="relative z-10">
                  {/* Hàng ngang gọn: Icon + Số thứ tự + Tiêu đề + Mũi tên hành động trên cùng 1 trục */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="icon-jewel-3d inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105">
                        {renderServiceIcon(service.iconName)}
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold tracking-wider text-[#4C6A87] uppercase">
                          Mục {service.order}
                        </span>
                        <h3 className="truncate text-sm sm:text-[0.98rem] font-extrabold text-[#16324F] transition-colors group-hover:text-[#1F4E79]">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService(service.title, service.customerPromptHint);
                      }}
                      aria-label={`Nhờ Trạm hỗ trợ về ${service.title}`}
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F2F7FD] text-[#1F4E79] transition-all group-hover:bg-[#1F4E79] group-hover:text-white"
                    >
                      <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Mô tả cô đọng 2 dòng dễ quét mắt */}
                  <p className="mt-3 line-clamp-2 text-xs sm:text-[13px] leading-relaxed text-[#33506D]">
                    {service.description}
                  </p>
                </div>

                {/* Dải Chip ví dụ ngắn gọn thay vì danh sách 3 câu dài lê thê */}
                <div className="relative z-10 mt-3.5 flex flex-wrap gap-1.5 border-t border-[#EAF2FA] pt-3">
                  {compactTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#F4F9FE] px-2 py-0.5 text-[11px] font-medium text-[#33506D] border border-[#DCEEFF]/90 transition-colors group-hover:border-[#BFDFFF] group-hover:bg-[#EAF4FF] group-hover:text-[#16324F]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
