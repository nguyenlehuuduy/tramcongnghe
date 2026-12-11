import React, { useState } from 'react';
import {
  Check,
  Clapperboard,
  FileText,
  Globe,
  ImagePlus,
  MoveHorizontal,
  Play,
  Presentation,
  Sparkles,
  Table2,
  Users,
} from 'lucide-react';
import type { PortfolioItem } from '../../data/portfolioData';

type ComparisonMode = 'photo' | 'video' | 'website' | 'doc' | 'slide' | 'excel';

const COMPARISON_MODES: Array<{
  id: ComparisonMode;
  label: string;
  caption: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  {
    id: 'photo',
    label: 'Tạo & Ghép Ảnh',
    caption: 'Từ ảnh chụp điện thoại tối & nền rối sang ấn phẩm Poster / Menu sáng trong, bố cục sang trọng.',
    Icon: ImagePlus,
  },
  {
    id: 'video',
    label: 'Tạo & Dựng Video',
    caption: 'Từ hàng chục file quay thô rời rạc sang video dựng hoàn chỉnh có chỉnh màu, nhạc & phụ đề nổi bật.',
    Icon: Clapperboard,
  },
  {
    id: 'website',
    label: 'Build Website',
    caption: 'Từ tin nhắn tư vấn lẻ tẻ dễ trôi đơn sang Website hiện đại chuẩn di động, nhận yêu cầu 24/7.',
    Icon: Globe,
  },
  {
    id: 'doc',
    label: 'Word & PDF',
    caption: 'Từ bản nháp nhảy dòng, chấm mục lục gõ tay sang tài liệu chuẩn bố cục khổ in A4.',
    Icon: FileText,
  },
  {
    id: 'slide',
    label: 'Slide Thuyết trình',
    caption: 'Từ trang chữ 11pt dày đặc sang bố cục 3 trọng tâm sáng thoáng, dễ theo dõi.',
    Icon: Presentation,
  },
  {
    id: 'excel',
    label: 'Excel Thu Chi',
    caption: 'Từ sổ ghi rời rạc dễ lỗi #REF! sang bảng tổng hợp tự động khóa công thức an toàn.',
    Icon: Table2,
  },
];

/**
 * Thanh kéo so sánh Trước & Sau 6 chủ đề toàn diện (Ảnh, Video, Website, Word, Slide, Excel).
 */
