import React from 'react';
import { Ear, HeartHandshake, Lightbulb, LockKeyhole, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { CORE_VALUES, type CoreValueItem } from '../../data/faqData';

function renderCoreValueIcon(iconName: CoreValueItem['iconName']) {
  const iconClass = 'h-5 w-5 text-[#1F4E79]';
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
      className="healing-canvas-bg py-20 sm:py-26 border-t border-[#DCEEFF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-[#BFDFFF] bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-[#1F4E79] uppercase shadow-2xs">
              Chuyện nhà Trạm
            </span>

            <h2
              id="about-heading"
              className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-3xl lg:text-4xl lg:leading-tight"
            >
              Vì công nghệ nên dành cho tất cả mọi người.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#33506D]">
              <p>
                Công nghệ mở ra rất nhiều tiện ích cho công việc và cuộc sống, nhưng không phải ai
                cũng có sẵn thời gian, công cụ hay thói quen sử dụng phần mềm mỗi ngày. Đôi khi chỉ
                một file văn bản bị lỗi định dạng, một bảng tính nhảy công thức hay một đoạn video
                chưa biết cắt ghép cũng đủ làm bạn mất cả buổi tối loay hoay.
              </p>

              <p>
                <strong className="font-semibold text-[#16324F]">
                  {SITE_CONFIG.brand.officialName}
                </strong>{' '}
                ra đời từ một mong muốn giản dị: trở thành điểm dừng chân thân thiện nơi bạn không
                cần phải hiểu thuật ngữ phức tạp hay tự mình học hết mọi công cụ mới.
              </p>

              <p>
                Dù là một đầu việc nhỏ thường ngày hay một ý tưởng mới chưa biết bắt đầu từ đâu, bạn
                cứ kể lại bằng chính lời nói quen thuộc của mình. Trạm sẽ lắng nghe, giải thích rõ
                ràng và cùng bạn hoàn thiện giải pháp gọn gàng, đáng tin cậy.
              </p>
            </div>

            <div className="porcelain-3d-card mt-8 flex items-center gap-4 rounded-3xl p-5 sm:p-6">
              <div className="h-15 w-15 shrink-0 overflow-hidden rounded-full bg-[#16324F] ring-4 ring-[#DCEEFF] shadow-md">
                <picture>
                  <source srcSet={SITE_CONFIG.brand.logoWebp} type="image/webp" />
                  <img
                    src={SITE_CONFIG.brand.logoPng}
                    alt="Biểu trưng Trạm Hỗ Trợ Công Nghệ Số"
                    width={60}
                    height={60}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </picture>
              </div>
              <div>
                <div className="text-xs font-bold tracking-wider text-[#1F4E79] uppercase">
                  Sứ mệnh của Trạm
                </div>
                <p className="mt-1 text-base sm:text-lg font-extrabold text-[#16324F]">
                  “{SITE_CONFIG.brand.mission}”
                </p>
                <p className="mt-0.5 text-xs text-[#4C6A87]">
                  Không bán sự phức tạp của công nghệ — mang đến giải pháp dễ hiểu cho con người.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="elevated-3d-stage rounded-[2.25rem] p-6 sm:p-8">
              <div className="border-b border-[#DCEEFF] pb-4">
                <h3 className="text-lg font-extrabold text-[#16324F]">
                  5 giá trị Trạm gìn giữ trong từng công việc
                </h3>
                <p className="mt-1 text-sm font-medium text-[#4C6A87]">
                  Thấu hiểu — Tận tâm — Uy tín — Sáng tạo — Bảo mật
                </p>
              </div>

              <ul className="mt-5 divide-y divide-[#DCEEFF]/80">
                {CORE_VALUES.map((val) => (
                  <li key={val.id} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex items-start gap-4">
                      <span className="icon-jewel-3d mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
                        {renderCoreValueIcon(val.iconName)}
                      </span>
                      <div>
                        <h4 className="text-base font-extrabold text-[#16324F]">{val.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-[#33506D]">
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
      </div>
    </section>
  );
};
