import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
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
      className="bg-white py-22 sm:py-28 border-t border-[#DCEEFF]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cột trái thoáng sạch */}
          <div className="lg:col-span-4">
            <p className="text-xs font-bold tracking-[0.16em] text-[#1F4E79] uppercase">
              Hỏi Trạm
            </p>
            <h2
              id="faq-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-3xl sm:leading-[1.22]"
            >
              Những điều bạn có thể{' '}
              <span className="font-editorial italic font-normal text-[#1F4E79]">
                đang băn khoăn.
              </span>
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#33506D]">
              Trạm giải đáp chân thành những thắc mắc thường gặp nhất trước khi bạn gửi lời nhắn đầu
              tiên.
            </p>

            <div className="mt-8 border-t border-[#DCEEFF] pt-5">
              <p className="font-editorial italic text-base text-[#16324F]">
                “Vẫn còn một băn khoăn riêng chưa có ở đây?”
              </p>
              <button
                type="button"
                onClick={onAskDirectly}
                className="mt-3 cursor-pointer inline-flex items-center text-sm font-bold text-[#1F4E79] hover:text-[#16324F] underline underline-offset-4"
              >
                Nhắn hỏi Trạm trực tiếp bên dưới →
              </button>
            </div>
          </div>

          {/* Cột phải: Accordion mở tối giản kiểu Editorial (Không đóng khung hộp nặng) */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#DCEEFF] border-y border-[#DCEEFF]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id} className="py-1.5">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        className="flex min-h-15 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base sm:text-lg font-bold text-[#16324F] transition-colors hover:text-[#1F4E79]"
                      >
                        <span>{item.question}</span>
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                            isOpen
                              ? 'bg-[#1F4E79] rotate-180 text-white'
                              : 'bg-[#F5F9FC] text-[#1F4E79] border border-[#DCEEFF]'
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
                      className="pb-6 pr-2 sm:pr-12"
                    >
                      <p className="text-sm sm:text-base leading-[1.8] text-[#33506D]">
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
