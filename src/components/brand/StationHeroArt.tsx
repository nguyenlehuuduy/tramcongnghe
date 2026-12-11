import React, { useRef, useState } from 'react';
import { ArrowRight, Clapperboard, FileSpreadsheet, Globe, ImagePlus } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface HeroScenario {
  id: string;
  tabLabel: string;
  badgeText: string;
  customerWhisper: string;
  tramReply: string;
  targetServiceTitle: string;
  Icon: React.FC<{ className?: string }>;
}

const HERO_SCENARIOS: HeroScenario[] = [
  {
    id: 'word-excel',
    tabLabel: 'Word & Excel',
    badgeText: 'Cứu nguy tài liệu & bảng tính rối',
    customerWhisper:
      '“Báo cáo Word 60 trang cứ sửa một dòng là nhảy tung cả mục lục; file Excel mấy trăm dòng thì báo lỗi #REF! mà sáng mai phải nộp gấp rồi!”',
    tramReply:
      'Trạm chuẩn hóa toàn bộ hệ thống định dạng, khóa mục lục tự động, gỡ sạch lỗi hàm Excel và rà kỹ từng trang in để bạn kịp giờ nộp.',
    targetServiceTitle: 'Word, PDF và tài liệu',
    Icon: FileSpreadsheet,
  },
  {
    id: 'ghep-thiet-ke-anh',
    tabLabel: 'Ghép & Thiết kế ảnh',
    badgeText: 'Chỉnh ghép tự nhiên • Ấn phẩm chuyên nghiệp',
    customerWhisper:
      '“Mình muốn ghép bức ảnh gia đình thật tự nhiên, hoặc tạo bộ poster & ảnh sản phẩm nhìn xịn hẳn lên để bán hàng mà tự làm trên app nhìn vẫn thô quá.”',
    tramReply:
      'Trạm xử lý hậu kỳ tỉ mỉ từ ánh sáng, tách ghép chi tiết đến lên bố cục thiết kế mới sắc nét, đúng gu và không bị cảm giác cắt ghép giả.',
    targetServiceTitle: 'Thiết kế và chỉnh sửa hình ảnh',
    Icon: ImagePlus,
  },
  {
    id: 'lam-video',
    tabLabel: 'Làm Video',
    badgeText: 'Dựng clip cuốn hút từ quay thô hoặc ý tưởng',
    customerWhisper:
      '“Quay cả chục đoạn clip trong điện thoại mà mở phần mềm dựng phim lên toàn nút rối mắt; mình muốn làm thành video hoàn chỉnh có nhạc, hiệu ứng và phụ đề.”',
    tramReply:
      'Trạm chọn lọc cảnh đắt giá, cắt ghép bắt nhịp nhạc, cân màu trong trẻo, lọc ồn và chèn phụ đề tiếng Việt nổi bật để bạn đăng ngay hoặc lưu giữ.',
    targetServiceTitle: 'Sản xuất và chỉnh sửa video',
    Icon: Clapperboard,
  },
  {
    id: 'build-web-ai',
    tabLabel: 'Build Web & AI',
    badgeText: 'Tạo hình ảnh/video AI & Website chỉn chu',
    customerWhisper:
      '“Khách hỏi lẻ tẻ qua tin nhắn dễ trôi quá — mình muốn làm một trang web riêng thật đẹp để gửi link là khách xem hiểu ngay, kèm bộ hình minh họa AI đồng bộ.”',
    tramReply:
      'Trạm thiết kế & build website gọn mượt trên điện thoại, nối thẳng form nhận khách về máy bạn và sáng tạo bộ visual AI đã qua tinh chỉnh tay.',
    targetServiceTitle: 'Website và lập trình',
    Icon: Globe,
  },
];

interface StationHeroArtProps {
  onSelectService: (serviceTitle: string) => void;
}

