import React from 'react';
import { Clapperboard, FileSpreadsheet, Globe, ImagePlus } from 'lucide-react';
import { motion } from 'motion/react';

const REAL_PAIN_STORIES = [
  {
    tag: 'Word • PDF • Excel',
    title: 'Tài liệu nhảy định dạng, bảng tính sai hàm ngay sát giờ nộp',
    story:
      'File báo cáo hàng chục trang bị lỗi phông, lệch mục lục; bảng Excel gộp từ nhiều nguồn cứ báo #REF!, #VALUE! hoặc cần dựng thành bảng tổng hợp thu chi tự động mà làm thủ công mãi không xong.',
    Icon: FileSpreadsheet,
  },
  {
    tag: 'Ghép ảnh • Thiết kế',
    title: 'Muốn có bức ảnh ghép tự nhiên hoặc bộ thiết kế ra chất chuyên nghiệp',
    story:
      'Cần ghép ảnh gia đình, phục chế ảnh kỷ niệm cũ, tách nền sản phẩm hay thiết kế bộ poster, banner, menu bán hàng thật bắt mắt — nhưng tự chỉnh trên app điện thoại vẫn lộ nét cắt ghép thô.',
    Icon: ImagePlus,
  },
  {
    tag: 'Tạo & Dựng Video',
    title: 'Có sẵn clip quay thô hoặc ý tưởng hay nhưng kẹt ở khâu dựng phim',
    story:
      'Muốn biến đống video quay rời rạc thành clip kỷ niệm cảm xúc, video giới thiệu sản phẩm hay clip ngắn TikTok/Reels có nhạc, hiệu ứng chuyển cảnh và phụ đề tiếng Việt cuốn hút mà phần mềm dựng quá phức tạp.',
    Icon: Clapperboard,
  },
  {
    tag: 'AI • Build Website',
    title: 'Muốn tạo sản phẩm sáng tạo AI hoặc dựng Website riêng đàng hoàng',
    story:
      'Cần tạo bộ hình ảnh/video minh họa bằng AI đồng bộ không bị lỗi nét, hoặc muốn build một trang web giới thiệu dịch vụ, cửa hàng thật mượt trên điện thoại để gửi khách thay vì trả lời tin nhắn rời rạc.',
    Icon: Globe,
  },
];

export const EmpathyStorySection: React.FC = () => {
  return (
    <section
      aria-labelledby="empathy-story-heading"
      className="relative bg-white py-18 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold tracking-[0.18em] text-[#1F4E79] uppercase">
            Những lúc bạn cần một người rành công nghệ đỡ giúp
          </p>

          <h2
            id="empathy-story-heading"
            className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#16324F] sm:text-4xl sm:leading-[1.24]"
          >
            Từ một file Word, bảng Excel cần gỡ rối gấp,{' '}
            <span className="font-editorial italic font-normal text-[#1F4E79]">
              đến bức ảnh muốn thiết kế đẹp, cuốn video cần dựng hay một trang web muốn xây.
            </span>
          </h2>
        </motion.div>

        {/* 4 câu chuyện thực tế trực diện: Gọn, trúng đúng nỗi đau thật của khách */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#DCEEFF]">
          {REAL_PAIN_STORIES.map((item, idx) => {
            const StoryIcon = item.Icon;
            return (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
                className="lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="inline-flex items-center gap-2">
                  <span className="icon-jewel-3d inline-flex h-8 w-8 items-center justify-center rounded-xl text-[#1F4E79]">
                    <StoryIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-extrabold tracking-wide text-[#9A6520] uppercase">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-[#16324F] leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm leading-[1.75] text-[#33506D]">
                  {item.story}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
          className="mx-auto mt-12 max-w-2xl border-t border-[#DCEEFF] pt-6 text-center"
        >
          <p className="font-editorial italic text-base sm:text-lg text-[#16324F]">
            “Bạn không cần tự cài hàng tá phần mềm nặng máy hay mò mẫm từng công cụ — chỉ cần nói kết
            quả bạn muốn, Trạm sẽ trực tiếp làm trọn vẹn cho bạn.”
          </p>
        </motion.div>
      </div>
    </section>
  );
};
