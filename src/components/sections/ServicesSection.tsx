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
  const iconClass = 'h-5 w-5 text-[#1F4E79] drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]';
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
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--spotlight-x', `${x}px`);
    e.currentTarget.style.setProperty('--spotlight-y', `${y}px`);
  };

  return (
    <section
      id="dich-vu"
      aria-labelledby="services-heading"
      className="relative bg-white py-20 sm:py-26 border-t border-[#DCEEFF]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Phần mở đầu phân khu bất đối xứng nhẹ nhàng */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDFFF] bg-[#EDF6FF] px-3.5 py-1 text-xs font-bold tracking-wider text-[#1F4E79] uppercase shadow-[inset_0_1px_0_#FFFFFF]">
              Danh mục hỗ trợ theo yêu cầu
            </span>
            <h2
              id="services-heading"
              className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-3xl lg:text-4xl"
            >
              Hôm nay, Trạm có thể giúp gì cho bạn?
            </h2>
            <p className="mt-3 text-base text-[#33506D]">
              Chọn nhóm công việc gần nhất với điều bạn đang cần. Trạm sẽ tự động chọn sẵn mục đó và
              gợi ý câu mẫu ở biểu mẫu bên dưới để bạn nhắn nhanh hơn.
            </p>
          </div>

          {/* Khay lọc nhóm dịch vụ dạng Tactile 3D Pill Tray */}
          <div
            role="tablist"
            aria-label="Lọc danh mục dịch vụ theo nhóm nhu cầu"
            className="inline-flex flex-wrap gap-1.5 rounded-3xl bg-[#F5F9FC] p-1.5 border border-[#DCEEFF] shadow-[inset_0_1.5px_3px_rgba(22,50,79,0.04)]"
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
                  className={`relative min-h-10 cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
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

        {/* Lưới danh mục dịch vụ chất liệu 3D Porcelain + Specular Cursor Spotlight */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const isOpenEndedCard = service.id === 'nhu-cau-cong-nghe-khac';

            return (
              <article
                key={service.id}
                onMouseMove={handleCardMouseMove}
                className={`porcelain-3d-card group relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:p-7 ${
                  isOpenEndedCard
                    ? 'md:col-span-2 lg:col-span-3 !bg-gradient-to-br !from-[#EAF4FF] !via-[#F5FAFF] !to-white'
                    : ''
                }`}
              >
                {/* Ánh sáng phản quang dịu theo con trỏ chuột (Cursor Specular Glow) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(360px circle at var(--spotlight-x, 50%) var(--spotlight-y, 0%), rgba(191, 223, 255, 0.34), transparent 70%)',
                  }}
                />

                <div
                  className={`relative z-10 ${
                    isOpenEndedCard ? 'lg:flex lg:items-start lg:justify-between lg:gap-12' : ''
                  }`}
                >
                  <div className={isOpenEndedCard ? 'lg:max-w-xl' : ''}>
                    <div className="flex items-center justify-between gap-3">
                      {/* Viên ngọc biểu tượng 3D (3D Sculpted Ceramic Jewel) */}
                      <div className="icon-jewel-3d inline-flex h-13 w-13 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                        {renderServiceIcon(service.iconName)}
                      </div>
                      <span className="rounded-full border border-[#DCEEFF] bg-white/90 px-2.5 py-0.5 text-[11px] font-bold tracking-widest text-[#4C6A87] shadow-[inset_0_1px_0_#FFFFFF]">
                        {service.order}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold text-[#16324F] transition-colors group-hover:text-[#1F4E79]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#33506D]">
                      {service.description}
                    </p>
                  </div>

                  {/* Ví dụ công việc cụ thể */}
                  <div
                    className={
                      isOpenEndedCard
                        ? 'mt-5 lg:mt-0 lg:flex-1 rounded-2xl bg-white/80 p-4 border border-[#DCEEFF]/90 shadow-[inset_0_1px_0_#FFFFFF]'
                        : 'mt-5 rounded-2xl bg-[#F5F9FC]/90 p-3.5 border border-[#DCEEFF]/80'
                    }
                  >
                    <p className="text-[11px] font-bold tracking-wide text-[#4C6A87] uppercase">
                      Ví dụ thường gặp
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {service.examples.map((example) => (
                        <li
                          key={example}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#16324F]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F4E79]"
                          />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Nút chọn nhanh Tactile cuộn xuống biểu mẫu & điền sẵn nhóm dịch vụ */}
                <div className="relative z-10 mt-6 pt-4 border-t border-[#DCEEFF]/80">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title, service.customerPromptHint)}
                    aria-label={`Nhờ Trạm hỗ trợ về ${service.title}`}
                    className="btn-tactile-secondary cursor-pointer inline-flex min-h-10.5 w-full items-center justify-between rounded-xl px-4 py-2 text-sm font-bold text-[#1F4E79] group-hover:text-[#16324F]"
                  >
                    <span>Nhờ Trạm việc này</span>
                    <ArrowDownRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