export const StationHeroArt: React.FC<StationHeroArtProps> = ({ onSelectService }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SCENARIOS[activeIndex];
  const CurrentIcon = current.Icon;
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const floatX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const floatY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1300 }}
      className="relative mx-auto w-full max-w-xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-4 bottom-12 left-4 rounded-full bg-gradient-to-tr from-[#DCEEFF] via-[#FFF4DF]/85 to-[#BFDFFF]/70 blur-2xl"
      />

      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative"
      >
        <div className="relative mx-auto overflow-hidden rounded-[2.4rem] border border-white/95 bg-gradient-to-b from-[#EDF6FF] via-[#F9FCFF] to-[#FFFDF9] shadow-[0_30px_70px_-20px_rgba(22,50,79,0.16),inset_0_2px_0_#FFFFFF]">
          {/* Khung hình 3D trung tâm */}
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <picture>
              <source srcSet="/brand/3d/hero-station-pavilion.webp" type="image/webp" />
              <img
                src="/brand/3d/hero-station-pavilion.jpg"
                alt="Ngôi nhà Trạm Hỗ Trợ Công Nghệ Số bằng gốm sứ trắng mờ và kính xanh dịu, sáng ánh đèn ấm áp đón nhận yêu cầu công nghệ của bạn"
                width={880}
                height={880}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center scale-[1.03]"
              />
            </picture>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FFFDF9] via-[#FFFDF9]/65 to-transparent"
            />
          </div>

          <motion.div
            style={prefersReducedMotion ? undefined : { x: floatX, y: floatY }}
            className="luxury-pill-glass absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#16324F] ring-2 ring-white">
              <picture>
                <source srcSet={SITE_CONFIG.brand.logoWebp} type="image/webp" />
                <img
                  src={SITE_CONFIG.brand.logoPng}
                  alt=""
                  aria-hidden="true"
                  width={28}
                  height={28}
                  className="h-full w-full object-cover"
                />
              </picture>
            </span>
            <span className="text-[11px] font-bold text-[#16324F]">
              Việc nhỏ đến dự án riêng — Trạm đều nhận
            </span>
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { x: floatX, y: floatY }}
            className="animate-float-slow luxury-pill-glass hidden sm:inline-flex absolute top-3.5 right-3.5 items-center gap-2 rounded-2xl p-1.5 pr-3"
          >
            <img
              src="/brand/3d/gem-office-docs.webp"
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              className="h-8 w-8 rounded-xl object-cover"
            />
            <span className="text-[11px] font-bold text-[#1F4E79]">Bàn giao chỉn chu</span>
          </motion.div>

          {/* PHẦN CHUYỂN ĐỔI 4 NHU CẦU THỰC TẾ: Dùng Pill Tabs gọn sắc nét, KHÔNG bao giờ đè chữ khi xuống dòng */}
          <div className="relative px-5 pt-1 pb-6 sm:px-7">
            <div
              role="tablist"
              aria-label="Các tình huống thực tế khách thường nhờ Trạm"
              className="flex flex-wrap gap-1.5 border-b border-[#E3EEF9] pb-3.5"
            >
              {HERO_SCENARIOS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const TabIcon = item.Icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`hero-story-panel-${item.id}`}
                    id={`hero-story-tab-${item.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                      isSelected
                        ? 'text-white'
                        : 'bg-[#F2F7FD] text-[#33506D] hover:bg-[#DCEEFF]/70 hover:text-[#16324F]'
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="hero-pill-active-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="btn-tactile-primary absolute inset-0 rounded-full"
                        aria-hidden="true"
                      />
                    ) : null}
                    <TabIcon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                    <span className="relative z-10">{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Nội dung tình huống sát sườn */}
            <div
              id={`hero-story-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`hero-story-tab-${current.id}`}
              className="mt-3.5"
            >
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#9A6520] uppercase">
                <CurrentIcon className="h-3.5 w-3.5 text-[#1F4E79]" aria-hidden="true" />
                <span>{current.badgeText}</span>
              </div>

              <p className="mt-1.5 font-editorial italic text-base sm:text-[1.06rem] leading-relaxed text-[#16324F]">
                {current.customerWhisper}
              </p>

              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#33506D]">
                <strong className="font-bold text-[#1F4E79]">Trạm xử lý ngay:</strong>{' '}
                {current.tramReply}
              </p>

              <div className="mt-3.5 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => onSelectService(current.targetServiceTitle)}
                  className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1F4E79] transition-colors hover:text-[#16324F] group"
                >
                  <span>Nhờ Trạm xử lý việc này</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
