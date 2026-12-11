import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faqData';

interface FaqSectionProps {
  onAskDirectly: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onAskDirectly }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="hoi-dap"
      aria-labelledby="faq-heading"
      className="bg-white py-20 sm:py-26 border-t border-[#DCEEFF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center rounded-full border border-[#BFDFFF] bg-[#EDF6FF] px-3.5 py-1 text-xs font-bold tracking-wider text-[#1F4E79] uppercase shadow-[inset_0_1px_0_#FFFFFF]">
              Hỏi Trạm
            </span>
            <h2
              id="faq-heading"
              className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-3xl"
            >
              Những điều bạn có thể đang băn khoăn.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#33506D]">
              Trạm giải đáp ngắn gọn những thắc mắc thường gặp nhất trước khi bạn gửi yêu cầu đầu
              tiên.
            </p>

            <div className="porcelain-3d-card mt-6 rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#16324F]">
                <span className="icon-jewel-3d inline-flex h-8 w-8 items-center justify-center rounded-xl">
                  <HelpCircle className="h-4 w-4 text-[#1F4E79]" aria-hidden="true" />
                </span>
                <span>Bạn có câu hỏi riêng khác?</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4C6A87]">
                Đừng ngại để lại lời nhắn ở biểu mẫu bên dưới, Trạm sẽ đọc và phản hồi cụ thể cho
                trường hợp của bạn.
              </p>
              <button
                type="button"
                onClick={onAskDirectly}
                className="btn-tactile-secondary mt-4 cursor-pointer inline-flex min-h-10 items-center rounded-full px-4 py-2 text-xs font-bold text-[#1F4E79]"
              >
                Nhắn hỏi Trạm ngay →
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="porcelain-3d-card divide-y divide-[#DCEEFF] rounded-[2rem] px-5 sm:px-8 py-2">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id} className="py-2">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-base font-bold text-[#16324F] transition-colors hover:text-[#1F4E79]"
                      >
                        <span>{item.question}</span>
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                            isOpen
                              ? 'btn-tactile-primary rotate-180 text-white'
                              : 'btn-tactile-secondary text-[#1F4E79]'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-4 pr-2 sm:pr-10"
                    >
                      <p className="text-sm sm:text-base leading-relaxed text-[#33506D]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
