import React from 'react';
import { Ear, HeartHandshake, Lightbulb, LockKeyhole, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { CORE_VALUES, type CoreValueItem } from '../../data/faqData';

function renderCoreValueIcon(iconName: CoreValueItem['iconName']) {
  const iconClass = 'h-4.5 w-4.5 text-[#1F4E79]';
  switch (iconName) {
    case 'Ear':
      return <Ear className={iconClass} aria-hidden="true" />;
    case 'HeartHandshake':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'Lightbulb':
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case 'LockKeyhole':
      return <LockKeyhole className={iconClass} aria-hidden="true" />;
  }
}

export const AboutSection: React.FC = () => {
  return (
    <section
      id="ve-tram"
      aria-labelledby="about-heading"
      className="healing-canvas-bg py-22 sm:py-30 border-t border-[#DCEEFF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.16em] text-[#1F4E79] uppercase">
            Chuyện nhà Trạm
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-4xl sm:leading-[1.2]"
          >
            Vì công nghệ nên dành cho{' '}
            <span className="font-editorial italic font-normal text-[#1F4E79]">
              tất cả mọi người.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cột trái (7 phần): Bức thư ngỏ trên trang giấy mỹ thuật ấm ánh đèn Trạm */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <article className="editorial-letter-paper relative overflow-hidden rounded-[2.25rem] p-7 sm:p-11 lg:p-12">
              {/* Viền chỉ vàng ấm mảnh phía trên trang thư */}
              <div
                aria-hidden="true"
                className="absolute inset-x-10 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#E5B879]/65 to-transparent"
              />

              <div className="flex items-center gap-2.5 text-xs font-semibold text-[#9A6520]">
                <span className="lamp-dot-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                <span>Lời ngỏ từ bàn làm việc tại Trạm</span>
              </div>

              <p className="mt-6 font-editorial italic text-xl sm:text-2xl text-[#16324F]">
                Chào bạn, người vừa ghé qua Trạm,
              </p>

              <div className="mt-5 space-y-4.5 text-base leading-[1.85] text-[#33506D]">
                <p>
                  Mỗi ngày chúng ta đều nghe nói về hàng chục phần mềm mới, công cụ mới, trí tuệ
                  nhân tạo mới. Thế giới số chạy nhanh đến mức đôi khi làm chúng ta quên mất một sự
                  thật rất giản dị: <strong className="font-semibold text-[#16324F]">không phải ai cũng có dư thời gian để học hết mọi công cụ trên đời.</strong>
                </p>

                <p>
                  Một cô giáo tận tụy chỉ mong bài giảng ngày mai sáng rõ cho học trò dễ nhìn. Một
                  người chủ quán nhỏ chỉ cần tấm thực đơn ngay ngắn và cuốn sổ thu chi không sai
                  dòng. Một người con chỉ muốn ghép lại vài thước phim kỷ niệm ấm áp tặng cha mẹ.
                </p>

                <p>
                  <strong className="font-semibold text-[#16324F]">
                    {SITE_CONFIG.brand.officialName}
                  </strong>{' '}
                  được thắp đèn từ mong muốn trở thành nơi bạn có thể tìm đến trong những lúc như
                  vậy. Ở Trạm, chúng mình không bán sự hào nhoáng hay phức tạp của kỹ thuật. Bạn
                  không cần phải giỏi mọi thứ — bạn chỉ cần an tâm làm tốt công việc và cuộc sống
                  của riêng mình, còn phần công nghệ lắt léo phía sau, cứ để Trạm đỡ giúp bạn.
                </p>
              </div>

              {/* Chữ ký thương hiệu ấm áp dưới chân bức thư */}
              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE0CE] pt-6">
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#16324F] ring-3 ring-[#DCEEFF]">
                    <picture>
                      <source srcSet={SITE_CONFIG.brand.logoWebp} type="image/webp" />
                      <img
                        src={SITE_CONFIG.brand.logoPng}
                        alt="Biểu trưng Trạm Hỗ Trợ Công Nghệ Số"
                        width={48}
                        height={48}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </picture>
                  </div>
                  <div>
                    <p className="font-editorial italic text-base font-medium text-[#16324F]">
                      Thân mến, đội ngũ giữ đèn tại Trạm
                    </p>
                    <p className="text-xs font-semibold text-[#1F4E79]">
                      Sứ mệnh: “{SITE_CONFIG.brand.mission}”
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </motion.div>

          {/* Cột phải (5 phần): 5 Giá trị cốt lõi trình bày thoáng không đóng hộp */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#4C6A87] uppercase">
              5 nguyên tắc Trạm gìn giữ trong từng việc nhỏ
            </h3>

            <ul className="mt-5 divide-y divide-[#D3E6F8] border-t border-[#D3E6F8]">
              {CORE_VALUES.map((val) => (
                <li key={val.id} className="py-5">
                  <div className="flex items-start gap-3.5">
                    <span className="icon-jewel-3d mt-0.5 inline-flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-xl">
                      {renderCoreValueIcon(val.iconName)}
                    </span>
                    <div>
                      <h4 className="text-base font-extrabold text-[#16324F]">{val.title}</h4>
                      <p className="mt-1 text-sm leading-[1.75] text-[#33506D]">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
