import React from 'react';
import { ArrowRight, Compass, HeartHandshake, Lock, MessageCircle } from 'lucide-react';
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
      className="relative overflow-hidden healing-canvas-bg pt-6 pb-18 sm:pt-10 sm:pb-24 lg:pt-12 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Cột trái: Thông điệp thương hiệu cảm xúc & nút bấm 3D Tactile */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            {/* Eyebrow dạng viên ngọc sứ nổi */}
            <div className="porcelain-3d-card inline-flex items-center gap-2.5 rounded-full px-4 py-1.5">
              <span
                className="h-2 w-2 rounded-full bg-[#1F4E79] ring-3 ring-[#DCEEFF]"
                aria-hidden="true"
              />
              <span className="text-xs font-extrabold tracking-wider text-[#1F4E79] uppercase">
                {SITE_CONFIG.brand.eyebrow}
              </span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-main-heading"
              className="mt-6 text-3xl font-extrabold tracking-tight text-[#16324F] sm:text-4xl lg:text-[2.95rem] lg:leading-[1.18]"
            >
              <span className="block">{SITE_CONFIG.brand.sloganLine1}</span>
              <span className="relative mt-1.5 inline-block text-[#1F4E79]">
                {SITE_CONFIG.brand.sloganLine2}
                <SparkleRays className="-top-3 -right-7 hidden h-6 w-6 text-[#1F4E79] sm:inline-block sm:absolute" />
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#33506D] sm:text-lg sm:leading-relaxed">
              Từ những công việc nhỏ hằng ngày đến những ý tưởng lớn, Trạm giúp bạn giải quyết các
              vấn đề công nghệ một cách đơn giản, dễ dàng và tiết kiệm thời gian hơn.
            </p>

            {/* Cặp nút hành động 3D Tactile Capsule */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#ghe-tram"
                onClick={(e) => {
                  e.preventDefault();
                  onPrimaryCta();
                }}
                className="btn-tactile-primary inline-flex min-h-12.5 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-bold"
              >
                <span>Nhờ Trạm hỗ trợ</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#dich-vu"
                className="btn-tactile-secondary inline-flex min-h-12.5 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold"
              >
                <Compass className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                <span>Khám phá dịch vụ</span>
              </a>
            </div>

            {/* Ba viên ngọc an tâm nhỏ gọn, chân thực */}
            <dl className="mt-10 grid grid-cols-1 gap-3.5 border-t border-[#DCEEFF] pt-7 sm:grid-cols-3">
              <div className="flex items-start gap-2.5 rounded-2xl bg-white/75 p-3 border border-[#DCEEFF]/80 shadow-[inset_0_1px_0_#FFFFFF]">
                <span className="icon-jewel-3d mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <MessageCircle className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-extrabold text-[#16324F]">Nói bằng lời đời thường</dt>
                  <dd className="mt-0.5 text-[11px] leading-snug text-[#4C6A87]">
                    Không cần biết thuật ngữ
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl bg-white/75 p-3 border border-[#DCEEFF]/80 shadow-[inset_0_1px_0_#FFFFFF]">
                <span className="icon-jewel-3d mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <HeartHandshake className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-extrabold text-[#16324F]">Tư vấn rõ trước khi làm</dt>
                  <dd className="mt-0.5 text-[11px] leading-snug text-[#4C6A87]">
                    Thống nhất chi phí riêng
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl bg-white/75 p-3 border border-[#DCEEFF]/80 shadow-[inset_0_1px_0_#FFFFFF]">
                <span className="icon-jewel-3d mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <Lock className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-extrabold text-[#16324F]">Tôn trọng riêng tư</dt>
                  <dd className="mt-0.5 text-[11px] leading-snug text-[#4C6A87]">
                    Không hỏi mật khẩu / OTP
                  </dd>
                </div>
              </div>
            </dl>
          </motion.div>

          {/* Cột phải: Không gian Hero 3D Perspective Tilt đa lớp */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <StationHeroArt onSelectService={onSelectService} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
