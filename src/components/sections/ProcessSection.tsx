import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../../data/faqData';

interface ProcessSectionProps {
  onStartRequest: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onStartRequest }) => {
  return (
    <section
      id="quy-trinh"
      aria-labelledby="process-heading"
      className="bg-white py-22 sm:py-30 border-t border-[#DCEEFF]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bố cục Editorial bất đối xứng 5/7: Gỡ bỏ hoàn toàn khung hộp lồng nhau */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cột trái neo nhẹ khi đọc */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-bold tracking-[0.16em] text-[#1F4E79] uppercase">
              Cách Trạm đồng hành cùng bạn
            </p>

            <h2
              id="process-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-4xl sm:leading-[1.2]"
            >
              Chỉ cần 3 bước,{' '}
              <span className="block font-editorial italic font-normal text-[#1F4E79] mt-1">
                việc khó đã có Trạm.
              </span>
            </h2>

            <p className="mt-5 text-base leading-[1.8] text-[#33506D]">
              Không có thủ tục rườm rà hay những thuật ngữ khiến bạn bối rối. Mọi thứ bắt đầu nhẹ
              nhàng như một cuộc trò chuyện rõ ràng, minh bạch ngay từ đầu để bạn luôn là người chủ
              động quyết định.
            </p>

            <div className="mt-8">
              <a
                href="#ghe-tram"
                onClick={(e) => {
                  e.preventDefault();
                  onStartRequest();
                }}
                className="btn-tactile-primary inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 text-sm font-bold"
              >
                <span>Gửi lời nhắn đầu tiên</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Cột phải: Dòng chảy 3 bước thoáng rộng trên mặt trang mở */}
          <ol className="lg:col-span-7 divide-y divide-[#DCEEFF] border-y border-[#DCEEFF]">
            {PROCESS_STEPS.map((step, index) => (
              <motion.li
                key={step.stepNumber}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                className="py-8 sm:py-10 first:pt-8 last:pb-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-8">
                  <span className="font-editorial italic text-4xl sm:text-5xl font-normal text-[#1F4E79]/75 shrink-0">
                    0{index + 1}.
                  </span>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#16324F]">{step.title}</h3>
                    <p className="mt-2.5 text-base leading-[1.8] text-[#33506D]">
                      {step.description}
                    </p>
                    <p className="mt-3 font-editorial italic text-sm sm:text-base text-[#1F4E79]">
                      — {step.reassuranceNote}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
