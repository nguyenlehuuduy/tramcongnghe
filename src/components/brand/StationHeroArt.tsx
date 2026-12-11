import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  Globe,
  Sparkles,
} from 'lucide-react';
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
  personaTag: string;
  customerQuote: string;
  tramOutcomeTitle: string;
  tramDeliverables: string[];
  targetServiceTitle: string;
}

const HERO_SCENARIOS: HeroScenario[] = [
  {
    id: 'van-phong',
    personaTag: 'Tài liệu & Slide',
    customerQuote:
      '“File báo cáo 35 trang của mình bị nhảy mục lục, mai cần gửi sớm mà chỉnh hoài vẫn lệch...”',
    tramOutcomeTitle: 'Bản Word & PDF ngay ngắn, mục lục tự động chuẩn khổ in',
    tramDeliverables: ['Đồng bộ phông chữ & căn lề', 'Khóa bố cục sạch đẹp khi in'],
    targetServiceTitle: 'Word, PDF và tài liệu',
  },
  {
    id: 'hinh-anh',
    personaTag: 'Hình ảnh & Video',
    customerQuote:
      '“Mình tự chụp mấy món bánh ở tiệm hơi tối, muốn chỉnh sáng tự nhiên rồi ghép vào menu để bàn.”',
    tramOutcomeTitle: 'Bộ ảnh sáng trong, giữ nét chân thật kèm file thực đơn A4',
    tramDeliverables: ['Cân sáng & màu sắc ấm áp', 'Sẵn file in quầy & đăng bài'],
    targetServiceTitle: 'Thiết kế và chỉnh sửa hình ảnh',
  },
  {
    id: 'du-lieu',
    personaTag: 'Bảng tính & Kinh doanh',
    customerQuote:
      '“Sổ thu chi tiệm mình đang ghi rời nhiều chỗ, có cách nào gộp vào 1 file Excel tự cộng cuối tháng không?”',
    tramOutcomeTitle: 'Bảng nhập liệu 1 trang đơn giản, tự tổng hợp thu chi tháng',
    tramDeliverables: ['Khóa công thức tránh bấm nhầm', 'Có hướng dẫn 5 bước dễ làm'],
    targetServiceTitle: 'Excel và xử lý dữ liệu',
  },
];

interface StationHeroArtProps {
  onSelectService: (serviceTitle: string) => void;
}

