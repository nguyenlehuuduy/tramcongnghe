import React from 'react';
import { ArrowUpRight, Globe2, Mail, MessageCircle, MessagesSquare } from 'lucide-react';
import { SITE_CONFIG, type ContactChannelConfig } from '../../config/siteConfig';
import { SparkleRays } from '../brand/SparkleRays';

interface FinalCtaSectionProps {
  onFallbackToForm: () => void;
}

function renderChannelIcon(id: ContactChannelConfig['id']) {
  const iconClass = 'h-5 w-5 text-[#1F4E79]';
  switch (id) {
    case 'facebook':
      return <Globe2 className={iconClass} aria-hidden="true" />;
    case 'messenger':
      return <MessageCircle className={iconClass} aria-hidden="true" />;
    case 'zalo':
      return <MessagesSquare className={iconClass} aria-hidden="true" />;
    case 'email':
      return <Mail className={iconClass} aria-hidden="true" />;
  }
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onFallbackToForm }) => {
  return (
    <section
      id="lien-he"
      aria-labelledby="final-cta-heading"
      className="relative bg-white pt-22 pb-16 sm:pt-28 sm:pb-20 border-t border-[#DCEEFF]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-[#1F4E79] uppercase">
            Kết nối trực tiếp cùng Trạm
          </p>

          <h2
            id="final-cta-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-[#16324F] sm:text-4xl lg:text-[2.7rem]"
          >
            Có việc khó?{' '}
            <span className="relative inline-block font-editorial italic font-normal text-[#1F4E79]">
              Ghé Trạm nhé!
              <SparkleRays className="-top-3 -right-7 hidden h-6 w-6 text-[#C98A3B] sm:inline-block sm:absolute" />
            </span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#33506D]">
            Chọn kênh trò chuyện thân thuộc nhất với bạn mỗi ngày. Dù nhắn qua đâu, đầu dây bên kia
            vẫn luôn là con người thật lắng nghe câu chuyện của bạn.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.contactChannels.map((channel) => (
            <div
              key={channel.id}
              className="porcelain-3d-card flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="icon-jewel-3d inline-flex h-11 w-11 items-center justify-center rounded-2xl">
                    {renderChannelIcon(channel.id)}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      channel.isConfigured
                        ? 'bg-[#E8F7F2] text-[#0F6A53] border border-[#B5E4D5]'
                        : 'bg-[#F5F9FC] text-[#4C6A87] border border-[#DCEEFF]'
                    }`}
                  >
                    {channel.isConfigured ? 'Đang mở cửa' : 'Đang cập nhật'}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-extrabold text-[#16324F]">{channel.label}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#33506D]">
                  {channel.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#E6F0FA]">
                {channel.isConfigured && channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.id === 'email' ? undefined : '_blank'}
                    rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1F4E79] transition-colors hover:text-[#16324F]"
                  >
                    <span>{channel.actionLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onFallbackToForm}
                    className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold text-[#4C6A87] transition-colors hover:text-[#1F4E79]"
                  >
                    <span>Nhắn qua biểu mẫu trên trang</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