export const InteractiveBeforeAfterDemo: React.FC = () => {
  const [splitPercent, setSplitPercent] = useState<number>(48);
  const [mode, setMode] = useState<ComparisonMode>('photo');

  const currentModeInfo = COMPARISON_MODES.find((m) => m.id === mode) ?? COMPARISON_MODES[0];

  return (
    <div className="elevated-3d-stage rounded-[2.25rem] p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-4 pb-5 border-b border-[#DCEEFF]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg sm:text-xl font-extrabold text-[#16324F]">
            Kéo thanh trượt xem sự thay đổi Trước & Sau ở từng mảng việc
          </h3>
          <span className="rounded-full bg-[#EDF6FF] px-3 py-1 text-xs font-bold text-[#1F4E79] border border-[#BFDFFF]">
            6 mảng tiêu biểu • Hỗ trợ kéo chuột & chạm
          </span>
        </div>

        {/* Bộ chuyển đổi 6 mảng công việc */}
        <div
          role="tablist"
          aria-label="Chọn mảng công việc để xem so sánh Trước và Sau"
          className="flex flex-wrap gap-1.5"
        >
          {COMPARISON_MODES.map((item) => {
            const isSelected = item.id === mode;
            const IconComp = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setMode(item.id)}
                className={`cursor-pointer inline-flex min-h-9.5 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                  isSelected
                    ? 'btn-tactile-primary text-white'
                    : 'bg-[#F4F9FE] text-[#33506D] border border-[#DCEEFF] hover:bg-[#DCEEFF]/60 hover:text-[#16324F]'
                }`}
              >
                <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-[#33506D]">{currentModeInfo.caption}</p>
      </div>

      {/* Khung sân khấu so sánh 3D */}
      <div className="relative mt-5 h-70 sm:h-78 w-full overflow-hidden rounded-2xl border border-[#BFDFFF] select-none bg-[#F5F9FC] shadow-[inset_0_2px_6px_rgba(22,50,79,0.06)]">
        {/* ================= LỚP SAU (BÊN PHẢI): KẾT QUẢ KHI QUA TAY TRẠM ================= */}
        {mode === 'photo' ? (
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#FFFDF9] via-[#F2F8FF] to-[#DCEEFF]/75 p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#BFDFFF]/70 pb-2.5">
              <span className="text-xs sm:text-sm font-extrabold text-[#16324F]">
                 ẤN PHẨM POSTER & ẢNH SẢN PHẨM HOÀN THIỆN
              </span>
              <span className="rounded-full bg-[#E8F7F2] px-3 py-0.5 text-[11px] font-bold text-[#0F6A53] border border-[#B5E4D5]">
                SAU • Sáng trong & Bố cục sang
              </span>
            </div>

            <div className="my-auto grid grid-cols-12 items-center gap-4 py-1">
              <div className="col-span-7 rounded-2xl bg-white p-4 border border-[#DCEEFF] shadow-sm">
                <span className="rounded-full bg-[#FFF4DF] px-2.5 py-0.5 text-[10px] font-bold text-[#9A6520]">
                  Bộ sưu tập mùa mới
                </span>
                <div className="mt-2 text-base sm:text-lg font-extrabold text-[#16324F]">
                  Trà Ô Long Nhài Mật Ong
                </div>
                <p className="mt-1 text-xs text-[#33506D]">
                  Ủ lạnh 16 giờ từ lá trà tuyển chọn & mật ong rừng tự nhiên.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="rounded-full bg-[#1F4E79] px-3 py-1 text-[10px] font-bold text-white">
                    Sẵn file In Menu A4
                  </span>
                  <span className="rounded-full bg-[#EDF6FF] px-3 py-1 text-[10px] font-bold text-[#1F4E79]">
                    Ảnh chuẩn đăng Fanpage
                  </span>
                </div>
              </div>

              <div className="col-span-5 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-white to-[#EDF6FF] p-3.5 border border-[#BFDFFF] shadow-sm">
                <svg viewBox="0 0 96 96" className="h-24 w-24" aria-hidden="true">
                  <ellipse cx="48" cy="80" rx="26" ry="6" fill="#BFDFFF" />
                  <circle cx="48" cy="44" r="32" fill="#FFF4DF" />
                  <rect x="31" y="30" width="30" height="44" rx="10" fill="#1F4E79" />
                  <rect x="35" y="34" width="10" height="34" rx="4" fill="#DCEEFF" fillOpacity="0.45" />
                  <path d="M46 18L53 30" stroke="#9A6520" strokeWidth="4" strokeLinecap="round" />
                </svg>
                <span className="mt-1 text-[10px] font-bold text-[#0F6A53]">
                  Tách nền & Đổ bóng Studio
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#BFDFFF]/70 pt-2 text-[11px] text-[#4C6A87]">
              <span>Cân sáng chân thật • Chữ tiếng Việt sắc nét</span>
              <span>300 DPI + WebP</span>
            </div>
          </div>
        ) : null}

        {mode === 'video' ? (
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#16324F] via-[#1B3E62] to-[#1F4E79] p-4 sm:p-6 text-white">
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#16324F]">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  VIDEO HOÀN CHỈNH • FULL HD 60FPS
                </span>
              </div>
              <span className="rounded-full bg-[#E8F7F2] px-3 py-0.5 text-[11px] font-bold text-[#0F6A53]">
                SAU • Nhịp mượt & Phụ đề cuốn
              </span>
            </div>

            <div className="my-auto grid grid-cols-12 items-center gap-3 py-1">
              <div className="col-span-7 rounded-2xl bg-white/10 p-3.5 border border-white/20">
                <span className="text-[10px] font-bold tracking-wider text-[#BFDFFF] uppercase">
                  Khung hình đã cân màu Cinema
                </span>
                <p className="mt-1.5 rounded-xl bg-black/35 px-3 py-2 text-xs sm:text-sm font-bold text-[#FFF4DF] border border-white/15">
                  “3 điểm khác biệt giúp góc làm việc của bạn gọn gàng ngay hôm nay”
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] text-[#DCEEFF]">
                  <span className="rounded bg-white/15 px-2 py-0.5">✓ Đã lọc ồn giọng nói</span>
                  <span className="rounded bg-white/15 px-2 py-0.5">✓ Chuyển cảnh bắt nhịp nhạc</span>
                </div>
              </div>

              <div className="col-span-5 space-y-1.5 rounded-2xl bg-black/25 p-3 border border-white/15">
                <div className="text-[10px] font-bold text-[#BFDFFF]">Timeline dựng đa lớp</div>
                <div className="flex gap-1">
                  <div className="h-3 w-1/3 rounded bg-[#BFDFFF]" />
                  <div className="h-3 w-2/5 rounded bg-[#93C7FC]" />
                  <div className="h-3 flex-1 rounded bg-[#DCEEFF]" />
                </div>
                <div className="h-2.5 w-full rounded bg-[#F5D096]/80" />
                <div className="h-2 w-4/5 rounded bg-emerald-300/75" />
                <div className="text-[9px] text-[#DCEEFF]/80">Hình • Phụ đề • Nhạc nền cân âm</div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-2 text-[11px] text-[#BFDFFF]">
              <span>Sẵn sàng đăng TikTok, Reels, Facebook, YouTube</span>
              <span>01:15 • MP4 H.264</span>
            </div>
          </div>
        ) : null}

        {mode === 'website' ? (
          <div className="absolute inset-0 flex flex-col justify-between bg-white p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#DCEEFF] pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="rounded-full bg-[#F5F9FC] px-3 py-0.5 text-xs font-bold text-[#1F4E79] border border-[#DCEEFF]">
                  https://thuong-hieu-cua-ban.vn
                </span>
              </div>
              <span className="rounded-full bg-[#E8F7F2] px-3 py-0.5 text-[11px] font-bold text-[#0F6A53] border border-[#B5E4D5]">
                SAU • Website riêng chuẩn di động
              </span>
            </div>

            <div className="my-auto grid grid-cols-12 items-center gap-4 py-1">
              <div className="col-span-8 rounded-2xl bg-gradient-to-br from-[#EDF6FF] to-white p-4 border border-[#BFDFFF]">
                <span className="text-[10px] font-bold text-[#1F4E79] uppercase">
                  Giao diện Desktop & Laptop
                </span>
                <div className="mt-1 text-sm sm:text-base font-extrabold text-[#16324F]">
                  Giới thiệu dịch vụ rõ ràng — Khách để lại lịch hẹn trong 30 giây
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="btn-tactile-primary rounded-full px-3 py-1 text-[10px] font-bold">
                    Đặt lịch tư vấn ngay
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-[#16324F] border border-[#DCEEFF]">
                    Xem bảng danh mục
                  </span>
                </div>
              </div>

              <div className="col-span-4 mx-auto w-24 rounded-2xl border-2 border-[#16324F] bg-white p-2 shadow-md">
                <div className="mx-auto h-1 w-8 rounded-full bg-[#DCEEFF]" />
                <div className="mt-2 h-2 w-4/5 rounded bg-[#16324F]" />
                <div className="mt-1.5 h-10 w-full rounded-lg bg-[#DCEEFF]/80" />
                <div className="mt-1.5 h-3 w-full rounded-full bg-[#1F4E79]" />
                <div className="mt-1 text-center text-[8px] font-bold text-[#0F6A53]">
                  Mượt trên 4G
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#DCEEFF] pt-2 text-[11px] text-[#4C6A87]">
              <span>Chuẩn SEO & Open Graph • Nối thẳng Form về Email / Zalo</span>
              <span>HTTPS Bảo mật</span>
            </div>
          </div>
        ) : null}

        {mode === 'doc' ? (
          <div className="absolute inset-0 flex flex-col justify-between bg-white p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#DCEEFF] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#1F4E79] text-[11px] font-bold text-white">
                  01
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#16324F]">
                  BÁO CÁO TỔNG KẾT HOẠT ĐỘNG QUÝ IV
                </span>
              </div>
              <span className="rounded-full bg-[#E8F7F2] px-3 py-0.5 text-[11px] font-bold text-[#0F6A53] border border-[#B5E4D5]">
                SAU • Đã chuẩn hóa bố cục
              </span>
            </div>

            <div className="my-auto grid grid-cols-12 gap-3 pt-2">
              <div className="col-span-5 rounded-xl bg-[#F5F9FC] p-3.5 border border-[#DCEEFF]">
                <div className="text-[11px] font-bold text-[#1F4E79]">Mục lục tự động</div>
                <div className="mt-2 space-y-1.5 text-[11px] text-[#33506D]">
                  <div className="flex justify-between">
                    <span>1. Tổng quan chỉ tiêu</span>
                    <span className="font-semibold">03</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2. Bảng số liệu chi tiết</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span>3. Đề xuất kế hoạch mới</span>
                    <span className="font-semibold">28</span>
                  </div>
                </div>
              </div>

              <div className="col-span-7 rounded-xl bg-[#F5F9FC] p-3.5 border border-[#DCEEFF]">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#16324F]">
                  <span>Bảng tổng hợp đồng bộ khổ A4</span>
                  <span className="text-[#0F6A53]">Căn lề chuẩn</span>
                </div>
                <div className="mt-2.5 space-y-2">
                  <div className="grid grid-cols-3 gap-2 rounded-md bg-[#DCEEFF]/80 px-2 py-1 text-[10px] font-bold text-[#16324F]">
                    <span>Hạng mục</span>
                    <span>Trạng thái</span>
                    <span className="text-right">Tiến độ</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 px-2 text-[10px] text-[#33506D]">
                    <span>Chuẩn hóa mẫu biểu</span>
                    <span>Hoàn tất</span>
                    <span className="text-right font-bold text-[#1F4E79]">100%</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 px-2 text-[10px] text-[#33506D]">
                    <span>Đồng bộ phông tiếng Việt</span>
                    <span>Hoàn tất</span>
                    <span className="text-right font-bold text-[#1F4E79]">100%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#DCEEFF] pt-2 text-[11px] text-[#4C6A87]">
              <span>Phông chữ đồng nhất • Không nhảy trang khi in</span>
              <span>Trang 01 / 36</span>
            </div>
          </div>
        ) : null}

        {mode === 'slide' ? (
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#16324F] via-[#1B3F63] to-[#1F4E79] p-4 sm:p-6 text-white">
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
              <span className="text-xs sm:text-sm font-bold tracking-wide text-[#DCEEFF]">
                CHUYÊN ĐỀ KỸ NĂNG SỐ TRONG GIẢNG DẠY
              </span>
              <span className="rounded-full bg-[#E8F7F2] px-3 py-0.5 text-[11px] font-bold text-[#0F6A53]">
                SAU • Thoáng mắt & Rõ trọng tâm
              </span>
            </div>

            <div className="my-auto grid grid-cols-3 gap-3 py-2">
              {[
                { num: '01', title: 'Tối giản chữ trên màn chiếu', desc: 'Mỗi ý chính gói gọn 1 dòng dễ nhớ' },
                { num: '02', title: 'Phân cấp thị giác rõ ràng', desc: 'Ngồi cuối lớp vẫn đọc sắc nét' },
                { num: '03', title: 'Sơ đồ hóa quy trình', desc: 'Dẫn dắt mạch nói tự nhiên' },
              ].map((card) => (
                <div
                  key={card.num}
                  className="rounded-2xl bg-white/12 p-3.5 border border-[#BFDFFF]/30"
                >
                  <span className="inline-block rounded-md bg-[#DCEEFF] px-2 py-0.5 text-[10px] font-extrabold text-[#16324F]">
                    {card.num}
                  </span>
                  <div className="mt-2 text-xs font-bold text-white">{card.title}</div>
                  <div className="mt-1 text-[10px] leading-relaxed text-[#DCEEFF]/90">{card.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-2 text-[11px] text-[#BFDFFF]">
              <span>Be Vietnam Pro tương phản cao • Sẵn Master Slide dễ sửa chữ</span>
              <span>Slide 05 / 18</span>
            </div>
          </div>
        ) : null}

        {mode === 'excel' ? (
          <div className="absolute inset-0 flex flex-col justify-between bg-white p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#DCEEFF] pb-2.5">
              <span className="text-xs sm:text-sm font-bold text-[#16324F]">
                BẢNG TỔNG QUAN THU CHI & TỒN KHO THÁNG 12
              </span>
              <span className="rounded-full bg-[#E8F7F2] px-3 py-0.5 text-[11px] font-bold text-[#0F6A53] border border-[#B5E4D5]">
                SAU • Tự động cộng & Khóa công thức
              </span>
            </div>

            <div className="my-auto grid grid-cols-12 items-center gap-3 py-2">
              <div className="col-span-5 space-y-2">
                <div className="rounded-xl bg-[#EDF6FF] p-3 border border-[#BFDFFF]">
                  <div className="text-[10px] font-semibold text-[#1F4E79]">Tổng đơn hoàn tất</div>
                  <div className="mt-0.5 text-base font-extrabold text-[#16324F]">148 đơn hàng</div>
                </div>
                <div className="rounded-xl bg-[#F5F9FC] p-3 border border-[#DCEEFF]">
                  <div className="text-[10px] font-semibold text-[#4C6A87]">Mã hàng cần nhập thêm</div>
                  <div className="mt-0.5 text-sm font-bold text-[#0F6A53]">02 mặt hàng báo sớm</div>
                </div>
              </div>

              <div className="col-span-7 rounded-xl bg-[#F5F9FC] p-3.5 border border-[#DCEEFF]">
                <div className="text-[11px] font-bold text-[#16324F]">Biểu đồ cân đối theo tuần</div>
                <div className="mt-3 flex h-20 items-end gap-2.5 px-2">
                  {[48, 65, 58, 82, 76, 94].map((val, idx) => (
                    <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                      <div
                        style={{ height: `${val}px` }}
                        className={`w-full rounded-t-md ${
                          idx === 5 ? 'bg-[#1F4E79]' : 'bg-[#BFDFFF]'
                        }`}
                      />
                      <span className="text-[9px] text-[#4C6A87]">T{idx + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#DCEEFF] pt-2 text-[11px] text-[#4C6A87]">
              <span>Tách riêng trang Nhập liệu 1 phút • Không lo lệch hàm SUMIFS</span>
              <span>Sheet: Tong_Quan</span>
            </div>
          </div>
        ) : null}

        {/* ================= LỚP TRƯỚC (BÊN TRÁI — CẮT THEO %): TRẠNG THÁI THÔ BAN ĐẦU ================= */}
        <div
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          className="absolute inset-0 flex flex-col justify-between bg-[#ECEFF3] p-4 sm:p-6"
          aria-hidden="true"
        >
          {mode === 'photo' ? (
            <>
              <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-2">
                <span className="font-mono text-xs text-slate-700">IMG_4829_chup_voi.JPG</span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 border border-amber-300">
                  TRƯỚC • Ngược sáng & nền lộn xộn
                </span>
              </div>
              <div className="my-auto grid grid-cols-12 items-center gap-3">
                <div className="col-span-7 rounded bg-stone-200/90 p-3.5 text-xs text-stone-700 border border-stone-300">
                  <p className="font-semibold">Ảnh chụp vội trên bàn quầy thiếu sáng:</p>
                  <p className="mt-1 text-[11px] text-stone-600">
                    - Ám vàng bóng đèn tuýp, vướng ổ cắm & đồ vật thừa phía sau.
                  </p>
                  <p className="mt-0.5 text-[11px] text-stone-600">
                    - Chèn chữ bằng app nhanh nên viền cắt bị răng cưa, khó đem đi in.
                  </p>
                </div>
                <div className="col-span-5 flex h-28 flex-col items-center justify-center rounded bg-stone-300/80 p-3 border border-dashed border-stone-400">
                  <div className="h-14 w-10 rotate-3 rounded bg-stone-500/70" />
                  <span className="mt-2 text-[10px] text-stone-700">Thiếu sáng • Lẫn nền</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-300 pt-2 text-[11px] text-slate-500">
                <span>Chưa có bố cục thiết kế • Nhìn thiếu sức hút khi đăng bán</span>
                <span>Ảnh thô</span>
              </div>
            </>
          ) : null}

          {mode === 'video' ? (
            <>
              <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-2">
                <span className="font-mono text-xs text-slate-700">Thu_muc_quay_tho (24 files)</span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 border border-amber-300">
                  TRƯỚC • Clip rời rạc & ồn tạp âm
                </span>
              </div>
              <div className="my-auto space-y-2 font-mono text-[11px] text-slate-700">
                <div className="rounded bg-white/85 p-2.5 border border-slate-300">
                  VID_001.mp4 (03:42) — Đoạn đầu bấm máy rung tay, 15 giây chết chưa kịp nói...
                </div>
                <div className="rounded bg-white/85 p-2.5 border border-rose-200">
                  VID_008.mp4 (02:18) — Tiếng gió quạt lấn tiếng người, thiếu phụ đề nên lướt qua dễ bỏ xem...
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-300 pt-2 text-[11px] text-slate-500">
                <span>Tốn hàng giờ mở phần mềm dựng mà không biết cắt ghép từ đâu</span>
                <span>4.2 GB thô</span>
              </div>
            </>
          ) : null}

          {mode === 'website' ? (
            <>
              <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-2">
                <span className="text-xs font-semibold text-slate-700">
                  Chưa có Website — Khách phải hỏi đi hỏi lại qua chat
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 border border-amber-300">
                  TRƯỚC • Rời rạc & dễ trôi khách
                </span>
              </div>
              <div className="my-auto space-y-2 text-xs text-slate-700">
                <div className="w-4/5 rounded-2xl bg-white p-2.5 border border-slate-300">
                  “Shop ơi gửi lại giúp mình bảng dịch vụ với ảnh mẫu hôm trước nhé, trôi tin mất rồi...”
                </div>
                <div className="ml-auto w-4/5 rounded-2xl bg-slate-200 p-2.5 border border-slate-300">
                  Phải copy-paste giải thích thủ công từng người một, khách vào buổi khuya không ai trực dễ bỏ đi.
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-300 pt-2 text-[11px] text-slate-500">
                <span>Thiếu một địa chỉ chính thức uy tín để gắn lên Bio / danh thiếp</span>
                <span>Chưa có link</span>
              </div>
            </>
          ) : null}

          {mode === 'doc' ? (
            <>
              <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-2">
                <span className="font-serif text-xs sm:text-sm italic text-slate-700 underline">
                  bao_cao_nhap_ban_cuoi_v3_sua_lai.docx
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 border border-amber-300">
                  TRƯỚC • Lệch lề & nhảy dòng
                </span>
              </div>
              <div className="my-auto space-y-2.5 pt-2">
                <div className="ml-4 rounded bg-white/85 p-2 text-[11px] font-mono text-slate-600 border border-slate-300">
                  1. Tổng quan........... ......... trang 3 (chấm mục lục gõ tay bị rớt dòng)
                </div>
                <div className="-ml-1 mr-6 rounded bg-white/85 p-2.5 text-[11px] text-slate-600 border border-red-200">
                  <div className="font-serif text-xs text-slate-800">
                    2. BẢNG SỐ LIỆU (Cỡ chữ không đều, bảng tràn lề giấy A4 khi xuất PDF)
                  </div>
                  <div className="mt-1.5 flex gap-4 overflow-hidden text-[10px] text-rose-700">
                    <span>[Cột 1 bị hẹp]</span>
                    <span>[Cột 2 nhảy trang bất thường...]</span>
                    <span>Lỗi font VNI-Times</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-300 pt-2 text-[11px] text-slate-500">
                <span>Lẫn lộn nhiều phông chữ • Mất hàng giờ căn chỉnh thủ công</span>
                <span>Trang ?</span>
              </div>
            </>
          ) : null}

          {mode === 'slide' ? (
            <>
              <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-2">
                <span className="font-serif text-xs sm:text-sm text-slate-700">
                  Slide_bai_giang_ban_nhap.pptx
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 border border-amber-300">
                  TRƯỚC • Dày đặc chữ nhỏ
                </span>
              </div>
              <div className="my-auto rounded bg-white p-3 text-[10px] leading-tight text-slate-600 border border-slate-300 space-y-1.5">
                <p className="font-bold underline">CHUYÊN ĐỀ KỸ NĂNG SỐ TRONG GIẢNG DẠY:</p>
                <p>
                  - Toàn bộ đoạn văn dài từ Word được dán thẳng lên một khung slide trắng duy nhất
                  khiến cỡ chữ bị thu nhỏ lại chỉ còn 11pt, người ngồi xa khó nắm bắt ý chính...
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-300 pt-2 text-[11px] text-slate-500">
                <span>Chữ chi chít • Thiếu điểm nhấn dẫn dắt người nghe</span>
                <span>Slide 5</span>
              </div>
            </>
          ) : null}

          {mode === 'excel' ? (
            <>
              <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-2">
                <span className="font-mono text-xs text-slate-700">
                  so_thu_chi_thang12_chua_gop.xlsx
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 border border-amber-300">
                  TRƯỚC • Rời rạc & lỗi hàm
                </span>
              </div>
              <div className="my-auto space-y-2 font-mono text-[10px] text-slate-700">
                <div className="grid grid-cols-4 gap-1 rounded bg-white p-2 border border-slate-300">
                  <span>12/12</span>
                  <span>Nhập hàng đợt 2</span>
                  <span className="text-rose-700 font-bold">#VALUE!</span>
                  <span>(gõ lẫn chữ "500k")</span>
                </div>
                <div className="grid grid-cols-4 gap-1 rounded bg-white p-2 border border-red-200">
                  <span>Tổng tháng</span>
                  <span>=SUM(C2:C48)</span>
                  <span className="text-rose-700 font-bold">#REF!</span>
                  <span>(xóa nhầm dòng công thức)</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-300 pt-2 text-[11px] text-slate-500">
                <span>Khó nhìn bức tranh tổng thể • Dễ sai số cuối tháng</span>
                <span>Sheet1 (4)</span>
              </div>
            </>
          ) : null}
        </div>

        {/* Đường ranh giới & Nút kéo 3D Tactile */}
        <div
          style={{ left: `${splitPercent}%` }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-[#1F4E79] shadow-[0_0_12px_rgba(31,78,121,0.45)]"
        >
          <div className="btn-tactile-primary absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white ring-4 ring-white">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <input
          type="range"
          min={10}
          max={90}
          value={splitPercent}
          onChange={(e) => setSplitPercent(Number(e.target.value))}
          aria-label={`Thanh trượt so sánh ${currentModeInfo.label} trước và sau khi Trạm thực hiện`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
};

interface PortfolioCardArtworkProps {
  variant: PortfolioItem['visualVariant'];
}

export const PortfolioCardArtwork: React.FC<PortfolioCardArtworkProps> = ({ variant }) => {
  switch (variant) {
    case 'poster-creation':
      return (
        <div className="relative flex h-44 w-full items-center justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-br from-[#FFFDF9] via-[#EDF6FF] to-[#BFDFFF]/65 p-4">
          <div className="w-3/5 pr-2">
            <span className="inline-block rounded-full bg-[#FFF4DF] px-2 py-0.5 text-[9px] font-bold text-[#9A6520]">
              Poster & Menu
            </span>
            <div className="mt-1.5 text-sm font-extrabold text-[#16324F]">
              Bộ ảnh Món mới & Thực đơn Quầy
            </div>
            <div className="mt-2 flex gap-1.5">
              <span className="rounded bg-white px-2 py-0.5 text-[9px] font-semibold text-[#1F4E79] border border-[#DCEEFF]">
                Tách nền sạch
              </span>
              <span className="rounded bg-[#1F4E79] px-2 py-0.5 text-[9px] font-bold text-white">
                Chuẩn in CMYK
              </span>
            </div>
          </div>
          <div className="relative flex h-28 w-24 shrink-0 flex-col items-center justify-center rounded-2xl bg-white p-2 shadow-md border border-[#BFDFFF]">
            <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-[#DCEEFF] to-[#FFF4DF] flex items-center justify-center">
              <ImagePlus className="h-6 w-6 text-[#1F4E79]" aria-hidden="true" />
            </div>
            <span className="mt-1.5 text-[9px] font-bold text-[#0F6A53]">Ánh sáng Studio</span>
          </div>
        </div>
      );

    case 'photo-composite':
      return (
        <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-tr from-[#F5F9FC] via-white to-[#FFF7E8] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF6FF] px-2.5 py-0.5 text-[10px] font-bold text-[#1F4E79]">
              <Users className="h-3 w-3" /> Ghép ảnh tự nhiên
            </span>
            <span className="text-[10px] font-semibold text-[#9A6520]">Phục chế & Cân màu</span>
          </div>
          <div className="my-auto flex items-center justify-center gap-2">
            <div className="rounded-xl bg-slate-100 px-3 py-2 text-center border border-dashed border-slate-300">
              <div className="text-[10px] font-semibold text-slate-600">2 ảnh chụp rời</div>
              <div className="text-[9px] text-slate-400">Lệch sáng & màu</div>
            </div>
            <span className="text-xs font-bold text-[#1F4E79]">→</span>
            <div className="rounded-xl bg-[#EDF6FF] px-3.5 py-2 text-center border border-[#BFDFFF] shadow-2xs">
              <div className="text-[10px] font-extrabold text-[#16324F]">1 khung hình chung</div>
              <div className="text-[9px] font-semibold text-[#0F6A53]">Hài hòa tông ấm</div>
            </div>
          </div>
          <div className="text-[10px] text-[#4C6A87]">
            Giữ thần thái tự nhiên • Độ phân giải cao để rửa khung lớn
          </div>
        </div>
      );

    case 'video-reel':
      return (
        <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-br from-[#16324F] to-[#1F4E79] p-4 text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold">
              <Play className="h-3 w-3 fill-current" /> Reels / TikTok / Full HD
            </span>
            <span className="text-[10px] text-[#FFF4DF] font-semibold">60fps Mượt</span>
          </div>
          <div className="mx-auto my-1 rounded-xl bg-black/30 px-3 py-1.5 text-center text-[11px] font-semibold text-[#FFF4DF] border border-white/15">
            “Phụ đề tiếng Việt bắt nhịp + Chuyển cảnh cuốn hút”
          </div>
          <div className="space-y-1">
            <div className="flex gap-1">
              <div className="h-2.5 w-1/3 rounded bg-[#BFDFFF]" />
              <div className="h-2.5 w-2/5 rounded bg-[#DCEEFF]" />
              <div className="h-2.5 flex-1 rounded bg-[#F5D096]" />
            </div>
            <div className="h-1.5 w-full rounded bg-white/25" />
          </div>
        </div>
      );

    case 'ai-video-visual':
      return (
        <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-tr from-[#DCEEFF] via-[#FFFDF9] to-white p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#1F4E79] border border-[#BFDFFF] shadow-2xs">
              <Sparkles className="h-3 w-3" /> Tạo ảnh & Video AI + Hậu kỳ tay
            </span>
          </div>
          <div className="grid grid-cols-12 items-center gap-2">
            <div className="col-span-6 rounded-xl bg-white p-2.5 text-[10px] text-[#33506D] border border-[#DCEEFF]">
              <div className="font-bold text-[#16324F]">Khóa đồng bộ màu</div>
              <div className="mt-1">Dựng bối cảnh 3D & chuyển động mượt</div>
            </div>
            <div className="col-span-6 rounded-xl bg-[#1F4E79] p-2.5 text-[10px] text-white shadow-sm">
              <div className="font-bold">Kiểm duyệt thủ công</div>
              <div className="mt-1 text-[#DCEEFF]">Không lỗi nét • Chữ Việt sắc sảo</div>
            </div>
          </div>
          <div className="text-[10px] font-medium text-[#4C6A87]">
            Giải pháp tiết kiệm chi phí studio cho chiến dịch mới
          </div>
        </div>
      );

    case 'web-landing':
      return (
        <div className="flex h-44 w-full flex-col overflow-hidden rounded-2xl border border-[#DCEEFF] bg-[#F5F9FC]">
          <div className="flex items-center gap-1.5 border-b border-[#DCEEFF] bg-white px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="h-2 w-2 rounded-full bg-[#BFDFFF]" />
            <span className="ml-1.5 rounded bg-[#F5F9FC] px-2 py-0.5 text-[9px] font-bold text-[#1F4E79]">
              https://dich-vu-chuyen-nghiep.vn
            </span>
          </div>
          <div className="flex flex-1 items-center justify-between gap-3 p-3.5">
            <div className="space-y-1.5 flex-1">
              <span className="text-[9px] font-bold text-[#9A6520] uppercase">Landing Page</span>
              <div className="h-2.5 w-4/5 rounded bg-[#16324F]" />
              <div className="h-2 w-full rounded bg-[#BFDFFF]" />
              <div className="btn-tactile-primary mt-2 inline-block rounded-full px-2.5 py-1 text-[9px] font-bold">
                Nhận khách tự động 24/7
              </div>
            </div>
            <div className="h-24 w-14 shrink-0 rounded-xl border-2 border-[#1F4E79] bg-white p-1.5 shadow-sm">
              <div className="h-1.5 w-full rounded bg-[#16324F]" />
              <div className="mt-1.5 h-8 w-full rounded bg-[#DCEEFF]" />
              <div className="mt-1.5 h-2.5 w-full rounded-full bg-[#1F4E79]" />
            </div>
          </div>
        </div>
      );

    case 'web-portfolio':
      return (
        <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-b from-white to-[#EDF6FF] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#16324F] px-2.5 py-0.5 text-[9px] font-bold text-white">
              <Globe className="h-3 w-3" /> Web Portfolio & Bio Shop
            </span>
            <span className="text-[10px] font-semibold text-[#0F6A53]">0đ phí máy chủ</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto pt-2">
            <div className="col-span-1 rounded-xl bg-white p-2 border border-[#DCEEFF] text-center">
              <div className="mx-auto h-7 w-7 rounded-full bg-[#DCEEFF]" />
              <div className="mt-1.5 h-1.5 w-full rounded bg-[#16324F]" />
            </div>
            <div className="col-span-2 rounded-xl bg-white p-2.5 border border-[#DCEEFF] space-y-1.5">
              <div className="text-[10px] font-extrabold text-[#16324F]">Hồ sơ dự án & Menu</div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-6 rounded bg-[#EDF6FF] border border-[#BFDFFF]" />
                <div className="h-6 rounded bg-[#FFF4DF] border border-[#EFE2CA]" />
              </div>
            </div>
          </div>
          <div className="text-[10px] text-[#4C6A87]">
            Gắn gọn trên Bio Facebook / Zalo / CV • Chạm là liên hệ
          </div>
        </div>
      );

    case 'before-after-doc':
      return (
        <div className="grid h-44 w-full grid-cols-2 overflow-hidden rounded-2xl border border-[#DCEEFF] bg-[#F5F9FC]">
          <div className="flex flex-col justify-between bg-slate-100 p-3.5 border-r border-dashed border-slate-300">
            <span className="w-fit rounded-md bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
              Trước
            </span>
            <div className="space-y-1.5">
              <div className="ml-2 h-2 w-4/5 rounded bg-slate-300" />
              <div className="h-2 w-full rounded bg-slate-300" />
              <div className="ml-3 h-2 w-2/3 rounded bg-rose-200" />
            </div>
            <span className="text-[10px] text-slate-500">Lệch dòng & phông</span>
          </div>
          <div className="flex flex-col justify-between bg-white p-3.5">
            <span className="w-fit rounded-md bg-[#DCEEFF] px-2 py-0.5 text-[10px] font-bold text-[#1F4E79]">
              Sau
            </span>
            <div className="space-y-1.5">
              <div className="h-2.5 w-3/4 rounded bg-[#1F4E79]" />
              <div className="h-2 w-full rounded bg-[#BFDFFF]" />
              <div className="h-2 w-5/6 rounded bg-[#DCEEFF]" />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0F6A53]">
              <Check className="h-3 w-3" /> Chuẩn khổ in A4
            </span>
          </div>
        </div>
      );

    case 'slide-deck':
      return (
        <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-gradient-to-br from-[#16324F] to-[#1F4E79] p-4 text-white">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-[#DCEEFF]">
              Slide 04 / 18
            </span>
            <span className="text-[10px] text-[#BFDFFF]">Tỷ lệ 16:9 rõ nét</span>
          </div>
          <div>
            <div className="text-xs font-bold text-white">3 Trọng tâm bài giảng chuyên đề</div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {['01. Bối cảnh', '02. Giải pháp', '03. Ứng dụng'].map((step) => (
                <div
                  key={step}
                  className="rounded-xl bg-white/12 p-2 border border-[#BFDFFF]/25"
                >
                  <div className="text-[10px] font-semibold text-[#DCEEFF]">{step}</div>
                  <div className="mt-1.5 h-1.5 w-4/5 rounded bg-[#BFDFFF]/60" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'excel-sheet':
      return (
        <div className="flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEEFF] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#16324F]">Tổng quan Thu Chi Tháng</span>
            <span className="rounded-full bg-[#E8F7F2] px-2 py-0.5 text-[10px] font-bold text-[#0F6A53]">
              Tự động cộng
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            <div className="rounded-lg bg-[#F5F9FC] p-2 border border-[#DCEEFF]">
              <div className="text-[9px] text-[#4C6A87]">Đơn hoàn tất</div>
              <div className="mt-0.5 text-xs font-bold text-[#16324F]">148</div>
            </div>
            <div className="rounded-lg bg-[#DCEEFF]/60 p-2 border border-[#BFDFFF]">
              <div className="text-[9px] text-[#1F4E79]">Cân đối quỹ</div>
              <div className="mt-0.5 text-xs font-bold text-[#1F4E79]">Ổn định</div>
            </div>
            <div className="rounded-lg bg-[#F5F9FC] p-2 border border-[#DCEEFF]">
              <div className="text-[9px] text-[#4C6A87]">Cảnh báo kho</div>
              <div className="mt-0.5 text-xs font-bold text-[#16324F]">02 mã</div>
            </div>
          </div>
          <div className="flex items-end gap-2 h-11 px-1">
            {[45, 68, 54, 85, 74, 92].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t ${i === 5 ? 'bg-[#1F4E79]' : 'bg-[#BFDFFF]'}`}
              />
            ))}
          </div>
        </div>
      );
  }
};