export const StationHeroArt: React.FC<StationHeroArtProps> = ({ onSelectService }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SCENARIOS[activeIndex];
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Vật lý lò xo 3D Perspective Tilt mượt 60fps không gây re-render React
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);
  const floatBadgeX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const floatBadgeY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normX);
    pointerY.set(normY);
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
      {/* Vầng hào quang nền sứ xanh dịu phía sau sân khấu 3D */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2.6rem] bg-gradient-to-br from-[#DCEEFF] via-[#BFDFFF]/55 to-white opacity-90 blur-md"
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
        className="elevated-3d-stage relative rounded-[2.35rem] p-5 sm:p-7"
      >
        {/* Thanh tiêu đề trên đỉnh sân khấu */}
        <div className="flex items-center justify-between gap-3 border-b border-[#DCEEFF] pb-3.5">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-2.5 w-2.5 rounded-full bg-[#1F4E79] ring-4 ring-[#DCEEFF]"
              aria-hidden="true"
            />
            <span className="text-xs font-bold tracking-wider text-[#1F4E79] uppercase">
              Không gian Trạm sáng đèn
            </span>
          </div>
          <span className="rounded-full border border-[#DCEEFF] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#33506D] shadow-[inset_0_1px_0_#FFFFFF]">
            Lắng nghe • Tư vấn • Đồng hành
          </span>
        </div>

        {/* SÂN KHẤU TRUNG TÂM: Tác phẩm 3D Render Sứ mờ & Thủy tinh sương + Các khối nổi Parallax */}
        <div className="relative mt-4 overflow-hidden rounded-[1.75rem] border border-[#BFDFFF]/90 bg-gradient-to-b from-[#EFF7FF] via-[#F7FBFF] to-white shadow-[inset_0_2px_8px_rgba(31,78,121,0.06)]">
          {/* Hình khối 3D Render chính: Ngôi nhà Trạm bằng gốm sứ mờ & thủy tinh sương */}
          <div className="relative mx-auto aspect-[16/11] w-full overflow-hidden">
            <picture>
              <source srcSet="/brand/3d/hero-station-pavilion.webp" type="image/webp" />
              <img
                src="/brand/3d/hero-station-pavilion.jpg"
                alt="Mô hình 3D Trạm Hỗ Trợ Công Nghệ Số bằng sứ trắng mờ và thủy tinh xanh dịu với ánh đèn ấm áp tỏa sáng khung trò chuyện và trái tim tận tâm"
                width={880}
                height={880}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center scale-[1.03]"
              />
            </picture>

            {/* Lớp sương chuyển sắc dịu ở chân ảnh giúp hòa quyện tự nhiên vào thẻ sứ */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/90 via-white/35 to-transparent"
            />
          </div>

          {/* KHỐI NỔI PARALLAX 01 (Góc trên trái): Huy hiệu biểu trưng chính thức của Trạm */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: floatBadgeX, y: floatBadgeY }}
            className="luxury-pill-glass absolute top-3 left-3 flex items-center gap-2.5 rounded-2xl px-3 py-2 sm:top-4 sm:left-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#16324F] ring-2 ring-[#BFDFFF] shadow-xs">
              <picture>
                <source srcSet={SITE_CONFIG.brand.logoWebp} type="image/webp" />
                <img
                  src={SITE_CONFIG.brand.logoPng}
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  className="h-full w-full object-cover"
                />
              </picture>
            </span>
            <div className="leading-tight pr-1">
              <div className="text-[11px] font-extrabold text-[#16324F]">Điểm tựa công nghệ</div>
              <div className="text-[10px] font-medium text-[#4C6A87]">Gần gũi cho mọi người</div>
            </div>
          </motion.div>

          {/* KHỐI NỔI PARALLAX 02 (Góc trên phải): Viên ngọc 3D Render Tài liệu & Biểu đồ kính mờ */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: floatBadgeX, y: floatBadgeY }}
            className="animate-float-slow luxury-pill-glass hidden sm:flex absolute top-4 right-4 items-center gap-2.5 rounded-2xl p-2 pr-3.5"
          >
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#DCEEFF] bg-white shadow-2xs">
              <picture>
                <source srcSet="/brand/3d/gem-office-docs.webp" type="image/webp" />
                <img
                  src="/brand/3d/gem-office-docs.jpg"
                  alt=""
                  aria-hidden="true"
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
            <div className="leading-tight">
              <div className="text-[11px] font-extrabold text-[#16324F]">Tài liệu & Số liệu</div>
              <div className="text-[10px] font-medium text-[#1F4E79]">Chuẩn chỉn từng trang</div>
            </div>
          </motion.div>

          {/* KHỐI NỔI PARALLAX 03 (Góc dưới phải): Cụm ngọc Hình ảnh • Video • AI • Web */}
          <div className="animate-float-delayed luxury-pill-glass absolute right-3 bottom-3 left-3 sm:left-auto flex items-center justify-between sm:justify-start gap-2.5 rounded-2xl px-3.5 py-2">
            <div className="flex items-center -space-x-1.5" aria-hidden="true">
              <span className="icon-jewel-3d inline-flex h-7 w-7 items-center justify-center rounded-full">
                <Clapperboard className="h-3.5 w-3.5 text-[#1F4E79]" />
              </span>
              <span className="icon-jewel-3d inline-flex h-7 w-7 items-center justify-center rounded-full">
                <Sparkles className="h-3.5 w-3.5 text-[#1F4E79]" />
              </span>
              <span className="icon-jewel-3d inline-flex h-7 w-7 items-center justify-center rounded-full">
                <Globe className="h-3.5 w-3.5 text-[#1F4E79]" />
              </span>
            </div>
            <span className="text-[11px] font-bold text-[#16324F]">
              Hình ảnh • Video • AI • Website
            </span>
          </div>
        </div>

        {/* Bộ chuyển đổi 3 câu chuyện đời thường tương tác trực tiếp */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#4C6A87]">
              Xem thử cách Trạm lắng nghe & gỡ rối:
            </span>
            <div
              role="tablist"
              aria-label="Các tình huống hỗ trợ công nghệ thường gặp tại Trạm"
              className="inline-flex flex-wrap gap-1 rounded-full bg-[#F5F9FC] p-1 border border-[#DCEEFF] shadow-[inset_0_1px_2px_rgba(22,50,79,0.04)]"
            >
              {HERO_SCENARIOS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`hero-scenario-panel-${item.id}`}
                    id={`hero-scenario-tab-${item.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      isSelected ? 'text-white' : 'text-[#33506D] hover:text-[#16324F]'
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="hero-scenario-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="btn-tactile-primary absolute inset-0 rounded-full"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{item.personaTag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`hero-scenario-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`hero-scenario-tab-${current.id}`}
            className="mt-3 space-y-2.5 rounded-2xl bg-[#F5F9FC]/95 p-3.5 sm:p-4 border border-[#DCEEFF] shadow-[inset_0_1px_2px_rgba(22,50,79,0.03)]"
          >
            {/* Lời khách nhắn */}
            <div className="rounded-xl bg-white p-3.5 border border-[#DCEEFF]/90 shadow-[0_2px_6px_rgba(22,50,79,0.03)]">
              <span className="text-[11px] font-bold tracking-wide text-[#4C6A87] uppercase">
                Điều bạn nói với Trạm
              </span>
              <p className="mt-1 text-sm text-[#16324F] leading-relaxed">{current.customerQuote}</p>
            </div>

            {/* Kết quả Trạm hoàn thiện */}
            <div className="rounded-xl bg-gradient-to-br from-[#DCEEFF]/80 via-[#EAF5FF] to-white p-3.5 border border-[#BFDFFF] shadow-[inset_0_1px_0_#FFFFFF]">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-[#1F4E79] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Trạm lo trọn phần công nghệ
                </span>
                <p className="mt-1 text-sm font-bold text-[#16324F]">{current.tramOutcomeTitle}</p>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#BFDFFF]/80">
                <div className="flex flex-wrap gap-1.5">
                  {current.tramDeliverables.map((point) => (
                    <span
                      key={point}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#16324F] border border-[#DCEEFF] shadow-2xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0F6A53]" aria-hidden="true" />
                      {point}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(current.targetServiceTitle)}
                  className="cursor-pointer inline-flex items-center gap-1 text-xs font-extrabold text-[#1F4E79] hover:text-[#16324F] underline-offset-4 hover:underline"
                >
                  Nhờ việc tương tự
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
