import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { SparkleRays } from '../brand/SparkleRays';
import { StationHeroArt } from '../brand/StationHeroArt';

interface HeroSectionProps {
  onPrimaryCta: () => void;
  onSelectService: (serviceTitle: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onPrimaryCta, onSelectService }) => {
  return (
    <section
      id="trang-chu"
      aria-labelledby="hero-main-heading"
      className="relative overflow-hidden healing-canvas-bg pt-8 pb-20 sm:pt-14 sm:pb-28 lg:pt-16 lg:pb-32"
    >
      {/* Dải sương chuyển tiếp mềm xuống khoảng thở đồng cảm bên dưới */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Cột trái: Editorial Typography thoáng đãng, không nhốt chữ trong hộp */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Eyebrow tinh giản có chấm đèn ấm của Trạm */}
            <div className="inline-flex items-center gap-2.5">
              <span className="lamp-dot-beacon h-2 w-2 rounded-full" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.16em] text-[#1F4E79] uppercase">
                {SITE_CONFIG.brand.eyebrow}
              </span>
            </div>

            {/* Main Headline: Sức mạnh của Be Vietnam Pro kết hợp nhịp rơi cảm xúc Newsreader Italic */}
            <h1
              id="hero-main-heading"
              className="mt-5 text-[2.15rem] leading-[1.18] font-extrabold tracking-tight text-[#16324F] sm:text-5xl sm:leading-[1.15] lg:text-[3.25rem]"
            >
              <span className="block">{SITE_CONFIG.brand.sloganLine1}</span>
              <span className="mt-2 block text-[#1F4E79]">
                Phần công nghệ,{' '}
                <span className="relative inline-block font-editorial italic font-medium text-[#1F4E79]">
                  để Trạm lo.
                  <SparkleRays className="-top-3 -right-7 hidden h-6 w-6 text-[#C98A3B] sm:inline-block sm:absolute" />
                </span>
              </span>
            </h1>

            {/* Lời dẫn chạm đúng nỗi niềm thật nhưng vẫn giữ nguyên tinh thần Master Prompt */}
            <p className="mt-6 max-w-xl text-base leading-[1.8] text-[#33506D] sm:text-[1.1rem]">
              Từ một trang văn bản lệch dòng lúc tối muộn, một cuốn video kỷ niệm chưa biết cắt
              ghép, cho đến những ý tưởng mới chưa rõ bắt đầu từ đâu — Trạm giúp bạn giải quyết các
              vấn đề công nghệ một cách nhẹ nhàng, dễ hiểu và tiết kiệm thời gian hơn.
            </p>

            {/* Cặp nút hành động 3D Tactile Capsule */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#ghe-tram"
                onClick={(e) => {
                  e.preventDefault();
                  onPrimaryCta();
                }}
                className="btn-tactile-primary inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-base font-bold"
              >
                <span>Nhờ Trạm hỗ trợ</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#dich-vu"
                className="btn-tactile-secondary inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold"
              >
                <Compass className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                <span>Khám phá dịch vụ</span>
              </a>
            </div>

            {/* Chú thích chân trang Hero thoáng đãng bằng đường kẻ mảnh (Không dùng 3 hộp chật chội) */}
            <div className="mt-11 border-t border-[#D3E6F8] pt-5">
              <p className="font-editorial italic text-base text-[#33506D]">
                “Bạn không cần phải gọi đúng tên phần mềm — cứ kể như đang nhắn cho một người quen.”
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#4C6A87]">
                <span>Tư vấn & báo giá rõ trước khi làm</span>
                <span aria-hidden="true" className="text-[#BFDFFF]">
                  •
                </span>
                <span>Không việc nào là “nhỏ quá”</span>
                <span aria-hidden="true" className="text-[#BFDFFF]">
                  •
                </span>
                <span>Tuyệt đối không hỏi mật khẩu / OTP</span>
              </div>
            </div>
          </motion.div>

          {/* Cột phải: Không gian điêu khắc 3D mở thoáng (Freed from nested boxes) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <StationHeroArt onSelectService={onSelectService} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
