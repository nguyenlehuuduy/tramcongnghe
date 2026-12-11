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
      className="bg-white py-20 sm:py-26 border-t border-[#DCEEFF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="elevated-3d-stage relative overflow-hidden rounded-[2.5rem] !bg-gradient-to-br !from-[#DCEEFF]/90 !via-[#EDF6FF] !to-white p-7 sm:p-12 lg:p-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#BFDFFF] bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-[#1F4E79] uppercase shadow-2xs">
              Kết nối trực tiếp cùng Trạm
            </span>

            <h2
              id="final-cta-heading"
              className="mt-4 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-3xl lg:text-4xl"
            >
              <span className="relative inline-block">
                Có việc khó? Ghé Trạm nhé!
                <SparkleRays className="-top-3 -right-7 hidden h-6 w-6 text-[#1F4E79] sm:inline-block sm:absolute" />
              </span>
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#33506D]">
              Ngoài biểu mẫu trên trang, bạn có thể trò chuyện với Trạm qua các kênh liên hệ chính
              thức dưới đây tùy theo thói quen sử dụng hằng ngày của mình.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.contactChannels.map((channel) => (
              <div
                key={channel.id}
                className="porcelain-3d-card flex flex-col justify-between rounded-3xl p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="icon-jewel-3d inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                      {renderChannelIcon(channel.id)}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        channel.isConfigured
                          ? 'bg-[#E8F7F2] text-[#0F6A53] border border-[#B5E4D5]'
                          : 'bg-[#F5F9FC] text-[#4C6A87] border border-[#DCEEFF]'
                      }`}
                    >
                      {channel.isConfigured ? 'Sẵn sàng kết nối' : 'Đang cập nhật kênh'}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-extrabold text-[#16324F]">{channel.label}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#33506D]">
                    {channel.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#DCEEFF]/80">
                  {channel.isConfigured && channel.href ? (
                    <a
                      href={channel.href}
                      target={channel.id === 'email' ? undefined : '_blank'}
                      rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="btn-tactile-primary inline-flex min-h-10 w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold"
                    >
                      <span>{channel.actionLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onFallbackToForm}
                      className="btn-tactile-secondary cursor-pointer inline-flex min-h-10 w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold text-[#1F4E79]"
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
      </div>
    </section>
  );
};
