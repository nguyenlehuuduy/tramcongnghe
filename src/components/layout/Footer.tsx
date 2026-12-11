import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { BrandLogo } from '../brand/BrandLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const configuredChannels = SITE_CONFIG.contactChannels.filter((c) => c.isConfigured);

  return (
    <footer className="relative bg-[#16324F] text-[#F5F9FC]">
      {/* Đường lượn sóng chân trời mềm mại chuyển từ nền sáng cuối trang vào sắc Xanh Đêm của Trạm */}
      <div className="w-full overflow-hidden bg-white leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14"
        >
          <path
            d="M0 18C260 66 540 -6 840 28C1080 55 1290 38 1440 12V64H0V18Z"
            fill="#16324F"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Cột 1: Nhận diện & Sứ mệnh */}
          <div className="md:col-span-5">
            <BrandLogo variant="dark" size="lg" showTagline />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#DCEEFF]">
              {SITE_CONFIG.brand.fullSlogan} Trạm lắng nghe nhu cầu của bạn bằng ngôn ngữ đời thường
              và đồng hành giải quyết công việc số nhẹ nhàng, chỉn chu hơn mỗi ngày.
            </p>

            <div className="mt-5 inline-flex items-start gap-2.5 rounded-2xl bg-[#1F4E79]/55 p-3.5 text-xs text-[#DCEEFF] border border-[#BFDFFF]/20">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#BFDFFF]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-white">Nguyên tắc riêng tư:</strong> Trạm không
                bao giờ yêu cầu mật khẩu cá nhân, mã OTP hay tự ý công bố tài liệu công việc của khách
                hàng.
              </span>
            </div>
          </div>

          {/* Cột 2: Điều hướng nhanh */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-[#BFDFFF] uppercase">
              Lối đi nhanh
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    className="inline-flex py-1 text-[#DCEEFF] transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#hoi-dap"
                  className="inline-flex py-1 text-[#DCEEFF] transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Câu hỏi thường gặp
                </a>
              </li>
              <li>
                <a
                  href="#ghe-tram"
                  className="inline-flex py-1 font-semibold text-white transition-colors hover:text-[#BFDFFF] hover:underline underline-offset-4"
                >
                  Gửi yêu cầu hỗ trợ →
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 3: Kênh liên hệ & Minh bạch */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-wider text-[#BFDFFF] uppercase">
              Kênh kết nối với Trạm
            </h2>

            {configuredChannels.length > 0 ? (
              <ul className="mt-4 space-y-2.5 text-sm">
                {configuredChannels.map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.href ?? '#ghe-tram'}
                      target={channel.id === 'email' ? undefined : '_blank'}
                      rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-1.5 py-1 text-[#DCEEFF] transition-colors hover:text-white hover:underline underline-offset-4"
                    >
                      <span>{channel.label}</span>
                      {channel.id !== 'email' ? (
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-[#DCEEFF]">
                Các đường dẫn Facebook, Messenger, Zalo và Email chính thức đang được cập nhật trong
                cấu hình hệ thống. Bạn có thể để lại thông tin tại mục{' '}
                <a href="#ghe-tram" className="font-semibold text-white underline underline-offset-4">
                  Ghé Trạm nhé!
                </a>
              </p>
            )}

            <div className="mt-6 rounded-xl bg-white/5 p-3.5 text-xs leading-relaxed text-[#DCEEFF]/90 border border-white/10">
              {SITE_CONFIG.brand.independentNotice}
            </div>
          </div>
        </div>

        {/* Chân trang bản quyền */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#BFDFFF] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.brand.officialName}. {SITE_CONFIG.brand.mission}
          </p>
          <p className="font-editorial italic text-sm text-[#DCEEFF]">
            “Bạn cứ nói điều mình cần. Phần công nghệ, để Trạm lo.”
          </p>
        </div>
      </div>
    </footer>
  );
};
